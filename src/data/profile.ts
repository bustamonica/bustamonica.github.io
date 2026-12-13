export interface OpenSourceRow {
  date: string;
  name: string;
  title: string;
  url: string;
  summary: string;
  details: string[];
  tag?: string;
}

export const PROFILE = {
  name: 'Monica Liu',
  location: 'New York',
  email: 'lwylwy210@gmail.com',
  githubUrl: 'https://github.com/bustamonica',
  githubHandle: 'bustamonica',
};

export const OPEN_SOURCE: OpenSourceRow[] = [
  {
    date: '2026 Dec',
    name: 'micro-sandbox-bench',
    title: 'micro-sandbox-bench: Cold-start, memory, and kernel-isolation benchmark for Linux micro-sandboxes.',
    url: 'https://github.com/bustamonica/micro-sandbox-bench',
    tag: 'github',
    summary:
      'Concurrent Go + Python harness evaluating bubblewrap (+ compiled cBPF seccomp & overlayfs CoW), gVisor (+ checkpoint/restore & single-use warm pool), and Firecracker across 1,000 parallel code-execution runs.',
    details: [
      'Single-use pre-warmed gVisor pool hits 15.3 ms p50 (12.6× faster than cold gVisor) with 12/12 kernel isolation.',
      'Compiled zero-dependency Linux cBPF seccomp filter closing host dmesg leaks at ~0% latency tax, plus a DNS-rebinding-safe UDS egress proxy blocking 7/7 SSRF vectors.',
      'Atomic cgroup v2 ceilings via clone3(CLONE_INTO_CGROUP) containing fork bombs, OOM bombs, and noisy-neighbor tail latency.',
    ],
  },
  {
    date: '2026',
    name: 'llm-d-router',
    title: 'llm-d-router: Lock-free routing snapshots and shadow scheduling for LLM inference.',
    url: 'https://github.com/bustamonica/llm-d-router',
    tag: 'github',
    summary:
      'Open-source contributor to the llm-d inference router for distributed LLM serving clusters.',
    details: [
      'Accelerated per-request LLM routing snapshots 72× (254 µs → 3.5 µs) and reduced Go heap allocations by 96% across 100-endpoint clusters using a lock-free copy-on-write design.',
      'Designed and built Shadow Scheduling Evaluation so operators can evaluate new KV-cache and load-balancing policies on live traffic with zero overhead when disabled.',
    ],
  },
];
