import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('wcrr_preloaded') === '1';
    }
    return false;
  });

  const finishPreloader = useRef(() => {});

  finishPreloader.current = () => {
    const el = containerRef.current;
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('wcrr_preloaded', '1');
    }
    if (!el) {
      setDone(true);
      onComplete?.();
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDone(true);
      onComplete?.();
      return;
    }

    gsap.to(el, {
      yPercent: -100,
      duration: 0.65,
      ease: 'power3.inOut',
      onComplete: () => {
        setDone(true);
        onComplete?.();
      },
    });
  };

  useEffect(() => {
    if (done) {
      onComplete?.();
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setProgress(100);
      const t = window.setTimeout(() => finishPreloader.current(), 120);
      return () => window.clearTimeout(t);
    }

    const counter = { val: 0 };
    const tween = gsap.to(counter, {
      val: 100,
      duration: 0.72,
      ease: 'power2.out',
      onUpdate: () => {
        setProgress(Math.round(counter.val));
      },
      onComplete: () => {
        window.setTimeout(() => finishPreloader.current(), 120);
      },
    });

    return () => {
      tween.kill();
    };
  }, [done, onComplete]);

  if (done) return null;

  const formattedProgress = String(progress).padStart(2, '0');

  return (
    <div
      ref={containerRef}
      role="status"
      aria-label="Loading Wedding Car Rental Ranchi"
      onClick={() => finishPreloader.current()}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9000,
        backgroundColor: 'var(--color-wine-deep)',
        color: 'var(--color-ivory)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '2em var(--gutter)',
        cursor: 'pointer',
        userSelect: 'none',
      }}
    >
      {/* Top centered brand + projecting counter matching reference step_2.png */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1em',
          width: '100%',
        }}
      >
        <svg
          width="28"
          height="18"
          viewBox="0 0 44 26"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 4L10 22L17 8L24 22L31 4"
            stroke="#D4AF37"
            strokeWidth="2.2"
            strokeLinecap="square"
          />
          <circle cx="38" cy="13" r="5" stroke="#D4AF37" strokeWidth="1.6" />
        </svg>
        <span
          className="paragraph-s"
          style={{
            color: 'var(--color-ivory-muted)',
            letterSpacing: '0.02em',
          }}
        >
          WCRR Projecting
        </span>
        <span
          className="paragraph-s"
          style={{
            color: 'var(--color-gold)',
            fontVariantNumeric: 'tabular-nums',
            minWidth: '3.2ch',
          }}
        >
          {formattedProgress}%
        </span>
      </div>

      {/* Middle subtle side labels */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          borderTop: '0.5px solid var(--color-gold-dim)',
          borderBottom: '0.5px solid var(--color-gold-dim)',
          padding: '1em 0',
        }}
      >
        <span className="eyebrow paragraph-xs" style={{ color: 'var(--color-ivory-muted)' }}>
          Luxury &amp; Vintage Fleet
        </span>
        <span className="eyebrow paragraph-xs" style={{ color: 'var(--color-gold)' }}>
          Ranchi · 2026
        </span>
      </div>

      {/* Bottom giant serif emblem */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5em',
          paddingBottom: '1em',
        }}
      >
        <div
          className="heading-l"
          style={{
            color: 'var(--color-gold)',
            textAlign: 'center',
            letterSpacing: '-0.03em',
          }}
        >
          Wedding Car Rental Ranchi
        </div>
        <span
          className="paragraph-xxs eyebrow"
          style={{ color: 'var(--color-ivory-muted)', opacity: 0.7 }}
        >
          Click anywhere to enter
        </span>
      </div>
    </div>
  );
};

export default Preloader;
