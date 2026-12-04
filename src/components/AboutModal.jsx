import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles, Compass } from 'lucide-react'
import sound from '../sound/audioEngine'

export default function AboutModal({ isOpen, onClose }) {
  if (!isOpen) return null

  const handleClose = () => {
    sound.playClick(600)
    onClose()
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-[#1A1918]/60 backdrop-blur-xs"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-xl rounded-2xl border-2 border-[#1A1918] bg-[#FAF8F5] p-6 sm:p-8 shadow-[8px_8px_0px_0px_#1A1918] z-10 overflow-hidden"
        >
          {/* Top banner tag */}
          <div className="flex items-center justify-between pb-4 border-b border-[#E5E0D5]">
            <div className="flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-wider text-[#64605B]">Field Notes & Manifesto</span>
            </div>
            <button
              onClick={handleClose}
              className="p-1.5 rounded-lg border border-[#1A1918] bg-white hover:bg-amber-100 transition-colors cursor-pointer text-[#1A1918]"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Content */}
          <div className="mt-5 space-y-4">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-[#1A1918]">
              The web used to be a playground.
            </h2>
            <p className="text-base text-[#474440] leading-relaxed">
              <strong className="text-[#1A1918] font-semibold">WHAT IF?</strong> was born on a random, rather boring evening, just a couple of days before my end-semester exams. What started as a way to escape the usual routine turned into an experiment in curiosity, creativity, and the joy of building something just because I could.
            </p>
            <p className="text-base text-[#474440] leading-relaxed">
              A little experiment in creativity, curiosity, and the joy of making things just because you can, this space contains original interactive simulations where curiosity leads the way. No progression systems, no paywalls, no dark patterns. Jump into whatever calls your name.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-3">
              <div className="p-3 rounded-xl border border-[#DCD5C9] bg-white/70">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1A1918] uppercase tracking-wide">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Tactile Joy
                </div>
                <p className="text-xs text-[#64605B] mt-1">Built with Web Audio, physics, and responsive SVG canvas.</p>
              </div>

              <div className="p-3 rounded-xl border border-[#DCD5C9] bg-white/70">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1A1918] uppercase tracking-wide">
                  <Compass className="w-3.5 h-3.5 text-indigo-500" />
                  Free Exploration
                </div>
                <p className="text-xs text-[#64605B] mt-1">Every experience is unlocked from day one. Take your pick.</p>
              </div>
            </div>
          </div>

          {/* Footer note */}
          <div className="mt-6 pt-4 border-t border-[#E5E0D5] flex items-center justify-between">
            <span className="text-xs font-mono text-[#78736B]">Version 1.0 • Built with curiosity</span>
            <button
              onClick={handleClose}
              className="px-4 py-2 rounded-xl bg-[#1A1918] text-[#FAF8F5] text-sm font-semibold hover:bg-neutral-800 transition-colors shadow-[2px_2px_0px_0px_#78736B] cursor-pointer"
            >
              Start Exploring
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
