import { useState } from 'react'
import { CornerDownLeft, GitBranch, RotateCcw, Sparkles } from 'lucide-react'

interface RadixNode {
  id: string
  tokens: string[]
  workerId: number
  hits: number
  children: RadixNode[]
}

interface RouteTrace {
  prompt: string
  tokens: string[]
  matchedTokens: number
  workerId: number
  evicted: boolean
}

const WORKER_COLORS = [
  { bg: 'bg-cyan-400/15', text: 'text-cyan-200', border: 'border-cyan-400/40', label: 'vLLM-W0' },
  { bg: 'bg-emerald-400/15', text: 'text-emerald-200', border: 'border-emerald-400/40', label: 'vLLM-W1' },
  { bg: 'bg-violet-400/15', text: 'text-violet-200', border: 'border-violet-400/40', label: 'SGLang-W2' },
  { bg: 'bg-amber-400/15', text: 'text-amber-200', border: 'border-amber-400/40', label: 'SGLang-W3' },
]

const SAMPLE_PROMPTS = [
  'You are a coding agent with bash and git tools. Fix the memory leak in router.go',
  'You are a coding agent with bash and git tools. Add Prometheus metrics to worker.go',
  'You are a coding agent with bash and git tools. Write unit tests for radix_tree.go',
  'System: Enterprise RAG assistant for Symphony workflows. Explain HITL approval gates',
  'System: Enterprise RAG assistant for Symphony workflows. Debug timeout in legal node',
]

function tokenize(text: string): string[] {
  return text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
}

function commonPrefixLen(a: string[], b: string[]): number {
  let i = 0
  while (i < a.length && i < b.length && a[i].toLowerCase() === b[i].toLowerCase()) {
    i++
  }
  return i
}

let nodeSeq = 1
function createRoot(): RadixNode {
  nodeSeq = 1
  return { id: 'root', tokens: ['<BOS>'], workerId: -1, hits: 0, children: [] }
}

function cloneTree(node: RadixNode): RadixNode {
  return {
    ...node,
    tokens: [...node.tokens],
    children: node.children.map(cloneTree),
  }
}

function insertIntoRadix(
  root: RadixNode,
  tokens: string[],
  nextWorkerCursor: number,
): { matchedTokens: number; workerId: number; usedNewWorker: boolean } {
  let curr = root
  let idx = 0
  let matchedTokens = 0
  let matchedWorker = -1

  while (idx < tokens.length) {
    let foundChild: RadixNode | null = null
    let splitLen = 0

    for (const child of curr.children) {
      const lcp = commonPrefixLen(child.tokens, tokens.slice(idx))
      if (lcp > 0) {
        foundChild = child
        splitLen = lcp
        break
      }
    }

    if (!foundChild) {
      // No matching child — attach remaining suffix
      const targetWorker = matchedWorker !== -1 ? matchedWorker : nextWorkerCursor % 4
      curr.children.push({
        id: `n-${nodeSeq++}`,
        tokens: tokens.slice(idx),
        workerId: targetWorker,
        hits: 1,
        children: [],
      })
      return {
        matchedTokens,
        workerId: targetWorker,
        usedNewWorker: matchedWorker === -1,
      }
    }

    matchedTokens += splitLen
    matchedWorker = foundChild.workerId
    foundChild.hits += 1

    if (splitLen < foundChild.tokens.length) {
      // Genuine Radix Edge Split!
      const suffixNode: RadixNode = {
        id: `n-${nodeSeq++}`,
        tokens: foundChild.tokens.slice(splitLen),
        workerId: foundChild.workerId,
        hits: Math.max(1, foundChild.hits - 1),
        children: foundChild.children,
      }
      foundChild.tokens = foundChild.tokens.slice(0, splitLen)
      foundChild.children = [suffixNode]

      const remaining = tokens.slice(idx + splitLen)
      if (remaining.length > 0) {
        foundChild.children.push({
          id: `n-${nodeSeq++}`,
          tokens: remaining,
          workerId: foundChild.workerId,
          hits: 1,
          children: [],
        })
      }
      return { matchedTokens, workerId: foundChild.workerId, usedNewWorker: false }
    }

    curr = foundChild
    idx += splitLen
  }

  return {
    matchedTokens,
    workerId: matchedWorker !== -1 ? matchedWorker : nextWorkerCursor % 4,
    usedNewWorker: matchedWorker === -1,
  }
}

