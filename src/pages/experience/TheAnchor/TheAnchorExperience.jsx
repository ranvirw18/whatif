import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, ArrowLeft, Tv } from 'lucide-react'
import { Link } from 'react-router-dom'
import sound from '../../../sound/audioEngine'

const PROMPTER_SCRIPT = [
  "GOOD EVENING, I'M REPORTING LIVE FROM STUDIO 4B.",
  "OUR TOP STORY TONIGHT: SCIENTISTS WORLDWIDE CONFIRM GRAVITY BRIEFLY PULSED AT 19:04 GMT.",
  "CITIZENS IN ELEVEN COUNTRIES REPORT COFFEE FLOATING TWO INCHES ABOVE MUGS BEFORE SETTLING.",
  "PRESIDENTIAL ADVISORS URGE THE PUBLIC: 'DO NOT JUMP TOO HIGH UNTIL OUR SENSORS RE-CALIBRATE.'",
  "WE TURN NOW TO OUR EYE-WITNESS CORRESPONDENT STANDING BY IN THE FIELD...",
]

export default function TheAnchorExperience() {
  const [onAir, setOnAir] = useState(true)
  const [activeCam, setActiveCam] = useState('CAM 1')
  const [speed, setSpeed] = useState(1)
  const [isScrolling, setIsScrolling] = useState(true)
  const [headline, setHeadline] = useState('UNIDENTIFIED FLOATING WHALE SPOTTED IN CLOUDS OVER TOKYO')
  const [scrollPos, setScrollPos] = useState(0)

  useEffect(() => {
    if (!isScrolling) return
    const interval = setInterval(() => {
      setScrollPos((prev) => (prev + 1) % (PROMPTER_SCRIPT.length * 40))
    }, 60 / speed)
    return () => clearInterval(interval)
  }, [isScrolling, speed])

  const handleCameraSwitch = (cam) => {
    setActiveCam(cam)
    sound.playClick(900)
  }

  const handleSoundEffect = (type) => {
    if (type === 'stinger') {
      sound.playChime([440, 554.37, 659.25, 880])
    } else if (type === 'applause') {
      sound.playCrowdCheer(0.8)
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12">
      {/* Top Header & Back Link */}
      <div className="flex items-center justify-between gap-4 mb-8">
        <Link
          to="/"
          onClick={() => sound.playClick(600)}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-[#1A1918] bg-white text-xs font-semibold text-[#1A1918] hover:bg-amber-100 transition-all shadow-[2px_2px_0px_0px_#1A1918]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Playground Directory</span>
        </Link>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-rose-900 bg-rose-50 text-xs font-bold text-rose-900">
          <Tv className="w-3.5 h-3.5 text-rose-600" />
          <span>Experience 02 • Live Simulation Preview</span>
        </div>
      </div>

      {/* Main Broadcast Studio Frame */}
      <div className="rounded-3xl border-2 border-[#1A1918] bg-[#0F1117] text-white p-6 sm:p-8 shadow-[8px_8px_0px_0px_#1A1918] relative overflow-hidden">
        
        {/* Top Control Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setOnAir(!onAir)
                sound.playClick(onAir ? 500 : 900)
              }}
              className={`flex items-center gap-2 px-3 py-1 rounded-full font-mono text-xs font-bold transition-all cursor-pointer ${
                onAir
                  ? 'bg-red-600 text-white shadow-[0_0_12px_#EF4444]'
                  : 'bg-neutral-800 text-neutral-400'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${onAir ? 'bg-white animate-ping' : 'bg-neutral-500'}`} />
              <span>{onAir ? 'LIVE ON AIR' : 'STUDIO STANDBY'}</span>
            </button>

            <span className="text-xs font-mono text-neutral-400">
              BROADCAST FEED: {activeCam}
            </span>
          </div>

          {/* Camera switcher buttons */}
          <div className="flex items-center gap-1.5 bg-neutral-900 p-1 rounded-xl border border-neutral-800">
            {['CAM 1', 'CAM 2 (WIDE)', 'CAM 3 (DESK)'].map((cam) => (
              <button
                key={cam}
                onClick={() => handleCameraSwitch(cam)}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  activeCam === cam
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {cam}
              </button>
            ))}
          </div>
        </div>

        {/* Studio Viewport & Teleprompter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-6">
          
          {/* Main Camera View */}
          <div className="lg:col-span-7 aspect-video rounded-2xl bg-gradient-to-b from-neutral-900 to-black border border-neutral-800 relative flex flex-col justify-between p-4 overflow-hidden">
            {/* Viewfinder overlay */}
            <div className="absolute top-3 left-3 text-[10px] font-mono text-red-500 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              <span>REC [HD 60FPS] • {activeCam}</span>
            </div>

            {/* Studio Center Silhouette Anchor */}
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-neutral-800 border-2 border-neutral-700 mx-auto mb-2 flex items-center justify-center">
                  <span className="font-serif text-3xl font-bold text-neutral-400">?</span>
                </div>
                <span className="text-xs font-mono text-neutral-500 uppercase">
                  Anchor Seat (You)
                </span>
              </div>
            </div>

            {/* Live Breaking News Lower Third */}
            <div className="relative z-10 p-3 rounded-xl bg-red-600 text-white font-mono text-xs shadow-lg">
              <div className="flex items-center gap-2 font-bold mb-0.5">
                <span className="px-1.5 py-0.5 bg-black text-white text-[10px] rounded-sm">BREAKING</span>
                <span className="text-[10px] text-red-200">WHAT IF? GLOBAL NEWS</span>
              </div>
              <p className="font-bold text-sm truncate">{headline}</p>
            </div>
          </div>

          {/* Interactive Teleprompter Control */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-neutral-900/90 rounded-2xl border border-neutral-800 p-5">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-3 pb-2 border-b border-neutral-800">
                <span>TELEPROMPTER FEED</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsScrolling(!isScrolling)}
                    className="p-1 rounded bg-neutral-800 hover:bg-neutral-700 text-white cursor-pointer"
                    title={isScrolling ? 'Pause' : 'Play'}
                  >
                    {isScrolling ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={() => {
                      setSpeed((s) => (s >= 3 ? 1 : s + 1))
                      sound.playClick(800)
                    }}
                    className="px-1.5 py-0.5 rounded bg-neutral-800 hover:bg-neutral-700 text-xs text-amber-300 font-mono cursor-pointer"
                    title="Change Prompter Speed"
                  >
                    {speed}x
                  </button>
                </div>
              </div>

              {/* Scrolling Teleprompter Window */}
              <div className="h-44 overflow-hidden relative bg-black/60 rounded-xl p-3 border border-neutral-800 font-mono text-sm text-cyan-300 leading-relaxed select-none">
                <motion.div
                  animate={{ y: -scrollPos }}
                  transition={{ ease: 'linear', duration: 0.1 }}
                  className="space-y-4"
                >
                  {PROMPTER_SCRIPT.map((line, idx) => (
                    <p key={idx} className="font-bold tracking-wide">
                      {line}
                    </p>
                  ))}
                </motion.div>
              </div>
            </div>

            {/* Soundboard Triggers */}
            <div className="mt-4 pt-3 border-t border-neutral-800">
              <span className="text-[11px] font-mono text-neutral-400 block mb-2">
                BROADCAST SOUNDBOARD
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleSoundEffect('stinger')}
                  className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-xs font-mono font-bold text-amber-300 transition-colors cursor-pointer"
                >
                  News Stinger 🔔
                </button>
                <button
                  onClick={() => handleSoundEffect('applause')}
                  className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-xs font-mono font-bold text-rose-300 transition-colors cursor-pointer"
                >
                  Studio Applause 👏
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Headline Customizer */}
        <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="w-full sm:w-auto">
            <span className="text-xs font-mono text-neutral-400 block mb-1">
              Edit Live Lower-Third Headline:
            </span>
            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="w-full sm:w-96 px-3 py-1.5 rounded-lg bg-black border border-neutral-700 text-white font-mono text-xs focus:outline-none focus:border-red-500"
            />
          </div>

          <div className="text-xs font-mono text-neutral-400">
            Full event hosting simulator coming in next expansion.
          </div>
        </div>

      </div>
    </div>
  )
}
