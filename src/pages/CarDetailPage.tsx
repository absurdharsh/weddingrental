import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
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

export const CarDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const car = useMemo(() => {
    return (slug ? getCarBySlug(slug) : undefined) ?? ALL_CARS[0];
  }, [slug]);

  const nextCar = useMemo(() => getNextCar(car.slug), [car.slug]);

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
    car.realEvents.forEach((ev) => pushUnique(ev.src));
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
    <main className="car-detail-mg">
      <style>{`
        .car-detail-mg {
          background-color: #ebe7de;
          color: #133922;
          padding-top: 140px;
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
          color: #c2a05b;
        }

        .detail-breadcrumb .current {
          color: #c2a05b;
        }

        .detail-header {
          border-bottom: 2px solid #c2a05b;
          padding-bottom: 36px;
          margin-bottom: 42px;
          display: grid;
          grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.9fr);
          gap: 36px;
          align-items: end;
        }

        .detail-badge {
          display: inline-block;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.88rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #c2a05b;
          margin-bottom: 10px;
        }

        .detail-header h1 {
          font-family: DINCondensed, sans-serif;
          font-size: 4.8rem;
          line-height: 0.95em;
          letter-spacing: 0.24rem;
          text-transform: uppercase;
          color: #133922;
          margin: 0;
        }

        .detail-subtitle {
          margin: 14px 0 0;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 1.15rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #133922;
          opacity: 0.82;
        }

        .detail-meta-strip {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          text-align: right;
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
          color: #c2a05b;
          margin: 0 12px;
        }

        .detail-rate {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 2.3rem;
          line-height: 1;
          letter-spacing: 0.04em;
          color: #c2a05b;
          text-transform: uppercase;
          margin: 0;
        }

        .detail-cta-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 6px;
        }

        .detail-btn-solid-gold {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 16px 24px;
          border: 2px solid #c2a05b;
          background: #c2a05b;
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
          padding: 16px 22px;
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
        }

        .detail-section.grey {
          background-color: #dad6cc;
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
          margin: 0 0 12px;
        }

        .detail-section-sub {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 1rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #c2a05b;
          margin: 0 0 36px;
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
          color: #c2a05b;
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
          gap: 8px;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.85rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #c2a05b;
          margin-bottom: 8px;
        }

        .package-cell-value {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.45rem;
          line-height: 1.15;
          color: #133922;
          margin: 0;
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
          margin: 6px 0 0;
        }

        .package-cell.full .package-cell-copy {
          color: rgba(255, 255, 255, 0.86);
        }

        .convoy-rate-line {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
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
        }

        .highlight-box h4 {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.15rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #c2a05b;
          margin: 0 0 12px;
        }

        .highlight-box ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .highlight-box li {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: DINRegular, sans-serif;
          font-size: 0.94rem;
          color: #133922;
        }

        .reviews-stack {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .review-card {
          background: #f2eee7;
          padding: 26px 28px;
          border-left: 3px solid #c2a05b;
          box-shadow: 0 10px 20px -12px rgba(0, 0, 0, 0.1);
        }

        .review-quote {
          font-family: DINLight, sans-serif;
          font-size: 1.04rem;
          line-height: 1.65;
          color: #133922;
          margin: 12px 0 14px;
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
          padding: 24px 28px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          border-left: 4px solid #c2a05b;
        }

        .trust-inline-banner strong {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.3rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #c2a05b;
          display: block;
          margin-bottom: 4px;
        }

        .trust-inline-banner span {
          font-family: DINLight, sans-serif;
          font-size: 0.94rem;
          color: rgba(255, 255, 255, 0.88);
        }

        .events-grid-mg {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .event-photo-tile {
          display: flex;
          flex-direction: column;
          text-align: left;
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
        }

        .event-venue {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.82rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #c2a05b;
          margin: 0 0 6px;
        }

        .event-title {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.3rem;
          text-transform: uppercase;
          color: #133922;
          margin: 0 0 8px;
        }

        .event-caption {
          font-family: DINLight, sans-serif;
          font-size: 0.92rem;
          line-height: 1.5;
          color: #133922;
          margin: 0;
        }

        .event-placeholder-tile {
          background: #f2eee7;
          border: 1.5px dashed #c2a05b;
          padding: 24px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 290px;
        }

        .placeholder-icon-badge {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 1.5px solid #c2a05b;
          color: #c2a05b;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
        }

        .placeholder-tag {
          display: inline-block;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.78rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #c2a05b;
          border-bottom: 1px solid #c2a05b;
          padding-bottom: 2px;
          margin-bottom: 10px;
        }

        .next-car-band {
          background: #dad6cc;
          padding: 72px 0;
          border-top: 2px solid #c2a05b;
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

        .next-car-copy h3 {
          font-family: DINCondensed, sans-serif;
          font-size: 3.4rem;
          line-height: 0.96em;
          letter-spacing: 0.2rem;
          text-transform: uppercase;
          color: #133922;
          margin: 8px 0 12px;
        }

        .next-car-meta {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 1rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #133922;
          margin-bottom: 10px;
        }

        .next-car-rate {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.8rem;
          color: #c2a05b;
          margin: 0 0 26px;
        }

        @media (max-width: 1024px) {
          .detail-header,
          .specs-two-col,
          .description-grid,
          .next-car-card {
            grid-template-columns: 1fr;
          }

          .detail-meta-strip {
            align-items: flex-start;
            text-align: left;
          }

          .detail-cta-row {
            justify-content: flex-start;
          }

          .events-grid-mg {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 767px) {
          .car-detail-mg {
            padding-top: 112px;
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
              {car.chauffeurTier} · {car.seating} · Plate {car.plateCode}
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
            <div className="spec-table" role="table" aria-label={`${car.name} specifications`}>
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
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="package-card-grid">
              <div className="package-cell">
                <span className="package-cell-label">
                  <Sparkles size={14} aria-hidden="true" />
                  Base Duration &amp; Distance
                </span>
                <p className="package-cell-value">{pkg.baseDurationKm}</p>
                <p className="package-cell-copy">Standard rate: {car.rate}</p>
              </div>

              <div className="package-cell">
                <span className="package-cell-label">Extra Hour / Extra Km Rate</span>
                <p className="package-cell-value">
                  {formatInr(pkg.extraHourRateInr)} / hr
                </p>
                <p className="package-cell-copy">
                  Extra distance: {formatInr(pkg.extraKmRateInr)} / km beyond base limit
                </p>
              </div>

              <div className="package-cell">
                <span className="package-cell-label">
                  <Fuel size={14} aria-hidden="true" />
                  Fuel Included
                </span>
                <p className="package-cell-copy" style={{ marginTop: 2 }}>
                  {pkg.fuelIncluded}
                </p>
              </div>

              <div className="package-cell">
                <span className="package-cell-label">
                  <UserCheck size={14} aria-hidden="true" />
                  Uniformed Chauffeur
                </span>
                <p className="package-cell-copy" style={{ marginTop: 2 }}>
                  {pkg.chauffeurIncluded}
                </p>
              </div>

              <div className="package-cell">
                <span className="package-cell-label">
                  <Flower2 size={14} aria-hidden="true" />
                  Included Floral / Ribbon Decor
                </span>
                <p className="package-cell-copy" style={{ marginTop: 2 }}>
                  {pkg.floralDecorOptions.included}
                </p>
              </div>

              <div className="package-cell">
                <span className="package-cell-label">
                  <Flower2 size={14} aria-hidden="true" />
                  Custom Floral Upgrade
                </span>
                <p className="package-cell-copy" style={{ marginTop: 2 }}>
                  {pkg.floralDecorOptions.customizable}
                </p>
              </div>

              <div className="package-cell full">
                <span className="package-cell-label">
                  <ShieldCheck size={14} aria-hidden="true" />
                  Multi-Car Baraat Convoy Package
                </span>
                <p className="package-cell-value">{pkg.convoyPackage.title}</p>
                <p className="package-cell-copy">{pkg.convoyPackage.composition}</p>
                <p className="package-cell-copy">{pkg.convoyPackage.note}</p>
                <div className="convoy-rate-line">
                  <span className="convoy-rate-num">
                    Starting {formatInr(pkg.convoyPackage.startingRateInr)}
                  </span>
                  <Link
                    to="/convoy"
                    className="button stroke gold"
                    style={{ color: '#ffffff', padding: '12px 20px' }}
                  >
                    EXPLORE CONVOY TIERS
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
            <div>
              <p className="description-copy">{car.description}</p>

              <div className="highlights-grid">
                {car.highlights.map((group) => (
                  <div key={group.category} className="highlight-box">
                    <h4>{group.category}</h4>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>
                          <Check size={15} color="#c2a05b" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="reviews-stack">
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
                        fill={star <= Math.round(rev.rating) ? '#c2a05b' : 'transparent'}
                        stroke="#c2a05b"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="review-quote">&ldquo;{rev.quote}&rdquo;</p>
                  <footer className="review-author">{rev.author}</footer>
                </blockquote>
              ))}
            </div>
          </div>

          <div className="trust-inline-banner">
            <div>
              <strong>{GUARANTEE_NOTE.title}</strong>
              <span>
                {RANCHI_HERITAGE.title} · {RANCHI_HERITAGE.weddingsServed} · Arrives{' '}
                {GUARANTEE_NOTE.arrivalWindow} early with standby backup support.
              </span>
            </div>
            <Link to="/faq" className="button stroke gold" style={{ color: '#ffffff' }}>
              READ BOOKING FAQ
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
            {car.realEvents.map((ev) =>
              ev.src ? (
                <button
                  key={ev.id}
                  type="button"
                  className="event-photo-tile"
                  onClick={() => openLightboxForSrc(ev.src)}
                  aria-label={`Open ${ev.title} at ${ev.venue}`}
                >
                  <div className="event-photo-frame">
                    <img src={ev.src} alt={`${ev.title} — ${ev.venue}`} />
                    <span className="event-badge-overlay">
                      <Camera size={13} aria-hidden="true" />
                      <span>{ev.kind === 'clip' ? 'EVENT CLIP' : 'REAL PHOTO'}</span>
                    </span>
                  </div>
                  <div className="event-body">
                    <p className="event-venue">{ev.venue}</p>
                    <h3 className="event-title">{ev.title}</h3>
                    <p className="event-caption">{ev.caption}</p>
                  </div>
                </button>
              ) : (
                <div key={ev.id} className="event-placeholder-tile">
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
                  <p className="event-caption">{ev.caption}</p>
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
            <Link to={`/car/${nextCar.slug}`} className="next-car-image">
              <img src={nextCar.showcaseImg} alt={nextCar.name} />
            </Link>
            <div className="next-car-copy">
              <div className="next-car-meta">
                {nextCar.category === 'luxury' ? 'ROYAL LUXURY' : 'HERITAGE VINTAGE'} · YEAR{' '}
                {nextCar.year} · {nextCar.packageBreakdown.baseDurationKm}
              </div>
              <h3>{nextCar.name}</h3>
              <p className="next-car-rate">{nextCar.rate}</p>
              <Link to={`/car/${nextCar.slug}`} className="button stroke gold w250">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  <span>EXPLORE VEHICLE</span>
                  <ArrowRight size={16} aria-hidden="true" />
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
