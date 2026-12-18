export interface ReviewQuote {
  quote: string;
  author: string;
  rating: 4.5 | 5;
}

export interface PackageSpec {
  label: string;
  value: string;
}

export interface WeddingHighlight {
  category: string;
  items: string[];
}

export interface FloralDecorOptions {
  included: string;
  customizable: string;
}

export interface ConvoyPackage {
  title: string;
  composition: string;
  startingRateInr: number;
  note: string;
}

export interface PackageBreakdown {
  baseDurationKm: string;
  extraHourRateInr: number;
  extraKmRateInr: number;
  fuelIncluded: string;
  chauffeurIncluded: string;
  floralDecorOptions: FloralDecorOptions;
  convoyPackage: ConvoyPackage;
}

export interface RealEventItem {
  id: string;
  title: string;
  venue: string;
  kind: 'photo' | 'clip';
  src?: string;
  caption: string;
}

export interface CarItem {
  slug: string;
  name: string;
  category: 'luxury' | 'vintage';
  year: string;
  chauffeurTier: string;
  decorStyle: string;
  locationHub: string;
  seating: string;
  rate: string;
  baseRateInr: number;
  coverage: string;
  plateCode: string;
  badgeAccent: string;
  reviews: ReviewQuote[];
  trailerQuoteWords: string[];
  description: string;
  specs: PackageSpec[];
  highlights: WeddingHighlight[];
  packageBreakdown: PackageBreakdown;
  realEvents: RealEventItem[];
  carPng: string;
  showcaseImg: string;
  galleryImages: string[];
}

export type CarSpec = CarItem;

