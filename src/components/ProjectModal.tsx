import { useEffect, useRef } from 'react'
import { ExternalLink, Layers, X } from 'lucide-react'
import type { ProjectItem } from '../data/portfolio'

interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
  onOpenBlueprint: (id: 'vla' | 'router' | 'minisglang' | 'symphony') => void
}

export function ProjectModal({ project, onClose, onOpenBlueprint }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (project && !dialog.open) {
      dialog.showModal()
    } else if (!project && dialog.open) {
      dialog.close()
    }
  }, [project])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose()
      }}
      className="lab-dialog"
    >
      {project && (
        <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0a0f1a]/95 p-6 shadow-2xl shadow-cyan-950/60 backdrop-blur-xl sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-cyan-400/15 px-2.5 py-0.5 font-mono text-[11px] text-cyan-200 ring-1 ring-cyan-400/30">
                  {project.category}
                </span>
                {project.badge && (
                  <span className="rounded-full bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300 ring-1 ring-emerald-400/25">
                    {project.badge}
                  </span>
                )}
              </div>
              <h3 className="mt-2.5 font-display text-2xl font-bold text-white">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-slate-400">{project.tagline}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-white/8 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Metrics */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-white/8 bg-[#05070B] p-3 font-mono"
              >
                <div className="text-[10px] uppercase tracking-wider text-slate-500">
                  {m.label}
                </div>
                <div className="mt-1 text-lg font-bold text-cyan-300">{m.value}</div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-slate-300">{project.summary}</p>

          {/* Architecture breakdown */}
          <div className="mt-5 rounded-xl border border-white/8 bg-white/[0.02] p-4">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
              <Layers className="h-4 w-4 text-cyan-300" /> System Architecture & Key Decisions
            </div>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
              {project.architecture.map((point, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech stack */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-[#05070B] px-2.5 py-1 font-mono text-xs text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/8 pt-4">
            {project.blueprintId && (
              <button
                type="button"
                onClick={() => {
                  onOpenBlueprint(project.blueprintId!)
                  onClose()
                  document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-400/15 px-4 py-2 font-mono text-xs font-semibold text-emerald-200 ring-1 ring-emerald-400/40 transition hover:bg-emerald-400/25"
              >
                <Layers className="h-3.5 w-3.5" /> View Architecture Blueprint
              </button>
            )}
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400/15 px-4 py-2 font-mono text-xs font-semibold text-cyan-100 ring-1 ring-cyan-400/40 transition hover:bg-cyan-400/25"
              >
                {link.label}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      )}
    </dialog>
  )
}
