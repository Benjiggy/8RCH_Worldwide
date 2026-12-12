import { MEDIA } from '../config/media';

export const HERO_SLIDES = [
  MEDIA.hero1,
  MEDIA.hero2,
  MEDIA.hero3,
];

export const HOME_SERVICES = [
  {
    num: '01',
    title: 'Cultural Curation & Influencer Architecture',
    description:
      'Intentional tastemaker sourcing, creator alignment, and high-impact campaign orchestration designed for lasting cultural resonance.',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796140307/8arc_16.jpg",
  },
  {
    num: '02',
    title: 'Global Public Relations & Narrative Design',
    description:
      'Editorial strategy, international press narratives, and reputation architecture for brands that command the room.',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796140305/8arc_32.jpg",
  },
  {
    num: '03',
    title: 'Brand Identity & Visual Systems',
    description:
      'Bespoke positioning, sensory identity direction, and tactile design systems that make your brand impossible to forget.',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796138870/8arc_1.png",
  },
  {
    num: '04',
    title: 'Talent & Executive Representation',
    description:
      '360-degree career architecture, blue-chip deal negotiation, and cross-continental cultural placement for icons and founders.',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796140308/8arc_13.jpg",
  },
  {
    num: '05',
    title: 'Experiential Architecture & Galas',
    description:
      'Immersive launches, private salons, architectural pavilions, and sensory brand moments crafted to linger in memory.',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796140305/8arc_39.jpg",
  },
  {
    num: '06',
    title: 'Digital Ecosystems & Cultural Growth',
    description:
      'Full-funnel creative direction, omnichannel storytelling, and audience momentum that converts attention into equity.',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796140308/8arc_12.jpg",
  },
];

export const DETAILED_SERVICES = [
  {
    index: '01',
    title: 'Talent & Executive Representation',
    subtitle: 'Matching visionary talent, creators, and executives with global opportunities that build enduring leverage.',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796140305/8arc_37.jpg",
    capabilities: [
      'Talent Representation',
      'Tastemaker Sourcing',
      'Global Brand Partnerships',
      'Commercial Deal Architecture',
      'Executive & Talent PR',
      'Cross-Border Campaign Support',
      'Digital Presence Curation',
      'Media & Keynote Coaching',
    ],
    linkedProject: 'Featured Case · Kora & Kin Cinema Biennale',
    linkedSlug: 'project-kora-cinema',
  },
  {
    index: '02',
    title: 'Global Public Relations',
    subtitle: 'Amplifying your deepest truth and fortifying brand equity across international and regional press.',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796140304/8arc_40.jpg",
    capabilities: [
      'Crisis & Reputation Architecture',
      'Strategic Communications',
      'Tier-1 Global Media Relations',
      'Perception & Narrative Engineering',
      'Executive Media Training',
      'Stakeholder Communications',
      'Editorial & Press Syndication',
    ],
    linkedProject: 'Featured Case · Maison Velours — Noir & Crimson',
    linkedSlug: 'project-maison-velours',
  },
  {
    index: '03',
    title: 'Brand Identity & Personal Branding',
    subtitle: 'Architectural identity systems that define how modern brands and leaders show up, stand out, and stay ahead.',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796138864/8arc_6.png",
    capabilities: [
      'Brand Strategy & Positioning',
      'Corporate & Founder Identity',
      'Visual & Tactile Systems',
      'Color & Sensory Direction',
      'Brand Equity Audits',
      'Messaging Frameworks',
      'Creative Direction',
      'Thought Leadership Architecture',
    ],
    linkedProject: 'Featured Case · Sovereign Atelier Summit',
    linkedSlug: 'project-sovereign-atelier',
  },
  {
    index: '04',
    title: 'Experiential Architecture & Events',
    subtitle: 'Designing immersive physical worlds, private galas, and cultural moments that bring brands to life.',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796140308/8arc_11.jpg",
    capabilities: [
      'VIP Guest Curation',
      'Spatial & Set Direction',
      'Red Carpet & Press Operations',
      'Sensory Brand Activations',
      'Pavilion & Exhibition Design',
      'Global Launch Publicity',
      'White-Glove Hospitality',
    ],
    linkedProject: 'Featured Case · Aurelia Pavilion — Milan',
    linkedSlug: 'project-aurelia-pavilion',
  },
  {
    index: '05',
    title: 'Digital Ecosystems & Growth',
    subtitle: 'Tailored omnichannel strategies to scale cultural visibility, international reach, and commercial revenue.',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796138870/8arc_1.png",
    capabilities: [
      'Omnichannel Campaign Strategy',
      'Paid Media Amplification',
      'Creator Network Syndication',
      'Editorial Content Production',
      'Community Architecture',
      'Performance Analytics',
      'Search & Cultural Discovery',
    ],
    linkedProject: 'Featured Case · Botanica Obscura Exhibition',
    linkedSlug: 'project-botanica-obscura',
  },
];