export const LUXURY_CARS: CarItem[] = [
  {
    slug: 'rolls-royce-ghost',
    name: 'Rolls-Royce Ghost',
    category: 'luxury',
    year: '2024',
    chauffeurTier: 'Sovereign White-Glove Chauffeur',
    decorStyle: 'Ivory Phalaenopsis Orchid & Gold Silk',
    locationHub: 'Kanke Road, Ranchi',
    seating: '4 Guests',
    rate: '₹85,000 / 8 hrs',
    baseRateInr: 85000,
    coverage: 'Ranchi, Patratu Valley, Ormanjhi',
    plateCode: 'JH 01 WR 0001',
    badgeAccent: 'SOVEREIGN FLAGSHIP',
    reviews: [
      {
        quote: 'The Starlight headliner and whisper-quiet arrival at Chanakya BNR left every guest breathless.',
        author: 'Aarav & Meera Singhania · Kanke Road',
        rating: 5,
      },
      {
        quote: 'Impeccable white-glove timing for our daughter’s Vidaai from Radisson Blu Ranchi.',
        author: 'Rajeshwar Prasad · Morabadi',
        rating: 5,
      },
    ],
    trailerQuoteWords: ['ARRIVE', 'IN', 'ROYAL', 'SILENCE'],
    description:
      'Hand-finished in English White for Ranchi’s grandest baraat processions and Chanakya BNR receptions. Its Planar Suspension glides effortlessly over Kanke Road and Patratu Valley approaches in absolute acoustic calm.',
    specs: [
      { label: 'Powertrain', value: '6.75L Twin-Turbo V12' },
      { label: 'Chauffeur', value: 'Bespoke Tuxedoed Protocol Lead' },
      { label: 'Garland Decor', value: 'Fresh Thai Orchid & Gold Ribbon' },
      { label: 'Red Carpet', value: '6-Metre Velvet Aisle & Brass Stanchions' },
      { label: 'Cabin Amenity', value: 'Starlight Headliner & Chilled Rosewater' },
    ],
    highlights: [
      {
        category: 'Ranchi Royal Weddings',
        items: ['Chanakya BNR Grand Portico', 'Radisson Blu Main Lawn'],
      },
      {
        category: 'Protocol & Punctuality',
        items: ['30-Min Early Venue Staging', 'Dedicated Route Pilot'],
      },
      {
        category: 'Signature Finish',
        items: ['Coach Doors & Lambswool Mats', 'Zero-Logo Discreet Plates'],
      },
    ],
    packageBreakdown: {
      baseDurationKm: '8 hrs / 80 km',
      extraHourRateInr: 12000,
      extraKmRateInr: 350,
      fuelIncluded: 'Included within 80 km Ranchi city & Kanke hub limit',
      chauffeurIncluded: 'Sovereign white-glove tuxedoed chauffeur (fuel & protocol included)',
      floralDecorOptions: {
        included: 'Fresh ivory phalaenopsis orchid bonnet spray & silk door ribbons',
        customizable: 'Custom floral canopy, monogrammed crest, or matching rose petals via approved florist (at actuals)',
      },
      convoyPackage: {
        title: 'The Royal Baraat Trio',
        composition: 'Rolls-Royce Ghost lead + 2 Mercedes-Maybach / BMW 7 Series escorts',
        startingRateInr: 145000,
        note: 'Coordinated arrival timing, matching ivory floral theme & dedicated route pilot across Ranchi.',
      },
    },
    realEvents: [
      {
        id: 'rrg-ev-1',
        title: 'Evening Baraat Arrival',
        venue: 'Chanakya BNR, Ranchi',
        kind: 'photo',
        src: `${import.meta.env.BASE_URL}showcase/rolls-royce-ghost.jpg`,
        caption: 'English White Ghost staged 40 minutes early beneath the Chanakya BNR portico.',
      },
      {
        id: 'rrg-ev-2',
        title: 'Starlight Vidaai Portrait',
        venue: 'Radisson Blu, Ranchi',
        kind: 'photo',
        caption: 'Client event photo slot — ready for verified Ranchi wedding photography.',
      },
      {
        id: 'rrg-ev-3',
        title: 'Baraat Entry Reel',
        venue: 'Kanke Road, Ranchi',
        kind: 'clip',
        caption: 'Short wedding clip slot — whisper-quiet coach-door arrival reel.',
      },
    ],
    carPng: `${import.meta.env.BASE_URL}cars/rolls-royce-ghost.png`,
    showcaseImg: `${import.meta.env.BASE_URL}showcase/rolls-royce-ghost.jpg`,
    galleryImages: [
      `${import.meta.env.BASE_URL}showcase/rolls-royce-ghost.jpg`,
      `${import.meta.env.BASE_URL}showcase/bentley-flying-spur.jpg`,
      `${import.meta.env.BASE_URL}showcase/mercedes-maybach-s680.jpg`,
    ],
  },
  {
    slug: 'mercedes-maybach-s680',
    name: 'Mercedes-Maybach S680',
    category: 'luxury',
    year: '2024',
    chauffeurTier: 'Executive Ceremonial Chauffeur',
    decorStyle: 'Crimson Rose & Marigold Garland',
    locationHub: 'Morabadi, Ranchi',
    seating: '4 Guests',
    rate: '₹55,000 / 8 hrs',
    baseRateInr: 55000,
    coverage: 'Ranchi, Hatia, Namkum, Patratu',
    plateCode: 'JH 01 WR 0007',
    badgeAccent: 'FIRST-CLASS LOUNGE',
    reviews: [
      {
        quote: 'Reclining executive seats kept the groom’s sherwani pristine all the way to Capitol Hill.',
        author: 'Vikramaditya & Tanya · Bariatu',
        rating: 5,
      },
      {
        quote: 'Smooth power doors and chilled flutes made our Morabadi baraat feel effortless.',
        author: 'Shubham Kejriwal · Lalpur',
        rating: 5,
      },
    ],
    trailerQuoteWords: ['POISE', 'CRAFTED', 'FOR', 'CEREMONY'],
    description:
      'Extended-wheelbase Maybach serenity tailored for long bridal lehengas and ceremonial arrivals across Morabadi and Capitol Hill. Electric comfort doors open with a whisper beneath the porte-cochère.',
    specs: [
      { label: 'Powertrain', value: '6.0L Biturbo V12 4MATIC' },
      { label: 'Chauffeur', value: 'Uniformed Ceremonial Specialist' },
      { label: 'Garland Decor', value: 'Crimson Rose & Gold Tissue Bonnet' },
      { label: 'Red Carpet', value: 'Burgundy Runner & Umbrella Escort' },
      { label: 'Cabin Amenity', value: '43.5° Recliner & Burmester 4D' },
    ],
    highlights: [
      {
        category: 'Preferred Venues',
        items: ['Hotel Capitol Hill', 'Gymkhana Club Ranchi'],
      },
      {
        category: 'Bridal Comfort',
        items: ['Extended Rear Legroom', '4-Zone Fragrance Air Balance'],
      },
      {
        category: 'Baraat Ready',
        items: ['Acoustic Glass Isolation', 'Ambient Gold Cabin Lighting'],
      },
    ],
    packageBreakdown: {
      baseDurationKm: '8 hrs / 80 km',
      extraHourRateInr: 8000,
      extraKmRateInr: 240,
      fuelIncluded: 'Included within 80 km Ranchi city & Patratu approach limit',
      chauffeurIncluded: 'Uniformed executive ceremonial chauffeur with umbrella escort',
      floralDecorOptions: {
        included: 'Crimson rose & marigold garland bonnet accent with gold tissue ribbons',
        customizable: 'Orchid-and-pearl bridal styling or custom colour palette matching lehenga/sherwani',
      },
      convoyPackage: {
        title: 'The Sovereign Family Convoy',
        composition: 'Maybach S680 bridal car + 2 Audi A8 L family sedans',
        startingRateInr: 108000,
        note: 'Ideal for synchronized baraat & VIP family arrivals at Capitol Hill or Morabadi lawns.',
      },
    },
    realEvents: [
      {
        id: 'maybach-ev-1',
        title: 'Ceremonial Portico Arrival',
        venue: 'Hotel Capitol Hill, Ranchi',
        kind: 'photo',
        src: `${import.meta.env.BASE_URL}showcase/mercedes-maybach-s680.jpg`,
        caption: 'First-class rear lounge dressed in crimson rose garlands for a Morabadi baraat.',
      },
      {
        id: 'maybach-ev-2',
        title: 'Bridal Suite Pickup',
        venue: 'Morabadi, Ranchi',
        kind: 'photo',
        caption: 'Client event photo slot — ready for real bridal departure frames.',
      },
      {
        id: 'maybach-ev-3',
        title: 'Night Reception Exit Clip',
        venue: 'Gymkhana Club, Ranchi',
        kind: 'clip',
        caption: 'Short wedding clip slot — ambient cabin & power-door departure reel.',
      },
    ],
    carPng: `${import.meta.env.BASE_URL}cars/mercedes-maybach-s680.png`,
    showcaseImg: `${import.meta.env.BASE_URL}showcase/mercedes-maybach-s680.jpg`,
    galleryImages: [
      `${import.meta.env.BASE_URL}showcase/mercedes-maybach-s680.jpg`,
      `${import.meta.env.BASE_URL}showcase/rolls-royce-ghost.jpg`,
      `${import.meta.env.BASE_URL}showcase/audi-a8-l.jpg`,
    ],
  },
  {
    slug: 'range-rover-autobiography',
    name: 'Range Rover Autobiography',
    category: 'luxury',
    year: '2024',
    chauffeurTier: 'Royal Escort Chauffeur',
    decorStyle: 'White Jasmine & Gold Zari Ribbon',
    locationHub: 'Bariatu, Ranchi',
    seating: '4 Guests',
    rate: '₹48,000 / 8 hrs',
    baseRateInr: 48000,
    coverage: 'Ranchi, Patratu Valley, Netarhat',
    plateCode: 'JH 01 WR 0011',
    badgeAccent: 'SOVEREIGN SUV',
    reviews: [
      {
        quote: 'Commanding presence for our Patratu Valley destination pheras and sunset portraits.',
        author: 'Rohan & Kritika · Bariatu',
        rating: 5,
      },
      {
        quote: 'Tall, regal stance that stood out even amidst a 300-guest baraat.',
        author: 'Ananya Verma · Doranda',
        rating: 4.5,
      },
    ],
    trailerQuoteWords: ['COMMAND', 'EVERY', 'RANCHI', 'HORIZON'],
    description:
      'Pearl-white Autobiography authority built for grand hill-resort weddings in Patratu Valley and sprawling lawns along Ring Road. Air suspension kneels gracefully for effortless bridal entry.',
    specs: [
      { label: 'Powertrain', value: '4.4L Twin-Turbo V8 Mild Hybrid' },
      { label: 'Chauffeur', value: 'Highway & Hill-Route Specialist' },
      { label: 'Garland Decor', value: 'Fresh Jasmine & Gold Satin Trim' },
      { label: 'Red Carpet', value: 'All-Terrain Ceremonial Mat' },
      { label: 'Cabin Amenity', value: 'Executive Class Rear Seating' },
    ],
    highlights: [
      {
        category: 'Destination Routes',
        items: ['Patratu Lake Resort', 'Ormanjhi Farmhouse Estates'],
      },
      {
        category: 'Arrival Stance',
        items: ['Auto-Kneeling Entry', 'Panoramic Glass Roof'],
      },
      {
        category: 'Convoy Presence',
        items: ['Signature LED DRLs', 'Meridian Signature Audio'],
      },
    ],
    packageBreakdown: {
      baseDurationKm: '8 hrs / 80 km',
      extraHourRateInr: 7000,
      extraKmRateInr: 220,
      fuelIncluded: 'Included within 80 km Ranchi, Bariatu & Ring Road limit',
      chauffeurIncluded: 'Royal escort chauffeur trained for hill-resort & highway convoys',
      floralDecorOptions: {
        included: 'Fresh white jasmine strands & gold zari satin ribbon trim',
        customizable: 'Patratu destination botanical bonnet drape or pastel floral handle ties',
      },
      convoyPackage: {
        title: 'The Patratu Valley Estate Convoy',
        composition: 'Range Rover Autobiography lead + 2 BMW 7 Series escorts',
        startingRateInr: 110000,
        note: 'Curated for Patratu Lake Resort & Ormanjhi farmhouse weddings with hill-route timing.',
      },
    },
    realEvents: [
      {
        id: 'rr-ev-1',
        title: 'Destination Hill Approach',
        venue: 'Patratu Lake Resort',
        kind: 'photo',
        src: `${import.meta.env.BASE_URL}showcase/range-rover-autobiography.jpg`,
        caption: 'Pearl-white Autobiography staged for sunset pheras along the Patratu ridge.',
      },
      {
        id: 'rr-ev-2',
        title: 'Baraat Escort Lineup',
        venue: 'Ormanjhi Farmhouse Estates',
        kind: 'photo',
        caption: 'Client event photo slot — ready for verified convoy arrival shots.',
      },
      {
        id: 'rr-ev-3',
        title: 'Ring Road Procession Clip',
        venue: 'Bariatu, Ranchi',
        kind: 'clip',
        caption: 'Short wedding clip slot — rolling sunset convoy video reel.',
      },
    ],
    carPng: `${import.meta.env.BASE_URL}cars/range-rover-autobiography.png`,
    showcaseImg: `${import.meta.env.BASE_URL}showcase/range-rover-autobiography.jpg`,
    galleryImages: [
      `${import.meta.env.BASE_URL}showcase/range-rover-autobiography.jpg`,
      `${import.meta.env.BASE_URL}showcase/bmw-7-series.jpg`,
      `${import.meta.env.BASE_URL}showcase/rolls-royce-ghost.jpg`,
    ],
  },
  {
    slug: 'bmw-7-series',
    name: 'BMW 7 Series',
    category: 'luxury',
    year: '2024',
    chauffeurTier: 'Executive Chauffeur',
    decorStyle: 'Marigold & Champagne Rose Spray',
    locationHub: 'Doranda, Ranchi',
    seating: '4 Guests',
    rate: '₹36,000 / 8 hrs',
    baseRateInr: 36000,
    coverage: 'Ranchi, Hatia, Tupudana, Kanke',
    plateCode: 'JH 01 WR 0021',
    badgeAccent: 'MODERN EXECUTIVE',
    reviews: [
      {
        quote: 'Bronze-gold finish photographed like liquid fire under the Radisson Blu chandeliers.',
        author: 'Siddharth & Pooja · Doranda',
        rating: 5,
      },
      {
        quote: 'Punctual, spotless, and the chauffeur knew every backroad to avoid baraat traffic.',
        author: 'Manish Tiwari · Hinoo',
        rating: 4.5,
      },
    ],
    trailerQuoteWords: ['SCULPTED', 'IN', 'LIQUID', 'BRONZE'],
    description:
      'Finished in warm metallic bronze that echoes Ranchi’s twilight gold, the 7 Series brings contemporary executive poise to Doranda and Hinoo celebrations. Whisper-quiet cabin insulation keeps pre-ceremony nerves calm.',
    specs: [
      { label: 'Powertrain', value: '3.0L TwinPower Turbo Inline-6' },
      { label: 'Chauffeur', value: 'Senior City Protocol Driver' },
      { label: 'Garland Decor', value: 'Champagne Rose & Gold Ribbon' },
      { label: 'Red Carpet', value: 'Curated Entry Runner' },
      { label: 'Cabin Amenity', value: 'Lounge Seating & Sky Lounge Roof' },
    ],
    highlights: [
      {
        category: 'City Coverage',
        items: ['Radisson Blu Ranchi', 'Le Lac Sarovar Portico'],
      },
      {
        category: 'Design Detail',
        items: ['Crystal Headlight Facets', 'Cashmere Wool Upholstery'],
      },
      {
        category: 'Service Standard',
        items: ['Live GPS Share for Planners', 'Bottled Artesian Water'],
      },
    ],
    packageBreakdown: {
      baseDurationKm: '8 hrs / 80 km',
      extraHourRateInr: 5000,
      extraKmRateInr: 160,
      fuelIncluded: 'Included within 80 km Ranchi city limits',
      chauffeurIncluded: 'Senior uniformed city protocol chauffeur with live GPS sharing',
      floralDecorOptions: {
        included: 'Champagne rose & marigold bonnet spray with satin ribbon ties',
        customizable: 'Minimal white orchid trim or themed floral crest for reception exits',
      },
      convoyPackage: {
        title: 'The Executive Baraat Lineup',
        composition: 'BMW 7 Series lead + 2 Audi A8 L escort sedans',
        startingRateInr: 92000,
        note: 'Popular for Radisson Blu & Le Lac Sarovar Portico multi-car family arrivals.',
      },
    },
    realEvents: [
      {
        id: 'bmw7-ev-1',
        title: 'Chandelier Reception Drop',
        venue: 'Radisson Blu, Ranchi',
        kind: 'photo',
        src: `${import.meta.env.BASE_URL}showcase/bmw-7-series.jpg`,
        caption: 'Metallic bronze finish photographed beneath warm evening porte-cochère lights.',
      },
      {
        id: 'bmw7-ev-2',
        title: 'Groom Departure Frame',
        venue: 'Doranda, Ranchi',
        kind: 'photo',
        caption: 'Client event photo slot — ready for verified client wedding photos.',
      },
      {
        id: 'bmw7-ev-3',
        title: 'Sky Lounge Vidaai Clip',
        venue: 'Le Lac Sarovar Portico',
        kind: 'clip',
        caption: 'Short wedding clip slot — illuminated grille & reception exit reel.',
      },
    ],
    carPng: `${import.meta.env.BASE_URL}cars/bmw-7-series.png`,
    showcaseImg: `${import.meta.env.BASE_URL}showcase/bmw-7-series.jpg`,
    galleryImages: [
      `${import.meta.env.BASE_URL}showcase/bmw-7-series.jpg`,
      `${import.meta.env.BASE_URL}showcase/audi-a8-l.jpg`,
      `${import.meta.env.BASE_URL}showcase/mercedes-maybach-s680.jpg`,
    ],
  },
  {
    slug: 'bentley-flying-spur',
    name: 'Bentley Flying Spur',
    category: 'luxury',
    year: '2023',
    chauffeurTier: 'Sovereign White-Glove Chauffeur',
    decorStyle: 'White Tuberose & Antique Gold Ribbon',
    locationHub: 'Kanke Road, Ranchi',
    seating: '4 Guests',
    rate: '₹72,000 / 8 hrs',
    baseRateInr: 72000,
    coverage: 'Ranchi, Patratu, Kanke, Ormanjhi',
    plateCode: 'JH 01 WR 0003',
    badgeAccent: 'BRITISH GRAND TOURER',
    reviews: [
      {
        quote: 'That illuminated Flying B mascot leading the baraat into Chanakya BNR was pure cinema.',
        author: 'Devansh & Rhea · Kanke Road',
        rating: 5,
      },
      {
        quote: 'Hand-stitched leather aroma and effortless W12 grace for our reception exit.',
        author: 'Neha Agarwal · Main Road',
        rating: 5,
      },
    ],
    trailerQuoteWords: ['HANDCRAFTED', 'HERITAGE', 'IN', 'MOTION'],
    description:
      'Silver-mist British coachbuilding with diamond-knurled switchgear and an illuminated Flying B mascot. Reserved for Ranchi couples seeking timeless aristocratic warmth from Kanke Road to Patratu.',
    specs: [
      { label: 'Powertrain', value: '6.0L Twin-Turbo W12' },
      { label: 'Chauffeur', value: 'White-Glove Heritage Specialist' },
      { label: 'Garland Decor', value: 'Tuberose & Antique Gold Silk' },
      { label: 'Red Carpet', value: 'Velvet Runner & Floral Petals' },
      { label: 'Cabin Amenity', value: 'Diamond-Quilted Hide & Veneer' },
    ],
    highlights: [
      {
        category: 'Signature Moments',
        items: ['Illuminated Flying B Hood', 'Rotating Veneer Fascia'],
      },
      {
        category: 'Ranchi Venues',
        items: ['Chanakya BNR Lawn', 'Jade Square Kanke'],
      },
      {
        category: 'White-Glove Care',
        items: ['Pre-Arrival Detail Polish', 'Dedicated Floral Stylist'],
      },
    ],
    packageBreakdown: {
      baseDurationKm: '8 hrs / 80 km',
      extraHourRateInr: 10500,
      extraKmRateInr: 300,
      fuelIncluded: 'Included within 80 km Ranchi city & Kanke hub limit',
      chauffeurIncluded: 'White-glove heritage specialist chauffeur in formal dark suit',
      floralDecorOptions: {
        included: 'White tuberose garland & antique gold silk ribbon accents',
        customizable: 'Bespoke orchid-and-hydrangea styling coordinated with your venue floral theme',
      },
      convoyPackage: {
        title: 'The Grand British Procession',
        composition: 'Bentley Flying Spur lead + 1 Range Rover Autobiography + 1 BMW 7 Series',
        startingRateInr: 142000,
        note: 'Staged 30–45 minutes early with matching antique-gold ribbon dressing.',
      },
    },
    realEvents: [
      {
        id: 'bentley-ev-1',
        title: 'Illuminated Flying B Entry',
        venue: 'Chanakya BNR Lawn',
        kind: 'photo',
        src: `${import.meta.env.BASE_URL}showcase/bentley-flying-spur.jpg`,
        caption: 'Silver-mist Flying Spur leading an intimate royal baraat on Kanke Road.',
      },
      {
        id: 'bentley-ev-2',
        title: 'Veneer Cabin Portrait',
        venue: 'Jade Square, Kanke',
        kind: 'photo',
        caption: 'Client event photo slot — ready for couple cabin portrait submissions.',
      },
      {
        id: 'bentley-ev-3',
        title: 'Grand Driveway Clip',
        venue: 'Kanke Road, Ranchi',
        kind: 'clip',
        caption: 'Short wedding clip slot — slow-motion W12 arrival reel.',
      },
    ],
    carPng: `${import.meta.env.BASE_URL}cars/bentley-flying-spur.png`,
    showcaseImg: `${import.meta.env.BASE_URL}showcase/bentley-flying-spur.jpg`,
    galleryImages: [
      `${import.meta.env.BASE_URL}showcase/bentley-flying-spur.jpg`,
      `${import.meta.env.BASE_URL}showcase/rolls-royce-ghost.jpg`,
      `${import.meta.env.BASE_URL}showcase/bmw-7-series.jpg`,
    ],
  },
  {
    slug: 'audi-a8-l',
    name: 'Audi A8 L',
    category: 'luxury',
    year: '2024',
    chauffeurTier: 'Executive Chauffeur',
    decorStyle: 'Ivory Rose & Gold Organza',
    locationHub: 'Lalpur, Ranchi',
    seating: '4 Guests',
    rate: '₹32,000 / 8 hrs',
    baseRateInr: 32000,
    coverage: 'Ranchi, Lalpur, Bariatu, Namkum',
    plateCode: 'JH 01 WR 0033',
    badgeAccent: 'UNDERSTATED GRACE',
    reviews: [
      {
        quote: 'Sleek silver lines paired beautifully with our pastel-and-gold reception theme.',
        author: 'Kabir & Ishita · Lalpur',
        rating: 5,
      },
      {
        quote: 'Best value flagship sedan in Ranchi — spotless interior and courteous driver.',
        author: 'Prashant Sinha · Morabadi',
        rating: 4.5,
      },
    ],
    trailerQuoteWords: ['PURE', 'ARCHITECTURAL', 'GERMAN', 'CALM'],
    description:
      'Long-wheelbase precision in Florett Silver, ideal for modern reception entrances across Lalpur, Bariatu, and Capitol Hill. Matrix LED choreography announces your arrival with subtle distinction.',
    specs: [
      { label: 'Powertrain', value: '3.0L V6 TFSI Quattro' },
      { label: 'Chauffeur', value: 'Uniformed Executive Driver' },
      { label: 'Garland Decor', value: 'Ivory Rose & Gold Organza' },
      { label: 'Red Carpet', value: 'Ceremonial Entry Mat' },
      { label: 'Cabin Amenity', value: 'Rear Relaxation Footrest' },
    ],
    highlights: [
      {
        category: 'Ideal For',
        items: ['Sangeet & Cocktail Arrivals', 'VIP Family Transfers'],
      },
      {
        category: 'Ranchi Hubs',
        items: ['Capitol Hill', 'Bariatu Banquet Lawns'],
      },
      {
        category: 'Comfort',
        items: ['Predictive Active Suspension', 'Valcona Leather Cabin'],
      },
    ],
    packageBreakdown: {
      baseDurationKm: '8 hrs / 80 km',
      extraHourRateInr: 4500,
      extraKmRateInr: 140,
      fuelIncluded: 'Included within 80 km Ranchi, Lalpur & Bariatu limit',
      chauffeurIncluded: 'Uniformed executive chauffeur trained in reception etiquette',
      floralDecorOptions: {
        included: 'Ivory rose bouquet bonnet accent & gold organza ribbons',
        customizable: 'Soft pastel floral runners or marigold-only traditional styling',
      },
      convoyPackage: {
        title: 'The Reception VIP Fleet',
        composition: '3× Audi A8 L coordinated sedans (or paired with Maybach S680)',
        startingRateInr: 86000,
        note: 'Designed for seamless sangeet, cocktail, and VIP family guest transfers.',
      },
    },
    realEvents: [
      {
        id: 'audi-ev-1',
        title: 'Cocktail Night Arrival',
        venue: 'Capitol Hill, Ranchi',
        kind: 'photo',
        src: `${import.meta.env.BASE_URL}showcase/audi-a8-l.jpg`,
        caption: 'Florett Silver A8 L styled with ivory roses for a pastel reception theme.',
      },
      {
        id: 'audi-ev-2',
        title: 'Family VIP Transfer',
        venue: 'Bariatu Banquet Lawns',
        kind: 'photo',
        caption: 'Client event photo slot — ready for real event photography.',
      },
      {
        id: 'audi-ev-3',
        title: 'Matrix LED Arrival Clip',
        venue: 'Lalpur, Ranchi',
        kind: 'clip',
        caption: 'Short wedding clip slot — evening lighting choreography reel.',
      },
    ],
    carPng: `${import.meta.env.BASE_URL}cars/audi-a8-l.png`,
    showcaseImg: `${import.meta.env.BASE_URL}showcase/audi-a8-l.jpg`,
    galleryImages: [
      `${import.meta.env.BASE_URL}showcase/audi-a8-l.jpg`,
      `${import.meta.env.BASE_URL}showcase/mercedes-maybach-s680.jpg`,
      `${import.meta.env.BASE_URL}showcase/bmw-7-series.jpg`,
    ],
  },
];

