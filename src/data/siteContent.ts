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
  phone: '+91 93342 24111',
  phoneHref: 'tel:+919334224111',
  email: 'concierge@weddingcarranchi.in',
  regNote: 'EST. 2002 · 1,400+ WEDDINGS',
  hoursWeekday: 'Mon – Sun: 08:00 – 21:00',
  hoursPeak: 'Peak Lagan Season: 24/7 Dispatch',
  hoursNote: 'Advance showroom viewings at Kanke Road by appointment.',
};

export const MARQUE_ITEMS: MarqueItem[] = [
  { name: 'Vintage Tourer', brandFilter: 'Open-Top Tourer', subtitle: '1934 Crimson & Silver\u00A0Roadster' },
  { name: 'Mercedes-Benz', brandFilter: 'Mercedes-Benz', subtitle: 'E-Class Polar\u00A0White' },
  { name: 'Audi', brandFilter: 'Audi', subtitle: 'A3 Cabriolet\u00A0Misano\u00A0Red' },
  { name: 'Honda', brandFilter: 'Honda', subtitle: 'Civic Taffeta\u00A0White' },
  { name: 'Toyota', brandFilter: 'Toyota', subtitle: 'Innova Crysta\u00A0White' },
];

export const STORY_REEL_FRAMES: StoryReelFrame[] = [
  {
    src: `${BASE}showcase/vintage-open-tourer-red.webp`,
    title: 'Crimson Heritage Baraat',
    subtitle: '1934 Open-Top Tourer · Chanakya BNR',
  },
  {
    src: `${BASE}showcase/mercedes-e-class-white.webp`,
    title: 'Polar White Executive Poise',
    subtitle: 'Mercedes-Benz E-Class · Radisson Blu',
  },
  {
    src: `${BASE}showcase/audi-a3-cabriolet-red.webp`,
    title: 'Open-Sky Evening Theatre',
    subtitle: 'Misano Red A3 Cabriolet · Patratu Valley',
  },
  {
    src: `${BASE}showcase/honda-civic-white.webp`,
    title: 'Crisp Ceremonial Arrivals',
    subtitle: 'Taffeta White Civic · Capitol Hill',
  },
  {
    src: `${BASE}showcase/toyota-innova-crysta-white.webp`,
    title: 'VIP Family & Elder Comfort',
    subtitle: 'Super White Innova Crysta · Kanke Road',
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
    description: 'Heritage driveway choreography for Mercedes-Benz, Audi Cabriolet, and vintage open-top baraats.',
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
    description: 'Matched Mercedes-Benz, Honda Civic, and Toyota Innova Crysta support vehicles coordinated with band timing.',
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
    id: 'story-chanakya-vintage',
    year: '2025',
    title: 'Crimson Chrome Arrival Beneath the Portico',
    venue: 'Chanakya BNR Hotel, Ranchi',
    carName: '1934 Crimson & Silver Open-Top Tourer',
    excerpt:
      'Dressed in fresh crimson roses and ivory satin, our open-top vintage roadster arrived 40 minutes early for Raghav and Ananya’s twilight baraat.',
    image: `${BASE}showcase/vintage-open-tourer-red.webp`,
  },
  {
    id: 'story-patratu-a3',
    year: '2025',
    title: 'Open-Sky Sunset Over the Patratu Ridge',
    venue: 'Patratu Lake Resort',
    carName: 'Audi A3 Cabriolet (Misano Red)',
    excerpt:
      'With the acoustic soft top folded down, the Misano Red A3 Cabriolet glided along Patratu Valley for golden-hour couple portraits.',
    image: `${BASE}showcase/audi-a3-cabriolet-red.webp`,
  },
  {
    id: 'story-radisson-eclass',
    year: '2024',
    title: 'Polar White Poise at Radisson Blu',
    venue: 'Radisson Blu, Ranchi',
    carName: 'Mercedes-Benz E-Class',
    excerpt:
      'Finished in Polar White with fresh orchid bonnet sprays, the W212 E-Class anchored a serene midnight Vidaai from the main portico.',
    image: `${BASE}showcase/mercedes-e-class-white.webp`,
  },
  {
    id: 'story-capitol-civic',
    year: '2024',
    title: 'Crisp Taffeta White Reception Arrival',
    venue: 'Hotel Capitol Hill, Ranchi',
    carName: 'Honda Civic (White)',
    excerpt:
      'Paired with fresh mogra garlands and a uniformed ceremonial driver, our Taffeta White Civic delivered effortless Lalpur-to-Main Road poise.',
    image: `${BASE}showcase/honda-civic-white.webp`,
  },
  {
    id: 'story-kanke-innova',
    year: '2024',
    title: 'VIP Family & Elder Comfort on Kanke Road',
    venue: 'Kanke Road Estates, Ranchi',
    carName: 'Toyota Innova Crysta (White)',
    excerpt:
      'Captain-chair comfort and coordinated airport-to-estate shuttles kept parents and outstation elders fresh through every wedding ritual.',
    image: `${BASE}showcase/toyota-innova-crysta-white.webp`,
  },
];

