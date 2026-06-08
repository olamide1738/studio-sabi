// ─── Brand Tokens ────────────────────────────────────────────────────────────
export const BRAND = {
  name: 'Studio Sabi',
  tagline: 'Digital products, built different.',
  subline:
    "We're Studio Sabi, a design and development studio from Lagos. We build web and mobile products that, omo, actually work.",
  location: 'Lagos, Nigeria',
  year: 2026,
  email: 'hello@studiosabi.com',
  colors: {
    lime:   '#CAFF47',
    black:  '#090909',
    s1:     '#111111',
    s2:     '#1A1A1A',
    border: '#1E1E1E',
    cream:  '#EEECE6',
    muted:  '#65655F',
  },
} as const

// ─── Navigation Links ─────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'Work',     href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About',    href: '#about' },
  { label: 'Contact',  href: '#contact' },
] as const

// ─── Hero Stats ───────────────────────────────────────────────────────────────
export const HERO_STATS = [
  { value: '5+',  label: 'Years of craft' },
  { value: '30+', label: 'Projects delivered' },
  { value: 'NG',  label: 'Lagos, Nigeria' },
  { value: '∞',   label: 'Correct vibes' },
] as const

// ─── Ticker Items ─────────────────────────────────────────────────────────────
export const TICKER_ITEMS = [
  'Web Design',
  'Mobile Apps',
  'Brand Identity',
  'UI / UX Design',
  'Naija Built',
  'React & Next.js',
  'Product Design',
  'We Sabi',
] as const

// ─── Services ─────────────────────────────────────────────────────────────────
export interface Service {
  id:       string
  number:   string
  badge?:   string
  title:    string
  description: string
  tags:     string[]
  featured?: boolean
  image:    string
}

export const SERVICES: Service[] = [
  {
    id:      'web',
    number:  '01',
    badge:   'Flagship',
    title:   'Web Design & Development',
    description:
      'From concept to code, we design and build fast, beautiful websites and web apps your clients actually want to use. No template energy. Just custom-crafted digital experiences, shipped clean.',
    tags:    ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion', 'TypeScript', 'Figma'],
    featured: true,
    image:   'https://images.unsplash.com/photo-1547658719-da2b51169166?w=900&auto=format&fit=crop&q=80',
  },
  {
    id:      'mobile',
    number:  '02',
    title:   'Mobile App Development',
    description:
      'iOS and Android apps built with React Native. Cross-platform, fast, and designed to feel native, not like a website crammed into a phone.',
    tags:    ['React Native', 'Expo', 'iOS & Android'],
    image:   'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&auto=format&fit=crop&q=80',
  },
  {
    id:      'brand',
    number:  '03',
    title:   'Brand Identity & Strategy',
    description:
      'Deep brand strategy before a single visual is made — positioning, naming, tone of voice — then a complete visual identity built on top of that foundation.',
    tags:    ['Brand Strategy', 'Logo Design', 'Visual Identity', 'Style Guide'],
    image:   'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=900&auto=format&fit=crop&q=80',
  },
  {
    id:      'pitch',
    number:  '04',
    title:   'Pitch Deck Design',
    description:
      'Investor-grade decks that tell your story with clarity and conviction. We handle structure, narrative, and design so every slide earns its place.',
    tags:    ['Storytelling', 'Figma', 'Data Visualisation', 'Investor Decks'],
    image:   'https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&auto=format&fit=crop&q=80',
  },
  {
    id:      'dashboard',
    number:  '05',
    title:   'Dashboards & Internal Tools',
    description:
      'Custom admin panels, analytics dashboards, and ops tools for teams that have outgrown spreadsheets. Complex data, made obvious.',
    tags:    ['React', 'Data Viz', 'Admin UI', 'API Integration'],
    image:   'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop&q=80',
  },
  {
    id:      'cro',
    number:  '06',
    title:   'Conversion Optimisation',
    description:
      'We audit your site, find where users drop off, and redesign the critical flows — landing pages, funnels, checkout — to convert more of your existing traffic.',
    tags:    ['UX Audit', 'A/B Testing', 'Analytics', 'Landing Pages'],
    image:   'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=900&auto=format&fit=crop&q=80',
  },
]

