import { useEffect, useRef } from 'react'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  accent: string
}

interface Pulse {
  from: number
  to: number
  t: number
  speed: number
  color: string
}

export function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = 0
    let visible = true

    const mouse = { x: -9999, y: -9999, active: false }
    const nodes: Node[] = []
    const pulses: Pulse[] = []

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const targetCount = Math.max(26, Math.min(58, Math.floor((width * height) / 22000)))
      nodes.length = 0
      const accents = ['#22d3ee', '#34d399', '#818cf8']
      for (let i = 0; i < targetCount; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          radius: 1.5 + Math.random() * 1.8,
          accent: accents[i % accents.length],
        })
      }
    }

    resize()

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      mouse.active = mouse.y >= 0 && mouse.y <= height
    }

    const onMouseLeave = () => {
      mouse.active = false
    }

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 },
    )
    observer.observe(canvas)

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mouseleave', onMouseLeave)

    const render = () => {
      rafId = requestAnimationFrame(render)
      if (!visible) return

      ctx.clearRect(0, 0, width, height)

      // Update nodes
      if (!reducedMotion) {
        for (const n of nodes) {
          n.x += n.vx
          n.y += n.vy
          if (n.x < 0 || n.x > width) n.vx *= -1
          if (n.y < 0 || n.y > height) n.vy *= -1

          if (mouse.active) {
            const dx = mouse.x - n.x
            const dy = mouse.y - n.y
            const dist = Math.hypot(dx, dy)
            if (dist < 170 && dist > 18) {
              n.x += (dx / dist) * 0.28
              n.y += (dy / dist) * 0.28
            }
          }
        }
      }

      // Draw edges
      const maxDist = 148
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.22
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()

            if (!reducedMotion && pulses.length < 10 && Math.random() < 0.0008) {
              pulses.push({
                from: i,
                to: j,
                t: 0,
                speed: 0.015 + Math.random() * 0.02,
                color: Math.random() > 0.45 ? '#22d3ee' : '#34d399',
              })
            }
          }
        }

        // Mouse attention tether
        if (mouse.active) {
          const mDist = Math.hypot(mouse.x - a.x, mouse.y - a.y)
          if (mDist < 190) {
            const alpha = (1 - mDist / 190) * 0.42
            ctx.strokeStyle = `rgba(52, 211, 153, ${alpha.toFixed(3)})`
            ctx.lineWidth = 1.1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.stroke()
          }
        }
      }

      // Draw pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i]
        p.t += p.speed
        if (p.t >= 1) {
          pulses.splice(i, 1)
          continue
        }
        const a = nodes[p.from]
        const b = nodes[p.to]
        if (!a || !b) continue
        const px = a.x + (b.x - a.x) * p.t
        const py = a.y + (b.y - a.y) * p.t
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(px, py, 2.3, 0, Math.PI * 2)
        ctx.fill()
      }

      // Draw nodes
      for (const n of nodes) {
        ctx.fillStyle = n.accent
        ctx.globalAlpha = 0.72
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  )
}
