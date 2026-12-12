export interface MetricHighlight {
  value: string;
  label: string;
  context: string;
}

export interface ExperienceItem {
  company: string;
  team: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  name: string;
  role: string;
  url: string;
  summary: string;
  highlights: string[];
  stack: string[];
  featuredMetric: string;
}

export interface FocusArea {
  title: string;
  description: string;
  items: string[];
}

export interface SandboxBenchmarkRow {
  driver: string;
  tier: string;
  p50Ms: number;
  p99Ms: number;
  pssMib: number;
  isolation: string;
  isolatedCount: number;
  highlight?: boolean;
}

export const PROFILE = {
  name: 'Monica Liu',
  role: 'Software Engineer at Google',
  kicker: 'AI Systems · Distributed Infrastructure · Linux Sandboxing',
  headline: 'Building fast AI serving stacks, developer infrastructure, and kernel-level sandboxes.',
  bio: 'I’m a founding engineer on Pics, Google Workspace’s AI image editor, where I work on the core serving and agent stack. Previously I spent five years on Google Cloud Developer Connect building multi-region git infrastructure, egress proxies, and OAuth services. Outside work, I contribute to open-source LLM inference routing and benchmark Linux micro-sandboxes.',
  email: 'lwylwy210@gmail.com',
  githubUrl: 'https://github.com/bustamonica',
  githubHandle: 'bustamonica',
  education: {
    school: 'University of British Columbia',
    degree: 'B.A. in Computer Science',
  },
};

