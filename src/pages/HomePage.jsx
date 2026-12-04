import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Compass, Flame } from 'lucide-react'
import sound from '../sound/audioEngine'
import HeroInteractiveElement from '../components/HeroInteractiveElement'
import {
  ConcertIllustration,
  AnchorIllustration,
  FinalOverIllustration,
  FinalKickIllustration,
  DigitalChaosIllustration,
  WhatIfEarthIllustration,
} from '../components/ExperienceIllustrations'

const EXPERIENCES = [
  {
    id: 'the-concert',
    num: '01',
    title: 'THE CONCERT',
    tagline: 'A first-person simulation of performing in front of a massive crowd.',
    description:
      'Step from the nervous tension of backstage straight into the blinding stage lights. Pick your performer identity—from solo vocalist to electric shredder or stadium drummer—and command the arena.',
    path: '/experience/the-concert',
    badge: 'Multi-Role Simulation',
    badgeColor: 'bg-purple-100 text-purple-900 border-purple-900',
    illustration: ConcertIllustration,
    featured: true,
    accent: '#8B5CF6',
  },
  {
    id: 'the-anchor',
    num: '02',
    title: 'THE ANCHOR',
    tagline: 'A simulation of hosting a huge live event.',
    description:
      'Live in 3... 2... 1... Manage the breaking news teleprompter, switch camera angles, and keep your composure as chaos unfolds on national television.',
    path: '/experience/the-anchor',
    badge: 'Live Broadcast',
    badgeColor: 'bg-rose-100 text-rose-900 border-rose-900',
    illustration: AnchorIllustration,
    featured: false,
    accent: '#F43F5E',
  },
  {
    id: 'the-final-over',
    num: '03',
    title: 'THE FINAL OVER',
    tagline: 'A cricket World Cup final batting simulation.',
    description:
      '6 balls remaining. 14 runs needed. 90,000 roaring spectators holding their breath. Pick your shots, time the delivery, and seal legendary victory.',
    path: '/experience/the-final-over',
    badge: 'High Tension',
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-900',
    illustration: FinalOverIllustration,
    featured: false,
    accent: '#F59E0B',
  },
  {
    id: 'the-final-kick',
    num: '04',
    title: 'THE FINAL KICK',
    tagline: 'A football World Cup final penalty simulation.',
    description:
      'Sudden death shootout under the blinding lights. Mind games with the keeper, heart rate spiking, one kick between glory and heartbreak.',
    path: '/experience/the-final-kick',
    badge: 'Sudden Death',
    badgeColor: 'bg-cyan-100 text-cyan-900 border-cyan-900',
    illustration: FinalKickIllustration,
    featured: false,
    accent: '#06B6D4',
  },
  {
    id: 'digital-chaos',
    num: '05',
    title: 'DIGITAL CHAOS',
    tagline: 'An interactive particle and generative-art experiment.',
    description:
      'A tactile physics playground of mathematical gravity wells, turbulent particle swarms, and mesmerizing generative brush strokes.',
    path: '/experience/digital-chaos',
    badge: 'Generative Sandbox',
    badgeColor: 'bg-fuchsia-100 text-fuchsia-900 border-fuchsia-900',
    illustration: DigitalChaosIllustration,
    featured: false,
    accent: '#D946EF',
  },
  {
    id: 'what-if-earth',
    num: '06',
    title: 'WHAT IF EARTH?',
    tagline: 'An interactive planetary science experiment.',
    description:
      'What if Earth had two moons? What if gravity doubled tomorrow? Tweak fundamental planetary constants and watch our living world react in real time.',
    path: '/experience/what-if-earth',
    badge: 'Cosmic Sandbox',
    badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-900',
    illustration: WhatIfEarthIllustration,
    featured: false,
    accent: '#10B981',
  },
]

