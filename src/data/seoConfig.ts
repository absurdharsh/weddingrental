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
  logo: 'https://www.weddingcarrentalranchi.com/logo/wcr-icon-512.png',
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
    title: 'Wedding Car Rental Ranchi — Luxury, Vintage & Dulha Car Fleet (From ₹12,000)',
    description:
      'Chauffeur-driven luxury, 1934 vintage & Dulha wedding cars in Ranchi since 2002. Shadi car booking & Baraat gaadi with floral decoration: Mercedes E-Class, Audi A3 Cabriolet, Honda Civic & Innova Crysta. Call +91 93342 24111.',
    keywords:
      'wedding car rental ranchi, luxury wedding car ranchi, vintage car rental ranchi, dulha car booking near me, shadi car booking, baraat gaadi, car decoration for wedding, mercedes wedding car ranchi, audi cabriolet wedding ranchi',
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
    title: 'Vintage Wedding Car Rental Ranchi — 1934 Open-Top Tourer | WCR Ranchi',
    description:
      'Premier Vintage Wedding Car Rental Ranchi featuring our 1934 Crimson & Silver Open-Top Tourer. Flatbed-staged for royal Baraat entries, Kanke Road & Morabadi shoots with uniformed chauffeur & floral styling. ₹65,000 / 6 hrs.',
    keywords:
      'vintage wedding car rental ranchi, vintage wedding car ranchi, 1934 vintage car rental ranchi, open top baraat car ranchi, classic wedding car jharkhand, royal baraat car ranchi',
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
    title: 'Wedding Car Rental Kanke Road Ranchi — Radisson Blu, Chanakya BNR & Morabadi Venues',
    description:
      'Trusted wedding car rental on Kanke Road, Radisson Blu Ranchi, Chanakya BNR, Capitol Hill & Morabadi grounds. Seamless baraat staging, floral decor & outstation Jharkhand wedding coverage.',
    keywords:
      'wedding car rental kanke road ranchi, radisson blu ranchi wedding car, chanakya bnr wedding car, morabadi wedding car rental, kanke road wedding car rental, jharkhand outstation wedding car',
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
  '/wedding-car-rental-jamshedpur': {
    title: 'Wedding Car Rental in Jamshedpur — Luxury & Vintage Chauffeur Fleet | WCR Ranchi',
    description:
      'Chauffeur-driven Mercedes-Benz E-Class, Audi A3 Cabriolet, 1934 Vintage Open-Top Tourer, Honda Civic & Innova Crysta dispatched to Jamshedpur (Bistupur, Sakchi, Sonari, Telco) from Ranchi. Call +91 93342 24111.',
    keywords:
      'wedding car rental jamshedpur, luxury car rental in jamshedpur, car rental jamshedpur, luxury wedding car jamshedpur, vintage wedding car jamshedpur, mercedes wedding car jamshedpur, baraat car hire jamshedpur, jharkhand outstation wedding car',
    canonicalPath: '/wedding-car-rental-jamshedpur',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Venues & Coverage', path: '/venues' },
      { name: 'Jamshedpur Wedding Car Rental', path: '/wedding-car-rental-jamshedpur' },
    ],
  },
  '/wedding-car-rental-dhanbad': {
    title: 'Wedding Car Rental in Dhanbad — Luxury & Vintage Chauffeur Fleet | WCR Ranchi',
    description:
      'Book chauffeur-driven Mercedes-Benz E-Class, Audi A3 Cabriolet, 1934 Vintage Open-Top Tourer & executive wedding cars for Dhanbad (Bank More, Saraidhela, Hirapur, Wedlock Greens). Call +91 93342 24111.',
    keywords:
      'wedding car rental dhanbad, car rental dhanbad, dhanbad car rental, car rental in dhanbad, luxury wedding car dhanbad, vintage wedding car dhanbad, baraat car hire dhanbad',
    canonicalPath: '/wedding-car-rental-dhanbad',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Venues & Coverage', path: '/venues' },
      { name: 'Dhanbad Wedding Car Rental', path: '/wedding-car-rental-dhanbad' },
    ],
  },
  '/wedding-car-rental-bokaro': {
    title: 'Wedding Car Rental in Bokaro — Luxury, Dulha & Vintage Fleet | WCR Ranchi',
    description:
      'Chauffeur-driven luxury & vintage wedding cars for Bokaro Steel City & Chas (Sector 4, City Centre, Hans Regency). Mercedes E-Class, Audi Cabriolet & Innova Crysta with floral decor. Call +91 93342 24111.',
    keywords:
      'wedding car rental bokaro, bokaro car rental, car booking bokaro, car rental in bokaro, luxury wedding car bokaro, baraat car hire bokaro',
    canonicalPath: '/wedding-car-rental-bokaro',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Venues & Coverage', path: '/venues' },
      { name: 'Bokaro Wedding Car Rental', path: '/wedding-car-rental-bokaro' },
    ],
  },
  '/wedding-car-rental-deoghar': {
    title: 'Wedding Car Rental in Deoghar — Luxury & Vintage Chauffeur Fleet | WCR Ranchi',
    description:
      'Reserve chauffeur-driven Mercedes-Benz E-Class, Audi A3 Cabriolet, 1934 Vintage Open-Top Tourer & executive cars for Deoghar & Jasidih weddings. Call +91 93342 24111.',
    keywords:
      'wedding car rental deoghar, deoghar car rental, car booking deoghar, car rental in deoghar jharkhand, luxury wedding car deoghar',
    canonicalPath: '/wedding-car-rental-deoghar',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Venues & Coverage', path: '/venues' },
      { name: 'Deoghar Wedding Car Rental', path: '/wedding-car-rental-deoghar' },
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

const CAR_SEO_OVERRIDES: Record<
  string,
  Pick<RouteSeoMeta, 'title' | 'description' | 'keywords'>
> = {
  'audi-a3-cabriolet-red': {
    title:
      'Audi Cabriolet Wedding Car Rental in Ranchi — Audi A3/A5 Convertible (₹28,000) | WCR Ranchi',
    description:
      'Book Audi Cabriolet Wedding Car Rental in Ranchi with our Misano Red Audi A3/A5 Convertible class open-top cabriolet. 8 hrs / 80 km chauffeur-driven package with floral styling for Baraat & Patratu Valley shoots. ₹28,000. Call +91 93342 24111.',
    keywords:
      'audi cabriolet wedding car rental in ranchi, audi cabriolet wedding car ranchi, audi a3/a5 convertible, audi a3 convertible ranchi, audi a5 convertible wedding car ranchi, audi a3 cabriolet wedding car ranchi, open top wedding car ranchi',
  },
  'mercedes-e-class-white': {
    title: 'Mercedes Wedding Car Rental Ranchi — E-Class Chauffeur Hire (₹18,000) | WCR Ranchi',
    description:
      'Book Mercedes Wedding Car Rental Ranchi with our Polar White Mercedes-Benz E-Class (W212). Uniformed ceremonial chauffeur, ivory floral bonnet spray & Radisson Blu / Kanke Road staging. ₹18,000 / 8 hrs. Call +91 93342 24111.',
    keywords:
      'mercedes wedding car rental ranchi, mercedes wedding car ranchi, mercedes e class wedding ranchi, polar white mercedes ranchi, luxury wedding car ranchi',
  },
};

export function getCarSeo(car: CarItem): RouteSeoMeta {
  const path = `/car/${car.slug}`;
  const override = CAR_SEO_OVERRIDES[car.slug];
  return {
    title: override?.title ?? `${car.name} Wedding Car Rental in Ranchi (${car.rate}) | WCR Ranchi`,
    description:
      override?.description ??
      `Rent ${car.name} with chauffeur & floral styling in Ranchi for ${car.rate}. ${car.seating}, ${car.coverage}. Book now at +91 93342 24111.`,
    keywords:
      override?.keywords ??
      `${car.name.toLowerCase()} wedding car ranchi, ${car.name.toLowerCase()} rental ranchi, wedding car hire ranchi`,
    canonicalPath: path,
    image: `${SITE_SEO.url}/${car.showcaseImg.replace(/^\//, '')}`,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Fleet', path: '/fleet' },
      { name: car.name, path },
    ],
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_SEO.url}/#website`,
    name: SITE_SEO.name,
    alternateName: SITE_SEO.shortName,
    url: `${SITE_SEO.url}/`,
  };
}

export function buildLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['AutoRental', 'LocalBusiness'],
    '@id': `${SITE_SEO.url}/#business`,
    name: SITE_SEO.name,
    url: `${SITE_SEO.url}/`,
    logo: SITE_SEO.logo,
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
  const reviewCount = car.reviews.length;
  const avgRating =
    reviewCount > 0
      ? Number(
          (
            car.reviews.reduce((sum, item) => sum + item.rating, 0) / reviewCount
          ).toFixed(1),
        )
      : 5;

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
    ...(reviewCount > 0
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: avgRating,
            reviewCount,
            bestRating: 5,
            worstRating: 1,
          },
          review: car.reviews.map((item) => ({
            '@type': 'Review',
            reviewBody: item.quote,
            author: {
              '@type': 'Person',
              name: item.author.split('·')[0].trim(),
            },
            reviewRating: {
              '@type': 'Rating',
              ratingValue: item.rating,
              bestRating: 5,
              worstRating: 1,
            },
          })),
        }
      : {}),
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
