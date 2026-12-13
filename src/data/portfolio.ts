export interface MetricBadge {
  value: string
  label: string
  accent: 'cyan' | 'emerald' | 'amber' | 'violet'
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  period: string
  location?: string
  accent: 'cyan' | 'emerald' | 'amber' | 'violet'
  headlineMetric: string
  stack: string[]
  summary: string
  highlights: string[]
}

export type ProjectCategory = 'All' | 'LLM Systems' | 'Robotics & VLA' | 'AI & Search' | 'Distributed Systems'

export interface ProjectItem {
  id: string
  title: string
  tagline: string
  category: Exclude<ProjectCategory, 'All'>
  featured?: boolean
  badge?: string
  metrics: { label: string; value: string }[]
  stack: string[]
  summary: string
  architecture: string[]
  links: {
    label: string
    url: string
    type: 'huggingface' | 'github' | 'external' | 'demo'
  }[]
  blueprintId?: 'vla' | 'router' | 'minisglang' | 'symphony'
}

export interface PublicationItem {
  id: string
  title: string
  venue: string
  year: number
  type: 'Journal' | 'Conference' | 'Workshop'
  impactNote?: string
  abstract: string
  tags: string[]
  url: string
}

export interface SkillGroup {
  id: string
  title: string
  accent: 'cyan' | 'emerald' | 'amber' | 'violet'
  description: string
  skills: { name: string; usedAt: string }[]
}

