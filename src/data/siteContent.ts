/* ==========================================================================
   Wedding Car Rental Ranchi — Site Content & Editorial Data
   ========================================================================== */

export interface ContactInfo {
  company: string;
  address: string;
  phone: string;
  phoneHref: string;
  email: string;
  regNote: string;
  hoursWeekday: string;
  hoursPeak: string;
  hoursNote: string;
}

export interface MarqueItem {
  name: string;
  brandFilter: string;
  subtitle: string;
}

export interface StoryReelFrame {
  src: string;
  title: string;
  subtitle: string;
}

export interface VenuePartner {
  name: string;
  category: string;
  description: string;
  slug: string;
}

export interface WeddingStory {
  id: string;
  year: string;
  title: string;
  venue: string;
  carName: string;
  excerpt: string;
  image: string;
}

export interface ConvoyTier {
  id: string;
  title: string;
  badge: string;
  composition: string;
  startingRate: string;
  duration: string;
  highlights: string[];
  description: string;
}

export interface EventPackage {
  id: string;
  title: string;
  idealFor: string;
  recommendedCar: string;
  duration: string;
  startingRate: string;
  summary: string;
  includes: string[];
}

export interface AboutMilestone {
  year: string;
  title: string;
  detail: string;
}

export interface LegalPageContent {
  slug: string;
  title: string;
  updated: string;
  sections: Array<{ heading: string; body: string }>;
}

const BASE = import.meta.env.BASE_URL;

export const CONTACT_INFO: ContactInfo = {
  company: 'WEDDING CAR RENTAL RANCHI',
  address: 'Kanke Road, Ranchi 834008, Jharkhand',
  phone: '+91 98350 00000',
  phoneHref: 'tel:+919835000000',
  email: 'concierge@weddingcarranchi.in',
  regNote: 'EST. 2002 · 1,400+ WEDDINGS',
  hoursWeekday: 'Mon – Sun: 08:00 – 21:00',
  hoursPeak: 'Peak Lagan Season: 24/7 Dispatch',
  hoursNote: 'Advance showroom viewings at Kanke Road by appointment.',
};

export const MARQUE_ITEMS: MarqueItem[] = [
  { name: 'Rolls-Royce', brandFilter: 'Rolls-Royce', subtitle: 'Ghost & 1923 Silver\u00A0Ghost' },
  { name: 'Mercedes-Maybach', brandFilter: 'Maybach', subtitle: 'S680 First-Class\u00A0Lounge' },
  { name: 'Bentley', brandFilter: 'Bentley', subtitle: 'Flying Spur\u00A0W12' },
  { name: 'Range Rover', brandFilter: 'Range Rover', subtitle: 'Autobiography\u00A0LWB' },
  { name: 'BMW', brandFilter: 'BMW', subtitle: '7 Series\u00A0Executive' },
  { name: 'Audi', brandFilter: 'Audi', subtitle: 'A8 L\u00A0Quattro' },
  { name: 'Cadillac', brandFilter: 'Cadillac', subtitle: '1966 Eldorado & 1956 Series\u00A062' },
  { name: 'Ford', brandFilter: 'Ford', subtitle: '1966 Mustang\u00A0Fastback' },
  { name: 'Chevrolet', brandFilter: 'Chevrolet', subtitle: '1968 Camaro\u00A0SS' },
  { name: 'Volkswagen', brandFilter: 'Volkswagen', subtitle: '1967 Ivory\u00A0Beetle' },
];

export const STORY_REEL_FRAMES: StoryReelFrame[] = [
  {
    src: `${BASE}showcase/rolls-royce-ghost.jpg`,
    title: 'Royal Baraat Arrivals',
    subtitle: 'Chanakya BNR & Kanke Road Processions',
  },
  {
    src: `${BASE}showcase/rolls-royce-silver-ghost.jpg`,
    title: '1923 Centenary Heritage',
    subtitle: 'Open-Canopy Tourer · Flatbed Staged',
  },
  {
    src: `${BASE}showcase/mercedes-maybach-s680.jpg`,
    title: 'First-Class Vidaai Calm',
    subtitle: 'Extended Rear Lounge · White-Glove Escort',
  },
  {
    src: `${BASE}showcase/cadillac-eldorado.jpg`,
    title: 'Open-Sky Evening Theatre',
    subtitle: 'Ruby-Crimson Convertible · Capitol Hill Drive',
  },
  {
    src: `${BASE}showcase/bentley-flying-spur.jpg`,
    title: 'Handcrafted British Poise',
    subtitle: 'Illuminated Flying B · Night Receptions',
  },
];

