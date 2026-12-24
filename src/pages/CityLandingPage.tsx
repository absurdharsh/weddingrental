import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Check, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { ALL_CARS } from '../data/fleet';
import { GUARANTEE_NOTE, SERVICE_COVERAGE } from '../data/policies';
import { CONTACT_INFO } from '../data/siteContent';
import { CarCard } from '../components/CarCard';
import { ContactBand } from '../components/ContactBand';
import { Footer } from '../components/Footer';

export type OutstationCityKey = 'jamshedpur' | 'dhanbad' | 'bokaro' | 'deoghar';

export interface CityLandingPageProps {
  city: OutstationCityKey;
}

interface CityConfig {
  name: string;
  eyebrow: string;
  title: string;
  lead: string;
  distanceNote: string;
  venuesHeading: string;
  venuesSub: string;
  venues: string[];
  logisticsPoints: string[];
  siblingPath: string;
  siblingLabel: string;
}

const CITY_CONFIGS: Record<OutstationCityKey, CityConfig> = {
  jamshedpur: {
    name: 'Jamshedpur',
    eyebrow: 'OUTSTATION JHARKHAND DISPATCH · RANCHI TO JAMSHEDPUR',
    title: 'WEDDING CAR RENTAL IN JAMSHEDPUR',
    lead: 'Chauffeur-driven Mercedes-Benz E-Class, Audi A3 Cabriolet, 1934 Open-Top Vintage Tourer, Honda Civic, and Toyota Innova Crysta dispatched from Ranchi for royal Baraats, Vidaais, and hotel receptions across Jamshedpur.',
    distanceNote: 'Approx. 130 km via NH-33 (2.5–3 hrs highway transit)',
    venuesHeading: 'JAMSHEDPUR VENUES & NEIGHBOURHOODS WE SERVE',
    venuesSub: 'BISTUPUR · SAKCHI · SONARI · TELCO · ADITYAPUR',
    venues: [
      'The Alcor Hotel, Bistupur',
      'Ramada by Wyndham, Bistupur',
      'The Sonnet, Bistupur',
      'Vivanta / Beldih Club & Golmuri',
      'Sakchi & Mango Banquet Estates',
      'Sonari & Telco Club Grounds',
    ],
    logisticsPoints: [
      'Transparent highway per-km, NHAI toll, and driver overnight allowance quoted upfront—zero hidden fees.',
      'Modern luxury sedans and SUVs arrive 30–45 minutes before your muhurat; 1934 Vintage Tourer travels strictly via flatbed carrier.',
      'Paint-safe fresh floral bonnet styling and satin ribbons mounted prior to venue staging.',
      'Standby luxury backup assurance from our Ranchi Kanke Road fleet hub.',
    ],
    siblingPath: '/wedding-car-rental-dhanbad',
    siblingLabel: 'Explore Dhanbad Wedding Cars',
  },
  dhanbad: {
    name: 'Dhanbad',
    eyebrow: 'OUTSTATION JHARKHAND DISPATCH · RANCHI TO DHANBAD',
    title: 'WEDDING CAR RENTAL IN DHANBAD',
    lead: 'Reserve chauffeur-driven luxury and 1934 heritage vintage wedding cars for Dhanbad Baraats, bridal Vidaais, and grand receptions. Direct dispatch from our Ranchi fleet with upfront outstation terms.',
    distanceNote: 'Approx. 165 km via NH-18 / NH-20 (3.5–4 hrs highway transit)',
    venuesHeading: 'DHANBAD VENUES & CORRIDORS WE SERVE',
    venuesSub: 'BANK MORE · SARAIDHELA · HIRAPUR · BARTAND · GOVINDPUR',
    venues: [
      'Wedlock Greens Hotel & Resort',
      'Cocoon Luxury Business Hotel',
      'The Seventeen Degrees Hotel',
      'Bank More & Bartand Banquet Halls',
      'Saraidhela & Hirapur Estates',
      'Govindpur & Jharia Wedding Grounds',
    ],
    logisticsPoints: [
      'Upfront outstation package with clear highway per-km rates, NHAI tolls, and chauffeur overnight allowance.',
      'On-time 30–45 minute pre-muhurat staging; 1934 Crimson & Silver Open-Top Tourer delivered via dedicated flatbed carrier.',
      'White-glove uniformed chauffeurs trained in hotel porte-cochère and baraat procession pacing.',
      'Fresh ivory rose, orchid, or marigold floral bonnet dressing included with every booking.',
    ],
    siblingPath: '/wedding-car-rental-jamshedpur',
    siblingLabel: 'Explore Jamshedpur Wedding Cars',
  },
  bokaro: {
    name: 'Bokaro',
    eyebrow: 'OUTSTATION JHARKHAND DISPATCH · RANCHI TO BOKARO STEEL CITY',
    title: 'WEDDING CAR RENTAL IN BOKARO',
    lead: 'Chauffeur-driven luxury and 1934 heritage vintage wedding cars dispatched from Ranchi to Bokaro Steel City & Chas. Reserve Mercedes-Benz E-Class, Audi A3 Cabriolet, Honda Civic, or Innova Crysta with floral decor.',
    distanceNote: 'Approx. 115 km via NH-23 / NH-320 (2.5–3 hrs highway transit)',
    venuesHeading: 'BOKARO VENUES & SECTORS WE SERVE',
    venuesSub: 'SECTOR 4 · CITY CENTRE · CHAS · CO-OPERATIVE COLONY · BOKARO CLUB',
    venues: [
      'Hans Regency, City Centre',
      'Hotel Classic & Bokaro Club',
      'Sterling City Centre & Sector 4 Estates',
      'Chas & Telidih Banquet Halls',
      'Co-operative Colony & Sector 1–12 Grounds',
      'Chira Chas Wedding Lawns',
    ],
    logisticsPoints: [
      'Upfront Bokaro outstation tariff with transparent highway per-km, NHAI toll, and chauffeur allowance.',
      'Arrives 30–45 minutes before your muhurat; 1934 Open-Top Vintage Tourer travels strictly via flatbed carrier.',
      'Includes fresh floral bonnet decoration and paint-safe satin ribbon styling for Dulha & Vidaai.',
      'Standby luxury backup assurance from our Kanke Road, Ranchi fleet hub.',
    ],
    siblingPath: '/wedding-car-rental-deoghar',
    siblingLabel: 'Explore Deoghar Wedding Cars',
  },
  deoghar: {
    name: 'Deoghar',
    eyebrow: 'OUTSTATION JHARKHAND DISPATCH · RANCHI TO DEOGHAR',
    title: 'WEDDING CAR RENTAL IN DEOGHAR',
    lead: 'Book chauffeur-driven luxury sedans, convertibles, and 1934 vintage wedding cars for Deoghar & Jasidih weddings, Baraat processions, and resort receptions across Santhal Pargana.',
    distanceNote: 'Approx. 255 km via NH-33 / NH-114A (5.5–6 hrs highway transit)',
    venuesHeading: 'DEOGHAR VENUES & CORRIDORS WE SERVE',
    venuesSub: 'CASTER TOWN · JASIDIH · BABA BAIDYANATH ROAD · KUNDAN',
    venues: [
      'Maihar Garden Resort, Deoghar',
      'Hotel Yashoda International & Amrapali Clarks Inn',
      'Jasidih & Caster Town Banquet Estates',
      'Baba Baidyanath Temple Corridor Venues',
      'Circular Road & Williams Town Lawns',
      'Madhupur & Dumka Highway Resorts',
    ],
    logisticsPoints: [
      'Clear multi-day / overnight Deoghar wedding package quoted upfront with highway km and tolls.',
      'Dedicated flatbed transport for the 1934 Crimson & Silver Open-Top Tourer to your Deoghar venue.',
      'Uniformed ceremonial chauffeurs experienced in long-route Jharkhand wedding dispatches.',
      'Fresh floral bonnet decor & VIP family escort Innova Crysta / Honda Civic convoy options.',
    ],
    siblingPath: '/wedding-car-rental-bokaro',
    siblingLabel: 'Explore Bokaro Wedding Cars',
  },
};

