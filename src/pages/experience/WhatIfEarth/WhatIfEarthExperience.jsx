import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Globe2, Sparkles, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import sound from '../../../sound/audioEngine'

export default function WhatIfEarthExperience() {
  const [gravity, setGravity] = useState(1.0) // 0.5 to 2.5
  const [dayLength, setDayLength] = useState(24) // 6 to 48 hours
  const [moons, setMoons] = useState(1) // 1, 2, 3
  const [sunDistance, setSunDistance] = useState(1.0) // 0.8 to 1.4 AU

  const handleSliderChange = () => {
    sound.playClick(850)
  }

  const getScientificVerdict = () => {
    if (gravity > 1.8) {
      return "Under 2.0x gravity, humans would weigh over 350 lbs. Flying birds would become extinct or evolve armor-plated wings. Trees would grow squat and wide like stone mushrooms."
    }
    if (gravity < 0.7) {
      return "Under low gravity, atmosphere would slowly bleed into space. Humans could leap over two-story buildings, and giant 200-foot airborne flora could flourish."
    }
    if (moons === 2) {
      return "Two moons would produce catastrophic tidal resonance, causing 100-foot tides twice daily, obliterating coastal cities and reshaping continental borders."
    }
    if (moons === 3) {
      return "Three moons would trigger tidal chaotics—tidal waves would submerge most lowlands every 9 days. Nighttime would be nearly as bright as twilight."
    }
    if (sunDistance > 1.2) {
      return "Moved further from the Sun, global average temperature drops to -40°C. Oceans freeze solid down to 500 meters, leaving only geothermal hydrothermal vents habitable."
    }
    if (sunDistance < 0.9) {
      return "Closer to the Sun, runaway greenhouse evaporation boils the oceans away. Earth turns into a superheated Venusian sulfuric desert."
    }
    if (dayLength < 12) {
      return "At 8 hours per day, Coriolis forces would whip global jet streams into perpetual 300 mph super-hurricanes that never dissipate."
    }
    return "Earth remains in the delicate, miraculous Goldilocks equilibrium that sustains modern civilization."
  }

  const handleReset = () => {
    setGravity(1.0)
    setDayLength(24)
    setMoons(1)
    setSunDistance(1.0)
    sound.playClick(600)
  }

  // Planet color shifts based on sun distance
  const getOceanColor = () => {
    if (sunDistance > 1.2) return '#94A3B8' // frozen ice
    if (sunDistance < 0.9) return '#B45309' // scorched desert
    return '#0284C7' // deep blue
  }

  const getLandColor = () => {
    if (sunDistance > 1.2) return '#E2E8F0' // snow
    if (sunDistance < 0.9) return '#78350F' // burnt rock
    return '#15803D' // lush green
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

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-900 bg-emerald-50 text-xs font-bold text-emerald-900">
          <Globe2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>Experience 06 • Planetary Science Sandbox</span>
        </div>
      </div>

      {/* Main Simulation Window */}
      <div className="rounded-3xl border-2 border-[#1A1918] bg-[#070D18] text-[#FAF8F5] p-6 sm:p-8 shadow-[8px_8px_0px_0px_#1A1918]">
        
        {/* Reset Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-neutral-800 mb-6">
          <div className="text-xs font-mono text-emerald-400">
            WHAT IF EARTH PARAMETER ENGINE • REAL-TIME MODEL
          </div>

          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-xs font-mono text-neutral-300 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset to 1.0 Reality</span>
          </button>
        </div>

        {/* Real-time Responsive Visual Planet Canvas */}
        <div className="relative aspect-[16/9] max-h-72 w-full rounded-2xl bg-gradient-to-b from-[#030712] to-[#0B1528] border border-neutral-800 flex items-center justify-center overflow-hidden mb-6">
          {/* Distant stars */}
          <div className="absolute inset-0 bg-[radial-gradient(#fff_1px,transparent_1px)] opacity-30 [background-size:24px_24px]" />

          {/* Sun Glow if closer */}
          {sunDistance < 0.95 && (
            <div className="absolute -top-10 -left-10 w-44 h-44 rounded-full bg-amber-500/20 blur-3xl animate-pulse" />
          )}

          {/* SVG Animated Planet */}
          <div className="relative flex items-center justify-center">
            {/* Atmosphere glow */}
            <motion.div
              animate={{
                scale: [1, 1.05 * (1 / gravity), 1],
              }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute w-44 h-44 rounded-full bg-cyan-400/20 blur-xl pointer-events-none"
            />

            {/* Orbiting Moon 1 */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8 / (gravity * 0.8), ease: 'linear' }}
              className="absolute w-64 h-64 rounded-full border border-neutral-700/40 pointer-events-none flex items-center justify-start"
            >
              <div className="w-4 h-4 rounded-full bg-neutral-300 border border-neutral-500 shadow-sm" />
            </motion.div>

            {/* Orbiting Moon 2 */}
            {moons >= 2 && (
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 13, ease: 'linear' }}
                className="absolute w-80 h-80 rounded-full border border-neutral-700/30 pointer-events-none flex items-center justify-end"
              >
                <div className="w-3 h-3 rounded-full bg-rose-200 border border-rose-400 shadow-sm" />
              </motion.div>
            )}

            {/* Orbiting Moon 3 */}
            {moons >= 3 && (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 19, ease: 'linear' }}
                className="absolute w-96 h-96 rounded-full border border-neutral-700/20 pointer-events-none flex items-center justify-top"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-amber-200 border border-amber-400 shadow-sm" />
              </motion.div>
            )}

            {/* Earth Sphere */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: dayLength * 0.5, ease: 'linear' }}
              className="relative w-36 h-36 rounded-full overflow-hidden border-2 border-cyan-400/50 shadow-[0_0_30px_rgba(6,182,212,0.3)]"
              style={{ backgroundColor: getOceanColor() }}
            >
              {/* Landmass silhouettes */}
              <div
                className="absolute top-4 left-6 w-16 h-12 rounded-full opacity-90 transition-colors"
                style={{ backgroundColor: getLandColor() }}
              />
              <div
                className="absolute bottom-5 right-5 w-18 h-14 rounded-full opacity-90 transition-colors"
                style={{ backgroundColor: getLandColor() }}
              />
              <div
                className="absolute top-14 right-10 w-10 h-10 rounded-full opacity-80 transition-colors"
                style={{ backgroundColor: getLandColor() }}
              />
              
              {/* Polar Ice Caps */}
              <div className="absolute top-0 inset-x-0 h-4 bg-white/90 rounded-b-md" />
              <div className="absolute bottom-0 inset-x-0 h-4 bg-white/90 rounded-t-md" />
            </motion.div>
          </div>
        </div>

        {/* Real-time Scientific Consequence Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-neutral-900 border border-neutral-800 mb-6">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SCIENTIFIC CONSEQUENCE ANALYSIS:</span>
          </div>
          <p className="font-serif text-base sm:text-lg text-neutral-200 leading-relaxed italic">
            "{getScientificVerdict()}"
          </p>
        </div>

        {/* 4 Interactive Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs font-mono text-neutral-300">
          <div className="p-3.5 rounded-xl bg-black/40 border border-neutral-800">
            <div className="flex justify-between mb-2">
              <span>SURFACE GRAVITY</span>
              <span className="text-emerald-400 font-bold">{gravity.toFixed(1)}G</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2.5"
              step="0.1"
              value={gravity}
              onChange={(e) => {
                setGravity(parseFloat(e.target.value))
                handleSliderChange()
              }}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          <div className="p-3.5 rounded-xl bg-black/40 border border-neutral-800">
            <div className="flex justify-between mb-2">
              <span>DAY LENGTH (ROTATION)</span>
              <span className="text-amber-400 font-bold">{dayLength} HOURS</span>
            </div>
            <input
              type="range"
              min="6"
              max="48"
              step="2"
              value={dayLength}
              onChange={(e) => {
                setDayLength(parseInt(e.target.value))
                handleSliderChange()
              }}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          <div className="p-3.5 rounded-xl bg-black/40 border border-neutral-800">
            <div className="flex justify-between mb-2">
              <span>NUMBER OF MOONS</span>
              <span className="text-purple-400 font-bold">{moons} {moons === 1 ? 'MOON' : 'MOONS'}</span>
            </div>
            <div className="flex gap-2">
              {[1, 2, 3].map((m) => (
                <button
                  key={m}
                  onClick={() => {
                    setMoons(m)
                    handleSliderChange()
                  }}
                  className={`flex-1 py-1.5 rounded-lg border font-mono font-bold transition-all cursor-pointer ${
                    moons === m ? 'bg-purple-600 border-purple-500 text-white' : 'bg-neutral-900 border-neutral-700 text-neutral-400'
                  }`}
                >
                  {m} Moon{m > 1 ? 's' : ''}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-black/40 border border-neutral-800">
            <div className="flex justify-between mb-2">
              <span>DISTANCE FROM SUN</span>
              <span className="text-cyan-400 font-bold">{sunDistance.toFixed(2)} AU</span>
            </div>
            <input
              type="range"
              min="0.75"
              max="1.35"
              step="0.05"
              value={sunDistance}
              onChange={(e) => {
                setSunDistance(parseFloat(e.target.value))
                handleSliderChange()
              }}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>
        </div>

      </div>
    </div>
  )
}
