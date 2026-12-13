import { useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowRight,
  Bot,
  Cpu,
  ExternalLink,
  GitBranch,
  Layers,
  Workflow,
} from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { RadixRouterLab } from './labs/RadixRouterLab'

export type BlueprintId = 'vla' | 'router' | 'minisglang' | 'symphony'

interface ArchNode {
  id: string
  step: string
  title: string
  subtitle: string
  detail: string
  metric: string
}

interface Blueprint {
  id: BlueprintId
  tabLabel: string
  shortLabel: string
  category: string
  accent: 'emerald' | 'cyan' | 'violet' | 'amber'
  icon: typeof Bot
  title: string
  summary: string
  headlineMetrics: { label: string; value: string }[]
  stack: string[]
  nodes: ArchNode[]
  benchmark?: {
    title: string
    bars: { name: string; value: number; display: string; highlight?: boolean }[]
  }
  externalLink?: { label: string; url: string }
}

const BLUEPRINTS: Blueprint[] = [
  {
    id: 'vla',
    tabLabel: '01 · Gemma 4 E2B VLA',
    shortLabel: 'Robotics & RL',
    category: 'Embodied Robotics · White Circle Halo Competition',
    accent: 'emerald',
    icon: Bot,
    title: 'Gemma 4 E2B Single-Pass Vision-Language-Action Policy',
    summary:
      'Trained Google’s Gemma 4 E2B with Group Relative Policy Optimization (GRPO) reinforcement learning to control a robotic arm in a single forward pass at 21.3 Hz — achieving 85% success across 40 LIBERO tasks and outperforming OpenVLA-7B with a single 203 MB LoRA adapter while keeping original chat capabilities intact.',
    headlineMetrics: [
      { label: 'LIBERO 4-Suite', value: '85.0%' },
      { label: 'Control Loop', value: '21.3 Hz' },
      { label: 'LoRA Adapter', value: '203 MB' },
    ],
    stack: ['PyTorch', 'GRPO RL', 'LoRA', 'MuJoCo', 'LIBERO', 'Gemma 4 E2B'],
    nodes: [
      {
        id: 'input',
        step: '01',
        title: 'RGB + Language Prompt',
        subtitle: 'Multimodal Observation',
        detail:
          'Ingests live wrist/third-person MuJoCo camera observations paired with natural-language manipulation goals across all 40 LIBERO 4-suite tasks.',
        metric: '40 Tasks',
      },
      {
        id: 'backbone',
        step: '02',
        title: 'Gemma 4 E2B + LoRA',
        subtitle: 'Frozen Base Weights',
        detail:
          'Adapts Gemma 4 E2B with a single 203 MB LoRA adapter so the base multimodal backbone preserves full general-purpose conversational and reasoning abilities.',
        metric: '203 MB',
      },
      {
        id: 'policy',
        step: '03',
        title: 'GRPO RL Policy Head',
        subtitle: 'Single-Pass Decoding',
        detail:
          'Directly decodes continuous robot actions in one forward pass — bypassing iterative diffusion denoising bottlenecks to sustain 21.3 Hz closed-loop control.',
        metric: '21.3 Hz',
      },
      {
        id: 'eval',
        step: '04',
        title: 'MuJoCo Closed-Loop Eval',
        subtitle: 'LIBERO 4-Suite',
        detail:
          'Achieves 85.0% task completion across LIBERO-Spatial, Object, Goal, and Long suites, outperforming the much larger OpenVLA-7B baseline.',
        metric: '85.0% SR',
      },
    ],
    benchmark: {
      title: 'LIBERO 4-Suite Success Rate (40 Tasks)',
      bars: [
        { name: 'Gemma 4 E2B Single-Pass VLA (203 MB LoRA)', value: 85, display: '85.0% · 21.3 Hz', highlight: true },
        { name: 'OpenVLA-7B Baseline', value: 76.5, display: '76.5%' },
      ],
    },
    externalLink: {
      label: 'Open Live HuggingFace Space',
      url: PROFILE.links.vlaDemo,
    },
  },
  {
    id: 'router',
    tabLabel: '02 · Prefix LLM Router',
    shortLabel: 'LLM Inference',
    category: 'Distributed LLM Serving Infrastructure',
    accent: 'cyan',
    icon: GitBranch,
    title: 'Prefix-Aware Distributed LLM Inference Router',
    summary:
      'Stateful Go inference gateway that routes multi-turn agentic LLM traffic across vLLM and SGLang worker pools using an in-memory Radix Tree for KV-cache affinity combined with live GPU telemetry and backpressure.',
    headlineMetrics: [
      { label: 'KV-Cache Hit Rate', value: '+64%' },
      { label: 'p95 TTFT Reduction', value: '-48%' },
      { label: 'Peak Throughput', value: '1.7×' },
    ],
    stack: ['Go', 'gRPC', 'vLLM', 'SGLang', 'Prometheus', 'SSE', 'Python'],
    nodes: [
      {
        id: 'ingress',
        step: '01',
        title: 'gRPC / SSE Gateway',
        subtitle: 'High-Concurrency Go',
        detail:
          'Terminates streaming OpenAI/gRPC requests for multi-turn agentic and RAG workloads with low-overhead token prefix extraction.',
        metric: 'gRPC + SSE',
      },
      {
        id: 'radix',
        step: '02',
        title: 'In-Memory Radix Tree',
        subtitle: 'Longest-Prefix Lookup',
        detail:
          'Tracks live token-prefix residency across the GPU fleet, steering shared system prompts and conversation histories to cache-hot workers.',
        metric: '+64% Hit',
      },
      {
        id: 'scorer',
        step: '03',
        title: 'Load + Pressure Scorer',
        subtitle: 'Prometheus Telemetry',
        detail:
          'Balances cache affinity against live worker queue depths, GPU KV-cache memory pressure, and backpressure signals to prevent hot-spotting.',
        metric: '-48% TTFT',
      },
      {
        id: 'workers',
        step: '04',
        title: 'vLLM / SGLang Pool',
        subtitle: 'SLA-Safe Execution',
        detail:
          'Sustains 1.7× higher peak throughput compared to stateless round-robin while strictly respecting Time-Per-Output-Token (TPOT) SLAs.',
        metric: '1.7× Peak',
      },
    ],
  },
  {
    id: 'minisglang',
    tabLabel: '03 · Mini-SGLang Engine',
    shortLabel: 'CUDA & PyTorch',
    category: 'LLM Serving Engine from Scratch',
    accent: 'violet',
    icon: Cpu,
    title: 'Mini-SGLang: Lightweight LLM Inference Engine',
    summary:
      'Built an end-to-end LLM serving engine from scratch featuring RadixAttention prefix caching with LRU eviction, paged KV-cache management, chunked prefill, continuous batching, Tensor Parallelism, and an OpenAI-compatible streaming API.',
    headlineMetrics: [
      { label: 'KV Cache', value: 'Radix + Paged' },
      { label: 'Batching', value: 'Continuous' },
      { label: 'Scaling', value: 'Multi-GPU TP' },
    ],
    stack: ['Python', 'PyTorch', 'CUDA', 'FlashInfer', 'Tensor Parallelism'],
    nodes: [
      {
        id: 'api',
        step: '01',
        title: 'OpenAI Streaming API',
        subtitle: 'Async Ingress',
        detail:
          'Tokenizes incoming prompts and dispatches concurrent generation requests into the iteration-level continuous batching queue.',
        metric: 'SSE Stream',
      },
      {
        id: 'sched',
        step: '02',
        title: 'Chunked Prefill Scheduler',
        subtitle: 'Continuous Batching',
        detail:
          'Splits long prefills into bounded chunks interleaved with active decode steps so heavy prompts never stall token latency for active users.',
        metric: 'Low Jitter',
      },
      {
        id: 'radixkv',
        step: '03',
        title: 'RadixAttention + Paged KV',
        subtitle: 'LRU Block Eviction',
        detail:
          'Manages shared prefix KV blocks in a reference-counted radix tree backed by a non-contiguous paged memory allocator with automatic LRU eviction.',
        metric: 'Zero Frag',
      },
      {
        id: 'kernels',
        step: '04',
        title: 'FlashInfer + Tensor Parallel',
        subtitle: 'CUDA Execution',
        detail:
          'Executes fused paged attention via FlashInfer kernels and shards linear/attention layers across multiple GPUs with Tensor Parallelism.',
        metric: 'Multi-GPU',
      },
    ],
  },
  {
    id: 'symphony',
    tabLabel: '04 · Google Symphony',
    shortLabel: '200M+ / yr',
    category: 'Production Agentic Orchestration @ Google',
    accent: 'amber',
    icon: Workflow,
    title: 'Symphony Agentic Plug-in & HITL Orchestration',
    summary:
      'Extended Google’s deterministic enterprise workflow engine (200M+ workflows/year) with first-class AI agent nodes, Human-in-the-Loop approval gates, RAG semantic Q/A, and an LLM-compatible plug-in onboarding framework.',
    headlineMetrics: [
      { label: 'Annual Scale', value: '200M+ / yr' },
      { label: 'Onboarding', value: '1–2 days' },
      { label: 'Node Catalog', value: '10× Growth' },
    ],
    stack: ['Java', 'Kotlin', 'gRPC', 'LLMs', 'RAG', 'Eval Pipelines'],
    nodes: [
      {
        id: 'plugin',
        step: '01',
        title: 'Agentic Plug-in Framework',
        subtitle: 'Sandboxed Test Loop',
        detail:
          'LLM-compatible override interface + sandboxed verification loop compressed partner integration onboarding from 3–5 months down to 1–2 days and scaled the catalog 10×.',
        metric: '10× Catalog',
      },
      {
        id: 'rag',
        step: '02',
        title: 'RAG Grounding & Authoring',
        subtitle: 'Semantic Q/A Layer',
        detail:
          'Retrieves workflow definitions and live execution context to power natural-language workflow authoring and interactive root-cause debugging.',
        metric: 'RAG Q/A',
      },
      {
        id: 'hitl',
        step: '03',
        title: 'Deterministic HITL Gates',
        subtitle: 'First-Class Agent Nodes',
        detail:
          'Wraps AI agent decisions inside deterministic state transitions with auditable human approval gates for compliant expense adjudication and legal review.',
        metric: 'Compliant',
      },
      {
        id: 'evals',
        step: '04',
        title: 'Eval & Telemetry Pipelines',
        subtitle: 'Production Reliability',
        detail:
          'Automated evaluation suites and observability telemetry continuously monitor answer grounding quality, p99 latency, and workflow reliability.',
        metric: '200M+ / yr',
      },
    ],
  },
]

