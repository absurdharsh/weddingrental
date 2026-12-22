import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { ALL_CARS } from '../data/fleet';
import { FAQ_ITEMS, RANCHI_HERITAGE, SERVICE_COVERAGE } from '../data/policies';

export interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const COLLECTION_LINKS = [
  { label: 'All Wedding Cars (5)', to: '/fleet', keywords: 'fleet all cars luxury vintage collection' },
  { label: 'Royal Luxury Fleet', to: '/fleet', keywords: 'luxury modern chauffeur sedan mpv convertible' },
  { label: 'Heritage Vintage Fleet', to: '/vintage', keywords: 'vintage classic heritage retro baraat' },
  { label: 'Vintage Tourer', to: '/fleet?brand=Open-Top%20Tourer', keywords: 'vintage open top tourer crimson red roadster' },
  { label: 'Mercedes-Benz', to: '/fleet?brand=Mercedes-Benz', keywords: 'mercedes benz e-class white sedan' },
  { label: 'Audi Cabriolet', to: '/fleet?brand=Audi', keywords: 'audi a3 cabriolet red convertible' },
  { label: 'Honda Civic', to: '/fleet?brand=Honda', keywords: 'honda civic white sedan' },
  { label: 'Toyota Innova Crysta', to: '/fleet?brand=Toyota', keywords: 'toyota innova crysta white mpv' },
  { label: 'Convoy & Decor', to: '/convoy', keywords: 'convoy decor flowers ribbon baraat escort' },
];

const QUICK_SUGGESTIONS = [
  'Vintage Tourer',
  'Mercedes-Benz',
  'Audi A3',
  'Innova Crysta',
  'Radisson Blu',
  'Chanakya BNR',
];

