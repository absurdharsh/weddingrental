import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Award,
  Camera,
  Car,
  Check,
  ChevronDown,
  Clock,
  Flower2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  GUARANTEE_NOTE,
  RANCHI_HERITAGE,
  SERVICE_COVERAGE,
  buildWhatsAppUrl,
} from '../data/policies';
import { CONTACT_INFO, VENUES_AND_PARTNERS, WEDDING_STORIES } from '../data/siteContent';
import { ALL_CARS } from '../data/fleet';
import { ContactBand } from '../components/ContactBand';
import { Footer } from '../components/Footer';

const formatInr = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

const preventOrphan = (text: string): string =>
  text.trim().replace(/\s+(\S+)$/, '\u00A0$1');

const renderText = (text: string): React.ReactNode => {
  const safe = preventOrphan(text);
  const parts = safe.split(/(white-glove)/gi);
  if (parts.length === 1) return safe;
  return parts.map((part, idx) =>
    /^white-glove$/i.test(part) ? (
      <span key={idx} style={{ whiteSpace: 'nowrap' }}>
        {part}
      </span>
    ) : (
      part
    )
  );
};

function useSlideInRef<T extends HTMLElement = HTMLElement>(dep?: unknown) {
  const containerRef = useRef<T | null>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const targets = Array.from(
      root.querySelectorAll<HTMLElement>('.mg-slide-left, .mg-slide-right')
    );
    if (targets.length === 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [dep]);

  return containerRef;
}