const CITY_STYLES = `
  .city-page {
    background-color: #ebe7de;
    color: #133922;
    min-height: 100vh;
    overflow-x: clip;
  }

  .city-hero {
    background-color: #152a16;
    color: #ffffff;
    padding: 170px 0 84px;
    text-align: center;
    border-bottom: 2px solid #c2a05b;
  }

  .city-container {
    width: min(100% - 60px, 1280px);
    margin: 0 auto;
  }

  .city-eyebrow {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 1rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #c2a05b;
    margin: 0 auto 14px;
  }

  .city-hero h1 {
    font-family: DINCondensed, sans-serif;
    font-size: clamp(2.8rem, 5vw, 5rem);
    line-height: 0.96em;
    letter-spacing: 0.24rem;
    text-transform: uppercase;
    color: #ffffff;
    margin: 0 auto;
    max-width: 980px;
  }

  .city-hero-lead {
    max-width: 760px;
    margin: 22px auto 0;
    font-family: DINLight, sans-serif;
    font-size: 1.05rem;
    line-height: 1.65;
    color: rgba(255, 255, 255, 0.88);
  }

  .city-hero-meta {
    margin-top: 22px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 18px;
    border: 1px solid rgba(194, 160, 91, 0.5);
    color: #f5efe6;
    font-family: DINMediumCondensed, sans-serif;
    font-size: 0.92rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .city-band {
    padding: 80px 0;
  }

  .city-band.grey {
    background-color: #dad6cc;
  }

  .city-band-title {
    font-family: DINCondensed, sans-serif;
    font-size: clamp(2.2rem, 3.6vw, 3.4rem);
    line-height: 0.98em;
    letter-spacing: 0.2rem;
    text-transform: uppercase;
    color: #133922;
    margin: 0 auto 12px;
    text-align: center;
  }

  .city-band-sub {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 1rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #7c5f25;
    margin: 0 auto 40px;
    text-align: center;
  }

  .city-grid-2 {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px;
  }

  .city-panel {
    background: #f2eee7;
    padding: 32px 28px;
    border-top: 3px solid #c2a05b;
    box-shadow: 0 14px 20px -14px rgba(0, 0, 0, 0.12);
  }

  .city-panel h3 {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.35rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #133922;
    margin: 0 0 16px;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .city-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 12px;
  }

  .city-list li {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-family: DINLight, sans-serif;
    font-size: 0.98rem;
    line-height: 1.55;
    color: #133922;
  }

  .city-fleet-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }

  .city-cta-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 14px;
    margin-top: 42px;
  }

  @media (max-width: 1024px) {
    .city-fleet-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 768px) {
    .city-container {
      width: min(100% - 32px, 1280px);
    }
    .city-grid-2,
    .city-fleet-grid {
      grid-template-columns: 1fr;
    }
  }
`;