export interface ProjectItem {
  slug: string;
  tag: string;
  year: string;
  location: string;
  title: string;
  cardTitle?: string;
  description: string;
  image: string;
  featuredHome?: boolean;
  largeHome?: boolean;
  client: string;
  sector: string;
  campaign: string;
  challenge: string;
  roleParagraphs: string[];
  deliverables: string[];
  results: { value: string; label: string }[];
  gallery: string[];
  pressPhases?: {
    phaseTitle: string;
    items: { outlet: string; headline: string; stats: string; url?: string }[];
  }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'project-maison-velours',
    tag: 'PR · Sensory Brand Launch',
    year: '2026',
    location: 'Paris · Lagos · London',
    title: 'Maison Velours — Noir & Crimson',
    cardTitle: 'Sculpting Desire Through Sensory Storytelling',
    description:
      'A cross-continental luxury fragrance and couture campaign built on chiaroscuro aesthetics, red anthurium botanicals, and high-impact editorial syndication.',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796140305/8arc_33.jpg",
    featuredHome: true,
    largeHome: true,
    client: 'Maison Velours Paris',
    sector: 'Haute Parfumerie & Couture',
    campaign: 'Noir & Crimson — Global Editorial & Tastemaker Rollout',
    challenge:
      'Introduce Maison Velours’ flagship fragrance collection to a new generation of global cultural arbiters across Europe and West Africa.',
    roleParagraphs: [
      '8ARCH architected the complete global narrative, visual direction, and press rollout for the Noir & Crimson collection. Drawing directly from tactile velvet textures, deep burgundy stone, and botanical forms, we unified print, digital, and private salon previews.',
      'The rollout unfolded in three acts: an intimate candlelit preview for 40 international editors, bespoke creator storytelling capsules, and synchronized feature placements across tier-1 fashion and culture publications.',
    ],
    deliverables: [
      'Global narrative & creative direction',
      'Tier-1 editorial syndication across 14 markets',
      'Tastemaker & muse alignment (Paris, Lagos, London)',
      'Bespoke sensory press kits in burgundy velvet & olive brass',
      'Private olfactory salon & exhibition production',
      'Full-funnel social and editorial impact reporting',
    ],
    results: [
      { value: '38.4M', label: 'global editorial reach' },
      { value: '620K', label: 'campaign film views' },
      { value: '48', label: 'international press features' },
    ],
    gallery: [MEDIA.work1, MEDIA.studioFeature],
    pressPhases: [
      {
        phaseTitle: 'Global Unveiling',
        items: [
          {
            outlet: 'Vogue Business & Style',
            headline: 'How Maison Velours & 8ARCH Redefined the Modern Fragrance Launch',
            stats: '4.2M monthly readers · Exclusive Feature',
          },
          {
            outlet: 'Wallpaper* Magazine',
            headline: 'Tactile Luxury: Inside the Noir & Crimson Sensory Salon',
            stats: '2.8M monthly readers · Design Spotlight',
          },
          {
            outlet: 'Dazed & Cultural Press',
            headline: 'The New Botanical Avant-Garde in Global Brand Expression',
            stats: '3.1M followers · 84K engagements',
          },
          {
            outlet: 'Business of Culture Weekly',
            headline: 'Cross-Continental Resonance: Bridging Paris and Lagos',
            stats: '1.5M monthly readers · Cover Story',
          },
        ],
      },
    ],
  },
  {
    slug: 'project-aurelia-pavilion',
    tag: 'Experiential Architecture',
    year: '2026',
    location: 'Milan · Lagos',
    title: 'Aurelia Pavilion',
    cardTitle: 'Monumental Space as Brand Language',
    description:
      'An architectural pavilion in travertine cream and oxidized olive bronze designed to host three days of cultural dialogues and brand exhibitions.',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796140308/8arc_13.jpg",
    featuredHome: true,
    client: 'Aurelia Architectural Collective',
    sector: 'Architecture, Luxury Design & Culture',
    campaign: 'Design Week Pavilion & Global Press Program',
    challenge:
      'Translate Aurelia’s design philosophy into a living physical monument that attracts global architects, collectors, and press.',
    roleParagraphs: [
      'For Aurelia Pavilion, 8ARCH led experiential curation, international media relations, VIP hospitality, and keynote programming across three sold-out days.',
      'Every archway and light transition was choreographed to turn visitor photography into organic global brand expression.',
    ],
    deliverables: [
      'Spatial narrative & exhibition programming',
      'International design press accreditation & tours',
      'VIP collector dinner & twilight symposium',
      'Global digital documentary & press syndication',
    ],
    results: [
      { value: '22.5M', label: 'press & social impressions' },
      { value: '450+', label: 'VIP architects & collectors' },
      { value: '64', label: 'global design publications' },
    ],
    gallery: [MEDIA.work2, MEDIA.hero2],
  },
  {
    slug: 'project-kora-cinema',
    tag: 'PR · Cultural Biennale',
    year: '2026',
    location: 'Lagos · Accra · London',
    title: 'Kora & Kin Cinema Biennale',
    cardTitle: 'Celebrating New Wave Cinema & Sound',
    description:
      'Curating the press narrative, red-carpet architecture, and director spotlights for West Africa’s premier independent cinema showcase.',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796140307/8arc_17.jpg",
    featuredHome: true,
    client: 'Kora & Kin Film Foundation',
    sector: 'Cinema, Arts & Entertainment',
    campaign: 'Biennale Identity, Talent PR & Premiere Operations',
    challenge:
      'Elevate independent contemporary African cinema onto the global awards and festival radar with cohesive storytelling.',
    roleParagraphs: [
      '8ARCH shaped the Biennale’s overarching editorial voice, managed director and actor press junkets, and produced a velvet-draped opening night premiere.',
    ],
    deliverables: [
      'Festival PR strategy & international press office',
      'Director & talent roundtables',
      'Premiere guest curation & red-carpet direction',
      'Digital content studio on-site',
    ],
    results: [
      { value: '29.1M', label: 'campaign reach' },
      { value: '100%', label: 'screening capacity' },
      { value: '55+', label: 'international film reviews' },
    ],
    gallery: [MEDIA.work3, MEDIA.hero3],
  },
  {
    slug: 'project-sovereign-atelier',
    tag: 'Executive Branding · Summit',
    year: '2026',
    location: 'Lagos · Zurich',
    title: 'Sovereign Atelier',
    cardTitle: 'Where Capital Meets Cultural Patronage',
    description:
      'Executive positioning, visual identity, and private summit curation for a pioneering private equity and art patronage house.',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796140306/8arc_31.jpg",
    featuredHome: true,
    client: 'Sovereign Atelier Partners',
    sector: 'Private Equity, Art & Philanthropy',
    campaign: 'Brand Architecture & Annual Principals Forum',
    challenge:
      'Articulate a commanding yet understated identity for a firm operating at the intersection of institutional finance and cultural investment.',
    roleParagraphs: [
      '8ARCH crafted Sovereign Atelier’s complete visual and verbal identity system alongside their invitation-only Principals Summit.',
    ],
    deliverables: [
      'Complete brand architecture & visual identity',
      'Founding partners executive thought leadership',
      'Private summit production & speaker curation',
      'Financial & cultural press relations',
    ],
    results: [
      { value: '19.8M', label: 'tier-1 business reach' },
      { value: '180', label: 'global principals hosted' },
      { value: '32', label: 'financial press profiles' },
    ],
    gallery: [MEDIA.work4, MEDIA.service4],
  },
  {
    slug: 'project-botanica-obscura',
    tag: 'Sensory Exhibition · Growth',
    year: '2025',
    location: 'London · Lagos',
    title: 'Botanica Obscura',
    cardTitle: 'Living Flora as Sculptural Medium',
    description:
      'An immersive nocturnal botanical exhibition pairing rare red anthuriums and moss monoliths with spatial sound and digital storytelling.',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796138866/8arc_10.jpg",
    client: 'Studio Botanica Obscura',
    sector: 'Contemporary Art & Experiential Design',
    campaign: 'Exhibition Launch, Creator Capsules & Ticketing Growth',
    challenge:
      'Turn an avant-garde botanical installation into a viral cultural phenomenon with sold-out timed-entry sessions.',
    roleParagraphs: [
      '8ARCH merged high-art PR with precision digital growth, inviting visual artists, photographers, and cultural commentators into an exclusive midnight preview.',
    ],
    deliverables: [
      'Experiential PR & midnight preview curation',
      'Creator & photographer residency program',
      'Paid & organic digital growth engine',
    ],
    results: [
      { value: '42K', label: 'exhibition visitors' },
      { value: '16.4M', label: 'organic social views' },
      { value: 'Sold Out', label: '6-week run' },
    ],
    gallery: [MEDIA.work5, MEDIA.studioFeature],
  },
  {
    slug: 'project-vanguard-gala',
    tag: 'Talent · Red Carpet Gala',
    year: '2025',
    location: 'Lagos',
    title: 'Vanguard 100 Gala',
    cardTitle: 'The Annual Honors for Cultural Architects',
    description:
      'Full-scale talent curation, red-carpet direction, and global broadcast PR for the Vanguard 100 Honors.',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796140307/8arc_16.jpg",
    client: 'Vanguard Cultural Foundation',
    sector: 'Entertainment, Fashion & Media',
    campaign: 'Gala Production, VIP Curation & Live Media Studio',
    challenge:
      'Unite 100 of the continent’s most influential voices across film, music, fashion, and architecture under one roof.',
    roleParagraphs: [
      'From bespoke invitation monoliths to an on-site editorial portrait studio, 8ARCH engineered every detail of the Vanguard 100 Gala.',
    ],
    deliverables: [
      'Honoree & VIP guest list curation',
      'On-site editorial portrait & interview studio',
      'Global press & broadcast syndication',
    ],
    results: [
      { value: '54M+', label: 'combined global reach' },
      { value: '100', label: 'cultural icons honored' },
      { value: '#1', label: 'cultural night of the year' },
    ],
    gallery: [MEDIA.work6, MEDIA.hero1],
  },
];

