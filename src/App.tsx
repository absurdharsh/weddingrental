import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Preloader } from './components/Preloader';
import { Navigation } from './components/Navigation';
import { SearchOverlay } from './components/SearchOverlay';
import { SeoHead } from './components/SeoHead';
import { HomePage } from './pages/HomePage';

const FleetPage = lazy(() =>
  import('./pages/FleetPage').then((m) => ({ default: m.FleetPage })),
);
const CarDetailPage = lazy(() =>
  import('./pages/CarDetailPage').then((m) => ({ default: m.CarDetailPage })),
);
const CityLandingPage = lazy(() =>
  import('./pages/CityLandingPage').then((m) => ({ default: m.CityLandingPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);
const AboutPage = lazy(() =>
  import('./pages/InfoPages').then((m) => ({ default: m.AboutPage })),
);
const ContactPage = lazy(() =>
  import('./pages/InfoPages').then((m) => ({ default: m.ContactPage })),
);
const ConvoyPage = lazy(() =>
  import('./pages/InfoPages').then((m) => ({ default: m.ConvoyPage })),
);
const EventsPage = lazy(() =>
  import('./pages/InfoPages').then((m) => ({ default: m.EventsPage })),
);
const FaqPage = lazy(() =>
  import('./pages/InfoPages').then((m) => ({ default: m.FaqPage })),
);
const LegalPage = lazy(() =>
  import('./pages/InfoPages').then((m) => ({ default: m.LegalPage })),
);
const StoriesPage = lazy(() =>
  import('./pages/InfoPages').then((m) => ({ default: m.StoriesPage })),
);
const VenuesPage = lazy(() =>
  import('./pages/InfoPages').then((m) => ({ default: m.VenuesPage })),
);

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

const AppShell: React.FC = () => {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);

  const isSandHeaderRoute =
    location.pathname === '/fleet' ||
    location.pathname === '/vintage' ||
    location.pathname.startsWith('/car/');

  return (
    <>
      <SeoHead />
      <Preloader />
      <ScrollToTop />
      <Navigation
        invert={isSandHeaderRoute}
        searchOpen={searchOpen}
        onOpenSearch={() => setSearchOpen(true)}
      />
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/fleet" element={<FleetPage initialCategory="all" />} />
          <Route path="/vintage" element={<FleetPage initialCategory="vintage" />} />
          <Route path="/car/:slug" element={<CarDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/convoy" element={<ConvoyPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/venues" element={<VenuesPage />} />
          <Route path="/stories" element={<StoriesPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/wedding-car-rental-jamshedpur"
            element={<CityLandingPage city="jamshedpur" />}
          />
          <Route
            path="/wedding-car-rental-dhanbad"
            element={<CityLandingPage city="dhanbad" />}
          />
          <Route
            path="/wedding-car-rental-bokaro"
            element={<CityLandingPage city="bokaro" />}
          />
          <Route
            path="/wedding-car-rental-deoghar"
            element={<CityLandingPage city="deoghar" />}
          />
          <Route path="/legal/:slug" element={<LegalPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  );
};

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