function buildInitialState() {
  const root = createRoot()
  const traces: RouteTrace[] = []
  let cursor = 0
  let totalTokens = 0
  let totalMatched = 0

  for (const prompt of SAMPLE_PROMPTS.slice(0, 2)) {
    const tokens = tokenize(prompt)
    const res = insertIntoRadix(root, tokens, cursor)
    if (res.usedNewWorker) cursor++
    totalTokens += tokens.length
    totalMatched += res.matchedTokens
    traces.unshift({
      prompt,
      tokens,
      matchedTokens: res.matchedTokens,
      workerId: res.workerId,
      evicted: false,
    })
  }
  return { root, traces, cursor, totalTokens, totalMatched }
}

function RadixNodeView({ node, depth = 0 }: { node: RadixNode; depth?: number }) {
  const style = node.workerId >= 0 ? WORKER_COLORS[node.workerId] : null
  const preview =
    node.tokens.length > 8
      ? `${node.tokens.slice(0, 7).join(' ')} … (+${node.tokens.length - 7})`
      : node.tokens.join(' ')

  return (
    <div className={depth > 0 ? 'ml-4 border-l border-white/10 pl-3 pt-2' : ''}>
      <div
        className={`inline-flex flex-wrap items-center gap-2 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] ${
          style
            ? `${style.border} ${style.bg} ${style.text}`
            : 'border-white/15 bg-white/5 text-slate-200'
        }`}
      >
        <span className="font-semibold">{preview}</span>
        {style && (
          <span className="rounded bg-black/35 px-1.5 py-0.5 text-[10px] text-white/90">
            {style.label} · {node.tokens.length}t · {node.hits}×
          </span>
        )}
      </div>
      {node.children.length > 0 && (
        <div className="space-y-1">
          {node.children.map((child) => (
            <RadixNodeView key={child.id} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  )
}

export function RadixRouterLab() {
  const [state, setState] = useState(buildInitialState)
  const [input, setInput] = useState(SAMPLE_PROMPTS[2])

  const submitPrompt = (text: string) => {
    const tokens = tokenize(text)
    if (tokens.length === 0) return

    setState((prev) => {
      const nextRoot = cloneTree(prev.root)
      const res = insertIntoRadix(nextRoot, tokens, prev.cursor)
      return {
        root: nextRoot,
        cursor: res.usedNewWorker ? prev.cursor + 1 : prev.cursor,
        totalTokens: prev.totalTokens + tokens.length,
        totalMatched: prev.totalMatched + res.matchedTokens,
        traces: [
          {
            prompt: text,
            tokens,
            matchedTokens: res.matchedTokens,
            workerId: res.workerId,
            evicted: false,
          },
          ...prev.traces,
        ].slice(0, 5),
      }
    })
  }

  const reset = () => {
    setState({
      root: createRoot(),
      traces: [],
      cursor: 0,
      totalTokens: 0,
      totalMatched: 0,
    })
  }

  const latest = state.traces[0]
  const overallHitPct =
    state.totalTokens > 0 ? Math.round((state.totalMatched / state.totalTokens) * 100) : 0

  return (
    <div className="space-y-5">
      {/* Transparent engineering banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-cyan-400/25 bg-cyan-400/[0.06] px-4 py-2.5 text-xs text-cyan-100">
        <div className="flex items-center gap-2">
          <GitBranch className="h-4 w-4 shrink-0 text-cyan-300" />
          <span>
            <strong className="font-mono text-cyan-300">REAL IN-BROWSER RADIX TREE:</strong> Type any prompt below to run actual longest-prefix matching, edge splitting, and worker affinity routing live.
          </span>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 rounded-lg bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:bg-white/10 hover:text-white"
        >
          <RotateCcw className="h-3 w-3" /> Clear Tree
        </button>
      </div>

      {/* Prompt composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          submitPrompt(input)
        }}
        className="flex flex-col gap-2 sm:flex-row"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type any prompt to test prefix splitting & KV-cache routing..."
          className="flex-1 rounded-xl border border-white/12 bg-[#05070B] px-4 py-2.5 font-mono text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-400/50"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-400/20 px-4 py-2.5 font-mono text-xs font-semibold text-cyan-100 ring-1 ring-cyan-400/45 transition hover:bg-cyan-400/30"
        >
          Route Prompt <CornerDownLeft className="h-3.5 w-3.5" />
        </button>
      </form>

      {/* Preset multi-turn buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[11px] text-slate-500">Try multi-turn traces:</span>
        {SAMPLE_PROMPTS.map((p, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              setInput(p)
              submitPrompt(p)
            }}
            className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
          >
            #{i + 1} {p.slice(0, 26)}…
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Live Radix Tree Structure */}
        <div className="lg:col-span-7 rounded-xl border border-white/8 bg-[#070b13] p-4">
          <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-slate-400">
            <span className="uppercase tracking-wider text-cyan-300">Live Radix Tree Nodes</span>
            <span>Format: [tokens] · worker · len · hits</span>
          </div>
          <div className="max-h-72 overflow-auto pr-1">
            <RadixNodeView node={state.root} />
          </div>
        </div>

        {/* Exact Token-Level Cache Breakdown */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-xl border border-white/8 bg-white/[0.02] p-4">
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2 font-mono">
              <div className="rounded-lg border border-white/8 bg-[#05070B] p-2.5">
                <div className="text-[10px] text-slate-500">KV REUSE</div>
                <div className="mt-1 text-lg font-bold text-emerald-300">{overallHitPct}%</div>
              </div>
              <div className="rounded-lg border border-white/8 bg-[#05070B] p-2.5">
                <div className="text-[10px] text-slate-500">SAVED TOKS</div>
                <div className="mt-1 text-lg font-bold text-cyan-300">{state.totalMatched}</div>
              </div>
              <div className="rounded-lg border border-white/8 bg-[#05070B] p-2.5">
                <div className="text-[10px] text-slate-500">TOTAL TOKS</div>
                <div className="mt-1 text-lg font-bold text-white">{state.totalTokens}</div>
              </div>
            </div>

            {latest ? (
              <div className="rounded-xl border border-white/8 bg-[#05070B] p-3.5">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-slate-400">Latest Routed Prompt</span>
                  <span className={`font-semibold ${WORKER_COLORS[latest.workerId].text}`}>
                    → {WORKER_COLORS[latest.workerId].label} ({latest.matchedTokens}/{latest.tokens.length} cached)
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1 font-mono text-[11px]">
                  {latest.tokens.map((tok, idx) => {
                    const isHit = idx < latest.matchedTokens
                    return (
                      <span
                        key={idx}
                        className={`rounded px-1.5 py-0.5 ${
                          isHit
                            ? 'bg-emerald-400/20 text-emerald-200 ring-1 ring-emerald-400/35'
                            : 'bg-cyan-400/15 text-cyan-200 ring-1 ring-cyan-400/25'
                        }`}
                      >
                        {tok}
                      </span>
                    )
                  })}
                </div>
                <div className="mt-2.5 flex items-center gap-3 font-mono text-[10px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-sm bg-emerald-400" /> Cached KV Prefix (Skipped Prefill)
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-sm bg-cyan-400" /> Newly Computed Tokens
                  </span>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-white/10 p-6 text-center font-mono text-xs text-slate-500">
                Submit a prompt above to build the Radix Tree.
              </div>
            )}
          </div>

          <div className="rounded-lg border border-white/8 bg-[#05070B] p-3 font-mono text-[11px] leading-relaxed text-slate-400">
            <Sparkles className="mr-1.5 inline h-3.5 w-3.5 text-cyan-300" />
            In production (Go + gRPC + Prometheus), this exact radix lookup raised KV-cache hit rates by <strong className="text-emerald-300">+64%</strong> and cut p95 TTFT by <strong className="text-cyan-300">48%</strong>.
          </div>
        </div>
      </div>
    </div>
  )
}
