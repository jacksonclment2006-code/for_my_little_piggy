import { motion } from 'framer-motion'
import { ArrowRight, BookHeart, CalendarHeart } from 'lucide-react'
import { LOVE_STORY_TIMELINE } from '../data/content'

export default function LoveStorySection({ onContinue }) {
  return (
    <section
      id="story"
      className="section-band theme-story"
      aria-label="Our love story"
    >
      <div className="section-inner narrow">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginBottom: '2.4rem' }}
        >
          <span className="eyebrow">
            <BookHeart size={13} />
            Our Love Story · Honest Confession
          </span>
          <h2 className="display-title gradient-text" style={{ marginBottom: '0.65rem' }}>
            Since That Evening of March 20
          </h2>
          <p className="section-lead" style={{ margin: '0 auto' }}>
            Not a fancy movie script — just a boring guy who sent one request and accidentally found his whole future.
          </p>
        </motion.div>

        {/* Vertical Timeline Letter */}
        <div
          style={{
            position: 'relative',
            paddingLeft: 'clamp(1.7rem, 5vw, 2.8rem)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.65rem',
          }}
        >
          {/* Glowing vertical spine */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '8px',
              top: 12,
              bottom: 12,
              width: 2,
              background: 'linear-gradient(180deg, #ff7eb6 0%, #ff2e6d 55%, #ffd9a8 100%)',
              boxShadow: '0 0 14px rgba(255, 79, 163, 0.65)',
              borderRadius: 99,
            }}
          />

          {LOVE_STORY_TIMELINE.map((chapter, idx) => (
            <motion.article
              key={chapter.date}
              initial={{ opacity: 0, x: -16, y: 18 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card"
              style={{
                position: 'relative',
                padding: 'clamp(1.25rem, 3.8vw, 1.95rem)',
              }}
            >
              {/* Timeline glowing node */}
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: 'calc(-1 * clamp(1.7rem, 5vw, 2.8rem) + 1px)',
                  top: 26,
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  background: '#ff4fa3',
                  border: '3px solid #ffe0ec',
                  boxShadow: '0 0 18px rgba(255, 79, 163, 0.9)',
                }}
              />

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#ffd9a8',
                  marginBottom: '0.45rem',
                }}
              >
                <CalendarHeart size={13} />
                {chapter.date}
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.28rem, 3.2vw, 1.65rem)',
                  margin: '0 0 0.85rem',
                  color: '#fff4f8',
                  lineHeight: 1.24,
                }}
              >
                {chapter.title}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {chapter.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    style={{
                      margin: 0,
                      fontSize: 'clamp(0.96rem, 2.4vw, 1.05rem)',
                      lineHeight: 1.76,
                      color: 'var(--text-soft)',
                    }}
                  >
                    {p}
                  </p>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.3rem' }}>
          <button type="button" className="btn-romantic" onClick={onContinue}>
            Next: One very important question… 👉👈
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  )
}
