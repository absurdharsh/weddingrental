import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  AlertCircle,
  ArrowDown,
  ArrowUpRight,
  Calendar,
  Camera,
  Check,
  ChevronDown,
  Clock,
  Film,
  Flower2,
  Fuel,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { ALL_CARS, getCarBySlug, getNextCar } from '../data/fleet';
import {
  FAQ_ITEMS,
  GUARANTEE_NOTE,
  RANCHI_HERITAGE,
  SERVICE_COVERAGE,
  WHATSAPP_NUMBER,
  buildWhatsAppUrl,
} from '../data/policies';
import { ScrollNextCar3D } from '../components/ScrollNextCar3D';
import { ShowcaseLightbox } from '../components/ShowcaseLightbox';
import { BookingModal } from '../components/BookingModal';
import { SplitText } from '../components/reactbits/SplitText';
import { ShinyText } from '../components/reactbits/ShinyText';

gsap.registerPlugin(ScrollTrigger);

const formatInr = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

const getTodayIso = (): string => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

interface InquiryErrors {
  weddingDate?: string;
  pickupVenue?: string;
  phone?: string;
}

const buildDetailedWhatsAppUrl = (
  carName: string,
  weddingDate: string,
  pickupVenue: string,
  phone: string
) => {
  const message = [
    `Hi, I'd like to check availability for the ${carName} for my wedding in Ranchi.`,
    `Wedding Date: ${weddingDate}`,
    `Pickup Area / Venue: ${pickupVenue}`,
    `Phone / WhatsApp: ${phone}`,
  ].join('\n');
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

const renderStarRow = (rating: number, size = 13) => {
  const filledCount = Math.round(rating);
  return (
    <span
      aria-label={`${rating} out of 5 stars`}
      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2em' }}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          fill={n <= filledCount ? '#D4AF37' : 'transparent'}
          stroke="#D4AF37"
          strokeWidth={1.4}
          aria-hidden="true"
        />
      ))}
    </span>
  );
};