export const METRICS: MetricHighlight[] = [
  {
    value: '40%',
    label: 'Lower p95 edit latency',
    context: 'Google Workspace Pics serving & caching redesign',
  },
  {
    value: '72×',
    label: 'Faster LLM route snapshots',
    context: 'llm-d-router lock-free Go CoW (254 µs → 3.5 µs)',
  },
  {
    value: '25M+',
    label: 'Encrypted git events / day',
    context: 'Google Cloud multi-region platform across 40+ regions',
  },
  {
    value: '15.3 ms',
    label: 'Sandboxed Python p50',
    context: 'Single-use pre-warmed gVisor pool with 12/12 isolation',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Google',
    team: 'Google Workspace · AI Image Editing',
    role: 'Software Engineer (Founding Engineer, Pics)',
    period: '2026 — Present',
    summary:
      'Founding engineer on Pics, Workspace’s AI image editor, building the core model serving and agent stack from early prototype to production launch.',
    highlights: [
      'Cut p95 edit latency by 40% and model compute cost by 15% by redesigning the caching and serving layer.',
      'Built the team’s first MCP server and CLI from scratch with Workspace agent teams, enabling AI assistants to generate and edit images directly across 3 Workspace workflows.',
    ],
    tags: ['AI Serving', 'MCP', 'Caching', 'Agent Infrastructure'],
  },
  {
    company: 'Google',
    team: 'Google Cloud · Developer Connect',
    role: 'Software Engineer',
    period: '2021 — 2026',
    summary:
      'Core infrastructure engineer across multi-region event delivery, private-VPC networking, and enterprise developer connectivity.',
    highlights: [
      'Delivered end-to-end encryption for Google Cloud’s multi-region git event platform (25M+ events/day across 40+ regions), migrating 5 Cloud teams off plaintext with zero downtime.',
      'Led the design and implementation of HTTP connectors on a multi-tenant egress proxy serving 3.5M+ requests/day (200K+/day to customer VPCs), onboarding enterprise RAG and third-party developer tools.',
      'Expanded Google Cloud’s git platform with 4 GitLab and Bitbucket integrations (cloud and self-hosted), growing adoption to 6M+ events/month.',
      'Launched Google Cloud’s shared OAuth 2.0 service for third-party and private-VPC tools across 30+ key enterprise customers; top code contributor org-wide (~50 engineers) in 2025.',
    ],
    tags: ['Distributed Systems', 'Go', 'Egress Proxy', 'OAuth 2.0', 'Encryption'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    name: 'micro-sandbox-bench',
    role: 'Creator & Author',
    url: 'https://github.com/bustamonica/micro-sandbox-bench',
    featuredMetric: '15.3 ms p50 · 12/12 isolation',
    summary:
      'Concurrent Go + Python benchmarking, kernel-isolation auditing, SSRF egress containment, and cgroup v2 DoS resilience harness evaluating bubblewrap, gVisor, and Firecracker across 1,000 parallel code-execution runs.',
    highlights: [
      'Built a single-use pre-warmed gVisor pool executing 1 untrusted request per container over a read-only UDS — 12.6× faster than cold gVisor (15.3 ms vs 192.1 ms) and faster than cold unsandboxed Python with 12/12 isolation.',
      'Compiled a zero-dependency Linux cBPF seccomp deny-list closing an unprivileged host dmesg leak at ~0% latency overhead, plus a DNS-rebinding-safe UDS egress proxy blocking 7/7 SSRF vectors.',
      'Enforced atomic cgroup v2 ceilings via clone3(CLONE_INTO_CGROUP), containing fork and OOM bombs and eliminating noisy-neighbor tail-latency inflation.',
    ],
    stack: ['Go', 'Python', 'Linux cBPF', 'gVisor', 'Firecracker', 'cgroup v2'],
  },
  {
    name: 'llm-d-router',
    role: 'Open Source Contributor',
    url: 'https://github.com/bustamonica/llm-d-router',
    featuredMetric: '72× faster · −96% allocs',
    summary:
      'High-throughput inference routing layer for distributed LLM serving clusters with KV-cache and load-aware scheduling.',
    highlights: [
      'Accelerated per-request LLM routing snapshots 72× (254 µs → 3.5 µs) and cut Go heap allocations by 96% across 100-endpoint clusters via a lock-free copy-on-write snapshot design.',
      'Designed and built Shadow Scheduling Evaluation so operators can evaluate new KV-cache and load-balancing policies on live production traffic with zero overhead when disabled.',
    ],
    stack: ['Go', 'LLM Inference', 'Lock-Free CoW', 'KV-Cache Routing'],
  },
  {
    name: 'xeros',
    role: 'Systems Project',
    url: 'https://github.com/bustamonica/xeros',
    featuredMetric: 'OS Kernel',
    summary:
      'Educational operating system kernel implementing preemptive multitasking, system calls, inter-process communication, and device driver interfaces from the ground up.',
    highlights: [
      'Explored low-level scheduling, interrupt handling, and process lifecycle invariants that continue to inform my work on Linux isolation and container runtimes.',
    ],
    stack: ['C', 'x86 Assembly', 'OS Internals'],
  },
];

export const SANDBOX_BENCHMARKS: SandboxBenchmarkRow[] = [
  {
    driver: 'gvisor-warm-pool',
    tier: 'Single-use pre-warmed Sentry',
    p50Ms: 15.34,
    p99Ms: 44.52,
    pssMib: 25.3,
    isolation: '12/12',
    isolatedCount: 12,
    highlight: true,
  },
  {
    driver: 'native',
    tier: 'Unsandboxed host baseline',
    p50Ms: 26.75,
    p99Ms: 34.83,
    pssMib: 9.3,
    isolation: '2/12',
    isolatedCount: 2,
  },
  {
    driver: 'bwrap-seccomp',
    tier: 'Namespaces + cBPF seccomp',
    p50Ms: 68.42,
    p99Ms: 89.81,
    pssMib: 10.7,
    isolation: '12/12',
    isolatedCount: 12,
  },
  {
    driver: 'gvisor-snapshot',
    tier: 'runsc checkpoint / restore',
    p50Ms: 184.82,
    p99Ms: 212.85,
    pssMib: 36.1,
    isolation: '12/12',
    isolatedCount: 12,
  },
  {
    driver: 'gvisor-systrap',
    tier: 'Cold user-space kernel',
    p50Ms: 192.06,
    p99Ms: 314.91,
    pssMib: 40.7,
    isolation: '12/12',
    isolatedCount: 12,
  },
];

export const FOCUS_AREAS: FocusArea[] = [
  {
    title: 'AI Serving & Agent Systems',
    description:
      'Low-latency inference pipelines, caching layers, and agent tooling designed for production reliability and cost efficiency.',
    items: ['Model Serving', 'MCP Servers & CLIs', 'KV-Cache Routing', 'Latency Optimization'],
  },
  {
    title: 'Cloud & Developer Infrastructure',
    description:
      'Multi-region event platforms, private-VPC connectivity, and security boundaries operating at tens of millions of daily events.',
    items: ['Multi-Tenant Proxies', 'OAuth 2.0', 'Zero-Downtime Migrations', 'Encryption at Scale'],
  },
  {
    title: 'Linux Systems & Isolation',
    description:
      'Kernel-level performance measurement, micro-sandbox containment, and lock-free concurrency in Go and Python.',
    items: ['Go & Python', 'cBPF Seccomp', 'cgroups v2 & Namespaces', 'gVisor & Firecracker'],
  },
];
