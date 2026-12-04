import { motion } from 'framer-motion'
import { Check, ArrowRight, ArrowLeft, Users, MapPin } from 'lucide-react'
import sound from '../../../sound/audioEngine'
import { VENUES } from './roleData'

export default function VenueSelection({
  selectedRole,
  selectedVenue,
  onSelectVenue,
  onBack,
  onContinue,
}) {
  const handleVenueClick = (venue) => {
    onSelectVenue(venue)
    sound.playClick(800)
    // Little hype cheer preview scaled to venue size
    sound.playCrowdCheer(venue.id === 'intimate-gig' ? 0.3 : venue.id === 'college-fest' ? 0.6 : 1.0)
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      
      {/* Step Indicator Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1A1918] bg-amber-50 text-xs font-semibold text-amber-900 mb-3">
          <Users className="w-3.5 h-3.5 text-amber-700" />
          <span>Step 2 of 3: Concert Arena & Scale</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#1A1918] tracking-tight">
          Where is tonight's show?
        </h1>
        <p className="text-base text-[#64605B] mt-2">
          From an 80-person candlelit club to 120,000 roaring fans under midnight festival lasers. Your venue dictates crowd dynamics, starting hype, and stage scale.
        </p>
      </div>

      {/* Selected Role Badge Reminder */}
      {selectedRole && (
        <div className="mb-6 flex items-center justify-between p-3 rounded-xl border border-[#DCD5C9] bg-white max-w-md mx-auto">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-600 animate-pulse" />
            <span className="text-xs text-[#78736B]">Performing as:</span>
            <span className="text-xs font-bold text-[#1A1918] font-mono">{selectedRole.name}</span>
          </div>
          <button
            onClick={() => {
              sound.playClick(600)
              onBack()
            }}
            className="text-xs font-semibold text-purple-700 hover:underline cursor-pointer"
          >
            Change
          </button>
        </div>
      )}

      {/* Venue Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {VENUES.map((venue) => {
          const isSelected = selectedVenue?.id === venue.id

          return (
            <motion.div
              key={venue.id}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              onClick={() => handleVenueClick(venue)}
              className={`relative flex flex-col justify-between rounded-2xl border-2 p-6 cursor-pointer select-none transition-all ${
                isSelected
                  ? 'border-[#1A1918] bg-white ring-4 ring-amber-400/30 shadow-[6px_6px_0px_0px_#1A1918]'
                  : 'border-[#1A1918] bg-[#FFFEFA] hover:bg-white shadow-[3px_3px_0px_0px_#1A1918]'
              }`}
            >
              {isSelected && (
                <div className="absolute -top-3 -right-2 z-20 flex items-center gap-1 px-3 py-1 rounded-full bg-[#1A1918] text-white text-xs font-bold shadow-md">
                  <Check className="w-3.5 h-3.5 text-amber-300" />
                  <span>Selected</span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-900/30">
                    {venue.capacity}
                  </span>
                  <span className="text-xs text-[#78736B] font-mono flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-red-500" />
                    {venue.location}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#1A1918] mt-1 mb-2">
                  {venue.name}
                </h3>

                <p className="text-sm text-[#524D46] leading-relaxed mb-4">
                  {venue.ambiance}
                </p>

                <div className="flex items-center gap-4 text-xs font-mono text-[#64605B] bg-[#FAF8F5] p-3 rounded-xl border border-[#E5E0D5]">
                  <div>
                    <span className="text-[#A8A29E] block text-[10px]">CROWD VIBE</span>
                    <span className="font-semibold text-[#1A1918]">{venue.crowdTag}</span>
                  </div>
                  <div className="border-l border-[#DCD5C9] pl-4">
                    <span className="text-[#A8A29E] block text-[10px]">INITIAL HYPE</span>
                    <span className="font-semibold text-emerald-700">{venue.startingHype}%</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#EAE5D9] flex items-center justify-between">
                <span className="text-xs font-mono text-[#78736B]">
                  {isSelected ? 'Arena booked' : 'Click to select venue'}
                </span>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                    isSelected ? 'border-amber-600 bg-amber-600' : 'border-[#A8A29E] bg-white'
                  }`}
                >
                  {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Navigation Buttons */}
      <div className="mt-10 pt-6 border-t border-[#E5E0D5] flex items-center justify-between gap-4">
        <button
          onClick={() => {
            sound.playClick(600)
            onBack()
          }}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-[#1A1918] bg-white text-xs font-semibold text-[#1A1918] hover:bg-neutral-100 transition-all cursor-pointer shadow-[2px_2px_0px_0px_#1A1918]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Roles</span>
        </button>

        <button
          onClick={() => {
            if (selectedVenue) {
              sound.playClick(900)
              onContinue()
            }
          }}
          disabled={!selectedVenue}
          className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border-2 border-[#1A1918] font-bold text-sm transition-all shadow-[4px_4px_0px_0px_#1A1918] cursor-pointer ${
            selectedVenue
              ? 'bg-[#1A1918] text-[#FAF8F5] hover:bg-neutral-800 active:translate-x-0.5 active:translate-y-0.5'
              : 'bg-neutral-200 text-neutral-400 border-neutral-400 shadow-none cursor-not-allowed'
          }`}
        >
          <span>Enter Backstage Tunnel</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  )
}
