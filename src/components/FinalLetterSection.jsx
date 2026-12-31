import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, RotateCcw, Sparkles } from 'lucide-react'
import { FINAL_LETTER_PARAGRAPHS, FINAL_SIGNATURE_LINES } from '../data/content'

export default function FinalLetterSection({ initialKisses = 0, onSendKiss, onReplay }) {
  const [kisses, setKisses] = useState(initialKisses)
  const [bursts, setBursts] = useState([])

  const triggerKiss = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const baseX = rect.left + rect.width / 2
    const baseY = rect.top + 10
    const nextCount = kisses + 1
    setKisses(nextCount)
    onSendKiss?.(nextCount)

    const icons = ['💋', '❤️', '💖', '😘', '💕']
    const batch = Array.from({ length: 6 }, (_, i) => ({
      id: `${Date.now()}-${i}-${Math.random()}`,
      x: baseX + (Math.random() - 0.5) * 64,
      y: baseY,
      kx: `${((Math.random() - 0.5) * 140).toFixed(0)}px`,
      kr: `${((Math.random() - 0.5) * 32).toFixed(0)}deg`,
      icon: icons[i % icons.length],
    }))
    setBursts((prev) => [...prev, ...batch])
    window.setTimeout(() => {
      const ids = new Set(batch.map((b) => b.id))
      setBursts((prev) => prev.filter((item) => !ids.has(item.id)))
    }, 2000)
  }

  return (
    <section
      id="letter"
      className="section-band theme-letter"
      aria-label="Final love letter"
      style={{ paddingBottom: '7rem' }}
    >
      {/* Floating kiss animation burst */}
      {bursts.map((b) => (
        <span
          key={b.id}
          className="kiss-burst-item"
          aria-hidden="true"
          style={{
            left: b.x,
            top: b.y,
            '--kx': b.kx,
            '--kr': b.kr,
          }}
        >
          {b.icon}
        </span>
      ))}

      <div className="section-inner narrow">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <span className="eyebrow">
              <Sparkles size={12} />
              Final Note · From My Whole Heart
            </span>
            <h2 className="display-title gradient-text">One Last Letter For You</h2>
          </div>

          <div
            className="glass-card-strong"
            style={{
              padding: 'clamp(1.6rem, 4.8vw, 3rem)',
              borderColor: 'rgba(255, 168, 206, 0.36)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              {FINAL_LETTER_PARAGRAPHS.map((para, idx) => (
                <p
                  key={idx}
                  style={{
                    margin: 0,
                    fontSize: 'clamp(0.98rem, 2.5vw, 1.09rem)',
                    lineHeight: 1.82,
                    color: idx === 0 ? '#ffe6f0' : 'var(--text-soft)',
                    fontWeight: idx === 0 ? 500 : 400,
                  }}
                >
                  {para}
                </p>
              ))}
            </div>

            <div
              style={{
                marginTop: '2.1rem',
                paddingTop: '1.7rem',
                borderTop: '1px solid rgba(255, 173, 207, 0.24)',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.45rem',
              }}
            >
              {FINAL_SIGNATURE_LINES.slice(0, 4).map((line) => (
                <p
                  key={line}
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.12rem, 3vw, 1.42rem)',
                    color: '#fff2f7',
                    fontStyle: 'italic',
                  }}
                >
                  {line}
                </p>
              ))}
              <p
                className="handwriting"
                style={{
                  margin: '0.55rem 0 0',
                  fontSize: 'clamp(1.55rem, 4.2vw, 2.1rem)',
                  color: '#ffb8d2',
                  textShadow: '0 0 22px rgba(255, 79, 163, 0.45)',
                }}
              >
                {FINAL_SIGNATURE_LINES[4]}
              </p>
            </div>

            {/* Glowing pulsing heart finale */}
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <div
                className="heartbeat"
                aria-hidden="true"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 78,
                  height: 78,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(255, 79, 163, 0.36), rgba(255, 46, 109, 0.08))',
                  boxShadow: '0 0 38px rgba(255, 46, 109, 0.48)',
                  marginBottom: '1.4rem',
                }}
              >
                <Heart size={40} fill="#ff2e6d" color="#ffd6e6" />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', justifyContent: 'center' }}>
                <button type="button" className="btn-romantic" onClick={triggerKiss}>
                  Send a kiss back 💋
                </button>
                <button type="button" className="btn-ghost" onClick={onReplay}>
                  <RotateCcw size={15} />
                  Replay our journey
                </button>
              </div>

              {kisses > 0 && (
                <p
                  className="handwriting"
                  style={{ fontSize: '1.35rem', color: '#ffd9a8', margin: '1rem 0 0' }}
                >
                  {kisses === 1
                    ? '1 kiss caught! (Still need a thousand more in person.)'
                    : `${kisses} kisses caught and safely stored in my heart.`}
                </p>
              )}
            </div>
          </div>

          <footer
            style={{
              textAlign: 'center',
              marginTop: '2.4rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.12em',
              color: 'rgba(201, 150, 173, 0.72)',
            }}
          >
            FOR KAREN BLESSIE · TURNING 21 · JANUARY 1, 2027
          </footer>
        </motion.div>
      </div>
    </section>
  )
}
