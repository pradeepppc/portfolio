import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Bot,
  Check,
  ChevronRight,
  Command,
  Copy,
  Cpu,
  ExternalLink,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  Phone,
  Sparkles,
  Terminal,
} from 'lucide-react'
import {
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  PUBLICATIONS,
  SKILL_GROUPS,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolio'
import { NeuralCanvas } from './components/NeuralCanvas'
import { ArchitectureShowcase, type BlueprintId } from './components/ArchitectureShowcase'
import { CommandPalette } from './components/CommandPalette'
import { ProjectModal } from './components/ProjectModal'

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Robotics & VLA',
  'LLM Systems',
  'Distributed Systems',
  'AI & Search',
]

const accentMap = {
  cyan: {
    text: 'text-cyan-300',
    bg: 'bg-cyan-400/10',
    ring: 'ring-cyan-400/30',
    dot: 'bg-cyan-400',
  },
  emerald: {
    text: 'text-emerald-300',
    bg: 'bg-emerald-400/10',
    ring: 'ring-emerald-400/30',
    dot: 'bg-emerald-400',
  },
  amber: {
    text: 'text-amber-300',
    bg: 'bg-amber-400/10',
    ring: 'ring-amber-400/30',
    dot: 'bg-amber-400',
  },
  violet: {
    text: 'text-violet-300',
    bg: 'bg-violet-400/10',
    ring: 'ring-violet-400/30',
    dot: 'bg-violet-400',
  },
}