const INFO_STYLES = `
  .info-page {
    background-color: #ebe7de;
    color: #133922;
    min-height: 100vh;
    overflow-x: clip;
  }

  .info-hero {
    background-color: #152a16;
    color: #ffffff;
    padding: 170px 0 80px;
    text-align: center;
    position: relative;
    border-bottom: 2px solid #c2a05b;
    overflow-x: clip;
  }

  .info-container {
    width: min(100% - 60px, 1280px);
    margin: 0 auto;
  }

  .info-eyebrow {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 1rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #c2a05b;
    margin: 0 auto 14px;
    text-align: center;
    text-wrap: balance;
  }

  .info-hero h1 {
    font-family: DINCondensed, sans-serif;
    font-size: 5rem;
    line-height: 0.95em;
    letter-spacing: 0.28rem;
    text-transform: uppercase;
    color: #ffffff;
    margin: 0 auto;
    text-align: center;
    text-wrap: balance;
  }

  .info-hero-lead {
    max-width: 720px;
    margin: 22px auto 0;
    font-family: DINLight, sans-serif;
    font-size: 1.05rem;
    line-height: 1.65;
    color: rgba(255, 255, 255, 0.88);
    text-align: center;
    text-wrap: pretty;
  }

  .info-band {
    padding: 84px 0;
    overflow-x: clip;
  }

  .info-band.sand {
    background-color: #ebe7de;
    color: #133922;
  }

  .info-band.grey {
    background-color: #dad6cc;
    color: #133922;
  }

  .info-band.grey .info-band-sub,
  .info-band.grey .info-milestone-year {
    color: #644B1A;
  }

  .info-band.green {
    background-color: #152a16;
    color: #ffffff;
  }

  .info-band-title {
    font-family: DINCondensed, sans-serif;
    font-size: 3.4rem;
    line-height: 0.98em;
    letter-spacing: 0.22rem;
    text-transform: uppercase;
    color: #133922;
    margin: 0 auto 14px;
    text-align: center;
    text-wrap: balance;
    max-width: 960px;
  }

  .info-band.green .info-band-title {
    color: #ffffff;
  }

  .info-band-sub {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 1rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #7C5F25;
    margin: 0 auto 36px;
    text-align: center;
    text-wrap: balance;
    max-width: 760px;
  }

  .info-band.green .info-band-sub {
    color: #c2a05b;
  }

  .info-stats-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 18px;
  }

  .info-stat-card {
    background: #f2eee7;
    padding: 28px 24px;
    border-top: 3px solid #c2a05b;
    text-align: center;
    box-shadow: 0 14px 20px -14px rgba(0, 0, 0, 0.12);
  }

  .info-stat-num {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 2.3rem;
    line-height: 1;
    color: #7C5F25;
    margin: 0 0 8px;
    text-transform: uppercase;
  }

  .info-stat-label {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 0.95rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #133922;
    margin: 0;
    text-wrap: balance;
  }

  .info-split {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 48px;
    align-items: center;
  }

  .info-split-copy {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .info-cta-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 14px;
    margin-top: 26px;
  }

  .info-image-frame {
    aspect-ratio: 15 / 10;
    overflow: hidden;
    background: #152a16;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.12);
  }

  .info-image-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .info-copy {
    font-family: DINLight, sans-serif;
    font-size: 1.02rem;
    line-height: 1.72;
    color: #133922;
    margin: 0 auto 18px;
    max-width: 760px;
    text-align: center;
    text-wrap: pretty;
  }

  .info-split-copy .info-copy,
  .info-copy.info-prose {
    width: 100%;
    max-width: 58ch;
    text-align: left;
    text-wrap: pretty;
  }

  .info-band.green .info-copy {
    color: rgba(255, 255, 255, 0.88);
  }

  .info-grid-3 {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }

  .info-grid-2 {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
  }

  .info-card {
    background: #f2eee7;
    padding: 28px;
    border-top: 3px solid #c2a05b;
    box-shadow: 0 16px 24px -14px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 12px;
  }

  .info-card h3 {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.65rem;
    line-height: 1.05;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #133922;
    margin: 0;
    text-wrap: balance;
  }

  .info-card-meta {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 0.88rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #7C5F25;
    margin: 0;
    text-align: center;
    text-wrap: balance;
  }

  .faq-concierge-banner .info-card-meta {
    color: #c2a05b;
  }

  .info-card-rate {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.75rem;
    color: #7C5F25;
    margin: 4px 0;
    text-transform: uppercase;
  }

  .info-checklist {
    list-style: none;
    padding: 0;
    margin: 8px auto 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    max-width: 520px;
  }

  .info-checklist li {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    text-align: center;
    gap: 8px;
    font-family: DINRegular, sans-serif;
    font-size: 0.95rem;
    line-height: 1.45;
    color: #133922;
    text-wrap: pretty;
  }

  .info-milestone-row {
    display: grid;
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
    gap: 8px;
    padding: 26px 0;
    border-bottom: 1px solid rgba(19, 57, 34, 0.2);
  }

  .info-milestone-row:last-child {
    border-bottom: none;
  }

  .info-milestone-year {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 2rem;
    color: #7C5F25;
    line-height: 1;
  }

  .info-milestone-title {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.35rem;
    text-transform: uppercase;
    color: #133922;
    margin: 0 0 6px;
    text-wrap: balance;
  }

  /* Partner / Venue Grid matching mygarage.dk */
  .venue-partner-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }

  .venue-tile {
    background: #f2eee7;
    padding: 30px 24px 34px;
    text-align: center;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    min-height: 190px;
    box-shadow: 0 14px 20px -14px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease;
  }

  .venue-tile::after {
    content: "";
    position: absolute;
    left: calc(50% - 60px);
    bottom: 0;
    width: 120px;
    height: 3px;
    background: #133922;
    transition: background 0.3s ease;
  }

  .venue-tile:hover {
    transform: translateY(-6px);
  }

  .venue-tile:hover::after {
    background: #c2a05b;
  }

  .venue-tile-cat {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 0.82rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #7C5F25;
    margin: 0 0 8px;
  }

  .venue-tile h3 {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.45rem;
    text-transform: uppercase;
    color: #133922;
    margin: 0 0 10px;
    text-wrap: balance;
  }

  .venue-tile p {
    font-family: DINLight, sans-serif;
    font-size: 0.92rem;
    line-height: 1.5;
    color: #133922;
    margin: 0 auto;
    text-wrap: pretty;
  }

  /* Stories */
  .story-filter-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    margin-bottom: 42px;
  }

  .story-filter-btn {
    background: transparent;
    border: 2px solid #c2a05b;
    color: #133922;
    padding: 10px 22px;
    font-family: DINBoldCondensed, sans-serif;
    font-size: 0.95rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.25s ease;
  }

  .story-filter-btn.active,
  .story-filter-btn:hover {
    background: #7C5F25;
    border-color: #7C5F25;
    color: #ffffff;
  }

  .story-card {
    background: #f2eee7;
    overflow: hidden;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.09);
    display: flex;
    flex-direction: column;
    text-align: center;
    transition: transform 0.35s ease;
  }

  .story-card:hover {
    transform: translateY(-8px);
  }

  .story-card-img {
    position: relative;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background: #152a16;
  }

  .story-card-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .story-year-pill {
    position: absolute;
    top: 12px;
    right: 12px;
    background: #152a16;
    color: #c2a05b;
    padding: 5px 12px;
    font-family: DINBoldCondensed, sans-serif;
    font-size: 0.9rem;
    letter-spacing: 0.08em;
  }

  .story-card-body {
    padding: 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 10px;
    flex: 1;
  }

  /* FAQ Accordion */
  .info-page .faq-accordion {
    max-width: 960px;
    margin: 0 auto;
    border-top: none;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .faq-row {
    background: #f2eee7;
    border: 2px solid #c2a05b;
    transition: border-color 0.25s ease;
  }

  .faq-row[data-open="true"] {
    border-color: #133922;
  }

  .faq-row-trigger {
    width: 100%;
    background: transparent;
    border: none;
    padding: 22px 26px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    text-align: center;
    cursor: pointer;
    color: #133922;
  }

  .faq-row-num {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.25rem;
    color: #7C5F25;
    flex-shrink: 0;
  }

  .faq-row-q {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.38rem;
    line-height: 1.15;
    text-transform: uppercase;
    color: #133922;
    flex: 1;
    text-align: center;
    text-wrap: balance;
  }

  .faq-row-chevron {
    color: #7C5F25;
    transition: transform 0.28s ease;
    flex-shrink: 0;
  }

  .faq-row[data-open="true"] .faq-row-chevron {
    transform: rotate(180deg);
    color: #133922;
  }

  .faq-row-panel {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.3s ease;
  }

  .faq-row[data-open="true"] .faq-row-panel {
    grid-template-rows: 1fr;
  }

  .faq-row-panel-inner {
    overflow: hidden;
  }

  .faq-row-answer {
    padding: 0 32px 24px;
    max-width: 58ch;
    margin: 0 auto;
    font-family: DINLight, sans-serif;
    font-size: 1rem;
    line-height: 1.7;
    color: #133922;
    text-align: left;
    text-wrap: pretty;
  }

  .faq-concierge-banner {
    max-width: 960px;
    margin: 48px auto 0;
    background: #152a16;
    color: #ffffff;
    padding: 36px 32px;
    border-top: 4px solid #c2a05b;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 18px;
  }

  /* Outstation Coverage Chips */
  .coverage-chips {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    margin: 18px auto 26px;
  }

  .coverage-chip {
    background: #152a16;
    color: #c2a05b;
    padding: 8px 16px;
    font-family: DINBoldCondensed, sans-serif;
    font-size: 0.95rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .legal-tabs {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    margin-bottom: 36px;
    padding-bottom: 20px;
    border-bottom: 2px solid #c2a05b;
  }

  .legal-tab {
    padding: 10px 18px;
    border: 1.5px solid #133922;
    color: #133922;
    text-decoration: none;
    font-family: DINBoldCondensed, sans-serif;
    font-size: 0.92rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    transition: all 0.25s ease;
  }

  .legal-tab.active,
  .legal-tab:hover {
    background: #133922;
    color: #c2a05b;
  }

  .sitemap-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 28px;
  }

  .sitemap-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  .sitemap-list a {
    color: #133922;
    text-decoration: none;
    font-family: DINRegular, sans-serif;
    font-size: 0.98rem;
    border-bottom: 1px solid rgba(194, 160, 91, 0.4);
    padding-bottom: 4px;
    transition: color 0.2s ease;
  }

  .sitemap-list a:hover {
    color: #7C5F25;
  }

  .info-contact-cards {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }

  @media (max-width: 1024px) {
    .info-stats-grid,
    .venue-partner-grid,
    .info-grid-3,
    .info-contact-cards,
    .sitemap-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .info-split,
    .info-grid-2 {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 767px) {
    .info-hero {
      padding: 135px 0 60px;
    }

    .info-container {
      width: min(100% - 30px, 1280px);
    }

    .info-hero h1 {
      font-size: 3rem;
      letter-spacing: 0.16rem;
    }

    .info-band {
      padding: 56px 0;
    }

    .info-band-title {
      font-size: 2.3rem;
      letter-spacing: 0.12rem;
    }

    .info-stats-grid,
    .venue-partner-grid,
    .info-grid-3,
    .info-contact-cards,
    .sitemap-grid {
      grid-template-columns: 1fr;
    }

    .info-milestone-row {
      grid-template-columns: 1fr;
      gap: 6px;
    }

    .faq-row-trigger {
      padding: 18px;
    }

    .faq-row-answer {
      padding: 0 18px 20px 18px;
    }
  }
`;

