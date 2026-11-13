export interface FeaturePresentation {
  id: number
  title: string
  subtitle: string
  billing: string
  story: string
  cast: string[]
  link: string
  year: string
  poster: string
}

export const featurePresentations: FeaturePresentation[] = [
  {
    id: 2,
    title: 'Caribbean Voices',
    subtitle: 'an ASR model',
    billing: 'A FINE-TUNED PRODUCTION',
    story:
      'Accent-adapted speech recognition built with parameter-efficient fine-tuning of Whisper — so the machines finally hear the islands the way they speak.',
    cast: ['Python', 'PyTorch', 'HuggingFace Transformers', 'Whisper', 'LoRA'],
    link: 'https://github.com/tia-s/caribbean-asr',
    year: '2025',
    poster: '/posters/caribbean-voices.jpg',
  },
  {
    id: 1,
    title: 'The Allocator',
    subtitle: 'Campus Connect',
    billing: 'A MATCHMAKING PICTURE',
    story:
      'A backend matching engine that scores multi-dimensional compatibility across preference matrices (MCDA), merges fragmented availability windows and applies greedy interval bounds to find non-overlapping schedules — pairing tutors with students.',
    cast: ['Node.js', 'Express', 'Sequelize', 'JavaScript'],
    link: 'https://github.com/tia-s/campus-connect',
    year: '2024',
    poster: '/posters/resource-allocator.jpg',
  },
  {
    id: 4,
    title: 'Polyphonic',
    subtitle: 'a harmonic engine',
    billing: 'A MUSICAL SPECTACULAR',
    story:
      'A transcription and synthesis pipeline: a custom parser maps polyphonic MIDI into an abstract object model, then constraint-based music theory generates arpeggios and modal runs, emitting annotated MusicXML. Built to transcribe music with limited theory knowledge.',
    cast: ['Python', 'music21', 'MIDI', 'MusicXML'],
    link: 'https://github.com/tia-s/polyphonic-engine',
    year: '2025',
    poster: '/posters/polyphonic-engine.jpg',
  },
  {
    id: 3,
    title: 'Avocado API',
    subtitle: 'three ways to call',
    billing: 'A TRIPLE FEATURE',
    story:
      'A comparative API architecture study implementing REST, GraphQL and SOAP over the same backend service — one switchboard, three lines.',
    cast: ['Java', 'Spring Boot', 'Spring Data JPA', 'GraphQL', 'SOAP'],
    link: 'https://github.com/tia-s/avocado-api',
    year: '2024',
    poster: '/posters/avocado-api.jpg',
  },
  {
    id: 5,
    title: 'Leet Notes',
    subtitle: 'a serial in many chapters',
    billing: 'THE CONTINUING SERIAL',
    story:
      'A technical notebook of thought processes: algorithm reasoning paths, system design worked from raw requirements to RFCs, and low-level explorations in C, Go and Rust.',
    cast: ['System Design', 'Algorithms', 'C', 'Go', 'Rust'],
    link: 'https://leet-notes.netlify.app/',
    year: 'Ongoing',
    poster: '/posters/leet-notes.jpg',
  },
]
