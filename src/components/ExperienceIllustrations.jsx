// Original SVG illustrations with subtle animations for the 6 experience cards

export function ConcertIllustration() {
  return (
    <div className="relative w-full h-44 bg-gradient-to-br from-indigo-950 via-purple-900 to-slate-900 flex items-center justify-center overflow-hidden rounded-xl border border-purple-800/40">
      {/* Stage Spotlights */}
      <div className="absolute top-0 left-1/4 w-32 h-44 bg-gradient-to-b from-amber-300/30 to-transparent transform -rotate-12 blur-xs pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-32 h-44 bg-gradient-to-b from-purple-400/30 to-transparent transform rotate-12 blur-xs pointer-events-none" />
      
      {/* Animated Light Pulses */}
      <div className="absolute -top-10 w-24 h-24 rounded-full bg-amber-400/20 blur-xl animate-pulse" />

      {/* SVG Instrument & Crowd */}
      <svg viewBox="0 0 300 160" className="w-full h-full relative z-10">
        <defs>
          <linearGradient id="micGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
          <linearGradient id="goldBeam" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FCD34D" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Dynamic soundwaves */}
        <circle cx="150" cy="80" r="30" fill="none" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6">
          <animate attributeName="r" values="25;45;25" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <circle cx="150" cy="80" r="50" fill="none" stroke="#C084FC" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.4">
          <animate attributeName="r" values="45;65;45" dur="3s" repeatCount="indefinite" />
        </circle>

        {/* Vintage Microphone */}
        <g transform="translate(150, 75)">
          {/* Chrome mesh capsule */}
          <rect x="-14" y="-30" width="28" height="38" rx="14" fill="url(#micGrad)" stroke="#1E293B" strokeWidth="2" />
          {/* Grill ribs */}
          <line x1="-12" y1="-22" x2="12" y2="-22" stroke="#475569" strokeWidth="1.5" />
          <line x1="-14" y1="-15" x2="14" y2="-15" stroke="#475569" strokeWidth="1.5" />
          <line x1="-12" y1="-8" x2="12" y2="-8" stroke="#475569" strokeWidth="1.5" />
          {/* Neck and Mount */}
          <rect x="-6" y="8" width="12" height="18" fill="#64748B" rx="2" />
          <path d="M-18,6 Q-18,22 0,22 Q18,22 18,6" fill="none" stroke="#CBD5E1" strokeWidth="3" />
          {/* Stand */}
          <line x1="0" y1="22" x2="0" y2="60" stroke="#94A3B8" strokeWidth="3.5" />
        </g>

        {/* Crowd silhouettes with raised hands at bottom */}
        <path
          d="M0,160 Q15,135 30,160 Q45,130 55,160 Q70,125 80,135 Q90,145 105,160 Q120,128 135,160 Q150,135 165,160 Q180,120 190,130 Q200,145 215,160 Q230,125 245,160 Q260,135 275,160 Q290,130 300,160 Z"
          fill="#0F172A"
        />
        {/* Flashlights in the crowd */}
        <circle cx="75" cy="140" r="2.5" fill="#FEF08A" className="animate-ping" />
        <circle cx="185" cy="132" r="2.5" fill="#FEF08A" className="animate-ping" style={{ animationDelay: '0.7s' }} />
        <circle cx="230" cy="142" r="2.5" fill="#FEF08A" className="animate-ping" style={{ animationDelay: '1.2s' }} />
      </svg>
    </div>
  )
}

