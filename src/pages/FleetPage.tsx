import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { ALL_CARS, type CarItem } from '../data/fleet';
import { CarCard } from '../components/CarCard';
import { ContactBand } from '../components/ContactBand';
import { Footer } from '../components/Footer';

export interface FleetPageProps {
  initialCategory?: 'all' | 'luxury' | 'vintage';
}

type CategoryFilter = 'all' | 'luxury' | 'vintage';
type SortOption = 'featured' | 'rate-asc' | 'rate-desc' | 'year-desc';

const KNOWN_BRANDS = [
  'Rolls-Royce',
  'Mercedes-Maybach',
  'Bentley',
  'Range Rover',
  'BMW',
  'Audi',
  'Cadillac',
  'Ford',
  'Chevrolet',
  'Volkswagen',
] as const;

export function getCarBrand(name: string): string {
  const lower = name.toLowerCase();
  const matched = KNOWN_BRANDS.find((brand) => lower.includes(brand.toLowerCase()));
  if (matched) return matched;
  const cleaned = name.replace(/^\d{4}\s+/, '').trim();
  return cleaned.split(' ')[0] || 'Heritage';
}

const normalizeCategory = (raw: string | null, fallback: CategoryFilter): CategoryFilter => {
  if (raw === 'luxury' || raw === 'vintage' || raw === 'all') return raw;
  return fallback;
};

const preventOrphan = (text: string): string =>
  text.trim().replace(/\s+(\S+)$/, '\u00A0$1');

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