export const VENUES_AND_PARTNERS: VenuePartner[] = [
  {
    name: 'Radisson Blu Ranchi',
    category: 'Preferred Venue',
    description: 'Synchronized porte-cochère staging and valet coordination for 400+ guest receptions.',
    slug: 'radisson-blu-ranchi',
  },
  {
    name: 'Chanakya BNR Hotel',
    category: 'Preferred Venue',
    description: 'Heritage driveway choreography for Rolls-Royce, Bentley, and vintage open-canopy baraats.',
    slug: 'chanakya-bnr-hotel',
  },
  {
    name: 'Capitol Hill',
    category: 'Preferred Venue',
    description: 'Timed evening arrivals beneath the main portico with discreet waiting bays for standby units.',
    slug: 'capitol-hill',
  },
  {
    name: 'Kanke Road Estates',
    category: 'Private Estates',
    description: 'Direct dispatch from our flagship Kanke Road garage to Jade Square and private farmhouse lawns.',
    slug: 'kanke-road-estates',
  },
  {
    name: 'Morabadi Ground',
    category: 'Grand Lawns',
    description: 'Full multi-car convoy pacing and route-pilot escort across Ranchi’s largest wedding venues.',
    slug: 'morabadi-ground',
  },
  {
    name: 'Chauffeur Atelier',
    category: 'Service Division',
    description: 'In-house grooming and ceremonial etiquette academy for tuxedoed and turbaned protocol drivers.',
    slug: 'chauffeur-atelier',
  },
  {
    name: 'Floral & Ribbon Studio',
    category: 'Service Division',
    description: 'Paint-safe orchid, jasmine, and marigold bonnet styling using cotton ties and padded mounts.',
    slug: 'floral-ribbon-studio',
  },
  {
    name: 'Standby Backup Unit',
    category: 'Service Division',
    description: 'Dedicated peak-lagan reserve vehicle stationed in Ranchi so no muhurat window is ever missed.',
    slug: 'standby-backup-unit',
  },
  {
    name: 'Outstation Concierge',
    category: 'Service Division',
    description: 'Transparent highway dispatch and flatbed vintage transport to Jamshedpur, Dhanbad, and Bokaro.',
    slug: 'outstation-concierge',
  },
  {
    name: 'Heritage Restoration',
    category: 'Service Division',
    description: 'Concours-level mechanical care, brass polishing, and pre-event cooling checks for classics.',
    slug: 'heritage-restoration',
  },
  {
    name: 'Baraat Escort Fleet',
    category: 'Service Division',
    description: 'Matched Audi, BMW, and Maybach support sedans coordinated with band and fireworks timing.',
    slug: 'baraat-escort-fleet',
  },
  {
    name: 'VIP Airport Transfers',
    category: 'Service Division',
    description: 'Birsa Munda Airport tarmac-to-hotel pickups for bridal families, dignitaries, and outstation guests.',
    slug: 'vip-airport-transfers',
  },
];

