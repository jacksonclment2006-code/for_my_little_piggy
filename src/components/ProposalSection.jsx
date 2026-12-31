import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Heart, Sparkles } from 'lucide-react'
import FireworksCanvas from './FireworksCanvas'

const HILARIOUS_REACTIONS = [
  {
    emoji: '🏃💨',
    badge: 'ESCAPE ATTEMPT #1',
    text: 'EXCUSE ME?! That button just sprinted away faster than your patience on New Year’s Eve! 😭',
    btnLabel: 'Too slow, Piggy! 🏃',
  },
  {
    emoji: '🚨',
    badge: 'EMERGENCY ALERT',
    text: 'WHOA WHOA WHOA! Calling the marriage police right now — Miss Karen just tried to run away from her husband!',
    btnLabel: 'Nope nope nope 💨',
  },
  {
    emoji: '🦑',
    badge: 'KRAKEN BLOCKED',
    text: 'Nice try, Little Kraken! Even eight tentacles cannot catch this button. Tap the glowing pink one instead! 😏',
    btnLabel: 'Can’t catch me! 🦑',
  },
  {
    emoji: '💻',
    badge: 'ERROR 404',
    text: 'System error: "Let me think" is currently out of service due to excessive love for one tiny human.',
    btnLabel: 'Error 404: No 🚫',
  },
  {
    emoji: '😭',
    badge: 'EMOTIONAL DAMAGE',
    text: 'Ouch!! You literally stabbed a poor helpless website developer right in the feelings. Retry with YES immediately.',
    btnLabel: 'Stop chasing me 😭',
  },
  {
    emoji: '🍔',
    badge: 'BRIBE OFFERED',
    text: 'Okay listen: if you press YES, I throw in lifetime snacks, forehead kisses, AND a goofy puppy. Think about the ROI, Madam!',
    btnLabel: 'Take the snacks! 🍟',
  },
  {
    emoji: '🧐',
    badge: 'FINGER CHECK',
    text: 'Wait… did your thumb accidentally slip because you’re too Shorty to reach the YES button? Look straight above me! 👆',
    btnLabel: 'Wrong button! 👆',
  },
  {
    emoji: '📉',
    badge: 'BUTTON TIRED',
    text: 'This button is burning 900 calories dodging you right now. Have mercy on its tiny pixels, Sweetheart! 😂',
    btnLabel: 'I’m sweating! 🥵',
  },
  {
    emoji: '👨‍⚖️',
    badge: 'LEGAL NOTICE',
    text: 'My imaginary lawyer advised me to remind you that you already fell for this idiot back on March 20. Case closed! ⚖️',
    btnLabel: 'Objection overruled!',
  },
  {
    emoji: '🤡',
    badge: 'CLOWN DETECTED',
    text: 'You really tapped a runaway button ten times just to annoy me, didn’t you?! God, I’m so obsessed with you. ❤️',
    btnLabel: 'Still running! 😂',
  },
  {
    emoji: '🔋',
    badge: 'BATTERY LOW',
    text: 'My poor heart is at 2% battery watching you chase the wrong button. Plug it in with a YES, My Love! 👉👈',
    btnLabel: 'Charge me w/ YES!',
  },
  {
    emoji: '🎭',
    badge: 'OSCAR NOMINEE',
    text: 'Amazing dramatic performance, Miss Blessie! Now stop bullying the button and claim your shiny ring already! 💍',
    btnLabel: 'Okay fine, click YES',
  },
  {
    emoji: '🛸',
    badge: 'ALIEN ABDUCTION',
    text: 'NASA just confirmed this button is entering low Earth orbit to escape your thumbs. Give up, Kiddo! 🚀',
    btnLabel: 'Zooming away! 🚀',
  },
  {
    emoji: '👀',
    badge: 'SUSPICIOUS',
    text: 'Wait… why are you STILL tapping it? Are you just reading all my silly jokes?! Okay fair, that’s adorable. 🥹',
    btnLabel: 'Reading jokes? 😏',
  },
  {
    emoji: '💍',
    badge: 'SHINY DISTRACTION',
    text: 'Look over there — a giant sparkling diamond ring!! (Wait no, don’t click me while it’s sparkling!)',
    btnLabel: 'Wrong direction! 💍',
  },
  {
    emoji: '🫠',
    badge: 'MELTED COMPLETELY',
    text: 'I officially ran out of clever excuses. I just really, ridiculously love you, Piggy. Please marry this idiot someday! 👉👈❤️',
    btnLabel: 'Mercy please! 🫠',
  },
]

