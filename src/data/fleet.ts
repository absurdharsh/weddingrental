import { audiA3CabrioletRed } from './cars/audi-a3-cabriolet-red';
import { hondaCivicWhite } from './cars/honda-civic-white';
import { mercedesEClassWhite } from './cars/mercedes-e-class-white';
import { toyotaInnovaCrystaWhite } from './cars/toyota-innova-crysta-white';
import { vintageOpenTourerRed } from './cars/vintage-open-tourer-red';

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
  mercedesEClassWhite,
  audiA3CabrioletRed,
  hondaCivicWhite,
  toyotaInnovaCrystaWhite,
];

export const VINTAGE_CARS: CarItem[] = [
  vintageOpenTourerRed,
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
