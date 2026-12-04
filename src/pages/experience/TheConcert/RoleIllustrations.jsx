// Custom SVG illustrations for each of the 6 musician roles

export function VocalistSVG() {
  return (
    <svg viewBox="0 0 160 120" className="w-full h-28">
      <defs>
        <radialGradient id="vocalGlow" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#EC4899" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#EC4899" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="80" cy="45" r="45" fill="url(#vocalGlow)" />
      
      {/* Sound rings */}
      <circle cx="80" cy="40" r="28" fill="none" stroke="#F472B6" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
      <circle cx="80" cy="40" r="38" fill="none" stroke="#F472B6" strokeWidth="1" opacity="0.3" />

      {/* Shure 55 style mic */}
      <g transform="translate(80, 40)">
        <rect x="-10" y="-22" width="20" height="28" rx="10" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.5" />
        <line x1="-8" y1="-16" x2="8" y2="-16" stroke="#475569" strokeWidth="1.5" />
        <line x1="-9" y1="-10" x2="9" y2="-10" stroke="#475569" strokeWidth="1.5" />
        <line x1="-8" y1="-4" x2="8" y2="-4" stroke="#475569" strokeWidth="1.5" />
        <rect x="-5" y="6" width="10" height="14" fill="#64748B" rx="2" />
        <path d="M-13,6 Q-13,18 0,18 Q13,18 13,6" fill="none" stroke="#94A3B8" strokeWidth="2" />
        <line x1="0" y1="18" x2="0" y2="70" stroke="#64748B" strokeWidth="3" />
      </g>
    </svg>
  )
}

