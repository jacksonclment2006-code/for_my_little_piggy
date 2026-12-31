import { useMemo } from 'react'

const SYMBOLS = ['❤', '♥', '✦', '❀', '✧', '❥']

export default function AmbientLayer({ mode = 'romantic' }) {
  const particles = useMemo(() => {
    const count = 20
    return Array.from({ length: count }, (_, i) => {
      const seed = (i * 9301 + 49297) % 233280
      const r1 = seed / 233280
      const r2 = ((seed * 3 + 17) % 233280) / 233280
      const r3 = ((seed * 7 + 53) % 233280) / 233280
      const isPetal = i % 3 === 1
      return {
        id: i,
        left: `${(r1 * 96 + 2).toFixed(2)}%`,
        size: isPetal ? 12 + (r2 * 10) : 11 + (r2 * 14),
        duration: `${(14 + r3 * 16).toFixed(1)}s`,
        delay: `${(-r1 * 24).toFixed(1)}s`,
        drift: `${((r2 - 0.5) * 90).toFixed(0)}px`,
        spin: `${((r3 - 0.5) * 280).toFixed(0)}deg`,
        opacity: (0.2 + r3 * 0.36).toFixed(2),
        symbol: SYMBOLS[i % SYMBOLS.length],
        color:
          i % 4 === 0
            ? '#ff4d8d'
            : i % 4 === 1
              ? '#ffb8d2'
              : i % 4 === 2
                ? '#ff2a5f'
                : '#ffd9a8',
      }
    })
  }, [])

  const sparkles = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: `${((i * 37 + 11) % 96) + 2}%`,
      top: `${((i * 53 + 7) % 92) + 4}%`,
      size: 3 + (i % 3) * 2,
      duration: `${3 + (i % 5) * 0.9}s`,
      delay: `${-(i * 0.6)}s`,
    }))
  }, [])

  return (
    <>
      <div
        className="glow-orb"
        style={{
          width: '44vw',
          height: '44vw',
          maxWidth: 460,
          maxHeight: 460,
          top: '-10%',
          left: '-8%',
          background:
            mode === 'locked'
              ? 'radial-gradient(circle, rgba(255, 117, 173, 0.55), transparent 70%)'
              : 'radial-gradient(circle, rgba(255, 46, 109, 0.48), transparent 70%)',
        }}
      />
      <div
        className="glow-orb"
        style={{
          width: '48vw',
          height: '48vw',
          maxWidth: 520,
          maxHeight: 520,
          bottom: '-14%',
          right: '-10%',
          animationDelay: '-7s',
          background: 'radial-gradient(circle, rgba(255, 184, 210, 0.34), transparent 72%)',
        }}
      />
      <div className="ambient-layer" aria-hidden="true">
        {sparkles.map((s) => (
          <span
            key={`sp-${s.id}`}
            className="sparkle-dot"
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              animationDuration: s.duration,
              animationDelay: s.delay,
            }}
          />
        ))}
        {particles.map((p) => (
          <span
            key={p.id}
            className="ambient-particle"
            style={{
              left: p.left,
              fontSize: `${p.size}px`,
              color: p.color,
              animationDuration: p.duration,
              animationDelay: p.delay,
              textShadow: `0 0 10px ${p.color}`,
              '--p-drift': p.drift,
              '--p-spin': p.spin,
              '--p-opacity': p.opacity,
            }}
          >
            {p.symbol}
          </span>
        ))}
      </div>
    </>
  )
}
