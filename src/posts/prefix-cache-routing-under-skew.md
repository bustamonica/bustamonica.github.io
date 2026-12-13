---
title: Where prefix-cache routing breaks under skewed traffic
date: 2026-12-13
summary: Notes from building a small streaming router across four replicas and watching pure consistent hashing choke on a hot tenant.
published: true
---

If you run more than one vLLM replica behind a standard round-robin load balancer, you throw away most of the benefit of prefix caching. A 4k-token system prompt or retrieved document gets scattered across all your GPUs, so every replica ends up recomputing the same prefill over and over.

The obvious fix is consistent hashing on the prompt prefix. Send requests with the same leading tokens to the same replica, keep the KV blocks warm, and watch TTFT drop. That works well in benchmarks where traffic is split evenly across prompts.

Real multi-tenant traffic is rarely even. One repo, one large customer, or one popular workflow can easily make up 60% of arrivals for a few minutes. When that happens, consistent hashing sends all of that load to a single GPU while the rest of the cluster sits mostly idle.

I wanted to see that crossover happen directly and test how simple a load-aware spillover rule could be, so I wrote a small FastAPI SSE proxy and benchmark harness to compare four routing policies against four replicas.

> Quick note on the numbers below: these traces come from a 4-replica local mock vLLM engine I wrote to validate the router, Prometheus scraper, and workload generator on CPU before paying for GPU time. The mock simulates a finite LRU prefix cache, serialized prefill proportional to uncached tokens, and batched decode slots, and exposes the same `vllm:*` `/metrics` counters. I will swap these out once I run the same sweep script on 4x L40S/H100 nodes.

## Setup

All four policies run through the same proxy (`router.py`) so routing overhead stays constant. A background loop scrapes `/metrics` from each replica every 250 ms (`vllm:num_requests_running`, `vllm:num_requests_waiting`, `vllm:kv_cache_usage_perc`, `vllm:prefix_cache_hits_total`, `vllm:prefix_cache_queries_total`). The router also tracks its own local `in_flight` count synchronously, because 250 ms is plenty of time for a Poisson burst to pile onto one replica between scrapes.

The four policies:

1. `round_robin`: stateless rotation across healthy replicas.
2. `least_loaded`: picks the replica with the lowest `effective_inflight + waiting + 4 * kv_usage`, ignoring prefix locality.
3. `prefix_hash`: pure rendezvous (HRW) hashing on the prompt prefix, ignoring queue depth.
4. `hybrid_cost`: tracks an approximate per-replica block prefix LRU on the router side (chained block hashes, matching how vLLM Automatic Prefix Caching works) and picks the replica with the lowest estimated added TTFT:

```text
cost(r) = (uncached_tokens(r) / prefill_tok_per_s)
        + queue_weight_s * (effective_inflight(r) + 1.5 * waiting(r))
        + kv_penalty_s   * max(0, kv_usage(r) - 0.80) / 0.20
```

Here `effective_inflight(r)` is `max(local_inflight, running + waiting)`. When load is light, the queue term is small compared to recomputing a long prompt, so hot prefixes stay pinned. Once a replica starts backing up, queueing outweighs one cold prefill and a request spills over to a quieter peer. That single miss warms a second copy of the prefix, so after that both replicas have high cache overlap and share the hot tenant cleanly.

The test workload sends 48 streaming requests per run across 32 tenants (2,048-token shared prefix, 64-token unique question, 24 output tokens, Poisson arrivals, seed 42), with 65% of traffic going to `tenant-000` and the rest split across the other 31 tenants. SLO is `TTFT <= 0.35s` and `mean ITL <= 50ms`.

## Numbers

| QPS | Policy | TTFT p50 (s) | TTFT p99 (s) | Hit Rate | SLO Pass | Goodput (req/s) | Max Wait Q |
| ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 4 | Round-Robin | 0.145 | 0.162 | 46.3% | 100.0% | 5.14 | 0 |
| 4 | Least-Loaded | 0.144 | 0.161 | 44.3% | 100.0% | 5.15 | 0 |
| 4 | Pure Prefix Hash | 0.145 | 0.824 | 62.4% | 81.2% | 4.18 | 3 |
| 4 | Hybrid Cost | 0.050 | 0.186 | 62.4% | 100.0% | 5.15 | 1 |
| 10 | Round-Robin | 0.144 | 0.406 | 46.3% | 95.8% | 11.08 | 1 |
| 10 | Least-Loaded | 0.148 | 0.534 | 50.3% | 83.3% | 9.58 | 2 |
| 10 | Pure Prefix Hash | 0.729 | 3.622 | 62.4% | 37.5% | 2.43 | 15 |
| 10 | Hybrid Cost | 0.148 | 0.522 | 58.4% | 83.3% | 9.70 | 2 |

