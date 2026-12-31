import { Music, Volume2, VolumeX } from 'lucide-react'

export default function MusicPlayer({
  isPlaying,
  isMuted,
  awaitingGesture,
  error,
  sourceMode,
  onToggleMute,
  onUnlockSound,
}) {
  const showTapPrompt = awaitingGesture && !isPlaying && !error

  return (
    <button
      type="button"
      className={`music-pill ${showTapPrompt ? 'needs-tap' : ''}`}
      onClick={showTapPrompt ? onUnlockSound : onToggleMute}
      aria-label={
        showTapPrompt
          ? 'Tap to enable sound'
          : isMuted
            ? 'Unmute romantic music'
            : 'Mute romantic music'
      }
    >
      <span
        style={{
          width: 28,
          height: 28,
          borderRadius: '50%',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          background:
            isPlaying && !isMuted
              ? 'linear-gradient(135deg, #ff6fa8, #ff2560)'
              : 'rgba(255, 173, 207, 0.16)',
          color: '#fff',
          flexShrink: 0,
        }}
      >
        {isMuted ? (
          <VolumeX size={14} />
        ) : showTapPrompt ? (
          <Music size={13} />
        ) : (
          <Volume2 size={14} />
        )}
      </span>

      <span
        style={{
          fontSize: '0.73rem',
          fontWeight: 600,
          color: '#ffe8f1',
          whiteSpace: 'nowrap',
        }}
      >
        {error
          ? 'Sound unavailable'
          : showTapPrompt
            ? 'Tap for sound'
            : isMuted
              ? 'Muted'
              : sourceMode === 'mp3'
                ? 'Our Song'
                : 'Soft Piano'}
      </span>

      <span className={`eq-bars ${isPlaying && !isMuted ? 'is-playing' : ''}`} aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
    </button>
  )
}