export const WEDDING_STORIES: WeddingStory[] = [
  {
    id: 'story-chanakya-ghost',
    year: '2025',
    title: 'Whisper-Quiet Arrival Beneath the Portico',
    venue: 'Chanakya BNR Hotel, Ranchi',
    carName: 'Rolls-Royce Ghost',
    excerpt:
      'Dressed in fresh ivory phalaenopsis orchids, the English White Ghost arrived 40 minutes early for Aarav and Meera’s twilight baraat.',
    image: `${BASE}showcase/rolls-royce-ghost.jpg`,
  },
  {
    id: 'story-patratu-autobiography',
    year: '2025',
    title: 'Sunset Pheras Over the Patratu Ridge',
    venue: 'Patratu Lake Resort',
    carName: 'Range Rover Autobiography',
    excerpt:
      'Three Range Rover and BMW escorts ascended Patratu Valley in formation, delivering the bridal party ahead of golden hour.',
    image: `${BASE}showcase/range-rover-autobiography.jpg`,
  },
  {
    id: 'story-kanke-silver-ghost',
    year: '2024',
    title: 'A Century of Majesty on Kanke Road',
    venue: 'Kanke Road Estates, Ranchi',
    carName: '1923 Rolls-Royce Silver Ghost',
    excerpt:
      'Flatbed-staged to the estate gate with hand-polished brass lamps, our open-canopy tourer led a 350-guest royal procession.',
    image: `${BASE}showcase/rolls-royce-silver-ghost.jpg`,
  },
  {
    id: 'story-radisson-eldorado',
    year: '2024',
    title: 'Open-Top Fireworks at Radisson Blu',
    venue: 'Radisson Blu, Ranchi',
    carName: '1966 Cadillac Eldorado',
    excerpt:
      'Wide whitewall tires and ruby-crimson lacquer gleamed beneath cold sparks as Karanveer made his standing-ovation groom entry.',
    image: `${BASE}showcase/cadillac-eldorado.jpg`,
  },
  {
    id: 'story-dam-beetle',
    year: '2024',
    title: 'Ivory Morning by Kanke Dam',
    venue: 'Kanke Dam & Morabadi',
    carName: '1967 Volkswagen Beetle',
    excerpt:
      'Paired with baby’s breath ribbons and a brass Just Married plate, our pearl-ivory Beetle anchored an intimate haldi and portrait session.',
    image: `${BASE}showcase/volkswagen-beetle.jpg`,
  },
  {
    id: 'story-capitol-maybach',
    year: '2023',
    title: 'First-Class Serenity for a Midnight Vidaai',
    venue: 'Hotel Capitol Hill, Ranchi',
    carName: 'Mercedes-Maybach S680',
    excerpt:
      'Reclining rear comfort seats and acoustic glass turned the post-ceremony drive from Capitol Hill to Bariatu into pure calm.',
    image: `${BASE}showcase/mercedes-maybach-s680.jpg`,
  },
];

export const CONVOY_TIERS: ConvoyTier[] = [
  {
    id: 'royal-baraat-trio',
    title: 'The Royal Baraat Trio',
    badge: 'Flagship Formation',
    composition: 'Rolls-Royce Ghost + 2 Mercedes-Maybach / BMW 7 Series Escorts',
    startingRate: '₹1,45,000',
    duration: '8 hrs / 80 km',
    highlights: [
      'Unified ivory orchid & gold silk floral dressing',
      'Dedicated route pilot & planner GPS tracking',
      '30–45 minute early venue porte-cochère staging',
      'Standby reserve sedan stationed within Ranchi',
    ],
    description:
      'Our signature multi-car formation designed for grand Ranchi baraats at Chanakya BNR, Radisson Blu, and Kanke Road estates.',
  },
  {
    id: 'maharaja-centenary',
    title: 'The Maharaja Centenary Convoy',
    badge: 'Heritage + Modern AC',
    composition: '1923 Rolls-Royce Silver Ghost + Modern Rolls-Royce Ghost + Escort Sedan',
    startingRate: '₹1,75,000',
    duration: '6 hrs Vintage / 8 hrs Modern',
    highlights: [
      'Flatbed carrier staging directly to venue gate',
      'Turbaned concours chauffeur + mechanical attendant',
      'Air-conditioned modern flagship ready for midnight vidaai',
      'Paint-safe cotton-tied marigold & jasmine drapes',
    ],
    description:
      'Combines century-old open-canopy theatre for the baraat entry with effortless modern V12 serenity for the late-night departure.',
  },
  {
    id: 'patratu-estate-convoy',
    title: 'The Patratu Valley Estate Convoy',
    badge: 'Destination Ready',
    composition: 'Range Rover Autobiography + 2 BMW 7 Series Escorts',
    startingRate: '₹1,10,000',
    duration: '8 hrs / 80 km',
    highlights: [
      'Hill-route specialist chauffeurs familiar with Patratu hairpins',
      'Auto-kneeling SUV entry tailored for heavy bridal attire',
      'Synchronized highway pacing & refreshment provisioning',
      'Custom pastel or traditional floral bonnet accents',
    ],
    description:
      'Built for sprawling farmhouse weddings in Ormanjhi and sunset destination pheras along the Patratu Valley ridge.',
  },
  {
    id: 'sovereign-family-convoy',
    title: 'The Sovereign Family Convoy',
    badge: 'VIP Guest Suite',
    composition: 'Mercedes-Maybach S680 + 2 Audi A8 L Family Sedans',
    startingRate: '₹1,08,000',
    duration: '8 hrs / 80 km',
    highlights: [
      'Uniformed ceremonial chauffeurs with umbrella escort',
      'Extended rear legroom for parents, elders & bridal party',
      'Seamless hotel-to-venue shuttle choreography',
      'Zero-logo discreet ceremonial registration plates',
    ],
    description:
      'Ensures the bride, groom, and immediate elders move in matched architectural poise across every ritual of the wedding day.',
  },
];