function AnimatedRing({ celebrate = false }) {
  return (
    <motion.div
      className={celebrate ? '' : 'ring-float'}
      animate={celebrate ? { scale: [1, 1.18, 1.06], rotate: [0, -6, 6, 0] } : undefined}
      transition={{ duration: 0.9 }}
      style={{ display: 'flex', justifyContent: 'center', margin: '0 auto 1rem' }}
    >
      <svg
        width="126"
        height="126"
        viewBox="0 0 150 150"
        fill="none"
        role="img"
        aria-label="Glowing animated diamond engagement ring"
      >
        <defs>
          <radialGradient id="ringAura" cx="50%" cy="42%" r="50%">
            <stop offset="0%" stopColor="#ff9ec7" stopOpacity={celebrate ? '0.82' : '0.46'} />
            <stop offset="60%" stopColor="#ff2e6d" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#ff2e6d" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="bandGold" x1="30" y1="54" x2="120" y2="132" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fff0d4" />
            <stop offset="45%" stopColor="#ffca80" />
            <stop offset="100%" stopColor="#c47e38" />
          </linearGradient>
          <linearGradient id="diamondGrad" x1="56" y1="22" x2="94" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="48%" stopColor="#ffe4f2" />
            <stop offset="100%" stopColor="#ff88b8" />
          </linearGradient>
        </defs>
        <circle cx="75" cy="74" r="68" fill="url(#ringAura)" />
        <circle cx="75" cy="92" r="34" stroke="url(#bandGold)" strokeWidth="10" />
        <circle cx="75" cy="92" r="34" stroke="#fff6df" strokeWidth="1.5" opacity="0.7" />
        <path d="M64 58 L69 44 M86 58 L81 44" stroke="#ffd9a8" strokeWidth="4" strokeLinecap="round" />
        <polygon points="75,20 96,38 75,58 54,38" fill="url(#diamondGrad)" stroke="#fff" strokeWidth="1.6" />
        <polygon points="75,20 84,38 75,58 66,38" fill="#ffffff" opacity="0.45" />
        <line x1="54" y1="38" x2="96" y2="38" stroke="#fff" strokeWidth="1.4" opacity="0.8" />
        <motion.path
          d="M40 34 L43 26 L46 34 L54 37 L46 40 L43 48 L40 40 L32 37 Z"
          fill="#fff5fa"
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.75, 1.15, 0.75] }}
          transition={{ duration: 1.9, repeat: Infinity }}
          style={{ transformOrigin: '43px 37px' }}
        />
        <motion.path
          d="M110 26 L112 20 L114 26 L120 28 L114 30 L112 36 L110 30 L104 28 Z"
          fill="#ffe3bb"
          animate={{ opacity: [1, 0.3, 1], scale: [1.1, 0.7, 1.1] }}
          transition={{ duration: 2.1, repeat: Infinity }}
          style={{ transformOrigin: '112px 28px' }}
        />
      </svg>
    </motion.div>
  )
}

