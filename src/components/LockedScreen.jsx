import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Lock, RefreshCw, Sparkles, Clock } from 'lucide-react'
import { EARLY_ACCESS_MESSAGES, RECIPIENT } from '../data/content'

function pad(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0')
}

function getISTFormatted(ms) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date(ms))
  } catch {
    return new Date(ms).toLocaleString()
  }
}

export default function LockedScreen({ remainingMs, nowMs }) {
  const [msgIndex, setMsgIndex] = useState(() =>
    Math.floor(Math.random() * EARLY_ACCESS_MESSAGES.length),
  )
  const [pokeCount, setPokeCount] = useState(0)
  const [shakeKey, setShakeKey] = useState(0)

  const totalSec = Math.max(0, Math.floor(remainingMs / 1000))
  const days = Math.floor(totalSec / 86400)
  const hours = Math.floor((totalSec % 86400) / 3600)
  const minutes = Math.floor((totalSec % 3600) / 60)
  const seconds = totalSec % 60

  const currentMsg = EARLY_ACCESS_MESSAGES[msgIndex]

  const cycleMessage = () => {
    setShakeKey((k) => k + 1)
    setPokeCount((c) => c + 1)
    setMsgIndex((prev) => {
      let next = Math.floor(Math.random() * EARLY_ACCESS_MESSAGES.length)
      if (next === prev) next = (prev + 1) % EARLY_ACCESS_MESSAGES.length
      return next
    })
  }

  return (
    <section
      className="section-band theme-locked"
      aria-label="Birthday surprise locked countdown"
      style={{ minHeight: '100svh', paddingTop: '5.5rem', paddingBottom: '4.5rem', overflowX: 'clip' }}
    >
      <div className="section-inner narrow" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">
            <Lock size={12} />
            Locked until Jan 1, 2027 · 00:00 IST
          </span>

          {/* Interactive cute shaking padlock heart */}
          <motion.button
            key={shakeKey}
            type="button"
            onClick={cycleMessage}
            aria-label="Tap the locked heart for a playful message"
            initial={shakeKey > 0 ? { rotate: -10, scale: 0.94 } : { scale: 0.9 }}
            animate={
              shakeKey > 0
                ? { rotate: [0, -11, 10, -7, 5, 0], scale: [1, 1.08, 1] }
                : { scale: 1 }
            }
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            style={{
              display: 'block',
              margin: '0.4rem auto 1.3rem',
              padding: 0,
            }}
          >
            <svg width="118" height="118" viewBox="0 0 120 120" fill="none" role="img" aria-label="Cute locked glowing heart">
              <defs>
                <radialGradient id="lockHalo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ff4fa3" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#ff4fa3" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="lockHeart" x1="20" y1="26" x2="98" y2="104" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ffc0d9" />
                  <stop offset="50%" stopColor="#ff2e6d" />
                  <stop offset="100%" stopColor="#9c0c40" />
                </linearGradient>
              </defs>
              <circle cx="60" cy="60" r="56" fill="url(#lockHalo)" />
              {/* Padlock shackle */}
              <path
                d="M42 52V38C42 27.5 50.06 19 60 19C69.94 19 78 27.5 78 38V52"
                stroke="#ffe0ec"
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* Heart padlock body */}
              <path
                d="M60 102C60 102 22 79.4 22 54.4C22 42.2 31.4 34 42.6 34C49.5 34 55.4 37.8 60 44C64.6 37.8 70.5 34 77.4 34C88.6 34 98 42.2 98 54.4C98 79.4 60 102 60 102Z"
                fill="url(#lockHeart)"
                stroke="#ffd8e8"
                strokeWidth="2.5"
              />
              {/* Cute peeking eyes */}
              <circle cx="48" cy="60" r="3.4" fill="#2d0418" />
              <circle cx="72" cy="60" r="3.4" fill="#2d0418" />
              <circle cx="49.1" cy="58.8" r="1.2" fill="#fff" />
              <circle cx="73.1" cy="58.8" r="1.2" fill="#fff" />
              {/* Rosy cheeks */}
              <ellipse cx="41" cy="66" rx="4.5" ry="2.6" fill="#ff9ac4" opacity="0.7" />
              <ellipse cx="79" cy="66" rx="4.5" ry="2.6" fill="#ff9ac4" opacity="0.7" />
              {/* Tiny cheeky mouth */}
              <path d="M55 67.5C57 70.5 63 70.5 65 67.5" stroke="#2d0418" strokeWidth="2.4" strokeLinecap="round" />
              {/* Keyhole sparkle */}
              <circle cx="60" cy="80" r="4" fill="#ffe6f0" opacity="0.9" />
              <path d="M60 82L57.5 90H62.5L60 82Z" fill="#ffe6f0" opacity="0.9" />
            </svg>
          </motion.button>

          {/* Teasing message card */}
          <div
            className="glass-card-strong"
            style={{
              padding: 'clamp(1.35rem, 4vw, 2.2rem)',
              maxWidth: 600,
              margin: '0 auto 1.4rem',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={msgIndex}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.18em',
                    color: '#ff9ac4',
                    marginBottom: '0.6rem',
                  }}
                >
                  {currentMsg.tag} · FOR {RECIPIENT.fullName.toUpperCase()}
                </div>
                <h1
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.45rem, 4.4vw, 2.15rem)',
                    lineHeight: 1.24,
                    margin: '0 0 0.75rem',
                    color: '#fff4f8',
                  }}
                >
                  {currentMsg.headline}
                </h1>
                <p
                  style={{
                    margin: 0,
                    fontSize: 'clamp(0.95rem, 2.4vw, 1.05rem)',
                    color: 'var(--text-soft)',
                    lineHeight: 1.68,
                  }}
                >
                  {currentMsg.body}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Live countdown */}
          <div className="countdown-grid" role="timer" aria-live="off">
            <div className="countdown-box">
              <div className="countdown-num">{pad(days)}</div>
              <div className="countdown-label">Days</div>
            </div>
            <div className="countdown-box">
              <div className="countdown-num">{pad(hours)}</div>
              <div className="countdown-label">Hours</div>
            </div>
            <div className="countdown-box">
              <div className="countdown-num">{pad(minutes)}</div>
              <div className="countdown-label">Minutes</div>
            </div>
            <div className="countdown-box">
              <div className="countdown-num">{pad(seconds)}</div>
              <div className="countdown-label">Seconds</div>
            </div>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              color: 'var(--text-muted)',
              marginBottom: '1.5rem',
            }}
          >
            <Clock size={13} color="#ff9ac4" />
            <span>IST right now: {getISTFormatted(nowMs)}</span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
            <button type="button" className="btn-romantic" onClick={cycleMessage}>
              <Heart size={17} fill="currentColor" />
              Try to peek anyway 😏
            </button>
            <button type="button" className="btn-ghost" onClick={cycleMessage}>
              <RefreshCw size={15} />
              Another scolding
            </button>
          </div>

          {pokeCount > 0 && (
            <motion.p
              key={pokeCount}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="handwriting"
              style={{
                fontSize: '1.35rem',
                color: '#ffb8d2',
                marginTop: '1.15rem',
                marginBottom: 0,
              }}
            >
              {pokeCount === 1
                ? 'Still locked! Nice try #1, Miss Piggy. 👉👈'
                : pokeCount < 5
                  ? `Poke #${pokeCount} — wow, zero patience detected! 😭❤️`
                  : pokeCount < 10
                    ? `Poke #${pokeCount}! Are you actually trying to break the lock, Little Kraken?!`
                    : `Poke #${pokeCount}!! Okay fine, you earn 10 extra forehead kisses at midnight.`}
            </motion.p>
          )}

          <p
            style={{
              marginTop: '2.1rem',
              fontSize: '0.82rem',
              color: 'rgba(245, 207, 224, 0.72)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
            }}
          >
            <Sparkles size={14} color="#ffd9a8" />
            This page unlocks automatically at 00:00:00 IST — no refresh needed.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
