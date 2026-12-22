import { ALL_CARS, type CarItem } from './fleet';
import { FAQ_ITEMS, SERVICE_COVERAGE } from './policies';
import { CONTACT_INFO as SITE_CONTACT } from './siteContent';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface RouteSeoMeta {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  image?: string;
  noindex?: boolean;
  breadcrumbs?: BreadcrumbItem[];
}

export const SITE_SEO = {
  url: 'https://www.weddingcarrentalranchi.com',
  name: 'Wedding Car Rental Ranchi',
  shortName: 'WCR Ranchi',
  tagline: 'Luxury & Heritage Chauffeur-Driven Wedding Cars in Ranchi',
  phone: SITE_CONTACT.phone,
  telephone: '+919334224111',
  whatsapp: CONTACT_INFO_FALLBACK_WHATSAPP(),
  email: SITE_CONTACT.email,
  foundingYear: '2002',
  priceRange: '₹12,000 – ₹65,000+',
  address: {
    streetAddress: 'Kanke Road',
    addressLocality: 'Ranchi',
    addressRegion: 'JH',
    postalCode: '834008',
    addressCountry: 'IN',
  },
  geo: {
    region: 'IN-JH',
    placename: 'Ranchi',
    latitude: '23.3958',
    longitude: '85.3248',
  },
  defaultImage: 'https://www.weddingcarrentalranchi.com/showcase/vintage-open-tourer-red.jpg',
} as const;

function CONTACT_INFO_FALLBACK_WHATSAPP(): string {
  return '919334224111';
}

