import type { CarItem } from '../fleet';

export const hondaCivicWhite: CarItem = {
  slug: 'honda-civic-white',
  name: 'Honda Civic (White)',
  category: 'luxury',
  year: '2010',
  chauffeurTier: 'Ceremonial Executive Chauffeur',
  decorStyle: 'White Jasmine & Crimson Rose Bonnet Spray',
  locationHub: 'Lalpur, Ranchi',
  seating: '4 Guests',
  rate: '₹12,000 / 8 hrs',
  baseRateInr: 12000,
  coverage: 'Ranchi, Kanke, Doranda, Hatia',
  plateCode: 'JH 01 WR 0808',
  badgeAccent: 'TAFFETA WHITE SUNROOF',
  reviews: [
    {
      quote:
        'The pearl-white Civic looked spotless with fresh mogra garlands for our Lalpur baraat and Tilak ceremony.',
      author: 'Rohit & Ananya Verma · Lalpur',
      rating: 5,
    },
    {
      quote:
        'Smooth i-VTEC ride, chilled cabin, and a punctual uniformed driver who navigated Main Road traffic effortlessly.',
      author: 'Sandeep Tirkey · Doranda',
      rating: 5,
    },
  ],
  trailerQuoteWords: ['CRISP', 'WHITE', 'CIVIC', 'POISE'],
  description:
    'Iconic 8th-generation Honda Civic FD sedan finished in Taffeta White with an electric sunroof, dual-zone climate control, and sweeping aerodynamic silhouette. A refined, approachable luxury sedan for Ranchi baraats, ring ceremonies, and bridal Vidaai convoys.',
  specs: [
    { label: 'Powertrain', value: '1.8L i-VTEC SOHC 16V' },
    { label: 'Chauffeur', value: 'Uniformed Ceremonial Driver' },
    { label: 'Garland Decor', value: 'Fresh Mogra & Crimson Rose Ribbon' },
    { label: 'Roofline', value: 'Electric Tilt & Slide Sunroof' },
    { label: 'Cabin Amenity', value: 'Ivory Leatherette & Dual-Zone AC' },
  ],
  highlights: [
    {
      category: 'Ranchi Ceremonies',
      items: ['Lalpur & Morabadi Baraats', 'Ring Ceremony & Vidaai Escort'],
    },
    {
      category: 'Protocol & Punctuality',
      items: ['30-Min Early Staging', 'Ribbon & Garland Ready'],
    },
    {
      category: 'Signature Finish',
      items: ['Taffeta White Gloss Polish', 'Low-Sill Bridal Entry'],
    },
  ],
  packageBreakdown: {
    baseDurationKm: '8 hrs / 80 km',
    extraHourRateInr: 1500,
    extraKmRateInr: 45,
    fuelIncluded: 'Included within 80 km Ranchi city & Lalpur hub limit',
    chauffeurIncluded: 'Uniformed ceremonial chauffeur (fuel & parking included)',
    floralDecorOptions: {
      included: 'Fresh white jasmine & crimson rose bonnet spray with satin door ribbons',
      customizable: 'Full orchid V-garland & custom couple nameplate via approved florist (at actuals)',
    },
    convoyPackage: {
      title: 'The White Sedan Escort',
      composition: 'White Honda Civic lead + 2 matching white sedans for family & groomsmen',
      startingRateInr: 32000,
      note: 'Coordinated convoy timing, matching floral ribbons & Ranchi venue staging.',
    },
  },
  realEvents: [
    {
      id: 'hcw-ev-1',
      title: 'Sunset Reception Staging',
      venue: 'Capitol Hill, Ranchi',
      kind: 'photo',
      src: `${import.meta.env.BASE_URL}showcase/honda-civic-white.webp`,
      caption: 'Taffeta White 8th-gen Civic FD staged clean for an evening reception arrival.',
    },
    {
      id: 'hcw-ev-2',
      title: 'Baraat Front Profile',
      venue: 'Lalpur, Ranchi',
      kind: 'photo',
      src: `${import.meta.env.BASE_URL}showcase/honda-civic-white-2.webp`,
      caption: 'Crisp front-quarter profile ready for floral bonnet ribbons.',
    },
    {
      id: 'hcw-ev-3',
      title: 'City Procession Reel',
      venue: 'Main Road, Ranchi',
      kind: 'clip',
      src: `${import.meta.env.BASE_URL}videos/honda-civic-white.mp4`,
      caption: 'White sedan cruising smoothly through city avenues for wedding arrival.',
    },
  ],
  carPng: `${import.meta.env.BASE_URL}cars/honda-civic-white.webp`,
  showcaseImg: `${import.meta.env.BASE_URL}showcase/honda-civic-white.webp`,
  galleryImages: [
    `${import.meta.env.BASE_URL}showcase/honda-civic-white.webp`,
    `${import.meta.env.BASE_URL}showcase/honda-civic-white-2.webp`,
    `${import.meta.env.BASE_URL}showcase/honda-civic-white-3.webp`,
    `${import.meta.env.BASE_URL}showcase/honda-civic-white-4.webp`,
  ],
};
