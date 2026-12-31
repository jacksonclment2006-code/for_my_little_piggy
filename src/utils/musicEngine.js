/**
 * Always-on romantic instrumental engine engineered for both desktop & mobile browsers.
 * - Immediately attempts playback on site load.
 * - Pre-checks optional user-provided `./music.mp3` once on startup so user-gesture
 *   unlock on iOS Safari / Android Chrome happens synchronously without dropping
 *   the activation token behind an `await fetch()`.
 * - Falls back seamlessly to a warm felt-piano & cinematic pad synthesized via Web Audio API.
 */

const CHORDS = [
  // Fmaj7
  { bass: 174.61, pad: [261.63, 329.63, 392.0, 440.0], arp: [523.25, 659.25, 698.46, 880.0, 659.25, 587.33, 523.25, 659.25] },
  // Dm9
  { bass: 146.83, pad: [220.0, 261.63, 329.63, 349.23], arp: [440.0, 523.25, 659.25, 698.46, 587.33, 523.25, 440.0, 523.25] },
  // Bbmaj7
  { bass: 116.54, pad: [233.08, 293.66, 349.23, 440.0], arp: [466.16, 587.33, 698.46, 880.0, 698.46, 587.33, 523.25, 587.33] },
  // C6add9
  { bass: 130.81, pad: [220.0, 261.63, 293.66, 392.0], arp: [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 440.0] },
]

const CHORDS_B = [
  // Am7
  { bass: 110.0, pad: [220.0, 261.63, 329.63, 392.0], arp: [523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 440.0, 523.25] },
  // Dm7
  { bass: 146.83, pad: [220.0, 261.63, 293.66, 349.23], arp: [587.33, 698.46, 880.0, 698.46, 659.25, 587.33, 523.25, 440.0] },
  // Gm9
  { bass: 196.0, pad: [233.08, 293.66, 349.23, 440.0], arp: [587.33, 698.46, 783.99, 880.0, 783.99, 698.46, 587.33, 466.16] },
  // C7sus4 -> C
  { bass: 130.81, pad: [233.08, 261.63, 349.23, 392.0], arp: [523.25, 659.25, 698.46, 783.99, 659.25, 587.33, 523.25, 392.0] },
]

function createImpulseResponse(ctx, duration = 2.6, decay = 2.5) {
  const sampleRate = ctx.sampleRate
  const length = Math.floor(sampleRate * duration)
  const impulse = ctx.createBuffer(2, length, sampleRate)
  for (let ch = 0; ch < 2; ch++) {
    const channelData = impulse.getChannelData(ch)
    for (let i = 0; i < length; i++) {
      const n = i / length
      channelData[i] = (Math.random() * 2 - 1) * Math.pow(1 - n, decay) * 0.45
    }
  }
  return impulse
}

