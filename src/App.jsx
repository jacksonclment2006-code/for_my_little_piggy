import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { MotionConfig, motion, AnimatePresence } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { TARGET_TIMESTAMP } from './data/content'
import { musicEngine } from './utils/musicEngine'
import {
  clearProgress,
  loadMusicPrefs,
  loadProgress,
  saveMusicPrefs,
  saveProgress,
} from './utils/storage'
import AmbientLayer from './components/AmbientLayer'
import MusicPlayer from './components/MusicPlayer'
import LockedScreen from './components/LockedScreen'
import OpeningSection from './components/OpeningSection'
import BirthdaySection from './components/BirthdaySection'
import NeonRoseBouquet from './components/NeonRoseBouquet'
import FutureSection from './components/FutureSection'
import LoveStorySection from './components/LoveStorySection'
import ProposalSection from './components/ProposalSection'
import FinalLetterSection from './components/FinalLetterSection'
import JourneyNav from './components/JourneyNav'
import DevPreviewBar from './components/DevPreviewBar'

const JOURNEY_STEPS = ['birthday', 'bouquet', 'future', 'story', 'proposal', 'letter']

function detectPreviewParam() {
  try {
    const searchParams = new URLSearchParams(window.location.search)
    if (searchParams.get('preview') === 'true') return true
    const hash = window.location.hash || ''
    const qIdx = hash.indexOf('?')
    if (qIdx !== -1) {
      const hashParams = new URLSearchParams(hash.slice(qIdx + 1))
      if (hashParams.get('preview') === 'true') return true
    }
  } catch {
    // ignore
  }
  return false
}

