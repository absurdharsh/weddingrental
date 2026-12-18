export interface RanchiHeritage {
  since: string;
  title: string;
  weddingsServed: string;
  venues: string[];
  summary: string;
}

export interface GuaranteeNote {
  arrivalWindow: string;
  title: string;
  description: string;
}

export interface ServiceCoverage {
  primary: string;
  outstation: string[];
  terms: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = '919334224111';

export function buildWhatsAppUrl(carName: string, date?: string): string {
  const formattedDate = date && date.trim().length > 0 ? date.trim() : '[Date]';
  const message = `Hi, I'd like to check availability for the ${carName} for my wedding in Ranchi on ${formattedDate}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const RANCHI_HERITAGE: RanchiHeritage = {
  since: '2002',
  title: 'Operating in Ranchi Since 2002',
  weddingsServed: '1,400+ Royal Baraats & Vidaais',
  venues: ['Kanke Road', 'Morabadi', 'Radisson Blu', 'Chanakya BNR'],
  summary:
    'Two decades of white-glove wedding transport curated specifically for Ranchi families, hotel porte-cochères, and heritage baraat routes across Jharkhand.',
};

export const GUARANTEE_NOTE: GuaranteeNote = {
  arrivalWindow: '30–45 minutes',
  title: 'On-Time Muhurat & Standby Backup Guarantee',
  description:
    'Every reserved vehicle arrives 30–45 minutes before your scheduled muhurat or pickup time, freshly detailed and fuelled. During peak lagan dates, we maintain a standby luxury backup vehicle in Ranchi so an unexpected delay, traffic snag, or mechanical check never disrupts your ceremony.',
};

export const SERVICE_COVERAGE: ServiceCoverage = {
  primary: 'Ranchi City',
  outstation: ['Jamshedpur', 'Dhanbad', 'Hazaribagh', 'Bokaro', 'Deoghar'],
  terms:
    'Base packages include local Ranchi city limits (Kanke Road, Morabadi, Bariatu, Doranda, Lalpur, and Hinoo). Outstation weddings to Jamshedpur, Dhanbad, Hazaribagh, Bokaro, and Deoghar incur transparent highway per-km charges, NHAI tolls, state/parking permits, and driver overnight allowance quoted in advance. Heritage vintage cars travel to outstation venues strictly via flatbed carrier.',
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'booking-deposit',
    question: 'How far in advance should I book, and what is the deposit policy?',
    answer:
      'For peak Jharkhand lagan seasons (November–February and April–May), we recommend reserving flagship models like the Rolls-Royce Ghost or 1923 Silver Ghost 60–90 days in advance. A 30% booking deposit locks your vehicle and muhurat slot; the remaining 70% is payable 48 hours before dispatch (or on-site prior to departure for approved bookings). We accept UPI, NEFT/RTGS bank transfer, and cash.',
  },
  {
    id: 'overtime-delays',
    question: 'How are baraat, pheras, or vidaai delays billed?',
    answer:
      'We understand Indian wedding schedules shift organically. A 20-minute grace period is always extended beyond your base 8-hour (luxury) or 6-hour (vintage) window. Additional time is billed transparently per extra hour at the vehicle’s listed overtime rate (typically ₹4,000–₹14,000/hr depending on the model) plus extra kilometres only if you exceed the included distance allowance.',
  },
  {
    id: 'decoration-rules',
    question: 'What floral decoration is included, and can we bring our own florist?',
    answer:
      'Every booking includes curated fresh floral bonnet styling and satin ribbons matched to your chosen vehicle. You are welcome to hire your wedding florist at zero extra surcharge provided they follow our paint-safe mounting rules: only soft cotton/satin ties, florist foam collars, or padded suction mounts are permitted. Harsh adhesive tape, cellophane glue, metal wire, or wet dye-bleeding garlands are strictly prohibited on luxury and vintage lacquer.',
  },
  {
    id: 'cancellation-rescheduling',
    question: 'What is your cancellation and wedding-date rescheduling policy?',
    answer:
      'Cancellations made 30 or more days before the event receive a 100% deposit refund (or full credit note). Cancellations 15–29 days prior receive a 50% refund; within 14 days the deposit is non-refundable as the lagan date is held exclusively. One complimentary wedding-date reschedule is permitted up to 15 days prior to dispatch, subject to vehicle availability on the revised date.',
  },
  {
    id: 'chauffeur-policy',
    question: 'Can we self-drive, or are all cars chauffeur-driven?',
    answer:
      'Every vehicle in our Ranchi fleet — both modern luxury and heritage vintage — is strictly chauffeur-driven to ensure safety, insurance compliance, and seamless venue valet coordination. Modern luxury chauffeurs arrive in formal tailored dark suits with white gloves; vintage concours chauffeurs wear classic ceremonial attire or traditional turbaned livery on request.',
  },
  {
    id: 'vintage-practicalities',
    question: 'Are vintage cars practical for full-day travel and highways?',
    answer:
      'Heritage classics like the 1923 Rolls-Royce Silver Ghost, 1956 Cadillac Series 62, and 1966 Eldorado are curated for ceremonial baraat entries, short venue transfers (up to 30–40 km locally), and pre-wedding photoshoots. Century-old open-canopy models travel at ceremonial speeds (20–35 km/h), do not have modern air-conditioning, and are staged to your venue gate via flatbed carrier. For longer routes or late-night vidaais, we recommend pairing a vintage arrival car with a modern AC flagship such as the Maybach S680 or Rolls-Royce Ghost.',
  },
];