interface InfoHeroProps {
  eyebrow: string;
  title: string;
  lead: string;
}

const InfoHero: React.FC<InfoHeroProps> = ({ eyebrow, title, lead }) => (
  <section className="info-hero">
    <div className="info-container">
      <p className="info-eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="info-hero-lead">{renderText(lead)}</p>
    </div>
  </section>
);

const ABOUT_MILESTONES = [
  {
    year: '2002',
    title: 'Founded on Kanke Road, Ranchi',
    detail:
      'Established with two ceremonial sedans dedicated exclusively to Ranchi family weddings, temple muhurats, and dignified hotel departures.',
  },
  {
    year: '2011',
    title: 'Preferred Partner Across Ranchi Hotels',
    detail:
      'Formalised staging protocols with Chanakya BNR Hotel, Radisson Blu Ranchi, and Hotel Capitol Hill to guarantee smooth portico arrivals.',
  },
  {
    year: '2018',
    title: 'Heritage Vintage Restoration Wing',
    detail:
      'Introduced flatbed-staged classics led by the 1934 Crimson & Silver Open-Top Tourer for grand open-air Ranchi baraat entries.',
  },
  {
    year: '2026',
    title: '1,400+ Royal Baraats & Vidaais',
    detail:
      'Operating Jharkhand’s curated fleet of 5 signature luxury and vintage wedding cars with dedicated standby backup protection on peak lagan dates.',
  },
];