![Median and tail TTFT scaling from 4 QPS to 10 QPS under 65% hot-tenant skew](/blog/prefix-routing/fig1_ttft_vs_qps.png)

At 4 QPS, `hybrid_cost` kept the exact same 62.4% cache hit rate as `prefix_hash`, dropped median TTFT to 50 ms, and hit 100% SLO attainment. Even at that light load, `prefix_hash` already had a p99 spike (0.824 s) whenever two or three hot-tenant requests arrived back to back.

At 10 QPS, `prefix_hash` fell apart. It posted the highest raw cache hit rate of all four policies (62.4%) and by far the worst goodput (2.43 req/s, 37.5% SLO pass), with p99 TTFT climbing to 3.622 s.

![SLO goodput and token prefix-cache hit rate at 10 QPS](/blog/prefix-routing/fig2_goodput_and_cache_hit.png)

`hybrid_cost` gave up four points of cache hit rate (58.4%) and kept p99 TTFT at 0.522 s with 9.70 req/s goodput.

## What the wait queues looked like

Plotting `vllm:num_requests_waiting` per replica every 500 ms makes it obvious why `prefix_hash` lost.

![Per-replica vllm:num_requests_waiting over time at 10 QPS](/blog/prefix-routing/fig3_replica_queue_skew.png)

Under `prefix_hash`, Replica 2 absorbed 31 of the 48 requests (64.6%) and built a 15-request waiting queue while Replicas 0 and 3 sat at zero.

| Replica | Prefix Hash Reqs | Prefix Hash Hit Rate | Hybrid Cost Reqs | Hybrid Cost Hit Rate |
| :--- | ---: | ---: | ---: | ---: |
| Replica 0 (9101) | 5 | 19.3% | 15 | 83.7% |
| Replica 1 (9102) | 9 | 42.9% | 14 | 82.8% |
| Replica 2 (9103) | 31 | 81.0% | 9 | 0.0% |
| Replica 3 (9104) | 3 | 0.0% | 10 | 38.6% |

Two details stood out in the per-request logs:

- Under `hybrid_cost`, only 2 requests actually triggered a spillover. After those two cold prefills, both Replica 0 (83.7% hit rate) and Replica 1 (82.8% hit rate) held warm copies of `tenant-000` and split its traffic without waiting queues piling up.
- Under `prefix_hash`, cold tenants that happened to hash onto Replica 2 got punished too. Cold-tenant p99 TTFT was 3.294 s under `prefix_hash`, compared to 0.528 s under `hybrid_cost`.

## Two things that bit me while testing

On my first test sweep, `round_robin` somehow jumped from a 46% hit rate at 4 QPS to a 100% hit rate at 14 QPS. I had reused the same workload seed across consecutive runs against the same replicas without clearing the prefix cache, so later runs were reading blocks warmed by earlier policies. Adding a unique `--run-salt` to each run's context header and calling `/reset_prefix_cache` before every run fixed it immediately.

The other surprise was how fast bursts outrun Prometheus scraping. Scraping `/metrics` every 250 ms looks fine on a dashboard, but at 10+ QPS three or four requests can arrive between two scrapes. Without adding synchronous router-local `in_flight` tracking into the cost formula, requests herd onto the same replica before the next scrape sees the queue move.

## Next

The obvious limitation here is that the router's prefix map is an approximate local LRU rather than real eviction events from the engine (the way `llm-d` or SGLang's synced radix tree handles it). The next step is running the same sweep script on 4x GPU vLLM replicas with 4k to 16k contexts, where recomputing an uncached prefill is much more expensive relative to decode than in a mock, and seeing how sensitive `queue_weight_s` is on real hardware.
