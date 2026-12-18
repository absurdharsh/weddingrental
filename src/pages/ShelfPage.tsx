import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ChevronLeft, ChevronRight, MessageCircle, RotateCw, ShieldCheck } from 'lucide-react';
import type { CarItem } from '../data/fleet';
import { buildWhatsAppUrl } from '../data/policies';
import { CarShelf3D } from '../components/CarShelf3D';
import { SplitText } from '../components/reactbits/SplitText';
import { QuickInquiryPanel } from '../components/QuickInquiryPanel';
import { TrustFaqModal } from '../components/TrustFaqModal';

interface ShelfPageProps {
  items: CarItem[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
}

const StarRating: React.FC<{ rating: 4.5 | 5 }> = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 !== 0;

  return (
    <div
      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2em' }}
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: fullStars }).map((_, idx) => (
        <svg key={`full-${idx}`} width="11" height="11" viewBox="0 0 24 24" fill="#D4AF37" aria-hidden="true">
          <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
        </svg>
      ))}
      {hasHalf && (
        <svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <linearGradient id="wcrr-half-star">
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="50%" stopColor="rgba(212,175,55,0.22)" />
            </linearGradient>
          </defs>
          <path
            fill="url(#wcrr-half-star)"
            d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"
          />
        </svg>
      )}
    </div>
  );
};

