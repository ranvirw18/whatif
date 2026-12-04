import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Sparkles, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import sound from '../../../sound/audioEngine'

export default function TheFinalOverExperience() {
  const [ballsLeft, setBallsLeft] = useState(6)
  const [runsNeeded, setRunsNeeded] = useState(14)
  const [selectedShot, setSelectedShot] = useState('Helicopter Shot')
  const [log, setLog] = useState([
    'Over begins. 14 runs needed from 6 deliveries. Bowler begins long run-up.',
  ])
  const [isFinished, setIsFinished] = useState(false)
  const [outcome, setOutcome] = useState(null) // 'won' | 'lost'

  const SHOTS = [
    { name: 'Helicopter Shot', risk: 'High Risk', reward: 'Maximum (6 Runs)', icon: '🚁' },
    { name: 'Lofted Cover Drive', risk: 'Medium Risk', reward: 'Boundary (4 Runs)', icon: '🏏' },
    { name: 'Ramp / Dilscoop', risk: 'High Risk', reward: 'Behind Keeper (4-6 Runs)', icon: '🎯' },
    { name: 'Straight Smash', risk: 'Balanced', reward: 'Ground Drive (2-4 Runs)', icon: '⚡' },
  ]

  const handleBowlDelivery = () => {
    if (ballsLeft <= 0 || runsNeeded <= 0) return

    sound.playClick(900)
    const newBallsLeft = ballsLeft - 1
    setBallsLeft(newBallsLeft)

    // Calculate delivery outcome
    const roll = Math.random()
    let runsScored = 0
    let commentary = ''

    if (selectedShot === 'Helicopter Shot') {
      if (roll > 0.45) {
        runsScored = 6
        commentary = 'BOOM! Unbelievable bottom-hand whip! That sails 98 meters into the top tier! SIX RUNS!'
        sound.playCrowdCheer(1.3)
      } else if (roll > 0.25) {
        runsScored = 2
        commentary = 'Mistimed slightly to deep mid-wicket, running hard for two!'
        sound.playCrowdCheer(0.6)
      } else {
        runsScored = 0
        commentary = 'Swing and a miss! Beaten by the 148 km/h searing yorker!'
        sound.playDrum('snare')
      }
    } else if (selectedShot === 'Lofted Cover Drive') {
      if (roll > 0.35) {
        runsScored = 4
        commentary = 'PIERCES THE INFIELD! Sublime timing through extra cover for FOUR!'
        sound.playCrowdCheer(1.0)
      } else {
        runsScored = 1
        commentary = 'Swept to deep sweeper, settles for a single.'
      }
    } else if (selectedShot === 'Ramp / Dilscoop') {
      if (roll > 0.5) {
        runsScored = 4
        commentary = 'Audacious! Laps it fine over the keeper\'s head for FOUR!'
        sound.playCrowdCheer(1.1)
      } else {
        runsScored = 0
        commentary = 'Hit on the pads, huge appeal, turned down by umpire!'
      }
    } else {
      runsScored = roll > 0.4 ? 4 : 2
      commentary = `Pounded straight back past the bowler for ${runsScored} runs!`
      sound.playCrowdCheer(0.8)
    }

    const newRunsNeeded = Math.max(0, runsNeeded - runsScored)
    setRunsNeeded(newRunsNeeded)

    setLog((prev) => [
      `Ball ${6 - newBallsLeft}: ${commentary} (${runsScored} runs)`,
      ...prev,
    ])

    // Check match conclusion
    if (newRunsNeeded === 0) {
      setIsFinished(true)
      setOutcome('won')
      sound.playChime([523.25, 659.25, 783.99, 1046.5])
      sound.playCrowdCheer(1.5)
    } else if (newBallsLeft === 0 && newRunsNeeded > 0) {
      setIsFinished(true)
      setOutcome('lost')
    }
  }

  const handleReset = () => {
    setBallsLeft(6)
    setRunsNeeded(14)
    setIsFinished(false)
    setOutcome(null)
    setLog(['Over begins. 14 runs needed from 6 deliveries. Bowler begins long run-up.'])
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

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-900 bg-amber-50 text-xs font-bold text-amber-900">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>Experience 03 • World Cup Final Batting</span>
        </div>
      </div>

      {/* Main Stadium Scoreboard Frame */}
      <div className="rounded-3xl border-2 border-[#1A1918] bg-[#0E1F16] text-[#FAF8F5] p-6 sm:p-8 shadow-[8px_8px_0px_0px_#1A1918]">
        
        {/* Scorecard Display */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="p-4 rounded-2xl bg-black/40 border border-emerald-900/60">
            <span className="text-[10px] font-mono text-emerald-400 uppercase block">TARGET REMAINING</span>
            <div className="font-mono text-3xl sm:text-4xl font-extrabold text-amber-300">
              {runsNeeded} <span className="text-xs text-neutral-400">RUNS</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-black/40 border border-emerald-900/60">
            <span className="text-[10px] font-mono text-emerald-400 uppercase block">BALLS IN INNINGS</span>
            <div className="font-mono text-3xl sm:text-4xl font-extrabold text-emerald-300">
              {ballsLeft} <span className="text-xs text-neutral-400">LEFT</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-black/40 border border-emerald-900/60">
            <span className="text-[10px] font-mono text-emerald-400 uppercase block">STADIUM TENSION</span>
            <div className="font-mono text-2xl font-bold text-rose-400">
              {runsNeeded > 0 && ballsLeft > 0 ? '99% HEART-RATE' : isFinished ? 'DECIDED' : 'HIGH'}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-black/40 border border-emerald-900/60 flex items-center justify-center">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-xs font-mono font-bold text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Over</span>
            </button>
          </div>
        </div>

        {/* Outcome Banner */}
        {isFinished && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`p-6 rounded-2xl text-center mb-6 border-2 ${
              outcome === 'won'
                ? 'bg-amber-400 text-neutral-950 border-amber-300'
                : 'bg-rose-950 text-rose-200 border-rose-800'
            }`}
          >
            <h3 className="font-serif text-3xl font-extrabold">
              {outcome === 'won' ? 'CHAMPIONS OF THE WORLD!' : 'HEARTBREAK AT THE DEATH!'}
            </h3>
            <p className="font-mono text-sm mt-1">
              {outcome === 'won'
                ? 'You chased down 14 in the final over of the World Cup Final!'
                : 'Fell agonizingly short by just a few runs.'}
            </p>
          </motion.div>
        )}

        {/* Shot Selection Options */}
        <div className="mb-6">
          <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2">
            Select Your Shot Type Before Facing Next Delivery:
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {SHOTS.map((shot) => (
              <button
                key={shot.name}
                onClick={() => {
                  setSelectedShot(shot.name)
                  sound.playClick(750)
                }}
                disabled={isFinished}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedShot === shot.name
                    ? 'bg-amber-400 text-neutral-950 border-amber-300 ring-2 ring-amber-400/50'
                    : 'bg-neutral-900/80 border-neutral-700 text-neutral-200 hover:bg-neutral-800'
                }`}
              >
                <div className="text-lg mb-1">{shot.icon}</div>
                <div className="font-bold text-xs font-mono">{shot.name}</div>
                <div className="text-[10px] opacity-80 mt-0.5">{shot.reward}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Face Delivery Action Button */}
        <div className="mb-6">
          <button
            onClick={handleBowlDelivery}
            disabled={isFinished}
            className={`w-full py-4 rounded-2xl font-serif text-lg font-bold transition-all shadow-[4px_4px_0px_0px_#F59E0B] cursor-pointer ${
              !isFinished
                ? 'bg-amber-400 hover:bg-amber-300 text-neutral-950'
                : 'bg-neutral-800 text-neutral-500 cursor-not-allowed shadow-none'
            }`}
          >
            🏏 Face Delivery (Ball {6 - ballsLeft + 1} of 6)
          </button>
        </div>

        {/* Live Commentary Feed */}
        <div className="p-4 rounded-2xl bg-black/50 border border-emerald-955 font-mono text-xs">
          <span className="text-emerald-400 font-bold block mb-2">LIVE COMMENTARY LOG:</span>
          <div className="space-y-1.5 max-h-36 overflow-y-auto">
            {log.map((item, idx) => (
              <p key={idx} className={idx === 0 ? 'text-amber-300 font-bold' : 'text-neutral-400'}>
                {item}
              </p>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
