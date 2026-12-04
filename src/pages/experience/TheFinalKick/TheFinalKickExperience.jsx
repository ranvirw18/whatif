import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Target, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import sound from '../../../sound/audioEngine'

export default function TheFinalKickExperience() {
  const [targetZone, setTargetZone] = useState('TR') // TL, TR, BL, BR, C
  const [power, setPower] = useState(75)
  const [kicksTaken, setKicksTaken] = useState(0)
  const [goalsScored, setGoalsScored] = useState(0)
  const [lastResult, setLastResult] = useState(null)
  const [isShooting, setIsShooting] = useState(false)

  const handleTakeKick = () => {
    if (isShooting) return
    setIsShooting(true)
    sound.playDrum('kick')

    // Goalkeeper dive logic
    const possibleDives = ['TL', 'TR', 'C', 'BL', 'BR']
    const keeperDive = possibleDives[Math.floor(Math.random() * possibleDives.length)]

    setTimeout(() => {
      setKicksTaken((k) => k + 1)
      if (keeperDive === targetZone) {
        // Saved
        setLastResult({ success: false, text: `SAVED! Keeper guessed ${targetZone} and tipped it away!` })
        sound.playDrum('snare')
      } else {
        // Goal!
        setLastResult({ success: true, text: `GOAL! Driven past the diving keeper into the ${targetZone} corner!` })
        setGoalsScored((g) => g + 1)
        sound.playCrowdCheer(1.3)
      }
      setIsShooting(false)
    }, 700)
  }

  const handleReset = () => {
    setKicksTaken(0)
    setGoalsScored(0)
    setLastResult(null)
    sound.playClick(600)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      {/* Top Header */}
      <div className="flex items-center justify-between gap-4 mb-8">
        <Link
          to="/"
          onClick={() => sound.playClick(600)}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-[#1A1918] bg-white text-xs font-semibold text-[#1A1918] hover:bg-amber-100 transition-all shadow-[2px_2px_0px_0px_#1A1918]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Playground Directory</span>
        </Link>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-900 bg-cyan-50 text-xs font-bold text-cyan-900">
          <Target className="w-3.5 h-3.5 text-cyan-600" />
          <span>Experience 04 • World Cup Penalty Shootout</span>
        </div>
      </div>

      {/* Main Stadium Penalty Frame */}
      <div className="rounded-3xl border-2 border-[#1A1918] bg-[#0A1624] text-[#FAF8F5] p-6 sm:p-8 shadow-[8px_8px_0px_0px_#1A1918]">
        
        {/* Scorecard */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-neutral-800 mb-6">
          <div>
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block">
              SUDDEN DEATH SHOOTOUT
            </span>
            <div className="font-serif text-2xl font-bold">
              Score: <span className="text-cyan-300 font-mono">{goalsScored}</span> / <span className="text-neutral-400 font-mono">{kicksTaken}</span>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-xs font-mono font-bold text-neutral-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Shootout</span>
          </button>
        </div>

        {/* Goalpost Interactive Target Area */}
        <div className="relative aspect-[16/9] max-h-80 w-full rounded-2xl bg-neutral-950 border-4 border-white/90 overflow-hidden flex flex-col justify-between p-4 mb-6">
          {/* Goal netting background */}
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

          {/* Goalkeeper Silhouette */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className={`transition-all duration-300 text-center ${isShooting ? 'scale-110 -translate-y-2' : ''}`}>
              <div className="w-12 h-12 rounded-full bg-amber-400 border-2 border-neutral-900 mx-auto" />
              <div className="w-20 h-16 bg-amber-500 rounded-t-xl mx-auto -mt-2" />
              <span className="text-[10px] font-mono text-neutral-400 block mt-1">GK</span>
            </div>
          </div>

          {/* Interactive Target Quadrants */}
          <div className="relative z-10 grid grid-cols-3 gap-2 h-full">
            <button
              onClick={() => {
                setTargetZone('TL')
                sound.playClick(800)
              }}
              className={`rounded-xl border-2 transition-all cursor-pointer font-mono font-bold text-xs flex items-center justify-center ${
                targetZone === 'TL' ? 'border-cyan-400 bg-cyan-400/30 text-white' : 'border-neutral-700 bg-black/40 text-neutral-400'
              }`}
            >
              TOP LEFT
            </button>

            <button
              onClick={() => {
                setTargetZone('C')
                sound.playClick(800)
              }}
              className={`rounded-xl border-2 transition-all cursor-pointer font-mono font-bold text-xs flex items-center justify-center ${
                targetZone === 'C' ? 'border-amber-400 bg-amber-400/30 text-white' : 'border-neutral-700 bg-black/40 text-neutral-400'
              }`}
            >
              PANENKA CHIP
            </button>

            <button
              onClick={() => {
                setTargetZone('TR')
                sound.playClick(800)
              }}
              className={`rounded-xl border-2 transition-all cursor-pointer font-mono font-bold text-xs flex items-center justify-center ${
                targetZone === 'TR' ? 'border-cyan-400 bg-cyan-400/30 text-white' : 'border-neutral-700 bg-black/40 text-neutral-400'
              }`}
            >
              TOP RIGHT
            </button>

            <button
              onClick={() => {
                setTargetZone('BL')
                sound.playClick(800)
              }}
              className={`rounded-xl border-2 transition-all cursor-pointer font-mono font-bold text-xs flex items-center justify-center ${
                targetZone === 'BL' ? 'border-cyan-400 bg-cyan-400/30 text-white' : 'border-neutral-700 bg-black/40 text-neutral-400'
              }`}
            >
              BOTTOM LEFT
            </button>

            <div />

            <button
              onClick={() => {
                setTargetZone('BR')
                sound.playClick(800)
              }}
              className={`rounded-xl border-2 transition-all cursor-pointer font-mono font-bold text-xs flex items-center justify-center ${
                targetZone === 'BR' ? 'border-cyan-400 bg-cyan-400/30 text-white' : 'border-neutral-700 bg-black/40 text-neutral-400'
              }`}
            >
              BOTTOM RIGHT
            </button>
          </div>
        </div>

        {/* Shot Result Banner */}
        {lastResult && (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`p-4 rounded-xl font-mono text-sm font-bold text-center mb-6 border ${
              lastResult.success
                ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200'
                : 'bg-rose-950/80 border-rose-500 text-rose-200'
            }`}
          >
            {lastResult.text}
          </motion.div>
        )}

        {/* Power Slider & Kick Action */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
            <span>SHOT VELOCITY / POWER: {power}%</span>
            <span>Target: {targetZone}</span>
          </div>
          <input
            type="range"
            min="40"
            max="100"
            value={power}
            onChange={(e) => setPower(parseInt(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />

          <button
            onClick={handleTakeKick}
            disabled={isShooting}
            className={`w-full py-4 rounded-2xl font-serif text-lg font-bold transition-all shadow-[4px_4px_0px_0px_#06B6D4] cursor-pointer ${
              !isShooting
                ? 'bg-cyan-400 hover:bg-cyan-300 text-neutral-950'
                : 'bg-neutral-800 text-neutral-500 cursor-not-allowed shadow-none'
            }`}
          >
            ⚽ Strike Penalty Kick
          </button>
        </div>

      </div>
    </div>
  )
}