export function canonicalUrl(path: string): string {
  if (!path || path === '/') return `${SITE_SEO.url}/`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_SEO.url}${normalized}`;
}

export const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  '/': {
    title: 'Wedding Car Rental Ranchi — Luxury & Vintage Chauffeur Fleet (From ₹12,000)',
    description:
      'Chauffeur-driven luxury & 1934 vintage wedding cars in Ranchi since 2002. Mercedes-Benz E-Class, Audi A3 Cabriolet, Honda Civic & Innova Crysta for Baraat & Vidaai. Call +91 93342 24111.',
    keywords:
      'wedding car rental ranchi, luxury wedding car ranchi, vintage car rental ranchi, baraat car hire ranchi, mercedes wedding car ranchi, audi cabriolet wedding ranchi',
    canonicalPath: '/',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  },
  '/fleet': {
    title: 'Wedding Car Fleet in Ranchi — Mercedes, Audi, Civic & Vintage | WCR Ranchi',
    description:
      'Browse our chauffeur-driven wedding fleet in Ranchi: Mercedes-Benz E-Class (₹18,000), Audi A3 Cabriolet (₹28,000), 1934 Open-Top Tourer (₹65,000), Honda Civic & Innova Crysta.',
    keywords:
      'wedding car fleet ranchi, luxury car hire ranchi price, mercedes e class wedding ranchi, audi a3 cabriolet ranchi, innova crysta wedding ranchi',
    canonicalPath: '/fleet',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Wedding Fleet', path: '/fleet' },
    ],
  },
  '/vintage': {
    title: 'Vintage Wedding Car Rental in Ranchi — 1934 Open-Top Tourer | WCR Ranchi',
    description:
      'Book our 1934 Crimson & Silver Open-Top Tourer for royal Baraat entries and pre-wedding shoots in Ranchi. Flatbed-staged with uniformed chauffeur & floral styling. ₹65,000 / 6 hrs.',
    keywords:
      'vintage wedding car ranchi, 1934 vintage car rental ranchi, open top baraat car ranchi, royal wedding car jharkhand',
    canonicalPath: '/vintage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Vintage Collection', path: '/vintage' },
    ],
  },
  '/convoy': {
    title: 'Wedding Convoy & Baraat Escort Packages in Ranchi | WCR Ranchi',
    description:
      'Coordinated multi-car wedding convoys in Ranchi: Crimson Heritage Convoy, White Executive Convoy, Red Carpet Convertible Duo & Royal Family Escort Trios.',
    keywords:
      'wedding convoy ranchi, baraat car convoy jharkhand, multi car wedding rental ranchi, vip family escort cars ranchi',
    canonicalPath: '/convoy',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Convoy Packages', path: '/convoy' },
    ],
  },
  '/events': {
    title: 'Baraat, Vidaai & Pre-Wedding Car Packages in Ranchi | WCR Ranchi',
    description:
      'Curated chauffeur-driven wedding car packages for Baraat grand entries, Bridal Vidaai, pre-wedding cinema shoots at Patratu Valley, and VIP airport transfers in Ranchi.',
    keywords:
      'baraat car rental ranchi, vidaai car hire ranchi, pre wedding shoot car ranchi, birsa munda airport wedding transfer',
    canonicalPath: '/events',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Events & Occasions', path: '/events' },
    ],
  },
  '/venues': {
    title: 'Ranchi Wedding Venues We Serve — Radisson Blu, Chanakya BNR & Kanke Road',
    description:
      'Seamless porte-cochère & baraat logistics at Radisson Blu Ranchi, Chanakya BNR, Capitol Hill, Kanke Road estates & Morabadi, plus outstation weddings across Jharkhand.',
    keywords:
      'radisson blu ranchi wedding car, chanakya bnr wedding car, kanke road wedding car rental, jharkhand outstation wedding car',
    canonicalPath: '/venues',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Venues & Coverage', path: '/venues' },
    ],
  },
  '/stories': {
    title: 'Real Ranchi Wedding Stories & Baraat Chronicles | WCR Ranchi',
    description:
      'Explore real Ranchi & Patratu Valley wedding dispatches featuring our 1934 Open-Top Tourer, Mercedes-Benz E-Class, Audi A3 Cabriolet, and executive fleet.',
    keywords:
      'ranchi wedding car reviews, real baraat stories ranchi, luxury wedding fleet showcase jharkhand',
    canonicalPath: '/stories',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Wedding Stories', path: '/stories' },
    ],
  },
  '/about': {
    title: 'About Wedding Car Rental Ranchi — Serving Jharkhand Since 2002',
    description:
      'Operating on Kanke Road, Ranchi since 2002 with 1,400+ weddings served. Learn about our standby backup guarantee, paint-safe floral studio & white-glove chauffeurs.',
    keywords:
      'about wedding car rental ranchi, kanke road wedding cars, trusted wedding car hire ranchi',
    canonicalPath: '/about',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
  },
  '/faq': {
    title: 'Wedding Car Rental Ranchi FAQ — Deposits, Overtime, Decor & Chauffeurs',
    description:
      'Answers to common questions on booking deposits, muhurat grace periods, paint-safe floral decoration rules, cancellation policy, and vintage car staging in Ranchi.',
    keywords:
      'wedding car rental faq ranchi, wedding car deposit policy, baraat car decoration rules',
    canonicalPath: '/faq',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ],
  },
  '/contact': {
    title: 'Book Wedding Car in Ranchi — Call +91 93342 24111 | WCR Ranchi',
    description:
      'Reserve your luxury or vintage wedding car in Ranchi. Visit Kanke Road, Ranchi 834008, call +91 93342 24111, or message WhatsApp concierge for instant lagan date availability.',
    keywords:
      'book wedding car ranchi, wedding car rental ranchi phone number, kanke road car rental contact',
    canonicalPath: '/contact',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact & Booking', path: '/contact' },
    ],
  },
  '/legal/terms': {
    title: 'Terms & Booking Policies — Wedding Car Rental Ranchi',
    description: 'Booking deposit, overtime billing, cancellation, and chauffeur terms for Wedding Car Rental Ranchi.',
    keywords: 'wedding car rental terms ranchi, booking policy',
    canonicalPath: '/legal/terms',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms & Policies', path: '/legal/terms' },
    ],
  },
  '/legal/privacy': {
    title: 'Privacy Policy — Wedding Car Rental Ranchi',
    description: 'How Wedding Car Rental Ranchi handles inquiry details, wedding dates, and guest privacy.',
    keywords: 'privacy policy wedding car rental ranchi',
    canonicalPath: '/legal/privacy',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/legal/privacy' },
    ],
  },
  '/legal/consent': {
    title: 'Inquiry Consent — Wedding Car Rental Ranchi',
    description: 'Communication and WhatsApp concierge consent details for Wedding Car Rental Ranchi.',
    keywords: 'inquiry consent wedding car rental ranchi',
    canonicalPath: '/legal/consent',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Inquiry Consent', path: '/legal/consent' },
    ],
  },
  '/legal/sitemap': {
    title: 'HTML Sitemap — Wedding Car Rental Ranchi',
    description: 'Complete directory of wedding car pages, fleet vehicles, convoy packages, and venue guides in Ranchi.',
    keywords: 'sitemap wedding car rental ranchi',
    canonicalPath: '/legal/sitemap',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Sitemap', path: '/legal/sitemap' },
    ],
  },
  '/legal/hours': {
    title: 'Opening Hours & Lagan Dispatch — Wedding Car Rental Ranchi',
    description: 'Showroom appointment hours at Kanke Road, Ranchi and 24/7 peak lagan season dispatch schedule.',
    keywords: 'opening hours wedding car rental ranchi',
    canonicalPath: '/legal/hours',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Opening Hours', path: '/legal/hours' },
    ],
  },
};

export function getCarSeo(car: CarItem): RouteSeoMeta {
  const path = `/car/${car.slug}`;
  return {
    title: `${car.name} Wedding Car Rental in Ranchi (${car.rate}) | WCR Ranchi`,
    description: `Rent ${car.name} with chauffeur & floral styling in Ranchi for ${car.rate}. ${car.seating}, ${car.coverage}. Book now at +91 93342 24111.`,
    keywords: `${car.name.toLowerCase()} wedding car ranchi, ${car.name.toLowerCase()} rental ranchi, wedding car hire ranchi`,
    canonicalPath: path,
    image: `${SITE_SEO.url}/${car.showcaseImg.replace(/^\//, '')}`,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Fleet', path: '/fleet' },
      { name: car.name, path },
    ],
  };
}