export default function App() {
  const isDevPreview = useMemo(() => detectPreviewParam(), [])

  // Real wall-clock timestamp check (NEVER relies on localStorage to unlock).
  const [nowMs, setNowMs] = useState(() => Date.now())
  const [devModeOverride, setDevModeOverride] = useState(isDevPreview ? 'unlocked' : null)
  const [bannerMsg, setBannerMsg] = useState('')
  const bannerTimerRef = useRef(null)
  const prevLockedRef = useRef(nowMs < TARGET_TIMESTAMP)

  const [progress, setProgress] = useState(() => loadProgress())
  // Guided step-by-step navigation: only ONE section is shown at a time so
  // the user must tap each section's button to move forward (no scroll-spoiling).
  const [stage, setStage] = useState('opening') // 'opening' | JOURNEY_STEPS[...]
  const [maxUnlockedStepIndex, setMaxUnlockedStepIndex] = useState(() =>
    typeof progress.maxStepIndex === 'number' ? Math.max(0, Math.min(5, progress.maxStepIndex)) : 0,
  )

  // Always-on romantic music: starts immediately on load.
  // Mobile browsers (iOS Safari / Android Chrome) block audible autoplay until the
  // first touch/tap, so a global first-interaction listener seamlessly unlocks it
  // the instant she touches anywhere on the page.
  const initialMusic = useMemo(() => loadMusicPrefs(), [])
  const [isPlaying, setIsPlaying] = useState(false)
  const [awaitingGesture, setAwaitingGesture] = useState(false)
  // Always start unmuted so the soundtrack plays immediately; she can mute anytime.
  const [isMuted, setIsMuted] = useState(false)
  const [audioError, setAudioError] = useState(false)
  const [audioSourceMode, setAudioSourceMode] = useState('synth')
  const audioUnlockedRef = useRef(false)

  const showToast = useCallback((msg, duration = 3000) => {
    setBannerMsg(msg)
    if (bannerTimerRef.current) window.clearTimeout(bannerTimerRef.current)
    bannerTimerRef.current = window.setTimeout(() => setBannerMsg(''), duration)
  }, [])

  const startMusic = useCallback(() => {
    if (audioUnlockedRef.current && musicEngine.playing) return Promise.resolve(true)
    return musicEngine
      .play()
      .then((res) => {
        if (res?.mode) setAudioSourceMode(res.mode)
        if (res?.running) {
          audioUnlockedRef.current = true
          setIsPlaying(true)
          setAwaitingGesture(false)
          setAudioError(false)
          return true
        }
        setAwaitingGesture(true)
        return false
      })
      .catch(() => {
        setAwaitingGesture(true)
        return false
      })
  }, [])

  useEffect(() => {
    let active = true
    musicEngine.setMuted(false)
    musicEngine.setVolume(initialMusic.volume)

    // Pre-check optional custom `./music.mp3`, and attempt immediate playback on load!
    musicEngine.preloadMp3IfPresent().finally(() => {
      if (!active) return
      startMusic()
    })

    // Immediately unlock audio synchronously on the very first touch/click/key anywhere.
    const onFirstGesture = () => {
      if (audioUnlockedRef.current && musicEngine.playing) return
      startMusic().then((started) => {
        if (started) cleanupGestureListeners()
      })
    }

    const gestureEvents = ['pointerdown', 'touchstart', 'click', 'keydown']
    const cleanupGestureListeners = () => {
      gestureEvents.forEach((ev) => window.removeEventListener(ev, onFirstGesture, true))
    }

    gestureEvents.forEach((ev) =>
      window.addEventListener(ev, onFirstGesture, { capture: true, passive: true }),
    )

    // Resume cleanly if she locks/unlocks her phone or switches tabs back.
    const onVisibility = () => {
      if (document.visibilityState === 'visible' && audioUnlockedRef.current && !musicEngine.playing) {
        startMusic()
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      active = false
      cleanupGestureListeners()
      document.removeEventListener('visibilitychange', onVisibility)
      musicEngine.destroy()
      if (bannerTimerRef.current) window.clearTimeout(bannerTimerRef.current)
    }
  }, [initialMusic.volume, startMusic])

  // Live 1-second clock + automatic midnight unlock transition.
  useEffect(() => {
    const timer = window.setInterval(() => {
      const now = Date.now()
      setNowMs(now)
      const currentlyLocked = now < TARGET_TIMESTAMP
      if (prevLockedRef.current && !currentlyLocked) {
        setStage('opening')
        showToast("It's Midnight! Happy 21st Birthday, Piggy! 🎉❤️", 6500)
      }
      prevLockedRef.current = currentlyLocked
    }, 1000)
    return () => window.clearInterval(timer)
  }, [showToast])

  // Lock state comes strictly from real wall-clock time (or explicit ?preview=true toggle).
  const isTimeLocked = nowMs < TARGET_TIMESTAMP
  const showLocked = isDevPreview ? devModeOverride === 'locked' : isTimeLocked
  const remainingMs = Math.max(0, TARGET_TIMESTAMP - nowMs)

  const updateProgress = useCallback((updater) => {
    setProgress((prev) => {
      const next = updater(prev)
      saveProgress(next)
      return next
    })
  }, [])

  const scrollTopInstant = () => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const goToStage = useCallback(
    (targetStage, unlockProgress = true) => {
      setStage(targetStage)
      const idx = JOURNEY_STEPS.indexOf(targetStage)
      if (unlockProgress && idx !== -1) {
        setMaxUnlockedStepIndex((prev) => {
          const next = Math.max(prev, idx)
          if (next !== prev) {
            updateProgress((p) => ({ ...p, maxStepIndex: next }))
          }
          return next
        })
      }
      window.requestAnimationFrame(scrollTopInstant)
    },
    [updateProgress],
  )

  const handleToggleMute = () => {
    if (!audioUnlockedRef.current || !isPlaying) {
      setIsMuted(false)
      musicEngine.setMuted(false)
      saveMusicPrefs({ muted: false, volume: initialMusic.volume })
      startMusic()
      return
    }
    setIsMuted((prev) => {
      const next = !prev
      musicEngine.setMuted(next)
      saveMusicPrefs({ muted: next, volume: initialMusic.volume })
      return next
    })
  }

  const handleOpenSurprise = () => {
    startMusic()
    updateProgress((p) => ({ ...p, openedEnvelope: true }))
    goToStage('birthday', true)
  }

  const handleReplay = () => {
    setStage('opening')
    window.requestAnimationFrame(scrollTopInstant)
  }

  const handleSimulateMidnight = () => {
    setDevModeOverride('unlocked')
    setStage('opening')
    scrollTopInstant()
    showToast("It's Midnight! Happy 21st Birthday, Piggy! 🎉❤️", 5500)
  }

  const handleResetProgress = () => {
    const fresh = clearProgress()
    setProgress(fresh)
    setMaxUnlockedStepIndex(0)
    setStage('opening')
    scrollTopInstant()
  }

  const handleLockedNavTap = (label) => {
    showToast(`No peeking at "${label}", Miss Piggy! Tap the button below first 😏`, 2800)
  }

  const inJourney = !showLocked && stage !== 'opening'

  return (
    <MotionConfig reducedMotion="user">
      <div className={`app-shell ${inJourney ? 'has-journey-nav' : ''}`}>
        <AmbientLayer mode={showLocked ? 'locked' : 'romantic'} />

        <MusicPlayer
          isPlaying={isPlaying}
          isMuted={isMuted}
          awaitingGesture={awaitingGesture}
          error={audioError}
          sourceMode={audioSourceMode}
          onToggleMute={handleToggleMute}
          onUnlockSound={startMusic}
        />

        {/* Floating Midnight Unlock / Gentle Tease Toast */}
        <AnimatePresence>
          {bannerMsg && (
            <motion.div
              key={bannerMsg}
              initial={{ opacity: 0, y: -26, x: '-50%' }}
              animate={{ opacity: 1, y: 0, x: '-50%' }}
              exit={{ opacity: 0, y: -20, x: '-50%' }}
              style={{
                position: 'fixed',
                top: 'max(66px, env(safe-area-inset-top))',
                left: '50%',
                zIndex: 85,
                maxWidth: 'calc(100vw - 24px)',
                padding: '0.62rem 1.1rem',
                borderRadius: 999,
                background: 'linear-gradient(120deg, rgba(255,46,109,0.94), rgba(185,12,68,0.94))',
                border: '1px solid rgba(255,224,236,0.65)',
                boxShadow: '0 12px 36px rgba(255,46,109,0.52)',
                color: '#fff',
                fontSize: '0.8rem',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                textAlign: 'center',
              }}
              role="status"
            >
              <Sparkles size={14} color="#ffe3bb" style={{ flexShrink: 0 }} />
              <span>{bannerMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Single-Stage Guided Flow: she cannot scroll past the current step */}
        <main className="stage-viewport">
          <AnimatePresence mode="wait">
            {showLocked ? (
              <motion.div
                key="locked-view"
                className="stage-frame"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 1.03 }}
                transition={{ duration: 0.48 }}
              >
                <LockedScreen remainingMs={remainingMs} nowMs={nowMs} />
              </motion.div>
            ) : stage === 'opening' ? (
              <motion.div
                key="opening-view"
                className="stage-frame"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -22, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <OpeningSection onOpenSurprise={handleOpenSurprise} />
              </motion.div>
            ) : stage === 'birthday' ? (
              <motion.div
                key="birthday-view"
                className="stage-frame"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <BirthdaySection
                  initialAllBlown={progress.candlesBlown}
                  onAllBlown={() => updateProgress((p) => ({ ...p, candlesBlown: true }))}
                  onContinue={() => goToStage('bouquet', true)}
                />
              </motion.div>
            ) : stage === 'bouquet' ? (
              <motion.div
                key="bouquet-view"
                className="stage-frame"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              >
                <NeonRoseBouquet
                  initialBloomedIds={progress.bloomedRoses}
                  onRoseDiscovered={(id) =>
                    updateProgress((p) =>
                      p.bloomedRoses.includes(id)
                        ? p
                        : { ...p, bloomedRoses: [...p.bloomedRoses, id] },
                    )
                  }
                  onContinue={() => goToStage('future', true)}
                />
              </motion.div>
            ) : stage === 'future' ? (
              <motion.div
                key="future-view"
                className="stage-frame"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <FutureSection
                  initialSavedIds={progress.savedDreams}
                  onToggleSave={(id, saved) =>
                    updateProgress((p) => ({
                      ...p,
                      savedDreams: saved
                        ? Array.from(new Set([...p.savedDreams, id]))
                        : p.savedDreams.filter((item) => item !== id),
                    }))
                  }
                  onContinue={() => goToStage('story', true)}
                />
              </motion.div>
            ) : stage === 'story' ? (
              <motion.div
                key="story-view"
                className="stage-frame"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <LoveStorySection onContinue={() => goToStage('proposal', true)} />
              </motion.div>
            ) : stage === 'proposal' ? (
              <motion.div
                key="proposal-view"
                className="stage-frame"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProposalSection
                  onAnswer={(ans) => updateProgress((p) => ({ ...p, proposalAnswer: ans }))}
                  onContinue={() => goToStage('letter', true)}
                />
              </motion.div>
            ) : (
              <motion.div
                key="letter-view"
                className="stage-frame"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              >
                <FinalLetterSection
                  initialKisses={progress.kissesSent}
                  onSendKiss={(count) => updateProgress((p) => ({ ...p, kissesSent: count }))}
                  onReplay={handleReplay}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {inJourney && (
          <JourneyNav
            activeSection={stage}
            maxUnlockedIndex={maxUnlockedStepIndex}
            onJump={(id) => goToStage(id, false)}
            onLockedTap={handleLockedNavTap}
          />
        )}

        {/* Strictly hidden unless ?preview=true is in the URL */}
        {isDevPreview && (
          <DevPreviewBar
            modeOverride={devModeOverride}
            currentStage={stage}
            onSelectMode={(mode) => {
              setDevModeOverride(mode)
              scrollTopInstant()
            }}
            onJumpStage={(targetStage) => {
              setDevModeOverride('unlocked')
              goToStage(targetStage, true)
            }}
            onSimulateMidnight={handleSimulateMidnight}
            onResetProgress={handleResetProgress}
          />
        )}
      </div>
    </MotionConfig>
  )
}