export const PROFILE = {
  name: 'Pradeep Pallikila',
  role: 'Software Engineer @ Google · AI Systems, LLM Inference & Robotics',
  shortBio:
    'I build high-throughput LLM inference engines, real-time Vision-Language-Action (VLA) robotics policies, and fault-tolerant agentic distributed systems operating at 200M+ workflows/year.',
  email: 'pallikila.pradeep@gmail.com',
  phones: ['+91 8919366272', '+91 8374813243'],
  location: 'India · Open to Frontier AI / Robotics / LLM Systems Teams',
  links: {
    github: 'https://github.com/pradeepppc',
    linkedin: 'https://www.linkedin.com/in/pradeeppallikila/',
    scholar: 'https://scholar.google.com/citations?user=y5vm6HsAAAAJ&hl=en',
    vlaDemo: 'https://huggingface.co/spaces/pradeeppallikila/gemma4-e2b-libero-4suite-vla',
    portfolio: 'https://pradeepppc.github.io/portfolio/',
  },
  heroMetrics: [
    { value: '200M+', label: 'Workflows / yr on Google Symphony', accent: 'cyan' },
    { value: '85%', label: 'LIBERO 4-Suite VLA @ 21.3 Hz', accent: 'emerald' },
    { value: '-48%', label: 'p95 TTFT via Radix KV Router', accent: 'violet' },
    { value: '$20M/yr', label: 'Saved in LinkedIn Data Infra', accent: 'amber' },
  ] as MetricBadge[],
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'google',
    company: 'Google',
    role: 'Software Engineer',
    period: 'Jul 2024 — Present',
    accent: 'cyan',
    headlineMetric: '200M+ workflows/yr · 10x catalog · 3–5 mo → 1–2 days',
    stack: ['Java', 'Kotlin', 'gRPC', 'Distributed Systems', 'LLMs', 'RAG', 'Agentic Workflows'],
    summary:
      'Architecting agentic LLM orchestration, RAG grounding, and deterministic human-in-the-loop execution inside Symphony — Google’s mission-critical enterprise workflow engine.',
    highlights: [
      'Architected an agentic plug-in framework for Symphony (200M+ workflows/year) with an LLM-compatible override interface and sandboxed test loop, cutting integration onboarding from 3–5 months to 1–2 days and scaling the node catalog 10x.',
      'Designed a human-in-the-loop (HITL) agentic orchestration layer inside Symphony’s deterministic engine, supporting AI agents as first-class nodes with approval gates for compliant enterprise workflows (expense adjudication, legal review).',
      'Built LLM-powered workflow authoring and a RAG-based retrieval and grounding semantic Q/A layer over workflow definitions and execution context for natural-language generation and interactive debugging.',
      'Led design reviews across engineering and product teams to ship Symphony’s LLM/RAG features to production, establishing automated evaluation pipelines and observability telemetry for quality, latency, and reliability.',
    ],
  },
  {
    id: 'linkedin',
    company: 'LinkedIn',
    role: 'Software Engineer',
    period: 'Jan 2024 — Jun 2024',
    accent: 'amber',
    headlineMetric: '$20M/year saved · Petabyte-scale streaming ETL',
    stack: ['Java', 'Kafka', 'Apache Iceberg', 'Apache Gobblin', 'Apache Flink', 'Hive', 'Helix', 'HDFS', 'YARN'],
    summary:
      'Operated petabyte-scale daily streaming ingestion pipelines and prototyped next-generation Apache Flink ETL for LinkedIn’s Data Infrastructure (Fast Ingest) org.',
    highlights: [
      'Executed the Local Consumption migration in LinkedIn’s Data Infrastructure org (Fast Ingest), moving consumers from aggregated to production Kafka clusters and saving $20M/year.',
      'Operated petabyte-scale daily streaming ingestion pipelines (Kafka, Gobblin) writing to HDFS and exposing Iceberg and Hive tables for analytics and ML training workloads.',
      'Prototyped LinkedIn’s next-generation streaming ingestion architecture on Apache Flink, evaluating throughput, fault tolerance, and scalability for petabyte-scale ETL.',
    ],
  },
  {
    id: 'visa',
    company: 'Visa',
    role: 'Senior Software Engineer',
    period: 'Jul 2021 — Jan 2024',
    accent: 'violet',
    headlineMetric: '3 OVN microservices · -75% ETL latency · Temporal canaries',
    stack: ['Go', 'Java', 'Kubernetes', 'Temporal', 'gRPC', 'Kafka', 'Docker', 'Cassandra', 'MySQL'],
    summary:
      'Built and operated core distributed microservices for Open Visa Net (OVN), Visa’s next-generation cloud-native payment network replacing legacy mainframes.',
    highlights: [
      'Built and operated 3 production microservices end-to-end for Open Visa Net (OVN), Visa’s next-generation distributed payment network, owning architecture, deployment, and production reliability.',
      'Built an event-driven Kubernetes/Kafka ETL service compiling raw profile data into BoltDB via a custom Xtext grammar, cutting conversion time by 75% with zero manual intervention and autoscaling.',
      'Engineered a fault-tolerant Temporal + gRPC service for canary rollouts of versioned in-memory BoltDB snapshots across production services, ensuring high availability.',
    ],
  },
  {
    id: 'iiith',
    company: 'IIIT Hyderabad',
    role: 'M.S. by Research & B.Tech in Computer Science',
    period: 'Aug 2016 — Apr 2021',
    accent: 'emerald',
    headlineMetric: 'CGPA 8.52/10 · Top 5% Dean’s Merit · 5 Peer-Reviewed Papers',
    stack: ['Research', 'Data Mining', 'Machine Learning', 'Algorithms', 'Python', 'C++'],
    summary:
      'Dual-degree researcher in the Data Science & Analytics Center (DSAC) lab, publishing 5 peer-reviewed papers in IEEE Access, IEEE BigData, IEEE ICDMW, and Springer BDA.',
    highlights: [
      'Graduated with M.S. by Research & B.Tech in Computer Science (CGPA: 8.52/10), named to the Dean’s Merit List (Top 5%).',
      'Ranked AIR 1433 in JEE Advanced 2016 among ~150,000+ top candidates nationwide.',
      'Published 5 peer-reviewed journal and conference papers on large-scale spatiotemporal high-utility pattern mining.',
    ],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'gemma4-vla',
    title: 'Gemma 4 E2B Single-Pass VLA',
    tagline: 'Real-time 21.3 Hz robotic arm control via GRPO Reinforcement Learning + 203 MB LoRA',
    category: 'Robotics & VLA',
    featured: true,
    badge: 'White Circle Halo Competition',
    metrics: [
      { label: 'LIBERO 4-Suite', value: '85.0%' },
      { label: 'Control Loop', value: '21.3 Hz' },
      { label: 'Adapter Size', value: '203 MB' },
    ],
    stack: ['PyTorch', 'RL (GRPO)', 'LoRA', 'MuJoCo', 'Gemma 4 E2B', 'LIBERO'],
    summary:
      'Trained Google’s Gemma 4 E2B multimodal model with Group Relative Policy Optimization (GRPO) to control a robotic manipulator in a single forward pass at 21.3 Hz — achieving 85% success across 40 LIBERO manipulation tasks and beating OpenVLA-7B while preserving general conversational ability.',
    architecture: [
      'Single-pass visuomotor action decoding directly from Gemma 4 E2B embeddings — eliminating slow multi-step diffusion denoising bottlenecks for 21.3 Hz real-time control.',
      'Trained via GRPO reinforcement learning inside MuJoCo / LIBERO 4-suite benchmarks across 40 distinct manipulation tasks.',
      'Compact 203 MB LoRA adapter leaves base weights untouched so the model retains full general-purpose chat & reasoning alongside embodied control.',
    ],
    links: [
      {
        label: 'Live HuggingFace Space',
        url: 'https://huggingface.co/spaces/pradeeppallikila/gemma4-e2b-libero-4suite-vla',
        type: 'huggingface',
      },
    ],
    blueprintId: 'vla',
  },
  {
    id: 'prefix-llm-router',
    title: 'Prefix-Aware Distributed LLM Inference Router',
    tagline: 'Stateful Go inference gateway with in-memory Radix Tree KV-cache affinity routing',
    category: 'LLM Systems',
    featured: true,
    badge: 'LLM Infrastructure',
    metrics: [
      { label: 'KV-Cache Hit', value: '+64%' },
      { label: 'p95 TTFT', value: '-48%' },
      { label: 'Peak Throughput', value: '1.7×' },
    ],
    stack: ['Go', 'gRPC', 'vLLM', 'SGLang', 'Prometheus', 'Python', 'SSE'],
    summary:
      'Built a high-concurrency stateful Go inference gateway that routes multi-turn agentic LLM traffic across vLLM and SGLang worker pools using an in-memory Radix Tree for prefix-cache affinity combined with live GPU telemetry.',
    architecture: [
      'In-memory Radix Tree tracks token-prefix residency across distributed vLLM/SGLang workers, maximizing KV-cache reuse on multi-turn agentic and RAG workloads.',
      'Composite scoring function balances longest-prefix cache affinity against live queue depth, GPU KV-cache memory pressure, and Prometheus telemetry.',
      'End-to-end gRPC/SSE streaming with backpressure enforcement sustains 1.7× higher peak throughput without violating Time-Per-Output-Token (TPOT) SLAs.',
    ],
    links: [
      {
        label: 'GitHub Profile',
        url: 'https://github.com/pradeepppc',
        type: 'github',
      },
    ],
    blueprintId: 'router',
  },
  {
    id: 'mini-sglang',
    title: 'Mini-SGLang: Lightweight LLM Inference Engine',
    tagline: 'From-scratch LLM serving engine with RadixAttention, Paged KV-Cache & Tensor Parallelism',
    category: 'LLM Systems',
    featured: true,
    badge: 'Systems from Scratch',
    metrics: [
      { label: 'Attention', value: 'Radix + Paged' },
      { label: 'Scheduling', value: 'Continuous' },
      { label: 'Parallelism', value: 'Multi-GPU TP' },
    ],
    stack: ['Python', 'PyTorch', 'CUDA', 'FlashInfer', 'OpenAI API'],
    summary:
      'Engineered an end-to-end LLM inference and serving engine from scratch implementing modern serving primitives: RadixAttention with LRU KV eviction, paged KV-cache memory management, chunked prefill, continuous batching, and Tensor Parallelism.',
    architecture: [
      'RadixAttention tree manages shared system-prompt and multi-turn KV blocks with automatic reference counting and LRU eviction.',
      'Paged KV-cache block allocator paired with FlashInfer kernels eliminates memory fragmentation and maximizes batch utilization.',
      'Continuous batching + chunked prefill scheduler prevents long prefills from stalling active decode steps, exposed via an OpenAI-compatible streaming HTTP API.',
    ],
    links: [
      {
        label: 'GitHub Profile',
        url: 'https://github.com/pradeepppc',
        type: 'github',
      },
    ],
    blueprintId: 'minisglang',
  },
  {
    id: 'symphony-agentic',
    title: 'Symphony Agentic & HITL Orchestration (Google)',
    tagline: 'Enterprise deterministic workflow engine extended with AI agent nodes, RAG Q/A & approval gates',
    category: 'Distributed Systems',
    featured: true,
    badge: 'Production @ Google',
    metrics: [
      { label: 'Scale', value: '200M+ / yr' },
      { label: 'Onboarding', value: '1–2 days' },
      { label: 'Node Catalog', value: '10×' },
    ],
    stack: ['Java', 'Kotlin', 'gRPC', 'LLMs', 'RAG', 'Eval Pipelines'],
    summary:
      'Production architecture at Google bringing LLM-powered agentic nodes, sandboxed plug-in onboarding, RAG-grounded semantic debugging, and compliant Human-in-the-Loop (HITL) approval gates to a 200M+ workflow/year deterministic engine.',
    architecture: [
      'LLM-compatible override interface + sandboxed verification loop compressed partner integration timelines from 3–5 months to 1–2 days.',
      'Deterministic state machine wraps non-deterministic AI agent nodes with auditable HITL approval gates for legal review and expense adjudication.',
      'Automated eval pipelines and telemetry dashboards continuously track RAG grounding faithfulness, latency budgets, and workflow reliability.',
    ],
    links: [],
    blueprintId: 'symphony',
  },
  {
    id: 'neural-nets-scratch',
    title: 'Deep Neural Networks from First Principles',
    tagline: 'Pure NumPy implementation of MLPs, CNNs, RNNs, and custom backpropagation',
    category: 'AI & Search',
    metrics: [
      { label: 'Dependencies', value: 'NumPy Only' },
      { label: 'Architectures', value: 'MLP/CNN/RNN' },
    ],
    stack: ['Python', 'NumPy', 'Backpropagation', 'Deep Learning'],
    summary:
      'Implemented deep feedforward networks, convolutional neural networks (CNNs), and recurrent neural networks (RNNs) with analytical forward and backward passes completely from scratch without autograd.',
    architecture: [
      'Manual derivation and vectorized implementation of im2col convolution, pooling, recurrent BPTT, and gradient checking.',
      'Modular layer & optimizer abstractions mirroring PyTorch internals to validate numerical stability from first principles.',
    ],
    links: [
      {
        label: 'ML Algorithms Repo',
        url: 'https://github.com/pradeepppc/few-ml-algorithms',
        type: 'github',
      },
    ],
  },
  {
    id: 'ultimate-ttt-bot',
    title: 'Adversarial Search Bot (Ultimate Tic-Tac-Toe)',
    tagline: 'Iterative Deepening DFS + Alpha-Beta Pruning — Course Competition Finalist',
    category: 'AI & Search',
    metrics: [
      { label: 'Result', value: 'Finalist' },
      { label: 'Algorithm', value: 'IDDFS + α-β' },
    ],
    stack: ['Python', 'Game Tree Search', 'Alpha-Beta Pruning', 'Heuristics'],
    summary:
      'Built a real-time adversarial game-playing agent using Iterative Deepening Depth-First Search with Alpha-Beta pruning, move ordering, and domain-crafted positional heuristics under strict move time budgets.',
    architecture: [
      'Anytime Iterative Deepening search guarantees an optimal move within tight wall-clock constraints.',
      'Custom multi-board heuristic scoring evaluates local sub-board control, fork threats, and global winning lines.',
    ],
    links: [
      {
        label: 'View on GitHub',
        url: 'https://github.com/pradeepppc/UltimateTicTacToe-Bot',
        type: 'github',
      },
    ],
  },
  {
    id: 'systems-scratch',
    title: 'POSIX C-Shell & Mini SQL Query Engine',
    tagline: 'Low-level OS process control shell in C/C++ and relational SQL parser/executor in Python',
    category: 'Distributed Systems',
    metrics: [
      { label: 'Systems', value: 'OS + DB' },
      { label: 'Languages', value: 'C/C++ & Py' },
    ],
    stack: ['C', 'C++', 'Linux Syscalls', 'Python', 'SQL Parsing'],
    summary:
      'Two foundational systems builds from scratch: a Linux interactive shell supporting piping, I/O redirection, and signal handling, alongside a relational SQL query engine executing joins, projections, and aggregations.',
    architecture: [
      'C-Shell leverages fork/execvp, pipe file descriptors, dup2 redirection, and background job control.',
      'Mini SQL Engine parses SQL ASTs, resolves schema metadata, and executes relational operators over disk-backed CSV tables.',
    ],
    links: [
      {
        label: 'C-Shell Repo',
        url: 'https://github.com/pradeepppc/C-shell',
        type: 'github',
      },
      {
        label: 'Mini-SQL Repo',
        url: 'https://github.com/pradeepppc/mini-sql-engine',
        type: 'github',
      },
    ],
  },
]

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'bigdata-2021-topk',
    title: 'Discovering Top-k Spatial High Utility Itemsets in Very Large Quantitative Spatiotemporal Databases',
    venue: 'IEEE International Conference on Big Data (IEEE BigData)',
    year: 2021,
    type: 'Conference',
    abstract:
      'Proposes a scalable algorithm to directly mine the top-k spatial high-utility itemsets in massive quantitative spatiotemporal databases without requiring users to hand-tune utility thresholds.',
    tags: ['Spatiotemporal Data Mining', 'Top-k Mining', 'High Utility Itemsets'],
    url: 'https://ieeexplore.ieee.org/abstract/document/9671912',
  },
  {
    id: 'bigdata-2021-relative',
    title: 'Discovering Relative High Utility Itemsets in Very Large Transactional Databases Using Null-Invariant Measure',
    venue: 'IEEE International Conference on Big Data (IEEE BigData)',
    year: 2021,
    type: 'Conference',
    abstract:
      'Introduces a flexible model of relative high-utility itemsets using a new null-invariant interestingness measure — utility ratio — to discover high-value patterns resilient to sparse transactions.',
    tags: ['Null-Invariant Measure', 'Utility Ratio', 'Large-Scale Mining'],
    url: 'https://ieeexplore.ieee.org/abstract/document/9672064',
  },
  {
    id: 'ieee-access-2020',
    title: 'Efficient Discovery of Weighted Frequent Neighborhood Itemsets in Very Large Spatiotemporal Databases',
    venue: 'IEEE Access (Peer-Reviewed Journal)',
    year: 2020,
    type: 'Journal',
    impactNote: 'Journal Publication · Extended Research',
    abstract:
      'Extends weighted pattern mining into spatiotemporal neighborhoods with an efficient tree-based mining architecture capable of scaling to very large real-world spatial datasets.',
    tags: ['IEEE Access Journal', 'Neighborhood Itemsets', 'Tree Algorithms'],
    url: 'https://ieeexplore.ieee.org/document/8974289',
  },
  {
    id: 'icdmw-2019',
    title: 'Discovering Spatial Weighted Frequent Itemsets in Spatiotemporal Databases',
    venue: 'IEEE International Conference on Data Mining Workshops (ICDMW)',
    year: 2019,
    type: 'Workshop',
    abstract:
      'Integrates spatial proximity constraints into weighted frequent itemset discovery and introduces a compact tree-based pruning algorithm for fast spatiotemporal pattern extraction.',
    tags: ['IEEE ICDMW', 'Spatial Patterns', 'Weighted Mining'],
    url: 'https://ieeexplore.ieee.org/document/8955579',
  },
  {
    id: 'bda-2019',
    title: 'Discovering Spatial High Utility Frequent Itemsets in Spatiotemporal Databases',
    venue: 'Springer Big Data Analytics (BDA)',
    year: 2019,
    type: 'Conference',
    abstract:
      'Formulates Spatial High Utility Frequent Itemset Mining (SHUFIM) satisfying joint minUtil, maxDist, and minSup constraints across spatiotemporal databases.',
    tags: ['Springer BDA', 'SHUFIM', 'Spatiotemporal'],
    url: 'https://link.springer.com/chapter/10.1007%2F978-3-030-37188-3_17',
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-llm',
    title: 'LLM Systems & Agentic AI',
    accent: 'cyan',
    description: 'Serving engines, KV-cache routing, RAG grounding, and production agent orchestration.',
    skills: [
      { name: 'vLLM & SGLang', usedAt: 'Prefix Router & Mini-SGLang' },
      { name: 'RadixAttention & Paged KV-Cache', usedAt: 'Mini-SGLang & Router' },
      { name: 'Agentic Workflows & HITL', usedAt: 'Google Symphony (200M+/yr)' },
      { name: 'RAG & Semantic Grounding', usedAt: 'Google Symphony Q/A' },
      { name: 'PyTorch & FlashInfer', usedAt: 'Mini-SGLang & Gemma 4 VLA' },
      { name: 'CUDA & Tensor Parallelism', usedAt: 'Mini-SGLang' },
      { name: 'Automated Eval & Telemetry', usedAt: 'Google LLM Production' },
    ],
  },
  {
    id: 'robotics',
    title: 'Robotics, VLAs & RL',
    accent: 'emerald',
    description: 'End-to-end visuomotor policies, reinforcement learning, and real-time control loops.',
    skills: [
      { name: 'Vision-Language-Action (VLA)', usedAt: 'Gemma 4 E2B Single-Pass VLA' },
      { name: 'RL (GRPO)', usedAt: '85% LIBERO 4-Suite Policy' },
      { name: 'LoRA Fine-Tuning', usedAt: '203 MB Adapter preserving chat' },
      { name: 'MuJoCo & LIBERO', usedAt: '40-task Robotics Benchmarks' },
      { name: 'Real-Time Control (21.3 Hz)', usedAt: 'Single-Pass Action Decoding' },
    ],
  },
  {
    id: 'distributed',
    title: 'Distributed Systems & Scale',
    accent: 'amber',
    description: 'Petabyte streaming pipelines, payment networks, and fault-tolerant orchestration.',
    skills: [
      { name: 'gRPC & Protobuf', usedAt: 'Google, Visa, LLM Router' },
      { name: 'Kubernetes & Docker', usedAt: 'Visa OVN Microservices' },
      { name: 'Kafka & Apache Flink', usedAt: 'LinkedIn Fast Ingest ($20M/yr)' },
      { name: 'Apache Iceberg, Gobblin, Hive', usedAt: 'LinkedIn Petabyte ETL' },
      { name: 'Temporal Workflows', usedAt: 'Visa Canary Snapshot Rollouts' },
      { name: 'Cassandra, MySQL, BoltDB', usedAt: 'Visa OVN' },
      { name: 'Prometheus & AWS', usedAt: 'Inference Telemetry & Cloud' },
    ],
  },
  {
    id: 'languages',
    title: 'Core Languages',
    accent: 'violet',
    description: 'Production fluency across systems, ML research, and high-concurrency backends.',
    skills: [
      { name: 'Go', usedAt: 'LLM Router & Visa OVN' },
      { name: 'Python', usedAt: 'PyTorch, Mini-SGLang, VLA, Research' },
      { name: 'Java & Kotlin', usedAt: 'Google Symphony, LinkedIn, Visa' },
      { name: 'C / C++', usedAt: 'CUDA, Systems, IIIT-H' },
      { name: 'SQL', usedAt: 'Analytics & Storage Engines' },
    ],
  },
]