export const EVENT_PACKAGES: EventPackage[] = [
  {
    id: 'baraat-grand-entry',
    title: 'Grand Baraat Entry',
    idealFor: 'Groom Procession & Fireworks Arrivals',
    recommendedCar: '1923 Rolls-Royce Silver Ghost or 1966 Cadillac Eldorado',
    duration: '6 Hours',
    startingRate: '₹62,000',
    summary:
      'Command the entire avenue with open-canopy sightlines, brass lamps, or modern flagship gravitas timed precisely with band and cold-spark cues.',
    includes: [
      'Fresh marigold, rose, or orchid bonnet styling',
      'Ceremonial red-carpet step mat & umbrella escort',
      'Pre-event mechanical & cooling inspection',
      'On-site concierge coordinator for venue entry',
    ],
  },
  {
    id: 'bridal-vidaai',
    title: 'Whisper-Quiet Vidaai',
    idealFor: 'Late-Night Bridal Departure',
    recommendedCar: 'Rolls-Royce Ghost or Mercedes-Maybach S680',
    duration: '8 Hours',
    startingRate: '₹55,000',
    summary:
      'After hours of celebration, transition into acoustic calm, chilled rosewater hospitality, and reclining leather comfort for the journey home.',
    includes: [
      '20-minute complimentary grace period for ceremony delays',
      'Extended rear legroom suited for heavy bridal lehengas',
      'Ambient warm cabin lighting & artesian refreshments',
      'Door-to-door uniformed white-glove chauffeur',
    ],
  },
  {
    id: 'pre-wedding-cinema',
    title: 'Pre-Wedding & Haldi Shoots',
    idealFor: 'Kanke Dam, Patratu Valley & Studio Reels',
    recommendedCar: '1967 Volkswagen Beetle or 1966 Ford Mustang Fastback',
    duration: '6 Hours',
    startingRate: '₹28,000',
    summary:
      'Curated vintage silhouettes prepared with show-wax gloss and optional unadorned finishes for cinematographers and golden-hour portraits.',
    includes: [
      'Custom brass "Just Married" or vintage prop plate',
      'Flexible staging stops across Kanke Dam & Morabadi',
      'Paint-safe pastel floral accents on request',
      'Dedicated touring chauffeur for rolling video shots',
    ],
  },
  {
    id: 'vip-airport-corporate',
    title: 'VIP Airport & Executive Protocol',
    idealFor: 'Dignitaries, Family Elders & Corporate Galas',
    recommendedCar: 'Audi A8 L, BMW 7 Series or Range Rover Autobiography',
    duration: '4 – 8 Hours',
    startingRate: '₹32,000',
    summary:
      'Discreet Birsa Munda Airport tarmac-to-hotel transfers and multi-day executive standby for destination wedding guests and corporate hosts.',
    includes: [
      'Real-time flight tracking & meet-and-greet signage',
      'Live GPS link shared with family or event planners',
      'Multi-car fleet uniformity for delegations',
      '24/7 dispatch desk during peak Jharkhand season',
    ],
  },
];