export const CityLandingPage: React.FC<CityLandingPageProps> = ({ city }) => {
  const cfg = CITY_CONFIGS[city];

  return (
    <main className="city-page">
      <style>{CITY_STYLES}</style>

      <header className="city-hero">
        <div className="city-container">
          <p className="city-eyebrow">{cfg.eyebrow}</p>
          <h1>{cfg.title}</h1>
          <p className="city-hero-lead">{cfg.lead}</p>
          <div className="city-hero-meta">
            <MapPin size={16} aria-hidden="true" />
            <span>{cfg.distanceNote}</span>
          </div>
          <div className="city-cta-row" style={{ marginTop: 30 }}>
            <a href={CONTACT_INFO.phoneHref} className="button stroke gold w250">
              CALL {CONTACT_INFO.phone}
            </a>
            <Link to="/contact" className="button stroke gold w250">
              CHECK LAGAN DATE
            </Link>
          </div>
        </div>
      </header>

      <section className="city-band">
        <div className="city-container">
          <h2 className="city-band-title">{cfg.venuesHeading}</h2>
          <p className="city-band-sub">{cfg.venuesSub}</p>

          <div className="city-grid-2">
            <article className="city-panel">
              <h3>
                <Sparkles size={20} aria-hidden="true" />
                Key {cfg.name} Wedding Venues
              </h3>
              <ul className="city-list">
                {cfg.venues.map((venue) => (
                  <li key={venue}>
                    <MapPin size={16} style={{ flexShrink: 0, marginTop: 4, color: '#7c5f25' }} aria-hidden="true" />
                    <span>{venue}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="city-panel">
              <h3>
                <ShieldCheck size={20} aria-hidden="true" />
                Outstation Dispatch &amp; Guarantee
              </h3>
              <ul className="city-list">
                {cfg.logisticsPoints.map((point) => (
                  <li key={point}>
                    <Check size={16} style={{ flexShrink: 0, marginTop: 4, color: '#7c5f25' }} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <p
            style={{
              maxWidth: 820,
              margin: '32px auto 0',
              textAlign: 'center',
              fontFamily: 'DINLight, sans-serif',
              fontSize: '0.96rem',
              lineHeight: 1.65,
              color: '#133922',
            }}
          >
            <strong>{GUARANTEE_NOTE.title}:</strong> {SERVICE_COVERAGE.terms}
          </p>
        </div>
      </section>

      <section className="city-band grey">
        <div className="city-container">
          <h2 className="city-band-title">CHAUFFEUR FLEET AVAILABLE FOR {cfg.name.toUpperCase()}</h2>
          <p className="city-band-sub">
            <Car size={16} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} aria-hidden="true" />
            LUXURY SEDANS · OPEN-TOP CABRIOLET · 1934 VINTAGE TOURER · EXECUTIVE MPV
          </p>

          <div className="city-fleet-grid">
            {ALL_CARS.map((car) => (
              <CarCard key={car.slug} car={car} />
            ))}
          </div>

          <div className="city-cta-row">
            <Link to="/fleet" className="button stroke gold w250">
              FULL FLEET &amp; RATES
            </Link>
            <Link to={cfg.siblingPath} className="button stroke gold w250">
              {cfg.siblingLabel.toUpperCase()}
            </Link>
          </div>
        </div>
      </section>

      <ContactBand id={`city-inquiry-${city}`} />
      <Footer />
    </main>
  );
};
