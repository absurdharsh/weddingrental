import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowDown } from 'lucide-react';
import { ALL_CARS, getCarBySlug, getNextCar } from '../data/fleet';
import { ScrollNextCar3D } from '../components/ScrollNextCar3D';
import { ShowcaseLightbox } from '../components/ShowcaseLightbox';
import { BookingModal } from '../components/BookingModal';
import { SplitText } from '../components/reactbits/SplitText';
import { ShinyText } from '../components/reactbits/ShinyText';

gsap.registerPlugin(ScrollTrigger);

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
  const [bookingOpen, setBookingOpen] = useState(false);
  const [nextScrollProgress, setNextScrollProgress] = useState(0);

  // Scroll to top when slug changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setNextScrollProgress(0);
    setLightboxOpen(false);
    setBookingOpen(false);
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

  const quoteWords = car.trailerQuoteWords.length >= 4
    ? car.trailerQuoteWords.slice(0, 4)
    : ['ARRIVE', 'IN', 'ROYAL', 'STYLE'];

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
            padding: 3.5em var(--gutter) 5em;
          }

          .car-desc-ctas-mobile {
            display: flex;
            flex-wrap: wrap;
            gap: 1.5em;
            justify-content: center;
            padding: 1em 0;
          }

          .scroll-next {
            height: 85dvh;
            padding-bottom: 4.5em;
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
      `}</style>

      <div ref={pageRef} className="car-detail-root">
        {/* ==================== SECTION 1: HERO ==================== */}
        <section className="car-hero" aria-label="Vehicle overview">
          <div style={{ textAlign: 'center', marginBottom: '1.75em' }}>
            <span
              className="eyebrow paragraph-xs"
              style={{ color: '#8C6A0A', display: 'block', marginBottom: '0.6em' }}
            >
              {car.category === 'luxury' ? 'Royal Luxury Fleet' : 'Heritage & Baraat Classics'} · {car.badgeAccent}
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
              <span className="eyebrow paragraph-xxs" style={{ color: '#8C6A0A', marginRight: '0.5em' }}>
                CHAUFFEUR
              </span>
              <span className="paragraph-s" style={{ fontWeight: 500 }}>{car.chauffeurTier}</span>
            </div>
            <div>
              <span className="eyebrow paragraph-xxs" style={{ color: '#8C6A0A', marginRight: '0.5em' }}>
                DECOR
              </span>
              <span className="paragraph-s" style={{ fontWeight: 500 }}>{car.decorStyle}</span>
            </div>
            <div>
              <span className="eyebrow paragraph-xxs" style={{ color: '#8C6A0A', marginRight: '0.5em' }}>
                LOCATION
              </span>
              <span className="paragraph-s" style={{ fontWeight: 500 }}>{car.locationHub}</span>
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

          {/* + Crosshair Corner Frame + Dual CTAs */}
          <div className="car-hero-crosshair">
            <span className="crosshair-plus" style={{ top: 0, left: 0 }} aria-hidden="true">+</span>
            <span className="crosshair-plus" style={{ top: 0, right: 0 }} aria-hidden="true">+</span>
            <span className="crosshair-plus" style={{ bottom: 0, left: 0 }} aria-hidden="true">+</span>
            <span className="crosshair-plus" style={{ bottom: 0, right: 0 }} aria-hidden="true">+</span>

            <div
              className="car-hero-ctas-desktop"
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
                onClick={() => setLightboxOpen(true)}
                className="hover-text heading-xs"
                style={{ color: 'var(--color-wine)' }}
              >
                <span>VIEW GALLERY REEL</span>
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
              onClick={() => setLightboxOpen(true)}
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
            <span className="eyebrow paragraph-xxs" style={{ color: '#8C6A0A', display: 'block', marginBottom: '0.8em' }}>
              Ranchi Ceremonial Briefing
            </span>
            <p className="paragraph-l" style={{ color: 'var(--color-wine)' }}>
              {car.description}
            </p>
          </div>

          {/* Top-Right: Wedding Highlights & Full Specifications */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2em' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65em', textAlign: 'right' }}>
              {car.highlights.map((hl) => (
                <div key={hl.category} style={{ display: 'flex', justifyContent: 'flex-end', flexWrap: 'wrap', gap: '0.6em', alignItems: 'baseline' }}>
                  <span className="paragraph-xxs eyebrow" style={{ color: '#8C6A0A' }}>
                    {hl.items.join(' · ')}
                  </span>
                  <span className="paragraph-s" style={{ fontWeight: 600, textTransform: 'uppercase' }}>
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

          {/* Mobile CTAs relocated to Section 3 matching A24 mobile pattern */}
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
              onClick={() => setLightboxOpen(true)}
              className="hover-text heading-xs"
              style={{ color: 'var(--color-wine)' }}
            >
              <span>VIEW GALLERY REEL</span>
            </button>
          </div>

          {/* Bottom-Left: Bespoke WCRR / Car Crest Logotype */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: '0.35em' }}>
            <span className="eyebrow paragraph-xxs" style={{ color: '#8C6A0A' }}>
              {car.plateCode} · WCRR Sovereign Registry
            </span>
            <div className="heading-m" style={{ color: 'var(--color-wine)' }}>
              <ShinyText text={car.name} speed={5} variant="wine" />
            </div>
          </div>
        </section>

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
              <span className="heading-l scroll-next-word-left">
                {nextTitleParts[0]}
              </span>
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
              <span className="heading-l scroll-next-word-right">
                {nextTitleParts[1]}
              </span>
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

      {/* Modals */}
      <ShowcaseLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        carTitle={car.name}
        images={car.galleryImages}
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