export default function App() {
  const [activeBlueprint, setActiveBlueprint] = useState<BlueprintId>('vla')
  const [activeExpId, setActiveExpId] = useState<string>(EXPERIENCES[0].id)
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('All')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [paletteTab, setPaletteTab] = useState<'jump' | 'terminal'>('jump')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 })

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteTab('jump')
        setPaletteOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const filteredProjects =
    projectFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === projectFilter)

  const activeExperience = EXPERIENCES.find((e) => e.id === activeExpId) ?? EXPERIENCES[0]

  return (
    <div className="relative min-h-screen bg-[#05070B] text-slate-100">
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-emerald-400 to-violet-400"
      />

      {/* Sticky Glassmorphic Header */}
      <header className="sticky top-0 z-40 border-b border-white/8 bg-[#05070B]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400/25 to-emerald-400/20 font-mono text-sm font-bold text-cyan-200 ring-1 ring-cyan-400/40 transition group-hover:ring-cyan-300">
              PP
            </span>
            <span className="font-display text-sm font-semibold tracking-tight text-white">
              Pradeep Pallikila
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-slate-400 lg:flex">
            <a href="#architecture" className="transition hover:text-cyan-300">
              Architecture
            </a>
            <a href="#experience" className="transition hover:text-cyan-300">
              Experience
            </a>
            <a href="#projects" className="transition hover:text-cyan-300">
              Projects
            </a>
            <a href="#publications" className="transition hover:text-cyan-300">
              Research
            </a>
            <a href="#skills" className="transition hover:text-cyan-300">
              Stack
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setPaletteTab('jump')
                setPaletteOpen(true)
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-xs text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
            >
              <Command className="h-3.5 w-3.5 text-cyan-300" />
              <span className="hidden sm:inline">Menu</span>
              <kbd className="rounded bg-white/10 px-1 py-0.5 text-[10px] text-slate-400">
                ⌘K
              </kbd>
            </button>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400/15 px-3 py-1.5 font-mono text-xs font-semibold text-cyan-200 ring-1 ring-cyan-400/40 transition hover:bg-cyan-400/25"
            >
              Connect
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="top" className="relative overflow-hidden border-b border-white/8 bg-lab-grid">
        <NeuralCanvas />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 font-mono text-[11px] sm:text-xs text-emerald-200">
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-400" />
              <span>Software Engineer @ Google · Ex-LinkedIn · Ex-Visa · IIIT-H M.S.</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.15rem] lg:leading-[1.06]">
              Closing the loop between{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-emerald-300 to-violet-300 bg-clip-text text-transparent">
                Foundation Models & the Physical World
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              I build the systems that make general-purpose AI fast and reliable enough to act in real time — from{' '}
              <span className="text-emerald-300 font-medium">21.3 Hz RL-trained Vision-Language-Action robots</span> and{' '}
              <span className="text-cyan-300 font-medium">prefix-aware LLM inference engines</span> to{' '}
              <span className="text-violet-300 font-medium">deterministic agentic orchestration at 200M+ workflows/year</span>.
            </p>

            {/* Futuristic Vision / Active Research Thesis Strip */}
            <div className="mt-7 grid gap-2.5 sm:grid-cols-3">
              {[
                {
                  num: 'THESIS 01',
                  title: 'Real-Time Embodied VLAs',
                  desc: 'Single-pass RL policies (>20 Hz) that control hardware without losing general reasoning.',
                  accent: 'text-emerald-300 border-emerald-400/25 bg-emerald-400/[0.05]',
                },
                {
                  num: 'THESIS 02',
                  title: 'Sub-50ms Agentic Inference',
                  desc: 'Radix-tree KV routing, paged memory & FlashInfer for multi-turn multimodal loops.',
                  accent: 'text-cyan-300 border-cyan-400/25 bg-cyan-400/[0.05]',
                },
                {
                  num: 'THESIS 03',
                  title: 'Verifiable Autonomy',
                  desc: 'Deterministic HITL execution & automated evals for high-stakes enterprise & physical action.',
                  accent: 'text-violet-300 border-violet-400/25 bg-violet-400/[0.05]',
                },
              ].map((t) => (
                <div
                  key={t.num}
                  className={`rounded-xl border p-3.5 backdrop-blur-sm ${t.accent}`}
                >
                  <div className="font-mono text-[10px] font-bold tracking-widest opacity-90">
                    {t.num}
                  </div>
                  <div className="mt-1 font-display text-sm font-semibold text-white">
                    {t.title}
                  </div>
                  <div className="mt-1 text-xs leading-relaxed text-slate-400">
                    {t.desc}
                  </div>
                </div>
              ))}
            </div>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#architecture"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
              >
                <Layers className="h-4 w-4" />
                Explore System Blueprints
              </a>
              <a
                href={PROFILE.links.vlaDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-400/10 px-4 py-3 font-mono text-xs font-semibold text-emerald-200 transition hover:bg-emerald-400/20"
              >
                <Bot className="h-4 w-4" />
                Gemma 4 VLA Space
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setPaletteTab('terminal')
                  setPaletteOpen(true)
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 font-mono text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/[0.08]"
              >
                <Terminal className="h-4 w-4 text-cyan-300" />
                Open CLI
              </button>
            </div>
          </motion.div>

          {/* Headline Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-14 grid grid-cols-2 gap-3.5 lg:grid-cols-4"
          >
            {PROFILE.heroMetrics.map((metric) => {
              const a = accentMap[metric.accent]
              return (
                <div
                  key={metric.label}
                  className="spotlight-card rounded-2xl p-4 sm:p-5"
                >
                  <div className={`font-display text-2xl font-bold sm:text-3xl ${a.text}`}>
                    {metric.value}
                  </div>
                  <div className="mt-1.5 font-mono text-xs leading-snug text-slate-400">
                    {metric.label}
                  </div>
                </div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* FLAGSHIP ARCHITECTURE BLUEPRINTS SECTION */}
      <section id="architecture" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" /> Flagship Systems Architecture
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              How my AI, LLM & Robotics systems work.
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Interactive architectural blueprints of my four flagship systems — click any pipeline stage to inspect design decisions, verified benchmarks, and production trade-offs.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <ArchitectureShowcase
            activeId={activeBlueprint}
            onChange={setActiveBlueprint}
          />
        </div>
      </section>

      {/* EXPERIENCE & EDUCATION TIMELINE */}
      <section
        id="experience"
        className="border-y border-white/8 bg-white/[0.015] py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-300">
            Production Track Record
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            From Petabyte Infra to Production Agentic AI
          </h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Left Selector Rail */}
            <div className="lg:col-span-4 flex flex-row gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {EXPERIENCES.map((exp) => {
                const a = accentMap[exp.accent]
                const active = exp.id === activeExperience.id
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => setActiveExpId(exp.id)}
                    className={`min-w-[210px] lg:min-w-0 flex flex-col rounded-xl border p-4 text-left transition ${
                      active
                        ? 'border-cyan-400/45 bg-cyan-400/[0.08] shadow-lg shadow-cyan-950/30'
                        : 'border-white/8 bg-[#090e18] hover:border-white/15 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-base font-bold text-white">
                        {exp.company}
                      </span>
                      <span className={`h-2 w-2 rounded-full ${a.dot}`} />
                    </div>
                    <div className="mt-0.5 text-xs text-slate-300">{exp.role}</div>
                    <div className="mt-2 font-mono text-[11px] text-slate-500">
                      {exp.period}
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Right Detail Panel */}
            <motion.div
              key={activeExperience.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:col-span-8 spotlight-card rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {activeExperience.role}{' '}
                    <span className="text-cyan-300">@ {activeExperience.company}</span>
                  </h3>
                  <div className="mt-1 font-mono text-xs text-slate-400">
                    {activeExperience.period}
                  </div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 font-mono text-xs ring-1 ${
                    accentMap[activeExperience.accent].bg
                  } ${accentMap[activeExperience.accent].text} ${
                    accentMap[activeExperience.accent].ring
                  }`}
                >
                  {activeExperience.headlineMetric}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeExperience.summary}
              </p>

              <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-slate-300">
                {activeExperience.highlights.map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/8 pt-5">
                {activeExperience.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-[#05070B] px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FLAGSHIP PROJECTS SHOWCASE */}
      <section id="projects" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-emerald-300">
              Built from First Principles
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              AI, Robotics & Systems Engineering Projects
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setProjectFilter(cat)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                  projectFilter === cat
                    ? 'bg-cyan-400/20 text-cyan-200 ring-1 ring-cyan-400/50'
                    : 'bg-white/[0.04] text-slate-400 hover:bg-white/[0.08] hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3 }}
              className="spotlight-card group flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-cyan-200">
                    {project.category}
                  </span>
                  {project.badge && (
                    <span className="rounded-full bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300 ring-1 ring-emerald-400/25">
                      {project.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-white group-hover:text-cyan-200 transition">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {project.tagline}
                </p>

                {/* Key Metrics */}
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-lg border border-white/8 bg-[#05070B] px-2.5 py-2 font-mono"
                    >
                      <div className="truncate text-[10px] text-slate-500">{m.label}</div>
                      <div className="mt-0.5 truncate text-xs font-bold text-white">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Stack pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-300 transition hover:text-cyan-200"
                >
                  <Layers className="h-3.5 w-3.5" /> Architecture Deep-Dive
                </button>

                <div className="flex items-center gap-2">
                  {project.blueprintId && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveBlueprint(project.blueprintId!)
                        document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' })
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-400/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-200 ring-1 ring-emerald-400/35 hover:bg-emerald-400/25"
                    >
                      <Layers className="h-3 w-3" /> Blueprint
                    </button>
                  )}
                  {project.links[0] && (
                    <a
                      href={project.links[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200 hover:border-cyan-400/40 hover:text-white"
                    >
                      {project.links[0].label}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* RESEARCH & PUBLICATIONS */}
      <section
        id="publications"
        className="border-y border-white/8 bg-white/[0.015] py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-violet-300">
                <BookOpen className="h-3.5 w-3.5" /> Peer-Reviewed Research · IIIT Hyderabad
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                5 IEEE & Springer Publications
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                Published across IEEE Access, IEEE BigData, IEEE ICDMW, and Springer BDA during my M.S. by Research at the Data Science & Analytics Center (DSAC) Lab.
              </p>
            </div>

            <a
              href={PROFILE.links.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-xl bg-violet-400/15 px-4 py-2.5 font-mono text-xs font-semibold text-violet-200 ring-1 ring-violet-400/40 transition hover:bg-violet-400/25"
            >
              <GraduationCap className="h-4 w-4" />
              Google Scholar Profile
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-9 space-y-3.5">
            {PUBLICATIONS.map((pub) => (
              <a
                key={pub.id}
                href={pub.url}
                target="_blank"
                rel="noopener noreferrer"
                className="spotlight-card group block rounded-2xl p-5 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      <span className="rounded bg-violet-400/15 px-2 py-0.5 text-violet-200 ring-1 ring-violet-400/30">
                        {pub.type} · {pub.year}
                      </span>
                      <span className="text-slate-400">{pub.venue}</span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-white group-hover:text-cyan-200 sm:text-lg transition">
                      {pub.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-400">{pub.abstract}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-cyan-300 group-hover:translate-x-0.5 transition">
                    Paper <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNICAL CAPABILITY MATRIX */}
      <section id="skills" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-cyan-300">
          <Cpu className="h-3.5 w-3.5" /> Production Stack & Research Depth
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Full-Stack Frontier Engineering
        </h2>

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => {
            const a = accentMap[group.accent]
            return (
              <div key={group.id} className="spotlight-card rounded-2xl p-6">
                <div className="flex items-center gap-2.5">
                  <span className={`h-2.5 w-2.5 rounded-full ${a.dot}`} />
                  <h3 className="font-display text-lg font-bold text-white">{group.title}</h3>
                </div>
                <p className="mt-1.5 text-sm text-slate-400">{group.description}</p>

                <div className="mt-4 space-y-2">
                  {group.skills.map((s) => (
                    <div
                      key={s.name}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/6 bg-[#05070B]/80 px-3 py-2 text-xs"
                    >
                      <span className="font-mono font-medium text-slate-100">{s.name}</span>
                      <span className="font-mono text-[11px] text-slate-500">{s.usedAt}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* ABOUT & CONTACT */}
      <section
        id="contact"
        className="border-t border-white/8 bg-gradient-to-b from-white/[0.02] to-[#05070B] py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="spotlight-card overflow-hidden rounded-3xl p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
                <div className="relative h-48 w-48 overflow-hidden rounded-2xl border border-cyan-400/30 shadow-xl shadow-cyan-950/50 sm:h-56 sm:w-56">
                  <img
                    src={`${import.meta.env.BASE_URL}images/pradeep.jpg`}
                    alt="Pradeep Pallikila"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-4 flex items-center gap-2 font-mono text-xs text-emerald-300">
                  <Award className="h-4 w-4" />
                  Dean’s Merit (Top 5%) · JEE Adv AIR 1433
                </div>
              </div>

              <div className="lg:col-span-8 space-y-5">
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-300">
                  Let’s Build Something Extraordinary
                </span>
                <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                  Building at the intersection of AI Systems, LLMs & Robotics?
                </h2>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  Whether it’s squeezing milliseconds out of distributed LLM inference, shipping deterministic agentic orchestration at 200M+ workflows/year, or training real-time Vision-Language-Action policies for robotic manipulation — I love owning hard systems problems from research prototype to production scale.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-mono text-xs font-bold text-slate-950 transition hover:bg-cyan-300"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-4 w-4" /> Copied {PROFILE.email}
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" /> {PROFILE.email}
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 font-mono text-xs font-medium text-white transition hover:border-cyan-400/40 hover:bg-white/[0.08]"
                  >
                    <Mail className="h-4 w-4 text-cyan-300" /> Email Directly
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs text-slate-400">
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-white"
                  >
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" /> LinkedIn
                  </a>
                  <a
                    href={PROFILE.links.scholar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-white"
                  >
                    <GraduationCap className="h-4 w-4" /> Google Scholar
                  </a>
                  <a
                    href={PROFILE.links.vlaDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-emerald-300"
                  >
                    <Bot className="h-4 w-4" /> HuggingFace VLA
                  </a>
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <Phone className="h-3.5 w-3.5" /> {PROFILE.phones[0]}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/8 py-8 text-center font-mono text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <span>© {new Date().getFullYear()} Pradeep Pallikila · Engineered with Vite, React 19, TypeScript & Canvas</span>
          <span>Press ⌘K anywhere for Quick Jump & Interactive CLI</span>
        </div>
      </footer>

      {/* Modals */}
      <CommandPalette
        open={paletteOpen}
        initialTab={paletteTab}
        onClose={() => setPaletteOpen(false)}
        onSelectBlueprint={setActiveBlueprint}
        onCopyEmail={copyEmail}
      />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenBlueprint={setActiveBlueprint}
      />
    </div>
  )
}
