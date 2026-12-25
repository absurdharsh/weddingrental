import type { CarItem } from '../fleet';

export const mercedesEClassWhite: CarItem = {
  slug: 'mercedes-e-class-white',
  name: 'Mercedes-Benz E-Class',
  category: 'luxury',
  year: '2015',
  chauffeurTier: 'Executive Ceremonial Chauffeur',
  decorStyle: 'Ivory Rose & White Orchid Bonnet Spray',
  locationHub: 'Kanke Road, Ranchi',
  seating: '4 Guests',
  rate: '₹18,000 / 8 hrs',
  baseRateInr: 18000,
  coverage: 'Ranchi, Hatia, Namkum, Patratu Valley',
  plateCode: 'JH 01 WR 2120',
  badgeAccent: 'POLAR WHITE W212',
  reviews: [
    {
      quote:
        'The Polar White E-Class looked timeless outside Radisson Blu Ranchi—our floral bonnet spray popped against the two-slat sport grille.',
      author: 'Rohan & Ananya Verma · Kanke Road',
      rating: 5,
    },
    {
      quote:
        'Spotless cabin, punctual uniformed chauffeur, and a smooth, quiet ride for our daughter’s Vidaai from Chanakya BNR.',
      author: 'Prakash Narayan Sinha · Morabadi',
      rating: 5,
    },
  ],
  trailerQuoteWords: ['POLAR', 'WHITE', 'CEREMONIAL', 'POISE'],
  description:
    'Facelifted W212 Mercedes-Benz E-Class finished in Polar White with panoramic sunroof, LED Intelligent Light System, and the signature two-slat sport grille. Tailored for Ranchi baraat processions, hotel portico arrivals, and serene Vidaai departures.',
  specs: [
    { label: 'Powertrain', value: '2.1L Turbocharged Diesel · 7G-TRONIC' },
    { label: 'Chauffeur', value: 'Uniformed Ceremonial Specialist' },
    { label: 'Garland Decor', value: 'Ivory Rose & White Orchid Bonnet Spray' },
    { label: 'Roof & Grille', value: 'Electric Sunroof & Two-Slat Sport Grille' },
    { label: 'Cabin Amenity', value: 'Artico Tan/Black Lounge & 3-Zone Climate' },
  ],
  highlights: [
    {
      category: 'Preferred Ranchi Venues',
      items: ['Radisson Blu Main Portico', 'Chanakya BNR & Capitol Hill'],
    },
    {
      category: 'Bridal & Groom Comfort',
      items: ['Wide-Opening Rear Doors', 'Plush Acoustic Cabin Isolation'],
    },
    {
      category: 'Baraat & Vidaai Ready',
      items: ['30-Min Early Venue Staging', 'Fresh Floral Ribbon Anchors'],
    },
  ],
  packageBreakdown: {
    baseDurationKm: '8 hrs / 80 km',
    extraHourRateInr: 2500,
    extraKmRateInr: 95,
    fuelIncluded: 'Included within 80 km Ranchi city & Kanke hub limit',
    chauffeurIncluded: 'Uniformed ceremonial chauffeur with protocol & umbrella escort',
    floralDecorOptions: {
      included: 'Fresh ivory rose & white orchid bonnet spray with satin door ribbons',
      customizable: 'Custom marigold-and-jasmine baraat garland or pastel floral theme (at actuals)',
    },
    convoyPackage: {
      title: 'The White Executive Convoy',
      composition: 'White Mercedes-Benz E-Class bridal lead + White Honda Civic & Toyota Innova Crysta family escorts',
      startingRateInr: 36000,
      note: 'Coordinated all-white arrival across Ranchi venues with synchronized route timing.',
    },
  },
  realEvents: [
    {
      id: 'eclass-ev-1',
      title: 'Grand Portico Arrival',
      venue: 'Radisson Blu, Ranchi',
      kind: 'photo',
      src: `${import.meta.env.BASE_URL}showcase/mercedes-e-class-white.webp`,
      caption: 'Polar White W212 E-Class staged for a sunlit bridal portico arrival.',
    },
    {
      id: 'eclass-ev-2',
      title: 'Afternoon Baraat Lineup',
      venue: 'Kanke Road, Ranchi',
      kind: 'photo',
      src: `${import.meta.env.BASE_URL}showcase/mercedes-e-class-white-3.webp`,
      caption: 'Sunroof & two-slat sport grille detailing ready for floral garland dressing.',
    },
    {
      id: 'eclass-ev-3',
      title: 'Chauffeur Drive Reel',
      venue: 'Patratu Valley Approach, Ranchi',
      kind: 'clip',
      src: `${import.meta.env.BASE_URL}videos/mercedes-e-class-white.mp4`,
      caption: 'Smooth chauffeur-driven cruise reel from the Mercedes-Benz cockpit.',
    },
  ],
  carPng: `${import.meta.env.BASE_URL}cars/mercedes-e-class-white.webp`,
  showcaseImg: `${import.meta.env.BASE_URL}showcase/mercedes-e-class-white.webp`,
  galleryImages: [
    `${import.meta.env.BASE_URL}showcase/mercedes-e-class-white.webp`,
    `${import.meta.env.BASE_URL}showcase/mercedes-e-class-white-2.webp`,
    `${import.meta.env.BASE_URL}showcase/mercedes-e-class-white-3.webp`,
  ],
};
