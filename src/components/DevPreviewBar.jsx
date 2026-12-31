import { useState } from 'react'
import { ChevronDown, ChevronUp, Eye, Lock, PartyPopper, RotateCcw, Unlock } from 'lucide-react'

const STAGES = [
  { id: 'opening', label: 'Open' },
  { id: 'birthday', label: '21st' },
  { id: 'bouquet', label: 'Roses' },
  { id: 'future', label: 'Future' },
  { id: 'story', label: 'Story' },
  { id: 'proposal', label: 'Ask' },
  { id: 'letter', label: 'Letter' },
]

// ONLY mounted when `?preview=true` is present in the URL.
// Never rendered for normal visitors.
export default function DevPreviewBar({
  modeOverride,
  currentStage,
  onSelectMode,
  onJumpStage,
  onSimulateMidnight,
  onResetProgress,
}) {
  const [open, setOpen] = useState(false)

  return (
    <aside className="dev-preview-bar" aria-label="Developer preview controls">
      <div
        className="glass-card-strong"
        style={{
          padding: open ? '0.6rem 0.72rem' : '0.38rem 0.7rem',
          borderRadius: 16,
          borderColor: 'rgba(255, 217, 168, 0.45)',
          fontSize: '0.72rem',
        }}
      >
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            gap: '0.45rem',
            color: '#ffd9a8',
            fontFamily: 'var(--font-mono)',
            fontWeight: 600,
            fontSize: '0.68rem',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <Eye size={12} />
            PREVIEW
          </span>
          {open ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
        </button>

        {open && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginTop: '0.5rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
              <button
                type="button"
                onClick={() => onSelectMode('locked')}
                style={pillStyle(modeOverride === 'locked')}
              >
                <Lock size={10} /> Locked
              </button>
              <button
                type="button"
                onClick={() => onSelectMode('unlocked')}
                style={pillStyle(modeOverride === 'unlocked')}
              >
                <Unlock size={10} /> Site
              </button>
              <button type="button" onClick={onSimulateMidnight} style={pillStyle(false)}>
                <PartyPopper size={10} /> Unlock
              </button>
              <button type="button" onClick={onResetProgress} style={pillStyle(false)}>
                <RotateCcw size={10} /> Reset
              </button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.28rem' }}>
              {STAGES.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => onJumpStage(st.id)}
                  style={pillStyle(modeOverride !== 'locked' && currentStage === st.id)}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}

function pillStyle(active) {
  return {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.22rem',
    padding: '0.26rem 0.5rem',
    borderRadius: 999,
    fontSize: '0.67rem',
    fontFamily: 'var(--font-mono)',
    background: active ? 'rgba(255, 79, 163, 0.45)' : 'rgba(255, 255, 255, 0.08)',
    border: active ? '1px solid #ffb8d2' : '1px solid rgba(255, 255, 255, 0.16)',
    color: '#fff',
  }
}
