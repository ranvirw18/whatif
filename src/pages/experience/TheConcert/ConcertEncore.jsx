import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Sparkles, RefreshCw, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import sound from '../../../sound/audioEngine'

export default function ConcertEncore({ stats, onRestart, onSwitchRole }) {
  useEffect(() => {
    sound.stopCrowdNoise()
    sound.playChime([523.25, 659.25, 783.99, 1046.5, 1318.51])
    sound.playCrowdCheer(1.6)
  }, [])

  const getPerformanceTitle = () => {
    const hype = stats.finalHype || 85
    if (hype >= 90) return 'LEGENDARY ARENA ICON'
    if (hype >= 75) return 'MAIN-STAGE HEADLINER'
    if (hype >= 60) return 'CROWD FAVORITE'
    return 'RISING UNDERGROUND HERO'
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 280 }}
        className="rounded-3xl border-2 border-[#1A1918] bg-white p-6 sm:p-10 shadow-[8px_8px_0px_0px_#1A1918] text-center relative overflow-hidden"
      >
        {/* Confetti Accent Banner */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#1A1918] bg-amber-100 text-xs font-bold text-amber-900 mb-4">
          <Sparkles className="w-4 h-4 text-amber-600 animate-spin" style={{ animationDuration: '4s' }} />
          <span>STANDING OVATION • ENCORE COMPLETE</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl font-extrabold text-[#1A1918] tracking-tight">
          What a performance.
        </h1>

        <p className="text-base text-[#64605B] max-w-lg mx-auto mt-2 mb-8">
          The lights have dimmed, the stadium is roaring for an encore, and tonight's set goes down in history.
        </p>

        {/* Scorecard Box */}
        <div className="p-6 rounded-2xl bg-[#FAF8F5] border-2 border-[#1A1918] shadow-[4px_4px_0px_0px_#1A1918] mb-8 text-left">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E0D5] pb-4 mb-5">
            <div>
              <span className="text-[10px] font-mono text-[#78736B] uppercase tracking-wider block">
                Official Certification
              </span>
              <div className="font-serif text-xl sm:text-2xl font-bold text-[#1A1918]">
                {getPerformanceTitle()}
              </div>
            </div>

            <div className="px-3 py-1 rounded-lg bg-amber-400 text-neutral-950 font-mono text-xs font-bold flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5" />
              <span>GRADE: S+</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-3 rounded-xl bg-white border border-[#DCD5C9]">
              <span className="text-[10px] font-mono text-[#78736B] block">PEAK HYPE</span>
              <div className="font-mono text-xl sm:text-2xl font-bold text-rose-600">
                {stats.finalHype}%
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white border border-[#DCD5C9]">
              <span className="text-[10px] font-mono text-[#78736B] block">PERFECT HITS</span>
              <div className="font-mono text-xl sm:text-2xl font-bold text-emerald-600">
                {stats.perfectHits}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white border border-[#DCD5C9]">
              <span className="text-[10px] font-mono text-[#78736B] block">ROLE</span>
              <div className="font-serif text-sm font-bold text-[#1A1918] truncate">
                {stats.role.name}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white border border-[#DCD5C9]">
              <span className="text-[10px] font-mono text-[#78736B] block">VENUE</span>
              <div className="font-serif text-sm font-bold text-[#1A1918] truncate">
                {stats.venue.capacity}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => {
              sound.playClick(800)
              onRestart()
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-[#1A1918] bg-[#1A1918] text-[#FAF8F5] text-sm font-bold hover:bg-neutral-800 transition-all shadow-[3px_3px_0px_0px_#F59E0B] cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Play Another Set</span>
          </button>

          <button
            onClick={() => {
              sound.playClick(700)
              onSwitchRole()
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-[#1A1918] bg-white text-[#1A1918] text-sm font-bold hover:bg-neutral-100 transition-all shadow-[3px_3px_0px_0px_#1A1918] cursor-pointer"
          >
            <span>Change Role or Venue</span>
          </button>

          <Link
            to="/"
            onClick={() => sound.playClick(600)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#1A1918] bg-[#FAF8F5] text-[#1A1918] text-sm font-semibold hover:bg-amber-100 transition-all cursor-pointer shadow-[2px_2px_0px_0px_#1A1918]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Playground Directory</span>
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