export default function HomePage() {
  const handleCardClick = () => {
    sound.playClick(750)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
      
      {/* Hero Section */}
      <section className="mb-14 sm:mb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Hero Copy */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1A1918] bg-amber-50 text-xs font-semibold text-[#1A1918]">
              <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-spin" style={{ animationDuration: '6s' }} />
              <span>An independent creative internet playground</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#1A1918] tracking-tight leading-[1.08]">
              The internet is a <span className="underline decoration-amber-400 decoration-wavy decoration-2">playground</span>.
            </h1>

            <p className="text-lg sm:text-xl text-[#524D46] max-w-2xl leading-relaxed">
              A collection of little worlds, strange experiments and experiences waiting to be explored. Free to wander, zero mandatory sequence.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#directory"
                onClick={() => sound.playClick(700)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-[#1A1918] bg-[#1A1918] text-[#FAF8F5] text-sm font-semibold hover:bg-neutral-800 transition-all shadow-[3px_3px_0px_0px_#F59E0B] active:translate-x-0.5 active:translate-y-0.5 cursor-pointer"
              >
                <span>Explore 6 Experiences</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <Link
                to="/experience/the-concert"
                onClick={() => sound.playClick(900)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-[#1A1918] bg-white text-sm font-semibold text-[#1A1918] hover:bg-purple-50 hover:border-purple-900 transition-all shadow-[3px_3px_0px_0px_#1A1918] active:translate-x-0.5 active:translate-y-0.5"
              >
                <Flame className="w-4 h-4 text-purple-600" />
                <span>Jump into The Concert</span>
              </Link>
            </div>
          </div>

          {/* Interactive Hero Visual */}
          <div className="lg:col-span-5">
            <HeroInteractiveElement />
          </div>

        </div>
      </section>

      {/* Directory Section Header */}
      <section id="directory" className="pt-6 mb-8 border-t border-[#E5E0D5]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#78736B]">
              <Compass className="w-3.5 h-3.5 text-amber-600" />
              <span>Experiment Directory • No progression required</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1918] mt-1">
              Pick a world and dive in.
            </h2>
          </div>
          <p className="text-sm text-[#78736B] max-w-xs sm:text-right">
            Every simulation is standalone and unlocked.
          </p>
        </div>

        {/* Varied Experience Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {EXPERIENCES.map((exp, idx) => {
            const Illustration = exp.illustration
            const isFeatured = exp.featured

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className={isFeatured ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <Link
                  to={exp.path}
                  onClick={handleCardClick}
                  className="group relative flex flex-col h-full rounded-2xl border-2 border-[#1A1918] bg-white p-5 sm:p-6 shadow-[5px_5px_0px_0px_#1A1918] hover:shadow-[7px_7px_0px_0px_#1A1918] transition-all hover:-translate-y-1 block"
                >
                  {/* Top card metadata */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-sm font-bold text-[#1A1918] px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#DCD5C9]">
                      {exp.num}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${exp.badgeColor}`}
                    >
                      {exp.badge}
                    </span>
                  </div>

                  {/* Custom Illustration */}
                  <div className="mb-5 overflow-hidden rounded-xl border border-[#DCD5C9] transition-transform duration-300 group-hover:scale-[1.01]">
                    <Illustration />
                  </div>

                  {/* Card Title & Content */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1918] tracking-tight group-hover:text-amber-600 transition-colors">
                        {exp.title}
                      </h3>
                      <p className="font-medium text-sm text-[#78736B] mt-1 mb-2.5">
                        {exp.tagline}
                      </p>
                      <p className="text-sm text-[#4A463F] leading-relaxed">
                        {exp.description}
                      </p>
                    </div>

                    {/* Bottom CTA bar */}
                    <div className="mt-6 pt-4 border-t border-[#EAE5D9] flex items-center justify-between">
                      <span className="text-xs font-mono font-medium text-[#78736B] group-hover:text-[#1A1918] transition-colors">
                        Launch Simulation
                      </span>
                      <div className="w-8 h-8 rounded-full border border-[#1A1918] bg-[#FAF8F5] flex items-center justify-center group-hover:bg-[#1A1918] group-hover:text-white transition-all shadow-[1px_1px_0px_0px_#1A1918]">
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </section>

    </div>
  )
}
