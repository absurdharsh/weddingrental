import type { CarItem } from '../fleet';

export const toyotaInnovaCrystaWhite: CarItem = {
  slug: 'toyota-innova-crysta-white',
  name: 'Toyota Innova Crysta (White)',
  category: 'luxury',
  year: '2024',
  chauffeurTier: 'Executive Family & Baraat Chauffeur',
  decorStyle: 'Pearl Jasmine & Ivory Satin Ribbon',
  locationHub: 'Kanke Road, Ranchi',
  seating: '7 Guests (Captain Seats)',
  rate: '₹14,500 / 8 hrs',
  baseRateInr: 14500,
  coverage: 'Ranchi, Patratu Valley, Ormanjhi, Namkum',
  plateCode: 'JH 01 WR 0240',
  badgeAccent: 'EXECUTIVE BARAAT MPV',
  reviews: [
    {
      quote:
        'Our elders and outstation guests travelled from Birsa Munda Airport to Chanakya BNR in total comfort — spotless Pearl White finish and punctual to the minute.',
      author: 'Anirudh & Shreya Verma · Kanke Road',
      rating: 5,
    },
    {
      quote:
        'Plush captain seats kept everyone fresh through the entire Patratu Valley pre-wedding shoot and evening reception.',
      author: 'Prashant Tiwary · Bariatu',
      rating: 5,
    },
  ],
  trailerQuoteWords: ['GRACE', 'FOR', 'EVERY', 'GUEST'],
  description:
    'Finished in Super White with a bold chrome-slat grille and silver roof rails, our Toyota Innova Crysta 2.4 Z is Ranchi’s most trusted luxury MPV for VIP family transfers, bridal party convoys, and airport-to-venue hospitality.',
  specs: [
    { label: 'Powertrain', value: '2.4L Turbo Diesel · Smooth Highway Torque' },
    { label: 'Seating Layout', value: '7-Seater with 2nd-Row Plush Captain Chairs' },
    { label: 'Chauffeur', value: 'Uniformed Ceremonial Route Specialist' },
    { label: 'Garland Decor', value: 'Fresh Jasmine & Ivory Satin Door Ribbons' },
    { label: 'Cabin Amenity', value: 'Dual-Zone Rear AC, Ambient Cabin & Chilled Water' },
  ],
  highlights: [
    {
      category: 'Ranchi Wedding Hospitality',
      items: ['Birsa Munda Airport VIP Pickups', 'Chanakya BNR & Radisson Blu Convoy Support'],
    },
    {
      category: 'Family Comfort & Space',
      items: ['Wide-Opening Rear Doors for Lehengas', 'Generous Trousseau & Luggage Bay'],
    },
    {
      category: 'Signature Finish',
      items: ['Chrome-Slat Grille & Silver Roof Rails', 'Zero-Clutter Discreet Ceremonial Prep'],
    },
  ],
  packageBreakdown: {
    baseDurationKm: '8 hrs / 80 km',
    extraHourRateInr: 1500,
    extraKmRateInr: 32,
    fuelIncluded: 'Included within 80 km Ranchi city & Kanke hub limit',
    chauffeurIncluded: 'Uniformed executive wedding chauffeur (fuel & highway tolls within Ranchi included)',
    floralDecorOptions: {
      included: 'Fresh pearl jasmine bonnet accent & ivory satin door ribbons',
      customizable: 'Full marigold-rose garland or matching convoy ribbon set via approved florist (at actuals)',
    },
    convoyPackage: {
      title: 'The Royal Family Escort Trio',
      composition: '3x Pearl White Toyota Innova Crysta 2.4 Z synchronized guest & family fleet',
      startingRateInr: 39000,
      note: 'Coordinated airport-to-hotel shuttles and synchronized baraat arrival across Ranchi.',
    },
  },
  realEvents: [
    {
      id: 'ticw-ev-1',
      title: 'VIP Family Convoy Staging',
      venue: 'Chanakya BNR, Ranchi',
      kind: 'photo',
      src: `${import.meta.env.BASE_URL}showcase/toyota-innova-crysta-white.webp`,
      caption: 'Super White Innova Crysta 2.4 Z staged in front-quarter profile for bridal family arrival.',
    },
    {
      id: 'ticw-ev-2',
      title: 'Side-Profile Ceremonial Lineup',
      venue: 'Radisson Blu, Ranchi',
      kind: 'photo',
      src: `${import.meta.env.BASE_URL}showcase/toyota-innova-crysta-white-2.webp`,
      caption: 'Silver roof rails, chrome beltline, and wide rear access ready for grand wedding attire.',
    },
    {
      id: 'ticw-ev-3',
      title: 'Golden-Hour Convoy Rolling Clip',
      venue: 'Patratu Valley & Kanke Road, Ranchi',
      kind: 'clip',
      src: `${import.meta.env.BASE_URL}videos/toyota-innova-crysta-white.mp4`,
      caption: 'Smooth sunset rolling footage showcasing white luxury escort presence en route to the venue.',
    },
  ],
  carPng: `${import.meta.env.BASE_URL}cars/toyota-innova-crysta-white.webp`,
  showcaseImg: `${import.meta.env.BASE_URL}showcase/toyota-innova-crysta-white.webp`,
  galleryImages: [
    `${import.meta.env.BASE_URL}showcase/toyota-innova-crysta-white.webp`,
    `${import.meta.env.BASE_URL}showcase/toyota-innova-crysta-white-2.webp`,
    `${import.meta.env.BASE_URL}showcase/toyota-innova-crysta-white-3.webp`,
  ],
};
