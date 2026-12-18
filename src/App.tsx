import React, { useMemo, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { LUXURY_CARS, VINTAGE_CARS } from './data/fleet';
import { GrainOverlay } from './components/GrainOverlay';
import { Preloader } from './components/Preloader';
import { Navigation } from './components/Navigation';
import { ShelfPage } from './pages/ShelfPage';
import { CarDetailPage } from './pages/CarDetailPage';

const AppShell: React.FC = () => {
  const location = useLocation();
  const [luxuryIndex, setLuxuryIndex] = useState(0);
  const [vintageIndex, setVintageIndex] = useState(0);

  const isVintage = location.pathname === '/vintage';
  const shelfCars = isVintage ? VINTAGE_CARS : LUXURY_CARS;
  const activeIndex = isVintage ? vintageIndex : luxuryIndex;
  const activeSlug = shelfCars[activeIndex]?.slug;

  const navCars = useMemo(
    () =>
      shelfCars.map((c) => ({
        slug: c.slug,
        name: c.name,
        year: c.year,
        rate: c.rate,
      })),
    [shelfCars]
  );

  const handleSelectCarFromIndex = (slug: string) => {
    const idx = shelfCars.findIndex((c) => c.slug === slug);
    if (idx === -1) return;
    if (isVintage) {
      setVintageIndex(idx);
    } else {
      setLuxuryIndex(idx);
    }
  };

  return (
    <>
      <Preloader />
      <GrainOverlay />
      <Navigation
        cars={navCars}
        activeSlug={activeSlug}
        onSelectCar={handleSelectCarFromIndex}
      />

      <Routes>
        <Route
          path="/"
          element={
            <ShelfPage
              items={LUXURY_CARS}
              activeIndex={luxuryIndex}
              onIndexChange={setLuxuryIndex}
            />
          }
        />
        <Route
          path="/vintage"
          element={
            <ShelfPage
              items={VINTAGE_CARS}
              activeIndex={vintageIndex}
              onIndexChange={setVintageIndex}
            />
          }
        />
        <Route path="/car/:slug" element={<CarDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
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