export const ShelfPage: React.FC<ShelfPageProps> = ({
  items,
  activeIndex,
  onIndexChange,
}) => {
  const navigate = useNavigate();
  const [isFlipped, setIsFlipped] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [trustOpen, setTrustOpen] = useState(false);

  const safeIndex = Math.max(0, Math.min(activeIndex, items.length - 1));
  const activeCar = items[safeIndex] ?? items[0];

  useEffect(() => {
    setIsFlipped(false);
  }, [safeIndex, items]);

  const handlePrev = () => {
    onIndexChange((safeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    onIndexChange((safeIndex + 1) % items.length);
  };

  if (!activeCar) return null;

  return (
    <>
      <style>{`
        .shelf-page-root {
          position: relative;
          width: 100%;
          height: 100svh;
          overflow: hidden;
          background-color: var(--color-wine);
          color: var(--color-ivory);
        }

        .shelf_info {
          position: absolute;
          top: 1.5em;
          left: var(--gutter);
          z-index: 20;
          max-width: 20.833%;
          min-width: 14.5em;
          width: 100%;
          pointer-events: none;
        }

        .shelf_actions {
          margin-top: 0.9em;
          display: flex;
          flex-wrap: wrap;
          gap: 0.45em;
          pointer-events: auto;
        }

        .shelf_action_wa {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.42em;
          height: 2.35em;
          padding: 0 0.85em;
          background-color: var(--color-gold);
          color: var(--color-wine-deep);
          font-weight: 600;
          border: 0.5px solid var(--color-gold);
          transition: background-color 0.2s ease, opacity 0.2s ease;
        }

        .shelf_action_wa:hover,
        .shelf_action_wa:focus-visible {
          background-color: var(--color-gold-light);
        }

        .shelf_action_ghost {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4em;
          height: 2.35em;
          padding: 0 0.75em;
          border: 0.5px solid var(--color-gold-dim);
          background-color: rgba(34, 4, 11, 0.82);
          color: var(--color-ivory);
          transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
        }

        .shelf_action_ghost:hover,
        .shelf_action_ghost:focus-visible {
          border-color: var(--color-gold);
          color: var(--color-gold-light);
          background-color: rgba(34, 4, 11, 0.94);
        }

        .shelf_trust_inline {
          display: none;
        }

        .shelf_trust_desktop {
          position: absolute;
          bottom: 1.75em;
          left: var(--gutter);
          z-index: 25;
          display: inline-flex;
          align-items: center;
          gap: 0.45em;
          height: 2.35em;
          padding: 0 0.85em;
          border: 0.5px solid var(--color-gold-dim);
          background-color: rgba(34, 4, 11, 0.76);
          color: var(--color-ivory);
          opacity: 0.82;
          transition: opacity 0.25s ease, border-color 0.25s ease, color 0.25s ease;
        }

        .shelf_trust_desktop:hover,
        .shelf_trust_desktop:focus-visible {
          opacity: 1;
          border-color: var(--color-gold);
          color: var(--color-gold-light);
        }

        .shelf_reviews {
          position: absolute;
          bottom: 1.75em;
          left: 50%;
          transform: translateX(-50%);
          z-index: 20;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 3em;
          width: min(56em, calc(100% - 4em));
          pointer-events: none;
        }

        .shelf_controls {
          position: absolute;
          bottom: 1.75em;
          right: var(--gutter);
          z-index: 25;
          display: flex;
          align-items: center;
          gap: 0.45em;
          opacity: 0.68;
          transition: opacity 0.25s ease;
        }

        .shelf_controls:hover,
        .shelf_controls:focus-within {
          opacity: 1;
        }

        @media (max-width: 991px) {
          .shelf_info {
            top: 1.25em;
            left: var(--gutter);
            right: var(--gutter);
            width: calc(100% - (var(--gutter) * 2));
            max-width: none;
            min-width: 0;
          }

          .shelf_trust_desktop {
            display: none;
          }

          .shelf_trust_inline {
            display: inline-flex;
          }

          .shelf_controls {
            bottom: 5.5em;
            right: var(--gutter);
          }
        }

        @media (max-width: 767px) {
          .shelf_reviews {
            display: none;
          }
        }
      `}</style>

      <main className="shelf-page-root">
        {/* Top-Left Metadata Block */}
        <section className="shelf_info" aria-label="Active vehicle specifications">
          <h1
            className="heading-s"
            style={{
              color: 'var(--color-ivory)',
              marginBottom: '0.45em',
              minHeight: '2.1em',
            }}
          >
            <SplitText
              key={activeCar.slug}
              text={activeCar.name}
              splitType="words"
              duration={0.55}
              stagger={0.04}
              fromY={16}
            />
          </h1>

          <div style={{ borderTop: '0.5px solid var(--color-gold-dim)' }}>
            {[
              { label: 'Chauffeur', value: activeCar.chauffeurTier },
              { label: 'Year', value: activeCar.year },
              { label: 'Rate', value: activeCar.rate },
              { label: 'Hub', value: activeCar.locationHub },
            ].map((row) => (
              <div
                key={row.label}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: '1em',
                  padding: '0.42em 0',
                  borderBottom: '0.5px solid var(--color-gold-dim)',
                }}
              >
                <span
                  className="eyebrow paragraph-xxs"
                  style={{ color: 'var(--color-gold)', flexShrink: 0 }}
                >
                  {row.label}
                </span>
                <span
                  className="paragraph-xs"
                  style={{
                    color: 'var(--color-ivory)',
                    textAlign: 'right',
                  }}
                >
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          <div className="shelf_actions" aria-label="Quick booking actions">
            <a
              href={buildWhatsAppUrl(activeCar.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="shelf_action_wa"
              aria-label={`WhatsApp inquiry for ${activeCar.name}`}
            >
              <MessageCircle size={13} aria-hidden="true" />
              <span className="eyebrow paragraph-xxs">WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setInquiryOpen(true)}
              className="shelf_action_ghost"
              aria-label={`Check availability date for ${activeCar.name}`}
            >
              <Calendar size={12} color="#D4AF37" aria-hidden="true" />
              <span className="eyebrow paragraph-xxs">Check Date</span>
            </button>

            <button
              type="button"
              onClick={() => setTrustOpen(true)}
              className="shelf_action_ghost shelf_trust_inline"
              aria-label="Open heritage, guarantee, and FAQ details"
            >
              <ShieldCheck size={12} color="#D4AF37" aria-hidden="true" />
              <span className="eyebrow paragraph-xxs">Est. 2002 · FAQ</span>
            </button>
          </div>
        </section>

        {/* Center 3D Car Shelf */}
        <CarShelf3D
          items={items}
          activeIndex={safeIndex}
          onIndexChange={onIndexChange}
          onSelectCar={(car) => navigate(`/car/${car.slug}`)}
          isFlipped={isFlipped}
          onFlipChange={setIsFlipped}
        />

        {/* Subtle Bottom-Left Trust & FAQ Trigger (desktop, balances shelf_controls) */}
        <button
          type="button"
          onClick={() => setTrustOpen(true)}
          className="shelf_trust_desktop"
          aria-label="Open Ranchi heritage, guarantee, coverage, and FAQ details"
        >
          <ShieldCheck size={13} color="#D4AF37" aria-hidden="true" />
          <span className="eyebrow paragraph-xxs">Est. 2002 · FAQ</span>
        </button>

        {/* Subtle Accessible Prev / Flip / Next Controls */}
        <div className="shelf_controls" role="group" aria-label="Shelf navigation controls">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous wedding car"
            style={{
              width: '2.35em',
              height: '2.35em',
              border: '0.5px solid var(--color-gold-dim)',
              backgroundColor: 'rgba(34, 4, 11, 0.72)',
              color: 'var(--color-ivory)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChevronLeft size={16} />
          </button>

          <button
            type="button"
            onClick={() => setIsFlipped((prev) => !prev)}
            aria-label="Flip vehicle specification plate"
            title="Flip plate (Space)"
            style={{
              height: '2.35em',
              padding: '0 0.75em',
              border: '0.5px solid var(--color-gold-dim)',
              backgroundColor: isFlipped ? 'var(--color-gold)' : 'rgba(34, 4, 11, 0.72)',
              color: isFlipped ? 'var(--color-wine-deep)' : 'var(--color-ivory)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35em',
            }}
          >
            <RotateCw size={13} />
            <span className="eyebrow paragraph-xxs">Specs</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next wedding car"
            style={{
              width: '2.35em',
              height: '2.35em',
              border: '0.5px solid var(--color-gold-dim)',
              backgroundColor: 'rgba(34, 4, 11, 0.72)',
              color: 'var(--color-ivory)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Bottom 2-Column Ranchi Wedding Accolades (hidden <=767px) */}
        <section className="shelf_reviews" aria-label="Ranchi wedding accolades">
          {activeCar.reviews.slice(0, 2).map((review, idx) => (
            <article
              key={`${activeCar.slug}-rev-${idx}`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '0.45em',
              }}
            >
              <StarRating rating={review.rating} />
              <span
                className="eyebrow paragraph-xxs"
                style={{ color: 'var(--color-gold)' }}
              >
                {review.author}
              </span>
              <blockquote
                className="heading-xs"
                style={{
                  color: 'var(--color-ivory)',
                  fontSize: '1.15em',
                  lineHeight: 1.12,
                  letterSpacing: '-0.02em',
                }}
              >
                “{review.quote}”
              </blockquote>
            </article>
          ))}
        </section>
      </main>

      <QuickInquiryPanel
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
        activeCar={activeCar}
        cars={items}
      />

      <TrustFaqModal
        isOpen={trustOpen}
        onClose={() => setTrustOpen(false)}
        activeCarName={activeCar.name}
        onOpenQuickInquiry={() => setInquiryOpen(true)}
      />
    </>
  );
};

export default ShelfPage;