export const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 180);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const trimmed = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!trimmed) {
      return {
        cars: [],
        collections: [],
        venues: [],
        faqs: [],
        total: 0,
      };
    }

    const cars = ALL_CARS.filter((car) =>
      [
        car.name,
        car.slug,
        car.category,
        car.year,
        car.locationHub,
        car.decorStyle,
        car.badgeAccent,
        car.description,
        car.rate,
        car.coverage,
      ]
        .join(' ')
        .toLowerCase()
        .includes(trimmed)
    );

    const collections = COLLECTION_LINKS.filter(
      (item) =>
        item.label.toLowerCase().includes(trimmed) ||
        item.keywords.toLowerCase().includes(trimmed)
    );

    const allVenues = [
      ...RANCHI_HERITAGE.venues.map((v) => ({
        label: v,
        meta: 'Ranchi Flagship Venue',
        to: '/venues',
      })),
      { label: 'Hotel Capitol Hill', meta: 'Ranchi Venue', to: '/venues' },
      { label: 'Gymkhana Club Ranchi', meta: 'Ranchi Venue', to: '/venues' },
      { label: 'Patratu Lake Resort', meta: 'Destination Venue', to: '/venues' },
      ...SERVICE_COVERAGE.outstation.map((city) => ({
        label: city,
        meta: 'Outstation Coverage',
        to: '/events',
      })),
    ];

    const venues = allVenues.filter(
      (v) =>
        v.label.toLowerCase().includes(trimmed) ||
        v.meta.toLowerCase().includes(trimmed)
    );

    const faqs = FAQ_ITEMS.filter(
      (faq) =>
        faq.question.toLowerCase().includes(trimmed) ||
        faq.answer.toLowerCase().includes(trimmed)
    );

    return {
      cars,
      collections,
      venues,
      faqs,
      total: cars.length + collections.length + venues.length + faqs.length,
    };
  }, [trimmed]);

  return (
    <>
      <style>{`
        .wcr-global-search {
          position: fixed;
          inset: 0;
          min-height: 100vh;
          width: 100%;
          display: flex;
          flex-flow: column;
          align-items: center;
          background-color: #c2a05b;
          color: #ffffff;
          z-index: 9990;
          transform: translateY(-110vh);
          transition: transform 0.45s cubic-bezier(0.77, 0, 0.175, 1);
          overflow-y: auto;
          padding: 120px 24px 72px;
        }
        .wcr-global-search.active {
          transform: translateY(0);
        }
        .wcr-global-search .wcr-gs-close {
          position: fixed;
          top: 38px;
          left: 50%;
          transform: translateX(-50%);
          width: 48px;
          height: 48px;
          border: none;
          background: none;
          color: #ffffff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.25s ease, transform 0.25s ease;
          z-index: 2;
        }
        .wcr-global-search .wcr-gs-close:hover {
          color: #133922;
          transform: translateX(-50%) scale(1.08);
        }
        .wcr-global-search .wcr-gs-inner {
          width: 100%;
          max-width: 960px;
          margin-top: 14vh;
          transform: none !important;
          transition: margin-top 0.35s ease;
        }
        .wcr-global-search .wcr-gs-inner.has-query {
          margin-top: 16px;
          transform: none !important;
        }
        .wcr-global-search .wcr-gs-input-row {
          width: 100%;
          max-width: 680px;
          margin: 0 auto;
          border-bottom: 2px solid #ffffff;
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 8px 4px 12px;
        }
        .wcr-global-search .wcr-gs-input {
          width: 100%;
          background: none;
          border: none;
          outline: none;
          color: #ffffff;
          font-family: 'DINCondensed', 'DINMediumCondensed', sans-serif;
          font-size: clamp(1.4rem, 3vw, 2.2rem);
          letter-spacing: 1px;
          padding: 8px 0;
        }
        .wcr-global-search .wcr-gs-input::placeholder {
          color: rgba(255, 255, 255, 0.88);
        }
        .wcr-global-search .wcr-gs-clear {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 2px solid #ffffff;
          background: none;
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          cursor: pointer;
          transition: border-color 0.25s ease, color 0.25s ease;
        }
        .wcr-global-search .wcr-gs-clear:hover {
          border-color: #133922;
          color: #133922;
        }
        .wcr-global-search .wcr-gs-chips {
          margin: 30px auto 0;
          max-width: 680px;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
        }
        .wcr-global-search .wcr-gs-chip {
          background-color: #152a16;
          border: 1px solid #152a16;
          color: #ffffff;
          font-family: 'DINMediumCondensed', sans-serif;
          font-size: 0.95rem;
          letter-spacing: 1px;
          text-transform: uppercase;
          padding: 8px 16px;
          cursor: pointer;
          transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
        }
        .wcr-global-search .wcr-gs-chip:hover {
          background-color: #133922;
          border-color: #c2a05b;
          color: #ffffff;
        }
        .wcr-global-search .wcr-gs-results {
          margin-top: 48px;
          display: flex;
          flex-direction: column;
          gap: 36px;
        }
        .wcr-global-search .wcr-gs-group h4 {
          color: #133922;
          font-family: 'DINBoldCondensed', sans-serif;
          font-size: 1.4rem;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          text-align: center;
          margin: 0 0 18px;
        }
        .wcr-global-search .wcr-gs-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px;
        }
        .wcr-global-search .wcr-gs-link {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 14px 24px;
          border: 1px solid #ffffff;
          color: #ffffff;
          text-decoration: none;
          min-width: 190px;
          transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
        }
        .wcr-global-search .wcr-gs-link:hover {
          background-color: #152a16;
          border-color: #152a16;
          color: #ffffff;
          text-decoration: none;
        }
        .wcr-global-search .wcr-gs-link strong {
          font-family: 'DINBoldCondensed', sans-serif;
          font-size: 1.15rem;
          letter-spacing: 0.9px;
          text-transform: uppercase;
          font-weight: 600;
        }
        .wcr-global-search .wcr-gs-link span {
          font-family: 'DINLight', sans-serif;
          font-size: 0.85rem;
          opacity: 0.9;
          margin-top: 4px;
        }
        @media only screen and (max-width: 767px) {
          .wcr-global-search {
            padding: 96px 18px 56px;
          }
          .wcr-global-search .wcr-gs-close {
            top: 22px;
          }
          .wcr-global-search .wcr-gs-inner {
            margin-top: 10vh;
          }
          .wcr-global-search .wcr-gs-link {
            width: 100%;
          }
        }
      `}</style>

      <div
        className={`global-search wcr-global-search${isOpen ? ' active' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Global Fleet and Venue Search"
        aria-hidden={!isOpen}
      >
        <button
          type="button"
          className="close wcr-gs-close"
          aria-label="Close search overlay"
          onClick={onClose}
        >
          <X size={36} strokeWidth={1.6} />
        </button>

        <div className={`wrapper wcr-gs-inner${trimmed ? ' match has-query' : ''}`}>
          <div className="input-wrapper wcr-gs-input-row">
            <Search size={26} strokeWidth={2} color="#ffffff" aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              className="wcr-gs-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search fleet, marques, Ranchi venues, FAQ..."
              aria-label="Search fleet, marques, Ranchi venues, and FAQ"
            />
            {query && (
              <button
                type="button"
                className="clear wcr-gs-clear"
                aria-label="Clear search query"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
              >
                <X size={14} strokeWidth={2.4} />
              </button>
            )}
          </div>

          {!trimmed && (
            <div className="wcr-gs-chips" aria-label="Popular searches">
              {QUICK_SUGGESTIONS.map((term) => (
                <button
                  key={term}
                  type="button"
                  className="wcr-gs-chip"
                  onClick={() => {
                    setQuery(term);
                    inputRef.current?.focus();
                  }}
                >
                  {term}
                </button>
              ))}
            </div>
          )}

          {trimmed && (
            <div className="results wcr-gs-results">
              {results.total === 0 ? (
                <div style={{ textAlign: 'center', padding: '24px 0' }}>
                  <h4
                    style={{
                      color: '#133922',
                      fontFamily: "'DINBoldCondensed', sans-serif",
                      fontSize: '1.6rem',
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      marginBottom: '12px',
                    }}
                  >
                    No direct matches for &ldquo;{query.trim()}&rdquo;
                  </h4>
                  <p style={{ color: '#ffffff', marginBottom: '24px' }}>
                    Explore our complete chauffeur-driven fleet or contact our Ranchi concierge directly.
                  </p>
                  <Link to="/fleet" className="wcr-gs-link" onClick={onClose} style={{ display: 'inline-flex' }}>
                    <strong>Browse Full Wedding Fleet</strong>
                    <span>12 Luxury &amp; Vintage Cars</span>
                  </Link>
                </div>
              ) : (
                <>
                  {results.cars.length > 0 && (
                    <div className="wcr-gs-group">
                      <h4>Wedding Fleet ({results.cars.length})</h4>
                      <ul className="wcr-gs-list">
                        {results.cars.map((car) => (
                          <li key={car.slug}>
                            <Link
                              to={`/car/${car.slug}`}
                              className="wcr-gs-link"
                              onClick={onClose}
                            >
                              <strong>{car.name}</strong>
                              <span>
                                {car.year} · {car.rate}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {results.collections.length > 0 && (
                    <div className="wcr-gs-group">
                      <h4>Collections &amp; Marques</h4>
                      <ul className="wcr-gs-list">
                        {results.collections.map((item) => (
                          <li key={item.label}>
                            <Link
                              to={item.to}
                              className="wcr-gs-link"
                              onClick={onClose}
                            >
                              <strong>{item.label}</strong>
                              <span>Explore Collection</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {results.venues.length > 0 && (
                    <div className="wcr-gs-group">
                      <h4>Ranchi Venues &amp; Coverage</h4>
                      <ul className="wcr-gs-list">
                        {results.venues.map((venue) => (
                          <li key={`${venue.label}-${venue.meta}`}>
                            <Link
                              to={venue.to}
                              className="wcr-gs-link"
                              onClick={onClose}
                            >
                              <strong>{venue.label}</strong>
                              <span>{venue.meta}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {results.faqs.length > 0 && (
                    <div className="wcr-gs-group">
                      <h4>FAQ &amp; Policies</h4>
                      <ul className="wcr-gs-list">
                        {results.faqs.map((faq) => (
                          <li key={faq.id}>
                            <Link
                              to="/faq"
                              className="wcr-gs-link"
                              onClick={onClose}
                              style={{ maxWidth: '340px' }}
                            >
                              <strong>{faq.question}</strong>
                              <span>Read full policy answer</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default SearchOverlay;
