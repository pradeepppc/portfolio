import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  Command,
  Copy,
  ExternalLink,
  GitBranch,
  Mail,
  Terminal,
  X,
} from 'lucide-react'
import { EXPERIENCES, PROFILE, PROJECTS, PUBLICATIONS } from '../data/portfolio'

interface CommandPaletteProps {
  open: boolean
  initialTab?: 'jump' | 'terminal'
  onClose: () => void
  onSelectBlueprint: (id: 'vla' | 'router' | 'minisglang' | 'symphony') => void
  onCopyEmail: () => void
}

const HELP_TEXT = [
  'Available commands:',
  '  whoami      — Profile summary & frontier focus',
  '  experience  — Google, LinkedIn, Visa, IIIT-H highlights',
  '  projects    — Flagship LLM, VLA Robotics & Systems builds',
  '  papers      — 5 peer-reviewed IEEE & Springer publications',
  '  vla         — Inspect Gemma 4 E2B VLA Architecture',
  '  router      — Inspect Radix-Tree LLM Router Architecture',
  '  contact     — Email, phone, GitHub, LinkedIn, Google Scholar',
  '  clear       — Clear terminal output',
]

export function CommandPalette({
  open,
  initialTab = 'jump',
  onClose,
  onSelectBlueprint,
  onCopyEmail,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [tab, setTab] = useState<'jump' | 'terminal'>(initialTab)
  const [query, setQuery] = useState('')
  const [cmdInput, setCmdInput] = useState('')
  const [history, setHistory] = useState<string[]>([
    'pradeep@frontier-lab:~$ welcome — type "help" to inspect systems, papers & labs.',
  ])

  useEffect(() => {
    setTab(initialTab)
  }, [initialTab, open])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      setTimeout(() => inputRef.current?.focus(), 40)
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const jumpActions = [
    {
      label: 'Inspect Gemma 4 E2B VLA Architecture (85% LIBERO)',
      hint: 'Blueprint',
      icon: Bot,
      run: () => {
        onSelectBlueprint('vla')
        document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' })
        onClose()
      },
    },
    {
      label: 'Inspect Prefix-Aware LLM Inference Router',
      hint: 'Blueprint',
      icon: GitBranch,
      run: () => {
        onSelectBlueprint('router')
        document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' })
        onClose()
      },
    },
    {
      label: 'Jump to Experience (Google · LinkedIn · Visa)',
      hint: 'Section',
      icon: Briefcase,
      run: () => {
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
        onClose()
      },
    },
    {
      label: 'Jump to Research & 5 IEEE/Springer Papers',
      hint: 'Section',
      icon: BookOpen,
      run: () => {
        document.getElementById('publications')?.scrollIntoView({ behavior: 'smooth' })
        onClose()
      },
    },
    {
      label: 'Copy Email (pallikila.pradeep@gmail.com)',
      hint: 'Action',
      icon: Copy,
      run: () => {
        onCopyEmail()
        onClose()
      },
    },
    {
      label: 'Open Live HuggingFace VLA Space',
      hint: 'External',
      icon: ExternalLink,
      run: () => {
        window.open(PROFILE.links.vlaDemo, '_blank', 'noopener,noreferrer')
        onClose()
      },
    },
    {
      label: 'Open Google Scholar Profile',
      hint: 'External',
      icon: ExternalLink,
      run: () => {
        window.open(PROFILE.links.scholar, '_blank', 'noopener,noreferrer')
        onClose()
      },
    },
    {
      label: 'Contact Pradeep',
      hint: 'Section',
      icon: Mail,
      run: () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
        onClose()
      },
    },
  ]

  const filtered = jumpActions.filter((a) =>
    a.label.toLowerCase().includes(query.trim().toLowerCase()),
  )

  const runTerminalCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return
    const next = [...history, `pradeep@frontier-lab:~$ ${raw}`]

    if (cmd === 'help') {
      next.push(...HELP_TEXT)
    } else if (cmd === 'clear') {
      setHistory([])
      setCmdInput('')
      return
    } else if (cmd === 'whoami') {
      next.push(
        `${PROFILE.name} — ${PROFILE.role}`,
        PROFILE.shortBio,
        'Education: IIIT Hyderabad — M.S. by Research & B.Tech CS (CGPA 8.52/10, Top 5% Dean’s Merit, JEE Adv AIR 1433)',
      )
    } else if (cmd === 'experience') {
      EXPERIENCES.forEach((e) => {
        next.push(`• ${e.company} (${e.period}) — ${e.role}: ${e.headlineMetric}`)
      })
    } else if (cmd === 'projects') {
      PROJECTS.slice(0, 4).forEach((p) => {
        next.push(`• ${p.title} — ${p.tagline}`)
      })
    } else if (cmd === 'papers') {
      PUBLICATIONS.forEach((p, idx) => {
        next.push(`[${idx + 1}] (${p.year}) ${p.title} — ${p.venue}`)
      })
      next.push(`Scholar: ${PROFILE.links.scholar}`)
    } else if (cmd === 'contact') {
      next.push(
        `Email:    ${PROFILE.email}`,
        `Phones:   ${PROFILE.phones.join(' | ')}`,
        `GitHub:   ${PROFILE.links.github}`,
        `LinkedIn: ${PROFILE.links.linkedin}`,
        `Scholar:  ${PROFILE.links.scholar}`,
      )
    } else if (cmd === 'vla') {
      onSelectBlueprint('vla')
      document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' })
      onClose()
      return
    } else if (cmd === 'router') {
      onSelectBlueprint('router')
      document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' })
      onClose()
      return
    } else {
      next.push(`command not found: ${cmd}. Type "help" to see available commands.`)
    }

    setHistory(next.slice(-18))
    setCmdInput('')
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose()
      }}
      className="lab-dialog"
    >
      <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0a0f1a]/95 shadow-2xl shadow-cyan-950/50 backdrop-blur-xl">
        {/* Header tabs */}
        <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTab('jump')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs transition ${
                tab === 'jump'
                  ? 'bg-cyan-400/20 text-cyan-200 ring-1 ring-cyan-400/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Command className="h-3.5 w-3.5" /> Quick Jump
            </button>
            <button
              type="button"
              onClick={() => setTab('terminal')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs transition ${
                tab === 'terminal'
                  ? 'bg-emerald-400/20 text-emerald-200 ring-1 ring-emerald-400/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Terminal className="h-3.5 w-3.5" /> Interactive CLI
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/8 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {tab === 'jump' ? (
          <div className="p-4">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search labs, projects, publications, or actions..."
              className="w-full rounded-xl border border-white/10 bg-[#05070B] px-3.5 py-2.5 font-mono text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400/50"
            />
            <div className="mt-3 max-h-72 space-y-1 overflow-y-auto">
              {filtered.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={item.run}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-slate-200 transition hover:bg-white/8 hover:text-white"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-cyan-300" />
                      {item.label}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-[11px] text-slate-500">
                      {item.hint}
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        ) : (
          <div className="p-4 font-mono text-xs">
            <div className="h-64 overflow-y-auto rounded-xl border border-white/8 bg-[#05070B] p-3.5 text-slate-300 space-y-1.5">
              {history.map((line, i) => (
                <div
                  key={i}
                  className={
                    line.startsWith('pradeep@frontier-lab')
                      ? 'text-emerald-300'
                      : 'text-slate-300 whitespace-pre-wrap'
                  }
                >
                  {line}
                </div>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                runTerminalCommand(cmdInput)
              }}
              className="mt-3 flex items-center gap-2 rounded-xl border border-white/10 bg-[#05070B] px-3 py-2"
            >
              <span className="text-emerald-400">$</span>
              <input
                ref={inputRef}
                type="text"
                value={cmdInput}
                onChange={(e) => setCmdInput(e.target.value)}
                placeholder='Type "help", "whoami", "vla", "router", "papers"...'
                className="w-full bg-transparent text-white placeholder-slate-500 outline-none"
              />
            </form>
          </div>
        )}
      </div>
    </dialog>
  )
}
