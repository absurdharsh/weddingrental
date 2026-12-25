import type { CarItem } from '../fleet';

export const audiA3CabrioletRed: CarItem = {
  slug: 'audi-a3-cabriolet-red',
  name: 'Audi A3 Cabriolet (Misano Red)',
  category: 'luxury',
  year: '2019',
  chauffeurTier: 'Open-Top Baraat Specialist',
  decorStyle: 'White Baby’s Breath & Crimson Rose Ribbon',
  locationHub: 'Lalpur, Ranchi',
  seating: '4 Guests (2+2 Open-Top)',
  rate: '₹28,000 / 8 hrs',
  baseRateInr: 28000,
  coverage: 'Ranchi, Patratu Valley, Kanke, Morabadi',
  plateCode: 'JH 01 WR 0018',
  badgeAccent: 'OPEN-TOP CABRIOLET',
  reviews: [
    {
      quote: 'With the black soft top folded down, our Patratu Valley pre-wedding shoot and Chanakya BNR baraat entry looked straight out of cinema.',
      author: 'Rohan & Ananya Verma · Lalpur',
      rating: 5,
    },
    {
      quote: 'The Misano Red paint and brushed-silver windshield frame popped against every marigold garland at Morabadi.',
      author: 'Siddharth & Kavya · Kanke Road',
      rating: 5,
    },
  ],
  trailerQuoteWords: ['OPEN', 'SKY', 'CRIMSON', 'ENTRY'],
  description:
    'Finished in Misano Red Pearl Effect with a 2-door silhouette, black acoustic soft top, and signature brushed-silver A-pillar trim. The 8V Audi A3 Cabriolet lowers its roof in 18 seconds at up to 50 km/h—built for open-air groom entries, sunset Vidaai portraits, and Patratu Valley couple drives.',
  specs: [
    { label: 'Powertrain', value: '1.4L TFSI Turbo · 7-Speed S tronic' },
    { label: 'Roof System', value: '18-Sec Acoustic Black Soft Top' },
    { label: 'Exterior Trim', value: 'Misano Red & Brushed-Silver A-Pillar' },
    { label: 'Garland Decor', value: 'White Baby’s Breath & Satin Door Bows' },
    { label: 'Cabin Amenity', value: 'Dual-Zone Climate & Wind Deflector' },
  ],
  highlights: [
    {
      category: 'Open-Top Ceremonies',
      items: ['Baraat Groom Entry', 'Patratu Valley Couple Drive'],
    },
    {
      category: 'Convertible Craft',
      items: ['18-Second Power Soft Top', 'Brushed-Aluminum Windshield Frame'],
    },
    {
      category: 'Photography Ready',
      items: ['Unobstructed 360° Portrait Angles', 'LED Daytime Running Signatures'],
    },
  ],
  packageBreakdown: {
    baseDurationKm: '8 hrs / 80 km',
    extraHourRateInr: 4000,
    extraKmRateInr: 140,
    fuelIncluded: 'Included within 80 km Ranchi city & Patratu Valley corridor',
    chauffeurIncluded: 'Uniformed open-top ceremonial chauffeur with roof-operation protocol',
    floralDecorOptions: {
      included: 'Delicate baby’s breath & crimson rose mirror/door-handle accents (bonnet kept clear for airflow)',
      customizable: 'Custom rear-deck floral trail or monogrammed ribbon crest via partner florist (at actuals)',
    },
    convoyPackage: {
      title: 'The Red-Carpet Convertible Duo',
      composition: 'Audi A3 Cabriolet (Misano Red) + 1 Mercedes-Benz E-Class family escort',
      startingRateInr: 62000,
      note: 'Pairs open-top couple photography with executive family transport across Ranchi venues.',
    },
  },
  realEvents: [
    {
      id: 'a3c-ev-1',
      title: 'Open-Top Baraat Staging',
      venue: 'Chanakya BNR, Ranchi',
      kind: 'photo',
      src: `${import.meta.env.BASE_URL}showcase/audi-a3-cabriolet-red.webp`,
      caption: 'Misano Red Audi A3 Cabriolet staged top-down with brushed-silver A-pillar trim gleaming in afternoon light.',
    },
    {
      id: 'a3c-ev-2',
      title: 'Patratu Valley Sunset Drive',
      venue: 'Patratu Valley, Ranchi',
      kind: 'photo',
      src: `${import.meta.env.BASE_URL}showcase/audi-a3-cabriolet-red-2.webp`,
      caption: 'Rear three-quarter angle along the hill ascent with wind deflector deployed.',
    },
    {
      id: 'a3c-ev-3',
      title: 'Crimson Convertible Arrival Reel',
      venue: 'Radisson Blu, Ranchi',
      kind: 'clip',
      src: `${import.meta.env.BASE_URL}videos/audi-a3-cabriolet-red.mp4`,
      caption: 'Short convertible arrival reel showcasing crimson bodywork and open-top silhouette.',
    },
  ],
  carPng: `${import.meta.env.BASE_URL}cars/audi-a3-cabriolet-red.webp`,
  showcaseImg: `${import.meta.env.BASE_URL}showcase/audi-a3-cabriolet-red.webp`,
  galleryImages: [
    `${import.meta.env.BASE_URL}showcase/audi-a3-cabriolet-red.webp`,
    `${import.meta.env.BASE_URL}showcase/audi-a3-cabriolet-red-2.webp`,
    `${import.meta.env.BASE_URL}showcase/audi-a3-cabriolet-red-3.webp`,
  ],
};
