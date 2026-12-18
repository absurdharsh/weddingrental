import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

export interface NavCarItem {
  slug: string;
  name: string;
  year: number | string;
  rate: string;
}

interface NavigationProps {
  cars: NavCarItem[];
  activeSlug?: string;
  onSelectCar?: (slug: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  cars,
  activeSlug,
  onSelectCar,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [indexOpen, setIndexOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 991 : false
  );
  const navRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const isDetailPage = location.pathname.startsWith('/car/');
  const isVintage = location.pathname === '/vintage';
  const isLuxury = location.pathname === '/';

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 991px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    setIndexOpen(false);
    setHoveredSlug(null);
  }, [location.pathname]);

  useEffect(() => {
    if (!indexOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIndexOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    const handleClickOutside = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (navRef.current?.contains(target)) return;
      if (scrimRef.current?.contains(target)) return;
      setIndexOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('pointerdown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('pointerdown', handleClickOutside);
    };
  }, [indexOpen]);

  const handleCarClick = (slug: string) => {
    setIndexOpen(false);
    setHoveredSlug(null);
    if (onSelectCar) {
      onSelectCar(slug);
    } else {
      navigate(`/car/${slug}`);
    }
  };

  const handleListKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const buttons = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>('[role="option"]') ?? []
    );
    if (buttons.length === 0) return;
    const currentIdx = buttons.indexOf(document.activeElement as HTMLButtonElement);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      buttons[(currentIdx + 1) % buttons.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      buttons[(currentIdx - 1 + buttons.length) % buttons.length]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      buttons[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      buttons[buttons.length - 1]?.focus();
    }
  };

  const countLabel = String(cars.length).padStart(2, '0');
  const listboxId = 'wcrr-fleet-index-listbox';

  return (
    <>
      {/* Backdrop Scrim when Index Drawer is Open */}
      {indexOpen && !isDetailPage && (
        <div
          ref={scrimRef}
          aria-hidden="true"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setIndexOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 3900,
            backgroundColor: 'rgba(18, 2, 6, 0.58)',
            backdropFilter: 'blur(3px)',
            transition: 'opacity 0.25s ease',
          }}
        />
      )}

      <style>{`
        .wcrr-index-scroll::-webkit-scrollbar {
          width: 4px;
        }
        .wcrr-index-scroll::-webkit-scrollbar-track {
          background: rgba(212, 175, 55, 0.12);
        }
        .wcrr-index-scroll::-webkit-scrollbar-thumb {
          background: #D4AF37;
        }
      `}</style>

      <header
        ref={navRef}
        style={
          isMobile
            ? {
                position: 'fixed',
                bottom: '1.15em',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 4000,
                width: 'calc(100% - 2.5em)',
                maxWidth: '24em',
                pointerEvents: 'auto',
              }
            : {
                position: 'fixed',
                top: '1.25em',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 4000,
                width: 'auto',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                pointerEvents: 'auto',
              }
        }
      >
        {/* Index Dropdown / Upward Drawer */}
        {indexOpen && !isDetailPage && (
          <div
            id={listboxId}
            ref={listRef}
            role="listbox"
            aria-label="Fleet index"
            onKeyDown={handleListKeyDown}
            onPointerDown={(e) => e.stopPropagation()}
            style={{
              position: 'absolute',
              ...(isMobile
                ? {
                    bottom: 'calc(100% + 0.55em)',
                    left: 0,
                    right: 0,
                  }
                : {
                    top: 'calc(100% + 0.5em)',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 'min(27em, calc(100vw - 2em))',
                  }),
              zIndex: 4100,
              backgroundColor: 'rgba(34, 4, 11, 0.96)',
              backdropFilter: 'blur(12px)',
              border: '0.5px solid var(--color-gold-dim)',
              padding: '0.75em',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.55)',
              pointerEvents: 'auto',
            }}
          >
            {/* Subtle Royal Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.15em 0.65em 0.6em',
                marginBottom: '0.4em',
                borderBottom: '0.5px solid var(--color-gold-dim)',
              }}
            >
              <span
                className="eyebrow paragraph-xxs"
                style={{ color: 'var(--color-gold)', letterSpacing: '0.16em' }}
              >
                {isVintage ? 'Vintage Collection' : 'Luxury Fleet'}
              </span>
              <span
                className="paragraph-xxs"
                style={{
                  color: 'var(--color-ivory-muted)',
                  fontVariantNumeric: 'tabular-nums',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                {countLabel} Vehicles
              </span>
            </div>

            <div
              className="wcrr-index-scroll"
              style={{
                maxHeight: isMobile ? '48dvh' : 'min(62dvh, 30em)',
                overflowY: 'auto',
                paddingRight: '0.35em',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.2em',
              }}
            >
              {cars.map((car) => {
                const isActive = car.slug === activeSlug;
                const isHovered = hoveredSlug === car.slug;
                return (
                  <button
                    key={car.slug}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onClick={() => handleCarClick(car.slug)}
                    onMouseEnter={() => setHoveredSlug(car.slug)}
                    onMouseLeave={() => setHoveredSlug(null)}
                    onFocus={() => setHoveredSlug(car.slug)}
                    onBlur={() => setHoveredSlug(null)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.85em',
                      width: '100%',
                      textAlign: 'left',
                      padding: '0.6em 0.7em',
                      borderLeft: isActive
                        ? '2px solid var(--color-ivory)'
                        : isHovered
                        ? '2px solid var(--color-gold)'
                        : '2px solid transparent',
                      backgroundColor: isActive
                        ? 'var(--color-gold)'
                        : isHovered
                        ? 'rgba(212, 175, 55, 0.14)'
                        : 'transparent',
                      color: isActive ? 'var(--color-wine-deep)' : 'var(--color-ivory)',
                      transition:
                        'background-color 0.2s var(--ease-ui), color 0.2s var(--ease-ui), border-color 0.2s var(--ease-ui)',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.08em',
                        lineHeight: 1.15,
                        letterSpacing: '0.01em',
                        fontWeight: isActive ? 600 : 500,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {car.name}
                    </span>
                    <span
                      className="paragraph-xs"
                      style={{
                        fontVariantNumeric: 'tabular-nums',
                        color: isActive
                          ? 'var(--color-wine-deep)'
                          : isHovered
                          ? 'var(--color-gold-light)'
                          : 'var(--color-ivory-muted)',
                        textAlign: 'right',
                        flexShrink: 0,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {car.year} · {car.rate}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Main Nav Bar / Mobile Dock Pill */}
        <nav
          aria-label="Primary navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: isMobile ? 'space-between' : 'center',
            gap: isMobile ? '0.75em' : '1.5em',
            height: isMobile ? '3.5em' : '2.85em',
            padding: isMobile ? '0 1.25em' : '0 1.4em',
            backgroundColor: 'rgba(34, 4, 11, 0.92)',
            backdropFilter: 'blur(10px)',
            border: '0.5px solid var(--color-gold-dim)',
            color: 'var(--color-ivory)',
            borderRadius: isMobile ? '999px' : '2px',
          }}
        >
          {/* WCRR Gold Monogram SVG */}
          <Link
            to="/"
            aria-label="Wedding Car Rental Ranchi Home"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45em',
              flexShrink: 0,
            }}
          >
            <svg width="26" height="16" viewBox="0 0 44 26" fill="none" aria-hidden="true">
              <path
                d="M3 4L10 22L17 8L24 22L31 4"
                stroke="#D4AF37"
                strokeWidth="2.3"
                strokeLinecap="square"
              />
              <circle cx="38" cy="13" r="5" stroke="#D4AF37" strokeWidth="1.7" />
            </svg>
            <span
              className="eyebrow paragraph-xxs"
              style={{ color: 'var(--color-gold)', letterSpacing: '0.14em' }}
            >
              WCRR
            </span>
          </Link>

          {/* Route Links with Sliding Active Dot */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: isMobile ? '1.15em' : '1.35em',
            }}
          >
            <Link
              to="/"
              style={{
                position: 'relative',
                padding: '0.25em 0',
                color: isLuxury ? 'var(--color-ivory)' : 'var(--color-ivory-muted)',
                fontWeight: isLuxury ? 500 : 400,
                transition: 'color 0.25s ease',
              }}
              className="paragraph-s"
            >
              Luxury
              {isLuxury && (
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '50%',
                    bottom: '-0.35em',
                    width: '4px',
                    height: '4px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-gold)',
                    transform: 'translateX(-50%)',
                  }}
                />
              )}
            </Link>

            <Link
              to="/vintage"
              style={{
                position: 'relative',
                padding: '0.25em 0',
                color: isVintage ? 'var(--color-ivory)' : 'var(--color-ivory-muted)',
                fontWeight: isVintage ? 500 : 400,
                transition: 'color 0.25s ease',
              }}
              className="paragraph-s"
            >
              Vintage
              {isVintage && (
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '50%',
                    bottom: '-0.35em',
                    width: '4px',
                    height: '4px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-gold)',
                    transform: 'translateX(-50%)',
                  }}
                />
              )}
            </Link>
          </div>

          {/* Index Toggle (hidden on /car/:slug) */}
          {!isDetailPage && (
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIndexOpen((prev) => !prev);
              }}
              aria-expanded={indexOpen}
              aria-haspopup="listbox"
              aria-controls={indexOpen ? listboxId : undefined}
              aria-label={indexOpen ? 'Close fleet index' : 'Open fleet index'}
              className="paragraph-s"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35em',
                color: indexOpen ? 'var(--color-gold)' : 'var(--color-ivory)',
                fontVariantNumeric: 'tabular-nums',
                flexShrink: 0,
                whiteSpace: 'nowrap',
                pointerEvents: 'auto',
              }}
            >
              <span>Index</span>
              <ChevronDown
                size={14}
                aria-hidden="true"
                style={{
                  transform: indexOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.25s var(--ease-ui)',
                }}
              />
            </button>
          )}
        </nav>
      </header>
    </>
  );
};

export default Navigation;