// ─── Work / Portfolio ─────────────────────────────────────────────────────────
export interface WorkItem {
  id: string
  title: string
  category: string
  tags: string[]
  year: string
  gradientFrom: string
  gradientTo: string
  accentColor: string
  image: string
}

export const WORK: WorkItem[] = [
  {
    id: 'arabella',
    title: 'Arabella',
    category: 'Brand Identity',
    tags: ['Logo Design', 'Style Guide', 'Visual Identity', 'Figma'],
    year: '2026',
    gradientFrom: '#1a0e08',
    gradientTo: '#3d1f0f',
    accentColor: '#C4876A',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&auto=format&fit=crop&q=80',
  },
  {
    id: 'bdw',
    title: 'BDW',
    category: 'Web Design & Development',
    tags: ['Next.js', 'Tailwind CSS', 'Figma'],
    year: '2026',
    gradientFrom: '#080d17',
    gradientTo: '#0c1f3d',
    accentColor: '#4B7BF5',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1400&auto=format&fit=crop&q=80',
  },
  {
    id: 'payday',
    title: 'Payday Finance',
    category: 'Web Design & Development',
    tags: ['Next.js', 'React', 'TypeScript', 'Figma'],
    year: '2026',
    gradientFrom: '#061209',
    gradientTo: '#0d2e14',
    accentColor: '#22c55e',
    image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=1400&auto=format&fit=crop&q=80',
  },
  {
    id: 'lagosfresh',
    title: 'Lagos Fresh',
    category: 'Mobile App Design',
    tags: ['React Native', 'Expo', 'iOS & Android', 'Figma'],
    year: '2026',
    gradientFrom: '#1f0a00',
    gradientTo: '#3d1a00',
    accentColor: '#f97316',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1400&auto=format&fit=crop&q=80',
  },
  {
    id: 'afara',
    title: 'Afara Health',
    category: 'Web Design & Development',
    tags: ['Next.js', 'Tailwind CSS', 'CMS', 'Figma'],
    year: '2026',
    gradientFrom: '#020b1a',
    gradientTo: '#071a36',
    accentColor: '#60a5fa',
    image: 'https://images.unsplash.com/photo-1576671081837-49000212a370?w=1400&auto=format&fit=crop&q=80',
  },
  {
    id: 'krowdr',
    title: 'Krowdr',
    category: 'Brand Identity',
    tags: ['Logo Design', 'Style Guide', 'Motion', 'Figma'],
    year: '2026',
    gradientFrom: '#100614',
    gradientTo: '#25092e',
    accentColor: '#d946ef',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1400&auto=format&fit=crop&q=80',
  },
]

// ─── Project detail pages ─────────────────────────────────────────────────────
export interface ProjectDetail {
  overview: string
  challenge: string
  services: string[]
}

