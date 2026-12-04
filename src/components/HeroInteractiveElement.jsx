import { useEffect, useRef } from 'react'
import sound from '../sound/audioEngine'

export default function HeroInteractiveElement() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId
    let width = (canvas.width = canvas.parentElement.clientWidth)
    let height = (canvas.height = canvas.parentElement.clientHeight || 200)

    const handleResize = () => {
      if (!canvas.parentElement) return
      width = canvas.width = canvas.parentElement.clientWidth
      height = canvas.height = canvas.parentElement.clientHeight || 200
    }
    window.addEventListener('resize', handleResize)

    // Curious floating nodes
    const nodes = []
    const symbols = ['?', '!', '✦', '♫', '⚑', '●', '☼', '▲']
    const colors = ['#F59E0B', '#EF4444', '#6366F1', '#10B981', '#EC4899', '#3B82F6']

    for (let i = 0; i < 22; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        size: Math.random() * 12 + 10,
        symbol: symbols[i % symbols.length],
        color: colors[i % colors.length],
        angle: Math.random() * Math.PI * 2,
        vAngle: (Math.random() - 0.5) * 0.02,
      })
    }

    let mouse = { x: -1000, y: -1000 }

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }

    const handleMouseLeave = () => {
      mouse.x = -1000
      mouse.y = -1000
    }

    const handleClick = (e) => {
      const rect = canvas.getBoundingClientRect()
      const clickX = e.clientX - rect.left
      const clickY = e.clientY - rect.top
      sound.playClick(920)

      // Burst ripples outward
      nodes.forEach((node) => {
        const dx = node.x - clickX
        const dy = node.y - clickY
        const dist = Math.hypot(dx, dy)
        if (dist < 180) {
          const force = (180 - dist) / 18
          node.vx += (dx / dist) * force
          node.vy += (dy / dist) * force
        }
      })
    }

    canvas.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('mouseleave', handleMouseLeave)
    canvas.addEventListener('click', handleClick)

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      // Connect near nodes with fine faint thread lines
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const dist = Math.hypot(dx, dy)
          if (dist < 100) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(26, 25, 24, ${0.12 * (1 - dist / 100)})`
            ctx.lineWidth = 1
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.stroke()
          }
        }
      }

      // Update and draw each symbol node
      nodes.forEach((node) => {
        // Mouse repelling
        const mdx = node.x - mouse.x
        const mdy = node.y - mouse.y
        const mDist = Math.hypot(mdx, mdy)
        if (mDist < 120 && mDist > 0) {
          const push = (120 - mDist) * 0.03
          node.vx += (mdx / mDist) * push
          node.vy += (mdy / mDist) * push
        }

        // Damping and natural drift
        node.vx *= 0.96
        node.vy *= 0.96
        node.x += node.vx + Math.sin(Date.now() * 0.001 + node.size) * 0.2
        node.y += node.vy + Math.cos(Date.now() * 0.001 + node.size) * 0.2
        node.angle += node.vAngle

        // Screen boundary wrap
        if (node.x < -20) node.x = width + 20
        if (node.x > width + 20) node.x = -20
        if (node.y < -20) node.y = height + 20
        if (node.y > height + 20) node.y = -20

        // Draw node
        ctx.save()
        ctx.translate(node.x, node.y)
        ctx.rotate(node.angle)

        // Shadow circle
        ctx.beginPath()
        ctx.arc(0, 0, node.size * 0.9, 0, Math.PI * 2)
        ctx.fillStyle = '#FFFFFF'
        ctx.fill()
        ctx.strokeStyle = '#1A1918'
        ctx.lineWidth = 1.5
        ctx.stroke()

        // Glyphs
        ctx.fillStyle = node.color
        ctx.font = `bold ${node.size}px Fraunces, serif`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(node.symbol, 0, 1)

        ctx.restore()
      })

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
      canvas.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('mouseleave', handleMouseLeave)
      canvas.removeEventListener('click', handleClick)
    }
  }, [])

  return (
    <div className="relative w-full h-44 sm:h-52 rounded-2xl border-2 border-[#1A1918] bg-[#FAF8F5] overflow-hidden shadow-[4px_4px_0px_0px_#1A1918] select-none">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full cursor-pointer" />
      <div className="absolute bottom-2.5 right-3 pointer-events-none flex items-center gap-1.5 font-mono text-[11px] text-[#78736B] bg-white/80 backdrop-blur-xs px-2 py-0.5 rounded-md border border-[#DCD5C9]">
        <span>Tap canvas to disturb curiosity field</span>
      </div>
    </div>
  )
}