export const AboutPage: React.FC = () => {
  const slideRef = useSlideInRef<HTMLElement>();

  return (
    <main ref={slideRef} className="info-page">
      <style>{INFO_STYLES}</style>
      <InfoHero
        eyebrow={`EST. ${RANCHI_HERITAGE.since} · RANCHI, JHARKHAND`}
        title="ABOUT OUR HERITAGE"
        lead={RANCHI_HERITAGE.summary}
      />

      <section className="info-band sand">
        <div className="info-container">
          <div className="info-stats-grid">
            <div className="info-stat-card">
              <p className="info-stat-num">2002</p>
              <p className="info-stat-label">Serving Ranchi Since</p>
            </div>
            <div className="info-stat-card">
              <p className="info-stat-num">1,400+</p>
              <p className="info-stat-label">Royal Baraats &amp; Vidaais</p>
            </div>
            <div className="info-stat-card">
              <p className="info-stat-num">30–45 MIN</p>
              <p className="info-stat-label">Early Muhurat Arrival</p>
            </div>
            <div className="info-stat-card">
              <p className="info-stat-num">5</p>
              <p className="info-stat-label">Luxury &amp; Vintage Icons</p>
            </div>
          </div>
        </div>
      </section>

      <section className="info-band grey">
        <div className="info-container info-split">
          <div className="info-image-frame mg-slide-left">
            <img
              src={`${import.meta.env.BASE_URL}showcase/mercedes-e-class-white.webp`}
              alt="Polar White Mercedes-Benz E-Class flagship staged in Ranchi"
            />
          </div>
          <div className="info-split-copy mg-slide-right">
            <p className="info-band-sub" style={{ marginBottom: 12 }}>
              {RANCHI_HERITAGE.title}
            </p>
            <h2 className="info-band-title">RANCHI&apos;S WEDDING TRANSPORT ATELIER</h2>
            <p className="info-copy">
              {preventOrphan(
                `Across ${RANCHI_HERITAGE.venues.join(', ')}, our chauffeurs know every portico clearance, baraat turn radius, and peak-season traffic bypass. We operate exclusively as a chauffeur-driven ceremonial house — never self-drive rentals or aggregator hand-offs.`
              )}
            </p>
            <p className="info-copy">
              <strong>{GUARANTEE_NOTE.title}:</strong> {preventOrphan(GUARANTEE_NOTE.description)}
            </p>
            <div className="info-cta-row">
              <Link to="/fleet" className="button stroke gold w250">
                EXPLORE THE FLEET
                <span className="mg-link-arrow" aria-hidden="true">→</span>
              </Link>
              <Link to="/faq" className="button stroke gold w200">
                READ POLICIES
                <span className="mg-link-arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="info-band sand">
        <div className="info-container">
          <h2 className="info-band-title">CHAUFFEUR &amp; PROTOCOL STANDARDS</h2>
          <p className="info-band-sub">
            Strictly Chauffeur-Driven ·{' '}
            <span style={{ whiteSpace: 'nowrap' }}>White-Glove</span> Ceremonial Dress Code
          </p>

          <div className="info-grid-3">
            <article className="info-card mg-slide-left">
              <UserCheck size={28} color="#7C5F25" aria-hidden="true" />
              <h3>Modern Luxury Livery</h3>
              <p className="info-copy info-prose" style={{ margin: 0 }}>
                {preventOrphan(
                  'Chauffeurs assigned to the Mercedes-Benz E-Class, Audi A3 Cabriolet, Honda Civic, and Toyota Innova Crysta arrive in tailored dark suits, crisp white shirts, and white gloves for door & umbrella protocol.'
                )}
              </p>
            </article>

            <article className="info-card mg-slide-right">
              <Award size={28} color="#7C5F25" aria-hidden="true" />
              <h3>Vintage Concours Attire</h3>
              <p className="info-copy info-prose" style={{ margin: 0 }}>
                {preventOrphan(
                  'Heritage models including the 1934 Crimson & Silver Open-Top Tourer are piloted by concours chauffeurs in classic ceremonial attire or traditional turbaned livery on request, paired with a mechanical attendant.'
                )}
              </p>
            </article>

            <article className="info-card mg-slide-left">
              <ShieldCheck size={28} color="#7C5F25" aria-hidden="true" />
              <h3>Standby Backup Guarantee</h3>
              <p className="info-copy info-prose" style={{ margin: 0 }}>
                {preventOrphan(
                  'During busy November–February and April–May lagan nights, a pre-detailed standby luxury vehicle remains on call at our Kanke Road hub so your muhurat never slips.'
                )}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="info-band grey">
        <div className="info-container">
          <h2 className="info-band-title">OUR JOURNEY</h2>
          <p className="info-band-sub">Two Decades of Royal Arrivals Across Jharkhand</p>
          <div>
            {ABOUT_MILESTONES.map((item, idx) => (
              <div
                key={item.year}
                className={`info-milestone-row ${idx % 2 === 0 ? 'mg-slide-left' : 'mg-slide-right'}`}
              >
                <div className="info-milestone-year">{item.year}</div>
                <div>
                  <h3 className="info-milestone-title">{item.title}</h3>
                  <p className="info-copy" style={{ margin: 0 }}>
                    {preventOrphan(item.detail)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactBand id="about-inquiry" />
      <Footer />
    </main>
  );
};

const CONVOY_TIERS = [
  {
    name: 'THE WHITE EXECUTIVE CONVOY',
    tier: 'FLAGSHIP + 2 FAMILY ESCORTS',
    rate: 36000,
    composition: 'White Mercedes-Benz E-Class lead + White Honda Civic & Toyota Innova Crysta escorts',
    highlights: [
      'Matching ivory phalaenopsis orchid & silk ribbon styling',
      'Dedicated route pilot & 30–45 min early venue staging',
      'Synchronized portico entrance at Chanakya BNR or Radisson Blu',
    ],
  },
  {
    name: 'ROYAL FAMILY ESCORT TRIO',
    tier: 'VIP GUEST & ELDER SUITE',
    rate: 39000,
    composition: '3x Super White Toyota Innova Crysta 2.4 Z synchronized family & airport fleet',
    highlights: [
      'Coordinated colour-matched jasmine garlands across every vehicle',
      'Plush 2nd-row captain chairs for parents, elders & heavy bridal attire',
      'Flexible extra-hour standby buffer for late-night vidaais',
    ],
  },
  {
    name: 'CRIMSON HERITAGE & AC VIDAAI',
    tier: 'HERITAGE BARAAT + AC VIDAAI',
    rate: 112000,
    composition: '1934 Crimson & Silver Open-Top Tourer + White Mercedes-Benz E-Class (AC)',
    highlights: [
      'Open-top 1930s roadster drama for the evening baraat procession',
      'Whisper-quiet air-conditioned E-Class waiting for late-night vidaai',
      'Flatbed staging & dedicated mechanical attendant included locally',
    ],
  },
  {
    name: 'RED-CARPET CONVERTIBLE DUO',
    tier: 'OPEN-TOP CINEMA & FAMILY',
    rate: 62000,
    composition: 'Audi A3 Cabriolet (Misano Red) + White Mercedes-Benz E-Class family escort',
    highlights: [
      '18-second power soft top for open-air groom & couple portraits',
      'Show-wax ceramic detailing ahead of evening venue spotlights',
      'Optional minimal unadorned finish for cinematic wedding films',
    ],
  },
];

export const ConvoyPage: React.FC = () => {
  const slideRef = useSlideInRef<HTMLElement>();

  return (
    <main ref={slideRef} className="info-page">
      <style>{INFO_STYLES}</style>
      <InfoHero
        eyebrow="MULTI-CAR PROCESSIONS & PAINT-SAFE FLORALS"
        title="CONVOY & DECOR"
        lead="Coordinated baraat escorts, groom-and-family sedan fleets, and bespoke bridal floral dressing crafted safely for mirror-finish luxury and vintage lacquer."
      />

      <section className="info-band sand">
        <div className="info-container">
          <h2 className="info-band-title">BARAAT &amp; FAMILY CONVOY TIERS</h2>
          <p className="info-band-sub">Synchronized Multi-Car Arrivals Across Ranchi</p>

          <div className="info-grid-2">
            {CONVOY_TIERS.map((tier, idx) => (
              <article
                key={tier.name}
                className={`info-card ${idx % 2 === 0 ? 'mg-slide-left' : 'mg-slide-right'}`}
              >
                <p className="info-card-meta">{tier.tier}</p>
                <h3>{tier.name}</h3>
                <p className="info-card-rate">Starting {formatInr(tier.rate)}</p>
                <p className="info-copy" style={{ margin: 0 }}>
                  {preventOrphan(tier.composition)}
                </p>
                <ul className="info-checklist">
                  {tier.highlights.map((item) => (
                    <li key={item}>
                      <Check size={16} color="#7C5F25" style={{ flexShrink: 0, marginTop: 3 }} />
                      <span>{preventOrphan(item)}</span>
                    </li>
                  ))}
                </ul>
                <div className="info-cta-row" style={{ marginTop: 18 }}>
                  <a
                    href={buildWhatsAppUrl(tier.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button stroke gold"
                  >
                    CHECK CONVOY AVAILABILITY
                    <span className="mg-link-arrow" aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="info-band grey">
        <div className="info-container">
          <h2 className="info-band-title">PAINT-SAFE BRIDAL FLORAL &amp; RIBBON POLICY</h2>
          <p className="info-band-sub">Included Styling &amp; Outside Florist Guidelines</p>

          <div className="info-grid-2">
            <div className="info-card mg-slide-left">
              <Flower2 size={28} color="#7C5F25" aria-hidden="true" />
              <h3>Permitted &amp; Recommended</h3>
              <ul className="info-checklist">
                <li>
                  <Check size={16} color="#7C5F25" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{preventOrphan('Soft cotton, organza, or satin ribbons tied around mirrors and handles')}</span>
                </li>
                <li>
                  <Check size={16} color="#7C5F25" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{preventOrphan('Padded florist foam collars and paint-safe suction cups on modern clearcoats')}</span>
                </li>
                <li>
                  <Check size={16} color="#7C5F25" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{preventOrphan('Colour-matched orchids, ivory roses, tuberose, jasmine, and marigold strands')}</span>
                </li>
                <li>
                  <Check size={16} color="#7C5F25" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{preventOrphan('Outside wedding florists welcome at zero extra surcharge with prior coordination')}</span>
                </li>
              </ul>
            </div>

            <div className="info-card mg-slide-right" style={{ borderTopColor: '#133922' }}>
              <ShieldCheck size={28} color="#133922" aria-hidden="true" />
              <h3>Strictly Prohibited on Fleet Paint</h3>
              <ul className="info-checklist">
                <li>
                  <X size={16} color="#133922" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{preventOrphan('No cellophane tape, double-sided industrial tape, or adhesive glue on bonnets')}</span>
                </li>
                <li>
                  <X size={16} color="#133922" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{preventOrphan('No bare metal wire, staples, or abrasive zip-ties on chrome or vintage lacquer')}</span>
                </li>
                <li>
                  <X size={16} color="#133922" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{preventOrphan('No wet dye-bleeding garlands or synthetic colour powders near open interiors')}</span>
                </li>
                <li>
                  <X size={16} color="#133922" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{preventOrphan('No heavy structural props mounted directly on heritage brass lamps or roofs')}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ContactBand id="convoy-inquiry" />
      <Footer />
    </main>
  );
};

const EVENT_PACKAGES = [
  {
    title: 'BARAAT ARRIVAL',
    subtitle: '6–8 HRS · OPEN-TOP & CONVERTIBLE',
    description:
      'Staged 30–45 minutes before the band starts. Ideal for the 1934 Crimson & Silver Open-Top Tourer or Misano Red Audi A3 Cabriolet with route-pilot pacing.',
    recommended: '1934 Open-Top Tourer · Audi A3 Cabriolet',
  },
  {
    title: 'VIDAAI & DEPARTURE',
    subtitle: '8 HRS · ACOUSTIC COMFORT',
    description:
      'Plush leather seating and whisper-quiet air conditioning for emotional late-night departures, tailored to heavy bridal lehengas and calm highway drives.',
    recommended: 'Mercedes-Benz E-Class · Honda Civic',
  },
  {
    title: 'GRAND RECEPTION',
    subtitle: '8 HRS / 80 KM · PORTICO PROTOCOL',
    description:
      'Chandelier-ready metallic finishes, white-glove umbrella escort, and coordinated family arrival timing at Chanakya BNR, Radisson Blu, and Capitol Hill.',
    recommended: 'Mercedes-Benz E-Class · Toyota Innova Crysta',
  },
  {
    title: 'PRE-WEDDING SHOOTS',
    subtitle: 'HALF-DAY & GOLDEN HOUR',
    description:
      'Curated vintage and convertible silhouettes staged at Kanke Dam, Patratu Valley hairpins, and heritage estates with custom "Just Married" brass plates.',
    recommended: 'Audi A3 Cabriolet · 1934 Open-Top Tourer',
  },
];

export const EventsPage: React.FC = () => {
  const slideRef = useSlideInRef<HTMLElement>();

  return (
    <main ref={slideRef} className="info-page">
      <style>{INFO_STYLES}</style>
      <InfoHero
        eyebrow="RANCHI CITY & OUTSTATION JHARKHAND"
        title="BARAAT & EVENTS"
        lead="Dedicated wedding-day transport packages across Baraat entries, serene Vidaais, grand receptions, and golden-hour pre-wedding shoots."
      />

      <section className="info-band sand">
        <div className="info-container">
          <h2 className="info-band-title">CEREMONY PACKAGES</h2>
          <p className="info-band-sub">Tailored Duration, Decor &amp; Chauffeur Etiquette</p>

          <div className="info-grid-2">
            {EVENT_PACKAGES.map((pkg, idx) => (
              <article
                key={pkg.title}
                className={`info-card ${idx % 2 === 0 ? 'mg-slide-left' : 'mg-slide-right'}`}
              >
                <p className="info-card-meta">{pkg.subtitle}</p>
                <h3>{pkg.title}</h3>
                <p className="info-copy info-prose" style={{ margin: 0 }}>
                  {renderText(pkg.description)}
                </p>
                <p
                  style={{
                    fontFamily: 'DINBoldCondensed, sans-serif',
                    fontSize: '1rem',
                    letterSpacing: '0.06em',
                    color: '#133922',
                    margin: '8px 0 0',
                    textTransform: 'uppercase',
                  }}
                >
                  Recommended: <span style={{ color: '#7C5F25' }}>{pkg.recommended}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="info-band grey">
        <div className="info-container info-split">
          <div className="info-split-copy mg-slide-left">
            <p className="info-band-sub" style={{ marginBottom: 12 }}>
              PRIMARY &amp; OUTSTATION COVERAGE
            </p>
            <h2 className="info-band-title">SERVING ALL JHARKHAND</h2>
            <p className="info-copy">{preventOrphan(SERVICE_COVERAGE.terms)}</p>

            <div className="coverage-chips">
              <span className="coverage-chip">{SERVICE_COVERAGE.primary} (Base)</span>
              {SERVICE_COVERAGE.outstation.map((city) => (
                <span key={city} className="coverage-chip">
                  {city}
                </span>
              ))}
            </div>

            <Link to="/fleet" className="button stroke gold w250">
              BROWSE ALL VEHICLES
              <span className="mg-link-arrow" aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="info-image-frame mg-slide-right">
            <img
              src={`${import.meta.env.BASE_URL}showcase/toyota-innova-crysta-white.webp`}
              alt="White Toyota Innova Crysta staged for destination Jharkhand wedding"
            />
          </div>
        </div>
      </section>

      <section className="info-band sand">
        <div className="info-container">
          <h2 className="info-band-title">KEY BOOKING QUESTIONS</h2>
          <p className="info-band-sub">Quick Policy Preview Before You Reserve</p>

          <div className="info-grid-3">
            {FAQ_ITEMS.slice(0, 3).map((item, idx) => (
              <article
                key={item.id}
                className={`info-card ${idx % 2 === 0 ? 'mg-slide-left' : 'mg-slide-right'}`}
              >
                <h3>{item.question}</h3>
                <p className="info-copy info-prose" style={{ margin: 0, fontSize: '0.94rem' }}>
                  {preventOrphan(item.answer)}
                </p>
              </article>
            ))}
          </div>

          <div className="info-cta-row" style={{ marginTop: 40 }}>
            <Link to="/faq" className="button stroke gold w250">
              VIEW ALL 6 FAQS
              <span className="mg-link-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <ContactBand id="events-inquiry" />
      <Footer />
    </main>
  );
};

export const VenuesPage: React.FC = () => {
  const slideRef = useSlideInRef<HTMLElement>();

  return (
    <main ref={slideRef} className="info-page">
      <style>{INFO_STYLES}</style>
      <InfoHero
        eyebrow="12 TRUSTED RANCHI VENUES & SERVICE DIVISIONS"
        title="VENUES & PARTNERS"
        lead="Coordinated portico access, baraat staging, floral styling, and standby vehicle support across Ranchi’s finest wedding destinations."
      />

      <section className="info-band sand">
        <div className="info-container">
          <h2 className="info-band-title">RANCHI HOSPITALITY &amp; ATELIER NETWORK</h2>
          <p className="info-band-sub">
            {RANCHI_HERITAGE.title} · {RANCHI_HERITAGE.weddingsServed}
          </p>

          <div className="venue-partner-grid">
            {VENUES_AND_PARTNERS.map((partner, idx) => (
              <article
                key={partner.slug}
                className={`venue-tile ${idx % 2 === 0 ? 'mg-slide-left' : 'mg-slide-right'}`}
              >
                <div>
                  <p className="venue-tile-cat">{partner.category}</p>
                  <h3>{partner.name}</h3>
                  <p>{preventOrphan(partner.description)}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="info-cta-row" style={{ marginTop: 52 }}>
            <Link to="/fleet" className="button stroke gold w250">
              VIEW MATCHING FLEET
              <span className="mg-link-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <ContactBand id="venues-inquiry" />
      <Footer />
    </main>
  );
};

export const StoriesPage: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const slideRef = useSlideInRef<HTMLElement>(selectedYear);

  const years = useMemo(() => {
    const unique = Array.from(new Set(WEDDING_STORIES.map((s) => s.year)));
    return unique.sort((a, b) => Number(b) - Number(a));
  }, []);

  const filteredStories = useMemo(() => {
    if (selectedYear === 'all') return WEDDING_STORIES;
    return WEDDING_STORIES.filter((s) => s.year === selectedYear);
  }, [selectedYear]);

  return (
    <main ref={slideRef} className="info-page">
      <style>{INFO_STYLES}</style>
      <InfoHero
        eyebrow="REAL RANCHI WEDDING DISPATCHES"
        title="STORIES"
        lead="Highlights from baraat processions, Chanakya BNR receptions, and Patratu Valley shoots driven by our chauffeur team."
      />

      <section className="info-band sand">
        <div className="info-container">
          <div className="story-filter-row" role="group" aria-label="Filter stories by year">
            <button
              type="button"
              className={`story-filter-btn ${selectedYear === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedYear('all')}
            >
              All Years
            </button>
            {years.map((yr) => (
              <button
                key={yr}
                type="button"
                className={`story-filter-btn ${selectedYear === yr ? 'active' : ''}`}
                onClick={() => setSelectedYear(yr)}
              >
                {yr}
              </button>
            ))}
          </div>

          <div className="info-grid-3">
            {filteredStories.map((story, idx) => (
              <article
                key={story.id}
                className={`story-card ${idx % 2 === 0 ? 'mg-slide-left' : 'mg-slide-right'}`}
              >
                <div className="story-card-img">
                  <img src={story.image} alt={`${story.title} — ${story.venue}`} />
                  <span className="story-year-pill">{story.year}</span>
                </div>
                <div className="story-card-body">
                  <p className="info-card-meta">
                    <Camera size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                    {story.venue}
                  </p>
                  <h3
                    style={{
                      fontFamily: 'DINBoldCondensed, sans-serif',
                      fontSize: '1.5rem',
                      textTransform: 'uppercase',
                      color: '#133922',
                      margin: 0,
                      textWrap: 'balance',
                    }}
                  >
                    {story.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: 'DINMediumCondensed, sans-serif',
                      fontSize: '0.92rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: '#7C5F25',
                      margin: 0,
                    }}
                  >
                    {story.carName}
                  </p>
                  <p className="info-copy info-prose" style={{ margin: '6px 0 0', fontSize: '0.94rem' }}>
                    {preventOrphan(story.excerpt)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactBand id="stories-inquiry" />
      <Footer />
    </main>
  );
};

export const FaqPage: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const slideRef = useSlideInRef<HTMLElement>();

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <main ref={slideRef} className="info-page">
      <style>{INFO_STYLES}</style>
      <InfoHero
        eyebrow="TRANSPARENT RANCHI POLICIES"
        title="FREQUENTLY ASKED QUESTIONS"
        lead="Everything you need to know about lagan booking deposits, baraat delays, paint-safe floral rules, rescheduling, chauffeur attire, and vintage car practicalities."
      />

      <section className="info-band sand">
        <div className="info-container">
          <div className="faq-accordion" role="list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`faq-row ${idx % 2 === 0 ? 'mg-slide-left' : 'mg-slide-right'}`}
                  data-open={isOpen ? 'true' : 'false'}
                  role="listitem"
                >
                  <button
                    id={triggerId}
                    type="button"
                    className="faq-row-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item.id)}
                  >
                    <span className="faq-row-num">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="faq-row-q">{item.question}</span>
                    <ChevronDown size={22} className="faq-row-chevron" aria-hidden="true" />
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="faq-row-panel"
                  >
                    <div className="faq-row-panel-inner">
                      <p className="faq-row-answer">{preventOrphan(item.answer)}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="faq-concierge-banner mg-slide-left">
            <div>
              <p className="info-card-meta" style={{ marginBottom: 6 }}>
                <Sparkles size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                STILL HAVE A QUESTION?
              </p>
              <p className="info-copy" style={{ color: '#ffffff', margin: '0 auto' }}>
                {preventOrphan(
                  'Speak directly with our Ranchi wedding concierge for custom route quotes or peak lagan availability.'
                )}
              </p>
            </div>
            <a
              href={buildWhatsAppUrl('Royal Wedding Fleet')}
              target="_blank"
              rel="noopener noreferrer"
              className="button stroke gold"
            >
              <MessageCircle size={16} style={{ verticalAlign: 'middle', marginRight: 8 }} />
              WHATSAPP CONCIERGE
              <span className="mg-link-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <ContactBand id="faq-inquiry" />
      <Footer />
    </main>
  );
};

export const ContactPage: React.FC = () => {
  const slideRef = useSlideInRef<HTMLElement>();

  return (
    <main ref={slideRef} className="info-page">
      <style>{INFO_STYLES}</style>
      <InfoHero
        eyebrow="KANKE ROAD SHOWROOM & 24/7 LAGAN DISPATCH"
        title="CONTACT US"
        lead="Visit our Ranchi showroom by appointment to inspect luxury interiors and vintage coachwork, or message our concierge instantly for wedding-date availability."
      />

      <section className="info-band sand">
        <div className="info-container">
          <div className="info-contact-cards">
            <div className="info-card mg-slide-left">
              <MapPin size={26} color="#7C5F25" aria-hidden="true" />
              <h3>Showroom Address</h3>
              <p className="info-copy" style={{ margin: 0 }}>
                {CONTACT_INFO.company}
                <br />
                {CONTACT_INFO.address}
                <br />
                {preventOrphan(CONTACT_INFO.regNote)}
              </p>
            </div>

            <div className="info-card mg-slide-right">
              <Phone size={26} color="#7C5F25" aria-hidden="true" />
              <h3>Direct Concierge</h3>
              <p className="info-copy" style={{ margin: 0 }}>
                <a href={CONTACT_INFO.phoneHref} style={{ color: '#133922', fontWeight: 600 }}>
                  {CONTACT_INFO.phone}
                </a>
                <br />
                <Mail size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                <a href={`mailto:${CONTACT_INFO.email}`} style={{ color: '#133922' }}>
                  {CONTACT_INFO.email}
                </a>
              </p>
            </div>

            <div className="info-card mg-slide-left">
              <Clock size={26} color="#7C5F25" aria-hidden="true" />
              <h3>Opening Hours</h3>
              <p className="info-copy" style={{ margin: 0 }}>
                {CONTACT_INFO.hoursWeekday}
                <br />
                {CONTACT_INFO.hoursPeak}
                <br />
                {preventOrphan(CONTACT_INFO.hoursNote)}
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactBand id="contact-form" />
      <Footer />
    </main>
  );
};

const LEGAL_SLUGS = [
  { slug: 'privacy', label: 'Privacy Policy' },
  { slug: 'consent', label: 'Inquiry Consent' },
  { slug: 'terms', label: 'Terms & Policies' },
  { slug: 'sitemap', label: 'Sitemap' },
  { slug: 'hours', label: 'Opening Hours' },
] as const;

export const LegalPage: React.FC = () => {
  const { slug = 'terms' } = useParams<{ slug: string }>();
  const activeSlug = LEGAL_SLUGS.some((item) => item.slug === slug) ? slug : 'terms';
  const slideRef = useSlideInRef<HTMLElement>(activeSlug);

  const titles: Record<string, { eyebrow: string; title: string; lead: string }> = {
    privacy: {
      eyebrow: 'DATA PROTECTION & DISCRETION',
      title: 'PRIVACY POLICY',
      lead: 'How Wedding Car Rental Ranchi safeguards your family contact details, event venues, and wedding schedules.',
    },
    consent: {
      eyebrow: 'COMMUNICATION CONSENT',
      title: 'INQUIRY CONSENT',
      lead: 'Clear permissions regarding phone calls, WhatsApp quotes, and follow-up messages for your booking request.',
    },
    terms: {
      eyebrow: 'BOOKING & FLEET STANDARDS',
      title: 'TERMS & POLICIES',
      lead: 'Deposit terms, overtime grace periods, paint-safe floral guidelines, cancellation windows, and vintage transport rules.',
    },
    sitemap: {
      eyebrow: 'SITE DIRECTORY',
      title: 'SITEMAP',
      lead: 'Complete index of pages, luxury flagships, heritage vintage icons, and policy resources.',
    },
    hours: {
      eyebrow: 'SHOWROOM & DISPATCH SCHEDULE',
      title: 'OPENING HOURS',
      lead: 'Kanke Road viewing hours and 24/7 peak lagan chauffeur dispatch availability across Ranchi and Jharkhand.',
    },
  };

  const meta = titles[activeSlug];

  return (
    <main ref={slideRef} className="info-page">
      <style>{INFO_STYLES}</style>
      <InfoHero eyebrow={meta.eyebrow} title={meta.title} lead={meta.lead} />

      <section className="info-band sand">
        <div className="info-container">
          <nav className="legal-tabs" aria-label="Legal and information sections">
            {LEGAL_SLUGS.map((tab) => (
              <Link
                key={tab.slug}
                to={`/legal/${tab.slug}`}
                className={`legal-tab ${activeSlug === tab.slug ? 'active' : ''}`}
              >
                {tab.label}
              </Link>
            ))}
          </nav>

          {activeSlug === 'privacy' && (
            <div className="info-card mg-slide-left">
              <h3>Client Privacy &amp; Discretion</h3>
              <p className="info-copy info-prose">
                {preventOrphan(
                  'We collect only the information required to confirm vehicle availability and stage your wedding arrival — typically your wedding date, pickup venue/area, preferred vehicle, and phone or WhatsApp number.'
                )}
              </p>
              <p className="info-copy info-prose">
                {preventOrphan(
                  'Family addresses, guest itineraries, and event photography are never sold or shared with third-party marketers. Client event photos are published in our gallery solely with explicit couple or family approval.'
                )}
              </p>
              <p className="info-copy info-prose" style={{ margin: '0 auto' }}>
                To request deletion of your inquiry record, email{' '}
                <a href={`mailto:${CONTACT_INFO.email}`} style={{ color: '#7C5F25' }}>
                  {CONTACT_INFO.email}
                </a>
                .
              </p>
            </div>
          )}

          {activeSlug === 'consent' && (
            <div className="info-card mg-slide-right">
              <h3>Inquiry &amp; WhatsApp Consent</h3>
              <p className="info-copy info-prose">
                {preventOrphan(
                  'By submitting the availability form or clicking a WhatsApp reservation link, you consent to Wedding Car Rental Ranchi contacting you regarding vehicle availability, package quotes, floral styling coordination, and dispatch timing for your stated event date.'
                )}
              </p>
              <p className="info-copy info-prose" style={{ margin: '0 auto' }}>
                {preventOrphan(
                  'We do not send automated promotional spam. You may withdraw consent at any time by replying STOP on WhatsApp or emailing our Kanke Road concierge desk.'
                )}
              </p>
            </div>
          )}

          {activeSlug === 'terms' && (
            <div className="info-grid-2">
              {FAQ_ITEMS.map((item, idx) => (
                <article
                  key={item.id}
                  className={`info-card ${idx % 2 === 0 ? 'mg-slide-left' : 'mg-slide-right'}`}
                >
                  <h3>{item.question}</h3>
                  <p className="info-copy info-prose" style={{ margin: 0, fontSize: '0.96rem' }}>
                    {preventOrphan(item.answer)}
                  </p>
                </article>
              ))}
            </div>
          )}

          {activeSlug === 'hours' && (
            <div className="info-grid-2">
              <div className="info-card mg-slide-left">
                <Clock size={26} color="#7C5F25" aria-hidden="true" />
                <h3>Showroom Viewing &amp; Bookings</h3>
                <p className="info-copy" style={{ margin: 0 }}>
                  {CONTACT_INFO.hoursWeekday}
                  <br />
                  {preventOrphan(CONTACT_INFO.hoursNote)}
                </p>
              </div>
              <div className="info-card mg-slide-right">
                <Car size={26} color="#7C5F25" aria-hidden="true" />
                <h3>Chauffeur Dispatch Window</h3>
                <p className="info-copy" style={{ margin: 0 }}>
                  {CONTACT_INFO.hoursPeak}
                  <br />
                  {preventOrphan(
                    `${GUARANTEE_NOTE.arrivalWindow} early staging ahead of scheduled muhurat times.`
                  )}
                </p>
              </div>
            </div>
          )}

          {activeSlug === 'sitemap' && (
            <div className="sitemap-grid">
              <div className="info-card mg-slide-left">
                <h3>Core Pages</h3>
                <ul className="sitemap-list">
                  <li>
                    <Link to="/">Home</Link>
                  </li>
                  <li>
                    <Link to="/fleet">All Wedding Fleet (12)</Link>
                  </li>
                  <li>
                    <Link to="/vintage">Heritage Vintage Fleet (6)</Link>
                  </li>
                  <li>
                    <Link to="/convoy">Convoy &amp; Decor</Link>
                  </li>
                  <li>
                    <Link to="/events">Baraat &amp; Events</Link>
                  </li>
                  <li>
                    <Link to="/venues">Venues &amp; Partners</Link>
                  </li>
                  <li>
                    <Link to="/stories">Wedding Stories</Link>
                  </li>
                  <li>
                    <Link to="/about">About Our Heritage</Link>
                  </li>
                  <li>
                    <Link to="/faq">FAQ &amp; Policies</Link>
                  </li>
                  <li>
                    <Link to="/contact">Contact Us</Link>
                  </li>
                </ul>
              </div>

              <div className="info-card mg-slide-right">
                <h3>Royal Luxury Fleet</h3>
                <ul className="sitemap-list">
                  {ALL_CARS.filter((c) => c.category === 'luxury').map((c) => (
                    <li key={c.slug}>
                      <Link to={`/car/${c.slug}`}>{c.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="info-card mg-slide-left">
                <h3>Heritage Vintage Fleet</h3>
                <ul className="sitemap-list">
                  {ALL_CARS.filter((c) => c.category === 'vintage').map((c) => (
                    <li key={c.slug}>
                      <Link to={`/car/${c.slug}`}>{c.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      <ContactBand id="legal-inquiry" />
      <Footer />
    </main>
  );
};