export function AcousticGuitarSVG() {
  return (
    <svg viewBox="0 0 160 120" className="w-full h-28">
      <defs>
        <radialGradient id="acousticGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="80" cy="60" r="50" fill="url(#acousticGlow)" />

      {/* Acoustic guitar body at an angle */}
      <g transform="translate(80, 60) rotate(-25)">
        {/* Lower bout */}
        <ellipse cx="-15" cy="0" rx="30" ry="24" fill="#B45309" stroke="#78350F" strokeWidth="2" />
        {/* Inner sunburst */}
        <ellipse cx="-15" cy="0" rx="20" ry="16" fill="#FBBF24" opacity="0.8" />
        {/* Soundhole */}
        <circle cx="-15" cy="0" r="9" fill="#1C1917" stroke="#FEF3C7" strokeWidth="1.5" />
        {/* Bridge */}
        <rect x="-35" y="-5" width="4" height="10" rx="1" fill="#451A03" />

        {/* Neck */}
        <rect x="15" y="-4" width="45" height="8" rx="2" fill="#78350F" stroke="#451A03" strokeWidth="1" />
        {/* Headstock */}
        <polygon points="60,-5 74,-6 72,6 60,5" fill="#B45309" stroke="#451A03" strokeWidth="1" />
        {/* Tuning pegs */}
        <circle cx="65" cy="-7" r="1.5" fill="#CBD5E1" />
        <circle cx="70" cy="-8" r="1.5" fill="#CBD5E1" />
        <circle cx="65" cy="7" r="1.5" fill="#CBD5E1" />
        <circle cx="70" cy="8" r="1.5" fill="#CBD5E1" />
        
        {/* Strings */}
        <line x1="-33" y1="-2" x2="62" y2="-2" stroke="#FEF08A" strokeWidth="1" opacity="0.9" />
        <line x1="-33" y1="0" x2="62" y2="0" stroke="#FEF08A" strokeWidth="1" opacity="0.9" />
        <line x1="-33" y1="2" x2="62" y2="2" stroke="#FEF08A" strokeWidth="1" opacity="0.9" />
      </g>
    </svg>
  )
}

export function ElectricGuitarSVG() {
  return (
    <svg viewBox="0 0 160 120" className="w-full h-28">
      <defs>
        <radialGradient id="electricGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#EF4444" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="80" cy="60" r="50" fill="url(#electricGlow)" />

      {/* Electric guitar shape */}
      <g transform="translate(75, 60) rotate(-30)">
        {/* Double cutaway body */}
        <path
          d="M-30,-18 C-35,-22 -42,-15 -42,0 C-42,15 -35,22 -30,18 C-18,22 -10,12 -5,8 L15,8 L15,-8 L-5,-8 C-10,-12 -18,-22 -30,-18 Z"
          fill="#DC2626"
          stroke="#991B1B"
          strokeWidth="2"
        />
        {/* Pickguard */}
        <path d="M-28,-10 L-8,-5 L-12,5 L-30,8 Z" fill="#F8FAFC" />
        {/* Pickups */}
        <rect x="-24" y="-4" width="3" height="8" rx="1" fill="#1E293B" />
        <rect x="-18" y="-4" width="3" height="8" rx="1" fill="#1E293B" />
        {/* Volume knobs */}
        <circle cx="-32" cy="6" r="2" fill="#F8FAFC" />
        <circle cx="-28" cy="11" r="2" fill="#F8FAFC" />

        {/* Neck */}
        <rect x="15" y="-3.5" width="50" height="7" fill="#FBBF24" stroke="#D97706" strokeWidth="0.8" />
        {/* Frets */}
        <line x1="25" y1="-3" x2="25" y2="3" stroke="#94A3B8" strokeWidth="1" />
        <line x1="38" y1="-3" x2="38" y2="3" stroke="#94A3B8" strokeWidth="1" />
        <line x1="50" y1="-3" x2="50" y2="3" stroke="#94A3B8" strokeWidth="1" />

        {/* Strat headstock */}
        <path d="M65,-4 C72,-4 76,0 74,4 L65,4 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="1" />
      </g>

      {/* Lightning spark */}
      <polygon points="120,25 125,35 118,37 126,50 120,42 127,40" fill="#FBBF24" />
    </svg>
  )
}

export function DrummerSVG() {
  return (
    <svg viewBox="0 0 160 120" className="w-full h-28">
      <defs>
        <radialGradient id="drumGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="80" cy="60" r="50" fill="url(#drumGlow)" />

      {/* Bass Drum Center */}
      <ellipse cx="80" cy="65" rx="32" ry="24" fill="#047857" stroke="#064E3B" strokeWidth="2.5" />
      <ellipse cx="80" cy="65" rx="26" ry="19" fill="#10B981" />
      <text x="80" y="69" fill="#FFFFFF" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
        BEAT
      </text>

      {/* Snare (left) */}
      <ellipse cx="44" cy="50" rx="14" ry="10" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
      <ellipse cx="44" cy="50" rx="11" ry="8" fill="#F8FAFC" />

      {/* Mounted Tom (top right) */}
      <ellipse cx="106" cy="42" rx="13" ry="9" fill="#059669" stroke="#064E3B" strokeWidth="1.5" />

      {/* Hi-Hat / Crash Cymbal */}
      <g transform="translate(122, 28) rotate(-15)">
        <ellipse cx="0" cy="0" rx="18" ry="7" fill="#F59E0B" stroke="#D97706" strokeWidth="1.5" />
        <circle cx="0" cy="0" r="2.5" fill="#78350F" />
      </g>

      {/* Crossed Drumsticks */}
      <line x1="32" y1="20" x2="62" y2="58" stroke="#FEF3C7" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="62" y1="20" x2="32" y2="58" stroke="#FEF3C7" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

export function PianistSVG() {
  return (
    <svg viewBox="0 0 160 120" className="w-full h-28">
      <defs>
        <radialGradient id="pianoGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="80" cy="60" r="50" fill="url(#pianoGlow)" />

      {/* Keyboard Case */}
      <rect x="25" y="42" width="110" height="42" rx="5" fill="#1E1B4B" stroke="#6D28D9" strokeWidth="2" />
      <rect x="30" y="46" width="100" height="8" rx="2" fill="#4C1D95" />
      
      {/* Synth LED lights */}
      <circle cx="36" cy="50" r="1.5" fill="#22C55E" />
      <circle cx="42" cy="50" r="1.5" fill="#EF4444" />
      <circle cx="48" cy="50" r="1.5" fill="#3B82F6" />

      {/* White Piano Keys */}
      <g fill="#F8FAFC" stroke="#0F172A" strokeWidth="1">
        <rect x="32" y="56" width="8" height="24" rx="1" />
        <rect x="41" y="56" width="8" height="24" rx="1" />
        <rect x="50" y="56" width="8" height="24" rx="1" />
        <rect x="59" y="56" width="8" height="24" rx="1" />
        <rect x="68" y="56" width="8" height="24" rx="1" />
        <rect x="77" y="56" width="8" height="24" rx="1" />
        <rect x="86" y="56" width="8" height="24" rx="1" />
        <rect x="95" y="56" width="8" height="24" rx="1" />
        <rect x="104" y="56" width="8" height="24" rx="1" />
        <rect x="113" y="56" width="8" height="24" rx="1" />
        <rect x="122" y="56" width="8" height="24" rx="1" />
      </g>

      {/* Black Keys */}
      <g fill="#0F172A">
        <rect x="37" y="56" width="5" height="15" rx="1" />
        <rect x="46" y="56" width="5" height="15" rx="1" />
        <rect x="64" y="56" width="5" height="15" rx="1" />
        <rect x="73" y="56" width="5" height="15" rx="1" />
        <rect x="82" y="56" width="5" height="15" rx="1" />
        <rect x="100" y="56" width="5" height="15" rx="1" />
        <rect x="109" y="56" width="5" height="15" rx="1" />
      </g>

      {/* Musical Treble Clef Note */}
      <text x="80" y="32" fill="#A78BFA" fontSize="16" textAnchor="middle" fontFamily="serif">
        ♫ ♪ ♫
      </text>
    </svg>
  )
}

export function BassistSVG() {
  return (
    <svg viewBox="0 0 160 120" className="w-full h-28">
      <defs>
        <radialGradient id="bassGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="80" cy="60" r="50" fill="url(#bassGlow)" />

      {/* Bass soundwave vibrations */}
      <path d="M20,60 Q40,40 60,60 T100,60 T140,60" fill="none" stroke="#60A5FA" strokeWidth="2" strokeDasharray="3 3" opacity="0.6" />
      <path d="M25,65 Q45,85 65,65 T105,65 T145,65" fill="none" stroke="#93C5FD" strokeWidth="1.5" opacity="0.4" />

      {/* Precision Bass body */}
      <g transform="translate(80, 60) rotate(-22)">
        <path
          d="M-32,-16 C-38,-20 -44,-10 -44,2 C-44,16 -36,22 -30,18 C-16,22 -8,10 -3,6 L18,6 L18,-6 L-3,-6 C-8,-10 -16,-20 -32,-16 Z"
          fill="#1D4ED8"
          stroke="#1E3A8A"
          strokeWidth="2"
        />
        {/* Split coil pickup */}
        <rect x="-24" y="-5" width="4" height="6" fill="#0F172A" />
        <rect x="-18" y="-1" width="4" height="6" fill="#0F172A" />

        {/* Neck */}
        <rect x="18" y="-3" width="55" height="6" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
        {/* 4 Heavy Gauge Bass Strings */}
        <line x1="-30" y1="-2" x2="70" y2="-2" stroke="#CBD5E1" strokeWidth="1.8" />
        <line x1="-30" y1="-0.7" x2="70" y2="-0.7" stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1="-30" y1="0.7" x2="70" y2="0.7" stroke="#CBD5E1" strokeWidth="1.2" />
        <line x1="-30" y1="2" x2="70" y2="2" stroke="#CBD5E1" strokeWidth="1" />

        {/* 4-in-line headstock */}
        <path d="M73,-3 C80,-3 82,1 80,4 L73,4 Z" fill="#1D4ED8" />
        <circle cx="75" cy="-5" r="1.5" fill="#E2E8F0" />
        <circle cx="78" cy="-5" r="1.5" fill="#E2E8F0" />
      </g>
    </svg>
  )
}