export class RomanticMusicEngine {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.reverbNode = null
    this.dryBus = null
    this.timerId = null
    this.step = 0
    this.bar = 0
    this.playing = false
    this.volume = 0.46
    this.muted = false
    this.audioEl = null
    this.mode = 'synth' // 'mp3' | 'synth'
    this.mp3Checked = false
    this.mp3Ready = false
  }

  // Call eagerly on app mount (non-blocking).
  async preloadMp3IfPresent() {
    if (this.mp3Checked) return this.mp3Ready
    this.mp3Checked = true
    try {
      const res = await fetch('./music.mp3', { method: 'HEAD' })
      const ct = (res.headers.get('content-type') || '').toLowerCase()
      if (res.ok && !ct.includes('text/html') && (ct.includes('audio') || ct.includes('octet-stream'))) {
        const audio = new Audio('./music.mp3')
        audio.loop = true
        audio.preload = 'auto'
        audio.playsInline = true
        audio.setAttribute('playsinline', '')
        audio.volume = this.muted ? 0 : this.volume
        this.audioEl = audio
        this.mode = 'mp3'
        this.mp3Ready = true
        return true
      }
    } catch {
      // No custom MP3 present — stay on synthesized piano.
    }
    this.mode = 'synth'
    this.mp3Ready = false
    return false
  }

  _ensureSynthContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) {
        throw new Error('Web Audio API unavailable')
      }
      this.ctx = new AudioCtx()
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.value = this.muted ? 0 : this.volume * 0.85

      this.reverbNode = this.ctx.createConvolver()
      this.reverbNode.buffer = createImpulseResponse(this.ctx, 2.5, 2.4)

      const reverbGain = this.ctx.createGain()
      reverbGain.gain.value = 0.42

      const dryFilter = this.ctx.createBiquadFilter()
      dryFilter.type = 'lowpass'
      dryFilter.frequency.value = 2600
      dryFilter.Q.value = 0.7

      dryFilter.connect(this.masterGain)
      dryFilter.connect(this.reverbNode)
      this.reverbNode.connect(reverbGain)
      reverbGain.connect(this.masterGain)
      this.masterGain.connect(this.ctx.destination)
      this.dryBus = dryFilter
    }
    return this.ctx
  }

  _unlockIosRoute(ctx) {
    // Playing a 1-sample silent buffer inside a touch gesture wakes iOS Safari audio hardware.
    try {
      const buffer = ctx.createBuffer(1, 1, 22050)
      const source = ctx.createBufferSource()
      source.buffer = buffer
      source.connect(ctx.destination)
      source.start(0)
    } catch {
      // ignore
    }
  }

  _playPianoNote(freq, startTime, duration, velocity = 0.14) {
    if (!this.ctx || !this.dryBus) return
    const osc1 = this.ctx.createOscillator()
    const osc2 = this.ctx.createOscillator()
    const gain = this.ctx.createGain()

    osc1.type = 'sine'
    osc1.frequency.setValueAtTime(freq, startTime)

    osc2.type = 'triangle'
    osc2.frequency.setValueAtTime(freq * 2, startTime)

    const overtoneGain = this.ctx.createGain()
    overtoneGain.gain.setValueAtTime(0.08, startTime)
    overtoneGain.gain.exponentialRampToValueAtTime(0.001, startTime + Math.min(duration * 0.45, 0.9))

    gain.gain.setValueAtTime(0.0001, startTime)
    gain.gain.linearRampToValueAtTime(velocity, startTime + 0.032)
    gain.gain.exponentialRampToValueAtTime(velocity * 0.42, startTime + 0.35)
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration)

    osc1.connect(gain)
    osc2.connect(overtoneGain)
    overtoneGain.connect(gain)
    gain.connect(this.dryBus)

    osc1.start(startTime)
    osc2.start(startTime)
    osc1.stop(startTime + duration + 0.08)
    osc2.stop(startTime + duration + 0.08)
  }

  _playPadChord(freqs, startTime, duration) {
    if (!this.ctx || !this.dryBus) return
    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator()
      const filter = this.ctx.createBiquadFilter()
      const gain = this.ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(f, startTime)
      osc.detune.setValueAtTime((idx - 1.5) * 3.5, startTime)

      filter.type = 'lowpass'
      filter.frequency.value = 950

      gain.gain.setValueAtTime(0.0001, startTime)
      gain.gain.linearRampToValueAtTime(0.022, startTime + 1.1)
      gain.gain.linearRampToValueAtTime(0.017, startTime + duration - 0.9)
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.3)

      osc.connect(filter)
      filter.connect(gain)
      gain.connect(this.dryBus)

      osc.start(startTime)
      osc.stop(startTime + duration + 0.4)
    })
  }

  _tick() {
    if (!this.playing || !this.ctx || this.ctx.state !== 'running') return
    const now = this.ctx.currentTime + 0.04
    const phrase = Math.floor(this.bar / 4) % 2 === 0 ? CHORDS : CHORDS_B
    const chord = phrase[this.bar % 4]
    const eighthMs = 560

    if (this.step === 0) {
      this._playPadChord(chord.pad, now, (eighthMs * 8) / 1000)
      this._playPianoNote(chord.bass, now, 3.8, 0.13)
    }

    const note = chord.arp[this.step]
    const humanize = (Math.random() - 0.5) * 0.016
    const vel = this.step % 4 === 0 ? 0.125 : this.step % 2 === 0 ? 0.095 : 0.072
    this._playPianoNote(note, now + Math.max(0, humanize), 2.1, vel)

    if (this.step === 5 && this.bar % 2 === 1) {
      this._playPianoNote(note * 1.5, now + 0.06, 1.9, 0.042)
    }

    this.step += 1
    if (this.step >= 8) {
      this.step = 0
      this.bar += 1
    }
  }

  /**
   * Synchronously starts/resumes audio inside load or a touch/click gesture so
   * iOS Safari & Android Chrome never lose the user-activation token.
   */
  play() {
    if (this.mp3Ready && this.audioEl) {
      this.audioEl.volume = this.muted ? 0 : this.volume
      const p = this.audioEl.play()
      if (p && typeof p.then === 'function') {
        return p
          .then(() => {
            this.playing = true
            return { ok: true, mode: 'mp3', running: true }
          })
          .catch(() => ({ ok: false, mode: 'mp3', running: false }))
      }
      this.playing = true
      return Promise.resolve({ ok: true, mode: 'mp3', running: true })
    }

    let ctx
    try {
      ctx = this._ensureSynthContext()
    } catch {
      return Promise.resolve({ ok: false, mode: 'synth', running: false })
    }

    this._unlockIosRoute(ctx)
    const resumePromise = ctx.state === 'suspended' ? ctx.resume() : Promise.resolve()

    return resumePromise
      .then(() => {
        const running = ctx.state === 'running'
        this.playing = running
        if (running) {
          this._applyGain()
          if (!this.timerId) {
            this._tick()
            this.timerId = window.setInterval(() => this._tick(), 560)
          }
        }
        return { ok: running, mode: 'synth', running }
      })
      .catch(() => ({ ok: false, mode: 'synth', running: false }))
  }

  pause() {
    this.playing = false
    if (this.audioEl) {
      try {
        this.audioEl.pause()
      } catch {
        // ignore
      }
    }
    if (this.timerId) {
      window.clearInterval(this.timerId)
      this.timerId = null
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08)
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val))
    this._applyGain()
  }

  setMuted(muted) {
    this.muted = Boolean(muted)
    this._applyGain()
  }

  _applyGain() {
    const effective = this.muted ? 0 : this.volume
    if (this.audioEl) {
      this.audioEl.volume = effective
    }
    if (this.masterGain && this.ctx && this.playing) {
      this.masterGain.gain.setTargetAtTime(effective * 0.85, this.ctx.currentTime, 0.08)
    }
  }

  destroy() {
    this.pause()
    if (this.ctx) {
      try {
        this.ctx.close()
      } catch {
        // ignore
      }
      this.ctx = null
    }
  }
}

export const musicEngine = new RomanticMusicEngine()
