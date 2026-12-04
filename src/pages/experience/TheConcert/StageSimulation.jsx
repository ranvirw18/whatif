import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Flame, Sparkles, Disc } from 'lucide-react'
import sound from '../../../sound/audioEngine'
import ConcertCrowdCanvas from './ConcertCrowdCanvas'

export default function StageSimulation({
  selectedRole,
  selectedVenue,
  onCompleteShow,
}) {
  // Performance State
  const [hype, setHype] = useState(selectedVenue.startingHype)
  const [songProgress, setSongProgress] = useState(10) // 0 to 100
  const [perfectHits, setPerfectHits] = useState(0)
  const [pyroActive, setPyroActive] = useState(false)
  const [feedbackText, setFeedbackText] = useState('Crowd is cheering!')
  const [combo, setCombo] = useState(1)

  // Timing beat for rhythmic indicators
  const [beatTick, setBeatTick] = useState(0)

  // Role-specific states
  // Vocalist
  const [isHoldingNote, setIsHoldingNote] = useState(false)
  const [noteHoldTime, setNoteHoldTime] = useState(0)
  const holdIntervalRef = useRef(null)

  // Singer-Acoustic
  const [selectedChord, setSelectedChord] = useState('G')
  const [lastStrumQuality, setLastStrumQuality] = useState('')

  // Electric Guitarist
  const [pedals, setPedals] = useState({ overdrive: true, delay: false, chorus: false })
  const [whammyActive, setWhammyActive] = useState(false)

  // Drummer
  const [lastDrumHit, setLastDrumHit] = useState(null)

  // Pianist
  const [pianoVelocity, setPianoVelocity] = useState(0.7)

  // Bassist
  const [bassGrooveLock, setBassGrooveLock] = useState(70)

  // References to keep current values for completion callback
  const stateRef = useRef({ hype, perfectHits, combo, selectedRole, selectedVenue, onCompleteShow })
  useEffect(() => {
    stateRef.current = { hype, perfectHits, combo, selectedRole, selectedVenue, onCompleteShow }
  }, [hype, perfectHits, combo, selectedRole, selectedVenue, onCompleteShow])

  // Background crowd sound & metronome tick
  useEffect(() => {
    sound.startCrowdNoise(0.18)
    sound.updateCrowdEnergy(stateRef.current.hype)

    const interval = setInterval(() => {
      setBeatTick((prev) => (prev + 1) % 4)
    }, 550) // ~109 BPM tempo

    return () => {
      clearInterval(interval)
    }
  }, [])

  // Sync hype to sound engine
  useEffect(() => {
    sound.updateCrowdEnergy(hype)
  }, [hype])

  // Check for song finish
  useEffect(() => {
    if (songProgress >= 100) {
      sound.playCrowdCheer(1.5)
      const current = stateRef.current
      const timer = setTimeout(() => {
        current.onCompleteShow({
          finalHype: Math.min(100, Math.round(current.hype)),
          perfectHits: current.perfectHits,
          combo: current.combo,
          role: current.selectedRole,
          venue: current.selectedVenue,
        })
      }, 1500)
      return () => clearTimeout(timer)
    }
  }, [songProgress])

  // Boost hype and update feedback
  const registerAction = (hypeBoost, feedback, isHit = true) => {
    setHype((prev) => Math.min(100, Math.max(10, prev + hypeBoost)))
    setSongProgress((prev) => Math.min(100, prev + 4.5))
    setFeedbackText(feedback)
    if (isHit) {
      setPerfectHits((prev) => prev + 1)
      setCombo((prev) => prev + 1)
    }
  }

  // --- ROLE ACTIONS ---

  // 1. Vocalist
  const handleVocalCall = (phrase, pitch) => {
    sound.playVocalTone(pitch, 0.4)
    setFeedbackText(`You: "${phrase}"`)

    setTimeout(() => {
      sound.playCrowdCheer(0.9)
      registerAction(6, `Crowd answers: "${phrase}!"`)
    }, 450)
  }

  const startHoldHighNote = () => {
    setIsHoldingNote(true)
    setNoteHoldTime(0)
    sound.playVocalTone(659.25, 2.5) // E5 high note

    holdIntervalRef.current = setInterval(() => {
      setNoteHoldTime((t) => {
        const next = t + 0.1
        if (next >= 1.8) {
          stopHoldHighNote(true)
        }
        return next
      })
    }, 100)
  }

  const stopHoldHighNote = (completed = false) => {
    if (holdIntervalRef.current) {
      clearInterval(holdIntervalRef.current)
      holdIntervalRef.current = null
    }
    setIsHoldingNote(false)
    if (completed || noteHoldTime > 1.2) {
      sound.playCrowdCheer(1.2)
      registerAction(12, 'FLAWLESS HIGH NOTE SUSTAINED! The arena roars!')
    }
  }

  // 2. Singer + Acoustic Guitarist
  const handleAcousticStrum = (chord) => {
    setSelectedChord(chord)
    sound.playAcousticStrum(chord)
    const onBeat = beatTick === 0 || beatTick === 2
    if (onBeat) {
      setLastStrumQuality('PERFECT STRUM')
      registerAction(5, `Resonant ${chord} chord ringing!`)
    } else {
      setLastStrumQuality('NICE')
      registerAction(3, `${chord} chord strummed`)
    }
  }

  const handleSingAcousticChorus = () => {
    sound.playAcousticStrum(selectedChord)
    setTimeout(() => sound.playVocalTone(523.25, 0.6), 150)
    registerAction(8, 'Vocal melody synced with acoustic swell!')
    sound.playCrowdCheer(0.7)
  }

  // 3. Electric Guitarist
  const togglePedal = (name) => {
    sound.playClick(600)
    setPedals((prev) => ({ ...prev, [name]: !prev[name] }))
  }

  const handlePlayRiff = (noteName, freq) => {
    const distortion = pedals.overdrive ? 12 : 3
    sound.playElectricGuitarRiff(freq, distortion, 0.45)
    registerAction(4, `Riff Note ${noteName} struck!`)
  }

  const handleWhammyBend = () => {
    setWhammyActive(true)
    sound.playElectricGuitarRiff(330, pedals.overdrive ? 15 : 6, 0.9)
    registerAction(7, 'WHAMMY BAR BEND! Soaring harmonics!')
    sound.playCrowdCheer(0.8)
    setTimeout(() => setWhammyActive(false), 900)
  }

  // 4. Drummer
  const handleHitDrum = (type) => {
    sound.playDrum(type)
    setLastDrumHit(type)
    const onBeat = beatTick === 0 || beatTick === 2
    const boost = onBeat ? 5 : 3
    registerAction(boost, `${type.toUpperCase()} on the beat!`)
    setTimeout(() => setLastDrumHit(null), 180)
  }

  // 5. Pianist
  const handlePianoKey = (noteName, freq) => {
    sound.playPianoNote(freq, pianoVelocity)
    registerAction(3, `Piano ${noteName} voiced`)
  }

  const handlePianoChordPad = (chordName, notes) => {
    notes.forEach((freq, i) => {
      setTimeout(() => sound.playPianoNote(freq, pianoVelocity), i * 35)
    })
    registerAction(7, `${chordName} chord crescendo!`)
    sound.playCrowdCheer(0.6)
  }

  // 6. Bassist
  const handleBassPluck = (noteName, freq) => {
    sound.playBassNote(freq)
    const inPocket = beatTick === 0 || beatTick === 2
    if (inPocket) {
      setBassGrooveLock((prev) => Math.min(100, prev + 6))
      registerAction(6, `Deep ${noteName} locked in the pocket!`)
    } else {
      registerAction(3, `${noteName} bass pluck`)
    }
  }

  const handleSlapBass = () => {
    sound.playBassNote(98.0)
    setTimeout(() => sound.playBassNote(130.81), 120)
    registerAction(9, 'SLAP BASS THUMB POP! Crowd grooves hard!')
    sound.playCrowdCheer(0.7)
  }

  // Stage Pyro trigger
  const handleTriggerPyro = () => {
    if (hype < 50) return
    setPyroActive(true)
    sound.playCrowdCheer(1.1)
    registerAction(5, 'STAGE PYRO BLASTS ACROSS ARENA!')
    setTimeout(() => setPyroActive(false), 2200)
  }

  // Get current song section based on progress
  const getSongSection = () => {
    if (songProgress < 25) return 'Verse 1 • Setting the Mood'
    if (songProgress < 50) return 'Pre-Chorus • Building Momentum'
    if (songProgress < 75) return 'Chorus • Stadium Singalong'
    if (songProgress < 90) return 'Solo / Breakdown • Peak Energy'
    return 'Final Climax & Grand Outro'
  }

  return (
    <div className="relative min-h-[720px] rounded-3xl border-2 border-[#1A1918] bg-[#0E0C17] text-[#FAF8F5] overflow-hidden shadow-[8px_8px_0px_0px_#1A1918] select-none flex flex-col justify-between">
      
      {/* Dynamic Animated Crowd Canvas Background */}
      <ConcertCrowdCanvas
        hype={hype}
        venueTheme={selectedVenue.theme}
        pyroActive={pyroActive}
      />

      {/* TOP HUD: Status, Hype & Song Progress */}
      <div className="relative z-20 p-4 sm:p-6 bg-gradient-to-b from-black/85 via-black/50 to-transparent">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          {/* Identity & Venue Badge */}
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
            <span className="font-mono text-xs font-bold text-amber-400 uppercase tracking-widest">
              LIVE ON STAGE
            </span>
            <span className="text-neutral-500">•</span>
            <span className="text-xs font-mono text-neutral-300">
              {selectedRole.name} @ {selectedVenue.name}
            </span>
          </div>

          {/* Crowd Reaction Ticker */}
          <div className="px-3 py-1 rounded-full bg-neutral-900/90 border border-neutral-700 text-xs font-mono text-amber-300 flex items-center gap-1.5 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '4s' }} />
            <span>{feedbackText}</span>
          </div>
        </div>

        {/* Meters Bar: Hype & Track Section */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-center">
          
          {/* Crowd Hype Meter */}
          <div className="sm:col-span-5 bg-neutral-900/80 backdrop-blur-xs p-3 rounded-xl border border-neutral-800">
            <div className="flex items-center justify-between text-xs font-mono mb-1.5">
              <span className="text-neutral-400 flex items-center gap-1">
                <Flame className={`w-3.5 h-3.5 ${hype > 70 ? 'text-amber-400 animate-bounce' : 'text-neutral-400'}`} />
                CROWD HYPE
              </span>
              <span className={`font-bold ${hype > 80 ? 'text-red-400' : hype > 50 ? 'text-amber-400' : 'text-emerald-400'}`}>
                {Math.round(hype)}% {hype >= 85 ? 'HYSTERIA' : hype >= 65 ? 'ROCKING' : 'VIBING'}
              </span>
            </div>
            {/* Hype Bar */}
            <div className="w-full h-3 rounded-full bg-neutral-800 overflow-hidden p-0.5 border border-neutral-700">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-amber-400 to-rose-500"
                style={{ width: `${hype}%` }}
                transition={{ type: 'spring', damping: 20 }}
              />
            </div>
          </div>

          {/* Song Progression */}
          <div className="sm:col-span-5 bg-neutral-900/80 backdrop-blur-xs p-3 rounded-xl border border-neutral-800">
            <div className="flex items-center justify-between text-xs font-mono mb-1.5">
              <span className="text-neutral-400 flex items-center gap-1">
                <Disc className="w-3.5 h-3.5 text-purple-400 animate-spin" style={{ animationDuration: '3s' }} />
                TRACK SECTION
              </span>
              <span className="text-purple-300 font-bold truncate max-w-[180px]">
                {getSongSection()}
              </span>
            </div>
            {/* Progress Bar */}
            <div className="w-full h-3 rounded-full bg-neutral-800 overflow-hidden p-0.5 border border-neutral-700">
              <div
                className="h-full rounded-full bg-purple-500 transition-all duration-300"
                style={{ width: `${songProgress}%` }}
              />
            </div>
          </div>

          {/* Quick Stage FX: Pyro Trigger */}
          <div className="sm:col-span-2">
            <button
              onClick={handleTriggerPyro}
              disabled={hype < 50}
              className={`w-full h-full min-h-[50px] rounded-xl border flex flex-col items-center justify-center text-xs font-bold font-mono transition-all cursor-pointer ${
                hype >= 50
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300 hover:bg-amber-500/30'
                  : 'bg-neutral-900/50 border-neutral-800 text-neutral-600 cursor-not-allowed'
              }`}
            >
              <Flame className="w-4 h-4 text-amber-400" />
              <span>IGNITE PYRO</span>
            </button>
          </div>

        </div>
      </div>

      {/* CENTER VIEWPORT: Visual representation of stage horizon & rhythm pulse */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-4">
        {/* Metronome Beat Indicator */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-neutral-700 text-xs font-mono text-neutral-300 mb-4">
          <span className="text-[10px] text-neutral-400">BEAT SYNC:</span>
          {[0, 1, 2, 3].map((b) => (
            <div
              key={b}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-100 ${
                beatTick === b
                  ? 'bg-amber-400 scale-125 shadow-[0_0_8px_#F59E0B]'
                  : 'bg-neutral-700'
              }`}
            />
          ))}
          <span className="text-xs text-amber-400 ml-1">x{combo}</span>
        </div>
      </div>

      {/* BOTTOM DECK: Distinct interactive gameplay controls for each role */}
      <div className="relative z-20 p-4 sm:p-6 bg-gradient-to-t from-black via-black/95 to-black/60 border-t border-neutral-800">
        
        {/* 1. VOCALIST CONTROLS */}
        {selectedRole.id === 'vocalist' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
              <span>VOCAL COMMAND CONSOLE</span>
              <span>Trigger Call-and-Response & High Note Hold</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                onClick={() => handleVocalCall('AY-OH!', 587.33)}
                className="p-3.5 rounded-xl bg-purple-950/80 border border-purple-500 hover:bg-purple-900 text-purple-200 text-sm font-bold font-mono transition-all cursor-pointer shadow-md active:scale-95"
              >
                🎤 "AY-OH!"
              </button>

              <button
                onClick={() => handleVocalCall('LOUDER!', 659.25)}
                className="p-3.5 rounded-xl bg-pink-950/80 border border-pink-500 hover:bg-pink-900 text-pink-200 text-sm font-bold font-mono transition-all cursor-pointer shadow-md active:scale-95"
              >
                🔥 "LOUDER!"
              </button>

              <button
                onClick={() => handleVocalCall('SING WITH ME!', 440.0)}
                className="p-3.5 rounded-xl bg-indigo-950/80 border border-indigo-500 hover:bg-indigo-900 text-indigo-200 text-sm font-bold font-mono transition-all cursor-pointer shadow-md active:scale-95"
              >
                ✨ "SING WITH ME!"
              </button>

              {/* High note hold button */}
              <button
                onMouseDown={startHoldHighNote}
                onMouseUp={() => stopHoldHighNote(false)}
                onTouchStart={startHoldHighNote}
                onTouchEnd={() => stopHoldHighNote(false)}
                className={`p-3.5 rounded-xl border text-sm font-bold font-mono transition-all cursor-pointer select-none ${
                  isHoldingNote
                    ? 'bg-amber-400 text-neutral-950 border-amber-300 ring-4 ring-amber-400/50'
                    : 'bg-amber-950/80 border-amber-500 text-amber-200 hover:bg-amber-900'
                }`}
              >
                {isHoldingNote ? `HOLDING! (${noteHoldTime.toFixed(1)}s)` : 'HOLD HIGH NOTE (Press & Hold)'}
              </button>
            </div>
          </div>
        )}

        {/* 2. SINGER + ACOUSTIC GUITARIST */}
        {selectedRole.id === 'singer-acoustic' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
              <span>ACOUSTIC GUITAR STRUM & VOCAL SYNC</span>
              <span className="text-amber-400 font-bold">{lastStrumQuality}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 sm:gap-3">
              {['G', 'C', 'Em', 'D', 'Am', 'F'].map((chord) => (
                <button
                  key={chord}
                  onClick={() => handleAcousticStrum(chord)}
                  className={`p-3 rounded-xl border font-mono font-bold text-sm transition-all cursor-pointer ${
                    selectedChord === chord
                      ? 'bg-amber-400 text-neutral-950 border-amber-300 shadow-md scale-102'
                      : 'bg-neutral-900 border-neutral-700 text-neutral-200 hover:bg-neutral-800'
                  }`}
                >
                  {chord} Chord
                </button>
              ))}
            </div>

            <button
              onClick={handleSingAcousticChorus}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-neutral-950 font-serif font-bold text-base transition-all shadow-md active:scale-98 cursor-pointer"
            >
              Sync Vocal Chorus with {selectedChord} Strum
            </button>
          </div>
        )}

        {/* 3. ELECTRIC GUITARIST */}
        {selectedRole.id === 'electric-guitarist' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-neutral-400">
              <span>STOMPBOX PEDALBOARD & FRET SHREDDER</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => togglePedal('overdrive')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold border transition-colors cursor-pointer ${
                    pedals.overdrive ? 'bg-red-600 text-white border-red-500' : 'bg-neutral-900 border-neutral-700 text-neutral-400'
                  }`}
                >
                  OD CRUNCH {pedals.overdrive ? 'ON' : 'OFF'}
                </button>
                <button
                  onClick={() => togglePedal('delay')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold border transition-colors cursor-pointer ${
                    pedals.delay ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-neutral-900 border-neutral-700 text-neutral-400'
                  }`}
                >
                  DELAY {pedals.delay ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            {/* Riff Notes & Whammy */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                { name: 'Low E', freq: 164.81 },
                { name: 'A Riff', freq: 220.0 },
                { name: 'D Solo', freq: 293.66 },
                { name: 'High G', freq: 392.0 },
              ].map((note) => (
                <button
                  key={note.name}
                  onClick={() => handlePlayRiff(note.name, note.freq)}
                  className="p-3.5 rounded-xl bg-red-950/70 border border-red-600 hover:bg-red-900 text-red-200 font-mono font-bold text-sm transition-all cursor-pointer active:scale-95 shadow-md"
                >
                  ⚡ {note.name}
                </button>
              ))}

              <button
                onClick={handleWhammyBend}
                className={`col-span-2 sm:col-span-1 p-3.5 rounded-xl border font-mono font-bold text-sm transition-all cursor-pointer ${
                  whammyActive
                    ? 'bg-amber-400 text-neutral-950 border-amber-300'
                    : 'bg-neutral-900 border-neutral-700 text-amber-300 hover:bg-neutral-800'
                }`}
              >
                🎸 WHAMMY BEND
              </button>
            </div>
          </div>
        )}

        {/* 4. DRUMMER */}
        {selectedRole.id === 'drummer' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
              <span>5-PIECE ARENA DRUM KIT</span>
              <span>Keys [B] Kick, [S] Snare, [H] Hat, [T] Tom, [C] Crash</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                { type: 'kick', label: 'BASS KICK', key: 'B', color: 'border-emerald-500 bg-emerald-950/80' },
                { type: 'snare', label: 'SNARE', key: 'S', color: 'border-amber-500 bg-amber-950/80' },
                { type: 'hihat', label: 'HI-HAT', key: 'H', color: 'border-cyan-500 bg-cyan-950/80' },
                { type: 'tom', label: 'TOM-TOM', key: 'T', color: 'border-indigo-500 bg-indigo-950/80' },
                { type: 'crash', label: 'CRASH CYMBAL', key: 'C', color: 'border-purple-500 bg-purple-950/80' },
              ].map((drum) => (
                <button
                  key={drum.type}
                  onClick={() => handleHitDrum(drum.type)}
                  className={`p-3.5 rounded-2xl border text-center transition-all cursor-pointer active:scale-95 shadow-md ${
                    lastDrumHit === drum.type
                      ? 'bg-white text-neutral-950 border-white ring-4 ring-emerald-400'
                      : `${drum.color} text-neutral-100 hover:brightness-125`
                  }`}
                >
                  <div className="text-xs font-bold font-mono">{drum.label}</div>
                  <div className="text-[10px] text-neutral-400 font-mono mt-0.5">Key [{drum.key}]</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 5. PIANIST */}
        {selectedRole.id === 'pianist' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
              <span>NORD STAGE KEYBOARD & TOUCH VELOCITY</span>
              <div className="flex items-center gap-2">
                <span>Velocity:</span>
                <input
                  type="range"
                  min="0.2"
                  max="1.0"
                  step="0.1"
                  value={pianoVelocity}
                  onChange={(e) => setPianoVelocity(parseFloat(e.target.value))}
                  className="w-20 accent-purple-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Piano Keys */}
            <div className="flex justify-center gap-1 sm:gap-2 overflow-x-auto pb-1">
              {[
                { name: 'C4', freq: 261.63 },
                { name: 'D4', freq: 293.66 },
                { name: 'E4', freq: 329.63 },
                { name: 'F4', freq: 349.23 },
                { name: 'G4', freq: 392.0 },
                { name: 'A4', freq: 440.0 },
                { name: 'B4', freq: 493.88 },
                { name: 'C5', freq: 523.25 },
              ].map((key) => (
                <button
                  key={key.name}
                  onClick={() => handlePianoKey(key.name, key.freq)}
                  className="h-20 w-10 sm:w-12 rounded-b-lg border-2 border-neutral-700 bg-neutral-100 hover:bg-purple-100 active:bg-purple-300 text-neutral-900 font-mono font-bold text-xs flex flex-col justify-end p-1 transition-colors cursor-pointer shadow-md"
                >
                  {key.name}
                </button>
              ))}
            </div>

            {/* Chord Pad presets */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                onClick={() => handlePianoChordPad('Fmaj7', [174.61, 220.0, 261.63, 329.63])}
                className="py-2 px-3 rounded-xl bg-purple-950/70 border border-purple-500 text-xs font-mono text-purple-200 hover:bg-purple-900 transition-colors cursor-pointer"
              >
                Fmaj7 Swell
              </button>
              <button
                onClick={() => handlePianoChordPad('Cmaj9', [130.81, 164.81, 196.0, 293.66])}
                className="py-2 px-3 rounded-xl bg-indigo-950/70 border border-indigo-500 text-xs font-mono text-indigo-200 hover:bg-indigo-900 transition-colors cursor-pointer"
              >
                Cmaj9 Anthem
              </button>
              <button
                onClick={() => handlePianoChordPad('Am11', [110.0, 164.81, 261.63, 369.99])}
                className="py-2 px-3 rounded-xl bg-pink-950/70 border border-pink-500 text-xs font-mono text-pink-200 hover:bg-pink-900 transition-colors cursor-pointer"
              >
                Am11 Climax
              </button>
              <button
                onClick={() => handlePianoChordPad('G7sus4', [98.0, 146.83, 261.63, 392.0])}
                className="py-2 px-3 rounded-xl bg-amber-950/70 border border-amber-500 text-xs font-mono text-amber-200 hover:bg-amber-900 transition-colors cursor-pointer"
              >
                G7sus4 Drop
              </button>
            </div>
          </div>
        )}

        {/* 6. BASSIST */}
        {selectedRole.id === 'bassist' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
              <span>BASS GROOVE POCKET (LOCK WITH KICK)</span>
              <span className="text-blue-400 font-bold">POCKET LOCK: {bassGrooveLock}%</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                { name: 'Low E', freq: 41.2 },
                { name: 'A Root', freq: 55.0 },
                { name: 'D Fifth', freq: 73.42 },
                { name: 'G Octave', freq: 98.0 },
              ].map((note) => (
                <button
                  key={note.name}
                  onClick={() => handleBassPluck(note.name, note.freq)}
                  className="p-3.5 rounded-xl bg-blue-950/80 border border-blue-500 hover:bg-blue-900 text-blue-200 font-mono font-bold text-sm transition-all cursor-pointer active:scale-95 shadow-md"
                >
                  🔊 {note.name}
                </button>
              ))}

              <button
                onClick={handleSlapBass}
                className="col-span-2 sm:col-span-1 p-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-mono font-bold text-sm transition-all cursor-pointer shadow-md active:scale-95"
              >
                💥 SLAP POP
              </button>
            </div>
          </div>
        )}

      </div>

    </div>
  )
}
