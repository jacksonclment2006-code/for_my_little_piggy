import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'

export default function OpeningSection({ onOpenSurprise }) {
  const [opening, setOpening] = useState(false)

  const handleOpen = () => {
    if (opening) return
    setOpening(true)
    window.setTimeout(() => {
      onOpenSurprise()
    }, 950)
  }

  return (
    <section
      id="opening"
      className="section-band theme-opening"
      aria-label="Opening surprise"
      style={{ minHeight: '100svh', textAlign: 'center' }}
    >
      <div className="section-inner narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">
            <Sparkles size={12} />
            January 1, 2027 · For Karen Blessie
          </span>

          {/* Interactive 3D Envelope */}
          <motion.div
            className={`envelope-stage ${opening ? 'is-open' : ''}`}
            onClick={handleOpen}
            role="button"
            tabIndex={0}
            aria-label="Open love envelope"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                handleOpen()
              }
            }}
            animate={opening ? { y: -10, scale: 1.04 } : { y: [0, -8, 0] }}
            transition={
              opening
                ? { duration: 0.5 }
                : { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            <div className="envelope-body">
              <div className="envelope-letter">
                <span className="handwriting" style={{ fontSize: '1.35rem', color: '#c01c5b' }}>
                  To my Little Piggy ❤️
                </span>
                <p style={{ margin: '0.25rem 0 0', fontSize: '0.82rem', color: '#6b2241', lineHeight: 1.4 }}>
                  Happy 21st Birthday &<br />Happy New Year 2027
                </p>
              </div>
              <div className="envelope-pocket" />
              <div className="envelope-bottom" />
              <div className="envelope-flap" />
              <div className="wax-seal" aria-hidden="true">
                <Heart size={28} fill="#fff4f8" color="#fff4f8" className="heartbeat" />
              </div>
            </div>
          </motion.div>

          {/* Opening Greeting Copy */}
          <motion.h1
            className="display-title gradient-text"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.7 }}
            style={{ marginBottom: '1rem' }}
          >
            Heyyyyyyyyy Sweetheart 👉👈
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            style={{
              maxWidth: 520,
              margin: '0 auto 2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.55rem',
            }}
          >
            <p style={{ margin: 0, fontSize: 'clamp(1.04rem, 2.7vw, 1.22rem)', color: '#ffe8f1' }}>
              Someone very special was born on this day.
            </p>
            <p style={{ margin: 0, fontSize: 'clamp(1rem, 2.5vw, 1.16rem)', color: 'var(--text-soft)' }}>
              Someone who turned a boring guy&apos;s life into something beautiful.
            </p>
            <p
              className="handwriting"
              style={{
                margin: '0.35rem 0 0',
                fontSize: 'clamp(1.6rem, 4.2vw, 2.15rem)',
                color: '#ffb8d2',
                textShadow: '0 0 22px rgba(255, 79, 163, 0.5)',
              }}
            >
              Happy Birthday, my Sweetie ❤️
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.9rem',
            }}
          >
            <button type="button" className="btn-romantic" onClick={handleOpen}>
              <Heart size={18} fill="currentColor" />
              {opening ? 'Opening your surprise…' : 'Open your surprise, Kiddo ❤️'}
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
