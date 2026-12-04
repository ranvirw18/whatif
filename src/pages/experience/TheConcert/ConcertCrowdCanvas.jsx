import { useEffect, useRef } from 'react'

export default function ConcertCrowdCanvas({ hype = 50, venueTheme = 'stadium', pyroActive = false }) {
  const canvasRef = useRef(null)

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

    // Crowd figures (thousands simulated via layered silhouettes and flashlight points)
    const flashlights = []
    const count = venueTheme === 'intimate' ? 40 : venueTheme === 'festival' ? 140 : 220
    for (let i = 0; i < count; i++) {
      flashlights.push({
        x: Math.random() * width,
        y: height * 0.45 + Math.random() * (height * 0.55),
        radius: Math.random() * 2 + 1,
        phase: Math.random() * Math.PI * 2,
        swaySpeed: 0.02 + Math.random() * 0.03,
        alpha: 0.3 + Math.random() * 0.7,
      })
    }

    // Spotlights
    const spotlights = [
      { originX: 0.15, angle: 0.2, speed: 0.012, color: 'rgba(252, 211, 77, 0.25)' },
      { originX: 0.35, angle: -0.15, speed: 0.015, color: 'rgba(192, 132, 252, 0.22)' },
      { originX: 0.65, angle: 0.18, speed: 0.014, color: 'rgba(56, 189, 248, 0.22)' },
      { originX: 0.85, angle: -0.22, speed: 0.011, color: 'rgba(244, 63, 94, 0.25)' },
    ]

    // Pyro particles
    const sparks = []

    let tick = 0

    const render = () => {
      tick++
      ctx.clearRect(0, 0, width, height)

      // Arena background gradient (dark stadium sky to warm stage horizon)
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height)
      skyGrad.addColorStop(0, '#09080F')
      skyGrad.addColorStop(0.5, '#161224')
      skyGrad.addColorStop(1, '#241432')
      ctx.fillStyle = skyGrad
      ctx.fillRect(0, 0, width, height)

      // Draw sweeping spotlights
      spotlights.forEach((spot, idx) => {
        const sweepAngle = Math.sin(tick * spot.speed + idx) * 0.35
        const startX = width * spot.originX
        const endX = startX + Math.tan(sweepAngle) * height * 1.2
        const beamWidth = 90 + (hype / 100) * 80

        const beamGrad = ctx.createLinearGradient(startX, 0, endX, height)
        beamGrad.addColorStop(0, spot.color)
        beamGrad.addColorStop(0.8, spot.color.replace('0.25', '0.08').replace('0.22', '0.05'))
        beamGrad.addColorStop(1, 'transparent')

        ctx.beginPath()
        ctx.moveTo(startX - 10, 0)
        ctx.lineTo(startX + 10, 0)
        ctx.lineTo(endX + beamWidth, height)
        ctx.lineTo(endX - beamWidth, height)
        ctx.closePath()
        ctx.fillStyle = beamGrad
        ctx.fill()
      })

      // Draw distant crowd tier silhouettes
      const layers = [
        { yOffset: 0.48, color: '#13111C', amp: 4, freq: 0.04 },
        { yOffset: 0.60, color: '#0D0C14', amp: 6, freq: 0.03 },
        { yOffset: 0.74, color: '#08070D', amp: 9, freq: 0.02 },
      ]

      layers.forEach((layer) => {
        ctx.beginPath()
        const baseY = height * layer.yOffset
        ctx.moveTo(0, height)
        ctx.lineTo(0, baseY)

        const jumpEnergy = (hype / 100) * layer.amp
        for (let x = 0; x <= width; x += 18) {
          const bounce = Math.sin(x * layer.freq + tick * 0.08) * jumpEnergy
          ctx.lineTo(x, baseY + bounce)
        }
        ctx.lineTo(width, height)
        ctx.closePath()
        ctx.fillStyle = layer.color
        ctx.fill()
      })

      // Draw waving phone flashlights
      flashlights.forEach((light) => {
        const sway = Math.sin(tick * light.swaySpeed + light.phase) * (4 + (hype / 100) * 8)
        const bounce = Math.abs(Math.sin(tick * 0.08 + light.phase)) * ((hype / 100) * 6)
        const curX = light.x + sway
        const curY = light.y - bounce

        // Glow halo
        const glow = ctx.createRadialGradient(curX, curY, 0, curX, curY, light.radius * 3.5)
        glow.addColorStop(0, `rgba(254, 240, 138, ${light.alpha})`)
        glow.addColorStop(1, 'rgba(254, 240, 138, 0)')

        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(curX, curY, light.radius * 3.5, 0, Math.PI * 2)
        ctx.fill()

        // Center bright dot
        ctx.fillStyle = '#FFFFFF'
        ctx.beginPath()
        ctx.arc(curX, curY, light.radius, 0, Math.PI * 2)
        ctx.fill()
      })

      // Pyro sparks / jet animation if pyroActive
      if (pyroActive) {
        for (let i = 0; i < 6; i++) {
          sparks.push({
            x: width * (0.2 + Math.random() * 0.6),
            y: height * 0.85,
            vx: (Math.random() - 0.5) * 6,
            vy: -Math.random() * 14 - 10,
            life: 1.0,
            decay: 0.02 + Math.random() * 0.03,
            color: Math.random() > 0.4 ? '#F59E0B' : '#EF4444',
          })
        }
      }

      // Update and draw pyro sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.x += s.vx
        s.y += s.vy
        s.vy += 0.4 // gravity
        s.life -= s.decay

        if (s.life <= 0) {
          sparks.splice(i, 1)
          continue
        }

        ctx.fillStyle = s.color
        ctx.globalAlpha = s.life
        ctx.beginPath()
        ctx.arc(s.x, s.y, 2.5, 0, Math.PI * 2)
        ctx.fill()
        ctx.globalAlpha = 1.0
      }

      // Front stage smoke layer
      const smokeGrad = ctx.createLinearGradient(0, height * 0.8, 0, height)
      smokeGrad.addColorStop(0, 'transparent')
      smokeGrad.addColorStop(1, 'rgba(30, 27, 46, 0.6)')
      ctx.fillStyle = smokeGrad
      ctx.fillRect(0, height * 0.8, width, height * 0.2)

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
    }
  }, [hype, venueTheme, pyroActive])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  )
}