export const CLIENT_NAMES = [
  'Maison Velours',
  'Aurelia Milan',
  'Kora & Kin',
  'Sovereign Atelier',
  'Botanica Obscura',
  'Vanguard 100',
  'Atelier N°8',
  'Solstice House',
];

export const MEDIA_PARTNERS = [
  'Wallpaper*',
  'Vogue Business',
  'Architectural Digest',
  'Dazed',
  'Monocle',
  'Financial Times How To Spend It',
  'Business Day',
  'Bella Naija Style',
  'Tech Cabal',
  'Culture Custodian',
  'Nataal Media',
  'Hypebeast',
];

export const PHOTO_SHOWCASE = [
  "https://res.cloudinary.com/viqvinrs/image/upload/v1796140306/8arc_27.jpg",
  "https://res.cloudinary.com/viqvinrs/image/upload/v1796138865/8arc_8.jpg",
  "https://res.cloudinary.com/viqvinrs/image/upload/v1796140306/8arc_25.jpg",
  "https://res.cloudinary.com/viqvinrs/image/upload/v1796140308/8arc_15.jpg",
  "https://res.cloudinary.com/viqvinrs/image/upload/v1796140304/8arc_40.jpg",
  "https://res.cloudinary.com/viqvinrs/image/upload/v1796138865/8arc_5.png",
  "https://res.cloudinary.com/viqvinrs/image/upload/v1796138868/8arc_9.png",
  "https://res.cloudinary.com/viqvinrs/image/upload/v1796140305/8arc_35.jpg",
  "https://res.cloudinary.com/viqvinrs/image/upload/v1796140307/8arc_17.jpg",
  "https://res.cloudinary.com/viqvinrs/image/upload/v1796140308/8arc_11.jpg",
];

