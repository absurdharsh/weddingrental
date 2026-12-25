import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { ALL_CARS } from '../data/fleet';
import { GUARANTEE_NOTE, RANCHI_HERITAGE, SERVICE_COVERAGE } from '../data/policies';
import { MARQUE_ITEMS, STORY_REEL_FRAMES, VENUES_AND_PARTNERS } from '../data/siteContent';
import { CarCard } from '../components/CarCard';
import { ContactBand } from '../components/ContactBand';
import { Footer } from '../components/Footer';

interface HeroSlide {
  src: string;
  title: string;
  subtitle: string;
  slug: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: `${import.meta.env.BASE_URL}showcase/vintage-open-tourer-red.webp`,
    title: '1934 Crimson & Silver Open-Top Tourer',
    subtitle: 'Crimson Heritage Roadster · Chanakya BNR & Kanke Road',
    slug: 'vintage-open-tourer-red',
  },
  {
    src: `${import.meta.env.BASE_URL}showcase/mercedes-e-class-white.webp`,
    title: 'Mercedes-Benz E-Class',
    subtitle: 'Polar White W212 · Chauffeur-Driven in Ranchi',
    slug: 'mercedes-e-class-white',
  },
  {
    src: `${import.meta.env.BASE_URL}showcase/audi-a3-cabriolet-red.webp`,
    title: 'Audi A3 Cabriolet (Misano Red)',
    subtitle: 'Open-Top Convertible · Patratu Valley & Morabadi',
    slug: 'audi-a3-cabriolet-red',
  },
  {
    src: `${import.meta.env.BASE_URL}showcase/honda-civic-white.webp`,
    title: 'Honda Civic (White)',
    subtitle: 'Taffeta White Sunroof Sedan · Lalpur & Capitol Hill',
    slug: 'honda-civic-white',
  },
  {
    src: `${import.meta.env.BASE_URL}showcase/toyota-innova-crysta-white.webp`,
    title: 'Toyota Innova Crysta (White)',
    subtitle: '7-Seater Captain Chair MPV · VIP Family Escort',
    slug: 'toyota-innova-crysta-white',
  },
];

function getCardsPerPage(width: number): number {
  if (width >= 1200) return 4;
  if (width >= 768) return 2;
  return 1;
}

function getMarquesPerPage(width: number): number {
  if (width >= 1200) return 5;
  if (width >= 768) return 3;
  return 2;
}

function noOrphans(text: string): string {
  return text.trim().replace(/\s+(\S+)$/, '\u00A0$1');
}

function formatList(items: string[]): string {
  if (items.length <= 1) return items.join('');
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  return reduced;
}