export function AnchorIllustration() {
  return (
    <div className="relative w-full h-44 bg-gradient-to-br from-rose-950 via-slate-900 to-amber-950 flex items-center justify-center overflow-hidden rounded-xl border border-rose-800/40">
      <svg viewBox="0 0 300 160" className="w-full h-full relative z-10">
        {/* Broadcast Monitor Frame */}
        <rect x="50" y="22" width="200" height="116" rx="10" fill="#090D16" stroke="#E2E8F0" strokeWidth="3" />
        {/* Screen Bezel */}
        <rect x="58" y="30" width="184" height="100" rx="6" fill="#181F2E" />

        {/* ON AIR Badge */}
        <g transform="translate(195, 36)">
          <rect x="0" y="0" width="42" height="16" rx="4" fill="#DC2626" />
          <text x="21" y="11" fill="#FFFFFF" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            ON AIR
          </text>
          <circle cx="7" cy="8" r="2" fill="#FEF2F2">
            <animate attributeName="opacity" values="1;0.2;1" dur="1s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* Sound Bar visualizer */}
        <g transform="translate(68, 110)">
          <rect x="0" y="-12" width="4" height="12" fill="#22C55E" rx="1" />
          <rect x="7" y="-18" width="4" height="18" fill="#22C55E" rx="1" />
          <rect x="14" y="-24" width="4" height="24" fill="#EAB308" rx="1" />
          <rect x="21" y="-15" width="4" height="15" fill="#22C55E" rx="1" />
          <rect x="28" y="-28" width="4" height="28" fill="#EF4444" rx="1" />
          <rect x="35" y="-10" width="4" height="10" fill="#22C55E" rx="1" />
        </g>

        {/* Teleprompter text lines */}
        <line x1="70" y1="50" x2="165" y2="50" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
        <line x1="70" y1="62" x2="150" y2="62" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="70" y1="72" x2="175" y2="72" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />

        {/* Studio Spotlight Cone */}
        <polygon points="150,2 110,65 190,65" fill="#F87171" opacity="0.15" />

        {/* Camera silhouette icon */}
        <g transform="translate(160, 78)">
          <rect x="0" y="0" width="28" height="18" rx="3" fill="#E2E8F0" />
          <polygon points="28,4 38,0 38,18 28,14" fill="#CBD5E1" />
          <circle cx="14" cy="9" r="4" fill="#0F172A" />
        </g>
      </svg>
    </div>
  )
}

export function FinalOverIllustration() {
  return (
    <div className="relative w-full h-44 bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900 flex items-center justify-center overflow-hidden rounded-xl border border-emerald-800/40">
      <svg viewBox="0 0 300 160" className="w-full h-full relative z-10">
        {/* Stadium turf strip */}
        <polygon points="0,160 300,160 270,95 30,95" fill="#064E3B" opacity="0.9" />
        {/* Pitch track */}
        <polygon points="105,160 195,160 180,95 120,95" fill="#D97706" opacity="0.35" />
        {/* Crease line */}
        <line x1="95" y1="135" x2="205" y2="135" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="3 3" />

        {/* Wicket stumps with bail flying off! */}
        <g transform="translate(150, 105)">
          <rect x="-10" y="-30" width="4" height="30" fill="#FDE68A" rx="1" />
          <rect x="-2" y="-30" width="4" height="30" fill="#FDE68A" rx="1" />
          <rect x="6" y="-30" width="4" height="30" fill="#FDE68A" rx="1" />
          {/* Flying bails */}
          <line x1="-12" y1="-32" x2="-2" y2="-32" stroke="#F59E0B" strokeWidth="2.5" />
          <g transform="translate(6, -38) rotate(35)">
            <rect x="0" y="0" width="10" height="2.5" fill="#F59E0B" />
          </g>
        </g>

        {/* Speed trajectory arc */}
        <path d="M40,60 Q120,30 200,90" fill="none" stroke="#FDE047" strokeWidth="2" strokeDasharray="5 4" opacity="0.8" />

        {/* Cricket leather ball */}
        <g transform="translate(200, 90)">
          <circle cx="0" cy="0" r="11" fill="#DC2626" stroke="#991B1B" strokeWidth="1.5" />
          <path d="M-8,-5 Q0,0 8,-5" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="2 1" />
          <path d="M-8,5 Q0,0 8,5" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="2 1" />
        </g>

        {/* Tension pulse circle */}
        <circle cx="200" cy="90" r="22" fill="none" stroke="#EF4444" strokeWidth="1" opacity="0.6">
          <animate attributeName="r" values="14;28;14" dur="1.8s" repeatCount="indefinite" />
        </circle>

        {/* Floodlight towers */}
        <polygon points="20,10 32,10 26,45" fill="#E2E8F0" opacity="0.6" />
        <circle cx="26" cy="12" r="6" fill="#FEF08A" className="animate-pulse" />
        <polygon points="280,10 268,10 274,45" fill="#E2E8F0" opacity="0.6" />
        <circle cx="274" cy="12" r="6" fill="#FEF08A" className="animate-pulse" />
      </svg>
    </div>
  )
}