export const GALLERY_CATEGORIES: Record<string, { label: string; images: string[] }> = {
  'brand-architecture': {
    label: 'Brand Architecture',
    images: [
      "https://res.cloudinary.com/viqvinrs/image/upload/v1796138867/8arc_4.png",
      "https://res.cloudinary.com/viqvinrs/image/upload/v1796140305/8arc_35.jpg",
      "https://res.cloudinary.com/viqvinrs/image/upload/v1796140305/8arc_32.jpg",
      "https://res.cloudinary.com/viqvinrs/image/upload/v1796140305/8arc_34.jpg",
      "https://res.cloudinary.com/viqvinrs/image/upload/v1796140305/8arc_39.jpg",
      "https://res.cloudinary.com/viqvinrs/image/upload/v1796138568/file_00000000e3e081f48b31ef47ce55bd50_9.png",
    ],
  },
  'experiential-galas': {
    label: 'Experiential & Galas',
    images: [
      MEDIA.hero2,
      MEDIA.service5,
      MEDIA.work2,
      MEDIA.work6,
      MEDIA.work3,
      MEDIA.work5,
    ],
  },
  'editorial-campaigns': {
    label: 'Editorial & Talent',
    images: [
      MEDIA.hero1,
      MEDIA.hero3,
      MEDIA.service1,
      MEDIA.service4,
      MEDIA.team1,
      MEDIA.team3,
    ],
  },
  '8arch-atelier': {
    label: 'Inside 8ARCH Atelier',
    images: [
      MEDIA.team4,
      MEDIA.studioFeature,
      MEDIA.team1,
      MEDIA.team2,
      MEDIA.team3,
      MEDIA.blogCover,
    ],
  },
};

