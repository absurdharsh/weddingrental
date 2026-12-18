import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, MapPin, MessageCircle, Phone, Send, X } from 'lucide-react';
import type { CarItem } from '../data/fleet';
import { RANCHI_HERITAGE, buildWhatsAppUrl } from '../data/policies';

interface QuickInquiryPanelProps {
  isOpen: boolean;
  onClose: () => void;
  activeCar: CarItem;
  cars: CarItem[];
}

interface FieldErrors {
  weddingDate?: string;
  venue?: string;
  selectedCar?: string;
  phone?: string;
}

const VENUE_SUGGESTIONS = Array.from(
  new Set([
    ...RANCHI_HERITAGE.venues,
    'Bariatu, Ranchi',
    'Ormanjhi, Ranchi',
    'Patratu Valley',
    'Doranda, Ranchi',
    'Lalpur, Ranchi',
    'Hinoo, Ranchi',
  ])
);

const getTodayIso = (): string => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export const QuickInquiryPanel: React.FC<QuickInquiryPanelProps> = ({
  isOpen,
  onClose,
  activeCar,
  cars,
}) => {
  const [weddingDate, setWeddingDate] = useState('');
  const [venue, setVenue] = useState('');
  const [selectedCarName, setSelectedCarName] = useState(activeCar.name);
  const [phone, setPhone] = useState('');
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);

  useEffect(() => {
    setSelectedCarName(activeCar.name);
  }, [activeCar.name, activeCar.slug]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const todayIso = useMemo(() => getTodayIso(), []);

  const errors = useMemo<FieldErrors>(() => {
    const next: FieldErrors = {};

    if (!weddingDate.trim()) {
      next.weddingDate = 'Please select your wedding or muhurat date.';
    } else if (weddingDate < todayIso) {
      next.weddingDate = 'Please choose today or a future wedding date.';
    }

    if (!venue.trim() || venue.trim().length < 2) {
      next.venue = 'Enter your pickup area, hotel, or venue in Ranchi.';
    }

    if (!selectedCarName.trim()) {
      next.selectedCar = 'Select a wedding vehicle from the fleet.';
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (!digitsOnly) {
      next.phone = 'Enter a WhatsApp or mobile number for confirmation.';
    } else if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      next.phone = 'Enter a valid 10-digit mobile / WhatsApp number.';
    }

    return next;
  }, [weddingDate, venue, selectedCarName, phone, todayIso]);

  const isValid = Object.keys(errors).length === 0;

  if (!isOpen) return null;

  const shouldShowError = (field: keyof FieldErrors) =>
    Boolean(errors[field] && (touched[field] || attemptedSubmit));

  const formattedDisplayDate = weddingDate
    ? new Date(`${weddingDate}T00:00:00`).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : '';

  const buildCompleteWhatsAppUrl = (): string => {
    const baseUrl = buildWhatsAppUrl(selectedCarName, formattedDisplayDate || weddingDate);
    const extra = encodeURIComponent(
      `\nPickup Area / Venue: ${venue.trim()}\nPhone / WhatsApp: ${phone.trim()}`
    );
    return `${baseUrl}${extra}`;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAttemptedSubmit(true);
    if (!isValid) return;

    const href = buildCompleteWhatsAppUrl();
    setSubmittedHref(href);
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  const handleResetToEdit = () => {
    setSubmittedHref(null);
  };

  const carOptions = cars.some((c) => c.name === selectedCarName)
    ? cars
    : [activeCar, ...cars];

  return (
    <>
      <style>{`
        @keyframes wcrr-drawer-in {
          from {
            opacity: 0;
            transform: translateX(28px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes wcrr-backdrop-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .wcrr-inquiry-backdrop {
          position: fixed;
          inset: 0;
          z-index: 5200;
          background-color: rgba(22, 2, 7, 0.8);
          backdrop-filter: blur(8px);
          display: flex;
          justify-content: flex-end;
          align-items: stretch;
          animation: wcrr-backdrop-in 0.25s ease forwards;
        }

        .wcrr-inquiry-drawer {
          width: min(30em, 100%);
          height: 100dvh;
          background: linear-gradient(180deg, rgba(61, 8, 20, 0.96) 0%, rgba(34, 4, 11, 0.98) 100%);
          border-left: 0.5px solid rgba(212, 175, 55, 0.32);
          color: #F6EFE6;
          padding: 2em 2em 2.25em;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow-y: auto;
          box-shadow: -20px 0 60px rgba(0, 0, 0, 0.45);
          animation: wcrr-drawer-in 0.32s cubic-bezier(0.32, 0.72, 0, 1) forwards;
        }

        .wcrr-inquiry-field {
          display: flex;
          flex-direction: column;
          gap: 0.42em;
        }

        .wcrr-inquiry-input {
          width: 100%;
          background-color: rgba(34, 4, 11, 0.92);
          border: 0.5px solid rgba(212, 175, 55, 0.32);
          color: #F6EFE6;
          padding: 0.78em 0.9em;
          font-family: var(--font-sans);
          font-size: 0.92em;
          line-height: 1.3;
          border-radius: 0;
          outline: none;
          transition: border-color 0.2s ease, background-color 0.2s ease;
          color-scheme: dark;
        }

        .wcrr-inquiry-input::placeholder {
          color: rgba(213, 199, 182, 0.55);
        }

        .wcrr-inquiry-input:focus {
          border-color: #D4AF37;
          background-color: #22040B;
        }

        .wcrr-inquiry-input[aria-invalid="true"] {
          border-color: #EBD27B;
        }

        .wcrr-inquiry-input option {
          background-color: #22040B;
          color: #F6EFE6;
        }

        @media (max-width: 767px) {
          .wcrr-inquiry-backdrop {
            align-items: flex-end;
            justify-content: center;
          }
          .wcrr-inquiry-drawer {
            width: 100%;
            height: auto;
            max-height: 90dvh;
            border-left: none;
            border-top: 0.5px solid rgba(212, 175, 55, 0.32);
            padding: 1.5em 1.25em 2em;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wcrr-inquiry-backdrop,
          .wcrr-inquiry-drawer {
            animation: none;
          }
        }
      `}</style>

      <div
        className="wcrr-inquiry-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label={`Quick availability inquiry for ${selectedCarName}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        onKeyDown={(e) => e.stopPropagation()}
      >
        <div className="wcrr-inquiry-drawer">
          <div>
            {/* Header */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '1em',
                borderBottom: '0.5px solid rgba(212, 175, 55, 0.32)',
                paddingBottom: '1.1em',
                marginBottom: '1.4em',
              }}
            >
              <div>
                <span className="eyebrow paragraph-xxs" style={{ color: '#D4AF37' }}>
                  Ranchi Wedding Concierge · Instant Response
                </span>
                <h2
                  className="heading-s"
                  style={{ marginTop: '0.28em', color: '#F6EFE6', fontSize: '1.9em' }}
                >
                  Check Availability
                </h2>
                <p
                  className="paragraph-xs"
                  style={{ color: '#D5C7B6', marginTop: '0.4em', lineHeight: 1.45 }}
                >
                  Confirm date availability, muhurat staging window, and floral styling on WhatsApp within minutes.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close availability inquiry panel"
                style={{
                  color: '#D5C7B6',
                  padding: '0.35em',
                  border: '0.5px solid rgba(212, 175, 55, 0.32)',
                  backgroundColor: 'rgba(34, 4, 11, 0.72)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            {submittedHref ? (
              <div
                style={{
                  backgroundColor: 'rgba(34, 4, 11, 0.92)',
                  border: '0.5px solid rgba(212, 175, 55, 0.32)',
                  borderLeft: '2px solid #D4AF37',
                  padding: '1.4em',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.1em',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6em', color: '#D4AF37' }}>
                  <CheckCircle2 size={20} aria-hidden="true" />
                  <span className="eyebrow paragraph-xs">Inquiry Ready for WhatsApp</span>
                </div>

                <p className="paragraph-s" style={{ color: '#F6EFE6', lineHeight: 1.5 }}>
                  Your reservation inquiry for <strong>{selectedCarName}</strong> has been prepared for our Ranchi dispatch desk. Tap below if WhatsApp did not open automatically.
                </p>

                <div style={{ borderTop: '0.5px solid rgba(212, 175, 55, 0.24)' }}>
                  {[
                    { label: 'Wedding Date', value: formattedDisplayDate || weddingDate },
                    { label: 'Pickup / Venue', value: venue.trim() },
                    { label: 'Selected Car', value: selectedCarName },
                    { label: 'Phone / WhatsApp', value: phone.trim() },
                  ].map((item) => (
                    <div
                      key={item.label}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '1em',
                        padding: '0.52em 0',
                        borderBottom: '0.5px solid rgba(212, 175, 55, 0.24)',
                      }}
                    >
                      <span className="eyebrow paragraph-xxs" style={{ color: '#D4AF37' }}>
                        {item.label}
                      </span>
                      <span
                        className="paragraph-xs"
                        style={{
                          color: '#F6EFE6',
                          textAlign: 'right',
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65em', marginTop: '0.35em' }}>
                  <a
                    href={submittedHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.55em',
                      padding: '0.88em 1.25em',
                      backgroundColor: '#D4AF37',
                      color: '#22040B',
                      fontWeight: 600,
                    }}
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    <span className="eyebrow paragraph-xs">Open in WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleResetToEdit}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0.72em 1.1em',
                      border: '0.5px solid rgba(212, 175, 55, 0.32)',
                      backgroundColor: 'rgba(34, 4, 11, 0.65)',
                      color: '#F6EFE6',
                    }}
                  >
                    <span className="eyebrow paragraph-xxs">Edit Details</span>
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                style={{ display: 'flex', flexDirection: 'column', gap: '1.15em' }}
              >
                {/* Field 1: Wedding Date */}
                <label className="wcrr-inquiry-field">
                  <span
                    className="eyebrow paragraph-xxs"
                    style={{ color: '#D4AF37', display: 'inline-flex', alignItems: 'center', gap: '0.45em' }}
                  >
                    <Calendar size={12} aria-hidden="true" />
                    Wedding Date
                  </span>
                  <input
                    type="date"
                    name="weddingDate"
                    min={todayIso}
                    value={weddingDate}
                    aria-invalid={shouldShowError('weddingDate')}
                    onBlur={() => setTouched((prev) => ({ ...prev, weddingDate: true }))}
                    onChange={(e) => setWeddingDate(e.target.value)}
                    className="wcrr-inquiry-input"
                  />
                  {shouldShowError('weddingDate') && (
                    <span className="paragraph-xxs" style={{ color: '#EBD27B', letterSpacing: '0.01em' }}>
                      {errors.weddingDate}
                    </span>
                  )}
                </label>

                {/* Field 2: Pickup Area / Venue */}
                <label className="wcrr-inquiry-field">
                  <span
                    className="eyebrow paragraph-xxs"
                    style={{ color: '#D4AF37', display: 'inline-flex', alignItems: 'center', gap: '0.45em' }}
                  >
                    <MapPin size={12} aria-hidden="true" />
                    Pickup Area / Venue
                  </span>
                  <input
                    type="text"
                    name="venue"
                    list="wcrr-ranchi-venues"
                    placeholder="e.g. Kanke Road, Radisson Blu, Morabadi"
                    value={venue}
                    aria-invalid={shouldShowError('venue')}
                    onBlur={() => setTouched((prev) => ({ ...prev, venue: true }))}
                    onChange={(e) => setVenue(e.target.value)}
                    className="wcrr-inquiry-input"
                  />
                  <datalist id="wcrr-ranchi-venues">
                    {VENUE_SUGGESTIONS.map((v) => (
                      <option key={v} value={v} />
                    ))}
                  </datalist>
                  {shouldShowError('venue') && (
                    <span className="paragraph-xxs" style={{ color: '#EBD27B', letterSpacing: '0.01em' }}>
                      {errors.venue}
                    </span>
                  )}
                </label>

                {/* Field 3: Selected Car */}
                <label className="wcrr-inquiry-field">
                  <span
                    className="eyebrow paragraph-xxs"
                    style={{ color: '#D4AF37' }}
                  >
                    Selected Car
                  </span>
                  <select
                    name="selectedCar"
                    value={selectedCarName}
                    aria-invalid={shouldShowError('selectedCar')}
                    onBlur={() => setTouched((prev) => ({ ...prev, selectedCar: true }))}
                    onChange={(e) => setSelectedCarName(e.target.value)}
                    className="wcrr-inquiry-input"
                  >
                    {carOptions.map((car) => (
                      <option key={car.slug} value={car.name}>
                        {car.name} ({car.year} · {car.rate})
                      </option>
                    ))}
                  </select>
                  {shouldShowError('selectedCar') && (
                    <span className="paragraph-xxs" style={{ color: '#EBD27B', letterSpacing: '0.01em' }}>
                      {errors.selectedCar}
                    </span>
                  )}
                </label>

                {/* Field 4: Phone / WhatsApp Number */}
                <label className="wcrr-inquiry-field">
                  <span
                    className="eyebrow paragraph-xxs"
                    style={{ color: '#D4AF37', display: 'inline-flex', alignItems: 'center', gap: '0.45em' }}
                  >
                    <Phone size={12} aria-hidden="true" />
                    Phone / WhatsApp Number
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    inputMode="tel"
                    placeholder="+91 98350 XXXXX"
                    value={phone}
                    aria-invalid={shouldShowError('phone')}
                    onBlur={() => setTouched((prev) => ({ ...prev, phone: true }))}
                    onChange={(e) => setPhone(e.target.value)}
                    className="wcrr-inquiry-input"
                  />
                  {shouldShowError('phone') && (
                    <span className="paragraph-xxs" style={{ color: '#EBD27B', letterSpacing: '0.01em' }}>
                      {errors.phone}
                    </span>
                  )}
                </label>

                {/* Submit */}
                <button
                  type="submit"
                  style={{
                    marginTop: '0.5em',
                    width: '100%',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.55em',
                    padding: '0.9em 1.25em',
                    backgroundColor: '#D4AF37',
                    color: '#22040B',
                    fontWeight: 600,
                    transition: 'opacity 0.2s ease, transform 0.2s ease',
                  }}
                >
                  <Send size={14} aria-hidden="true" />
                  <span className="eyebrow paragraph-xs">Send Inquiry via WhatsApp</span>
                </button>
              </form>
            )}
          </div>

          {/* Footer Heritage Line */}
          <div
            style={{
              marginTop: '1.75em',
              paddingTop: '1em',
              borderTop: '0.5px solid rgba(212, 175, 55, 0.32)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75em',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35em' }}>
              {Array.from({ length: 5 }).map((_, idx) => (
                <svg
                  key={`qi-star-${idx}`}
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="#D4AF37"
                  aria-hidden="true"
                >
                  <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <span className="eyebrow paragraph-xxs" style={{ color: '#D5C7B6' }}>
              Since {RANCHI_HERITAGE.since} · Ranchi
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default QuickInquiryPanel;