export function FinalKickIllustration() {
  return (
    <div className="relative w-full h-44 bg-gradient-to-br from-cyan-950 via-blue-900 to-slate-900 flex items-center justify-center overflow-hidden rounded-xl border border-cyan-800/40">
      <svg viewBox="0 0 300 160" className="w-full h-full relative z-10">
        {/* Goal frame */}
        <g stroke="#F8FAFC" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M45,150 L45,40 L255,40 L255,150" />
        </g>
        
        {/* Goal Netting Grid */}
        <path
          d="M45,40 L70,25 L230,25 L255,40 M70,25 L70,140 M110,25 L110,140 M150,25 L150,140 M190,25 L190,140 M230,25 L230,140"
          stroke="#94A3B8"
          strokeWidth="1"
          opacity="0.3"
        />
        {/* Net ripple mesh */}
        <line x1="45" y1="65" x2="255" y2="65" stroke="#94A3B8" strokeWidth="1" opacity="0.3" />
        <line x1="45" y1="90" x2="255" y2="90" stroke="#94A3B8" strokeWidth="1" opacity="0.3" />
        <line x1="45" y1="115" x2="255" y2="115" stroke="#94A3B8" strokeWidth="1" opacity="0.3" />

        {/* Goalkeeper diving across mid-goal */}
        <g transform="translate(130, 95) rotate(-22)">
          {/* Head */}
          <circle cx="-18" cy="-8" r="7" fill="#F87171" />
          {/* Torso */}
          <rect x="-12" y="-5" width="28" height="12" rx="4" fill="#EF4444" />
          {/* Outstretched arms with gloves */}
          <line x1="16" y1="0" x2="38" y2="-6" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
          <circle cx="40" cy="-6" r="5" fill="#FBBF24" />
        </g>

        {/* Ball rocketing towards top-right postage stamp corner */}
        <g transform="translate(236, 52)">
          {/* Motion streaks */}
          <line x1="-30" y1="18" x2="-8" y2="5" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx="0" cy="0" r="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          {/* Hexagon pattern on ball */}
          <polygon points="0,-3 3, -1 3,2 0,4 -3,2 -3,-1" fill="#0F172A" />
        </g>

        {/* Impact net shockwave */}
        <circle cx="236" cy="52" r="18" fill="none" stroke="#38BDF8" strokeWidth="1.5" opacity="0.7">
          <animate attributeName="r" values="10;24;10" dur="1.5s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  )
}

export function DigitalChaosIllustration() {
  return (
    <div className="relative w-full h-44 bg-gradient-to-br from-slate-950 via-neutral-900 to-zinc-950 flex items-center justify-center overflow-hidden rounded-xl border border-pink-900/30">
      <svg viewBox="0 0 300 160" className="w-full h-full relative z-10">
        <defs>
          <radialGradient id="chaosGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#EC4899" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="150" cy="80" r="60" fill="url(#chaosGlow)" />

        {/* Mathematical parametric particle loops */}
        <ellipse cx="150" cy="80" rx="80" ry="32" fill="none" stroke="#F43F5E" strokeWidth="1.5" strokeDasharray="6 8" transform="rotate(25 150 80)">
          <animateTransform attributeName="transform" type="rotate" from="0 150 80" to="360 150 80" dur="18s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="150" cy="80" rx="70" ry="24" fill="none" stroke="#8B5CF6" strokeWidth="1.5" strokeDasharray="4 6" transform="rotate(-35 150 80)">
          <animateTransform attributeName="transform" type="rotate" from="360 150 80" to="0 150 80" dur="14s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="150" cy="80" rx="55" ry="40" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeDasharray="8 6" transform="rotate(70 150 80)">
          <animateTransform attributeName="transform" type="rotate" from="0 150 80" to="360 150 80" dur="22s" repeatCount="indefinite" />
        </ellipse>

        {/* Orbiting particles */}
        <circle cx="150" cy="80" r="4" fill="#F43F5E" className="animate-ping" />
        <circle cx="110" cy="65" r="3" fill="#67E8F9" />
        <circle cx="195" cy="95" r="3.5" fill="#FDE047" />
        <circle cx="170" cy="45" r="2.5" fill="#A855F7" />
        <circle cx="130" cy="115" r="3" fill="#34D399" />
        
        {/* Gravitational attractor core */}
        <circle cx="150" cy="80" r="7" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
      </svg>
    </div>
  )
}

export function WhatIfEarthIllustration() {
  return (
    <div className="relative w-full h-44 bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 flex items-center justify-center overflow-hidden rounded-xl border border-blue-800/40">
      <svg viewBox="0 0 300 160" className="w-full h-full relative z-10">
        <defs>
          <radialGradient id="earthAtmosphere" cx="50%" cy="50%" r="50%">
            <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="planetOcean" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>

        {/* Distant stars */}
        <circle cx="40" cy="30" r="1.5" fill="#F8FAFC" opacity="0.6" />
        <circle cx="85" cy="135" r="1" fill="#F8FAFC" opacity="0.5" />
        <circle cx="260" cy="40" r="1.5" fill="#F8FAFC" opacity="0.7" />
        <circle cx="225" cy="130" r="1" fill="#F8FAFC" opacity="0.4" />

        {/* Orbit track ring */}
        <ellipse cx="150" cy="80" rx="90" ry="26" fill="none" stroke="#94A3B8" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" transform="rotate(-15 150 80)" />

        {/* Atmospheric Glow */}
        <circle cx="150" cy="80" r="46" fill="url(#earthAtmosphere)" />

        {/* Earth Planet Sphere */}
        <g transform="translate(150, 80)">
          <circle cx="0" cy="0" r="38" fill="url(#planetOcean)" stroke="#38BDF8" strokeWidth="1.5" />

          {/* Continents (stylized curved landmasses) */}
          <path d="M-22,-15 Q-10,-28 10,-20 Q18,-8 5,-2 Q-8,4 -15,-6 Z" fill="#22C55E" opacity="0.9" />
          <path d="M-8,10 Q5,2 18,12 Q12,28 -5,24 Q-12,18 -8,10 Z" fill="#15803D" opacity="0.9" />
          <path d="M-28,5 Q-18,2 -18,18 Q-28,15 -28,5 Z" fill="#22C55E" opacity="0.85" />

          {/* Weather Cloud swirls */}
          <path d="M-20,-8 Q-5,-4 15,-12" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          <path d="M-10,14 Q8,18 22,8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        </g>

        {/* Orbiting Moon */}
        <g transform="translate(230, 62)">
          <circle cx="0" cy="0" r="6" fill="#E2E8F0" stroke="#64748B" strokeWidth="1" />
          <circle cx="-1.5" cy="-1.5" r="1.2" fill="#94A3B8" />
        </g>

        {/* Curiosity question mark watermark */}
        <text x="150" y="86" fill="#FFFFFF" opacity="0.15" fontSize="28" fontWeight="bold" textAnchor="middle" fontFamily="Fraunces, serif">
          ?
        </text>
      </svg>
    </div>
  )
}