export const STAFF_MEMBERS = [
  {
    name: 'Amara Okafor-Vance',
    role: 'Founder & Chief Brand Architect',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796140305/8arc_36.jpg",
  },
  {
    name: 'Julian Mensah',
    role: 'Head of Cultural Strategy & Global PR',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796140306/8arc_23.jpg",
  },
  {
    name: 'Zainab Al-Mansoor',
    role: 'Executive Director, Experiential Architecture',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796140306/8arc_24.jpg",
  },
  {
    name: 'The 8ARCH Design & Strategy Table',
    role: 'Lagos · London · Paris Collective',
    image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796140306/8arc_29.jpg",
  },
];

export const STAFF_PHOTOS = STAFF_MEMBERS.map((m) => m.image);

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Excavate',
    description:
      'We uncover the cultural tension and core truth behind your ambition to define the territory only your brand can own.',
  },
  {
    num: '02',
    title: 'Architect',
    description:
      'We translate raw strategy into sculptural narratives, sensory identity systems, and high-conviction campaign blueprints.',
  },
  {
    num: '03',
    title: 'Orchestrate',
    description:
      'We align press, tastemakers, spatial experiences, and digital channels with clinical precision and creative audacity.',
  },
  {
    num: '04',
    title: 'Resonate',
    description:
      'We deliver work that commands cultural authority, sparks enduring conversation, and compounds long-term brand equity.',
  },
];

export const BRAND_VALUES = [
  {
    index: '01',
    title: 'Architectural Rigor',
    description:
      'Every narrative, visual identity, and activation is built on a structural foundation designed to withstand cultural noise.',
  },
  {
    index: '02',
    title: 'Sensory Audacity',
    description:
      'We believe brands should be felt before they are explained—through color, texture, space, and unmistakable voice.',
  },
  {
    index: '03',
    title: 'Cultural Sovereignty',
    description:
      'We don’t chase fleeting algorithms. We position our partners at the center of the rooms and conversations that shape taste.',
  },
  {
    index: '04',
    title: 'Enduring Equity',
    description:
      'Our measure of success is not momentary hype, but the lasting commercial and cultural valuation of your name.',
  },
];
