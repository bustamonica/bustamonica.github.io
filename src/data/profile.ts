export interface OpenSourceRow {
  date: string;
  name: string;
  title: string;
  url: string;
  summary: string;
  details: string[];
  tag?: string;
}

export interface ExperienceRow {
  period: string;
  organization: string;
  role: string;
  location?: string;
  summary: string;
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
  {
    date: '2020 Nov',
    name: 'xeros',
    title: 'xeros: Lightweight operating system kernel.',
    url: 'https://github.com/bustamonica/xeros',
    tag: 'github',
    summary:
      'Operating system kernel written in C and x86 assembly implementing preemptive multitasking, system calls, IPC, and device drivers.',
    details: [
      'Implemented process scheduling, interrupt dispatch, inter-process communication, and low-level memory management.',
    ],
  },
];

export const EXPERIENCE: ExperienceRow[] = [
  {
    period: '2026 –',
    organization: 'Google Workspace — Pics',
    role: 'Software Engineer',
    location: 'New York',
    summary:
      'Founding engineer on Pics, Google Workspace’s AI image editor. Building the core serving and agent stack (40% lower p95 edit latency, 15% lower model compute cost, first MCP server and CLI across Workspace workflows).',
  },
  {
    period: '2021 – 26',
    organization: 'Google Cloud — Developer Connect',
    role: 'Software Engineer',
    summary:
      'Built multi-region git event encryption (25M+ events/day across 40+ regions), HTTP connectors on a multi-tenant egress proxy (3.5M+ req/day), GitLab/Bitbucket integrations, and a shared OAuth 2.0 service for enterprise and private-VPC tools.',
  },
  {
    period: 'Education',
    organization: 'University of British Columbia',
    role: 'B.A. in Computer Science',
    summary: '',
  },
];
