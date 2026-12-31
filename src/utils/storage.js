const STORAGE_KEYS = {
  progress: 'piggy_surprise_progress_v1',
  music: 'piggy_surprise_music_v1',
}

const DEFAULT_PROGRESS = {
  openedEnvelope: false,
  maxStepIndex: 0,
  bloomedRoses: [],
  candlesBlown: false,
  savedDreams: [],
  proposalAnswer: null, // 'yes' | 'thinking' | null
  kissesSent: 0,
}

const DEFAULT_MUSIC = {
  muted: false,
  volume: 0.42,
}

function safeRead(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return { ...fallback, ...JSON.parse(raw) }
  } catch {
    return fallback
  }
}

function safeWrite(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore storage quota or private-mode errors gracefully.
  }
}

export function loadProgress() {
  return safeRead(STORAGE_KEYS.progress, DEFAULT_PROGRESS)
}

export function saveProgress(next) {
  safeWrite(STORAGE_KEYS.progress, next)
}

export function clearProgress() {
  try {
    window.localStorage.removeItem(STORAGE_KEYS.progress)
  } catch {
    // Ignore storage errors gracefully.
  }
  return { ...DEFAULT_PROGRESS }
}

export function loadMusicPrefs() {
  return safeRead(STORAGE_KEYS.music, DEFAULT_MUSIC)
}

export function saveMusicPrefs(next) {
  safeWrite(STORAGE_KEYS.music, next)
}
