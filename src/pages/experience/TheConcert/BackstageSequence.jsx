import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Headphones, Radio, Volume2, Footprints, ArrowLeft } from 'lucide-react'
import sound from '../../../sound/audioEngine'

export default function BackstageSequence({
  selectedRole,
  selectedVenue,
  onWalkOnStage,
  onBack,
}) {
  const [gearChecked, setGearChecked] = useState(false)
  const [inEarChecked, setInEarChecked] = useState(false)
  const [isWalking, setIsWalking] = useState(false)
  const [countdown, setCountdown] = useState(null)

  useEffect(() => {
    // Start faint muffled crowd noise through the concrete backstage walls
    sound.startCrowdNoise(0.08)
  }, [])

  const handleTestInstrument = () => {
    setGearChecked(true)
    if (selectedRole.id === 'vocalist') {
      sound.playVocalTone(440, 0.5)
      setTimeout(() => sound.playVocalTone(554.37, 0.4), 180)
    } else if (selectedRole.id === 'singer-acoustic') {
      sound.playAcousticStrum('Em')
      setTimeout(() => sound.playAcousticStrum('G'), 250)
    } else if (selectedRole.id === 'electric-guitarist') {
      sound.playElectricGuitarRiff(164.81, 10, 0.5)
    } else if (selectedRole.id === 'drummer') {
      sound.playDrum('kick')
      setTimeout(() => sound.playDrum('snare'), 140)
      setTimeout(() => sound.playDrum('hihat'), 280)
    } else if (selectedRole.id === 'pianist') {
      sound.playPianoNote(392.0, 0.8)
      setTimeout(() => sound.playPianoNote(493.88, 0.8), 120)
      setTimeout(() => sound.playPianoNote(587.33, 0.8), 240)
    } else if (selectedRole.id === 'bassist') {
      sound.playBassNote(55.0)
      setTimeout(() => sound.playBassNote(82.41), 180)
    }
  }

  const handleTestInEar = () => {
    setInEarChecked(true)
    sound.playChime([880, 1174.66])
    sound.playCrowdCheer(0.4)
  }

  const handleStartWalkout = () => {
    setIsWalking(true)
    sound.playClick(1000)
    setCountdown(3)

    const timer1 = setTimeout(() => {
      setCountdown(2)
      sound.playClick(900)
    }, 900)

    const timer2 = setTimeout(() => {
      setCountdown(1)
      sound.playClick(800)
    }, 1800)

    const timer3 = setTimeout(() => {
      setCountdown('SHOWTIME')
      sound.playCrowdCheer(selectedVenue.id === 'intimate-gig' ? 0.6 : 1.2)
      sound.updateCrowdEnergy(selectedVenue.startingHype)
    }, 2700)

    const timer4 = setTimeout(() => {
      onWalkOnStage()
    }, 3500)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
      clearTimeout(timer4)
    }
  }

  return (
    <div className="relative min-h-[600px] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      
      {/* Tunnel Flare Transition Overlay when walking on stage */}
      <AnimatePresence>
        {isWalking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center text-center p-6"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ repeat: Infinity, duration: 0.9, repeatType: 'reverse' }}
              className="text-amber-500 font-mono text-xl sm:text-2xl uppercase tracking-widest mb-4 font-bold"
            >
              Exiting Backstage Tunnel...
            </motion.div>

            <div className="font-serif text-7xl sm:text-9xl font-extrabold text-[#1A1918] tracking-tighter">
              {countdown}
            </div>

            <p className="text-sm font-mono text-[#78736B] mt-6">
              Hear that roar? {selectedVenue.capacity} are on their feet.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Backstage Green Room Container */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl rounded-3xl border-2 border-[#1A1918] bg-[#161514] text-[#FAF8F5] p-6 sm:p-10 shadow-[8px_8px_0px_0px_#1A1918] relative z-10"
      >
        {/* Top corridor atmosphere tag */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-neutral-800">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500 animate-ping" />
            <span className="font-mono text-xs text-red-400 uppercase tracking-widest">
              Stage Right • Green Room Corridor
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
            <span>Tunnel Temp: 19°C</span>
            <span>•</span>
            <span className="text-amber-400">Mic Check Live</span>
          </div>
        </div>

        {/* Stage Manager Dialogue */}
        <div className="my-6 p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-start gap-3">
          <Radio className="w-5 h-5 text-amber-400 mt-1 shrink-0" />
          <div>
            <div className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider">
              Stage Manager (Radio Comms):
            </div>
            <p className="font-serif text-base sm:text-lg text-neutral-200 mt-1 italic leading-relaxed">
              "Alright! {selectedVenue.name} is packed to the rafters. {selectedVenue.capacity} fans have been chanting your name for twenty minutes. Monitors are hot, safety locks disengaged. Give 'em everything."
            </p>
          </div>
        </div>

        {/* Performer Loadout Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="p-4 rounded-xl bg-neutral-900/90 border border-neutral-800">
            <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider block mb-1">
              Equipped Identity
            </span>
            <h4 className="font-serif text-lg font-bold text-white">{selectedRole.name}</h4>
            <p className="text-xs text-neutral-400 font-mono mt-0.5">{selectedRole.instrument}</p>
          </div>

          <div className="p-4 rounded-xl bg-neutral-900/90 border border-neutral-800">
            <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider block mb-1">
              Arena Scale
            </span>
            <h4 className="font-serif text-lg font-bold text-white">{selectedVenue.name}</h4>
            <p className="text-xs text-amber-400 font-mono mt-0.5">{selectedVenue.capacity} • {selectedVenue.location}</p>
          </div>
        </div>

        {/* Backstage Pre-Show Checks */}
        <div className="space-y-3 mb-8">
          <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
            Mandatory Sound Checks (Click to test):
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={handleTestInstrument}
              className={`p-3.5 rounded-xl border flex items-center justify-between transition-all cursor-pointer text-left ${
                gearChecked
                  ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200'
                  : 'bg-neutral-900 border-neutral-700 hover:border-neutral-500 text-neutral-200'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Volume2 className="w-4 h-4 text-amber-400" />
                <div>
                  <div className="text-xs font-bold font-mono">Test {selectedRole.instrument.split(' ')[0]}</div>
                  <div className="text-[11px] text-neutral-400">{gearChecked ? 'Gain verified ✓' : 'Click to pluck/tap'}</div>
                </div>
              </div>
              <span className={`text-xs font-mono font-bold ${gearChecked ? 'text-emerald-400' : 'text-neutral-500'}`}>
                {gearChecked ? 'PASS' : 'UNTESTED'}
              </span>
            </button>

            <button
              onClick={handleTestInEar}
              className={`p-3.5 rounded-xl border flex items-center justify-between transition-all cursor-pointer text-left ${
                inEarChecked
                  ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200'
                  : 'bg-neutral-900 border-neutral-700 hover:border-neutral-500 text-neutral-200'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Headphones className="w-4 h-4 text-purple-400" />
                <div>
                  <div className="text-xs font-bold font-mono">In-Ear Monitors</div>
                  <div className="text-[11px] text-neutral-400">{inEarChecked ? 'Frequencies locked ✓' : 'Click to test feed'}</div>
                </div>
              </div>
              <span className={`text-xs font-mono font-bold ${inEarChecked ? 'text-emerald-400' : 'text-neutral-500'}`}>
                {inEarChecked ? 'PASS' : 'UNTESTED'}
              </span>
            </button>
          </div>
        </div>

        {/* Walk On Stage Big Action */}
        <div className="pt-6 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            onClick={() => {
              sound.playClick(600)
              onBack()
            }}
            className="flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Change Venue</span>
          </button>

          <button
            onClick={handleStartWalkout}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-serif text-lg font-bold tracking-tight shadow-[4px_4px_0px_0px_#FFFFFF] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
          >
            <Footprints className="w-5 h-5 text-neutral-900" />
            <span>Walk On Stage</span>
          </button>
        </div>

      </motion.div>
    </div>
  )
}