export const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  arabella: {
    overview:
      'Arabella approached Studio Sabi needing a brand identity that captured elegance and warmth. We built a complete visual system, from mark to motion, giving Arabella a distinctive, memorable presence across every touchpoint.',
    challenge:
      'The brief was clear: luxury without being cold, approachable without being basic. We spent the first two weeks in deep discovery: competitor mapping, audience research, and mood boarding before a single pixel was placed. The result is a brand language that feels timeless.',
    services: [
      'Brand Strategy',
      'Logo Design',
      'Colour System',
      'Typography Selection',
      'Brand Guidelines PDF',
      'Social Media Kit',
      'Business Collateral',
    ],
  },
  bdw: {
    overview:
      'BDW needed a web presence that matched the quality of their work: fast, beautiful, and built to convert. Studio Sabi designed and built a fully custom site from zero to deployment, complete with a CMS so the team can update content without touching code.',
    challenge:
      'The existing site was template-built and slow. Our challenge was to create something that felt premium, performant, and uniquely BDW, while keeping the admin experience simple enough for a non-technical team. We shipped in six weeks.',
    services: [
      'UX Research & Wireframes',
      'UI Design in Figma',
      'Next.js Development',
      'CMS Integration',
      'Performance Optimisation',
      'SEO Setup',
      'Deployment & Handoff',
    ],
  },
  payday: {
    overview:
      'Payday Finance needed a marketing site and web app that communicated trust and ease to a young Nigerian audience. We designed and built a fast, conversion-optimised experience that doubled their sign-up rate within the first month of launch.',
    challenge:
      'Fintech in Nigeria is crowded. The challenge was designing something that felt genuinely different — approachable and modern without losing the credibility that users expect from a financial product. We nailed it with bold typography and a confident, clean layout.',
    services: [
      'Product Strategy',
      'UX Research & Wireframes',
      'UI Design in Figma',
      'Next.js Development',
      'Onboarding Flow Design',
      'Performance Optimisation',
      'Analytics Integration',
    ],
  },
  lagosfresh: {
    overview:
      'Lagos Fresh is a quick-commerce app connecting Lagos residents with fresh produce and groceries. Studio Sabi designed the full mobile experience — from browsing to checkout — with a focus on speed, warmth, and zero friction.',
    challenge:
      'The brief was to make grocery shopping feel exciting, not like a chore. We built a product language around freshness and locality, using warm tones and tactile UI patterns that feel native on both iOS and Android.',
    services: [
      'UX Research & User Testing',
      'Information Architecture',
      'UI Design in Figma',
      'React Native Development',
      'iOS & Android Deployment',
      'Push Notification Design',
      'Handoff & Documentation',
    ],
  },
  afara: {
    overview:
      'Afara Health is a Lagos-based digital health platform connecting patients with licensed healthcare providers. We designed and built their entire web presence, from the marketing site to the patient-facing portal.',
    challenge:
      'Healthcare products need to inspire trust without feeling clinical or cold. Our design system balanced professional credibility with warmth — reassuring users at every step that they are in safe hands.',
    services: [
      'Brand Voice & Positioning',
      'UX Wireframes',
      'UI Design in Figma',
      'Next.js Development',
      'CMS Integration',
      'Accessibility Audit',
      'SEO & Performance',
    ],
  },
  krowdr: {
    overview:
      'Krowdr is a pan-African event discovery and ticketing platform. Studio Sabi developed a bold, energetic brand identity that captures the vibrancy of African nightlife and culture while remaining versatile across digital and physical applications.',
    challenge:
      "Krowdr needed to stand out in a market dominated by generic ticketing platforms. The brand needed to feel African-first without relying on tired clichés. We built a visual system rooted in energy, community, and movement.",
    services: [
      'Brand Strategy',
      'Logo Design',
      'Colour & Typography System',
      'Motion Identity',
      'Brand Guidelines PDF',
      'Social Media Kit',
      'Merch & Print Templates',
    ],
  },
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
export interface Testimonial {
  quote: string
  name: string
  role: string
  company: string
}

export const TESTIMONIAL: Testimonial = {
  quote:
    'Studio Sabi turned our vague idea into a product our users actually love. The attention to detail, the speed, and the general vibes, absolutely top tier. Omo, they sabi their work.',
  name: 'Chidi Okonkwo',
  role: 'Co-founder',
  company: 'Payday Finance',
}

// ─── Brand Palette ────────────────────────────────────────────────────────────
export interface Swatch {
  name:  string
  hex:   string
  textColor?: string        // override for contrast — defaults to cream
  borderOnDark?: boolean   // add a subtle border on the dark bg of the sheet
}

export const PALETTE: Swatch[] = [
  { name: 'Sabi Lime',    hex: '#CAFF47', textColor: '#090909' },
  { name: 'Deep Black',   hex: '#090909', borderOnDark: true },
  { name: 'Studio Dark',  hex: '#111111' },
  { name: 'Warm White',   hex: '#EEECE6', textColor: '#090909' },
  { name: 'Lagos Mist',   hex: '#65655F' },
]

// ─── Logo Usage Variants ──────────────────────────────────────────────────────
export interface LogoVariant {
  id:         string
  label:      string
  bg:         string
  markBg:     string
  markText:   string
  wordColor:  string
}

export const LOGO_VARIANTS: LogoVariant[] = [
  {
    id:        'primary',
    label:     'Primary — On Dark',
    bg:        '#090909',
    markBg:    '#CAFF47',
    markText:  '#090909',
    wordColor: '#EEECE6',
  },
  {
    id:        'reversed',
    label:     'Reversed — On Light',
    bg:        '#EEECE6',
    markBg:    '#090909',
    markText:  '#CAFF47',
    wordColor: '#090909',
  },
  {
    id:        'lime',
    label:     'On Lime',
    bg:        '#CAFF47',
    markBg:    '#090909',
    markText:  '#CAFF47',
    wordColor: '#090909',
  },
]