export const ABOUT_MILESTONES: AboutMilestone[] = [
  {
    year: '2002',
    title: 'Founded on Kanke Road',
    detail:
      'Established in Ranchi with two hand-kept ceremonial sedans and a strict promise to arrive 30 minutes before every muhurat.',
  },
  {
    year: '2009',
    title: 'First Heritage Vintage Acquisitions',
    detail:
      'Expanded into concours-restored classics, introducing Ranchi’s first dedicated flatbed-staged wedding vintage service.',
  },
  {
    year: '2016',
    title: 'Chauffeur Protocol Atelier',
    detail:
      'Launched formal in-house grooming, route-pacing, and hotel porte-cochère etiquette training for every driver on our roster.',
  },
  {
    year: '2021',
    title: 'Modern Flagship Fleet & Outstation Desk',
    detail:
      'Added the Rolls-Royce Ghost, Mercedes-Maybach S680, Bentley Flying Spur, and dedicated dispatch corridors to Jamshedpur, Dhanbad, and Bokaro.',
  },
  {
    year: '2026',
    title: '1,400+ Celebrations Served',
    detail:
      'Recognised as Jharkhand’s premier private wedding & heritage chauffeur garage, maintaining a peak-lagan standby backup fleet in Ranchi.',
  },
];

export const LEGAL_PAGES: LegalPageContent[] = [
  {
    slug: 'booking-terms',
    title: 'Booking & Deposit Terms',
    updated: 'January 2026',
    sections: [
      {
        heading: 'Reservations & Deposit',
        body: 'A 30% booking deposit secures your specific vehicle and muhurat window exclusively. The remaining 70% balance is payable 48 hours prior to dispatch via UPI, NEFT/RTGS bank transfer, or approved on-site settlement.',
      },
      {
        heading: 'Overtime & Extra Distance',
        body: 'Base rates cover 8 hours / 80 km for modern luxury vehicles and 6 hours / 30–40 km for heritage vintage classics within Ranchi city limits. A 20-minute grace period is always extended beyond your slot; additional time and kilometres are billed transparently at each vehicle’s published rate.',
      },
      {
        heading: 'Cancellation & Rescheduling',
        body: 'Cancellations 30+ days before the event qualify for a 100% deposit refund. Cancellations 15–29 days prior receive a 50% refund. Within 14 days, deposits are non-refundable as the lagan date is held exclusively. One complimentary reschedule is allowed up to 15 days prior, subject to availability.',
      },
    ],
  },
  {
    slug: 'floral-policy',
    title: 'Paint-Safe Floral & Decor Policy',
    updated: 'January 2026',
    sections: [
      {
        heading: 'Approved Mounting Methods',
        body: 'Our in-house studio and approved external wedding florists must use soft cotton ribbons, satin ties, florist foam collars, or padded non-marring suction mounts exclusively.',
      },
      {
        heading: 'Prohibited Materials',
        body: 'Adhesive tape, cellophane glue, metal wire, floral pins, and wet dye-bleeding garlands are strictly prohibited on all modern clear-coat and vintage lacquer finishes.',
      },
      {
        heading: 'Damage Responsibility',
        body: 'No surcharge is levied for bringing your preferred florist provided they coordinate staging time with our Kanke Road concierge and observe our lacquer-protection guidelines.',
      },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy & Discretion Policy',
    updated: 'January 2026',
    sections: [
      {
        heading: 'Guest & Event Confidentiality',
        body: 'Wedding Car Rental Ranchi collects only the contact details, event dates, and venue coordinates required to execute your booking. We never sell or share client itineraries with third parties.',
      },
      {
        heading: 'Photography & Social Features',
        body: 'Event photographs are featured on our journal or gallery strictly with explicit couple or family consent. Discreet zero-logo ceremonial plates are provided on every dispatch.',
      },
    ],
  },
];