export function buildLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['AutoRental', 'LocalBusiness'],
    '@id': `${SITE_SEO.url}/#business`,
    name: SITE_SEO.name,
    url: `${SITE_SEO.url}/`,
    telephone: SITE_SEO.telephone,
    email: SITE_SEO.email,
    foundingDate: SITE_SEO.foundingYear,
    priceRange: SITE_SEO.priceRange,
    currenciesAccepted: 'INR',
    paymentAccepted: 'UPI, Bank Transfer, Cash',
    image: SITE_SEO.defaultImage,
    description:
      'Chauffeur-driven luxury and 1934 heritage vintage wedding car rentals in Ranchi and across Jharkhand since 2002.',
    address: {
      '@type': 'PostalAddress',
      ...SITE_SEO.address,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE_SEO.geo.latitude,
      longitude: SITE_SEO.geo.longitude,
    },
    areaServed: [
      { '@type': 'City', name: 'Ranchi' },
      ...SERVICE_COVERAGE.outstation.map((city) => ({ '@type': 'City', name: city })),
      { '@type': 'State', name: 'Jharkhand' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '08:00',
        closes: '21:00',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Ranchi Wedding Car Fleet',
      itemListElement: ALL_CARS.map((car) => ({
        '@type': 'Offer',
        name: car.name,
        url: canonicalUrl(`/car/${car.slug}`),
        priceCurrency: 'INR',
        price: car.baseRateInr,
        availability: 'https://schema.org/InStock',
      })),
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function buildServiceSchema(params: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: params.name,
    description: params.description,
    url: canonicalUrl(params.path),
    provider: {
      '@id': `${SITE_SEO.url}/#business`,
    },
    areaServed: [
      { '@type': 'City', name: 'Ranchi' },
      ...SERVICE_COVERAGE.outstation.map((city) => ({ '@type': 'City', name: city })),
    ],
  };
}

export function buildCarSchema(car: CarItem) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${car.name} — Chauffeur-Driven Wedding Rental`,
    description: car.description,
    image: `${SITE_SEO.url}/${car.showcaseImg.replace(/^\//, '')}`,
    url: canonicalUrl(`/car/${car.slug}`),
    brand: {
      '@type': 'Brand',
      name: car.name.split(' ')[0],
    },
    offers: {
      '@type': 'Offer',
      url: canonicalUrl(`/car/${car.slug}`),
      priceCurrency: 'INR',
      price: car.baseRateInr,
      availability: 'https://schema.org/InStock',
      areaServed: {
        '@type': 'City',
        name: 'Ranchi',
      },
    },
  };
}

export function buildFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
