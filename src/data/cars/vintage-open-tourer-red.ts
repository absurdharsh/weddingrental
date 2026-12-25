import type { CarItem } from '../fleet';

export const vintageOpenTourerRed: CarItem = {
  slug: 'vintage-open-tourer-red',
  name: '1934 Crimson & Silver Open-Top Tourer',
  category: 'vintage',
  year: '1934',
  chauffeurTier: 'Heritage Concours Chauffeur',
  decorStyle: 'Crimson Rose, Ivory Satin & Brass-Lamp Garland',
  locationHub: 'Kanke Road, Ranchi',
  seating: '3 Guests',
  rate: '₹65,000 / 6 hrs',
  baseRateInr: 65000,
  coverage: 'Ranchi City, Morabadi, Kanke & Patratu Estates',
  plateCode: 'JH 01 WR 1934',
  badgeAccent: 'CRIMSON HERITAGE ROADSTER',
  reviews: [
    {
      quote:
        'The crimson coachwork, chrome radiator grille, and tan convertible top stole every frame of our Chanakya BNR baraat.',
      author: 'Raghav & Ananya Verma · Kanke Road',
      rating: 5,
    },
    {
      quote:
        'Open-top sightlines made the groom’s entry unforgettable, and the wire-spoked wheels looked straight out of a 1930s film.',
      author: 'Devendra Singh · Morabadi',
      rating: 5,
    },
  ],
  trailerQuoteWords: ['CRIMSON', 'CHROME', 'OPEN', 'GRANDEUR'],
  description:
    'Coachbuilt 1930s-era open-top vintage roadster finished in deep crimson red with brushed silver trim, a vertical chrome waterfall grille, whitewall wire-spoked wheels, and a tan folding soft top. Staged via flatbed for grand Ranchi baraat processions and golden-hour couple portraits.',
  specs: [
    { label: 'Powertrain', value: '5.0L Straight-Eight Heritage Tourer' },
    { label: 'Exterior', value: 'Crimson Red & Silver Chrome Trim' },
    { label: 'Soft Top', value: 'Hand-Stitched Tan Canvas Canopy' },
    { label: 'Garland Decor', value: 'Fresh Crimson Rose & Ivory Silk Ribbon' },
    { label: 'Transport', value: 'Flatbed Staged to Venue Portico' },
  ],
  highlights: [
    {
      category: 'Coachwork Presence',
      items: ['Crimson & Chrome Two-Tone Finish', 'Whitewall Wire-Spoked Wheels'],
    },
    {
      category: 'Baraat Theatre',
      items: ['Full Open-Top Canopy Sightlines', 'Dual Brass Trumpet Horns'],
    },
    {
      category: 'Concierge Care',
      items: ['Turbaned Heritage Chauffeur', 'Dedicated Mechanical Attendant'],
    },
  ],
  packageBreakdown: {
    baseDurationKm: '6 hrs / 30 km (Local Baraat & Venue)',
    extraHourRateInr: 10000,
    extraKmRateInr: 350,
    fuelIncluded: 'Included within 30 km local Ranchi limit (flatbed staging quoted transparently out-of-zone)',
    chauffeurIncluded: 'Turbaned heritage concours chauffeur + dedicated mechanical attendant',
    floralDecorOptions: {
      included: 'Fresh crimson rose & marigold grille garland with paint-safe cotton ties',
      customizable: 'Tan-and-ivory silk bonnet ribbons or rose-petal aisle staging (no adhesive tape on lacquer)',
    },
    convoyPackage: {
      title: 'The Crimson Heritage & Modern Vidaai Pair',
      composition: '1934 Crimson & Silver Open-Top Tourer (baraat) + Mercedes-Benz E-Class (AC vidaai)',
      startingRateInr: 112000,
      note: 'Combines open-top vintage baraat drama with whisper-quiet air-conditioned luxury for the late-night vidaai.',
    },
  },
  realEvents: [
    {
      id: 'votr-ev-1',
      title: 'Crimson Roadster Baraat Staging',
      venue: 'Chanakya BNR, Ranchi',
      kind: 'photo',
      src: `${import.meta.env.BASE_URL}showcase/vintage-open-tourer-red.webp`,
      caption: 'Bright crimson body and silver chrome grille staged 40 minutes early beneath the portico.',
    },
    {
      id: 'votr-ev-2',
      title: 'Chrome Grille & Whitewall Detail',
      venue: 'Kanke Road, Ranchi',
      kind: 'photo',
      src: `${import.meta.env.BASE_URL}showcase/vintage-open-tourer-red-2.webp`,
      caption: 'Polished twin headlamps and vintage radiator crest ready for pre-baraat couple portraits.',
    },
    {
      id: 'votr-ev-3',
      title: 'Open-Top Convertible Entry Reel',
      venue: 'Radisson Blu, Ranchi',
      kind: 'clip',
      src: `${import.meta.env.BASE_URL}videos/vintage-open-tourer-red.mp4`,
      caption: 'Rolling open-top red convertible arrival clip for wedding highlight reels.',
    },
  ],
  carPng: `${import.meta.env.BASE_URL}cars/vintage-open-tourer-red.webp`,
  showcaseImg: `${import.meta.env.BASE_URL}showcase/vintage-open-tourer-red.webp`,
  galleryImages: [
    `${import.meta.env.BASE_URL}showcase/vintage-open-tourer-red.webp`,
    `${import.meta.env.BASE_URL}showcase/vintage-open-tourer-red-2.webp`,
    `${import.meta.env.BASE_URL}showcase/vintage-open-tourer-red-3.webp`,
  ],
};
