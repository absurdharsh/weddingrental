import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Calculator,
  Camera,
  Check,
  ChevronRight,
  Film,
  Flower2,
  Fuel,
  Images,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
} from 'lucide-react';
import { ALL_CARS, getCarBySlug, getNextCar } from '../data/fleet';
import { GUARANTEE_NOTE, RANCHI_HERITAGE, buildWhatsAppUrl } from '../data/policies';
import { ShowcaseLightbox } from '../components/ShowcaseLightbox';
import { BookingModal } from '../components/BookingModal';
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

export const CarDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const car = useMemo(() => {
    return (slug ? getCarBySlug(slug) : undefined) ?? ALL_CARS[0];
  }, [slug]);

  const nextCar = useMemo(() => getNextCar(car.slug), [car.slug]);
  const slideRef = useSlideInRef<HTMLElement>(car.slug);

  const [activeImage, setActiveImage] = useState<string>(car.showcaseImg);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    setActiveImage(car.showcaseImg);
    setLightboxOpen(false);
    setLightboxIndex(0);
    setBookingOpen(false);
    window.scrollTo(0, 0);
  }, [car.slug, car.showcaseImg]);

  const combinedGallery = useMemo(() => {
    const list: string[] = [];
    const pushUnique = (src?: string) => {
      if (src && !list.includes(src)) list.push(src);
    };
    pushUnique(car.showcaseImg);
    car.galleryImages.forEach(pushUnique);
    car.realEvents.forEach((ev) => {
      if (ev.kind !== 'clip') pushUnique(ev.src);
    });
    return list;
  }, [car.showcaseImg, car.galleryImages, car.realEvents]);

  const openLightboxForSrc = (src?: string) => {
    if (!src) {
      setLightboxIndex(0);
      setLightboxOpen(true);
      return;
    }
    const idx = combinedGallery.indexOf(src);
    setLightboxIndex(idx >= 0 ? idx : 0);
    setLightboxOpen(true);
  };

  const handleScrollToInquiry = () => {
    const el = document.getElementById('car-inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setBookingOpen(true);
    }
  };

  const pkg = car.packageBreakdown;
  const whatsappUrl = buildWhatsAppUrl(car.name);
  const categoryLabel = car.category === 'luxury' ? 'LUXURY' : 'VINTAGE';
  const categoryRoute = car.category === 'luxury' ? '/fleet?collection=luxury' : '/vintage';

  return (
    <main ref={slideRef} className="car-detail-mg">
      <style>{`
        .car-detail-mg {
          background-color: #ebe7de;
          color: #133922;
          padding-top: 196px;
          min-height: 100vh;
          overflow-x: clip;
        }

        .detail-inner {
          width: min(100% - 60px, 1280px);
          margin: 0 auto;
        }

        .detail-breadcrumb {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.9rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #133922;
          margin-bottom: 24px;
        }

        .detail-breadcrumb a {
          color: #133922;
          text-decoration: none;
          transition: color 0.25s ease;
        }

        .detail-breadcrumb a:hover {
          color: #7C5F25;
        }

        .detail-breadcrumb .current {
          color: #7C5F25;
        }

        .detail-header {
          border-bottom: 2px solid #c2a05b;
          padding-bottom: 36px;
          margin-bottom: 42px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
          justify-items: center;
          text-align: center;
        }

        .detail-badge {
          display: inline-block;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.88rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #7C5F25;
          margin-bottom: 10px;
          text-wrap: balance;
        }

        .detail-header h1 {
          font-family: DINCondensed, sans-serif;
          font-size: 4.8rem;
          line-height: 0.95em;
          letter-spacing: 0.24rem;
          text-transform: uppercase;
          color: #133922;
          margin: 0 auto;
          text-wrap: balance;
        }

        .detail-subtitle {
          margin: 14px auto 0;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 1.15rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #133922;
          opacity: 0.82;
          text-wrap: balance;
        }

        .detail-meta-strip {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 14px;
        }

        .detail-misc-line {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 1rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #133922;
        }

        .detail-misc-line .sep {
          color: #7C5F25;
          margin: 0 12px;
        }

        .detail-rate {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 2.3rem;
          line-height: 1;
          letter-spacing: 0.04em;
          color: #7C5F25;
          text-transform: uppercase;
          margin: 0;
        }

        .detail-cta-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 12px;
          margin-top: 6px;
        }

        .detail-btn-solid-gold {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 16px 24px;
          border: 2px solid #7C5F25;
          background: #7C5F25;
          color: #ffffff;
          text-decoration: none;
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.28s ease;
        }

        .detail-btn-solid-gold:hover {
          background: #133922;
          border-color: #133922;
          color: #ffffff;
        }

        .detail-btn-inline {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 4px;
        }

        .detail-gallery-stage {
          margin-bottom: 64px;
        }

        .detail-main-image-btn {
          position: relative;
          display: block;
          width: 100%;
          aspect-ratio: 16 / 9;
          padding: 0;
          border: none;
          background: #152a16;
          overflow: hidden;
          cursor: pointer;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.12), 0 10px 10px -5px rgba(0, 0, 0, 0.05);
        }

        .detail-main-image-btn img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }

        .detail-main-image-btn:hover img {
          transform: scale(1.03);
        }

        .detail-zoom-pill {
          position: absolute;
          right: 20px;
          bottom: 20px;
          background: rgba(21, 42, 22, 0.88);
          border: 1.5px solid #c2a05b;
          color: #ffffff;
          padding: 10px 16px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: DINBoldCondensed, sans-serif;
          font-size: 0.9rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .detail-thumbs {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: 12px;
          margin-top: 14px;
        }

        .detail-thumb-btn {
          position: relative;
          aspect-ratio: 16 / 10;
          padding: 0;
          border: 2px solid transparent;
          background: #f2eee7;
          overflow: hidden;
          cursor: pointer;
          transition: border-color 0.25s ease, transform 0.25s ease;
        }

        .detail-thumb-btn.active,
        .detail-thumb-btn:hover {
          border-color: #c2a05b;
          transform: translateY(-2px);
        }

        .detail-thumb-btn img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .detail-section {
          padding: 72px 0;
          overflow-x: clip;
        }

        .detail-section.grey {
          background-color: #dad6cc;
        }

        .detail-section.grey .detail-section-sub,
        .next-car-band .detail-section-sub,
        .next-car-rate {
          color: #644B1A;
        }

        .detail-section.sand {
          background-color: #ebe7de;
        }

        .detail-section-title {
          font-family: DINCondensed, sans-serif;
          font-size: 3.2rem;
          line-height: 0.98em;
          letter-spacing: 0.2rem;
          text-transform: uppercase;
          color: #133922;
          margin: 0 auto 12px;
          text-align: center;
          text-wrap: balance;
        }

        .detail-section-sub {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 1rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #7C5F25;
          margin: 0 auto 36px;
          text-align: center;
          text-wrap: balance;
        }

        .specs-two-col {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
          gap: 40px;
          align-items: start;
        }

        .spec-table {
          background: #f2eee7;
          border-top: 2px solid #133922;
          border-bottom: 2px solid #133922;
        }

        .spec-row {
          display: flex;
          justify-content: space-between;
          gap: 18px;
          padding: 16px 20px;
          border-bottom: 1px solid rgba(19, 57, 34, 0.16);
        }

        .spec-row:last-child {
          border-bottom: none;
        }

        .spec-key {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.92rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #7C5F25;
          flex: 0 0 42%;
        }

        .spec-val {
          font-family: DINRegular, sans-serif;
          font-size: 0.96rem;
          color: #133922;
          text-align: right;
          flex: 1;
        }

        .package-card-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .package-cell {
          background: #f2eee7;
          border-top: 3px solid #c2a05b;
          padding: 20px 22px;
          box-shadow: 0 10px 18px -10px rgba(0, 0, 0, 0.08);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .package-cell.full {
          grid-column: 1 / -1;
          background: #152a16;
          color: #ffffff;
          border-top: 3px solid #c2a05b;
        }

        .package-cell-label {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.85rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #7C5F25;
          margin-bottom: 8px;
          text-wrap: balance;
        }

        .package-cell.full .package-cell-label {
          color: #c2a05b;
        }

        .package-cell-value {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.45rem;
          line-height: 1.15;
          color: #133922;
          margin: 0;
          text-wrap: balance;
        }

        .package-cell.full .package-cell-value {
          color: #ffffff;
          font-size: 1.8rem;
        }

        .package-cell-copy {
          font-family: DINLight, sans-serif;
          font-size: 0.94rem;
          line-height: 1.55;
          color: #133922;
          margin: 6px auto 0;
          max-width: 560px;
          text-wrap: pretty;
        }

        .package-cell.full .package-cell-copy {
          color: rgba(255, 255, 255, 0.86);
        }

        .convoy-rate-line {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 16px;
          width: 100%;
          margin-top: 14px;
          padding-top: 14px;
          border-top: 1px solid rgba(194, 160, 91, 0.35);
        }

        .convoy-rate-num {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.8rem;
          color: #c2a05b;
          text-transform: uppercase;
        }

        .description-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
          gap: 48px;
          align-items: start;
        }

        .description-copy {
          font-family: DINLight, sans-serif;
          font-size: 1.1rem;
          line-height: 1.75;
          color: #133922;
          margin: 0 0 28px;
          max-width: 58ch;
          text-align: left;
          text-wrap: pretty;
        }

        .highlights-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
          gap: 16px;
        }

        .highlight-box {
          background: #f2eee7;
          padding: 20px;
          border-bottom: 3px solid #133922;
          text-align: center;
        }

        .highlight-box h4 {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.15rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #7C5F25;
          margin: 0 0 12px;
          text-wrap: balance;
        }

        .highlight-box ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .highlight-box li {
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 8px;
          font-family: DINRegular, sans-serif;
          font-size: 0.94rem;
          color: #133922;
          text-wrap: pretty;
        }

        .reviews-stack {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .review-card {
          background: #f2eee7;
          padding: 26px 28px;
          border-top: 3px solid #c2a05b;
          box-shadow: 0 10px 20px -12px rgba(0, 0, 0, 0.1);
          text-align: center;
        }

        .review-quote {
          font-family: DINLight, sans-serif;
          font-size: 1.04rem;
          line-height: 1.65;
          color: #133922;
          margin: 12px auto 14px;
          max-width: 560px;
          text-align: center;
          text-wrap: pretty;
        }

        .review-author {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 0.95rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #133922;
        }

        .trust-inline-banner {
          margin-top: 40px;
          background: #152a16;
          color: #ffffff;
          padding: 32px 28px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 18px;
          border-top: 4px solid #c2a05b;
        }

        .trust-inline-banner strong {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.35rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #c2a05b;
          display: block;
          margin-bottom: 6px;
          text-wrap: balance;
        }

        .trust-inline-banner span {
          display: block;
          max-width: 760px;
          margin: 0 auto;
          font-family: DINLight, sans-serif;
          font-size: 0.96rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.88);
          text-wrap: pretty;
        }

        .events-grid-mg {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .event-photo-tile {
          display: flex;
          flex-direction: column;
          text-align: center;
          align-items: center;
          padding: 0;
          background: #f2eee7;
          border: 1px solid rgba(19, 57, 34, 0.14);
          cursor: pointer;
          overflow: hidden;
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }

        .event-photo-tile:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.12);
        }

        .event-photo-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3;
          overflow: hidden;
          background: #152a16;
        }

        .event-photo-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.55s ease;
        }

        .event-photo-tile:hover .event-photo-frame img {
          transform: scale(1.05);
        }

        .event-badge-overlay {
          position: absolute;
          top: 12px;
          left: 12px;
          background: rgba(21, 42, 22, 0.88);
          color: #c2a05b;
          padding: 6px 12px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.78rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .event-body {
          padding: 20px;
          text-align: center;
          width: 100%;
        }

        .event-venue {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.82rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #7C5F25;
          margin: 0 0 6px;
        }

        .event-title {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.3rem;
          text-transform: uppercase;
          color: #133922;
          margin: 0 0 8px;
          text-wrap: balance;
        }

        .event-caption {
          font-family: DINLight, sans-serif;
          font-size: 0.92rem;
          line-height: 1.5;
          color: #133922;
          margin: 0 auto;
          text-align: center;
          text-wrap: pretty;
        }

        .event-placeholder-tile {
          background: #f2eee7;
          border: 1.5px dashed #c2a05b;
          padding: 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          text-align: center;
          min-height: 290px;
        }

        .placeholder-icon-badge {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 1.5px solid #c2a05b;
          color: #7C5F25;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
        }

        .placeholder-tag {
          display: inline-block;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.78rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #7C5F25;
          border-bottom: 1px solid #c2a05b;
          padding-bottom: 2px;
          margin-bottom: 10px;
        }

        .next-car-band {
          background: #dad6cc;
          padding: 72px 0;
          border-top: 2px solid #c2a05b;
          overflow-x: clip;
        }

        .next-car-card {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 44px;
          align-items: center;
        }

        .next-car-image {
          display: block;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.12);
          background: #152a16;
        }

        .next-car-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }

        .next-car-image:hover img {
          transform: scale(1.04);
        }

        .next-car-copy {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .next-car-copy h3 {
          font-family: DINCondensed, sans-serif;
          font-size: 3.4rem;
          line-height: 0.96em;
          letter-spacing: 0.2rem;
          text-transform: uppercase;
          color: #133922;
          margin: 8px auto 12px;
          text-wrap: balance;
        }

        .next-car-meta {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 1rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #133922;
          margin-bottom: 10px;
          text-wrap: balance;
        }

        .next-car-rate {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.8rem;
          color: #644B1A;
          margin: 0 0 26px;
        }

        @media (max-width: 1024px) {
          .car-detail-mg {
            padding-top: 144px;
          }

          .detail-header,
          .specs-two-col,
          .description-grid,
          .next-car-card {
            grid-template-columns: 1fr;
          }

          .detail-meta-strip {
            align-items: center;
            text-align: center;
          }

          .detail-cta-row {
            justify-content: center;
          }

          .events-grid-mg {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 767px) {
          .car-detail-mg {
            padding-top: 144px;
          }

          .detail-inner {
            width: min(100% - 30px, 1280px);
          }

          .detail-header h1 {
            font-size: 2.9rem;
            letter-spacing: 0.14rem;
          }

          .detail-section {
            padding: 52px 0;
          }

          .detail-section-title,
          .next-car-copy h3 {
            font-size: 2.2rem;
            letter-spacing: 0.12rem;
          }

          .package-card-grid,
          .events-grid-mg {
            grid-template-columns: 1fr;
          }

          .spec-row {
            flex-direction: column;
            gap: 4px;
          }

          .spec-val {
            text-align: left;
          }

          .detail-cta-row {
            width: 100%;
          }

          .detail-cta-row > * {
            flex: 1 1 100%;
          }
        }
      `}</style>

      {/* Top Vehicle Hero Summary */}
      <section className="detail-inner">
        <nav className="detail-breadcrumb" aria-label="Breadcrumb">
          <Link to="/fleet">FLEET</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <Link to={categoryRoute}>{categoryLabel}</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span className="current">{car.name}</span>
        </nav>

        <header className="detail-header">
          <div>
            <span className="detail-badge">
              {car.badgeAccent} · {car.locationHub}
            </span>
            <h1>{car.name}</h1>
            <p className="detail-subtitle">
              {renderText(car.chauffeurTier)} · {car.seating} · Plate {car.plateCode}
            </p>
          </div>

          <div className="detail-meta-strip">
            <div className="detail-misc-line">
              <span>YEAR {car.year}</span>
              <span className="sep">|</span>
              <span>{pkg.baseDurationKm}</span>
            </div>
            <h3 className="detail-rate">{car.rate}</h3>
            <div className="detail-cta-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="detail-btn-solid-gold"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>WHATSAPP AVAILABILITY</span>
              </a>
              <button
                type="button"
                className="button stroke gold detail-btn-inline"
                onClick={handleScrollToInquiry}
              >
                REQUEST BOOKING
                <span className="mg-link-arrow" aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                className="button stroke gold detail-btn-inline"
                onClick={() => setBookingOpen(true)}
              >
                <Calculator size={16} aria-hidden="true" />
                <span>ESTIMATOR</span>
              </button>
            </div>
          </div>
        </header>

        {/* Full-width 16:9 Showcase + Thumbnails */}
        <div className="detail-gallery-stage">
          <button
            type="button"
            className="detail-main-image-btn"
            onClick={() => openLightboxForSrc(activeImage)}
            aria-label={`Open ${car.name} full gallery lightbox`}
          >
            <img src={activeImage} alt={`${car.name} showcase`} />
            <span className="detail-zoom-pill">
              <Images size={16} aria-hidden="true" />
              <span>VIEW GALLERY ({combinedGallery.length})</span>
            </span>
          </button>

          {combinedGallery.length > 1 && (
            <div className="detail-thumbs" role="list" aria-label="Vehicle gallery thumbnails">
              {combinedGallery.map((imgSrc, idx) => (
                <button
                  key={`${imgSrc}-${idx}`}
                  type="button"
                  className={`detail-thumb-btn ${activeImage === imgSrc ? 'active' : ''}`}
                  onClick={() => {
                    setActiveImage(imgSrc);
                    openLightboxForSrc(imgSrc);
                  }}
                  aria-label={`View ${car.name} photo ${idx + 1}`}
                >
                  <img src={imgSrc} alt={`${car.name} gallery thumbnail ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* TECHNICAL & PACKAGE DATA */}
      <section className="detail-section grey">
        <div className="detail-inner">
          <h2 className="detail-section-title">TECHNICAL &amp; PACKAGE DATA</h2>
          <p className="detail-section-sub">
            Transparent Ranchi Chauffeur Tariff · Zero Hidden Surcharges
          </p>

          <div className="specs-two-col">
            <div
              className="spec-table mg-slide-left"
              role="table"
              aria-label={`${car.name} specifications`}
            >
              <div className="spec-row" role="row">
                <span className="spec-key" role="rowheader">
                  Collection
                </span>
                <span className="spec-val" role="cell">
                  {car.category === 'luxury' ? 'Royal Luxury Fleet' : 'Heritage Vintage Fleet'}
                </span>
              </div>
              <div className="spec-row" role="row">
                <span className="spec-key" role="rowheader">
                  Model Year
                </span>
                <span className="spec-val" role="cell">
                  {car.year}
                </span>
              </div>
              <div className="spec-row" role="row">
                <span className="spec-key" role="rowheader">
                  Dispatch Hub
                </span>
                <span className="spec-val" role="cell">
                  {car.locationHub}
                </span>
              </div>
              <div className="spec-row" role="row">
                <span className="spec-key" role="rowheader">
                  Service Coverage
                </span>
                <span className="spec-val" role="cell">
                  {car.coverage}
                </span>
              </div>
              {car.specs.map((spec) => (
                <div key={spec.label} className="spec-row" role="row">
                  <span className="spec-key" role="rowheader">
                    {spec.label}
                  </span>
                  <span className="spec-val" role="cell">
                    {renderText(spec.value)}
                  </span>
                </div>
              ))}
            </div>

            <div className="package-card-grid mg-slide-right">
              <div className="package-cell">
                <span className="package-cell-label">
                  <Sparkles size={14} aria-hidden="true" />
                  Base Duration &amp; Distance
                </span>
                <p className="package-cell-value">{pkg.baseDurationKm}</p>
                <p className="package-cell-copy">
                  {preventOrphan(`Standard rate: ${car.rate}`)}
                </p>
              </div>

              <div className="package-cell">
                <span className="package-cell-label">Extra Hour / Extra Km Rate</span>
                <p className="package-cell-value">
                  {formatInr(pkg.extraHourRateInr)} / hr
                </p>
                <p className="package-cell-copy">
                  {preventOrphan(
                    `Extra distance: ${formatInr(pkg.extraKmRateInr)} / km beyond base limit`
                  )}
                </p>
              </div>

              <div className="package-cell">
                <span className="package-cell-label">
                  <Fuel size={14} aria-hidden="true" />
                  Fuel Included
                </span>
                <p className="package-cell-copy" style={{ marginTop: 2 }}>
                  {preventOrphan(pkg.fuelIncluded)}
                </p>
              </div>

              <div className="package-cell">
                <span className="package-cell-label">
                  <UserCheck size={14} aria-hidden="true" />
                  Uniformed Chauffeur
                </span>
                <p className="package-cell-copy" style={{ marginTop: 2 }}>
                  {renderText(pkg.chauffeurIncluded)}
                </p>
              </div>

              <div className="package-cell">
                <span className="package-cell-label">
                  <Flower2 size={14} aria-hidden="true" />
                  Included Floral / Ribbon Decor
                </span>
                <p className="package-cell-copy" style={{ marginTop: 2 }}>
                  {preventOrphan(pkg.floralDecorOptions.included)}
                </p>
              </div>

              <div className="package-cell">
                <span className="package-cell-label">
                  <Flower2 size={14} aria-hidden="true" />
                  Custom Floral Upgrade
                </span>
                <p className="package-cell-copy" style={{ marginTop: 2 }}>
                  {preventOrphan(pkg.floralDecorOptions.customizable)}
                </p>
              </div>

              <div className="package-cell full">
                <span className="package-cell-label">
                  <ShieldCheck size={14} aria-hidden="true" />
                  Multi-Car Baraat Convoy Package
                </span>
                <p className="package-cell-value">{pkg.convoyPackage.title}</p>
                <p className="package-cell-copy">{preventOrphan(pkg.convoyPackage.composition)}</p>
                <p className="package-cell-copy">{preventOrphan(pkg.convoyPackage.note)}</p>
                <div className="convoy-rate-line">
                  <span className="convoy-rate-num">
                    Starting {formatInr(pkg.convoyPackage.startingRateInr)}
                  </span>
                  <Link
                    to="/convoy"
                    className="button stroke gold"
                  >
                    EXPLORE CONVOY TIERS
                    <span className="mg-link-arrow" aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DESCRIPTION, HIGHLIGHTS & CLIENT REVIEWS */}
      <section className="detail-section sand">
        <div className="detail-inner">
          <h2 className="detail-section-title">DESCRIPTION</h2>
          <p className="detail-section-sub">
            Crafted for Ranchi Baraats, Vidaais &amp; Grand Receptions
          </p>

          <div className="description-grid">
            <div className="mg-slide-left">
              <p className="description-copy">{renderText(car.description)}</p>

              <div className="highlights-grid">
                {car.highlights.map((group) => (
                  <div key={group.category} className="highlight-box">
                    <h4>{renderText(group.category)}</h4>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>
                          <Check size={15} color="#7C5F25" style={{ flexShrink: 0 }} aria-hidden="true" />
                          <span>{renderText(item)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="reviews-stack mg-slide-right">
              {car.reviews.map((rev, i) => (
                <blockquote key={i} className="review-card" style={{ margin: 0 }}>
                  <div
                    style={{ display: 'inline-flex', gap: 4 }}
                    aria-label={`${rev.rating} out of 5 stars`}
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={14}
                        fill={star <= Math.round(rev.rating) ? '#7C5F25' : 'transparent'}
                        stroke="#7C5F25"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="review-quote">
                    &ldquo;{renderText(rev.quote)}&rdquo;
                  </p>
                  <div className="review-author">{rev.author}</div>
                </blockquote>
              ))}
            </div>
          </div>

          <div className="trust-inline-banner mg-slide-left">
            <div>
              <strong>{GUARANTEE_NOTE.title}</strong>
              <span>
                {preventOrphan(
                  `${RANCHI_HERITAGE.title} · ${RANCHI_HERITAGE.weddingsServed} · Arrives ${GUARANTEE_NOTE.arrivalWindow} early with standby backup support.`
                )}
              </span>
            </div>
            <Link to="/faq" className="button stroke gold">
              READ BOOKING FAQ
              <span className="mg-link-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* REAL EVENT GALLERY & CLIPS */}
      <section className="detail-section grey">
        <div className="detail-inner">
          <h2 className="detail-section-title">REAL EVENT GALLERY &amp; CLIPS</h2>
          <p className="detail-section-sub">
            Verified Ranchi Weddings &amp; Upcoming Couple Media Slots
          </p>

          <div className="events-grid-mg">
            {car.realEvents.map((ev, idx) =>
              ev.src && ev.kind === 'clip' ? (
                <div
                  key={ev.id}
                  className={`event-photo-tile ${idx % 2 === 0 ? 'mg-slide-left' : 'mg-slide-right'}`}
                >
                  <div className="event-photo-frame">
                    <video
                      src={ev.src}
                      controls
                      playsInline
                      muted
                      loop
                      preload="metadata"
                      aria-label={`${ev.title} — ${ev.venue}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                    <span className="event-badge-overlay" style={{ pointerEvents: 'none' }}>
                      <Film size={13} aria-hidden="true" />
                      <span>EVENT CLIP</span>
                    </span>
                  </div>
                  <div className="event-body">
                    <p className="event-venue">{ev.venue}</p>
                    <h3 className="event-title">{ev.title}</h3>
                    <p className="event-caption">{preventOrphan(ev.caption)}</p>
                  </div>
                </div>
              ) : ev.src ? (
                <button
                  key={ev.id}
                  type="button"
                  className={`event-photo-tile ${idx % 2 === 0 ? 'mg-slide-left' : 'mg-slide-right'}`}
                  onClick={() => openLightboxForSrc(ev.src)}
                  aria-label={`Open ${ev.title} at ${ev.venue}`}
                >
                  <div className="event-photo-frame">
                    <img src={ev.src} alt={`${ev.title} — ${ev.venue}`} />
                    <span className="event-badge-overlay">
                      <Camera size={13} aria-hidden="true" />
                      <span>REAL PHOTO</span>
                    </span>
                  </div>
                  <div className="event-body">
                    <p className="event-venue">{ev.venue}</p>
                    <h3 className="event-title">{ev.title}</h3>
                    <p className="event-caption">{preventOrphan(ev.caption)}</p>
                  </div>
                </button>
              ) : (
                <div
                  key={ev.id}
                  className={`event-placeholder-tile ${idx % 2 === 0 ? 'mg-slide-left' : 'mg-slide-right'}`}
                >
                  <div>
                    <div className="placeholder-icon-badge" aria-hidden="true">
                      {ev.kind === 'clip' ? <Film size={20} /> : <Camera size={20} />}
                    </div>
                    <span className="placeholder-tag">
                      {ev.kind === 'clip' ? 'WEDDING CLIP SLOT' : 'CLIENT PHOTO SLOT'}
                    </span>
                    <p className="event-venue">{ev.venue}</p>
                    <h3 className="event-title">{ev.title}</h3>
                  </div>
                  <p className="event-caption">{preventOrphan(ev.caption)}</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* NEXT VEHICLE TEASER */}
      <section className="next-car-band">
        <div className="detail-inner">
          <p className="detail-section-sub" style={{ marginBottom: 18 }}>
            NEXT VEHICLE
          </p>
          <div className="next-car-card">
            <Link to={`/car/${nextCar.slug}`} className="next-car-image mg-slide-left">
              <img src={nextCar.showcaseImg} alt={nextCar.name} />
            </Link>
            <div className="next-car-copy mg-slide-right">
              <div className="next-car-meta">
                {nextCar.category === 'luxury' ? 'ROYAL LUXURY' : 'HERITAGE VINTAGE'} · YEAR{' '}
                {nextCar.year} · {nextCar.packageBreakdown.baseDurationKm}
              </div>
              <h3>{nextCar.name}</h3>
              <p className="next-car-rate">{nextCar.rate}</p>
              <Link to={`/car/${nextCar.slug}`} className="button stroke gold w250">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  <span>EXPLORE VEHICLE</span>
                  <span className="mg-link-arrow" aria-hidden="true">→</span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContactBand id="car-inquiry" preselectedCar={car.name} />
      <Footer />

      <ShowcaseLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        carTitle={car.name}
        images={combinedGallery}
        initialIndex={lightboxIndex}
      />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        car={{
          name: car.name,
          slug: car.slug,
          category: car.category,
          baseRateInr: car.baseRateInr,
          year: Number(car.year) || 2024,
          hub: car.locationHub,
          chauffeur: car.chauffeurTier,
        }}
      />
    </main>
  );
};

export default CarDetailPage;
