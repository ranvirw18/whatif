import { useState } from 'react'
import { Sparkles, Dices } from 'lucide-react'
import sound from '../sound/audioEngine'

const CURIOSITIES = [
  "What if every chord played on stage altered the local weather?",
  "What if the internet had a physical beach where dropped packets washed ashore?",
  "What if gravity reversed for exactly two seconds every leap year?",
  "What if penalty kicks in the World Cup were taken in pitch darkness with a glowing ball?",
  "What if trees whispered breaking news to each other through fungal networks?",
  "What if every time you blinked, the color palette of the world shifted by 1%?",
  "What if the moon had an interactive dimmer switch in your living room?",
]

export default function Footer() {
  const [curiosityIndex, setCuriosityIndex] = useState(0)

  const handleRollCuriosity = () => {
    sound.playClick(850)
    setCuriosityIndex((prev) => (prev + 1) % CURIOSITIES.length)
  }

  return (
    <footer className="mt-20 border-t border-[#E5E0D5] bg-[#FAF8F5] pt-12 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Interactive Curiosity Box */}
        <div className="max-w-2xl mx-auto p-5 sm:p-6 rounded-2xl border-2 border-[#1A1918] bg-white shadow-[4px_4px_0px_0px_#1A1918] mb-12">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#64605B] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Curiosity Generator
            </span>
            <button
              onClick={handleRollCuriosity}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#1A1918] bg-amber-50 text-xs font-semibold text-[#1A1918] hover:bg-amber-100 cursor-pointer transition-colors"
            >
              <Dices className="w-3.5 h-3.5 text-amber-700" />
              <span>Roll another</span>
            </button>
          </div>
          <p className="font-serif text-lg sm:text-xl font-medium text-[#1A1918] italic transition-all">
            "{CURIOSITIES[curiosityIndex]}"
          </p>
        </div>

        {/* Footer Meta */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left border-t border-[#E5E0D5] pt-8">
          <div>
            <div className="flex items-baseline justify-center sm:justify-start gap-2">
              <span className="font-serif text-xl font-bold text-[#1A1918]">WHAT IF?</span>
              <span className="text-xs text-[#78736B]">A playground for the curious.</span>
            </div>
            <p className="text-xs text-[#78736B] mt-1">
              Crafted in the spirit of independent creative internet experiments.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-[#78736B]">
            <span>6 Worlds to explore</span>
            <span>•</span>
            <span>Zero trackers</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-[#1A1918]">
              Stay curious <Sparkles className="w-3 h-3 text-amber-500 inline" />
            </span>
          </div>
        </div>

      </div>
    </footer>
  )
}
