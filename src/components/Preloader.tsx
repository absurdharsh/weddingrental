import React, { useEffect, useState } from 'react';

export interface PreloaderProps {
  onComplete?: () => void;
}

const LOGO_STACKED = `${import.meta.env.BASE_URL}logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg`;

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'visible' | 'leaving' | 'done'>('visible');

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const t = window.setTimeout(() => {
        setPhase('done');
        onComplete?.();
      }, 150);
      return () => window.clearTimeout(t);
    }

    const leaveTimer = window.setTimeout(() => {
      setPhase('leaving');
    }, 550);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 1200);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  const isLeaving = phase === 'leaving';

  return (
    <div
      role="status"
      aria-label="Loading Wedding Car Rental Ranchi"
      aria-live="polite"
      onClick={() => {
        setPhase('leaving');
        window.setTimeout(() => {
          setPhase('done');
          onComplete?.();
        }, 250);
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: '#152a16',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        userSelect: 'none',
        transform: isLeaving ? 'translateY(-100%)' : 'translateY(0)',
        opacity: isLeaving ? 0.92 : 1,
        transition:
          'transform 0.65s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.55s ease',
        pointerEvents: isLeaving ? 'none' : 'auto',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
          padding: '24px',
          transform: isLeaving ? 'translateY(-24px) scale(0.96)' : 'translateY(0) scale(1)',
          opacity: isLeaving ? 0 : 1,
          transition: 'transform 0.45s ease, opacity 0.35s ease',
        }}
      >
        <img
          src={LOGO_STACKED}
          alt="Wedding Car Rental Ranchi"
          style={{
            width: 'clamp(220px, 34vw, 340px)',
            height: 'auto',
            display: 'block',
          }}
        />
        <span
          style={{
            width: '72px',
            height: '2px',
            backgroundColor: '#c2a05b',
            display: 'block',
            transformOrigin: 'center',
            transform: isLeaving ? 'scaleX(0)' : 'scaleX(1)',
            transition: 'transform 0.45s ease',
          }}
        />
      </div>
    </div>
  );
};

export default Preloader;