export default function ProposalSection({
  onAnswer,
  onContinue,
}) {
  // Always open on the actual proposal question & runaway button so it is never skipped
  // by a stale localStorage answer from an earlier visit or test run.
  const [answer, setAnswer] = useState(null)
  const [dodgeCount, setDodgeCount] = useState(0)
  const [dodgePos, setDodgePos] = useState({ x: 50, y: 50 }) // percent inside dodge arena
  const [burstKey, setBurstKey] = useState(0)
  const [lastHoverAt, setLastHoverAt] = useState(0)
  const arenaRef = useRef(null)
  const dodgeBtnRef = useRef(null)

  const currentReaction =
    dodgeCount === 0
      ? null
      : HILARIOUS_REACTIONS[(dodgeCount - 1) % HILARIOUS_REACTIONS.length]

  // Dynamically bound the runaway button inside the arena so it NEVER clips on any phone width!
  const triggerDodge = () => {
    setDodgeCount((c) => c + 1)
    setDodgePos((prev) => {
      const arenaW = arenaRef.current?.clientWidth || 300
      const arenaH = arenaRef.current?.clientHeight || 140
      const btnW = Math.min(dodgeBtnRef.current?.offsetWidth || 185, arenaW - 18)
      const btnH = dodgeBtnRef.current?.offsetHeight || 44

      const padX = Math.min(48, Math.max(12, ((btnW / 2 + 8) / arenaW) * 100))
      const padY = Math.min(44, Math.max(20, ((btnH / 2 + 8) / arenaH) * 100))

      const minX = padX
      const maxX = 100 - padX
      const minY = padY
      const maxY = 100 - padY

      let nx = 50
      let ny = 50
      for (let attempt = 0; attempt < 10; attempt++) {
        nx = minX + Math.random() * Math.max(0, maxX - minX)
        ny = minY + Math.random() * Math.max(0, maxY - minY)
        if (Math.hypot(nx - prev.x, ny - prev.y) > 16) break
      }
      return { x: nx, y: ny }
    })
  }

  const handleDodgeHover = (e) => {
    // Only dodge on mouse hover so touchscreens don't double-fire with click/tap
    if (e.pointerType && e.pointerType !== 'mouse') return
    const now = Date.now()
    if (now - lastHoverAt < 180) return
    setLastHoverAt(now)
    triggerDodge()
  }

  const handleDodgePress = (e) => {
    e.preventDefault()
    e.stopPropagation()
    triggerDodge()
  }

  const handleYes = () => {
    setAnswer('yes')
    setBurstKey((k) => k + 1)
    onAnswer?.('yes')
  }

  const yesScale = Math.min(1 + dodgeCount * 0.015, 1.12)

  return (
    <section
      id="proposal"
      className="section-band theme-proposal"
      aria-label="Marriage proposal"
    >
      <FireworksCanvas burstKey={burstKey} mode="hearts" active={answer === 'yes'} />

      <div className="section-inner narrow" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">
            <Sparkles size={12} />
            The Big Question
          </span>

          <AnimatedRing celebrate={answer === 'yes'} />

          <AnimatePresence mode="wait">
            {answer === 'yes' ? (
              <motion.div
                key="yes-screen"
                initial={{ opacity: 0, scale: 0.92, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card-strong"
                style={{ padding: 'clamp(1.5rem, 4.5vw, 2.5rem)' }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.18em',
                    color: '#ffd9a8',
                    marginBottom: '0.65rem',
                  }}
                >
                  OFFICIALLY LOCKED IN · NO REFUNDS
                </div>
                <h2 className="display-title gradient-text" style={{ marginBottom: '0.8rem' }}>
                  Thank You, My Little Wife! 💍❤️
                </h2>
                {dodgeCount > 0 && (
                  <p
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      color: '#ffb8d2',
                      margin: '0 0 0.9rem',
                    }}
                  >
                    (Only took {dodgeCount} hilarious {dodgeCount === 1 ? 'attempt' : 'attempts'} to dodge first. 😂)
                  </p>
                )}
                <p
                  style={{
                    fontSize: 'clamp(1rem, 2.6vw, 1.14rem)',
                    color: '#ffe8f1',
                    lineHeight: 1.72,
                    maxWidth: 520,
                    margin: '0 auto 1rem',
                  }}
                >
                  Okay, I am actually grinning like an absolute maniac right now. You just made this naughty, annoying, hopelessly-in-love guy the happiest man on earth.
                </p>
                <p
                  className="handwriting"
                  style={{
                    fontSize: 'clamp(1.5rem, 4.4vw, 1.95rem)',
                    color: '#ffb8d2',
                    margin: '0 0 1.5rem',
                  }}
                >
                  Lifetime supply of hugs, kitchen kisses &amp; chaos officially reserved for Karen Blessie! 👉👈
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
                  <button type="button" className="btn-romantic" onClick={onContinue}>
                    Next: Final love letter
                    <ArrowRight size={16} />
                  </button>
                  <button type="button" className="btn-ghost" onClick={() => setBurstKey((k) => k + 1)}>
                    <Heart size={16} fill="currentColor" />
                    More fireworks!
                  </button>
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => {
                      setAnswer(null)
                      setDodgeCount(0)
                      setDodgePos({ x: 50, y: 50 })
                    }}
                  >
                    Ask me again 💍
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="proposal-card"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card-strong"
                style={{ padding: 'clamp(1.35rem, 4.2vw, 2.4rem)' }}
              >
                <h2
                  className="display-subtitle gradient-text"
                  style={{ marginBottom: '1rem', fontSize: 'clamp(1.55rem, 5vw, 2.3rem)' }}
                >
                  So, Miss Karen Blessie... 👉👈
                </h2>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.72rem',
                    maxWidth: 560,
                    margin: '0 auto 1.35rem',
                    fontSize: 'clamp(0.95rem, 2.5vw, 1.07rem)',
                    lineHeight: 1.7,
                    color: '#fce8f0',
                  }}
                >
                  <p style={{ margin: 0 }}>I know I&apos;m a naughty, annoying, slightly crazy guy.</p>
                  <p style={{ margin: 0 }}>I can&apos;t promise I&apos;ll make you happy every single second of your life.</p>
                  <p style={{ margin: 0 }}>
                    But I can promise that I&apos;ll try my best to love you, take care of you, annoy you, make you laugh, and give you a life filled with beautiful memories.
                  </p>
                  <p style={{ margin: 0 }}>
                    I have planned way too many things to do together, and I genuinely can&apos;t wait to experience all of them with you.
                  </p>
                  <p style={{ margin: '0.15rem 0 0', color: '#ffb8d2', fontWeight: 500 }}>
                    And I have one very important question for my favorite tiny baby...
                  </p>
                </div>

                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.22rem, 3.8vw, 1.65rem)',
                    fontStyle: 'italic',
                    color: '#ffe3bb',
                    margin: '0 0 0.45rem',
                  }}
                >
                  Would you like to take my name for the rest of your life?
                </p>
                <p
                  className="neon-text"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.42rem, 4.6vw, 2.15rem)',
                    fontWeight: 700,
                    margin: '0 0 1.4rem',
                  }}
                >
                  Will you marry this naughty guy? 👉👈❤️
                </p>

                {/* YES Button stays anchored, proud, and gently grows */}
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.75rem' }}>
                  <motion.button
                    type="button"
                    className="btn-romantic"
                    onClick={handleYes}
                    animate={{ scale: yesScale }}
                    transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                    style={{ width: '100%', maxWidth: 320, fontSize: '1.05rem', minHeight: 56 }}
                  >
                    <Heart size={18} fill="currentColor" />
                    YES, MY IDIOT ❤️
                  </motion.button>
                </div>

                {/* Hilarious escalating reaction popup card on EVERY attempt */}
                <AnimatePresence mode="wait">
                  {currentReaction && (
                    <motion.div
                      key={dodgeCount}
                      initial={{ opacity: 0, scale: 0.85, y: 8, rotate: -2 }}
                      animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: -6 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                      role="status"
                      aria-live="polite"
                      style={{
                        margin: '0.75rem auto 0.65rem',
                        padding: '0.85rem 1rem',
                        maxWidth: 440,
                        borderRadius: 18,
                        background: 'rgba(255, 46, 109, 0.16)',
                        border: '1px solid rgba(255, 168, 206, 0.45)',
                        boxShadow: '0 0 24px rgba(255, 46, 109, 0.25)',
                      }}
                    >
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.66rem',
                          letterSpacing: '0.16em',
                          color: '#ffd9a8',
                          marginBottom: '0.28rem',
                        }}
                      >
                        <span style={{ fontSize: '1.15rem' }}>{currentReaction.emoji}</span>
                        <span>
                          {currentReaction.badge} · TRY #{dodgeCount}
                        </span>
                      </div>
                      <p
                        style={{
                          margin: 0,
                          fontSize: 'clamp(0.88rem, 2.4vw, 0.96rem)',
                          lineHeight: 1.5,
                          color: '#fff4f8',
                          fontWeight: 500,
                        }}
                      >
                        {currentReaction.text}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Safe Phone-Bounded Dodge Arena (never clips off screen!) */}
                <div
                  ref={arenaRef}
                  className="dodge-arena"
                  aria-label="Playful runaway button area"
                >
                  <motion.button
                    ref={dodgeBtnRef}
                    type="button"
                    className="btn-ghost dodge-btn"
                    onPointerEnter={handleDodgeHover}
                    onClick={handleDodgePress}
                    initial={{ left: '50%', top: '50%', x: '-50%', y: '-50%', rotate: 0 }}
                    animate={{
                      left: `${dodgePos.x}%`,
                      top: `${dodgePos.y}%`,
                      x: '-50%',
                      y: '-50%',
                      rotate: dodgeCount === 0 ? 0 : dodgeCount % 2 === 0 ? -3 : 3,
                    }}
                    transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                    style={{
                      position: 'absolute',
                      minHeight: 44,
                      padding: '0.58rem 1.05rem',
                      fontSize: '0.84rem',
                      whiteSpace: 'nowrap',
                      touchAction: 'manipulation',
                    }}
                  >
                    {currentReaction ? currentReaction.btnLabel : 'Let me think, naughty guy 😏'}
                  </motion.button>
                </div>

                {dodgeCount >= 3 && (
                  <p
                    style={{
                      margin: '0.4rem 0 0',
                      fontSize: '0.72rem',
                      color: 'rgba(201, 150, 173, 0.72)',
                    }}
                  >
                    (In real life you always get zero pressure — this button is just being dramatic. ❤️)
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
