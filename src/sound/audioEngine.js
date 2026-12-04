// Web Audio API Synthesizer - Zero external audio files required!
// Implements procedural sound generation for crowd, instruments, beats, and effects.

class AudioEngine {
  constructor() {
    this.ctx = null
    this.isMuted = false
    this.crowdNode = null
    this.crowdGain = null
    this.initialized = false
  }

  init() {
    if (this.initialized && this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume()
      }
      return
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
        this.initialized = true
      }
    } catch (e) {
      console.warn('Web Audio not available:', e)
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted
    if (this.crowdGain) {
      this.crowdGain.gain.setTargetAtTime(this.isMuted ? 0 : 0.2, this.ctx.currentTime, 0.1)
    }
    return this.isMuted
  }

  // Play a soft UI click or tactile tick
  playClick(pitch = 800) {
    if (this.isMuted) return
    this.init()
    if (!this.ctx) return

    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(pitch, this.ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.04)

    gain.gain.setValueAtTime(0.08, this.ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04)

    osc.connect(gain)
    gain.connect(this.ctx.destination)

    osc.start()
    osc.stop(this.ctx.currentTime + 0.05)
  }

  // Play a rich tactile chime or success chord
  playChime(notes = [523.25, 659.25, 783.99, 1046.5]) {
    if (this.isMuted) return
    this.init()
    if (!this.ctx) return

    notes.forEach((freq, i) => {
      setTimeout(() => {
        if (!this.ctx) return
        const osc = this.ctx.createOscillator()
        const gain = this.ctx.createGain()
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime)

        gain.gain.setValueAtTime(0.08, this.ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.8)

        osc.connect(gain)
        gain.connect(this.ctx.destination)

        osc.start()
        osc.stop(this.ctx.currentTime + 0.9)
      }, i * 60)
    })
  }

  // Ambient crowd noise generator with resonant low-pass filter
  startCrowdNoise(baseVolume = 0.15) {
    if (this.isMuted) return
    this.init()
    if (!this.ctx || this.crowdNode) return

    const bufferSize = this.ctx.sampleRate * 2
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate)
    const data = buffer.getChannelData(0)
    let lastOut = 0.0

    // Generate warm pink-brown noise
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1
      data[i] = (lastOut + 0.02 * white) / 1.02
      lastOut = data[i]
      data[i] *= 2.5
    }

    const noise = this.ctx.createBufferSource()
    noise.buffer = buffer
    noise.loop = true

    // Filter to simulate muffled stadium resonance
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 450
    filter.Q.value = 1.2

    this.crowdGain = this.ctx.createGain()
    this.crowdGain.gain.setValueAtTime(this.isMuted ? 0 : baseVolume, this.ctx.currentTime)

    noise.connect(filter)
    filter.connect(this.crowdGain)
    this.crowdGain.connect(this.ctx.destination)

    noise.start()
    this.crowdNode = noise
  }

  updateCrowdEnergy(energyPercent = 50) {
    if (!this.ctx || !this.crowdGain || this.isMuted) return
    // Scale gain between 0.08 and 0.35 based on crowd hype
    const targetGain = 0.05 + (energyPercent / 100) * 0.3
    this.crowdGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.2)
  }

  stopCrowdNoise() {
    if (this.crowdNode) {
      try {
        this.crowdNode.stop()
        this.crowdNode.disconnect()
      } catch {
        // ignore
      }
      this.crowdNode = null
      this.crowdGain = null
    }
  }

  // Crowd cheer burst for hype moments
  playCrowdCheer(intensity = 1) {
    if (this.isMuted) return
    this.init()
    if (!this.ctx) return

    const dur = 1.5 + intensity * 0.8
    const bufferSize = Math.floor(this.ctx.sampleRate * dur)
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate)
    const data = buffer.getChannelData(0)

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.7
    }

    const source = this.ctx.createBufferSource()
    source.buffer = buffer

    const filter = this.ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(600, this.ctx.currentTime)
    filter.frequency.exponentialRampToValueAtTime(1200, this.ctx.currentTime + dur * 0.4)
    filter.frequency.exponentialRampToValueAtTime(500, this.ctx.currentTime + dur)
    filter.Q.value = 1.5

    const gain = this.ctx.createGain()
    const vol = Math.min(0.25, 0.08 + intensity * 0.12)
    gain.gain.setValueAtTime(0.01, this.ctx.currentTime)
    gain.gain.linearRampToValueAtTime(vol, this.ctx.currentTime + 0.3)
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + dur)

    source.connect(filter)
    filter.connect(gain)
    gain.connect(this.ctx.destination)

    source.start()
    source.stop(this.ctx.currentTime + dur + 0.1)
  }

  // Drum Synthesizer (Kick, Snare, Hi-hat, Crash, Tom)
  playDrum(type) {
    if (this.isMuted) return
    this.init()
    if (!this.ctx) return

    const now = this.ctx.currentTime

    if (type === 'kick') {
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(140, now)
      osc.frequency.exponentialRampToValueAtTime(32, now + 0.15)

      gain.gain.setValueAtTime(0.6, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3)

      osc.connect(gain)
      gain.connect(this.ctx.destination)
      osc.start(now)
      osc.stop(now + 0.35)
    } else if (type === 'snare') {
      // Noise + tone
      const noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.2, this.ctx.sampleRate)
      const data = noiseBuffer.getChannelData(0)
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1

      const noise = this.ctx.createBufferSource()
      noise.buffer = noiseBuffer

      const filter = this.ctx.createBiquadFilter()
      filter.type = 'highpass'
      filter.frequency.value = 900

      const noiseGain = this.ctx.createGain()
      noiseGain.gain.setValueAtTime(0.4, now)
      noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 0.18)

      noise.connect(filter)
      filter.connect(noiseGain)
      noiseGain.connect(this.ctx.destination)

      const osc = this.ctx.createOscillator()
      const oscGain = this.ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(180, now)
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.1)

      oscGain.gain.setValueAtTime(0.3, now)
      oscGain.gain.exponentialRampToValueAtTime(0.01, now + 0.12)

      osc.connect(oscGain)
      oscGain.connect(this.ctx.destination)

      noise.start(now)
      osc.start(now)
      noise.stop(now + 0.2)
      osc.stop(now + 0.2)
    } else if (type === 'hihat') {
      const buffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.05, this.ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1

      const source = this.ctx.createBufferSource()
      source.buffer = buffer

      const filter = this.ctx.createBiquadFilter()
      filter.type = 'highpass'
      filter.frequency.value = 7500

      const gain = this.ctx.createGain()
      gain.gain.setValueAtTime(0.2, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04)

      source.connect(filter)
      filter.connect(gain)
      gain.connect(this.ctx.destination)

      source.start(now)
      source.stop(now + 0.06)
    } else if (type === 'crash') {
      const buffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.9, this.ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1

      const source = this.ctx.createBufferSource()
      source.buffer = buffer

      const filter = this.ctx.createBiquadFilter()
      filter.type = 'bandpass'
      filter.frequency.value = 6000
      filter.Q.value = 0.8

      const gain = this.ctx.createGain()
      gain.gain.setValueAtTime(0.35, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8)

      source.connect(filter)
      filter.connect(gain)
      gain.connect(this.ctx.destination)

      source.start(now)
      source.stop(now + 0.9)
    } else if (type === 'tom') {
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(110, now)
      osc.frequency.exponentialRampToValueAtTime(50, now + 0.2)

      gain.gain.setValueAtTime(0.5, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25)

      osc.connect(gain)
      gain.connect(this.ctx.destination)
      osc.start(now)
      osc.stop(now + 0.28)
    }
  }

  // Electric Guitar Riff / Power Chord Synthesizer with wave shaper distortion
  playElectricGuitarRiff(frequency = 220, distortionLevel = 8, duration = 0.5) {
    if (this.isMuted) return
    this.init()
    if (!this.ctx) return

    const now = this.ctx.currentTime

    const osc1 = this.ctx.createOscillator()
    const osc2 = this.ctx.createOscillator()

    osc1.type = 'sawtooth'
    osc1.frequency.setValueAtTime(frequency, now)

    // Power 5th harmony
    osc2.type = 'sawtooth'
    osc2.frequency.setValueAtTime(frequency * 1.498, now)

    // Distortion waveshaper
    const waveShaper = this.ctx.createWaveShaper()
    waveShaper.curve = this._makeDistortionCurve(distortionLevel * 10)
    waveShaper.oversample = '4x'

    const filter = this.ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(2800, now)
    filter.frequency.exponentialRampToValueAtTime(900, now + duration)

    const gain = this.ctx.createGain()
    gain.gain.setValueAtTime(0.25, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

    osc1.connect(waveShaper)
    osc2.connect(waveShaper)
    waveShaper.connect(filter)
    filter.connect(gain)
    gain.connect(this.ctx.destination)

    osc1.start(now)
    osc2.start(now)
    osc1.stop(now + duration)
    osc2.stop(now + duration)
  }

  // Acoustic Guitar chord strum
  playAcousticStrum(chord = 'G') {
    if (this.isMuted) return
    this.init()
    if (!this.ctx) return

    const chordFreqs = {
      G: [98.0, 123.47, 146.83, 196.0, 246.94, 392.0],
      C: [130.81, 164.81, 196.0, 261.63, 329.63],
      Em: [82.41, 123.47, 164.81, 196.0, 246.94, 329.63],
      D: [146.83, 220.0, 293.66, 369.99],
      Am: [110.0, 164.81, 220.0, 261.63, 329.63],
      F: [87.31, 130.81, 174.61, 220.0, 261.63, 349.23],
    }

    const freqs = chordFreqs[chord] || chordFreqs.G

    freqs.forEach((freq, idx) => {
      const delay = idx * 0.02
      const now = this.ctx.currentTime + delay

      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(freq, now)

      gain.gain.setValueAtTime(0.12, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7)

      osc.connect(gain)
      gain.connect(this.ctx.destination)

      osc.start(now)
      osc.stop(now + 0.75)
    })
  }

  // Bass guitar note pluck
  playBassNote(freq = 65.41) {
    if (this.isMuted) return
    this.init()
    if (!this.ctx) return

    const now = this.ctx.currentTime
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    const filter = this.ctx.createBiquadFilter()

    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(freq, now)

    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(450, now)
    filter.frequency.exponentialRampToValueAtTime(120, now + 0.35)

    gain.gain.setValueAtTime(0.35, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45)

    osc.connect(filter)
    filter.connect(gain)
    gain.connect(this.ctx.destination)

    osc.start(now)
    osc.stop(now + 0.5)
  }

  // Piano / Keyboard synth tone
  playPianoNote(freq = 261.63, velocity = 0.5) {
    if (this.isMuted) return
    this.init()
    if (!this.ctx) return

    const now = this.ctx.currentTime
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    const filter = this.ctx.createBiquadFilter()

    osc.type = 'triangle'
    osc.frequency.setValueAtTime(freq, now)

    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1400 * velocity, now)

    const vol = Math.min(0.3, 0.05 + velocity * 0.2)
    gain.gain.setValueAtTime(vol, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9)

    osc.connect(filter)
    filter.connect(gain)
    gain.connect(this.ctx.destination)

    osc.start(now)
    osc.stop(now + 1.0)
  }

  // Vocal call / melody pitch
  playVocalTone(freq = 440, length = 0.4) {
    if (this.isMuted) return
    this.init()
    if (!this.ctx) return

    const now = this.ctx.currentTime
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    const formant = this.ctx.createBiquadFilter()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)
    // Add vibrato
    const lfo = this.ctx.createOscillator()
    const lfoGain = this.ctx.createGain()
    lfo.frequency.value = 5.5
    lfoGain.gain.value = 4
    lfo.connect(osc.frequency)
    lfo.start(now)
    lfo.stop(now + length)

    formant.type = 'bandpass'
    formant.frequency.value = 1000
    formant.Q.value = 3.0

    gain.gain.setValueAtTime(0.02, now)
    gain.gain.linearRampToValueAtTime(0.18, now + 0.08)
    gain.gain.exponentialRampToValueAtTime(0.001, now + length)

    osc.connect(formant)
    formant.connect(gain)
    gain.connect(this.ctx.destination)

    osc.start(now)
    osc.stop(now + length + 0.05)
  }

  _makeDistortionCurve(amount = 50) {
    const k = typeof amount === 'number' ? amount : 50
    const n_samples = 44100
    const curve = new Float32Array(n_samples)
    const deg = Math.PI / 180
    for (let i = 0; i < n_samples; ++i) {
      const x = (i * 2) / n_samples - 1
      curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x))
    }
    return curve
  }
}

export const sound = new AudioEngine()
export default sound
