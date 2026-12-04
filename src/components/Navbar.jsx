import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Volume2, VolumeX, ArrowLeft, Info } from 'lucide-react'
import sound from '../sound/audioEngine'
import AboutModal from './AboutModal'

export default function Navbar() {
  const location = useLocation()
  const isExperiencePage = location.pathname.startsWith('/experience/')
  const [isMuted, setIsMuted] = useState(sound.isMuted)
  const [isAboutOpen, setIsAboutOpen] = useState(false)

  const handleToggleSound = () => {
    sound.init()
    const muted = sound.toggleMute()
    setIsMuted(muted)
    if (!muted) {
      sound.playClick(900)
    }
  }

  const handleOpenAbout = () => {
    sound.playClick(750)
    setIsAboutOpen(true)
  }

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#E5E0D5] bg-[#FAF8F5]/90 backdrop-blur-md transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Left: Brand Identity / Back Link */}
          <div className="flex items-center gap-4 sm:gap-6">
            {isExperiencePage && (
              <Link
                to="/"
                onClick={() => sound.playClick(650)}
                className="group flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#1A1918] bg-white text-xs font-semibold text-[#1A1918] hover:bg-amber-100 transition-all shadow-[2px_2px_0px_0px_#1A1918] active:translate-x-0.5 active:translate-y-0.5"
              >
                <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                <span className="hidden sm:inline">Playground Directory</span>
                <span className="sm:hidden">Back</span>
              </Link>
            )}

            <Link
              to="/"
              onClick={() => sound.playClick(800)}
              className="flex items-baseline gap-2.5 group"
            >
              <span className="font-serif text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1A1918] group-hover:text-amber-600 transition-colors">
                WHAT IF?
              </span>
              <span className="hidden md:inline-block text-xs font-medium text-[#78736B] tracking-wide border-l border-[#D4CEBF] pl-3 py-0.5">
                A playground for the curious.
              </span>
            </Link>
          </div>

          {/* Right: Controls & About */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Audio Toggle */}
            <button
              onClick={handleToggleSound}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#1A1918] text-xs font-semibold transition-all cursor-pointer shadow-[2px_2px_0px_0px_#1A1918] active:translate-x-0.5 active:translate-y-0.5 ${
                isMuted
                  ? 'bg-neutral-100 text-[#78736B] line-through'
                  : 'bg-emerald-50 text-emerald-900 border-emerald-900'
              }`}
              title={isMuted ? 'Turn Sound On' : 'Mute Sound'}
              aria-label="Toggle Sound"
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-neutral-500" />
                  <span className="hidden sm:inline">Sound Off</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
                  <span className="hidden sm:inline">Audio On</span>
                </>
              )}
            </button>

            {/* About Modal Button */}
            <button
              onClick={handleOpenAbout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#1A1918] bg-white text-xs font-semibold text-[#1A1918] hover:bg-amber-100 transition-all cursor-pointer shadow-[2px_2px_0px_0px_#1A1918] active:translate-x-0.5 active:translate-y-0.5"
            >
              <Info className="w-3.5 h-3.5" />
              <span>About</span>
            </button>
          </div>

        </div>
      </header>

      {/* About Modal */}
      <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
    </>
  )
}
