import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Heart, Sparkles } from 'lucide-react'
import { FUTURE_DREAMS } from '../data/content'
import FutureIllustration from './FutureIllustrations'

export default function FutureSection({ initialSavedIds = [], onToggleSave, onContinue }) {
  const [savedIds, setSavedIds] = useState(() => new Set(initialSavedIds))
  const [expandedId, setExpandedId] = useState(null)

  const handleSave = (e, id) => {
    e.stopPropagation()
    setSavedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      onToggleSave?.(id, next.has(id))
      return next
    })
  }

  return (
    <section
      id="future"
      className="section-band theme-future"
      aria-label="Our future dreams"
    >
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginBottom: '2.2rem' }}
        >
          <span className="eyebrow">
            <Sparkles size={12} />
            Our Future · Daydreams I Refuse To Give Up
          </span>
          <h2 className="display-title gradient-text" style={{ marginBottom: '0.7rem' }}>
            Every Little Tomorrow With You
          </h2>
          <p className="section-lead" style={{ margin: '0 auto' }}>
            Tap any card for my little secret whisper about it — and heart the ones you want us to do first, Piggy. ({savedIds.size}/{FUTURE_DREAMS.length} saved)
          </p>
        </motion.div>

        <div className="future-grid">
          {FUTURE_DREAMS.map((dream, i) => {
            const isSaved = savedIds.has(dream.id)
            const isExpanded = expandedId === dream.id
            return (
              <motion.article
                key={dream.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: Math.min(i * 0.05, 0.35) }}
                className="future-card"
                onClick={() => setExpandedId(isExpanded ? null : dream.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setExpandedId(isExpanded ? null : dream.id)
                  }
                }}
              >
                <div className="future-art">
                  <FutureIllustration type={dream.illustration} />
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    marginBottom: '0.45rem',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.67rem',
                      letterSpacing: '0.16em',
                      color: '#ff9ac4',
                    }}
                  >
                    {dream.tag}
                  </span>

                  <button
                    type="button"
                    aria-label={isSaved ? `Unsave dream ${dream.title}` : `Save dream ${dream.title}`}
                    onClick={(e) => handleSave(e, dream.id)}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: isSaved ? 'rgba(255, 46, 109, 0.25)' : 'rgba(255, 255, 255, 0.06)',
                      border: isSaved
                        ? '1px solid rgba(255, 117, 173, 0.6)'
                        : '1px solid rgba(255, 173, 207, 0.2)',
                    }}
                  >
                    <Heart
                      size={15}
                      color={isSaved ? '#ff4fa3' : '#f5cfe0'}
                      fill={isSaved ? '#ff4fa3' : 'none'}
                    />
                  </button>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.28rem',
                    lineHeight: 1.25,
                    margin: '0 0 0.55rem',
                    color: '#fff4f8',
                  }}
                >
                  {dream.title}
                </h3>

                <p
                  style={{
                    margin: 0,
                    fontSize: '0.92rem',
                    lineHeight: 1.66,
                    color: 'var(--text-soft)',
                  }}
                >
                  {dream.text}
                </p>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p
                        className="handwriting"
                        style={{
                          margin: '0.85rem 0 0',
                          paddingTop: '0.75rem',
                          borderTop: '1px dashed rgba(255, 173, 207, 0.28)',
                          fontSize: '1.28rem',
                          color: '#ffd9a8',
                        }}
                      >
                        P.S. {dream.whisper}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            )
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.2rem' }}>
          <button type="button" className="btn-romantic" onClick={onContinue}>
            Next: How it started on March 20
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  )
}
