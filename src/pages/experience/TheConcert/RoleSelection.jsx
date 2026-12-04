import { motion } from 'framer-motion'
import { Check, ArrowRight, Music } from 'lucide-react'
import sound from '../../../sound/audioEngine'
import { ROLES } from './roleData'
import {
  VocalistSVG,
  AcousticGuitarSVG,
  ElectricGuitarSVG,
  DrummerSVG,
  PianistSVG,
  BassistSVG,
} from './RoleIllustrations'

const SVG_MAP = {
  vocalist: VocalistSVG,
  'singer-acoustic': AcousticGuitarSVG,
  'electric-guitarist': ElectricGuitarSVG,
  drummer: DrummerSVG,
  pianist: PianistSVG,
  bassist: BassistSVG,
}

export default function RoleSelection({ selectedRole, onSelectRole, onContinue }) {
  const handleRoleClick = (role) => {
    onSelectRole(role)

    // Play representative instrument preview tone!
    if (role.id === 'vocalist') sound.playVocalTone(440, 0.4)
    else if (role.id === 'singer-acoustic') sound.playAcousticStrum('G')
    else if (role.id === 'electric-guitarist') sound.playElectricGuitarRiff(220, 8, 0.4)
    else if (role.id === 'drummer') {
      sound.playDrum('kick')
      setTimeout(() => sound.playDrum('snare'), 120)
    } else if (role.id === 'pianist') sound.playPianoNote(523.25, 0.7)
    else if (role.id === 'bassist') sound.playBassNote(65.41)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      
      {/* Step Indicator Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1A1918] bg-purple-50 text-xs font-semibold text-purple-900 mb-3">
          <Music className="w-3.5 h-3.5 text-purple-700" />
          <span>Step 1 of 3: Performer Identity</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#1A1918] tracking-tight">
          Who are you on this stage?
        </h1>
        <p className="text-base text-[#64605B] mt-2">
          Pick your role. Each identity gives you unique, interactive performance mechanics—from commanding crowd chants to shredding guitar solos and laying down stadium rhythms.
        </p>
      </div>

      {/* Role Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {ROLES.map((role) => {
          const SvgComponent = SVG_MAP[role.id]
          const isSelected = selectedRole?.id === role.id

          return (
            <motion.div
              key={role.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              onClick={() => handleRoleClick(role)}
              className={`relative flex flex-col justify-between rounded-2xl border-2 p-5 cursor-pointer transition-all select-none ${
                isSelected
                  ? 'border-[#1A1918] bg-white ring-4 ring-purple-400/30 shadow-[6px_6px_0px_0px_#1A1918]'
                  : 'border-[#1A1918] bg-[#FFFEFA] hover:bg-white shadow-[3px_3px_0px_0px_#1A1918]'
              }`}
            >
              {/* Selected Badge */}
              {isSelected && (
                <div className="absolute -top-3 -right-2 z-20 flex items-center gap-1 px-3 py-1 rounded-full bg-[#1A1918] text-white text-xs font-bold shadow-md">
                  <Check className="w-3.5 h-3.5 text-amber-300" />
                  <span>Selected</span>
                </div>
              )}

              {/* Role Illustration */}
              <div className="w-full bg-[#FAF8F5] rounded-xl border border-[#E5E0D5] p-2 flex items-center justify-center mb-4 overflow-hidden">
                <SvgComponent />
              </div>

              {/* Role Details */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#78736B]">
                    {role.tag}
                  </span>
                  <span className="text-xs font-medium text-[#78736B]">
                    {role.instrument.split(' ')[0]}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1918]">
                  {role.name}
                </h3>
                
                <p className="text-xs font-semibold text-purple-700 mt-0.5 mb-2 font-mono">
                  {role.instrument}
                </p>

                <p className="text-xs text-[#524D46] leading-relaxed mb-3">
                  {role.description}
                </p>

                {/* Gameplay mechanic callout */}
                <div className="p-2.5 rounded-lg bg-[#FAF8F5] border border-[#E5E0D5] text-[11px] text-[#474440]">
                  <strong className="text-[#1A1918]">Interaction:</strong> {role.gameplayHint}
                </div>
              </div>

              {/* Selection Radio button indicator */}
              <div className="mt-4 pt-3 border-t border-[#EAE5D9] flex items-center justify-between">
                <span className="text-xs font-mono text-[#78736B]">
                  {isSelected ? 'Ready to stage' : 'Click to equip'}
                </span>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                    isSelected ? 'border-purple-600 bg-purple-600' : 'border-[#A8A29E] bg-white'
                  }`}
                >
                  {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Bottom Continue Bar */}
      <div className="mt-10 pt-6 border-t border-[#E5E0D5] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          {selectedRole ? (
            <p className="text-sm text-[#1A1918]">
              Ready as <strong className="font-bold underline">{selectedRole.name}</strong>. Now choose your venue.
            </p>
          ) : (
            <p className="text-sm text-[#78736B] italic">
              Select one of the 6 performer identities above to continue.
            </p>
          )}
        </div>

        <button
          onClick={() => {
            if (selectedRole) {
              sound.playClick(900)
              onContinue()
            }
          }}
          disabled={!selectedRole}
          className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border-2 border-[#1A1918] font-bold text-sm transition-all shadow-[4px_4px_0px_0px_#1A1918] cursor-pointer ${
            selectedRole
              ? 'bg-[#1A1918] text-[#FAF8F5] hover:bg-neutral-800 active:translate-x-0.5 active:translate-y-0.5'
              : 'bg-neutral-200 text-neutral-400 border-neutral-400 shadow-none cursor-not-allowed'
          }`}
        >
          <span>Continue to Venue Selection</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  )
}
