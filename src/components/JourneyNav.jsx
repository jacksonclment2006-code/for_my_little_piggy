import { BookHeart, Cake, Flower2, Heart, Lock, Mail, Sparkles } from 'lucide-react'

const ITEMS = [
  { id: 'birthday', label: '21st', icon: Cake },
  { id: 'bouquet', label: 'Roses', icon: Flower2 },
  { id: 'future', label: 'Future', icon: Sparkles },
  { id: 'story', label: 'Story', icon: BookHeart },
  { id: 'proposal', label: 'Ask', icon: Heart },
  { id: 'letter', label: 'Letter', icon: Mail },
]

export default function JourneyNav({
  activeSection,
  maxUnlockedIndex,
  onJump,
  onLockedTap,
}) {
  return (
    <>
      <nav className="journey-nav-desktop" aria-label="Journey progress">
        {ITEMS.map((item, idx) => {
          const isActive = activeSection === item.id
          const isUnlocked = idx <= maxUnlockedIndex
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => (isUnlocked ? onJump(item.id) : onLockedTap?.(item.label))}
              title={isUnlocked ? item.label : `Locked — keep tapping next!`}
              aria-label={isUnlocked ? `Go to ${item.label}` : `${item.label} is locked`}
              aria-current={isActive ? 'step' : undefined}
              aria-disabled={!isUnlocked}
              className={`journey-dot ${isActive ? 'is-active' : ''} ${!isUnlocked ? 'is-locked' : ''}`}
            />
          )
        })}
      </nav>

      <nav className="journey-nav-mobile" aria-label="Journey progress">
        {ITEMS.map((item, idx) => {
          const Icon = isUnlockedIcon(idx, maxUnlockedIndex, item.icon)
          const isActive = activeSection === item.id
          const isUnlocked = idx <= maxUnlockedIndex
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => (isUnlocked ? onJump(item.id) : onLockedTap?.(item.label))}
              aria-current={isActive ? 'step' : undefined}
              aria-disabled={!isUnlocked}
              className={`journey-pill-btn ${isActive ? 'is-active' : ''} ${!isUnlocked ? 'is-locked' : ''}`}
            >
              <Icon size={12} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>
    </>
  )
}

function isUnlockedIcon(idx, maxUnlockedIndex, OriginalIcon) {
  return idx <= maxUnlockedIndex ? OriginalIcon : Lock
}