const accentStyles = {
  emerald: {
    pill: 'bg-emerald-400/15 text-emerald-200 ring-emerald-400/40',
    border: 'border-emerald-400/40',
    text: 'text-emerald-300',
    badge: 'bg-emerald-400/10 text-emerald-300 ring-emerald-400/30',
  },
  cyan: {
    pill: 'bg-cyan-400/15 text-cyan-200 ring-cyan-400/40',
    border: 'border-cyan-400/40',
    text: 'text-cyan-300',
    badge: 'bg-cyan-400/10 text-cyan-300 ring-cyan-400/30',
  },
  violet: {
    pill: 'bg-violet-400/15 text-violet-200 ring-violet-400/40',
    border: 'border-violet-400/40',
    text: 'text-violet-300',
    badge: 'bg-violet-400/10 text-violet-300 ring-violet-400/30',
  },
  amber: {
    pill: 'bg-amber-400/15 text-amber-200 ring-amber-400/40',
    border: 'border-amber-400/40',
    text: 'text-amber-300',
    badge: 'bg-amber-400/10 text-amber-300 ring-amber-400/30',
  },
}

interface ArchitectureShowcaseProps {
  activeId: BlueprintId
  onChange: (id: BlueprintId) => void
}

export function ArchitectureShowcase({ activeId, onChange }: ArchitectureShowcaseProps) {
  const active = BLUEPRINTS.find((b) => b.id === activeId) ?? BLUEPRINTS[0]
  const [selectedNodeIdx, setSelectedNodeIdx] = useState(0)
  const [routerView, setRouterView] = useState<'radix' | 'blueprint'>('radix')
  const styles = accentStyles[active.accent]
  const activeNode = active.nodes[selectedNodeIdx] ?? active.nodes[0]

  const handleSelectBlueprint = (id: BlueprintId) => {
    onChange(id)
    setSelectedNodeIdx(0)
  }

  return (
    <div className="space-y-6">
      {/* Selector Tabs */}
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {BLUEPRINTS.map((bp) => {
          const Icon = bp.icon
          const isActive = bp.id === active.id
          const s = accentStyles[bp.accent]
          return (
            <button
              key={bp.id}
              type="button"
              onClick={() => handleSelectBlueprint(bp.id)}
              className={`relative flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                isActive
                  ? `${s.border} bg-white/[0.05] shadow-lg shadow-black/40`
                  : 'border-white/8 bg-white/[0.02] hover:border-white/16 hover:bg-white/[0.04]'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <Icon className={`h-4 w-4 ${isActive ? s.text : 'text-slate-400'}`} />
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  {bp.shortLabel}
                </span>
              </div>
              <div className="mt-2 font-mono text-xs font-semibold text-white">
                {bp.tabLabel}
              </div>
            </button>
          )
        })}
      </div>

      {/* Main Blueprint Card */}
      <motion.div
        key={active.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="rounded-2xl border border-white/10 bg-[#080d17]/90 p-5 shadow-2xl shadow-black/50 sm:p-7"
      >
        {active.id === 'router' && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-4">
            <span className="font-mono text-xs text-cyan-300">
              Prefix-Aware Distributed LLM Inference Router
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setRouterView('radix')}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                  routerView === 'radix'
                    ? 'bg-cyan-400/20 text-cyan-200 ring-1 ring-cyan-400/50'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                Interactive Radix Tree
              </button>
              <button
                type="button"
                onClick={() => setRouterView('blueprint')}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                  routerView === 'blueprint'
                    ? 'bg-cyan-400/20 text-cyan-200 ring-1 ring-cyan-400/50'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                System Blueprint
              </button>
            </div>
          </div>
        )}

        {active.id === 'router' && routerView === 'radix' ? (
          <RadixRouterLab />
        ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Interactive Clickable System Pipeline */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1.5 uppercase tracking-wider text-slate-300">
                  <Layers className={`h-3.5 w-3.5 ${styles.text}`} /> System Pipeline (Click any stage)
                </span>
                <span className="text-slate-500">4-Stage Architecture</span>
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {active.nodes.map((node, idx) => {
                  const isNodeActive = idx === selectedNodeIdx
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeIdx(idx)}
                      className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition ${
                        isNodeActive
                          ? `${styles.border} bg-white/[0.06]`
                          : 'border-white/8 bg-[#05070B] hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`font-mono text-[11px] font-bold ${styles.text}`}>
                          STAGE {node.step}
                        </span>
                        <span className="rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-slate-300">
                          {node.metric}
                        </span>
                      </div>
                      <div className="mt-2 font-display text-sm font-bold text-white">
                        {node.title}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-slate-400">
                        {node.subtitle}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Active Stage Inspector */}
            <motion.div
              key={`${active.id}-${activeNode.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="rounded-xl border border-white/10 bg-[#05070B] p-4"
            >
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-white">
                <ArrowRight className={`h-3.5 w-3.5 ${styles.text}`} />
                <span>
                  Stage {activeNode.step}: {activeNode.title}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {activeNode.detail}
              </p>
            </motion.div>

            {/* Optional Verified Benchmark Bar */}
            {active.benchmark && (
              <div className="rounded-xl border border-white/8 bg-[#05070B] p-4">
                <div className="font-mono text-xs font-semibold text-slate-300">
                  {active.benchmark.title}
                </div>
                <div className="mt-3 space-y-3">
                  {active.benchmark.bars.map((bar) => (
                    <div key={bar.name} className="space-y-1">
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className={bar.highlight ? 'font-semibold text-white' : 'text-slate-400'}>
                          {bar.name}
                        </span>
                        <span className={bar.highlight ? 'font-bold text-emerald-300' : 'text-slate-400'}>
                          {bar.display}
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/8">
                        <div
                          className={`h-full rounded-full ${
                            bar.highlight
                              ? 'bg-gradient-to-r from-emerald-500 to-cyan-400'
                              : 'bg-slate-600'
                          }`}
                          style={{ width: `${bar.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Summary, Verified Metrics & Stack */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5 rounded-xl border border-white/8 bg-white/[0.02] p-5">
            <div className="space-y-4">
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] ring-1 ${styles.badge}`}
              >
                {active.category}
              </span>

              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                {active.title}
              </h3>

              <p className="text-sm leading-relaxed text-slate-300">{active.summary}</p>

              <div className="grid grid-cols-3 gap-2 font-mono">
                {active.headlineMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg border border-white/8 bg-[#05070B] p-2.5"
                  >
                    <div className="truncate text-[10px] uppercase text-slate-500">{m.label}</div>
                    <div className={`mt-1 truncate text-sm font-bold ${styles.text}`}>
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {active.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-[#05070B] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {active.externalLink && (
              <a
                href={active.externalLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs font-semibold ring-1 transition hover:brightness-115 ${styles.pill}`}
              >
                {active.externalLink.label}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
        )}
      </motion.div>
    </div>
  )
}
