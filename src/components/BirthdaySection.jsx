import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Flame, PartyPopper, Sparkles, Wind } from 'lucide-react'
import FireworksCanvas from './FireworksCanvas'

// 21 candles nicely arranged across top tier (9) and middle-upper arc (12)
function useCakeCandles() {
  return useMemo(() => {
    const backRow = Array.from({ length: 11 }, (_, i) => {
      const t = i / 10
      const x = 96 + t * 228
      const arc = Math.sin(t * Math.PI) * 14
      return {
        id: i + 1,
        x,
        y: 120 - arc,
        height: 30 + (i % 2) * 5,
        color: i % 3 === 0 ? '#ff7ab2' : i % 3 === 1 ? '#ffe0eb' : '#ffd2a0',
      }
    })
    const frontRow = Array.from({ length: 10 }, (_, i) => {
      const t = i / 9
      const x = 110 + t * 200
      const arc = Math.sin(t * Math.PI) * 8
      return {
        id: i + 12,
        x,
        y: 138 - arc,
        height: 27 + (i % 2) * 4,
        color: i % 3 === 0 ? '#ffd8b0' : i % 3 === 1 ? '#ff99c2' : '#fff0f6',
      }
    })
    return [...backRow, ...frontRow]
  }, [])
}

export default function BirthdaySection({ initialAllBlown = false, onAllBlown, onContinue }) {
  const candles = useCakeCandles()
  const [extinguished, setExtinguished] = useState(() =>
    initialAllBlown ? new Set(candles.map((c) => c.id)) : new Set(),
  )
  const [burstKey, setBurstKey] = useState(1)
  const [wishMessage, setWishMessage] = useState(initialAllBlown)

  const litCount = candles.length - extinguished.size

  const blowCandle = (id) => {
    setExtinguished((prev) => {
      if (prev.has(id)) return prev
      const next = new Set(prev)
      next.add(id)
      if (next.size === candles.length) {
        setBurstKey((k) => k + 1)
        setWishMessage(true)
        onAllBlown?.()
      }
      return next
    })
  }

  const blowAll = () => {
    setExtinguished(new Set(candles.map((c) => c.id)))
    setBurstKey((k) => k + 1)
    setWishMessage(true)
    onAllBlown?.()
  }

  const relightAll = () => {
    setExtinguished(new Set())
    setWishMessage(false)
  }

  return (
    <section
      id="birthday"
      className="section-band theme-birthday"
      aria-label="Birthday and New Year celebration"
    >
      <FireworksCanvas burstKey={burstKey} mode="mixed" active />

      <div className="section-inner narrow" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* New Year 2026 -> 2027 flip badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.45rem 1.15rem',
              borderRadius: '999px',
              background: 'rgba(255, 217, 168, 0.12)',
              border: '1px solid rgba(255, 217, 168, 0.38)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              color: '#ffe3bb',
              marginBottom: '1.15rem',
            }}
          >
            <PartyPopper size={14} color="#ffd9a8" />
            <span style={{ opacity: 0.65, textDecoration: 'line-through' }}>2026</span>
            <span aria-hidden="true">→</span>
            <strong style={{ color: '#fff3da', textShadow: '0 0 12px rgba(255, 217, 168, 0.6)' }}>
              2027 · Age 21
            </strong>
          </div>

          <h2 className="display-title gradient-text" style={{ marginBottom: '0.65rem' }}>
            Happy 21st Birthday, my Little Piggy ❤️
          </h2>
          <p
            className="display-subtitle"
            style={{ color: '#ffe3ee', fontSize: 'clamp(1.25rem, 3.4vw, 1.95rem)', marginBottom: '1.6rem' }}
          >
            Happy New Year, my Sweetheart.
          </p>

          {/* Interactive 21-candle Cake */}
          <div
            className="glass-card"
            style={{
              padding: '1.4rem 1rem 1.6rem',
              maxWidth: 540,
              margin: '0 auto 1.7rem',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
                marginBottom: '0.4rem',
                padding: '0 0.4rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.73rem',
                color: '#ffb8d2',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Flame size={13} color="#ffbe76" />
                {litCount > 0 ? `${litCount} / 21 candles lit` : 'All 21 wishes sent ✨'}
              </span>
              <span>Tap any candle!</span>
            </div>

            <svg
              viewBox="0 0 420 278"
              style={{ width: '100%', maxWidth: 430, height: 'auto', display: 'block', margin: '0 auto' }}
              role="img"
              aria-label="Birthday cake with 21 interactive candles"
            >
              <defs>
                <linearGradient id="cakePlate" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#944b6d" />
                  <stop offset="50%" stopColor="#ffd8e8" />
                  <stop offset="100%" stopColor="#853d60" />
                </linearGradient>
                <linearGradient id="tierBottom" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff88b8" />
                  <stop offset="55%" stopColor="#e2407c" />
                  <stop offset="100%" stopColor="#9e194e" />
                </linearGradient>
                <linearGradient id="tierTop" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffd6e6" />
                  <stop offset="60%" stopColor="#f589b4" />
                  <stop offset="100%" stopColor="#c43870" />
                </linearGradient>
                <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fff7b2" stopOpacity="0.95" />
                  <stop offset="55%" stopColor="#ff9f43" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#ff4f79" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="cakeShine" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fff" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Soft shadow */}
              <ellipse cx="210" cy="256" rx="164" ry="14" fill="rgba(0,0,0,0.45)" />

              {/* Plate */}
              <ellipse cx="210" cy="245" rx="156" ry="18" fill="url(#cakePlate)" opacity="0.92" />
              <ellipse cx="210" cy="242" rx="142" ry="13" fill="#2c091a" opacity="0.35" />

              {/* Bottom tier */}
              <rect x="74" y="176" width="272" height="68" rx="16" fill="url(#tierBottom)" />
              <ellipse cx="210" cy="178" rx="136" ry="18" fill="#ffb8d2" />
              {/* Cream frosting drips on bottom tier */}
              <path
                d="M74 182 Q92 206 112 188 Q132 214 156 188 Q182 210 210 189 Q238 216 266 190 Q294 212 318 188 Q336 204 346 182 L346 176 L74 176 Z"
                fill="#ffeef4"
              />
              {/* Bottom gold pearls */}
              {Array.from({ length: 15 }, (_, i) => (
                <circle
                  key={`bp-${i}`}
                  cx={92 + i * 16.8}
                  cy={240}
                  r="4"
                  fill={i % 2 === 0 ? '#ffd9a8' : '#ffe8f1'}
                />
              ))}

              {/* Top tier */}
              <rect x="106" y="128" width="208" height="58" rx="14" fill="url(#tierTop)" />
              <ellipse cx="210" cy="130" rx="104" ry="17" fill="#ffe4ef" />
              <path
                d="M106 134 Q124 154 144 139 Q166 160 190 140 Q210 158 232 140 Q256 160 278 139 Q298 153 314 134 L314 128 L106 128 Z"
                fill="#fff5f9"
              />
              <rect x="116" y="138" width="38" height="36" rx="12" fill="url(#cakeShine)" opacity="0.5" />

              {/* Center "21" heart topper plaque */}
              <text
                x="210"
                y="224"
                textAnchor="middle"
                fill="#fff4f8"
                style={{
                  fontFamily: 'Playfair Display, Georgia, serif',
                  fontSize: '26px',
                  fontWeight: 700,
                  filter: 'drop-shadow(0 2px 6px rgba(90, 8, 40, 0.7))',
                }}
              >
                Karen · 21
              </text>

              {/* 21 Individual Interactive Candles */}
              {candles.map((c) => {
                const isOut = extinguished.has(c.id)
                const topY = c.y - c.height
                return (
                  <g
                    key={c.id}
                    onClick={() => blowCandle(c.id)}
                    style={{ cursor: isOut ? 'default' : 'pointer' }}
                    role="button"
                    aria-label={isOut ? `Candle ${c.id} blown out` : `Blow out candle ${c.id}`}
                    tabIndex={isOut ? -1 : 0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        blowCandle(c.id)
                      }
                    }}
                  >
                    {/* Wider invisible tap target */}
                    <rect x={c.x - 9} y={topY - 22} width="18" height={c.height + 24} fill="transparent" />
                    {/* Candle stick */}
                    <rect
                      x={c.x - 3.2}
                      y={topY}
                      width="6.4"
                      height={c.height}
                      rx="2.6"
                      fill={c.color}
                      stroke="rgba(160, 20, 74, 0.25)"
                      strokeWidth="0.6"
                    />
                    {/* Wick */}
                    <line
                      x1={c.x}
                      y1={topY}
                      x2={c.x}
                      y2={topY - 5}
                      stroke="#3b1d28"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    {!isOut ? (
                      <g className="candle-flame" style={{ animationDelay: `${(c.id * 0.13) % 0.7}s` }}>
                        <circle cx={c.x} cy={topY - 10} r="10" fill="url(#flameGlow)" />
                        <path
                          d={`M${c.x} ${topY - 17} C${c.x + 4.4} ${topY - 11} ${c.x + 3.6} ${topY - 5} ${c.x} ${topY - 5} C${c.x - 3.6} ${topY - 5} ${c.x - 4.4} ${topY - 11} ${c.x} ${topY - 17} Z`}
                          fill="#ffbe4f"
                        />
                        <path
                          d={`M${c.x} ${topY - 13} C${c.x + 2} ${topY - 10} ${c.x + 1.8} ${topY - 6.5} ${c.x} ${topY - 6.5} C${c.x - 1.8} ${topY - 6.5} ${c.x - 2} ${topY - 10} ${c.x} ${topY - 13} Z`}
                          fill="#fffad1"
                        />
                      </g>
                    ) : (
                      <path
                        className="smoke-wisp"
                        d={`M${c.x} ${topY - 5} Q${c.x + 4} ${topY - 14} ${c.x - 2} ${topY - 22}`}
                        fill="none"
                        stroke="rgba(255, 224, 236, 0.7)"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    )}
                  </g>
                )
              })}
            </svg>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', justifyContent: 'center', marginTop: '0.65rem' }}>
              {litCount > 0 ? (
                <button type="button" className="btn-romantic" onClick={blowAll}>
                  <Wind size={17} />
                  Blow out all 21 candles &amp; make a wish
                </button>
              ) : (
                <>
                  <button type="button" className="btn-romantic" onClick={() => setBurstKey((k) => k + 1)}>
                    <Sparkles size={17} />
                    More fireworks! 🎆
                  </button>
                  <button type="button" className="btn-ghost" onClick={relightAll}>
                    Relight candles
                  </button>
                </>
              )}
            </div>

            {wishMessage && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="handwriting"
                style={{
                  fontSize: '1.48rem',
                  color: '#ffd9a8',
                  margin: '0.9rem 0 0',
                }}
              >
                Wish locked in! (If you wished for me… spoiler: you already won me. 👉👈❤️)
              </motion.p>
            )}
          </div>

          {/* Exact Heartfelt Message */}
          <div
            className="glass-card"
            style={{
              padding: 'clamp(1.35rem, 3.8vw, 2rem)',
              maxWidth: 620,
              margin: '0 auto 1.8rem',
              textAlign: 'center',
            }}
          >
            <p
              style={{
                margin: '0 0 0.85rem',
                fontSize: 'clamp(1.02rem, 2.5vw, 1.16rem)',
                color: '#fff1f7',
                lineHeight: 1.75,
              }}
            >
              Another year begins, and somehow I still get to love the same tiny naughty creature who made my life so much more beautiful.
            </p>
            <p
              className="handwriting"
              style={{
                margin: 0,
                fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                color: '#ffb8d2',
                lineHeight: 1.32,
              }}
            >
              How did I get this lucky? Seriously, what did I do to deserve you? 😭❤️
            </p>
          </div>

          <button type="button" className="btn-romantic" onClick={onContinue}>
            Next: See the bouquet I made you
            <ArrowRight size={17} />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