export const HomePage: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const pageRef = useRef<HTMLElement | null>(null);

  // Scroll-triggered left/right slide-in reveal for articles & split blocks
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    const targets = Array.from(root.querySelectorAll<HTMLElement>('.mg-slide-left, .mg-slide-right'));
    if (targets.length === 0) return;

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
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
      { threshold: 0.14 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [reducedMotion]);

  // Section 0: Hero slideshow & scroll indicator visibility
  const [heroIndex, setHeroIndex] = useState(0);
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);
  const heroRef = useRef<HTMLElement | null>(null);
  const marqueSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  useEffect(() => {
    const onScroll = () => {
      const heroHeight = heroRef.current?.offsetHeight ?? window.innerHeight;
      setShowScrollIndicator(window.scrollY < heroHeight * 0.55);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToMarques = () => {
    marqueSectionRef.current?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  // Section 1: Paginated Marque carousel controls (5 desktop / 3 tablet / 2 mobile)
  const [marquesPerPage, setMarquesPerPage] = useState<number>(() =>
    typeof window === 'undefined' ? 5 : getMarquesPerPage(window.innerWidth),
  );
  const [marquePage, setMarquePage] = useState(0);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (touch) swipeStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleSwipeEnd = (
    e: React.TouchEvent,
    currentPage: number,
    totalPages: number,
    setPage: React.Dispatch<React.SetStateAction<number>>,
  ) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0 && currentPage < totalPages - 1) {
        setPage((prev) => Math.min(totalPages - 1, prev + 1));
      } else if (dx > 0 && currentPage > 0) {
        setPage((prev) => Math.max(0, prev - 1));
      }
    }
  };

  const marquePages = useMemo(() => {
    const pages: (typeof MARQUE_ITEMS)[] = [];
    for (let i = 0; i < MARQUE_ITEMS.length; i += marquesPerPage) {
      pages.push(MARQUE_ITEMS.slice(i, i + marquesPerPage));
    }
    return pages;
  }, [marquesPerPage]);

  useEffect(() => {
    setMarquePage((prev) => Math.min(prev, Math.max(0, marquePages.length - 1)));
  }, [marquePages.length]);

  // Section 3: Interactive inline showcase reel
  const [reelOpen, setReelOpen] = useState(false);
  const [reelPaused, setReelPaused] = useState(false);
  const [reelIndex, setReelIndex] = useState(0);
  const [reelProgress, setReelProgress] = useState(0);

  const reelFrames = useMemo(() => {
    if (STORY_REEL_FRAMES.length > 0) return STORY_REEL_FRAMES;
    return HERO_SLIDES.map((s) => ({ src: s.src, title: s.title, subtitle: s.subtitle }));
  }, []);

  const closeReel = useCallback(() => {
    setReelOpen(false);
    setReelPaused(false);
    setReelProgress(0);
  }, []);

  const stepReel = useCallback(
    (delta: number) => {
      setReelIndex((prev) => (prev + delta + reelFrames.length) % reelFrames.length);
      setReelProgress(0);
    },
    [reelFrames.length],
  );

  useEffect(() => {
    if (!reelOpen || reelPaused || reducedMotion) return;
    const durationMs = 5000;
    const tickMs = 50;
    const id = window.setInterval(() => {
      setReelProgress((prev) => {
        const next = prev + (tickMs / durationMs) * 100;
        if (next >= 100) {
          setReelIndex((idx) => (idx + 1) % reelFrames.length);
          return 0;
        }
        return next;
      });
    }, tickMs);
    return () => window.clearInterval(id);
  }, [reelOpen, reelPaused, reducedMotion, reelFrames.length]);

  useEffect(() => {
    if (!reelOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeReel();
      if (e.key === 'ArrowRight') stepReel(1);
      if (e.key === 'ArrowLeft') stepReel(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [reelOpen, closeReel, stepReel]);

  // Section 4: Featured Rental Cars carousel (4 desktop / 2 tablet / 1 mobile)
  const [cardsPerPage, setCardsPerPage] = useState<number>(() =>
    typeof window === 'undefined' ? 4 : getCardsPerPage(window.innerWidth),
  );
  const [carPage, setCarPage] = useState(0);

  useEffect(() => {
    const onResize = () => {
      setCardsPerPage(getCardsPerPage(window.innerWidth));
      setMarquesPerPage(getMarquesPerPage(window.innerWidth));
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const carPages = useMemo(() => {
    const pages: (typeof ALL_CARS)[] = [];
    for (let i = 0; i < ALL_CARS.length; i += cardsPerPage) {
      pages.push(ALL_CARS.slice(i, i + cardsPerPage));
    }
    return pages;
  }, [cardsPerPage]);

  useEffect(() => {
    setCarPage((prev) => Math.min(prev, Math.max(0, carPages.length - 1)));
  }, [carPages.length]);

  const activeHero = HERO_SLIDES[heroIndex];
  const activeReel = reelFrames[reelIndex];

  return (
    <main ref={pageRef} className="mg-home-page">
      <style>{`
        .mg-home-page {
          width: 100%;
          overflow-x: clip;
          background: #ebe7de;
        }
        .mg-home-page > section {
          overflow-x: clip;
        }
        .mg-home-inner {
          width: 100%;
          max-width: 1320px;
          margin: 0 auto;
          padding: 0 30px;
        }
        .mg-home-hero {
          position: relative;
          width: 100%;
          height: 100vh;
          min-height: 600px;
          overflow: hidden;
          background: #152a16;
        }
        @media only screen and (max-width: 1024px) {
          .mg-home-hero {
            height: 78svh !important;
            min-height: 500px;
            max-height: 760px;
          }
        }
        .mg-home-hero-slide {
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 1.35s ease;
          will-change: opacity, transform;
        }
        .mg-home-hero-slide.is-active {
          opacity: 1;
          z-index: 1;
        }
        .mg-home-hero-slide img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          transform: scale(1.02);
        }
        .mg-home-hero-slide.is-active img.animate-kb {
          animation: mgHeroKenBurns 7s ease-out forwards;
        }
        @keyframes mgHeroKenBurns {
          0% { transform: scale(1.0); }
          100% { transform: scale(1.065); }
        }
        .mg-home-hero-overlay {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          background: linear-gradient(
            180deg,
            rgba(12, 27, 13, 0.65) 0%,
            rgba(12, 27, 13, 0.16) 38%,
            rgba(12, 27, 13, 0.32) 58%,
            rgba(10, 22, 11, 0.86) 82%,
            rgba(8, 18, 9, 0.96) 100%
          );
        }
        .mg-home-hero-caption {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 56px;
          z-index: 4;
        }
        .mg-home-hero-caption::before {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          top: -96px;
          bottom: -56px;
          pointer-events: none;
          z-index: -1;
          background:
            linear-gradient(
              180deg,
              rgba(8, 18, 9, 0) 0%,
              rgba(8, 18, 9, 0.56) 45%,
              rgba(8, 18, 9, 0.88) 100%
            ),
            radial-gradient(
              ellipse 72% 88% at 50% 66%,
              rgba(8, 18, 9, 0.78) 0%,
              rgba(8, 18, 9, 0.36) 58%,
              rgba(8, 18, 9, 0) 100%
            );
        }
        .mg-home-hero-caption-inner {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 18px;
          max-width: 780px;
          margin: 0 auto;
        }
        .mg-home-hero-cta {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-shrink: 0;
        }
        @media only screen and (max-width: 767px) {
          .mg-home-hero-caption {
            bottom: 24px;
          }
          .mg-home-hero-caption-inner {
            gap: 12px;
          }
          .mg-home-hero-title {
            font-size: clamp(1.95rem, 8.2vw, 2.6rem);
            margin-bottom: 6px;
          }
          .mg-home-hero-sub {
            font-size: 0.92rem;
            line-height: 1.45;
          }
          .mg-home-hero-cta .button {
            padding: 8px 4px;
            min-height: 44px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 0.92rem;
          }
        }
        .mg-home-hero-eyebrow {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.95rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #c2a05b;
          margin: 0 0 8px;
          text-wrap: pretty;
        }
        .mg-home-hero-title {
          font-family: DINCondensed, sans-serif;
          font-size: clamp(2.1rem, 4.4vw, 3.6rem);
          line-height: 0.95em;
          letter-spacing: 0.18rem;
          text-transform: uppercase;
          color: #ffffff;
          margin: 0 0 8px;
          text-wrap: balance;
        }
        .mg-home-hero-sub {
          font-family: DINLight, sans-serif;
          font-size: 0.98rem;
          letter-spacing: 0.04em;
          text-transform: none;
          color: rgba(255, 255, 255, 0.92);
          margin: 0 auto;
          max-width: 640px;
          text-wrap: pretty;
        }
        .mg-home-hero-dots {
          position: relative;
          display: inline-flex;
          justify-content: center;
          align-items: center;
          gap: 4px;
          margin-top: 8px;
          padding: 0 12px;
          pointer-events: auto;
        }
        .mg-home-hero-dots::before {
          content: "";
          position: absolute;
          inset: 11px 0;
          border-radius: 999px;
          background: rgba(8, 18, 9, 0.52);
          backdrop-filter: blur(4px);
          pointer-events: none;
          z-index: 0;
        }
        .mg-home-hero-dot {
          position: relative;
          z-index: 1;
          width: 44px;
          height: 44px;
          padding: 20px 8px 21px;
          border: none;
          background: rgba(255, 255, 255, 0.42);
          background-clip: content-box;
          cursor: pointer;
          transition: background-color 0.3s ease, width 0.3s ease;
        }
        .mg-home-hero-dot.is-active {
          width: 56px;
          padding: 20px 6px 21px;
          background: #c2a05b;
          background-clip: content-box;
        }
        #scroll-indicator {
          transition: opacity 0.35s ease, transform 0.35s ease;
        }
        #scroll-indicator.is-hidden {
          opacity: 0;
          pointer-events: none;
          transform: translateY(12px);
        }
        @media only screen and (max-width: 1024px) {
          .mg-home-hero-caption {
            bottom: 34px;
          }
          .mg-home-inner {
            padding: 0 18px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          #scroll-indicator .indicator-wrapper::before,
          #scroll-indicator .indicator-wrapper::after,
          #scroll-indicator .indicator,
          .mg-home-hero-slide.is-active img.animate-kb,
          .mg-home-reel-play::after {
            animation: none !important;
          }
        }

        /* Marque Carousel (Paginated 5 desktop / 3 tablet / 2 mobile) */
        .mg-home-marques {
          background: #ebe7de;
          color: #133922;
          padding: 58px 0 42px;
        }
        .mg-home-marque-bar {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .mg-home-marque-viewport {
          overflow: hidden;
          flex: 1;
          min-width: 0;
          padding: 4px 0;
          touch-action: pan-y;
        }
        .mg-home-marque-track {
          display: flex;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        .mg-home-marque-page {
          flex: 0 0 100%;
          width: 100%;
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 16px;
          align-items: stretch;
        }
        @media only screen and (max-width: 1199px) {
          .mg-home-marque-page {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
        @media only screen and (max-width: 767px) {
          .mg-home-marque-bar {
            flex-wrap: wrap;
            justify-content: center;
            gap: 16px 12px;
          }
          .mg-home-marque-viewport {
            order: 1;
            flex: 0 0 100%;
            width: 100%;
          }
          .mg-home-marque-page {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }
          .mg-home-marque-arrow-prev {
            order: 2;
          }
          .mg-home-marque-arrow-next {
            order: 3;
          }
        }
        section.partner-grid a.partner.mg-home-partner-tile {
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          align-items: center;
          position: relative;
          width: 100%;
          min-width: 0;
          height: auto;
          min-height: 96px;
          margin-bottom: 0;
          padding: 20px 14px 22px;
          text-decoration: none !important;
          color: #133922;
          text-align: center;
        }
        section.partner-grid a.partner.mg-home-partner-tile::after {
          position: absolute;
          left: calc(50% - 60px);
          bottom: 0;
          content: "";
          width: 120px;
          height: 3px;
          background: #133922;
          display: block;
          transition: background 0.3s ease-out;
        }
        section.partner-grid a.partner.mg-home-partner-tile:hover::after {
          background: #c2a05b;
        }
        .mg-home-partner-tile .mg-partner-content {
          width: 100%;
          min-width: 0;
          transition: transform 0.3s ease;
        }
        .mg-home-partner-tile:hover .mg-partner-content {
          transform: scale(1.05);
        }
        .mg-marque-title {
          display: block;
          font-family: DINBoldCondensed, sans-serif;
          font-size: clamp(0.95rem, 1.15vw, 1.18rem);
          letter-spacing: 0.08em;
          line-height: 1.1em;
          text-transform: uppercase;
          color: #133922;
          white-space: nowrap;
        }
        .mg-marque-subtitle {
          display: block;
          margin-top: 6px;
          font-family: DINLight, sans-serif;
          font-size: 0.8125rem;
          line-height: 1.35;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: rgba(19, 57, 34, 0.85);
          text-wrap: balance;
        }
        @media only screen and (max-width: 767px) {
          #marque-strip .mg-marque-title {
            font-size: clamp(0.82rem, 3.6vw, 1.05rem);
            letter-spacing: 0.05em;
            line-height: 1.18;
            white-space: normal;
            overflow-wrap: break-word;
          }
          #marque-strip .mg-marque-subtitle {
            font-size: 0.8125rem;
          }
        }
        .mg-home-round-btn {
          width: 46px;
          height: 46px;
          min-width: 46px;
          border-radius: 50%;
          border: 2px solid #7C5F25;
          background: #ebe7de;
          color: #7C5F25;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          cursor: pointer;
          transition: background 0.25s ease, border-color 0.25s ease, color 0.25s ease, opacity 0.25s ease, transform 0.25s ease;
        }
        .mg-home-round-btn:hover:not(:disabled) {
          background: #7C5F25;
          border-color: #7C5F25;
          color: #ffffff;
          transform: scale(1.05);
        }
        .mg-home-round-btn:disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }

        /* Story Reel */
        .mg-home-reel-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          background: #152a16;
          overflow: hidden;
        }
        .mg-home-reel-play {
          position: absolute;
          top: calc(50% - 45px);
          left: calc(50% - 45px);
          height: 90px;
          width: 90px;
          background: rgba(194, 160, 91, 0.85);
          border: none;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          z-index: 3;
          color: #ffffff;
          transition: transform 0.25s ease, background 0.25s ease;
        }
        .mg-home-reel-play:hover {
          transform: scale(1.06);
          background: rgba(194, 160, 91, 0.98);
        }
        .mg-home-reel-play::after {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.75);
          animation: mgPulseBIG 2.5s cubic-bezier(0.66, 0, 0, 1) infinite;
        }
        @keyframes mgPulseBIG {
          to {
            box-shadow: 0 0 0 42px rgba(255, 255, 255, 0);
          }
        }
        @media only screen and (max-width: 767px) {
          .mg-home-reel-play {
            height: 68px;
            width: 68px;
            top: calc(50% - 34px);
            left: calc(50% - 34px);
          }
        }

        /* Featured Cars Carousel */
        .mg-home-carousel-viewport {
          overflow: hidden;
          width: 100%;
          padding: 22px 2px 14px;
          touch-action: pan-y;
        }
        .mg-home-carousel-track {
          display: flex;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        .mg-home-carousel-page {
          flex: 0 0 100%;
          width: 100%;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 8px;
        }
        @media only screen and (max-width: 1199px) {
          .mg-home-carousel-page {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media only screen and (max-width: 767px) {
          .mg-home-carousel-page {
            grid-template-columns: minmax(0, 1fr);
          }
        }
        .mg-home-featured-header {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          min-height: 48px;
          margin-bottom: 24px;
        }
        .mg-home-featured-header h2 {
          text-align: center;
          text-wrap: balance;
          max-width: calc(100% - 240px);
          margin: 0 auto;
        }
        .mg-home-featured-controls {
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          gap: 10px;
          flex-shrink: 0;
        }
        .mg-home-featured-controls .mg-home-round-btn {
          width: 46px;
          height: 46px;
          min-width: 46px;
          border: 2px solid #7C5F25;
          background: #ebe7de;
          color: #7C5F25;
          opacity: 1;
        }
        .mg-home-featured-controls .mg-home-round-btn:hover:not(:disabled) {
          background: #7C5F25;
          border-color: #7C5F25;
          color: #ffffff;
        }
        .mg-home-featured-controls .mg-home-round-btn:disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }
        .mg-home-featured-controls .mg-home-round-btn svg {
          width: 24px;
          height: 24px;
          fill: none;
          stroke: currentColor;
          transform: none;
        }
        @media only screen and (max-width: 767px) {
          .mg-home-featured-header h2 {
            max-width: 100%;
          }
          .mg-home-featured-controls {
            position: static;
            transform: none;
            align-self: center;
            justify-content: center;
            margin-top: 18px;
          }
        }

        /* Split Feature Cards */
        .mg-home-split-row {
          display: flex;
          flex-flow: row;
          align-items: center;
          gap: 44px;
          margin: 56px 0;
        }
        .mg-home-split-row.reverse .mg-home-split-media {
          order: 2;
        }
        .mg-home-split-row.reverse .mg-home-split-copy {
          order: 1;
        }
        .mg-home-split-media {
          flex: 0 0 calc(50% - 22px);
          width: calc(50% - 22px);
        }
        .mg-home-split-media-box {
          width: 100%;
          aspect-ratio: 15 / 10;
          overflow: hidden;
          background: #dad6cc;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
        .mg-home-split-media-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }
        .mg-home-split-media-box:hover img {
          transform: scale(1.03);
        }
        section.one-column-image .wrapper .column.mg-home-split-copy {
          flex: 1;
          width: auto;
          padding: 12px 16px;
          text-align: left;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        section.one-column-image .wrapper .column.mg-home-split-copy h2 {
          text-align: left;
          text-wrap: balance;
          width: 100%;
          max-width: min(100%, 58ch);
        }
        section.one-column-image .wrapper .column.mg-home-split-copy p {
          text-align: left;
          text-wrap: pretty;
          max-width: min(100%, 58ch);
          margin-left: 0;
          margin-right: 0;
        }
        section.one-column-image .wrapper .column.mg-home-split-copy .button {
          align-self: flex-start;
          margin-left: 0;
          margin-right: 0;
        }
        @media only screen and (max-width: 991px) {
          .mg-home-split-row,
          .mg-home-split-row.reverse {
            flex-direction: column;
            gap: 24px;
            margin: 44px 0;
          }
          .mg-home-split-row.reverse .mg-home-split-media {
            order: 1;
          }
          .mg-home-split-row.reverse .mg-home-split-copy {
            order: 2;
          }
          .mg-home-split-media {
            flex: 0 0 auto;
            width: 100%;
          }
          section.one-column-image .wrapper .column.mg-home-split-copy {
            padding: 0;
            width: 100%;
            max-width: 100%;
            text-align: center;
            align-items: center;
          }
          section.one-column-image .wrapper .column.mg-home-split-copy h2,
          section.one-column-image .wrapper .column.mg-home-split-copy p {
            text-align: center;
            max-width: 100%;
            margin-left: auto;
            margin-right: auto;
          }
          section.one-column-image .wrapper .column.mg-home-split-copy p {
            font-size: clamp(0.9375rem, 3.8vw, 1rem);
            line-height: 1.6;
          }
          section.one-column-image .wrapper .column.mg-home-split-copy .button {
            align-self: center;
            margin-left: auto;
            margin-right: auto;
          }
        }

        /* Venues & Partners Grid */
        section.partner-grid .grid.mg-home-venues-grid {
          width: 100%;
          height: auto;
          margin: 48px auto 0;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 28px 20px;
          align-items: stretch;
          overflow: visible;
        }
        section.partner-grid .grid.mg-home-venues-grid a.partner.mg-home-partner-tile {
          width: 100%;
          height: auto;
          min-height: 96px;
          margin-bottom: 0;
          padding: 18px 14px 14px;
          justify-content: flex-start;
        }
        @media only screen and (max-width: 1024px) {
          section.partner-grid .grid.mg-home-venues-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
        @media only screen and (max-width: 767px) {
          section.partner-grid .grid.mg-home-venues-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 20px 12px;
          }
          section.partner-grid:not(#marque-strip) .mg-marque-title {
            font-size: clamp(0.92rem, 4vw, 1.15rem);
            line-height: 1.2;
            white-space: normal;
            overflow-wrap: break-word;
          }
          section.partner-grid a.partner.mg-home-partner-tile::after {
            width: 84px;
            left: calc(50% - 42px);
          }
        }
      `}</style>

      {/* SECTION 0 — HERO */}
      <section ref={heroRef} className="hero mg-home-hero" aria-label="Flagship wedding fleet showcase">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.slug}
            className={`mg-home-hero-slide${idx === heroIndex ? ' is-active' : ''}`}
            aria-hidden={idx !== heroIndex}
          >
            <img
              src={slide.src}
              alt={`${slide.title} — ${slide.subtitle}`}
              className={idx === heroIndex && !reducedMotion ? 'animate-kb' : ''}
              loading={idx === 0 ? 'eager' : 'lazy'}
              fetchPriority={idx === 0 ? 'high' : 'low'}
              decoding="async"
            />
          </div>
        ))}
        <div className="mg-home-hero-overlay" />

        <div className="mg-home-hero-caption">
          <div className="mg-home-inner">
            <div className="mg-home-hero-caption-inner">
              <div>
                <p className="mg-home-hero-eyebrow">
                  {noOrphans(`${RANCHI_HERITAGE.title} · Chauffeur-Driven`)}
                </p>
                <h1 className="mg-home-hero-title">{noOrphans(activeHero.title)}</h1>
                <p className="mg-home-hero-sub">{noOrphans(activeHero.subtitle)}</p>
              </div>

              <div className="mg-home-hero-cta">
                <Link
                  to={`/car/${activeHero.slug}`}
                  className="button stroke gold w200"
                >
                  VIEW VEHICLE
                  <span className="mg-link-arrow" aria-hidden="true">→</span>
                </Link>
              </div>

              <div className="mg-home-hero-dots" role="tablist" aria-label="Hero showcase slides">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.slug}
                    type="button"
                    role="tab"
                    aria-selected={idx === heroIndex}
                    aria-label={`Show ${slide.title}`}
                    className={`mg-home-hero-dot${idx === heroIndex ? ' is-active' : ''}`}
                    onClick={() => setHeroIndex(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <button
          id="scroll-indicator"
          type="button"
          onClick={scrollToMarques}
          aria-label="Scroll to fleet marques"
          className={`mg-home-scroll-btn${showScrollIndicator ? '' : ' is-hidden'}`}
        >
          <span>SCROLL</span>
          <div className="indicator-wrapper" aria-hidden="true">
            <div className="indicator" />
          </div>
        </button>
      </section>

      {/* SECTION 1 — TOP MARQUE CAROUSEL */}
      <section
        id="marque-strip"
        ref={marqueSectionRef}
        className="partner-grid beige mg-home-marques"
        aria-label="Fleet marques"
      >
        <div className="mg-home-inner">
          <div className="mg-home-marque-bar">
            <button
              type="button"
              className="mg-home-round-btn mg-home-marque-arrow-prev"
              onClick={() => setMarquePage((prev) => Math.max(0, prev - 1))}
              disabled={marquePage === 0}
              aria-label="Previous fleet marques"
            >
              <ChevronLeft size={24} strokeWidth={2.25} />
            </button>

            <div
              className="mg-home-marque-viewport"
              onTouchStart={handleTouchStart}
              onTouchEnd={(e) => handleSwipeEnd(e, marquePage, marquePages.length, setMarquePage)}
            >
              <div
                className="mg-home-marque-track"
                style={{ transform: `translateX(-${marquePage * 100}%)` }}
              >
                {marquePages.map((pageMarques, pageIdx) => (
                  <div key={`marque-page-${pageIdx}`} className="mg-home-marque-page">
                    {pageMarques.map((marque) => (
                      <Link
                        key={marque.name}
                        to={`/fleet?brand=${encodeURIComponent(marque.brandFilter)}`}
                        className="partner mg-home-partner-tile"
                      >
                        <div className="mg-partner-content">
                          <span className="mg-marque-title">{marque.name}</span>
                          <span className="mg-marque-subtitle">
                            {noOrphans(marque.subtitle)}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="mg-home-round-btn mg-home-marque-arrow-next"
              onClick={() => setMarquePage((prev) => Math.min(marquePages.length - 1, prev + 1))}
              disabled={marquePage >= marquePages.length - 1}
              aria-label="Next fleet marques"
            >
              <ChevronRight size={24} strokeWidth={2.25} />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 2 — STORY INTRO HEADING */}
      <section
        className="one-column beige"
        style={{ background: '#ebe7de', paddingTop: '72px', paddingBottom: '26px' }}
      >
        <div className="mg-home-inner">
          <div className="heading mg-slide-left" style={{ textAlign: 'center' }}>
            <h2
              style={{
                fontFamily: 'DINCondensed, sans-serif',
                color: '#133922',
                textTransform: 'uppercase',
                letterSpacing: '0.3rem',
                lineHeight: '0.95em',
                margin: '0 auto',
                textWrap: 'balance',
              }}
            >
              {'WATCH THE STORY OF OUR ROYAL\u00A0FLEET'}
            </h2>
          </div>
        </div>
      </section>

      {/* SECTION 3 — INLINE SHOWCASE REEL */}
      <section
        className="video-inline bg-sand"
        style={{ background: '#ebe7de', padding: '24px 0 80px' }}
      >
        <div className="mg-home-inner">
          <div className="video mg-home-reel-frame mg-slide-right">
            {!reelOpen ? (
              <div
                className="controls active"
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <div
                  className="poster"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `url(${import.meta.env.BASE_URL}showcase/vintage-open-tourer-red.webp)`,
                    backgroundPosition: '50%',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: 'cover',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(21,42,22,0.18) 0%, rgba(21,42,22,0.48) 100%)',
                  }}
                />
                <button
                  type="button"
                  className="mg-home-reel-play"
                  onClick={() => {
                    setReelIndex(0);
                    setReelProgress(0);
                    setReelPaused(false);
                    setReelOpen(true);
                  }}
                  aria-label="Play royal fleet showcase reel"
                >
                  <Play size={34} fill="#ffffff" stroke="#ffffff" style={{ marginLeft: '4px' }} />
                </button>
                <div
                  style={{
                    position: 'absolute',
                    bottom: '24px',
                    left: '28px',
                    right: '28px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '10px 28px',
                    textAlign: 'center',
                    color: '#ffffff',
                    zIndex: 2,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'DINMediumCondensed, sans-serif',
                      fontSize: '1.05rem',
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: '#c2a05b',
                      textWrap: 'pretty',
                    }}
                  >
                    {noOrphans(RANCHI_HERITAGE.weddingsServed)}
                  </span>
                  <span
                    style={{
                      fontFamily: 'DINLight, sans-serif',
                      fontSize: '0.88rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      textWrap: 'pretty',
                    }}
                  >
                    {noOrphans(`${reelFrames.length} Curated Frames · Click Play`)}
                  </span>
                </div>
              </div>
            ) : (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: '#152a16',
                }}
              >
                {reelFrames.map((frame, idx) => (
                  <img
                    key={`${frame.src}-${idx}`}
                    src={frame.src}
                    alt={frame.title}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      opacity: idx === reelIndex ? 1 : 0,
                      transition: 'opacity 0.7s ease',
                      transform:
                        idx === reelIndex && !reelPaused && !reducedMotion
                          ? 'scale(1.04)'
                          : 'scale(1)',
                    }}
                  />
                ))}

                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(21,42,22,0.55) 0%, rgba(21,42,22,0.12) 45%, rgba(21,42,22,0.82) 100%)',
                    pointerEvents: 'none',
                  }}
                />

                {/* Top bar: Counter + Close */}
                <div
                  style={{
                    position: 'absolute',
                    top: '20px',
                    left: '24px',
                    right: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    zIndex: 4,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'DINMediumCondensed, sans-serif',
                      fontSize: '1.05rem',
                      letterSpacing: '0.2em',
                      color: '#c2a05b',
                      textTransform: 'uppercase',
                    }}
                  >
                    FRAME {String(reelIndex + 1).padStart(2, '0')} /{' '}
                    {String(reelFrames.length).padStart(2, '0')}
                  </span>

                  <button
                    type="button"
                    onClick={closeReel}
                    aria-label="Close showcase reel"
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      border: '1px solid rgba(194,160,91,0.75)',
                      background: 'rgba(21,42,22,0.75)',
                      color: '#ffffff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Bottom overlay: Caption + Controls + Progress bar */}
                <div
                  style={{
                    position: 'absolute',
                    left: '24px',
                    right: '24px',
                    bottom: '22px',
                    zIndex: 4,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'flex-end',
                      justifyContent: 'space-between',
                      gap: '16px',
                      marginBottom: '14px',
                    }}
                  >
                    <div>
                      <h3
                        style={{
                          fontFamily: 'DINCondensed, sans-serif',
                          color: '#ffffff',
                          letterSpacing: '0.18rem',
                          textTransform: 'uppercase',
                          margin: '0 0 6px',
                          fontSize: 'clamp(1.5rem, 3vw, 2.3rem)',
                          textWrap: 'balance',
                        }}
                      >
                        {noOrphans(activeReel.title)}
                      </h3>
                      <p
                        style={{
                          fontFamily: 'DINLight, sans-serif',
                          color: 'rgba(255,255,255,0.88)',
                          margin: 0,
                          fontSize: '0.95rem',
                          textWrap: 'pretty',
                        }}
                      >
                        {noOrphans(activeReel.subtitle)}
                      </p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <button
                        type="button"
                        className="mg-home-round-btn"
                        onClick={() => stepReel(-1)}
                        aria-label="Previous reel frame"
                        style={{
                          color: '#fff',
                          background: 'rgba(21,42,22,0.65)',
                          borderColor: '#c2a05b',
                        }}
                      >
                        <ChevronLeft size={20} strokeWidth={2.25} />
                      </button>
                      <button
                        type="button"
                        className="mg-home-round-btn"
                        onClick={() => setReelPaused((p) => !p)}
                        aria-label={reelPaused ? 'Resume showcase reel' : 'Pause showcase reel'}
                        style={{
                          color: '#152a16',
                          background: '#c2a05b',
                          borderColor: '#c2a05b',
                        }}
                      >
                        {reelPaused ? <Play size={18} fill="#152a16" /> : <Pause size={18} />}
                      </button>
                      <button
                        type="button"
                        className="mg-home-round-btn"
                        onClick={() => stepReel(1)}
                        aria-label="Next reel frame"
                        style={{
                          color: '#fff',
                          background: 'rgba(21,42,22,0.65)',
                          borderColor: '#c2a05b',
                        }}
                      >
                        <ChevronRight size={20} strokeWidth={2.25} />
                      </button>
                    </div>
                  </div>

                  {/* Frame progress indicators */}
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {reelFrames.map((frame, idx) => (
                      <button
                        key={`prog-${frame.title}-${idx}`}
                        type="button"
                        aria-label={`Jump to frame ${idx + 1}: ${frame.title}`}
                        onClick={() => {
                          setReelIndex(idx);
                          setReelProgress(0);
                        }}
                        style={{
                          flex: 1,
                          height: '3px',
                          border: 'none',
                          padding: 0,
                          background: 'rgba(255,255,255,0.28)',
                          cursor: 'pointer',
                          position: 'relative',
                          overflow: 'hidden',
                        }}
                      >
                        <span
                          style={{
                            position: 'absolute',
                            inset: 0,
                            background: '#c2a05b',
                            transformOrigin: 'left',
                            transform:
                              idx < reelIndex
                                ? 'scaleX(1)'
                                : idx === reelIndex
                                  ? `scaleX(${Math.min(1, reelProgress / 100)})`
                                  : 'scaleX(0)',
                            transition: idx === reelIndex ? 'transform 0.05s linear' : 'none',
                          }}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 4 — FEATURED RENTAL CARS CAROUSEL */}
      <section
        className="featured-cars bg-sand"
        style={{ background: '#ebe7de', paddingTop: '95px', paddingBottom: '105px' }}
        aria-label="Featured wedding rental cars"
      >
        <div className="mg-home-inner">
          <div className="heading mg-home-featured-header mg-slide-left">
            <h2
              style={{
                fontFamily: 'DINCondensed, sans-serif',
                color: '#133922',
                textTransform: 'uppercase',
                letterSpacing: '0.3rem',
                lineHeight: '0.95em',
                margin: '0 auto',
                textAlign: 'center',
                textWrap: 'balance',
              }}
            >
              {'FEATURED CARS FROM OUR WEDDING\u00A0FLEET'}
            </h2>

            <div className="mg-home-featured-controls">
              <button
                type="button"
                className="mg-home-featured-prev mg-home-round-btn"
                onClick={() => setCarPage((prev) => Math.max(0, prev - 1))}
                disabled={carPage === 0}
                aria-label="Previous fleet vehicles"
              >
                <ChevronLeft size={24} strokeWidth={2.25} />
              </button>
              <button
                type="button"
                className="mg-home-featured-next mg-home-round-btn"
                onClick={() => setCarPage((prev) => Math.min(carPages.length - 1, prev + 1))}
                disabled={carPage >= carPages.length - 1}
                aria-label="Next fleet vehicles"
              >
                <ChevronRight size={24} strokeWidth={2.25} />
              </button>
            </div>
          </div>

          <div
            className="mg-home-carousel-viewport mg-slide-right"
            onTouchStart={handleTouchStart}
            onTouchEnd={(e) => handleSwipeEnd(e, carPage, carPages.length, setCarPage)}
          >
            <div
              className="mg-home-carousel-track"
              style={{ transform: `translateX(-${carPage * 100}%)` }}
            >
              {carPages.map((pageCars, pageIdx) => (
                <div key={`page-${pageIdx}`} className="mg-home-carousel-page">
                  {pageCars.map((car) => (
                    <CarCard key={car.slug} car={car} />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Subtle page indicator */}
          {carPages.length > 1 && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '8px',
                margin: '12px 0 36px',
              }}
            >
              {carPages.map((_, idx) => (
                <button
                  key={`car-dot-${idx}`}
                  type="button"
                  aria-label={`Show fleet page ${idx + 1}`}
                  onClick={() => setCarPage(idx)}
                  style={{
                    width: idx === carPage ? '36px' : '16px',
                    height: '3px',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    background: idx === carPage ? '#7C5F25' : 'rgba(19,57,34,0.28)',
                    transition: 'width 0.3s ease, background 0.3s ease',
                  }}
                />
              ))}
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: '12px' }}>
            <Link to="/fleet" className="button stroke gold w250">
              VIEW ALL RENTAL CARS
              <span className="mg-link-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 5 — DUAL ALTERNATING SPLIT FEATURE CARDS */}
      <section
        className="one-column-image bg-sand"
        style={{ background: '#ebe7de', padding: '40px 0 70px' }}
      >
        <div className="mg-home-inner">
          {/* Block A: Image Left, Text Right */}
          <div className="wrapper column-right mg-home-split-row">
            <div className="image-wrapper mg-home-split-media mg-slide-left">
              <div className="image mg-home-split-media-box">
                <img
                  src={`${import.meta.env.BASE_URL}showcase/mercedes-e-class-white.webp`}
                  alt="Polar White Mercedes-Benz E-Class bridal convoy and floral styling in Ranchi"
                  loading="lazy"
                />
              </div>
            </div>

            <article className="column mg-home-split-copy mg-slide-right">
              <h2
                style={{
                  fontFamily: 'DINCondensed, sans-serif',
                  color: '#133922',
                  textTransform: 'uppercase',
                  letterSpacing: '0.3rem',
                  lineHeight: '0.95em',
                  marginBottom: '26px',
                  textWrap: 'balance',
                }}
              >
                {'CONVOY &\u00A0DECOR'}
              </h2>
              <p
                style={{
                  fontFamily: 'DINLight, sans-serif',
                  color: '#133922',
                  fontSize: '0.98rem',
                  lineHeight: 1.75,
                  marginBottom: '16px',
                  textWrap: 'pretty',
                }}
              >
                Orchestrate an unmistakable baraat procession with coordinated multi-car escort
                convoys — pairing our 1934 Crimson &amp; Silver Open-Top Tourer or Audi A3 Cabriolet
                with matching White Mercedes-Benz E-Class, Honda Civic, and Toyota Innova Crysta
                family vehicles timed under one {'route\u00A0lead.'}
              </p>
              <p
                style={{
                  fontFamily: 'DINLight, sans-serif',
                  color: '#133922',
                  fontSize: '0.98rem',
                  lineHeight: 1.75,
                  marginBottom: '30px',
                  textWrap: 'pretty',
                }}
              >
                Every booking includes paint-safe fresh floral &amp; silk ribbon styling, with zero
                harsh tape or glue, backed by our{' '}
                <strong style={{ fontFamily: 'DINBoldCondensed, sans-serif', letterSpacing: '0.5px' }}>
                  {GUARANTEE_NOTE.arrivalWindow} early arrival
                </strong>{' '}
                {'and peak-season standby backup vehicle\u00A0policy.'}
              </p>
              <Link to="/convoy" className="button stroke gold w200">
                READ MORE
                <span className="mg-link-arrow" aria-hidden="true">→</span>
              </Link>
            </article>
          </div>

          {/* Block B: Text Left, Image Right */}
          <div className="wrapper column-left mg-home-split-row reverse">
            <article className="column mg-home-split-copy mg-slide-left">
              <h2
                style={{
                  fontFamily: 'DINCondensed, sans-serif',
                  color: '#133922',
                  textTransform: 'uppercase',
                  letterSpacing: '0.3rem',
                  lineHeight: '0.95em',
                  marginBottom: '26px',
                  textWrap: 'balance',
                }}
              >
                {'BARAAT &\u00A0EVENTS'}
              </h2>
              <p
                style={{
                  fontFamily: 'DINLight, sans-serif',
                  color: '#133922',
                  fontSize: '0.98rem',
                  lineHeight: 1.75,
                  marginBottom: '16px',
                  textWrap: 'pretty',
                }}
              >
                From royal open-canopy baraats and serene vidaais to sangeet nights and pre-wedding
                photoshoots, our chauffeur-driven fleet anchors celebrations across{' '}
                {formatList(RANCHI_HERITAGE.venues)} — with{' '}
                <span style={{ whiteSpace: 'nowrap' }}>white-glove</span> venue coordination at{' '}
                {'every\u00A0porte-cochère.'}
              </p>
              <p
                style={{
                  fontFamily: 'DINLight, sans-serif',
                  color: '#133922',
                  fontSize: '0.98rem',
                  lineHeight: 1.75,
                  marginBottom: '30px',
                  textWrap: 'pretty',
                }}
              >
                Celebrating beyond the capital? We dispatch outstation wedding fleets across
                Jharkhand, including {formatList(SERVICE_COVERAGE.outstation)}, with flatbed
                staging for heritage vintage classics and transparent {'highway\u00A0quotes.'}
              </p>
              <Link to="/events" className="button stroke gold w200">
                SEE PACKAGES
                <span className="mg-link-arrow" aria-hidden="true">→</span>
              </Link>
            </article>

            <div className="image-wrapper mg-home-split-media mg-slide-right">
              <div className="image mg-home-split-media-box">
                <img
                  src={`${import.meta.env.BASE_URL}showcase/vintage-open-tourer-red.webp`}
                  alt="1934 Crimson & Silver Open-Top Tourer vintage baraat procession in Ranchi"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — RANCHI VENUES & PARTNERS GRID */}
      <section
        className="partner-grid beige"
        style={{ background: '#ebe7de', padding: '85px 0 95px' }}
        aria-label="Ranchi venues and service partners"
      >
        <div className="mg-home-inner">
          <div className="heading mg-slide-left" style={{ textAlign: 'center' }}>
            <h2
              style={{
                fontFamily: 'DINCondensed, sans-serif',
                color: '#133922',
                textTransform: 'uppercase',
                letterSpacing: '0.3rem',
                lineHeight: '0.95em',
                marginBottom: '18px',
                textWrap: 'balance',
              }}
            >
              {'MEET OUR RANCHI VENUES &\u00A0PARTNERS'}
            </h2>
            <p
              style={{
                fontFamily: 'DINMediumCondensed, sans-serif',
                fontSize: '1.15rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#7C5F25',
                margin: '0 auto',
                maxWidth: '780px',
                textWrap: 'pretty',
              }}
            >
              {'OPERATING IN RANCHI SINCE 2002 · CHAUFFEUR, DECOR, CONVOY &\u00A0HOSPITALITY'}
            </p>
          </div>

          <div className="grid mg-home-venues-grid mg-slide-right">
            {VENUES_AND_PARTNERS.map((partner) => (
              <Link
                key={partner.slug}
                to="/venues"
                className="partner mg-home-partner-tile"
              >
                <div className="mg-partner-content">
                  <span
                    style={{
                      display: 'block',
                      fontFamily: 'DINBoldCondensed, sans-serif',
                      fontSize: '1.22rem',
                      letterSpacing: '0.08em',
                      lineHeight: '1.1em',
                      textTransform: 'uppercase',
                      color: '#133922',
                    }}
                  >
                    {partner.name}
                  </span>
                  <span
                    style={{
                      display: 'block',
                      marginTop: '6px',
                      fontFamily: 'DINLight, sans-serif',
                      fontSize: '0.8rem',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: 'rgba(19, 57, 34, 0.9)',
                    }}
                  >
                    {partner.category}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '52px' }}>
            <Link to="/venues" className="button stroke gold w250">
              EXPLORE ALL PARTNERS
              <span className="mg-link-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7 — CONTACT BAND & FOOTER */}
      <ContactBand id="contact" />
      <Footer />
    </main>
  );
};

export default HomePage;