export const CONVOY_TIERS: ConvoyTier[] = [
  {
    id: 'crimson-heritage-convoy',
    title: 'The Crimson Heritage & Modern Vidaai Pair',
    badge: 'Heritage + Modern AC',
    composition: '1934 Crimson & Silver Open-Top Tourer + Mercedes-Benz E-Class (AC Vidaai)',
    startingRate: '₹1,12,000',
    duration: '6 hrs Vintage / 8 hrs Modern',
    highlights: [
      'Flatbed carrier staging directly to venue gate',
      'Turbaned concours chauffeur + mechanical attendant',
      'Air-conditioned Polar White E-Class ready for midnight vidaai',
      'Paint-safe cotton-tied rose & jasmine drapes',
    ],
    description:
      'Combines open-top 1930s roadster theatre for the baraat entry with effortless modern Mercedes-Benz serenity for the late-night departure.',
  },
  {
    id: 'white-executive-convoy',
    title: 'The White Executive Convoy',
    badge: 'Flagship Formation',
    composition: 'White Mercedes-Benz E-Class + White Honda Civic + White Toyota Innova Crysta',
    startingRate: '₹36,000',
    duration: '8 hrs / 80 km',
    highlights: [
      'Unified ivory orchid & jasmine floral dressing',
      'Dedicated route pilot & planner GPS tracking',
      '30–45 minute early venue porte-cochère staging',
      '7-seater captain-chair comfort for elders & bridal party',
    ],
    description:
      'Our signature all-white formation designed for grand Ranchi baraats at Chanakya BNR, Radisson Blu, and Kanke Road estates.',
  },
  {
    id: 'red-carpet-convertible-duo',
    title: 'The Red-Carpet Convertible Duo',
    badge: 'Open-Top Cinema',
    composition: 'Audi A3 Cabriolet (Misano Red) + Mercedes-Benz E-Class Family Escort',
    startingRate: '₹62,000',
    duration: '8 hrs / 80 km',
    highlights: [
      '18-second power soft top for open-air groom entries',
      'Brushed-silver A-pillar trim & LED signature lighting',
      'Synchronized highway pacing for Patratu Valley shoots',
      'Uniformed ceremonial chauffeurs with umbrella escort',
    ],
    description:
      'Pairs open-top Misano Red convertible drama with Polar White executive family transport across Ranchi venues.',
  },
  {
    id: 'royal-family-escort-trio',
    title: 'The Royal Family Escort Trio',
    badge: 'VIP Guest Suite',
    composition: '3x Super White Toyota Innova Crysta 2.4 Z Synchronized Fleet',
    startingRate: '₹39,000',
    duration: '8 hrs / 80 km',
    highlights: [
      'Birsa Munda Airport tarmac-to-hotel VIP pickups',
      'Plush 2nd-row captain chairs for elders & heavy lehengas',
      'Seamless hotel-to-venue shuttle choreography',
      'Zero-logo discreet ceremonial registration plates',
    ],
    description:
      'Ensures the bridal family and outstation guests move in matched architectural poise across every ritual of the wedding day.',
  },
];

export const EVENT_PACKAGES: EventPackage[] = [
  {
    id: 'baraat-grand-entry',
    title: 'Grand Baraat Entry',
    idealFor: 'Groom Procession & Fireworks Arrivals',
    recommendedCar: '1934 Crimson & Silver Open-Top Tourer or Audi A3 Cabriolet',
    duration: '6 – 8 Hours',
    startingRate: '₹28,000',
    summary:
      'Command the entire avenue with open-top sightlines, chrome grille presence, or convertible theatre timed precisely with band and cold-spark cues.',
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
    recommendedCar: 'Mercedes-Benz E-Class or Honda Civic (White)',
    duration: '8 Hours',
    startingRate: '₹12,000',
    summary:
      'After hours of celebration, transition into acoustic calm, chilled rosewater hospitality, and reclining leather comfort for the journey home.',
    includes: [
      '20-minute complimentary grace period for ceremony delays',
      'Wide-opening rear doors suited for heavy bridal lehengas',
      'Ambient warm cabin lighting & artesian refreshments',
      'Door-to-door uniformed white-glove chauffeur',
    ],
  },
  {
    id: 'pre-wedding-cinema',
    title: 'Pre-Wedding & Haldi Shoots',
    idealFor: 'Kanke Dam, Patratu Valley & Studio Reels',
    recommendedCar: 'Audi A3 Cabriolet (Misano Red) or 1934 Open-Top Tourer',
    duration: '6 – 8 Hours',
    startingRate: '₹28,000',
    summary:
      'Curated silhouettes prepared with show-wax gloss and optional unadorned finishes for cinematographers and golden-hour portraits.',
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
    recommendedCar: 'Toyota Innova Crysta (White) or Mercedes-Benz E-Class',
    duration: '4 – 8 Hours',
    startingRate: '₹14,500',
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
      'Added the Mercedes-Benz E-Class, Audi A3 Cabriolet, Honda Civic, Toyota Innova Crysta, and dedicated dispatch corridors to Jamshedpur, Dhanbad, and Bokaro.',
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
