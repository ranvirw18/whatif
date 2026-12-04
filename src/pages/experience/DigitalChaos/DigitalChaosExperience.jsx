import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Sparkles, Wand2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import sound from '../../../sound/audioEngine'

const PALETTES = {
  neon: ['#F43F5E', '#8B5CF6', '#06B6D4', '#FBBF24'],
  solar: ['#F59E0B', '#EF4444', '#FDE047', '#EA580C'],
  emerald: ['#10B981', '#34D399', '#059669', '#6EE7B7'],
  cyber: ['#EC4899', '#A855F7', '#6366F1', '#38BDF8'],
}

export default function DigitalChaosExperience() {
  const canvasRef = useRef(null)
  const [paletteName, setPaletteName] = useState('neon')
  const [speedMultiplier, setSpeedMultiplier] = useState(1.2)
  const [gravityPull, setGravityPull] = useState(1.5)
  const particlesRef = useRef([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId

    let width = (canvas.width = canvas.parentElement.clientWidth)
    let height = (canvas.height = canvas.parentElement.clientHeight || 500)

    const handleResize = () => {
      if (!canvas.parentElement) return
      width = canvas.width = canvas.parentElement.clientWidth
      height = canvas.height = canvas.parentElement.clientHeight || 500
    }
    window.addEventListener('resize', handleResize)

    // Initialize 350 particles
    const colors = PALETTES[paletteName]
    const pList = []
    for (let i = 0; i < 350; i++) {
      pList.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        radius: Math.random() * 2.5 + 1.2,
        color: colors[i % colors.length],
      })
    }
    particlesRef.current = pList

    let mouse = { x: width / 2, y: height / 2 }

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }

    const handleClick = (e) => {
      const rect = canvas.getBoundingClientRect()
      const clickX = e.clientX - rect.left
      const clickY = e.clientY - rect.top
      sound.playClick(950)

      // Repulsion explosion
      particlesRef.current.forEach((p) => {
        const dx = p.x - clickX
        const dy = p.y - clickY
        const dist = Math.hypot(dx, dy)
        if (dist < 220) {
          const force = (220 - dist) / 12
          p.vx += (dx / dist) * force
          p.vy += (dy / dist) * force
        }
      })
    }

    canvas.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('click', handleClick)

    const render = () => {
      // Semi-transparent overlay for generative motion blur trails
      ctx.fillStyle = 'rgba(10, 10, 15, 0.18)'
      ctx.fillRect(0, 0, width, height)

      particlesRef.current.forEach((p) => {
        // Gravitational attraction toward cursor
        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const dist = Math.hypot(dx, dy)

        if (dist > 10 && dist < 350) {
          const force = (gravityPull / dist) * 0.4
          p.vx += (dx / dist) * force
          p.vy += (dy / dist) * force
        }

        // Apply speed & friction
        p.vx *= 0.985
        p.vy *= 0.985
        p.x += p.vx * speedMultiplier
        p.y += p.vy * speedMultiplier

        // Boundaries bounce
        if (p.x < 0) { p.x = 0; p.vx *= -1 }
        if (p.x > width) { p.x = width; p.vx *= -1 }
        if (p.y < 0) { p.y = 0; p.vy *= -1 }
        if (p.y > height) { p.y = height; p.vy *= -1 }

        // Draw particle with glow
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()
      })

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
      canvas.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('click', handleClick)
    }
  }, [paletteName, speedMultiplier, gravityPull])

  const handleBurst = () => {
    sound.playCrowdCheer(0.7)
    particlesRef.current.forEach((p) => {
      p.vx = (Math.random() - 0.5) * 20
      p.vy = (Math.random() - 0.5) * 20
    })
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12">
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

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-fuchsia-900 bg-fuchsia-50 text-xs font-bold text-fuchsia-900">
          <Sparkles className="w-3.5 h-3.5 text-fuchsia-600" />
          <span>Experience 05 • Generative Particle Physics</span>
        </div>
      </div>

      {/* Main Canvas Container */}
      <div className="rounded-3xl border-2 border-[#1A1918] bg-[#0A0A0F] text-[#FAF8F5] p-6 shadow-[8px_8px_0px_0px_#1A1918]">
        
        {/* Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-neutral-800 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-neutral-400">PALETTE:</span>
            {['neon', 'solar', 'emerald', 'cyber'].map((p) => (
              <button
                key={p}
                onClick={() => {
                  setPaletteName(p)
                  sound.playClick(750)
                }}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                  paletteName === p ? 'bg-fuchsia-600 text-white' : 'bg-neutral-800 text-neutral-400 hover:text-white'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <button
            onClick={handleBurst}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-fuchsia-600 to-pink-600 hover:from-fuchsia-500 hover:to-pink-500 text-xs font-mono font-bold text-white transition-all shadow-md cursor-pointer"
          >
            <Wand2 className="w-3.5 h-3.5" />
            <span>Chaos Explosion</span>
          </button>
        </div>

        {/* Generative Interactive Canvas */}
        <div className="relative aspect-[16/9] w-full min-h-[420px] rounded-2xl overflow-hidden border border-neutral-800 mb-4 bg-[#0A0A0F]">
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full cursor-crosshair" />
          
          <div className="absolute bottom-3 left-3 pointer-events-none text-[11px] font-mono text-neutral-400 bg-black/60 px-3 py-1 rounded-lg backdrop-blur-xs border border-neutral-800">
            Hover mouse to pull gravitons • Click canvas to detonate shockwave
          </div>
        </div>

        {/* Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono text-neutral-400">
          <div>
            <div className="flex justify-between mb-1">
              <span>GRAVITATIONAL FORCE</span>
              <span className="text-fuchsia-400">{gravityPull.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="4.0"
              step="0.1"
              value={gravityPull}
              onChange={(e) => setGravityPull(parseFloat(e.target.value))}
              className="w-full accent-fuchsia-500 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>PARTICLE DRIFT VELOCITY</span>
              <span className="text-cyan-400">{speedMultiplier.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="3.0"
              step="0.1"
              value={speedMultiplier}
              onChange={(e) => setSpeedMultiplier(parseFloat(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>
        </div>

      </div>
    </div>
  )
}
