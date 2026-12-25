import React, { useEffect, useState } from 'react';
import { Pause, Play, SkipBack, SkipForward, X } from 'lucide-react';

export interface ShowcaseLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  carTitle: string;
  images: string[];
  initialIndex?: number;
}

export const ShowcaseLightbox: React.FC<ShowcaseLightboxProps> = ({
  isOpen,
  onClose,
  carTitle,
  images,
  initialIndex = 0,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const safeImages =
    images.length > 0 ? images : [`${import.meta.env.BASE_URL}showcase/vintage-open-tourer-red.webp`];

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex);
      setProgress(0);
      setIsPlaying(true);
    }
  }, [isOpen, initialIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev + 1) % safeImages.length);
        setProgress(0);
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev - 1 + safeImages.length) % safeImages.length);
        setProgress(0);
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, safeImages.length]);

  useEffect(() => {
    if (!isOpen || !isPlaying || safeImages.length <= 1) return;

    const intervalMs = 50;
    const slideDurationMs = 3600;
    const step = (intervalMs / slideDurationMs) * 100;

    const id = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setCurrentIndex((idx) => (idx + 1) % safeImages.length);
          return 0;
        }
        return prev + step;
      });
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [isOpen, isPlaying, safeImages.length]);

  if (!isOpen) return null;

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + safeImages.length) % safeImages.length);
    setProgress(0);
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % safeImages.length);
    setProgress(0);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${carTitle} Gallery Reel`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 5000,
        backgroundColor: 'rgba(34, 4, 11, 0.96)',
        backdropFilter: 'blur(12px)',
        color: 'var(--color-ivory)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '1.75em var(--gutter)',
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '0.5px solid var(--color-gold-dim)',
          paddingBottom: '1em',
        }}
      >
        <div>
          <span className="eyebrow paragraph-xs" style={{ color: 'var(--color-gold)' }}>
            Gallery Reel
          </span>
          <h2 className="heading-xs" style={{ marginTop: '0.2em', color: 'var(--color-ivory)' }}>
            {carTitle}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="hover-text eyebrow paragraph-xs"
          aria-label="Close gallery reel"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5em',
            color: 'var(--color-ivory)',
          }}
        >
          <span>CLOSE</span>
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '1.5em 0',
          overflow: 'hidden',
          border: '0.5px solid var(--color-gold-dim)',
          backgroundColor: 'var(--color-wine-deep)',
        }}
      >
        <img
          src={safeImages[currentIndex]}
          alt={`${carTitle} editorial view ${currentIndex + 1}`}
          style={{
            width: '100%',
            height: '100%',
            maxHeight: '68dvh',
            objectFit: 'cover',
          }}
        />

        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous gallery frame"
              style={{
                position: 'absolute',
                left: '1em',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '2.75em',
                height: '2.75em',
                borderRadius: '999px',
                backgroundColor: 'rgba(34, 4, 11, 0.78)',
                border: '0.5px solid var(--color-gold-dim)',
                color: 'var(--color-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <SkipBack size={16} />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next gallery frame"
              style={{
                position: 'absolute',
                right: '1em',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '2.75em',
                height: '2.75em',
                borderRadius: '999px',
                backgroundColor: 'rgba(34, 4, 11, 0.78)',
                border: '0.5px solid var(--color-gold-dim)',
                color: 'var(--color-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <SkipForward size={16} />
            </button>
          </>
        )}
      </div>

      {/* Bottom Controls & Scrubber */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1.25em',
          borderTop: '0.5px solid var(--color-gold-dim)',
          paddingTop: '1em',
        }}
      >
        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-label={isPlaying ? 'Pause reel' : 'Play reel'}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5em',
            color: 'var(--color-gold)',
            minWidth: '5.5em',
          }}
        >
          {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          <span className="eyebrow paragraph-xs">{isPlaying ? 'PAUSE' : 'PLAY'}</span>
        </button>

        {/* Timeline Scrubber */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            gap: '0.5em',
          }}
        >
          {safeImages.map((imgSrc, idx) => {
            const isActive = idx === currentIndex;
            const fillPct = isActive ? progress : idx < currentIndex ? 100 : 0;
            return (
              <button
                key={`${imgSrc}-${idx}`}
                type="button"
                aria-label={`Jump to frame ${idx + 1}`}
                onClick={() => {
                  setCurrentIndex(idx);
                  setProgress(0);
                }}
                style={{
                  flex: 1,
                  height: '4px',
                  backgroundColor: 'rgba(212, 175, 55, 0.22)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: `${fillPct}%`,
                    backgroundColor: 'var(--color-gold)',
                    transition: isActive ? 'none' : 'width 0.25s ease',
                  }}
                />
              </button>
            );
          })}
        </div>

        <span
          className="paragraph-xs eyebrow"
          style={{
            color: 'var(--color-ivory-muted)',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {String(currentIndex + 1).padStart(2, '0')} / {String(safeImages.length).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
};

export default ShowcaseLightbox;