export const VINTAGE_CARS: CarItem[] = [
  {
    slug: 'rolls-royce-silver-ghost',
    name: '1923 Rolls-Royce Silver Ghost',
    category: 'vintage',
    year: '1923',
    chauffeurTier: 'Heritage Concours Chauffeur',
    decorStyle: 'Royal Marigold & Brass-Lamp Garland',
    locationHub: 'Kanke Road, Ranchi',
    seating: '4 Guests',
    rate: '₹95,000 / 6 hrs',
    baseRateInr: 95000,
    coverage: 'Ranchi City & Kanke Heritage Estates',
    plateCode: 'JH 01 WR 1923',
    badgeAccent: 'CENTENARY BARAAT',
    reviews: [
      {
        quote: 'Arriving in a 1923 open-canopy Rolls-Royce made our Ranchi baraat feel like a maharaja’s procession.',
        author: 'Yuvraj & Nandini · Kanke Road',
        rating: 5,
      },
      {
        quote: 'Every photographer at Chanakya BNR stopped to capture the brass lamps and spoked wheels.',
        author: 'Saurabh Roy · Morabadi',
        rating: 5,
      },
    ],
    trailerQuoteWords: ['A', 'CENTURY', 'OF', 'MAJESTY'],
    description:
      'Museum-grade open-canopy tourer with wire-spoked wheels, coachwork running boards, and brass headlamps. Restored for royal Ranchi baraat processions where heritage commands the entire avenue.',
    specs: [
      { label: 'Powertrain', value: '7.4L Inline-6 Heritage Tourer' },
      { label: 'Chauffeur', value: 'Turbaned Heritage Concours Driver' },
      { label: 'Garland Decor', value: 'Marigold & Jasmine Brass-Lamp Drape' },
      { label: 'Red Carpet', value: 'Royal Maharaja Procession Runner' },
      { label: 'Transport', value: 'Flatbed Staged to Venue Gate' },
    ],
    highlights: [
      {
        category: 'Heritage Provenance',
        items: ['1920s Coachbuilt Tourer', 'Hand-Polished Brass Trim'],
      },
      {
        category: 'Baraat Theatre',
        items: ['Open Canopy Sightlines', 'Standing Running Boards'],
      },
      {
        category: 'Concierge Care',
        items: ['Dedicated Mechanical Attendant', 'Zero-Heat Idle Cooling'],
      },
    ],
    packageBreakdown: {
      baseDurationKm: '6 hrs / 30 km (Local Baraat & Venue)',
      extraHourRateInr: 14000,
      extraKmRateInr: 450,
      fuelIncluded: 'Included within 30 km local Ranchi limit (flatbed staging quoted transparently out-of-zone)',
      chauffeurIncluded: 'Turbaned heritage concours chauffeur + dedicated mechanical attendant',
      floralDecorOptions: {
        included: 'Royal marigold & jasmine brass-lamp drape with paint-safe cotton ties',
        customizable: 'Heritage rose petal arch or soft ivory silk canopy ties (no adhesive tape on vintage lacquer)',
      },
      convoyPackage: {
        title: 'The Maharaja Centenary Convoy',
        composition: '1923 Rolls-Royce Silver Ghost + Rolls-Royce Ghost (AC vidaai) + 1 escort sedan',
        startingRateInr: 175000,
        note: 'Pairs open-canopy baraat theatre with an air-conditioned modern flagship for the late-night vidaai.',
      },
    },
    realEvents: [
      {
        id: 'rrsg-ev-1',
        title: 'Centenary Baraat Procession',
        venue: 'Kanke Road, Ranchi',
        kind: 'photo',
        src: `${import.meta.env.BASE_URL}showcase/rolls-royce-silver-ghost.jpg`,
        caption: 'Hand-polished brass lamps and open canopy staged via flatbed at the venue gate.',
      },
      {
        id: 'rrsg-ev-2',
        title: 'Portico Heritage Portrait',
        venue: 'Chanakya BNR, Ranchi',
        kind: 'photo',
        caption: 'Client event photo slot — ready for real royal baraat photography.',
      },
      {
        id: 'rrsg-ev-3',
        title: 'Open-Canopy Baraat Clip',
        venue: 'Morabadi, Ranchi',
        kind: 'clip',
        caption: 'Short wedding clip slot — brass-band procession & confetti reel.',
      },
    ],
    carPng: `${import.meta.env.BASE_URL}cars/rolls-royce-silver-ghost.png`,
    showcaseImg: `${import.meta.env.BASE_URL}showcase/rolls-royce-silver-ghost.jpg`,
    galleryImages: [
      `${import.meta.env.BASE_URL}showcase/rolls-royce-silver-ghost.jpg`,
      `${import.meta.env.BASE_URL}showcase/cadillac-eldorado.jpg`,
      `${import.meta.env.BASE_URL}showcase/rolls-royce-ghost.jpg`,
    ],
  },
  {
    slug: 'volkswagen-beetle',
    name: '1967 Volkswagen Beetle',
    category: 'vintage',
    year: '1967',
    chauffeurTier: 'Vintage Heritage Chauffeur',
    decorStyle: 'Baby’s Breath & Pastel Ribbon',
    locationHub: 'Morabadi, Ranchi',
    seating: '3 Guests',
    rate: '₹28,000 / 6 hrs',
    baseRateInr: 28000,
    coverage: 'Ranchi, Morabadi, Lalpur, Kanke',
    plateCode: 'JH 01 WR 1967',
    badgeAccent: 'IVORY SWEETHEART',
    reviews: [
      {
        quote: 'The ivory Beetle was the star of our haldi and pre-wedding shoot by Kanke Dam.',
        author: 'Riya & Siddhant · Morabadi',
        rating: 5,
      },
      {
        quote: 'Charming, photogenic, and effortless to weave through festive Ranchi lanes.',
        author: 'Ankit & Shreya · Lalpur',
        rating: 4.5,
      },
    ],
    trailerQuoteWords: ['TIMELESS', 'CHARM', 'IN', 'IVORY'],
    description:
      'Pearl-ivory classic silhouette beloved for haldi mornings, mehendi entrances, and golden-hour portraits at Kanke Dam. Compact curves and chrome hubcaps radiate effortless vintage romance.',
    specs: [
      { label: 'Powertrain', value: '1.5L Air-Cooled Flat-Four' },
      { label: 'Chauffeur', value: 'Classic Attire Chauffeur' },
      { label: 'Garland Decor', value: 'Baby’s Breath & Satin Bow' },
      { label: 'Red Carpet', value: 'Vintage Floral Step Mat' },
      { label: 'Photo Prop', value: 'Custom "Just Married" Brass Plate' },
    ],
    highlights: [
      {
        category: 'Best Occasions',
        items: ['Haldi & Mehendi Entries', 'Kanke Dam Pre-Wedding Shoots'],
      },
      {
        category: 'Classic Details',
        items: ['Chrome Bumpers & Hubcaps', 'Ivory Leatherette Cabin'],
      },
      {
        category: 'Ranchi Favourite',
        items: ['Most-Requested Vidaai Car', 'Compact Venue Access'],
      },
    ],
    packageBreakdown: {
      baseDurationKm: '6 hrs / 40 km (Local Ranchi)',
      extraHourRateInr: 4000,
      extraKmRateInr: 120,
      fuelIncluded: 'Included within 40 km Ranchi, Morabadi & Kanke limit',
      chauffeurIncluded: 'Classic attire heritage chauffeur familiar with tight venue lanes',
      floralDecorOptions: {
        included: "Baby's breath garland, pastel satin bow & 'Just Married' brass plate",
        customizable: 'Fresh yellow marigold haldi theme or pink carnation photo-shoot styling',
      },
      convoyPackage: {
        title: 'The Haldi & Vidaai Pair',
        composition: '1967 VW Beetle + Audi A8 L family escort',
        startingRateInr: 56000,
        note: 'Built for haldi/mehendi mornings and charming Kanke Dam pre-wedding shoots.',
      },
    },
    realEvents: [
      {
        id: 'beetle-ev-1',
        title: 'Golden-Hour Pre-Wedding',
        venue: 'Kanke Dam, Ranchi',
        kind: 'photo',
        src: `${import.meta.env.BASE_URL}showcase/volkswagen-beetle.jpg`,
        caption: 'Ivory 1967 Beetle paired with baby’s breath ribbons by the lake.',
      },
      {
        id: 'beetle-ev-2',
        title: 'Haldi Morning Entry',
        venue: 'Morabadi, Ranchi',
        kind: 'photo',
        caption: 'Client event photo slot — ready for candid haldi & mehendi photos.',
      },
      {
        id: 'beetle-ev-3',
        title: 'Just Married Vidaai Clip',
        venue: 'Lalpur, Ranchi',
        kind: 'clip',
        caption: 'Short wedding clip slot — confetti-lined vintage send-off reel.',
      },
    ],
    carPng: `${import.meta.env.BASE_URL}cars/volkswagen-beetle.png`,
    showcaseImg: `${import.meta.env.BASE_URL}showcase/volkswagen-beetle.jpg`,
    galleryImages: [
      `${import.meta.env.BASE_URL}showcase/volkswagen-beetle.jpg`,
      `${import.meta.env.BASE_URL}showcase/cadillac-series-62.jpg`,
      `${import.meta.env.BASE_URL}showcase/ford-mustang-1966.jpg`,
    ],
  },
  {
    slug: 'cadillac-eldorado',
    name: '1966 Cadillac Eldorado',
    category: 'vintage',
    year: '1966',
    chauffeurTier: 'Heritage Concours Chauffeur',
    decorStyle: 'Crimson Rose & Gold Tassel',
    locationHub: 'Bariatu, Ranchi',
    seating: '4 Guests',
    rate: '₹62,000 / 6 hrs',
    baseRateInr: 62000,
    coverage: 'Ranchi City & Capitol Hill',
    plateCode: 'JH 01 WR 1966',
    badgeAccent: 'OPEN-TOP BARAAT',
    reviews: [
      {
        quote: 'With the top down and red paint gleaming, our groom’s baraat entry felt like old Hollywood.',
        author: 'Karanveer & Simran · Bariatu',
        rating: 5,
      },
      {
        quote: 'Whitewall tires and chrome fins made every drone shot unforgettable.',
        author: 'Prateek & Aarti · Kanke',
        rating: 5,
      },
    ],
    trailerQuoteWords: ['OPEN', 'SKY', 'CRIMSON', 'GLORY'],
    description:
      'Ruby-crimson open-top American boulevard cruiser with wide whitewall tires and sweeping chrome trim. Designed for dramatic standing-ovation baraat entries under Ranchi’s evening fireworks.',
    specs: [
      { label: 'Powertrain', value: '7.0L V8 Smooth Cruiser' },
      { label: 'Chauffeur', value: 'Formal Vintage Chauffeur' },
      { label: 'Garland Decor', value: 'Crimson Rose & Gold Tassel' },
      { label: 'Red Carpet', value: 'Grand Convertible Entry Runner' },
      { label: 'Roof', value: 'Power-Folding Open-Air Soft Top' },
    ],
    highlights: [
      {
        category: 'Baraat Impact',
        items: ['360° Open-Air Groom View', 'Mirror-Finish Chrome Grille'],
      },
      {
        category: 'Signature Look',
        items: ['Wide Whitewall Tires', 'Ivory Bench Upholstery'],
      },
      {
        category: 'Ranchi Venues',
        items: ['Radisson Blu Portico', 'Capitol Hill Drive'],
      },
    ],
    packageBreakdown: {
      baseDurationKm: '6 hrs / 40 km (Local Ranchi)',
      extraHourRateInr: 9000,
      extraKmRateInr: 260,
      fuelIncluded: 'Included within 40 km Ranchi city & Capitol Hill limit',
      chauffeurIncluded: 'Formal vintage chauffeur experienced with open-top baraat pacing',
      floralDecorOptions: {
        included: 'Crimson rose & gold tassel bonnet ribbon (paint-safe magnetic/tie mounts)',
        customizable: 'White orchid contrast drape or custom monogrammed rear deck ribbon',
      },
      convoyPackage: {
        title: 'The Old-Hollywood Baraat Trio',
        composition: '1966 Cadillac Eldorado open-top + 2 BMW 7 Series escorts',
        startingRateInr: 124000,
        note: 'Ideal for dramatic evening baraat entries with modern AC family support right behind.',
      },
    },
    realEvents: [
      {
        id: 'eldorado-ev-1',
        title: 'Open-Top Fireworks Entry',
        venue: 'Radisson Blu Portico',
        kind: 'photo',
        src: `${import.meta.env.BASE_URL}showcase/cadillac-eldorado.jpg`,
        caption: 'Ruby-crimson convertible with whitewall tires gleaming beneath evening chandeliers.',
      },
      {
        id: 'eldorado-ev-2',
        title: 'Drone Baraat Frame',
        venue: 'Capitol Hill Drive',
        kind: 'photo',
        caption: 'Client event photo slot — ready for aerial open-top baraat shots.',
      },
      {
        id: 'eldorado-ev-3',
        title: 'Chrome Convertible Clip',
        venue: 'Bariatu, Ranchi',
        kind: 'clip',
        caption: 'Short wedding clip slot — cold-spark baraat drive-in reel.',
      },
    ],
    carPng: `${import.meta.env.BASE_URL}cars/cadillac-eldorado.png`,
    showcaseImg: `${import.meta.env.BASE_URL}showcase/cadillac-eldorado.jpg`,
    galleryImages: [
      `${import.meta.env.BASE_URL}showcase/cadillac-eldorado.jpg`,
      `${import.meta.env.BASE_URL}showcase/rolls-royce-silver-ghost.jpg`,
      `${import.meta.env.BASE_URL}showcase/chevrolet-camaro-1968.jpg`,
    ],
  },
  {
    slug: 'cadillac-series-62',
    name: '1956 Cadillac Series 62',
    category: 'vintage',
    year: '1956',
    chauffeurTier: 'Heritage Concours Chauffeur',
    decorStyle: 'Jasmine Strand & Vintage Ivory',
    locationHub: 'Doranda, Ranchi',
    seating: '4 Guests',
    rate: '₹58,000 / 6 hrs',
    baseRateInr: 58000,
    coverage: 'Ranchi, Doranda, Hinoo, Morabadi',
    plateCode: 'JH 01 WR 1956',
    badgeAccent: 'JET-AGE TAILFINS',
    reviews: [
      {
        quote: 'The turquoise paint and towering chrome fins were an instant conversation starter at Doranda Club.',
        author: 'Nikhil & Shweta · Doranda',
        rating: 5,
      },
      {
        quote: 'Spacious rear bench easily accommodated a heavy bridal lehenga.',
        author: 'Pallavi Mishra · Bariatu',
        rating: 4.5,
      },
    ],
    trailerQuoteWords: ['CHROME', 'FINS', 'GOLDEN', 'ERA'],
    description:
      'Celeste-turquoise 1950s sculpture featuring iconic Dagmar bumpers, wraparound windshield, and jet-age tailfins. Brings unmistakable mid-century glamour to Doranda and Morabadi receptions.',
    specs: [
      { label: 'Powertrain', value: '6.0L V8 Hydra-Matic' },
      { label: 'Chauffeur', value: 'Vintage Protocol Specialist' },
      { label: 'Garland Decor', value: 'White Jasmine & Ivory Satin' },
      { label: 'Red Carpet', value: 'Classic Velvet Step Runner' },
      { label: 'Cabin', value: 'Two-Tone Retro Bench Seating' },
    ],
    highlights: [
      {
        category: 'Collector Specs',
        items: ['1956 Jet-Age Tailfins', 'Wraparound Panoramic Glass'],
      },
      {
        category: 'Editorial Appeal',
        items: ['Pastel Turquoise Coachwork', 'Whitewall Bias-Ply Tires'],
      },
      {
        category: 'Service',
        items: ['Climate-Checked Staging', 'Backup Support Vehicle'],
      },
    ],
    packageBreakdown: {
      baseDurationKm: '6 hrs / 40 km (Local Ranchi)',
      extraHourRateInr: 8500,
      extraKmRateInr: 240,
      fuelIncluded: 'Included within 40 km Ranchi, Doranda & Morabadi limit',
      chauffeurIncluded: 'Vintage protocol specialist chauffeur with formal uniform',
      floralDecorOptions: {
        included: 'White jasmine strand & vintage ivory satin ribbon dressing',
        customizable: 'Pastel rose & eucalyptus accents tailored to turquoise coachwork',
      },
      convoyPackage: {
        title: 'The Golden-Era Reception Pair',
        composition: '1956 Cadillac Series 62 + 1966 Cadillac Eldorado (or modern Maybach S680)',
        startingRateInr: 108000,
        note: 'Includes backup climate-controlled staging vehicle on standby.',
      },
    },
    realEvents: [
      {
        id: 'cad62-ev-1',
        title: 'Mid-Century Club Arrival',
        venue: 'Doranda Club, Ranchi',
        kind: 'photo',
        src: `${import.meta.env.BASE_URL}showcase/cadillac-series-62.jpg`,
        caption: 'Celeste-turquoise tailfins framed by ivory jasmine garlands.',
      },
      {
        id: 'cad62-ev-2',
        title: 'Bridal Lehenga Cabin Shot',
        venue: 'Morabadi, Ranchi',
        kind: 'photo',
        caption: 'Client event photo slot — ready for verified reception photography.',
      },
      {
        id: 'cad62-ev-3',
        title: 'Tailfin Sunset Roll Clip',
        venue: 'Hinoo, Ranchi',
        kind: 'clip',
        caption: 'Short wedding clip slot — classic jet-age silhouette video reel.',
      },
    ],
    carPng: `${import.meta.env.BASE_URL}cars/cadillac-series-62.png`,
    showcaseImg: `${import.meta.env.BASE_URL}showcase/cadillac-series-62.jpg`,
    galleryImages: [
      `${import.meta.env.BASE_URL}showcase/cadillac-series-62.jpg`,
      `${import.meta.env.BASE_URL}showcase/cadillac-eldorado.jpg`,
      `${import.meta.env.BASE_URL}showcase/volkswagen-beetle.jpg`,
    ],
  },
  {
    slug: 'ford-mustang-1966',
    name: '1966 Ford Mustang Fastback',
    category: 'vintage',
    year: '1966',
    chauffeurTier: 'Classic Touring Chauffeur',
    decorStyle: 'Gold Silk Ribbon & Deep Red Rose',
    locationHub: 'Kanke Road, Ranchi',
    seating: '3 Guests',
    rate: '₹42,000 / 6 hrs',
    baseRateInr: 42000,
    coverage: 'Ranchi, Patratu Valley, Kanke',
    plateCode: 'JH 01 WR 1966M',
    badgeAccent: 'PONY CAR ICON',
    reviews: [
      {
        quote: 'That deep V8 rumble echoing through Patratu Valley gave our wedding film goosebumps.',
        author: 'Arjun & Tara · Kanke Road',
        rating: 5,
      },
      {
        quote: 'Sleek black fastback silhouette looked razor-sharp against our gold-themed stage.',
        author: 'Harshvardhan · Main Road',
        rating: 5,
      },
    ],
    trailerQuoteWords: ['PURE', 'AMERICAN', 'IRON', 'SOUL'],
    description:
      'Raven-black 1966 Fastback with chrome louvers and an unmistakable V8 soundtrack. A bold choice for Ranchi grooms making a cinematic solo entry or Patratu sunset getaway.',
    specs: [
      { label: 'Powertrain', value: '4.7L 289ci Windsor V8' },
      { label: 'Chauffeur', value: 'Vintage Performance Specialist' },
      { label: 'Garland Decor', value: 'Gold Silk & Deep Red Rose' },
      { label: 'Red Carpet', value: 'Black & Gold Entry Mat' },
      { label: 'Exhaust', value: 'Authentic Dual Chrome Pipes' },
    ],
    highlights: [
      {
        category: 'Cinematography',
        items: ['Fastback Louver Profile', 'Iconic Tri-Bar Pony Grille'],
      },
      {
        category: 'Routes',
        items: ['Patratu Valley Hairpins', 'Kanke Dam Sunset Drive'],
      },
      {
        category: 'Care',
        items: ['Ceramic Show-Wax Finish', 'Dedicated Escort Van'],
      },
    ],
    packageBreakdown: {
      baseDurationKm: '6 hrs / 40 km (Local Ranchi & Kanke)',
      extraHourRateInr: 6500,
      extraKmRateInr: 190,
      fuelIncluded: 'Included within 40 km Ranchi & Kanke Dam route limit',
      chauffeurIncluded: 'Vintage performance specialist chauffeur (strictly chauffeur-driven)',
      floralDecorOptions: {
        included: 'Gold silk ribbon & deep red rose grille accent',
        customizable: 'Minimalist unadorned show-wax look for cinematic pre-wedding reels',
      },
      convoyPackage: {
        title: 'The Classic Muscle Duo',
        composition: '1966 Ford Mustang Fastback + 1968 Chevrolet Camaro SS',
        startingRateInr: 82000,
        note: 'Synchronized V8 groom-and-brothers entrance for sangeet & baraat nights.',
      },
    },
    realEvents: [
      {
        id: 'mustang-ev-1',
        title: 'Fastback Sunset Shoot',
        venue: 'Patratu Valley Hairpins',
        kind: 'photo',
        src: `${import.meta.env.BASE_URL}showcase/ford-mustang-1966.jpg`,
        caption: 'Raven-black 1966 Fastback waxed to mirror depth for golden-hour portraits.',
      },
      {
        id: 'mustang-ev-2',
        title: 'Groom Solo Entry Frame',
        venue: 'Kanke Road, Ranchi',
        kind: 'photo',
        caption: 'Client event photo slot — ready for sangeet & groom entry photos.',
      },
      {
        id: 'mustang-ev-3',
        title: 'V8 Exhaust Soundtrack Clip',
        venue: 'Kanke Dam, Ranchi',
        kind: 'clip',
        caption: 'Short wedding clip slot — authentic 289ci V8 cinematic audio reel.',
      },
    ],
    carPng: `${import.meta.env.BASE_URL}cars/ford-mustang-1966.png`,
    showcaseImg: `${import.meta.env.BASE_URL}showcase/ford-mustang-1966.jpg`,
    galleryImages: [
      `${import.meta.env.BASE_URL}showcase/ford-mustang-1966.jpg`,
      `${import.meta.env.BASE_URL}showcase/chevrolet-camaro-1968.jpg`,
      `${import.meta.env.BASE_URL}showcase/volkswagen-beetle.jpg`,
    ],
  },
  {
    slug: 'chevrolet-camaro-1968',
    name: '1968 Chevrolet Camaro SS',
    category: 'vintage',
    year: '1968',
    chauffeurTier: 'Classic Touring Chauffeur',
    decorStyle: 'Ivory Orchid & Gold Crest Ribbon',
    locationHub: 'Morabadi, Ranchi',
    seating: '3 Guests',
    rate: '₹44,000 / 6 hrs',
    baseRateInr: 44000,
    coverage: 'Ranchi, Morabadi, Ormanjhi',
    plateCode: 'JH 01 WR 1968',
    badgeAccent: 'CRIMSON MUSCLE',
    reviews: [
      {
        quote: 'Flame-red 1968 Camaro SS brought serious charisma to our sangeet night at Gymkhana Club.',
        author: 'Rishabh & Devika · Morabadi',
        rating: 5,
      },
      {
        quote: 'Immaculate restoration — looks and sounds like it rolled out of 1968 yesterday.',
        author: 'Gaurav Sharma · Harmu',
        rating: 4.5,
      },
    ],
    trailerQuoteWords: ['BOLD', 'CRIMSON', 'HERITAGE', 'ROAR'],
    description:
      'Garnet-red 1968 Camaro SS with classic chrome bumpers and rally wheels. Turns sangeet entrances and Ranchi club receptions into unforgettable high-octane theatre.',
    specs: [
      { label: 'Powertrain', value: '5.7L 350ci Small-Block V8' },
      { label: 'Chauffeur', value: 'Classic Touring Specialist' },
      { label: 'Garland Decor', value: 'Ivory Orchid & Gold Crest Ribbon' },
      { label: 'Red Carpet', value: 'Ceremonial Entry Runner' },
      { label: 'Trim', value: 'Super Sport Chrome & Rally Wheels' },
    ],
    highlights: [
      {
        category: 'Sangeet & Baraat',
        items: ['Gymkhana Club Entrance', 'Chanakya BNR Driveway'],
      },
      {
        category: 'Heritage Trim',
        items: ['SS Badged Mesh Grille', 'Chrome Mirror & Bumpers'],
      },
      {
        category: 'Assurance',
        items: ['Pre-Event Mechanical Check', 'On-Site Concierge'],
      },
    ],
    packageBreakdown: {
      baseDurationKm: '6 hrs / 40 km (Local Ranchi)',
      extraHourRateInr: 6500,
      extraKmRateInr: 190,
      fuelIncluded: 'Included within 40 km Ranchi, Morabadi & Ormanjhi approach limit',
      chauffeurIncluded: 'Classic touring specialist chauffeur in formal attire',
      floralDecorOptions: {
        included: 'Ivory orchid & gold crest ribbon across the hood line',
        customizable: 'Sleek crimson-only show finish or subtle white floral door ties',
      },
      convoyPackage: {
        title: 'The Sangeet Heritage Pair',
        composition: '1968 Chevrolet Camaro SS + Range Rover Autobiography escort',
        startingRateInr: 88000,
        note: 'Pairs classic American muscle presence with spacious family comfort.',
      },
    },
    realEvents: [
      {
        id: 'camaro-ev-1',
        title: 'Sangeet Night Theatre',
        venue: 'Gymkhana Club, Ranchi',
        kind: 'photo',
        src: `${import.meta.env.BASE_URL}showcase/chevrolet-camaro-1968.jpg`,
        caption: 'Garnet-red 1968 Camaro SS framed beneath warm club courtyard lights.',
      },
      {
        id: 'camaro-ev-2',
        title: 'Couple Stage Approach',
        venue: 'Chanakya BNR Driveway',
        kind: 'photo',
        caption: 'Client event photo slot — ready for verified wedding photography.',
      },
      {
        id: 'camaro-ev-3',
        title: 'Crimson Muscle Roll-In Clip',
        venue: 'Morabadi, Ranchi',
        kind: 'clip',
        caption: 'Short wedding clip slot — evening SS entrance highlight reel.',
      },
    ],
    carPng: `${import.meta.env.BASE_URL}cars/chevrolet-camaro-1968.png`,
    showcaseImg: `${import.meta.env.BASE_URL}showcase/chevrolet-camaro-1968.jpg`,
    galleryImages: [
      `${import.meta.env.BASE_URL}showcase/chevrolet-camaro-1968.jpg`,
      `${import.meta.env.BASE_URL}showcase/ford-mustang-1966.jpg`,
      `${import.meta.env.BASE_URL}showcase/cadillac-eldorado.jpg`,
    ],
  },
];

export const ALL_CARS: CarItem[] = [...LUXURY_CARS, ...VINTAGE_CARS];

export function getCarBySlug(slug: string): CarItem | undefined {
  return ALL_CARS.find((car) => car.slug === slug);
}

export function getNextCar(slug: string): CarItem {
  const idx = ALL_CARS.findIndex((car) => car.slug === slug);
  if (idx === -1) return ALL_CARS[0];
  return ALL_CARS[(idx + 1) % ALL_CARS.length];
}
