import React, { useEffect, useState } from 'react';
import { ChevronDown, MapPin, MessageCircle, ShieldCheck, X } from 'lucide-react';
import {
  FAQ_ITEMS,
  GUARANTEE_NOTE,
  RANCHI_HERITAGE,
  SERVICE_COVERAGE,
  buildWhatsAppUrl,
} from '../data/policies';

interface TrustFaqModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeCarName: string;
  onOpenQuickInquiry?: () => void;
}

export const TrustFaqModal: React.FC<TrustFaqModalProps> = ({
  isOpen,
  onClose,
  activeCarName,
  onOpenQuickInquiry,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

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

  if (!isOpen) return null;

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <style>{`
        @keyframes wcrr-trust-in {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .wcrr-trust-backdrop {
          position: fixed;
          inset: 0;
          z-index: 5200;
          background-color: rgba(22, 2, 7, 0.84);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5em;
          overflow-y: auto;
        }

        .wcrr-trust-panel {
          width: min(56em, 100%);
          max-height: 90dvh;
          background: linear-gradient(180deg, rgba(61, 8, 20, 0.96) 0%, rgba(34, 4, 11, 0.98) 100%);
          border: 0.5px solid rgba(212, 175, 55, 0.32);
          color: #F6EFE6;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          box-shadow: 0 28px 80px rgba(0, 0, 0, 0.55);
          animation: wcrr-trust-in 0.3s cubic-bezier(0.32, 0.72, 0, 1) forwards;
        }

        .wcrr-trust-scroll {
          overflow-y: auto;
          padding: 1.75em 2.25em;
          display: flex;
          flex-direction: column;
          gap: 2em;
        }

        .wcrr-trust-scroll::-webkit-scrollbar {
          width: 4px;
        }

        .wcrr-trust-scroll::-webkit-scrollbar-track {
          background: rgba(212, 175, 55, 0.1);
        }

        .wcrr-trust-scroll::-webkit-scrollbar-thumb {
          background: #D4AF37;
        }

        .wcrr-trust-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.25em;
        }

        @media (max-width: 767px) {
          .wcrr-trust-backdrop {
            padding: 0.75em;
            align-items: flex-end;
          }
          .wcrr-trust-panel {
            max-height: 92dvh;
          }
          .wcrr-trust-scroll {
            padding: 1.25em 1.25em 1.5em;
            gap: 1.5em;
          }
          .wcrr-trust-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wcrr-trust-panel {
            animation: none;
          }
        }
      `}</style>

      <div
        className="wcrr-trust-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="Heritage, Guarantees, Coverage and FAQ"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        onKeyDown={(e) => e.stopPropagation()}
      >
        <div className="wcrr-trust-panel">
          {/* Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '1em',
              padding: '1.5em 2.25em',
              borderBottom: '0.5px solid rgba(212, 175, 55, 0.32)',
              backgroundColor: 'rgba(34, 4, 11, 0.92)',
              flexShrink: 0,
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6em', marginBottom: '0.35em' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.18em' }} aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <svg key={`trust-star-${idx}`} width="11" height="11" viewBox="0 0 24 24" fill="#D4AF37">
                      <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <span className="eyebrow paragraph-xxs" style={{ color: '#D4AF37' }}>
                  Ranchi Heritage &amp; Assurance
                </span>
              </div>
              <h2 className="heading-s" style={{ color: '#F6EFE6' }}>
                {RANCHI_HERITAGE.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close trust and FAQ panel"
              style={{
                color: '#D5C7B6',
                padding: '0.4em',
                border: '0.5px solid rgba(212, 175, 55, 0.32)',
                backgroundColor: 'rgba(61, 8, 20, 0.65)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Editorial Body */}
          <div className="wcrr-trust-scroll">
            {/* 1. Heritage & Credibility Block */}
            <section aria-label="Ranchi heritage and credibility">
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: '0.75em',
                  marginBottom: '0.65em',
                }}
              >
                <span className="eyebrow paragraph-xxs" style={{ color: '#D4AF37' }}>
                  Established {RANCHI_HERITAGE.since}
                </span>
                <span
                  className="paragraph-xs"
                  style={{ color: '#EBD27B', fontVariantNumeric: 'tabular-nums', fontWeight: 500 }}
                >
                  {RANCHI_HERITAGE.weddingsServed}
                </span>
              </div>
              <p className="paragraph-s" style={{ color: '#F6EFE6', lineHeight: 1.58, marginBottom: '1em' }}>
                {RANCHI_HERITAGE.summary}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45em' }}>
                {RANCHI_HERITAGE.venues.map((venue) => (
                  <span
                    key={venue}
                    className="eyebrow paragraph-xxs"
                    style={{
                      color: '#F6EFE6',
                      padding: '0.4em 0.72em',
                      border: '0.5px solid rgba(212, 175, 55, 0.32)',
                      backgroundColor: 'rgba(34, 4, 11, 0.92)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35em',
                    }}
                  >
                    <MapPin size={10} color="#D4AF37" aria-hidden="true" />
                    {venue}
                  </span>
                ))}
              </div>
            </section>

            {/* 2 & 3. Guarantee + Service Coverage Grid */}
            <div className="wcrr-trust-grid">
              {/* Backup Vehicle & On-Time Guarantee */}
              <section
                aria-label="Backup vehicle and on-time guarantee"
                style={{
                  backgroundColor: 'rgba(34, 4, 11, 0.92)',
                  border: '0.5px solid rgba(212, 175, 55, 0.32)',
                  borderLeft: '2px solid #D4AF37',
                  padding: '1.25em',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65em',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75em' }}>
                  <span
                    className="eyebrow paragraph-xxs"
                    style={{ color: '#D4AF37', display: 'inline-flex', alignItems: 'center', gap: '0.4em' }}
                  >
                    <ShieldCheck size={13} aria-hidden="true" />
                    Punctuality Pledge
                  </span>
                  <span
                    className="eyebrow paragraph-xxs"
                    style={{ color: '#EBD27B', fontVariantNumeric: 'tabular-nums' }}
                  >
                    {GUARANTEE_NOTE.arrivalWindow} early
                  </span>
                </div>
                <h3 className="heading-xs" style={{ color: '#F6EFE6', fontSize: '1.22em', lineHeight: 1.12 }}>
                  {GUARANTEE_NOTE.title}
                </h3>
                <p className="paragraph-xs" style={{ color: '#D5C7B6', lineHeight: 1.55 }}>
                  {GUARANTEE_NOTE.description}
                </p>
              </section>

              {/* Service Area & Outstation Coverage */}
              <section
                aria-label="Service area and outstation coverage"
                style={{
                  backgroundColor: 'rgba(34, 4, 11, 0.92)',
                  border: '0.5px solid rgba(212, 175, 55, 0.32)',
                  padding: '1.25em',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65em',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75em' }}>
                  <span className="eyebrow paragraph-xxs" style={{ color: '#D4AF37' }}>
                    Service Coverage
                  </span>
                  <span className="eyebrow paragraph-xxs" style={{ color: '#F6EFE6' }}>
                    {SERVICE_COVERAGE.primary}
                  </span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4em', margin: '0.15em 0' }}>
                  {SERVICE_COVERAGE.outstation.map((city) => (
                    <span
                      key={city}
                      className="paragraph-xxs"
                      style={{
                        color: '#EBD27B',
                        padding: '0.32em 0.62em',
                        border: '0.5px solid rgba(212, 175, 55, 0.32)',
                        backgroundColor: 'rgba(61, 8, 20, 0.55)',
                        letterSpacing: '0.02em',
                      }}
                    >
                      {city}
                    </span>
                  ))}
                </div>
                <p className="paragraph-xs" style={{ color: '#D5C7B6', lineHeight: 1.55 }}>
                  {SERVICE_COVERAGE.terms}
                </p>
              </section>
            </div>

            {/* 4. 6-Item Gold-Hairline FAQ Accordion */}
            <section aria-label="Frequently asked wedding booking questions">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: '1em',
                  marginBottom: '0.85em',
                }}
              >
                <span className="eyebrow paragraph-xxs" style={{ color: '#D4AF37' }}>
                  Frequently Asked Questions
                </span>
                <span
                  className="eyebrow paragraph-xxs"
                  style={{ color: '#D5C7B6', fontVariantNumeric: 'tabular-nums' }}
                >
                  {String(FAQ_ITEMS.length).padStart(2, '0')} Topics
                </span>
              </div>

              <div style={{ borderTop: '0.5px solid rgba(212, 175, 55, 0.32)' }}>
                {FAQ_ITEMS.map((item, idx) => {
                  const isExpanded = openFaqId === item.id;
                  const panelId = `wcrr-faq-panel-${item.id}`;
                  const buttonId = `wcrr-faq-btn-${item.id}`;

                  return (
                    <div
                      key={item.id}
                      style={{ borderBottom: '0.5px solid rgba(212, 175, 55, 0.32)' }}
                    >
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={panelId}
                        onClick={() => toggleFaq(item.id)}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '1em',
                          textAlign: 'left',
                          padding: '1em 0.15em',
                          color: isExpanded ? '#EBD27B' : '#F6EFE6',
                          transition: 'color 0.2s ease',
                        }}
                      >
                        <span style={{ display: 'flex', alignItems: 'baseline', gap: '0.85em' }}>
                          <span
                            className="eyebrow paragraph-xxs"
                            style={{
                              color: '#D4AF37',
                              fontVariantNumeric: 'tabular-nums',
                              flexShrink: 0,
                            }}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span
                            className="paragraph-s"
                            style={{ fontWeight: isExpanded ? 500 : 400, lineHeight: 1.38 }}
                          >
                            {item.question}
                          </span>
                        </span>
                        <ChevronDown
                          size={15}
                          color="#D4AF37"
                          aria-hidden="true"
                          style={{
                            flexShrink: 0,
                            transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.24s cubic-bezier(0.32, 0.72, 0, 1)',
                          }}
                        />
                      </button>

                      {isExpanded && (
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          style={{
                            padding: '0 1.5em 1.15em 2.15em',
                            color: '#D5C7B6',
                            lineHeight: 1.62,
                          }}
                        >
                          <p className="paragraph-xs">{item.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Footer Action Strip */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.85em',
              padding: '1.1em 2.25em',
              borderTop: '0.5px solid rgba(212, 175, 55, 0.32)',
              backgroundColor: 'rgba(34, 4, 11, 0.92)',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65em' }}>
              <a
                href={buildWhatsAppUrl(activeCarName)}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5em',
                  padding: '0.72em 1.15em',
                  backgroundColor: '#D4AF37',
                  color: '#22040B',
                  fontWeight: 600,
                }}
              >
                <MessageCircle size={14} aria-hidden="true" />
                <span className="eyebrow paragraph-xxs">WhatsApp Concierge</span>
              </a>

              {onOpenQuickInquiry && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenQuickInquiry();
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45em',
                    padding: '0.72em 1.15em',
                    border: '0.5px solid rgba(212, 175, 55, 0.32)',
                    backgroundColor: 'rgba(61, 8, 20, 0.72)',
                    color: '#F6EFE6',
                  }}
                >
                  <span className="eyebrow paragraph-xxs">Check Date Availability</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '0.65em 1em',
                color: '#D5C7B6',
              }}
            >
              <span className="eyebrow paragraph-xxs">Close</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default TrustFaqModal;
