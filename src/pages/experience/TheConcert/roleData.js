// Role, Venue, and Track definitions for The Concert Experience

export const ROLES = [
  {
    id: 'vocalist',
    name: 'Solo Vocalist',
    instrument: 'Vintage Shure 55 Unidyne Mic',
    tag: 'Crowd Commander',
    accentColor: '#EC4899',
    description:
      'Own the center-stage spotlight. Hypnotize tens of thousands through vocal dynamics, call-and-response anthems, and holding breathtaking high notes.',
    gameplayHint: 'Trigger crowd chants, control vocal breath gauge, and command arena singalongs.',
    icon: 'mic',
  },
  {
    id: 'singer-acoustic',
    name: 'Singer + Acoustic Guitarist',
    instrument: 'Sunburst Mahogany Dreadnought',
    tag: 'Raw Storyteller',
    accentColor: '#F59E0B',
    description:
      'Stripped back and emotionally explosive. Coordinate intricate acoustic chord progressions with powerful vocal phrasing that silences the stadium.',
    gameplayHint: 'Synchronize chord strums with vocal cues to build unstoppable momentum.',
    icon: 'guitar-acoustic',
  },
  {
    id: 'electric-guitarist',
    name: 'Electric Guitarist',
    instrument: 'Crimson Flame-Top Stratocaster',
    tag: 'Riff Architect',
    accentColor: '#EF4444',
    description:
      'Unleash arena-shaking riffs, stomp vintage distortion pedals, and tear through blistering guitar solos with whammy-bar screams.',
    gameplayHint: 'Stomp distortion pedals, nail rhythm riff notes, and bend soaring whammy solos.',
    icon: 'guitar-electric',
  },
  {
    id: 'drummer',
    name: 'Drummer',
    instrument: '5-Piece Birch Custom Kit with Brass Cymbals',
    tag: 'Engine Room',
    accentColor: '#10B981',
    description:
      'The pulse that moves every human in the venue. Lock the tempo, build crashing drum fills, and drop the seismic beat into the chorus.',
    gameplayHint: 'Hit Kick, Snare, Hi-Hat, Tom and Crash on the rhythm bar using keys or clicks.',
    icon: 'drum',
  },
  {
    id: 'pianist',
    name: 'Pianist / Keyboardist',
    instrument: 'Nord Stage Synthesizer & Concert Grand',
    tag: 'Atmosphere Sculptor',
    accentColor: '#8B5CF6',
    description:
      'From delicate piano melancholia to roaring electronic synth crescendos. Guide the emotional temperature of the entire performance.',
    gameplayHint: 'Play piano keys, control dynamic touch velocity, and swell synth pads.',
    icon: 'piano',
  },
  {
    id: 'bassist',
    name: 'Bass Guitarist',
    instrument: 'Vintage 4-String Precision Bass',
    tag: 'Groove Anchor',
    accentColor: '#3B82F6',
    description:
      'The low-end thunder you feel in your chest. Lock tight in the pocket with the kick drum, drop slap-bass accents, and drive the unstoppable groove.',
    gameplayHint: 'Lock into the rhythm pocket, trigger slap-bass fills, and build band synergy.',
    icon: 'bass',
  },
]

export const VENUES = [
  {
    id: 'intimate-gig',
    name: 'Intimate Acoustic Gig',
    capacity: '80 guests',
    location: 'The Velvet Basement, London',
    ambiance: 'Dim candlelit speakeasy, close-up whispers, warm mahogany acoustics.',
    startingHype: 40,
    crowdTag: 'Attentive & Soulful',
    accent: '#D97706',
    theme: 'warm',
  },
  {
    id: 'college-fest',
    name: 'College Festival',
    capacity: '3,500 students',
    location: 'Sunset Quad, California',
    ambiance: 'Open-air campus lawn, flying pennants, youthful mosh energy, sunset sky.',
    startingHype: 55,
    crowdTag: 'Wild & Unpredictable',
    accent: '#10B981',
    theme: 'festival',
  },
  {
    id: 'stadium-concert',
    name: 'Massive Stadium Concert',
    capacity: '65,000 fans',
    location: 'Olimpico Arena, Rome',
    ambiance: 'Towering speaker arrays, flashing smartphone sea, pyro jets, roaring thunder.',
    startingHype: 70,
    crowdTag: 'Electric Colosseum',
    accent: '#EF4444',
    theme: 'stadium',
  },
  {
    id: 'world-festival',
    name: 'International Music Festival',
    capacity: '120,000 attendees',
    location: 'Midnight Pyramid Stage',
    ambiance: 'Vast night horizon, laser storms, flying flags, fireworks, earth-shaking sub-bass.',
    startingHype: 80,
    crowdTag: 'Sea of Humanity',
    accent: '#8B5CF6',
    theme: 'epic',
  },
]