export const CarDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const car = useMemo(() => {
    return (slug ? getCarBySlug(slug) : undefined) ?? ALL_CARS[0];
  }, [slug]);

  const nextCar = useMemo(() => getNextCar(car.slug), [car.slug]);

  const pageRef = useRef<HTMLDivElement>(null);
  const showcaseBgRef = useRef<HTMLImageElement>(null);
  const scrollNextRef = useRef<HTMLElement>(null);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [nextScrollProgress, setNextScrollProgress] = useState(0);

  // Quick 4-field Availability & Date Inquiry form state
  const [weddingDate, setWeddingDate] = useState('');
  const [pickupVenue, setPickupVenue] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryTouched, setInquiryTouched] = useState<Record<string, boolean>>({});
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);

  // FAQ accordion state
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  // Scroll to top when slug changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setNextScrollProgress(0);
    setLightboxOpen(false);
    setLightboxIndex(0);
    setBookingOpen(false);
    setInquirySubmitted(false);
    setSubmittedWaUrl(null);
  }, [car.slug]);

  // Lenis + GSAP ScrollTrigger + gsap.matchMedia()
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReducedMotion,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (showcaseBgRef.current) {
        gsap.fromTo(
          showcaseBgRef.current,
          { yPercent: -8, scale: 1.08 },
          {
            yPercent: 8,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: '.car-showcase',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (scrollNextRef.current) {
        ScrollTrigger.create({
          trigger: scrollNextRef.current,
          start: 'top 85%',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            setNextScrollProgress(self.progress);
          },
        });
      }
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      setNextScrollProgress(0.85);
    });

    return () => {
      mm.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [car.slug]);

  // Split nextCar.name into two visual halves for the staggered scroll-next layout
  const nextTitleParts = useMemo(() => {
    const words = nextCar.name.split(' ');
    if (words.length <= 1) return [nextCar.name, ''];
    const mid = Math.ceil(words.length / 2);
    return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
  }, [nextCar.name]);

  const quoteWords =
    car.trailerQuoteWords.length >= 4
      ? car.trailerQuoteWords.slice(0, 4)
      : ['ARRIVE', 'IN', 'ROYAL', 'STYLE'];

  // Combined gallery images ensuring any real event photo src is openable in ShowcaseLightbox
  const combinedGalleryImages = useMemo(() => {
    const list = [...car.galleryImages];
    car.realEvents.forEach((ev) => {
      if (ev.src && !list.includes(ev.src)) {
        list.push(ev.src);
      }
    });
    return list;
  }, [car.galleryImages, car.realEvents]);

  const openLightboxAt = (index = 0) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const openEventPhoto = (src: string) => {
    const idx = combinedGalleryImages.indexOf(src);
    openLightboxAt(idx >= 0 ? idx : 0);
  };

  const todayIso = useMemo(() => getTodayIso(), []);

  // Validate Quick Inquiry form fields
  const validateInquiry = (
    dateVal: string,
    venueVal: string,
    phoneVal: string
  ): InquiryErrors => {
    const errors: InquiryErrors = {};
    if (!dateVal.trim()) {
      errors.weddingDate = 'Please select your wedding or muhurat date.';
    } else if (dateVal.trim() < todayIso) {
      errors.weddingDate = 'Please choose today or a future wedding date.';
    }
    if (venueVal.trim().length < 3) {
      errors.pickupVenue = 'Please enter a pickup area or venue (e.g. Kanke Road, Radisson Blu).';
    }
    const digitsOnly = phoneVal.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      errors.phone = 'Enter a valid 10-digit phone or WhatsApp number.';
    }
    return errors;
  };

  const inquiryErrors = useMemo(
    () => validateInquiry(weddingDate, pickupVenue, phone),
    [weddingDate, pickupVenue, phone, todayIso]
  );

  const handleInquirySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setInquiryTouched({ weddingDate: true, pickupVenue: true, phone: true });
    if (Object.keys(inquiryErrors).length > 0) {
      setInquirySubmitted(false);
      return;
    }

    const waUrl = buildDetailedWhatsAppUrl(
      car.name,
      weddingDate.trim(),
      pickupVenue.trim(),
      phone.trim()
    );
    setSubmittedWaUrl(waUrl);
    setInquirySubmitted(true);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const pkg = car.packageBreakdown;
  const whatsappUrl = buildWhatsAppUrl(car.name, weddingDate || undefined);
  const featuredReview = car.reviews[0];

  return (
    <>
      <style>{`
        .car-detail-root {
          width: 100%;
          overflow-x: clip;
          background-color: var(--color-ivory);
          color: var(--color-wine);
        }

        /* Section 1: Hero */
        .car-hero {
          position: relative;
          background-color: var(--color-ivory);
          color: var(--color-wine);
          padding: 6.5em var(--gutter) 5em;
          z-index: 2;
        }

        .car-hero-crosshair {
          position: relative;
          min-height: 22em;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 2.5em;
        }

        .crosshair-plus {
          position: absolute;
          font-family: var(--font-sans);
          font-size: 1.25em;
          font-weight: 600;
          color: var(--color-wine);
          line-height: 1;
          user-select: none;
        }

        .car-hero-apron {
          position: relative;
          width: 100%;
          height: 5.5em;
          margin-top: -5.5em;
          z-index: 3;
          background-color: var(--color-wine-deep);
          clip-path: polygon(
            0% 100%,
            0% 62%,
            14% 78%,
            28% 36%,
            42% 68%,
            56% 18%,
            71% 64%,
            86% 42%,
            100% 72%,
            100% 100%
          );
          pointer-events: none;
        }

        /* Section 2: Showcase */
        .car-showcase {
          position: relative;
          height: 124dvh;
          background-color: var(--color-wine-deep);
          color: var(--color-ivory);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        /* Section 3: Description */
        .car-description {
          background-color: var(--color-ivory);
          color: var(--color-wine);
          padding: 5.5em var(--gutter);
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3.5em 4em;
        }

        .car-desc-ctas-mobile {
          display: none;
        }

        /* Royal Burgundy Conversion, Trust & FAQ Band */
        .royal-band-wrap {
          position: relative;
          background: linear-gradient(180deg, #3D0814 0%, #22040B 48%, #3D0814 100%);
          color: #F6EFE6;
          z-index: 2;
        }

        .royal-band-apron-top {
          position: relative;
          width: 100%;
          height: 4.5em;
          margin-top: -4.4em;
          background-color: #3D0814;
          clip-path: polygon(
            0% 100%,
            0% 58%,
            18% 82%,
            35% 32%,
            52% 70%,
            68% 24%,
            84% 64%,
            100% 42%,
            100% 100%
          );
          pointer-events: none;
        }

        .royal-section {
          padding: 5em var(--gutter);
          border-bottom: 0.5px solid rgba(212, 175, 55, 0.24);
        }

        .royal-section-header {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-end;
          gap: 1.5em;
          margin-bottom: 2.75em;
          padding-bottom: 1.25em;
          border-bottom: 0.5px solid rgba(212, 175, 55, 0.32);
        }

        .royal-card {
          background-color: rgba(34, 4, 11, 0.92);
          border: 0.5px solid rgba(212, 175, 55, 0.32);
          padding: 1.75em;
          transition: border-color 0.3s ease;
        }

        .royal-card:hover {
          border-color: rgba(212, 175, 55, 0.65);
        }

        /* Package Breakdown Grid */
        .package-summary-strip {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          border: 0.5px solid rgba(212, 175, 55, 0.32);
          background-color: rgba(34, 4, 11, 0.92);
          margin-bottom: 1.75em;
        }

        .package-summary-cell {
          padding: 1.15em 1.35em;
          border-right: 0.5px solid rgba(212, 175, 55, 0.26);
          display: flex;
          flex-direction: column;
          gap: 0.3em;
        }

        .package-summary-cell:last-child {
          border-right: none;
        }

        .package-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.5em;
        }

        /* Real Event Gallery Grid */
        .events-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.5em;
        }

        .event-photo-card {
          position: relative;
          overflow: hidden;
          min-height: 22em;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          text-align: left;
          background-color: rgba(34, 4, 11, 0.92);
          border: 0.5px solid rgba(212, 175, 55, 0.32);
          cursor: pointer;
          transition: border-color 0.35s ease;
        }

        .event-photo-card:hover {
          border-color: #D4AF37;
        }

        .event-photo-card img {
          transition: transform 0.65s var(--ease-ui);
        }

        .event-photo-card:hover img {
          transform: scale(1.045);
        }

        .event-placeholder-card {
          position: relative;
          min-height: 22em;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 1.35em;
          background-color: rgba(34, 4, 11, 0.72);
          border: 0.5px dashed rgba(212, 175, 55, 0.45);
        }

        /* Quick Inquiry Layout */
        .inquiry-grid {
          display: grid;
          grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
          gap: 3em;
          align-items: start;
        }

        .inquiry-fields-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.2em;
        }

        .royal-input {
          width: 100%;
          background-color: #22040B;
          border: 0.5px solid rgba(212, 175, 55, 0.36);
          color: #F6EFE6;
          padding: 0.85em 1em;
          font-family: var(--font-sans);
          font-size: 0.95em;
          outline: none;
          transition: border-color 0.25s ease, background-color 0.25s ease;
          color-scheme: dark;
        }

        .royal-input::placeholder {
          color: rgba(213, 199, 182, 0.52);
        }

        .royal-input:focus {
          border-color: #D4AF37;
          background-color: rgba(61, 8, 20, 0.55);
        }

        .royal-input[readonly] {
          color: #EBD27B;
          background-color: rgba(61, 8, 20, 0.42);
          cursor: default;
        }

        .royal-btn-gold {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.6em;
          padding: 0.95em 1.6em;
          background-color: #D4AF37;
          color: #22040B;
          font-weight: 600;
          border: 0.5px solid #D4AF37;
          transition: background-color 0.25s ease, transform 0.25s ease;
        }

        .royal-btn-gold:hover,
        .royal-btn-gold:focus-visible {
          background-color: #EBD27B;
        }

        .royal-btn-outline {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.6em;
          padding: 0.9em 1.45em;
          background-color: rgba(34, 4, 11, 0.82);
          color: #F6EFE6;
          border: 0.5px solid rgba(212, 175, 55, 0.48);
          transition: border-color 0.25s ease, color 0.25s ease, background-color 0.25s ease;
        }

        .royal-btn-outline:hover,
        .royal-btn-outline:focus-visible {
          border-color: #D4AF37;
          color: #EBD27B;
          background-color: rgba(90, 15, 34, 0.72);
        }

        /* Trust Grid */
        .trust-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.5em;
        }

        /* FAQ Accordion */
        .faq-list {
          border-top: 0.5px solid rgba(212, 175, 55, 0.32);
        }

        .faq-item {
          border-bottom: 0.5px solid rgba(212, 175, 55, 0.32);
        }

        .faq-trigger {
          width: 100%;
          display: grid;
          grid-template-columns: 2.75em 1fr auto;
          align-items: center;
          gap: 1em;
          padding: 1.4em 0.35em;
          text-align: left;
          color: #F6EFE6;
          transition: color 0.25s ease;
        }

        .faq-trigger:hover,
        .faq-trigger:focus-visible {
          color: #EBD27B;
        }

        .faq-panel {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.35s var(--ease-ui);
        }

        .faq-panel[data-open='true'] {
          grid-template-rows: 1fr;
        }

        .faq-panel-inner {
          overflow: hidden;
        }

        .royal-band-bottom-edge {
          position: relative;
          width: 100%;
          height: 3.5em;
          background-color: var(--color-ivory);
          clip-path: polygon(
            0% 100%,
            0% 42%,
            20% 72%,
            40% 28%,
            60% 68%,
            80% 34%,
            100% 58%,
            100% 100%
          );
          margin-top: -1px;
          pointer-events: none;
        }

        /* Persistent Floating WhatsApp Inquiry CTA */
        .floating-whatsapp-cta {
          position: fixed;
          right: var(--gutter);
          bottom: 1.5em;
          z-index: 3500;
          display: inline-flex;
          align-items: center;
          gap: 0.65em;
          padding: 0.8em 1.25em;
          background-color: rgba(34, 4, 11, 0.92);
          backdrop-filter: blur(10px);
          border: 0.5px solid rgba(212, 175, 55, 0.62);
          color: #F6EFE6;
          box-shadow: 0 12px 32px rgba(18, 2, 6, 0.48);
          transition: border-color 0.25s ease, transform 0.25s ease, background-color 0.25s ease;
        }

        .floating-whatsapp-cta:hover,
        .floating-whatsapp-cta:focus-visible {
          border-color: #D4AF37;
          background-color: #3D0814;
          transform: translateY(-2px);
          color: #EBD27B;
        }

        /* Section 4: Scroll Next */
        .scroll-next {
          position: relative;
          height: 124dvh;
          background-color: var(--color-ivory);
          color: var(--color-wine);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 2em 0 0;
        }

        .scroll-next-word-left {
          padding-left: 12%;
        }

        .scroll-next-word-right {
          padding-right: 10%;
        }

        @media (max-width: 991px) {
          .package-summary-strip {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .package-summary-cell:nth-child(2n) {
            border-right: none;
          }

          .package-summary-cell:nth-child(1),
          .package-summary-cell:nth-child(2) {
            border-bottom: 0.5px solid rgba(212, 175, 55, 0.26);
          }

          .events-grid,
          .trust-grid,
          .inquiry-grid {
            grid-template-columns: 1fr;
          }

          .floating-whatsapp-cta {
            right: 1.25em;
            bottom: 5.75em;
            padding: 0.72em 1.05em;
          }

          .floating-whatsapp-car {
            display: none;
          }
        }

        @media (max-width: 767px) {
          .car-hero {
            padding: 3em var(--gutter) 3.5em;
          }

          .car-hero-crosshair {
            min-height: 8em;
          }

          .car-hero-ctas-desktop {
            display: none !important;
          }

          .car-showcase {
            height: 96dvh;
          }

          .car-description {
            grid-template-columns: 1fr;
            gap: 2.5em;
            padding: 3.5em var(--gutter) 6em;
          }

          .car-desc-ctas-mobile {
            display: flex;
            flex-wrap: wrap;
            gap: 1.25em 1.5em;
            justify-content: center;
            padding: 1em 0;
          }

          .royal-section {
            padding: 3.5em var(--gutter);
          }

          .package-grid,
          .inquiry-fields-grid {
            grid-template-columns: 1fr;
          }

          .faq-trigger {
            grid-template-columns: 2.1em 1fr auto;
            gap: 0.65em;
            padding: 1.15em 0.15em;
          }

          .scroll-next {
            height: 85dvh;
            padding-bottom: 5.5em;
          }

          .scroll-next .heading-l {
            font-size: clamp(2rem, 8.5vw, 3rem);
          }

          .scroll-next-word-left,
          .scroll-next-word-right {
            padding-left: 0;
            padding-right: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .faq-panel,
          .event-photo-card img,
          .floating-whatsapp-cta {
            transition: none;
          }
        }
      `}</style>

      <div ref={pageRef} className="car-detail-root">
        {/* ==================== SECTION 1: HERO ==================== */}
        <section className="car-hero" aria-label="Vehicle overview">
          <div style={{ textAlign: 'center', marginBottom: '1.75em' }}>
            <span
              className="eyebrow paragraph-xs"
              style={{ color: '#8C6A0A', display: 'block', marginBottom: '0.6em' }}
            >
              {car.category === 'luxury' ? 'Royal Luxury Fleet' : 'Heritage & Baraat Classics'} ·{' '}
              {car.badgeAccent}
            </span>
            <h1
              className="heading-xl"
              style={{
                color: 'var(--color-wine)',
                wordBreak: 'break-word',
              }}
            >
              <SplitText text={car.name} splitType="words" duration={0.65} stagger={0.05} />
            </h1>
          </div>

          {/* Full-width hairline + balanced credits */}
          <div
            style={{
              borderTop: '0.5px solid rgba(61, 8, 20, 0.3)',
              padding: '0.9em 0 1.4em',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.6em 2.25em',
              textAlign: 'center',
            }}
          >
            <div>
              <span
                className="eyebrow paragraph-xxs"
                style={{ color: '#8C6A0A', marginRight: '0.5em' }}
              >
                CHAUFFEUR
              </span>
              <span className="paragraph-s" style={{ fontWeight: 500 }}>
                {car.chauffeurTier}
              </span>
            </div>
            <div>
              <span
                className="eyebrow paragraph-xxs"
                style={{ color: '#8C6A0A', marginRight: '0.5em' }}
              >
                DECOR
              </span>
              <span className="paragraph-s" style={{ fontWeight: 500 }}>
                {car.decorStyle}
              </span>
            </div>
            <div>
              <span
                className="eyebrow paragraph-xxs"
                style={{ color: '#8C6A0A', marginRight: '0.5em' }}
              >
                LOCATION
              </span>
              <span className="paragraph-s" style={{ fontWeight: 500 }}>
                {car.locationHub}
              </span>
            </div>
          </div>

          {/* 4-Row Metadata Table */}
          <div style={{ borderTop: '0.5px solid rgba(61, 8, 20, 0.35)' }}>
            {[
              { label: 'Year', value: car.year },
              { label: 'Seating', value: car.seating },
              { label: 'Base Rate', value: car.rate },
              { label: 'Coverage', value: car.coverage },
            ].map((row) => (
              <div
                key={row.label}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: '1.5em',
                  padding: '0.55em 0',
                  borderBottom: '0.5px solid rgba(61, 8, 20, 0.3)',
                }}
              >
                <span className="eyebrow paragraph-xxs" style={{ color: '#8C6A0A' }}>
                  {row.label}
                </span>
                <span className="paragraph-s" style={{ textAlign: 'right', fontWeight: 500 }}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          {/* + Crosshair Corner Frame + Editorial CTAs */}
          <div className="car-hero-crosshair">
            <span className="crosshair-plus" style={{ top: 0, left: 0 }} aria-hidden="true">
              +
            </span>
            <span className="crosshair-plus" style={{ top: 0, right: 0 }} aria-hidden="true">
              +
            </span>
            <span className="crosshair-plus" style={{ bottom: 0, left: 0 }} aria-hidden="true">
              +
            </span>
            <span className="crosshair-plus" style={{ bottom: 0, right: 0 }} aria-hidden="true">
              +
            </span>

            <div
              className="car-hero-ctas-desktop"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1.6em',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '2.25em',
                }}
              >
                <button
                  type="button"
                  onClick={() => setBookingOpen(true)}
                  className="hover-text heading-xs"
                  style={{ color: 'var(--color-wine)' }}
                >
                  <span>BOOK WEDDING CAR</span>
                </button>

                <button
                  type="button"
                  onClick={() => openLightboxAt(0)}
                  className="hover-text heading-xs"
                  style={{ color: 'var(--color-wine)' }}
                >
                  <span>VIEW GALLERY REEL</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-text heading-xs"
                  style={{ color: 'var(--color-wine)' }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35em' }}>
                    <MessageCircle size={15} strokeWidth={1.6} aria-hidden="true" />
                    WHATSAPP INQUIRY
                  </span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('package-breakdown')}
                className="eyebrow paragraph-xxs"
                style={{
                  color: '#8C6A0A',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45em',
                  padding: '0.3em 0.5em',
                }}
              >
                <span>Packages, Real Events &amp; FAQ</span>
                <ArrowDown size={13} aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* Organic Dissolve Apron overlapping Section 2 */}
        <div className="car-hero-apron" aria-hidden="true" />

        {/* ==================== SECTION 2: SHOWCASE ==================== */}
        <section className="car-showcase" aria-label="Editorial showcase">
          <img
            ref={showcaseBgRef}
            src={car.showcaseImg}
            alt={`${car.name} in ceremonial wedding setting`}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '115%',
              objectFit: 'cover',
              zIndex: 0,
            }}
          />

          {/* Dark Wine Scrim */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(34, 4, 11, 0.55) 0%, rgba(34, 4, 11, 0.42) 50%, rgba(34, 4, 11, 0.72) 100%)',
              zIndex: 1,
            }}
          />

          {/* 4 Full-Width Hairline Bands + Scattered Serif Quote */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              flex: 1,
              display: 'grid',
              gridTemplateRows: 'repeat(4, 1fr)',
              width: '100%',
            }}
          >
            {quoteWords.map((word, idx) => {
              const alignMap: Array<'flex-end' | 'flex-start' | 'center'> = [
                'flex-end',
                'flex-start',
                'flex-end',
                'center',
              ];
              return (
                <div
                  key={`${word}-${idx}`}
                  style={{
                    borderBottom: '0.5px solid var(--color-gold-dim)',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: alignMap[idx % 4],
                    padding: '0 var(--gutter) 0.4em',
                  }}
                >
                  <span
                    className="heading-l"
                    style={{
                      color: 'rgba(246, 239, 230, 0.9)',
                      letterSpacing: '-0.03em',
                    }}
                  >
                    {word}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Centered CTA */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 3,
            }}
          >
            <button
              type="button"
              onClick={() => openLightboxAt(0)}
              className="hover-text heading-xs"
              style={{
                color: 'var(--color-ivory)',
                backgroundColor: 'rgba(34, 4, 11, 0.55)',
                backdropFilter: 'blur(6px)',
                padding: '0.7em 1.4em',
              }}
            >
              <span>VIEW GALLERY REEL</span>
            </button>
          </div>
        </section>

        {/* ==================== SECTION 3: DESCRIPTION ==================== */}
        <section className="car-description" aria-label="Editorial notes and specifications">
          {/* Top-Left: Editorial Description */}
          <div>
            <span
              className="eyebrow paragraph-xxs"
              style={{ color: '#8C6A0A', display: 'block', marginBottom: '0.8em' }}
            >
              Ranchi Ceremonial Briefing
            </span>
            <p className="paragraph-l" style={{ color: 'var(--color-wine)' }}>
              {car.description}
            </p>
          </div>

          {/* Top-Right: Wedding Highlights & Full Specifications */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2em' }}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.65em',
                textAlign: 'right',
              }}
            >
              {car.highlights.map((hl) => (
                <div
                  key={hl.category}
                  style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    flexWrap: 'wrap',
                    gap: '0.6em',
                    alignItems: 'baseline',
                  }}
                >
                  <span className="paragraph-xxs eyebrow" style={{ color: '#8C6A0A' }}>
                    {hl.items.join(' · ')}
                  </span>
                  <span
                    className="paragraph-s"
                    style={{ fontWeight: 600, textTransform: 'uppercase' }}
                  >
                    {hl.category}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '0.5px solid rgba(61, 8, 20, 0.3)' }}>
              {car.specs.map((spec) => (
                <div
                  key={spec.label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '1em',
                    padding: '0.5em 0',
                    borderBottom: '0.5px solid rgba(61, 8, 20, 0.25)',
                  }}
                >
                  <span className="eyebrow paragraph-xxs" style={{ color: '#8C6A0A' }}>
                    {spec.label}
                  </span>
                  <span className="paragraph-xs" style={{ textAlign: 'right', fontWeight: 500 }}>
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile CTAs */}
          <div className="car-desc-ctas-mobile">
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="hover-text heading-xs"
              style={{ color: 'var(--color-wine)' }}
            >
              <span>BOOK WEDDING CAR</span>
            </button>
            <button
              type="button"
              onClick={() => openLightboxAt(0)}
              className="hover-text heading-xs"
              style={{ color: 'var(--color-wine)' }}
            >
              <span>VIEW GALLERY REEL</span>
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-text heading-xs"
              style={{ color: 'var(--color-wine)' }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35em' }}>
                <MessageCircle size={14} aria-hidden="true" />
                WHATSAPP INQUIRY
              </span>
            </a>
          </div>

          {/* Bottom-Left: Bespoke WCRR / Car Crest Logotype */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              gap: '0.35em',
            }}
          >
            <span className="eyebrow paragraph-xxs" style={{ color: '#8C6A0A' }}>
              {car.plateCode} · WCRR Sovereign Registry
            </span>
            <div className="heading-m" style={{ color: 'var(--color-wine)' }}>
              <ShinyText text={car.name} speed={5} variant="wine" />
            </div>
          </div>
        </section>

        {/* ==================== ROYAL BURGUNDY EDITORIAL BAND ==================== */}
        <div className="royal-band-wrap">
          <div className="royal-band-apron-top" aria-hidden="true" />

          {/* ---- 3B: PACKAGE & INCLUSIONS BREAKDOWN ---- */}
          <section
            id="package-breakdown"
            className="royal-section"
            aria-label="Package and inclusions breakdown"
          >
            <div className="royal-section-header">
              <div>
                <span
                  className="eyebrow paragraph-xxs"
                  style={{ color: '#D4AF37', display: 'block', marginBottom: '0.65em' }}
                >
                  Transparent Wedding Tariff · {car.plateCode}
                </span>
                <h2 className="heading-l" style={{ color: '#F6EFE6' }}>
                  Package &amp; Inclusions
                </h2>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85em' }}>
                <button
                  type="button"
                  onClick={() => scrollToSection('quick-inquiry')}
                  className="royal-btn-outline eyebrow paragraph-xxs"
                >
                  <Calendar size={14} color="#D4AF37" aria-hidden="true" />
                  Check Muhurat Date
                </button>
                <button
                  type="button"
                  onClick={() => setBookingOpen(true)}
                  className="royal-btn-gold eyebrow paragraph-xxs"
                >
                  <span>Full Fare Estimator</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Key Rate Strip */}
            <div className="package-summary-strip">
              <div className="package-summary-cell">
                <span className="eyebrow paragraph-xxs" style={{ color: '#D4AF37' }}>
                  Base Package
                </span>
                <span
                  className="heading-s"
                  style={{ color: '#F6EFE6', fontVariantNumeric: 'tabular-nums' }}
                >
                  {formatInr(car.baseRateInr)}
                </span>
              </div>
              <div className="package-summary-cell">
                <span className="eyebrow paragraph-xxs" style={{ color: '#D4AF37' }}>
                  Included Allowance
                </span>
                <span className="heading-s" style={{ color: '#F6EFE6' }}>
                  {pkg.baseDurationKm}
                </span>
              </div>
              <div className="package-summary-cell">
                <span className="eyebrow paragraph-xxs" style={{ color: '#D4AF37' }}>
                  Extra Hour Rate
                </span>
                <span
                  className="heading-s"
                  style={{ color: '#EBD27B', fontVariantNumeric: 'tabular-nums' }}
                >
                  {formatInr(pkg.extraHourRateInr)} / hr
                </span>
              </div>
              <div className="package-summary-cell">
                <span className="eyebrow paragraph-xxs" style={{ color: '#D4AF37' }}>
                  Extra Distance Rate
                </span>
                <span
                  className="heading-s"
                  style={{ color: '#EBD27B', fontVariantNumeric: 'tabular-nums' }}
                >
                  {formatInr(pkg.extraKmRateInr)} / km
                </span>
              </div>
            </div>

            {/* 4-Card Breakdown Grid */}
            <div className="package-grid">
              {/* Base Duration & Overtime */}
              <article className="royal-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65em',
                    paddingBottom: '0.85em',
                    marginBottom: '1em',
                    borderBottom: '0.5px solid rgba(212, 175, 55, 0.28)',
                  }}
                >
                  <Clock size={17} color="#D4AF37" aria-hidden="true" />
                  <h3 className="eyebrow paragraph-xs" style={{ color: '#D4AF37' }}>
                    Duration, Distance &amp; Overtime
                  </h3>
                </div>
                <p className="paragraph-regular" style={{ color: '#F6EFE6', marginBottom: '0.9em' }}>
                  Standard Ranchi dispatch includes{' '}
                  <strong style={{ color: '#EBD27B', fontWeight: 600 }}>
                    {pkg.baseDurationKm}
                  </strong>{' '}
                  calculated garage-to-garage with a complimentary 20-minute baraat grace window.
                </p>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '0.55em 0',
                    borderTop: '0.5px solid rgba(212, 175, 55, 0.2)',
                    borderBottom: '0.5px solid rgba(212, 175, 55, 0.2)',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  <span className="paragraph-xs" style={{ color: 'var(--color-ivory-muted)' }}>
                    Overtime beyond base hours
                  </span>
                  <span className="paragraph-s" style={{ color: '#EBD27B', fontWeight: 600 }}>
                    {formatInr(pkg.extraHourRateInr)} / extra hr
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '0.55em 0',
                    borderBottom: '0.5px solid rgba(212, 175, 55, 0.2)',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  <span className="paragraph-xs" style={{ color: 'var(--color-ivory-muted)' }}>
                    Distance beyond included km
                  </span>
                  <span className="paragraph-s" style={{ color: '#EBD27B', fontWeight: 600 }}>
                    {formatInr(pkg.extraKmRateInr)} / extra km
                  </span>
                </div>
              </article>

              {/* Fuel & Uniformed Chauffeur */}
              <article className="royal-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65em',
                    paddingBottom: '0.85em',
                    marginBottom: '1em',
                    borderBottom: '0.5px solid rgba(212, 175, 55, 0.28)',
                  }}
                >
                  <Fuel size={17} color="#D4AF37" aria-hidden="true" />
                  <h3 className="eyebrow paragraph-xs" style={{ color: '#D4AF37' }}>
                    Fuel &amp; Uniformed Chauffeur
                  </h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9em' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7em' }}>
                    <Check
                      size={15}
                      color="#D4AF37"
                      style={{ flexShrink: 0, marginTop: '0.2em' }}
                      aria-hidden="true"
                    />
                    <div>
                      <span
                        className="eyebrow paragraph-xxs"
                        style={{ color: 'var(--color-ivory-muted)', display: 'block' }}
                      >
                        Fuel Inclusion Status
                      </span>
                      <span className="paragraph-s" style={{ color: '#F6EFE6' }}>
                        {pkg.fuelIncluded}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7em' }}>
                    <Check
                      size={15}
                      color="#D4AF37"
                      style={{ flexShrink: 0, marginTop: '0.2em' }}
                      aria-hidden="true"
                    />
                    <div>
                      <span
                        className="eyebrow paragraph-xxs"
                        style={{ color: 'var(--color-ivory-muted)', display: 'block' }}
                      >
                        Chauffeur &amp; Dress Code (Strictly Chauffeur-Driven)
                      </span>
                      <span className="paragraph-s" style={{ color: '#F6EFE6' }}>
                        {pkg.chauffeurIncluded}
                      </span>
                    </div>
                  </div>
                </div>
              </article>

              {/* Bridal Floral Decoration Options */}
              <article className="royal-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65em',
                    paddingBottom: '0.85em',
                    marginBottom: '1em',
                    borderBottom: '0.5px solid rgba(212, 175, 55, 0.28)',
                  }}
                >
                  <Flower2 size={17} color="#D4AF37" aria-hidden="true" />
                  <h3 className="eyebrow paragraph-xs" style={{ color: '#D4AF37' }}>
                    Bridal Floral &amp; Ribbon Decor
                  </h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9em' }}>
                  <div>
                    <span
                      className="eyebrow paragraph-xxs"
                      style={{ color: '#EBD27B', display: 'block', marginBottom: '0.25em' }}
                    >
                      Included · Fresh / Ribbon Styling
                    </span>
                    <p className="paragraph-s" style={{ color: '#F6EFE6' }}>
                      {pkg.floralDecorOptions.included}
                    </p>
                  </div>
                  <div
                    style={{
                      borderTop: '0.5px solid rgba(212, 175, 55, 0.2)',
                      paddingTop: '0.85em',
                    }}
                  >
                    <span
                      className="eyebrow paragraph-xxs"
                      style={{ color: 'var(--color-ivory-muted)', display: 'block', marginBottom: '0.25em' }}
                    >
                      Customizable / Artificial &amp; Florist Upgrades
                    </span>
                    <p className="paragraph-s" style={{ color: 'var(--color-ivory-muted)' }}>
                      {pkg.floralDecorOptions.customizable}
                    </p>
                  </div>
                </div>
              </article>

              {/* Multi-Car Baraat / Convoy Package */}
              <article
                className="royal-card"
                style={{
                  borderColor: 'rgba(212, 175, 55, 0.5)',
                  background:
                    'linear-gradient(135deg, rgba(61, 8, 20, 0.85) 0%, rgba(34, 4, 11, 0.96) 100%)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75em',
                    paddingBottom: '0.85em',
                    marginBottom: '1em',
                    borderBottom: '0.5px solid rgba(212, 175, 55, 0.32)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65em' }}>
                    <Users size={17} color="#D4AF37" aria-hidden="true" />
                    <h3 className="eyebrow paragraph-xs" style={{ color: '#D4AF37' }}>
                      Baraat &amp; Family Convoy Package
                    </h3>
                  </div>
                  <span
                    className="eyebrow paragraph-xxs"
                    style={{ color: '#EBD27B', fontVariantNumeric: 'tabular-nums' }}
                  >
                    From {formatInr(pkg.convoyPackage.startingRateInr)}
                  </span>
                </div>
                <p
                  className="heading-xs"
                  style={{ color: '#F6EFE6', marginBottom: '0.45em', letterSpacing: '-0.02em' }}
                >
                  {pkg.convoyPackage.title}
                </p>
                <p className="paragraph-s" style={{ color: '#EBD27B', marginBottom: '0.6em' }}>
                  {pkg.convoyPackage.composition}
                </p>
                <p
                  className="paragraph-xs"
                  style={{ color: 'var(--color-ivory-muted)', marginBottom: '1.15em' }}
                >
                  {pkg.convoyPackage.note}
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `${car.name} — ${pkg.convoyPackage.title} Convoy`,
                    weddingDate || undefined
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eyebrow paragraph-xxs"
                  style={{
                    color: '#D4AF37',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45em',
                    borderBottom: '0.5px solid rgba(212, 175, 55, 0.5)',
                    paddingBottom: '0.25em',
                  }}
                >
                  <MessageCircle size={13} aria-hidden="true" />
                  <span>Request Convoy Quote</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </article>
            </div>
          </section>

          {/* ---- 3C: REAL EVENT GALLERY & CLIPS ---- */}
          <section
            id="real-events"
            className="royal-section"
            aria-label="Real wedding events and clips"
            style={{ backgroundColor: 'rgba(34, 4, 11, 0.65)' }}
          >
            <div className="royal-section-header">
              <div>
                <span
                  className="eyebrow paragraph-xxs"
                  style={{ color: '#D4AF37', display: 'block', marginBottom: '0.65em' }}
                >
                  Ranchi Weddings Archive · {car.name}
                </span>
                <h2 className="heading-l" style={{ color: '#F6EFE6' }}>
                  Real Events &amp; Clips
                </h2>
              </div>
              <button
                type="button"
                onClick={() => openLightboxAt(0)}
                className="royal-btn-outline eyebrow paragraph-xxs"
              >
                <Camera size={14} color="#D4AF37" aria-hidden="true" />
                <span>Open Gallery Reel ({combinedGalleryImages.length})</span>
              </button>
            </div>

            <div className="events-grid">
              {car.realEvents.map((event) => {
                const isClip = event.kind === 'clip';
                if (event.src) {
                  return (
                    <button
                      key={event.id}
                      type="button"
                      onClick={() => openEventPhoto(event.src!)}
                      className="event-photo-card"
                      aria-label={`View ${event.title} at ${event.venue}`}
                    >
                      <img
                        src={event.src}
                        alt={`${event.title} — ${event.venue}`}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          zIndex: 0,
                        }}
                      />
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background:
                            'linear-gradient(180deg, rgba(34, 4, 11, 0.68) 0%, rgba(34, 4, 11, 0.18) 42%, rgba(34, 4, 11, 0.92) 100%)',
                          zIndex: 1,
                        }}
                      />
                      <div
                        style={{
                          position: 'relative',
                          zIndex: 2,
                          padding: '1.2em 1.3em',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          width: '100%',
                        }}
                      >
                        <span
                          className="eyebrow paragraph-xxs"
                          style={{
                            color: '#EBD27B',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.45em',
                            backgroundColor: 'rgba(34, 4, 11, 0.78)',
                            border: '0.5px solid rgba(212, 175, 55, 0.45)',
                            padding: '0.35em 0.7em',
                          }}
                        >
                          {isClip ? (
                            <Film size={12} aria-hidden="true" />
                          ) : (
                            <Camera size={12} aria-hidden="true" />
                          )}
                          {isClip ? 'Event Clip' : 'Verified Photo'}
                        </span>
                        <span
                          style={{
                            width: '2em',
                            height: '2em',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '0.5px solid rgba(212, 175, 55, 0.5)',
                            backgroundColor: 'rgba(34, 4, 11, 0.72)',
                            color: '#D4AF37',
                          }}
                          aria-hidden="true"
                        >
                          <ArrowUpRight size={14} />
                        </span>
                      </div>

                      <div
                        style={{
                          position: 'relative',
                          zIndex: 2,
                          padding: '1.3em',
                          width: '100%',
                        }}
                      >
                        <span
                          className="eyebrow paragraph-xxs"
                          style={{ color: '#D4AF37', display: 'block', marginBottom: '0.35em' }}
                        >
                          {event.venue}
                        </span>
                        <h3
                          className="heading-s"
                          style={{ color: '#F6EFE6', marginBottom: '0.4em' }}
                        >
                          {event.title}
                        </h3>
                        <p className="paragraph-xs" style={{ color: 'var(--color-ivory-muted)' }}>
                          {event.caption}
                        </p>
                      </div>
                    </button>
                  );
                }

                return (
                  <article key={event.id} className="event-placeholder-card">
                    {/* Corner gold hairlines */}
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        top: '0.45em',
                        left: '0.55em',
                        color: 'rgba(212, 175, 55, 0.55)',
                        fontSize: '0.85em',
                      }}
                    >
                      +
                    </span>
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        top: '0.45em',
                        right: '0.55em',
                        color: 'rgba(212, 175, 55, 0.55)',
                        fontSize: '0.85em',
                      }}
                    >
                      +
                    </span>
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        bottom: '0.45em',
                        left: '0.55em',
                        color: 'rgba(212, 175, 55, 0.55)',
                        fontSize: '0.85em',
                      }}
                    >
                      +
                    </span>
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        bottom: '0.45em',
                        right: '0.55em',
                        color: 'rgba(212, 175, 55, 0.55)',
                        fontSize: '0.85em',
                      }}
                    >
                      +
                    </span>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span
                        className="eyebrow paragraph-xxs"
                        style={{
                          color: 'var(--color-ivory-muted)',
                          border: '0.5px solid rgba(212, 175, 55, 0.35)',
                          padding: '0.35em 0.65em',
                        }}
                      >
                        {isClip ? 'Clip Slot Ready' : 'Photo Slot Ready'}
                      </span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        gap: '0.65em',
                        padding: '2em 0.75em',
                      }}
                    >
                      <div
                        style={{
                          width: '3.25em',
                          height: '3.25em',
                          borderRadius: '999px',
                          border: '0.5px solid rgba(212, 175, 55, 0.45)',
                          backgroundColor: 'rgba(61, 8, 20, 0.6)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#D4AF37',
                        }}
                        aria-hidden="true"
                      >
                        {isClip ? <Film size={20} strokeWidth={1.5} /> : <Camera size={20} strokeWidth={1.5} />}
                      </div>
                      <span className="eyebrow paragraph-xxs" style={{ color: '#D4AF37' }}>
                        {isClip ? 'Awaiting Wedding Reel' : 'Awaiting Client Frame'}
                      </span>
                    </div>

                    <div
                      style={{
                        borderTop: '0.5px solid rgba(212, 175, 55, 0.24)',
                        paddingTop: '0.9em',
                      }}
                    >
                      <span
                        className="eyebrow paragraph-xxs"
                        style={{ color: '#D4AF37', display: 'block', marginBottom: '0.3em' }}
                      >
                        {event.venue}
                      </span>
                      <h3
                        className="heading-s"
                        style={{ color: '#F6EFE6', marginBottom: '0.35em' }}
                      >
                        {event.title}
                      </h3>
                      <p className="paragraph-xs" style={{ color: 'var(--color-ivory-muted)' }}>
                        {event.caption}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* ---- 3D: QUICK AVAILABILITY & DATE INQUIRY FORM ---- */}
          <section
            id="quick-inquiry"
            className="royal-section"
            aria-label="Quick availability and date inquiry"
          >
            <div className="inquiry-grid">
              <div>
                <span
                  className="eyebrow paragraph-xxs"
                  style={{ color: '#D4AF37', display: 'block', marginBottom: '0.65em' }}
                >
                  Direct Concierge Dispatch · Ranchi
                </span>
                <h2
                  className="heading-l"
                  style={{ color: '#F6EFE6', marginBottom: '0.45em' }}
                >
                  Check Date Availability
                </h2>
                <p
                  className="paragraph-regular"
                  style={{
                    color: 'var(--color-ivory-muted)',
                    maxWidth: '34em',
                    marginBottom: '1.75em',
                  }}
                >
                  Share your muhurat date and Ranchi venue to confirm live availability for the{' '}
                  <strong style={{ color: '#EBD27B', fontWeight: 500 }}>{car.name}</strong> directly
                  with our dispatch desk on WhatsApp—typical reply within 10 minutes.
                </p>

                <div
                  style={{
                    borderTop: '0.5px solid rgba(212, 175, 55, 0.28)',
                    marginBottom: '1.75em',
                  }}
                >
                  {[
                    { label: 'Selected Fleet', value: `${car.name} (${car.year})` },
                    { label: 'Base Tariff', value: `${car.rate} · ${pkg.baseDurationKm}` },
                    { label: 'Dispatch Hub', value: car.locationHub },
                  ].map((item) => (
                    <div
                      key={item.label}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '1em',
                        padding: '0.65em 0',
                        borderBottom: '0.5px solid rgba(212, 175, 55, 0.22)',
                      }}
                    >
                      <span className="eyebrow paragraph-xxs" style={{ color: '#D4AF37' }}>
                        {item.label}
                      </span>
                      <span className="paragraph-s" style={{ color: '#F6EFE6', textAlign: 'right' }}>
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9em' }}>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="royal-btn-gold eyebrow paragraph-xxs"
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    <span>WhatsApp Now</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setBookingOpen(true)}
                    className="royal-btn-outline eyebrow paragraph-xxs"
                  >
                    <span>Open Fare Estimator</span>
                  </button>
                </div>
              </div>

              {/* 4-Field Inquiry Card */}
              <div
                className="royal-card"
                style={{
                  borderColor: 'rgba(212, 175, 55, 0.45)',
                  padding: '2em',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingBottom: '1em',
                    marginBottom: '1.5em',
                    borderBottom: '0.5px solid rgba(212, 175, 55, 0.28)',
                  }}
                >
                  <span className="eyebrow paragraph-xs" style={{ color: '#D4AF37' }}>
                    Quick Availability Inquiry
                  </span>
                  <span className="paragraph-xxs eyebrow" style={{ color: 'var(--color-ivory-muted)' }}>
                    4 Fields · Instant Handoff
                  </span>
                </div>

                <form onSubmit={handleInquirySubmit} noValidate>
                  <div className="inquiry-fields-grid" style={{ marginBottom: '1.4em' }}>
                    {/* 1. Wedding Date */}
                    <label
                      htmlFor="inquiry-date"
                      style={{ display: 'flex', flexDirection: 'column', gap: '0.45em' }}
                    >
                      <span
                        className="eyebrow paragraph-xxs"
                        style={{ color: '#D4AF37', display: 'inline-flex', alignItems: 'center', gap: '0.4em' }}
                      >
                        <Calendar size={12} aria-hidden="true" />
                        Wedding Date *
                      </span>
                      <input
                        id="inquiry-date"
                        type="date"
                        min={todayIso}
                        value={weddingDate}
                        onChange={(e) => {
                          setWeddingDate(e.target.value);
                          setInquirySubmitted(false);
                        }}
                        onBlur={() =>
                          setInquiryTouched((prev) => ({ ...prev, weddingDate: true }))
                        }
                        aria-invalid={Boolean(inquiryTouched.weddingDate && inquiryErrors.weddingDate)}
                        className="royal-input"
                        required
                      />
                      {inquiryTouched.weddingDate && inquiryErrors.weddingDate && (
                        <span
                          role="alert"
                          className="paragraph-xxs"
                          style={{
                            color: '#F5B5B5',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35em',
                          }}
                        >
                          <AlertCircle size={12} aria-hidden="true" />
                          {inquiryErrors.weddingDate}
                        </span>
                      )}
                    </label>

                    {/* 2. Pickup Area / Venue */}
                    <label
                      htmlFor="inquiry-venue"
                      style={{ display: 'flex', flexDirection: 'column', gap: '0.45em' }}
                    >
                      <span
                        className="eyebrow paragraph-xxs"
                        style={{ color: '#D4AF37', display: 'inline-flex', alignItems: 'center', gap: '0.4em' }}
                      >
                        <MapPin size={12} aria-hidden="true" />
                        Pickup Area / Venue *
                      </span>
                      <input
                        id="inquiry-venue"
                        type="text"
                        placeholder="Kanke Road, Radisson Blu..."
                        value={pickupVenue}
                        onChange={(e) => {
                          setPickupVenue(e.target.value);
                          setInquirySubmitted(false);
                        }}
                        onBlur={() =>
                          setInquiryTouched((prev) => ({ ...prev, pickupVenue: true }))
                        }
                        aria-invalid={Boolean(inquiryTouched.pickupVenue && inquiryErrors.pickupVenue)}
                        className="royal-input"
                        required
                      />
                      {inquiryTouched.pickupVenue && inquiryErrors.pickupVenue && (
                        <span
                          role="alert"
                          className="paragraph-xxs"
                          style={{
                            color: '#F5B5B5',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35em',
                          }}
                        >
                          <AlertCircle size={12} aria-hidden="true" />
                          {inquiryErrors.pickupVenue}
                        </span>
                      )}
                    </label>

                    {/* 3. Selected Car (auto-populated) */}
                    <label
                      htmlFor="inquiry-car"
                      style={{ display: 'flex', flexDirection: 'column', gap: '0.45em' }}
                    >
                      <span
                        className="eyebrow paragraph-xxs"
                        style={{ color: '#D4AF37', display: 'inline-flex', alignItems: 'center', gap: '0.4em' }}
                      >
                        <Sparkles size={12} aria-hidden="true" />
                        Selected Car
                      </span>
                      <input
                        id="inquiry-car"
                        type="text"
                        value={car.name}
                        readOnly
                        className="royal-input"
                      />
                    </label>

                    {/* 4. Phone / WhatsApp Number */}
                    <label
                      htmlFor="inquiry-phone"
                      style={{ display: 'flex', flexDirection: 'column', gap: '0.45em' }}
                    >
                      <span
                        className="eyebrow paragraph-xxs"
                        style={{ color: '#D4AF37', display: 'inline-flex', alignItems: 'center', gap: '0.4em' }}
                      >
                        <Phone size={12} aria-hidden="true" />
                        Phone / WhatsApp Number *
                      </span>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        inputMode="tel"
                        placeholder="+91 98350 XXXXX"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setInquirySubmitted(false);
                        }}
                        onBlur={() => setInquiryTouched((prev) => ({ ...prev, phone: true }))}
                        aria-invalid={Boolean(inquiryTouched.phone && inquiryErrors.phone)}
                        className="royal-input"
                        required
                      />
                      {inquiryTouched.phone && inquiryErrors.phone && (
                        <span
                          role="alert"
                          className="paragraph-xxs"
                          style={{
                            color: '#F5B5B5',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35em',
                          }}
                        >
                          <AlertCircle size={12} aria-hidden="true" />
                          {inquiryErrors.phone}
                        </span>
                      )}
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="royal-btn-gold eyebrow paragraph-xs"
                    style={{ width: '100%' }}
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    <span>Verify Availability on WhatsApp</span>
                  </button>

                  {inquirySubmitted && submittedWaUrl && (
                    <div
                      role="status"
                      style={{
                        marginTop: '1.15em',
                        padding: '0.95em 1.1em',
                        border: '0.5px solid rgba(212, 175, 55, 0.55)',
                        backgroundColor: 'rgba(61, 8, 20, 0.72)',
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75em',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6em' }}>
                        <Check size={16} color="#D4AF37" aria-hidden="true" />
                        <span className="paragraph-xs" style={{ color: '#F6EFE6' }}>
                          Inquiry ready for <strong>{car.name}</strong> ({weddingDate}).
                        </span>
                      </div>
                      <a
                        href={submittedWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="eyebrow paragraph-xxs"
                        style={{
                          color: '#EBD27B',
                          borderBottom: '0.5px solid #D4AF37',
                          paddingBottom: '0.15em',
                        }}
                      >
                        Open WhatsApp ↗
                      </a>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </section>

          {/* ---- 3E: TRUST & WEDDING-SPECIFIC REASSURANCE ---- */}
          <section
            id="trust-guarantee"
            className="royal-section"
            aria-label="Heritage, on-time guarantee, and service coverage"
            style={{ backgroundColor: 'rgba(34, 4, 11, 0.65)' }}
          >
            <div className="royal-section-header">
              <div>
                <span
                  className="eyebrow paragraph-xxs"
                  style={{ color: '#D4AF37', display: 'block', marginBottom: '0.65em' }}
                >
                  Trusted Across Jharkhand · Since {RANCHI_HERITAGE.since}
                </span>
                <h2 className="heading-l" style={{ color: '#F6EFE6' }}>
                  Royal Assurance &amp; Coverage
                </h2>
              </div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.7em',
                  border: '0.5px solid rgba(212, 175, 55, 0.35)',
                  padding: '0.55em 1em',
                  backgroundColor: 'rgba(34, 4, 11, 0.85)',
                }}
              >
                {renderStarRow(5, 14)}
                <span className="eyebrow paragraph-xxs" style={{ color: '#EBD27B' }}>
                  {RANCHI_HERITAGE.weddingsServed}
                </span>
              </div>
            </div>

            <div className="trust-grid">
              {/* 1. Heritage & Credibility Block */}
              <article className="royal-card" style={{ display: 'flex', flexDirection: 'column', gap: '1em' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    paddingBottom: '0.8em',
                    borderBottom: '0.5px solid rgba(212, 175, 55, 0.28)',
                  }}
                >
                  <span className="eyebrow paragraph-xxs" style={{ color: '#D4AF37' }}>
                    Heritage &amp; Credibility
                  </span>
                  <span className="heading-s" style={{ color: '#EBD27B' }}>
                    Est. {RANCHI_HERITAGE.since}
                  </span>
                </div>
                <h3 className="heading-xs" style={{ color: '#F6EFE6', letterSpacing: '-0.02em' }}>
                  {RANCHI_HERITAGE.title}
                </h3>
                <p className="paragraph-s" style={{ color: 'var(--color-ivory-muted)' }}>
                  {RANCHI_HERITAGE.summary}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45em' }}>
                  {RANCHI_HERITAGE.venues.map((venue) => (
                    <span
                      key={venue}
                      className="eyebrow paragraph-xxs"
                      style={{
                        color: '#EBD27B',
                        border: '0.5px solid rgba(212, 175, 55, 0.35)',
                        padding: '0.32em 0.65em',
                        backgroundColor: 'rgba(61, 8, 20, 0.45)',
                      }}
                    >
                      {venue}
                    </span>
                  ))}
                </div>
                {featuredReview && (
                  <blockquote
                    style={{
                      marginTop: 'auto',
                      paddingTop: '0.9em',
                      borderTop: '0.5px solid rgba(212, 175, 55, 0.22)',
                    }}
                  >
                    <div style={{ marginBottom: '0.45em' }}>
                      {renderStarRow(featuredReview.rating, 12)}
                    </div>
                    <p
                      className="paragraph-xs"
                      style={{ color: '#F6EFE6', fontStyle: 'italic', marginBottom: '0.35em' }}
                    >
                      &ldquo;{featuredReview.quote}&rdquo;
                    </p>
                    <footer className="eyebrow paragraph-xxs" style={{ color: '#D4AF37' }}>
                      — {featuredReview.author}
                    </footer>
                  </blockquote>
                )}
              </article>

              {/* 2. Backup Vehicle & On-Time Guarantee */}
              <article className="royal-card" style={{ display: 'flex', flexDirection: 'column', gap: '1em' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingBottom: '0.8em',
                    borderBottom: '0.5px solid rgba(212, 175, 55, 0.28)',
                  }}
                >
                  <span
                    className="eyebrow paragraph-xxs"
                    style={{ color: '#D4AF37', display: 'inline-flex', alignItems: 'center', gap: '0.45em' }}
                  >
                    <ShieldCheck size={15} aria-hidden="true" />
                    On-Time &amp; Backup Guarantee
                  </span>
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'baseline',
                    gap: '0.55em',
                    padding: '0.65em 0.9em',
                    backgroundColor: 'rgba(61, 8, 20, 0.55)',
                    border: '0.5px solid rgba(212, 175, 55, 0.3)',
                    alignSelf: 'flex-start',
                  }}
                >
                  <span className="heading-s" style={{ color: '#EBD27B' }}>
                    {GUARANTEE_NOTE.arrivalWindow}
                  </span>
                  <span className="eyebrow paragraph-xxs" style={{ color: 'var(--color-ivory-muted)' }}>
                    Early Arrival
                  </span>
                </div>
                <h3 className="heading-xs" style={{ color: '#F6EFE6', letterSpacing: '-0.02em' }}>
                  {GUARANTEE_NOTE.title}
                </h3>
                <p className="paragraph-s" style={{ color: 'var(--color-ivory-muted)' }}>
                  {GUARANTEE_NOTE.description}
                </p>
              </article>

              {/* 3. Service Area & Outstation Coverage */}
              <article className="royal-card" style={{ display: 'flex', flexDirection: 'column', gap: '1em' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingBottom: '0.8em',
                    borderBottom: '0.5px solid rgba(212, 175, 55, 0.28)',
                  }}
                >
                  <span
                    className="eyebrow paragraph-xxs"
                    style={{ color: '#D4AF37', display: 'inline-flex', alignItems: 'center', gap: '0.45em' }}
                  >
                    <MapPin size={15} aria-hidden="true" />
                    Service Area &amp; Outstation
                  </span>
                </div>
                <div>
                  <span
                    className="eyebrow paragraph-xxs"
                    style={{ color: 'var(--color-ivory-muted)', display: 'block', marginBottom: '0.25em' }}
                  >
                    Primary Hub
                  </span>
                  <h3 className="heading-s" style={{ color: '#EBD27B' }}>
                    {SERVICE_COVERAGE.primary}
                  </h3>
                </div>
                <div>
                  <span
                    className="eyebrow paragraph-xxs"
                    style={{ color: 'var(--color-ivory-muted)', display: 'block', marginBottom: '0.5em' }}
                  >
                    Outstation Destinations Served
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45em' }}>
                    {SERVICE_COVERAGE.outstation.map((city) => (
                      <span
                        key={city}
                        className="eyebrow paragraph-xxs"
                        style={{
                          color: '#F6EFE6',
                          border: '0.5px solid rgba(212, 175, 55, 0.35)',
                          padding: '0.32em 0.65em',
                          backgroundColor: 'rgba(61, 8, 20, 0.45)',
                        }}
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </div>
                <p
                  className="paragraph-xs"
                  style={{ color: 'var(--color-ivory-muted)', marginTop: 'auto' }}
                >
                  {SERVICE_COVERAGE.terms}
                </p>
              </article>
            </div>
          </section>

          {/* ---- 3F: GOLD-HAIRLINE FAQ ACCORDION ---- */}
          <section id="faq" className="royal-section" aria-label="Frequently asked questions">
            <div className="royal-section-header">
              <div>
                <span
                  className="eyebrow paragraph-xxs"
                  style={{ color: '#D4AF37', display: 'block', marginBottom: '0.65em' }}
                >
                  Policies, Decor &amp; Vintage Practicalities
                </span>
                <h2 className="heading-l" style={{ color: '#F6EFE6' }}>
                  Frequently Asked Questions
                </h2>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="royal-btn-outline eyebrow paragraph-xxs"
              >
                <MessageCircle size={14} color="#D4AF37" aria-hidden="true" />
                <span>Ask Our Concierge</span>
              </a>
            </div>

            <div className="faq-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const triggerId = `faq-trigger-${item.id}`;

                return (
                  <div key={item.id} className="faq-item">
                    <h3>
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                        className="faq-trigger"
                      >
                        <span
                          className="eyebrow paragraph-xs"
                          style={{ color: '#D4AF37', fontVariantNumeric: 'tabular-nums' }}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(1.25rem, 1.8vw, 1.65rem)',
                            fontWeight: 400,
                            lineHeight: 1.2,
                            color: isOpen ? '#EBD27B' : '#F6EFE6',
                          }}
                        >
                          {item.question}
                        </span>
                        <ChevronDown
                          size={18}
                          color="#D4AF37"
                          aria-hidden="true"
                          style={{
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.3s ease',
                          }}
                        />
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      data-open={isOpen ? 'true' : 'false'}
                      className="faq-panel"
                    >
                      <div className="faq-panel-inner">
                        <div
                          style={{
                            padding: '0 2.5em 1.5em 3.1em',
                            maxWidth: '58em',
                          }}
                        >
                          <p
                            className="paragraph-regular"
                            style={{ color: 'var(--color-ivory-muted)', lineHeight: 1.6 }}
                          >
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <div className="royal-band-bottom-edge" aria-hidden="true" />
        </div>

        {/* ==================== SECTION 4: SCROLL NEXT ==================== */}
        <section
          ref={scrollNextRef}
          className="scroll-next"
          aria-label={`Next vehicle: ${nextCar.name}`}
        >
          {/* 5 Horizontal Hairline Rows with Staggered Next-Car Title */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              flex: 1,
              display: 'grid',
              gridTemplateRows: 'repeat(5, 1fr)',
              width: '100%',
            }}
          >
            <div style={{ borderBottom: '0.5px solid rgba(61, 8, 20, 0.32)' }} />

            <div
              style={{
                borderBottom: '0.5px solid rgba(61, 8, 20, 0.32)',
                display: 'flex',
                alignItems: 'flex-end',
                padding: '0 var(--gutter) 0.25em',
              }}
            >
              <span className="heading-l scroll-next-word-left">{nextTitleParts[0]}</span>
            </div>

            <div
              style={{
                borderBottom: '0.5px solid rgba(61, 8, 20, 0.32)',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'flex-end',
                padding: '0 var(--gutter) 0.25em',
              }}
            >
              <span className="heading-l scroll-next-word-right">{nextTitleParts[1]}</span>
            </div>

            <div
              style={{
                borderBottom: '0.5px solid rgba(61, 8, 20, 0.32)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <button
                type="button"
                onClick={() => navigate(`/car/${nextCar.slug}`)}
                aria-label={`Continue to ${nextCar.name}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5em',
                  color: 'var(--color-wine)',
                }}
              >
                <ArrowDown size={16} />
                <span className="eyebrow paragraph-xxs">Next Wedding Car</span>
              </button>
            </div>

            <div style={{ borderBottom: '0.5px solid rgba(61, 8, 20, 0.32)' }} />
          </div>

          {/* Rising Next Car 3D PNG */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 3,
              pointerEvents: 'none',
            }}
          >
            <div style={{ width: '100%', height: '100%', pointerEvents: 'auto' }}>
              <ScrollNextCar3D
                car={nextCar}
                scrollProgress={nextScrollProgress}
                onClick={() => navigate(`/car/${nextCar.slug}`)}
              />
            </div>
          </div>

          {/* Bottom-Right WCRR Emblem Link */}
          <div
            style={{
              position: 'relative',
              zIndex: 4,
              display: 'flex',
              justifyContent: 'flex-end',
              padding: '0.85em var(--gutter)',
            }}
          >
            <Link
              to={`/car/${nextCar.slug}`}
              className="eyebrow paragraph-xxs"
              style={{
                color: 'var(--color-wine)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6em',
              }}
            >
              <span>WEDDING CAR RENTAL RANCHI</span>
              <span style={{ color: '#8C6A0A' }}>→ {nextCar.name}</span>
            </Link>
          </div>
        </section>
      </div>

      {/* Persistent Floating WhatsApp Inquiry CTA */}
      {!lightboxOpen && !bookingOpen && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Inquire on WhatsApp about ${car.name}`}
          className="floating-whatsapp-cta"
        >
          <MessageCircle size={17} color="#D4AF37" aria-hidden="true" />
          <span className="eyebrow paragraph-xxs" style={{ letterSpacing: '0.14em' }}>
            WhatsApp Inquiry
          </span>
          <span
            className="floating-whatsapp-car paragraph-xxs"
            style={{
              color: '#EBD27B',
              borderLeft: '0.5px solid rgba(212, 175, 55, 0.35)',
              paddingLeft: '0.65em',
            }}
          >
            {car.name}
          </span>
        </a>
      )}

      {/* Modals */}
      <ShowcaseLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        carTitle={car.name}
        images={combinedGalleryImages}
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
          year: Number(car.year) || 2026,
          hub: car.locationHub,
          chauffeur: car.chauffeurTier,
        }}
      />
    </>
  );
};

export default CarDetailPage;
