import { useEffect, useRef } from 'react'

const COLORS = ['#ff4fa3', '#ff2457', '#ffb8d2', '#ffd9a8', '#fff0f6', '#d98bff']

function drawHeart(ctx, size) {
  ctx.beginPath()
  ctx.moveTo(0, size * 0.35)
  ctx.bezierCurveTo(-size, -size * 0.35, -size * 0.6, -size * 1.1, 0, -size * 0.45)
  ctx.bezierCurveTo(size * 0.6, -size * 1.1, size, -size * 0.35, 0, size * 0.35)
  ctx.closePath()
  ctx.fill()
}

export default function FireworksCanvas({ burstKey = 0, mode = 'mixed', active = false }) {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const rafRef = useRef(null)
  const lastLaunchRef = useRef(0)

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return undefined

    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, rect.width * dpr)
      canvas.height = Math.max(1, rect.height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const spawnFirework = (x, y, count = 42, hearts = false) => {
      const palette = COLORS
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18
        const speed = 1.4 + Math.random() * 4.4
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (hearts ? 1.2 : 0.4),
          alpha: 1,
          decay: 0.011 + Math.random() * 0.014,
          size: hearts ? 5 + Math.random() * 7 : 2 + Math.random() * 3.5,
          color: palette[Math.floor(Math.random() * palette.length)],
          kind: hearts || (mode === 'mixed' && i % 5 === 0) ? 'heart' : 'spark',
          gravity: hearts ? 0.045 : 0.06,
          spin: (Math.random() - 0.5) * 0.12,
          rot: Math.random() * Math.PI * 2,
        })
      }
    }

    const spawnConfetti = (count = 54) => {
      const rect = canvas.getBoundingClientRect()
      for (let i = 0; i < count; i++) {
        particlesRef.current.push({
          x: rect.width * (0.15 + Math.random() * 0.7),
          y: -12 - Math.random() * 40,
          vx: (Math.random() - 0.5) * 3.6,
          vy: 1.5 + Math.random() * 3.2,
          alpha: 1,
          decay: 0.0055 + Math.random() * 0.004,
          size: 5 + Math.random() * 5,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          kind: i % 4 === 0 ? 'heart' : 'confetti',
          gravity: 0.04,
          spin: (Math.random() - 0.5) * 0.22,
          rot: Math.random() * Math.PI * 2,
        })
      }
    }

    if (burstKey > 0) {
      const rect = canvas.getBoundingClientRect()
      const cx = rect.width * 0.5
      const cy = rect.height * 0.36
      if (mode === 'hearts') {
        spawnFirework(cx, cy, 56, true)
        spawnFirework(rect.width * 0.26, rect.height * 0.44, 30, true)
        spawnFirework(rect.width * 0.74, rect.height * 0.42, 30, true)
        spawnConfetti(60)
      } else {
        spawnFirework(cx, cy, 48, false)
        spawnFirework(rect.width * 0.25, rect.height * 0.28, 36, false)
        spawnFirework(rect.width * 0.76, rect.height * 0.3, 36, false)
        spawnConfetti(48)
      }
    }

    const loop = (now) => {
      const rect = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, rect.width, rect.height)

      if (active && now - lastLaunchRef.current > 1900 && particlesRef.current.length < 180) {
        lastLaunchRef.current = now
        spawnFirework(
          rect.width * (0.18 + Math.random() * 0.64),
          rect.height * (0.14 + Math.random() * 0.32),
          28,
          mode === 'hearts',
        )
      }

      const next = []
      for (const p of particlesRef.current) {
        p.x += p.vx
        p.y += p.vy
        p.vy += p.gravity
        p.vx *= 0.988
        p.alpha -= p.decay
        p.rot += p.spin
        if (p.alpha <= 0.02 || p.y > rect.height + 40) continue

        ctx.save()
        ctx.globalAlpha = Math.max(0, p.alpha)
        ctx.fillStyle = p.color
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)

        if (p.kind === 'heart') {
          drawHeart(ctx, p.size)
        } else if (p.kind === 'confetti') {
          ctx.fillRect(-p.size * 0.6, -p.size * 0.32, p.size * 1.2, p.size * 0.64)
        } else {
          ctx.beginPath()
          ctx.arc(0, 0, p.size, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
        next.push(p)
      }
      particlesRef.current = next
      if (active || next.length > 0) {
        rafRef.current = window.requestAnimationFrame(loop)
      }
    }

    if (active || burstKey > 0) {
      rafRef.current = window.requestAnimationFrame(loop)
    }

    return () => {
      window.removeEventListener('resize', resize)
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
    }
  }, [burstKey, mode, active])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 2,
      }}
    />
  )
}