export const FleetPage: React.FC<FleetPageProps> = ({ initialCategory = 'all' }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState<string>(() => searchParams.get('q') ?? '');
  const [category, setCategory] = useState<CategoryFilter>(() =>
    normalizeCategory(searchParams.get('collection'), initialCategory)
  );
  const [brand, setBrand] = useState<string>(() => searchParams.get('brand') ?? 'all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  // Sync category when navigating between /fleet and /vintage routes
  useEffect(() => {
    const paramCollection = searchParams.get('collection');
    if (paramCollection === 'luxury' || paramCollection === 'vintage' || paramCollection === 'all') {
      setCategory(paramCollection);
    } else {
      setCategory(initialCategory);
    }
  }, [initialCategory, searchParams]);

  // Sync brand and search query when URL params change (e.g. from marque tiles)
  useEffect(() => {
    const paramBrand = searchParams.get('brand');
    if (paramBrand !== null) {
      const lowerParam = paramBrand.toLowerCase();
      const matched = KNOWN_BRANDS.find(
        (b) => b.toLowerCase() === lowerParam || b.toLowerCase().includes(lowerParam)
      );
      setBrand(matched ?? paramBrand);
    } else {
      setBrand('all');
    }
    const paramQ = searchParams.get('q');
    if (paramQ !== null) {
      setQuery(paramQ);
    }
  }, [searchParams]);

  const brands = useMemo(() => {
    const set = new Set<string>();
    ALL_CARS.forEach((car) => set.add(getCarBrand(car.name)));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, []);

  const updateUrlParams = (next: { q?: string; brand?: string; collection?: CategoryFilter }) => {
    const params = new URLSearchParams(searchParams);
    if (next.q !== undefined) {
      if (next.q.trim()) params.set('q', next.q.trim());
      else params.delete('q');
    }
    if (next.brand !== undefined) {
      if (next.brand && next.brand !== 'all') params.set('brand', next.brand);
      else params.delete('brand');
    }
    if (next.collection !== undefined) {
      if (next.collection !== initialCategory) {
        params.set('collection', next.collection);
      } else {
        params.delete('collection');
      }
    }
    setSearchParams(params, { replace: true });
  };

  const filteredCars = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const matches = ALL_CARS.filter((car) => {
      if (category !== 'all' && car.category !== category) return false;
      if (brand !== 'all') {
        const carBrandLower = getCarBrand(car.name).toLowerCase();
        const filterBrandLower = brand.toLowerCase();
        if (carBrandLower !== filterBrandLower && !carBrandLower.includes(filterBrandLower)) {
          return false;
        }
      }
      if (!normalizedQuery) return true;

      const haystack = [
        car.name,
        car.category,
        car.year,
        car.chauffeurTier,
        car.decorStyle,
        car.locationHub,
        car.coverage,
        car.badgeAccent,
        car.description,
        car.plateCode,
        ...car.specs.map((s) => `${s.label} ${s.value}`),
        ...car.highlights.flatMap((h) => [h.category, ...h.items]),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });

    const sorted = [...matches];
    if (sortBy === 'rate-asc') {
      sorted.sort((a, b) => a.baseRateInr - b.baseRateInr);
    } else if (sortBy === 'rate-desc') {
      sorted.sort((a, b) => b.baseRateInr - a.baseRateInr);
    } else if (sortBy === 'year-desc') {
      sorted.sort((a, b) => Number(b.year) - Number(a.year));
    }
    return sorted;
  }, [brand, category, query, sortBy]);

  const luxuryResults = useMemo(
    () => filteredCars.filter((c) => c.category === 'luxury'),
    [filteredCars]
  );
  const vintageResults = useMemo(
    () => filteredCars.filter((c) => c.category === 'vintage'),
    [filteredCars]
  );

  const hasActiveFilters =
    query.trim().length > 0 || category !== initialCategory || brand !== 'all' || sortBy !== 'featured';

  const shouldGroup = category === 'all' && sortBy === 'featured' && !query.trim() && brand === 'all';

  const handleReset = () => {
    setQuery('');
    setCategory(initialCategory);
    setBrand('all');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const pageTitle =
    initialCategory === 'vintage' || category === 'vintage'
      ? 'HERITAGE VINTAGE FLEET'
      : category === 'luxury'
        ? 'ROYAL LUXURY FLEET'
        : 'OUR WEDDING FLEET';

  const pageEyebrow =
    initialCategory === 'vintage' || category === 'vintage'
      ? 'CENTENARY & CLASSIC COLLECTION · RANCHI'
      : category === 'luxury'
        ? 'MODERN CHAUFFEUR-DRIVEN FLAGSHIPS · RANCHI'
        : '12 CHAUFFEUR-DRIVEN ROYAL & HERITAGE VEHICLES';

  const slideRef = useSlideInRef<HTMLElement>(`${category}-${brand}-${sortBy}-${query}-${filteredCars.length}`);

  const renderGrid = (cars: CarItem[]) => (
    <div className="fleet-cards-grid">
      {cars.map((car) => (
        <CarCard key={car.slug} car={car} />
      ))}
    </div>
  );

  return (
    <main ref={slideRef} className="fleet-page">
      <style>{`
        .fleet-page {
          background-color: #ebe7de;
          color: #133922;
          padding-top: 196px;
          min-height: 100vh;
          overflow-x: clip;
        }

        .fleet-inner {
          width: min(100% - 60px, 1340px);
          margin: 0 auto;
          overflow-x: clip;
        }

        .fleet-header {
          text-align: center;
          padding-bottom: 42px;
        }

        .fleet-eyebrow {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 1rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #7C5F25;
          margin: 0 auto 12px;
          text-align: center;
          text-wrap: balance;
        }

        .fleet-header h1 {
          font-family: DINCondensed, sans-serif;
          font-size: 5.3rem;
          line-height: 0.95em;
          letter-spacing: 0.3rem;
          text-transform: uppercase;
          color: #133922;
          margin: 0 auto;
          text-align: center;
          text-wrap: balance;
        }

        .fleet-lead {
          max-width: 680px;
          margin: 20px auto 0;
          font-family: DINLight, sans-serif;
          font-size: 1rem;
          line-height: 1.65;
          color: #133922;
          opacity: 0.88;
          text-align: center;
          text-wrap: pretty;
        }

        .search-filter-wrapper.fleet-filter-bar {
          border-top: 1px solid #133922;
          border-bottom: 1px solid #133922;
          background-color: transparent;
          display: flex;
          flex-flow: row wrap;
          align-items: stretch;
          margin-bottom: 24px;
        }

        .search-filter-wrapper.fleet-filter-bar .search-wrapper.fleet-search-box {
          display: flex;
          align-items: center;
          width: auto;
          flex: 1 1 320px;
          border-right: 1px solid #133922;
          padding-right: 12px;
        }

        .fleet-search-icon {
          width: 56px;
          height: 100%;
          min-height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #7C5F25;
          flex-shrink: 0;
        }

        .search-filter-wrapper.fleet-filter-bar .search-wrapper.fleet-search-box input.fleet-search-input {
          width: 100%;
          padding: 18px 8px;
          font-family: DINRegular, sans-serif;
          font-size: 1.15rem;
          text-transform: none;
          letter-spacing: 0;
          background: transparent;
          border: none;
          outline: none;
          color: #133922;
        }

        .fleet-search-input::placeholder {
          color: #7C5F25;
          opacity: 1;
          text-transform: none;
          letter-spacing: 0;
        }

        .search-filter-wrapper.fleet-filter-bar .search-wrapper.fleet-search-box button.fleet-clear-query {
          width: auto;
          background: none;
          border: none;
          color: #133922;
          cursor: pointer;
          padding: 6px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .search-filter-wrapper.fleet-filter-bar .filter.fleet-filters-group {
          display: flex;
          flex-flow: row wrap;
          align-items: stretch;
          width: auto;
          padding: 0;
          gap: 0;
          flex: 1 1 460px;
        }

        .fleet-select-cell {
          flex: 1 1 140px;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          border-right: 1px solid #133922;
        }

        .fleet-select-label {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.78rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #7C5F25;
          white-space: nowrap;
        }

        .fleet-select {
          width: 100%;
          background: transparent;
          border: none;
          outline: none;
          color: #133922;
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.05rem;
          letter-spacing: 0.04em;
          text-transform: none;
          cursor: pointer;
          padding: 4px 0;
        }

        .fleet-reset-btn {
          border: none;
          background: transparent;
          color: #133922;
          padding: 0 20px;
          min-height: 60px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: DINBoldCondensed, sans-serif;
          font-size: 0.9rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          transition: color 0.25s ease, background-color 0.25s ease;
        }

        .fleet-reset-btn:hover {
          color: #ffffff;
          background-color: #133922;
        }

        .fleet-status-row {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 14px;
          margin-bottom: 42px;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.95rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #133922;
        }

        .fleet-category-pills {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
        }

        .fleet-pill {
          background: transparent;
          border: 1.5px solid rgba(19, 57, 34, 0.3);
          color: #133922;
          padding: 8px 16px;
          font-family: DINBoldCondensed, sans-serif;
          font-size: 0.9rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .fleet-pill.active,
        .fleet-pill:hover {
          background: #133922;
          border-color: #133922;
          color: #c2a05b;
        }

        .fleet-group-section {
          margin-bottom: 64px;
        }

        .fleet-group-head {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 6px;
          border-bottom: 2px solid #c2a05b;
          padding-bottom: 14px;
          margin-bottom: 26px;
        }

        .fleet-group-head h2 {
          font-family: DINCondensed, sans-serif;
          font-size: 2.5rem;
          letter-spacing: 0.18rem;
          text-transform: uppercase;
          color: #133922;
          margin: 0 auto;
          text-wrap: balance;
        }

        .fleet-group-count {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.95rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #7C5F25;
          white-space: nowrap;
        }

        .fleet-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }

        .fleet-empty {
          text-align: center;
          padding: 80px 24px;
          background: #f2eee7;
          border: 1px solid rgba(194, 160, 91, 0.55);
          margin-bottom: 80px;
        }

        .fleet-empty h2 {
          font-family: DINCondensed, sans-serif;
          font-size: 2.5rem;
          letter-spacing: 0.15rem;
          margin: 0 auto 12px;
          color: #133922;
          text-wrap: balance;
        }

        .fleet-empty p {
          margin: 0 auto 28px;
          max-width: 600px;
          font-family: DINLight, sans-serif;
          color: #133922;
          text-wrap: pretty;
        }

        .fleet-note-strip {
          margin: 20px 0 88px;
          padding: 36px 32px;
          background: #dad6cc;
          border-top: 4px solid #c2a05b;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 18px;
        }

        .fleet-note-strip h3 {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.55rem;
          margin: 0 auto 8px;
          color: #133922;
          text-transform: uppercase;
          text-wrap: balance;
        }

        .fleet-note-strip p {
          margin: 0 auto;
          font-family: DINLight, sans-serif;
          font-size: 0.96rem;
          line-height: 1.6;
          color: #133922;
          max-width: 720px;
          text-wrap: pretty;
        }

        @media (max-width: 1100px) {
          .fleet-cards-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 900px) {
          .search-filter-wrapper.fleet-filter-bar .search-wrapper.fleet-search-box {
            border-right: none;
            border-bottom: 1px solid #133922;
            flex: 1 1 100%;
          }

          .fleet-select-cell {
            flex: 1 1 45%;
            border-bottom: 1px solid rgba(19, 57, 34, 0.25);
          }

          .fleet-reset-btn {
            flex: 1 1 100%;
            justify-content: center;
            min-height: 48px;
          }
        }

        @media (max-width: 1024px) {
          .fleet-page {
            padding-top: 144px;
          }
        }

        @media (max-width: 767px) {
          .fleet-page {
            padding-top: 144px;
          }

          .fleet-inner {
            width: min(100% - 30px, 1340px);
          }

          .fleet-header h1 {
            font-size: 3rem;
            letter-spacing: 0.18rem;
          }

          .fleet-cards-grid {
            grid-template-columns: 1fr;
          }

          .fleet-select-cell {
            flex: 1 1 100%;
            border-right: none;
          }

          .fleet-group-head {
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 4px;
          }

          .fleet-group-head h2 {
            font-size: 2rem;
          }
        }
      `}</style>

      <section className="fleet-inner">
        <header className="fleet-header">
          <p className="fleet-eyebrow">{pageEyebrow}</p>
          <h1>{pageTitle}</h1>
          <p className="fleet-lead">
            {preventOrphan(
              'Every vehicle arrives 30–45 minutes early in Ranchi with a uniformed chauffeur, fuel within city limits, and paint-safe fresh floral styling. Select any marque to view full package breakdown, convoy pairings, and real event gallery.'
            )}
          </p>
        </header>

        {/* Search & Filter Bar matching mygarage.dk .search-filter-wrapper */}
        <div
          className="search-filter-wrapper fleet-filter-bar"
          role="search"
          aria-label="Filter wedding fleet"
        >
          <div className="search-wrapper fleet-search-box">
            <span className="fleet-search-icon" aria-hidden="true">
              <Search size={20} strokeWidth={2.2} />
            </span>
            <input
              type="text"
              className="fleet-search-input"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                updateUrlParams({ q: e.target.value });
              }}
              placeholder="Search model, marque, or feature..."
              aria-label="Search model, marque, or feature"
            />
            {query && (
              <button
                type="button"
                className="fleet-clear-query"
                onClick={() => {
                  setQuery('');
                  updateUrlParams({ q: '' });
                }}
                aria-label="Clear search query"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <div className="filter fleet-filters-group">
            <label className="fleet-select-cell">
              <span className="fleet-select-label">Collection</span>
              <select
                className="fleet-select"
                value={category}
                onChange={(e) => {
                  const val = e.target.value as CategoryFilter;
                  setCategory(val);
                  updateUrlParams({ collection: val });
                }}
              >
                <option value="all">All</option>
                <option value="luxury">Royal Luxury</option>
                <option value="vintage">Heritage Vintage</option>
              </select>
            </label>

            <label className="fleet-select-cell">
              <span className="fleet-select-label">Brand</span>
              <select
                className="fleet-select"
                value={brand}
                onChange={(e) => {
                  setBrand(e.target.value);
                  updateUrlParams({ brand: e.target.value });
                }}
              >
                <option value="all">All Marques</option>
                {brands.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="fleet-select-cell">
              <span className="fleet-select-label">Sort</span>
              <select
                className="fleet-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
              >
                <option value="featured">Featured</option>
                <option value="rate-asc">Rate: Low to High</option>
                <option value="rate-desc">Rate: High to Low</option>
                <option value="year-desc">Year</option>
              </select>
            </label>

            <button
              type="button"
              className="filter-reset fleet-reset-btn"
              onClick={handleReset}
              aria-label="Reset all filters"
              title="Reset filters"
            >
              <RotateCcw size={16} aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Status Row & Quick Collection Pills */}
        <div className="fleet-status-row">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <SlidersHorizontal size={16} color="#7C5F25" aria-hidden="true" />
            <span>
              Showing {filteredCars.length} of {ALL_CARS.length} vehicles
              {brand !== 'all' ? ` · ${brand}` : ''}
            </span>
          </div>

          <div className="fleet-category-pills" role="group" aria-label="Quick collection switcher">
            {(
              [
                { id: 'all', label: 'All (12)' },
                { id: 'luxury', label: 'Royal Luxury (6)' },
                { id: 'vintage', label: 'Heritage Vintage (6)' },
              ] as const
            ).map((pill) => (
              <button
                key={pill.id}
                type="button"
                className={`fleet-pill ${category === pill.id ? 'active' : ''}`}
                onClick={() => {
                  setCategory(pill.id);
                  updateUrlParams({ collection: pill.id });
                }}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {filteredCars.length === 0 ? (
          <div className="fleet-empty">
            <h2>NO MATCHING VEHICLES</h2>
            <p>
              {preventOrphan(
                'Try clearing your marque filter or searching for a broader feature like \u201CV12\u201D, \u201CPatratu\u201D, or \u201COpen-top\u201D.'
              )}
            </p>
            <button type="button" className="button stroke gold w250" onClick={handleReset}>
              RESET ALL FILTERS
              <span className="mg-link-arrow" aria-hidden="true">→</span>
            </button>
          </div>
        ) : shouldGroup ? (
          <>
            {luxuryResults.length > 0 && (
              <section className="fleet-group-section" aria-label="Royal Luxury Collection">
                <div className="fleet-group-head mg-slide-left">
                  <h2>ROYAL LUXURY COLLECTION</h2>
                  <span className="fleet-group-count">
                    {luxuryResults.length} Flagships · 8 hrs / 80 km base
                  </span>
                </div>
                {renderGrid(luxuryResults)}
              </section>
            )}

            {vintageResults.length > 0 && (
              <section className="fleet-group-section" aria-label="Heritage Vintage Collection">
                <div className="fleet-group-head mg-slide-right">
                  <h2>HERITAGE VINTAGE COLLECTION</h2>
                  <span className="fleet-group-count">
                    {vintageResults.length} Classics · 6 hrs local base
                  </span>
                </div>
                {renderGrid(vintageResults)}
              </section>
            )}
          </>
        ) : (
          <section className="fleet-group-section" aria-label="Filtered Fleet Results">
            {hasActiveFilters && (
              <div className="fleet-group-head mg-slide-left">
                <h2>
                  {brand !== 'all'
                    ? `${brand.toUpperCase()} SELECTION`
                    : category === 'vintage'
                      ? 'HERITAGE VINTAGE RESULTS'
                      : category === 'luxury'
                        ? 'ROYAL LUXURY RESULTS'
                        : 'FILTERED RESULTS'}
                </h2>
                <span className="fleet-group-count">{filteredCars.length} Matched</span>
              </div>
            )}
            {renderGrid(filteredCars)}
          </section>
        )}

        {/* Convoy Pairing Note */}
        <div className="fleet-note-strip mg-slide-right">
          <div>
            <h3>Planning a Multi-Car Baraat Convoy?</h3>
            <p>
              {preventOrphan(
                'Pair any flagship Rolls-Royce, Maybach, or Heritage Vintage car with coordinated Mercedes, BMW, Audi, or SUV family escort vehicles dressed in matching paint-safe florals.'
              )}
            </p>
          </div>
          <Link to="/convoy" className="button stroke gold w250">
            VIEW CONVOY PACKAGES
            <span className="mg-link-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <ContactBand id="fleet-inquiry" />
      <Footer />
    </main>
  );
};

export default FleetPage;
