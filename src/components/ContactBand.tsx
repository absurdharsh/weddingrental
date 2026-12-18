import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Award, CheckCircle2, Mail, MapPin, Navigation as NavIcon, Phone } from 'lucide-react';
import { ALL_CARS, LUXURY_CARS, VINTAGE_CARS } from '../data/fleet';
import { buildWhatsAppUrl, RANCHI_HERITAGE, SERVICE_COVERAGE } from '../data/policies';

export interface ContactBandProps {
  preselectedCar?: string;
  id?: string;
}

const VENUE_SUGGESTIONS = [
  'Kanke Road, Ranchi',
  'Morabadi, Ranchi',
  'Radisson Blu Ranchi',
  'Chanakya BNR Hotel',
  'Hotel Capitol Hill',
  'Gymkhana Club Ranchi',
  'Patratu Lake Resort',
  'Bariatu, Ranchi',
  'Doranda, Ranchi',
  'Lalpur, Ranchi',
  'Hinoo, Ranchi',
  ...SERVICE_COVERAGE.outstation,
];

function resolveCarOption(preselected?: string): string {
  if (!preselected) return ALL_CARS[0].name;
  const target = preselected.trim().toLowerCase();
  const match = ALL_CARS.find(
    (c) => c.name.toLowerCase() === target || c.slug.toLowerCase() === target
  );
  return match ? match.name : ALL_CARS[0].name;
}

function parseIsoDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const dt = new Date(year, month - 1, day);
  if (dt.getFullYear() !== year || dt.getMonth() !== month - 1 || dt.getDate() !== day) {
    return null;
  }
  return dt;
}

function formatDisplayDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  return `${match[3]}/${match[2]}/${match[1]}`;
}

export const ContactBand: React.FC<ContactBandProps> = ({ preselectedCar, id }) => {
  const todayStart = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const todayIso = useMemo(() => {
    const y = todayStart.getFullYear();
    const m = String(todayStart.getMonth() + 1).padStart(2, '0');
    const d = String(todayStart.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }, [todayStart]);

  const [weddingDate, setWeddingDate] = useState('');
  const [pickupArea, setPickupArea] = useState('');
  const [selectedCar, setSelectedCar] = useState(() => resolveCarOption(preselectedCar));
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const infoColRef = useRef<HTMLDivElement>(null);
  const formColRef = useRef<HTMLDivElement>(null);
  const [infoVisible, setInfoVisible] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    if (preselectedCar) {
      setSelectedCar(resolveCarOption(preselectedCar));
    }
  }, [preselectedCar]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setInfoVisible(true);
      setFormVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target === infoColRef.current) {
            setInfoVisible(true);
            observer.unobserve(entry.target);
          } else if (entry.target === formColRef.current) {
            setFormVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    if (infoColRef.current) observer.observe(infoColRef.current);
    if (formColRef.current) observer.observe(formColRef.current);

    return () => observer.disconnect();
  }, []);

  const validate = () => {
    const next: Record<string, string> = {};
    const parsedDate = parseIsoDate(weddingDate);
    if (!weddingDate.trim()) {
      next.weddingDate = 'Please select your wedding date.';
    } else if (!parsedDate) {
      next.weddingDate = 'Please choose a valid wedding date.';
    } else if (parsedDate < todayStart) {
      next.weddingDate = 'Please choose today or a future wedding date.';
    }
    if (pickupArea.trim().length < 2) next.pickupArea = 'Please enter pickup area or Ranchi venue.';
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) next.phone = 'Enter a valid 10-digit phone or WhatsApp number.';
    if (!consent) next.consent = 'Please confirm consent so our concierge can contact you.';
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const displayDate = formatDisplayDate(weddingDate);
    const baseUrl = buildWhatsAppUrl(selectedCar, displayDate);
    const extra = encodeURIComponent(` | Pickup: ${pickupArea.trim()} | Phone: ${phone.trim()}`);
    const fullUrl = `${baseUrl}${extra}`;
    setSubmittedUrl(fullUrl);
  };

  return (
    <section
      id={id}
      className="page-bottom wcr-contact-band"
      style={{
        padding: '95px 0 60px',
        backgroundColor: '#152a16',
        color: '#ffffff',
        overflowX: 'clip',
      }}
    >
      <style>{`
        section.page-bottom.wcr-contact-band .wcr-cb-container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 32px;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
          gap: 64px;
          align-items: start;
        }
        section.page-bottom.wcr-contact-band h2 {
          color: #c2a05b;
          font-family: 'DINCondensed', sans-serif;
          font-size: clamp(2.4rem, 4.2vw, 4rem);
          line-height: 0.95em;
          letter-spacing: 0.28rem;
          text-transform: uppercase;
          text-align: left;
          margin: 0 0 28px;
          text-wrap: balance;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-info {
          text-align: left;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-intro {
          color: rgba(255, 255, 255, 0.88);
          font-family: 'DINLight', sans-serif;
          font-size: 0.98rem;
          line-height: 1.65;
          max-width: 440px;
          margin: 0 0 36px;
          text-align: left;
          text-wrap: pretty;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-info .contact {
          width: 100%;
          margin-top: 0;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-info h4 {
          color: #ffffff;
          font-family: 'DINBoldCondensed', sans-serif;
          font-size: 1.35rem;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          text-align: left;
          margin: 0 0 22px;
          text-wrap: balance;
        }
        section.page-bottom.wcr-contact-band ul.wcr-cb-icons {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          align-items: stretch;
          gap: 14px;
        }
        section.page-bottom.wcr-contact-band .contact-info .contact ul.wcr-cb-icons li {
          display: grid;
          grid-template-columns: 24px 1fr;
          align-items: start;
          column-gap: 14px;
          margin: 0;
          color: #ffffff;
          font-family: 'DINLight', sans-serif;
          font-size: 0.98rem;
          line-height: 1.5;
          text-align: left;
          text-wrap: pretty;
        }
        section.page-bottom.wcr-contact-band .contact-info .contact ul.wcr-cb-icons li span:first-child,
        section.page-bottom.wcr-contact-band .contact-info .contact ul.wcr-cb-icons li span.icon {
          width: 24px;
          min-width: 24px;
          margin: 2px 0 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #c2a05b;
        }
        section.page-bottom.wcr-contact-band .contact-info .contact ul.wcr-cb-icons li span:nth-child(2),
        section.page-bottom.wcr-contact-band .contact-info .contact ul.wcr-cb-icons li a {
          margin-left: 0;
          color: #ffffff;
          text-align: left;
        }
        section.page-bottom.wcr-contact-band .contact-info .contact ul.wcr-cb-icons li a {
          text-decoration: none;
          transition: color 0.25s ease;
        }
        section.page-bottom.wcr-contact-band .contact-info .contact ul.wcr-cb-icons li a:hover {
          color: #c2a05b;
          text-decoration: underline;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-field {
          position: relative;
          margin-bottom: 18px;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-field.error::after {
          display: none !important;
          content: none !important;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-label {
          display: block;
          font-family: 'DINCondensed', 'DINMediumCondensed', sans-serif;
          font-size: 0.92rem;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          color: #c2a05b;
          margin-bottom: 2px;
        }
        section.page-bottom.wcr-contact-band .form-wrapper .field .wcr-cb-input,
        section.page-bottom.wcr-contact-band .form-wrapper .field .wcr-cb-select {
          width: 100%;
          min-height: 52px;
          background: transparent;
          border: none;
          border-bottom: 2px solid #ffffff;
          border-radius: 0;
          padding: 12px 0 12px;
          margin-bottom: 0;
          font-family: 'DINCondensed', 'DINMediumCondensed', sans-serif;
          font-size: 1.12rem;
          letter-spacing: 0.5px;
          text-transform: none;
          color: #ffffff;
          outline: none;
          transition: border-color 0.25s ease;
          color-scheme: dark;
        }
        section.page-bottom.wcr-contact-band .form-wrapper .field .wcr-cb-input:focus,
        section.page-bottom.wcr-contact-band .form-wrapper .field .wcr-cb-select:focus {
          border-bottom-color: #c2a05b;
        }
        section.page-bottom.wcr-contact-band .form-wrapper .field .wcr-cb-input::placeholder {
          color: rgba(255, 255, 255, 0.72);
          text-transform: none;
          opacity: 1;
        }
        section.page-bottom.wcr-contact-band .form-wrapper .field .wcr-cb-select {
          appearance: none;
          -webkit-appearance: none;
          cursor: pointer;
          padding-right: 26px;
          background-image: linear-gradient(45deg, transparent 50%, #c2a05b 50%),
                            linear-gradient(135deg, #c2a05b 50%, transparent 50%);
          background-position: calc(100% - 14px) calc(50% + 1px),
                               calc(100% - 8px) calc(50% + 1px);
          background-size: 6px 6px, 6px 6px;
          background-repeat: no-repeat;
        }
        section.page-bottom.wcr-contact-band .form-wrapper .field .wcr-cb-select option,
        section.page-bottom.wcr-contact-band .form-wrapper .field .wcr-cb-select optgroup {
          background-color: #152a16;
          color: #ffffff;
          text-transform: none;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-error {
          display: block;
          color: #f3c68c;
          font-family: 'DINRegular', sans-serif;
          font-size: 0.82rem;
          margin-top: 6px;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-consent {
          border: none;
          margin: 14px 0 0;
          padding: 0;
          display: flex;
          flex-direction: column;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-consent label {
          display: flex;
          align-items: center;
          gap: 12px;
          min-height: 44px;
          cursor: pointer;
          color: rgba(255, 255, 255, 0.92);
          font-family: 'DINLight', sans-serif;
          font-size: 0.92rem;
          padding: 10px 0;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-consent input[type='checkbox'] {
          width: 18px;
          height: 18px;
          accent-color: #c2a05b;
          cursor: pointer;
          flex-shrink: 0;
        }
        section.page-bottom.wcr-contact-band .form-wrapper .submit.wcr-cb-actions {
          display: flex;
          justify-content: flex-start;
          align-items: center;
          gap: 16px;
          padding-top: 22px;
          flex-wrap: wrap;
        }
        section.page-bottom.wcr-contact-band .form-wrapper .submit.wcr-cb-actions::after {
          display: none;
        }
        section.page-bottom.wcr-contact-band .form-wrapper .submit .wcr-cb-submit {
          float: none;
          color: #ffffff !important;
          background: transparent;
          border: 2px solid #c2a05b;
          padding: 18px 28px 16px;
          font-family: 'DINBoldCondensed', sans-serif;
          font-size: 1.1rem;
          letter-spacing: 1px;
          text-transform: uppercase;
          cursor: pointer;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-success {
          margin-top: 24px;
          padding: 18px 20px;
          border: 1px solid #c2a05b;
          background-color: rgba(12, 33, 13, 0.72);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        section.page-bottom.wcr-contact-band .wcr-cb-success-head {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #c2a05b;
          font-family: 'DINBoldCondensed', sans-serif;
          font-size: 1.15rem;
          letter-spacing: 0.8px;
          text-transform: uppercase;
        }
        @media only screen and (max-width: 991px) {
          section.page-bottom.wcr-contact-band .wcr-cb-container {
            grid-template-columns: 1fr;
            gap: 48px;
            padding: 0 22px;
          }
          section.page-bottom.wcr-contact-band .form-wrapper {
            padding-top: 0;
          }
        }
        @media only screen and (max-width: 767px) {
          section.page-bottom.wcr-contact-band h2,
          section.page-bottom.wcr-contact-band .wcr-cb-info h4 {
            text-align: center;
          }
          section.page-bottom.wcr-contact-band .wcr-cb-info {
            align-items: center;
            text-align: center;
          }
          section.page-bottom.wcr-contact-band .wcr-cb-intro {
            margin: 0 auto 36px;
            text-align: center;
          }
          section.page-bottom.wcr-contact-band ul.wcr-cb-icons {
            width: fit-content;
            max-width: 100%;
            margin: 0 auto;
          }
          section.page-bottom.wcr-contact-band .form-wrapper .submit.wcr-cb-actions {
            justify-content: center;
          }
        }
      `}</style>

      <div className="wcr-cb-container">
        <div
          ref={infoColRef}
          className={`contact-info wcr-cb-info mg-slide-left${infoVisible ? ' is-visible' : ''}`}
        >
          <h2>CONTACT US</h2>
          <p className="wcr-cb-intro">
            Reserve a chauffeur-driven luxury flagship or heritage vintage classic for your baraat,
            reception, or pre-wedding shoot across Ranchi and Jharkhand. Peak lagan dates fill{'\u00A0'}early.
          </p>

          <div className="contact">
            <h4>WEDDING CAR RENTAL RANCHI</h4>
            <ul className="icons wcr-cb-icons">
              <li className="address">
                <span className="icon" aria-hidden="true">
                  <MapPin size={20} strokeWidth={1.8} />
                </span>
                <span>Kanke Road, Ranchi 834008, Jharkhand</span>
              </li>
              <li className="phone">
                <span className="icon" aria-hidden="true">
                  <Phone size={20} strokeWidth={1.8} />
                </span>
                <a href="tel:+919334224111">+91 93342 24111</a>
              </li>
              <li className="email">
                <span className="icon" aria-hidden="true">
                  <Mail size={20} strokeWidth={1.8} />
                </span>
                <a href="mailto:concierge@weddingcarranchi.in">concierge@weddingcarranchi.in</a>
              </li>
              <li>
                <span className="icon" aria-hidden="true">
                  <Award size={20} strokeWidth={1.8} />
                </span>
                <span>{RANCHI_HERITAGE.title}</span>
              </li>
              <li>
                <span className="icon" aria-hidden="true">
                  <NavIcon size={20} strokeWidth={1.8} />
                </span>
                <span>Service: Ranchi &amp; All{'\u00A0'}Jharkhand</span>
              </li>
            </ul>
          </div>
        </div>

        <div
          ref={formColRef}
          className={`form-wrapper mg-slide-right${formVisible ? ' is-visible' : ''}`}
        >
          <h2 style={{ marginBottom: '22px' }}>CHECK AVAILABILITY</h2>

          <form onSubmit={handleSubmit} noValidate>
            <div className={`field wcr-cb-field${errors.weddingDate ? ' error' : ''}`}>
              <label htmlFor="wcr-inquiry-date" className="wcr-cb-label">
                Wedding Date
              </label>
              <input
                id="wcr-inquiry-date"
                type="date"
                min={todayIso}
                autoComplete="off"
                className="wcr-cb-input"
                value={weddingDate}
                onChange={(e) => {
                  setWeddingDate(e.target.value);
                  if (errors.weddingDate) setErrors((prev) => ({ ...prev, weddingDate: '' }));
                }}
                aria-invalid={Boolean(errors.weddingDate)}
                required
              />
              {errors.weddingDate && (
                <span className="wcr-cb-error" role="alert">
                  {errors.weddingDate}
                </span>
              )}
            </div>

            <div className={`field wcr-cb-field${errors.pickupArea ? ' error' : ''}`}>
              <label htmlFor="wcr-inquiry-venue" className="wcr-cb-label">
                Pickup Area / Venue
              </label>
              <input
                id="wcr-inquiry-venue"
                type="text"
                list="wcr-ranchi-venues"
                className="wcr-cb-input"
                placeholder="e.g. Radisson Blu, Chanakya BNR, Kanke Road"
                value={pickupArea}
                onChange={(e) => {
                  setPickupArea(e.target.value);
                  if (errors.pickupArea) setErrors((prev) => ({ ...prev, pickupArea: '' }));
                }}
                aria-invalid={Boolean(errors.pickupArea)}
                required
              />
              <datalist id="wcr-ranchi-venues">
                {VENUE_SUGGESTIONS.map((venue) => (
                  <option key={venue} value={venue} />
                ))}
              </datalist>
              {errors.pickupArea && (
                <span className="wcr-cb-error" role="alert">
                  {errors.pickupArea}
                </span>
              )}
            </div>

            <div className="field wcr-cb-field">
              <label htmlFor="wcr-inquiry-car" className="wcr-cb-label">
                Selected Car
              </label>
              <select
                id="wcr-inquiry-car"
                className="wcr-cb-select"
                value={selectedCar}
                onChange={(e) => setSelectedCar(e.target.value)}
              >
                <optgroup label="Royal Luxury Fleet">
                  {LUXURY_CARS.map((car) => (
                    <option key={car.slug} value={car.name}>
                      {car.name} — {car.rate}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Heritage Vintage Fleet">
                  {VINTAGE_CARS.map((car) => (
                    <option key={car.slug} value={car.name}>
                      {car.name} — {car.rate}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            <div className={`field wcr-cb-field${errors.phone ? ' error' : ''}`}>
              <label htmlFor="wcr-inquiry-phone" className="wcr-cb-label">
                Phone / WhatsApp Number
              </label>
              <input
                id="wcr-inquiry-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                className="wcr-cb-input"
                placeholder="+91 93342 XXXXX"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                }}
                aria-invalid={Boolean(errors.phone)}
                required
              />
              {errors.phone && (
                <span className="wcr-cb-error" role="alert">
                  {errors.phone}
                </span>
              )}
            </div>

            <fieldset name="interestgroup_field" className="wcr-cb-consent">
              <label htmlFor="wcr-inquiry-consent">
                <input
                  id="wcr-inquiry-consent"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    if (errors.consent) setErrors((prev) => ({ ...prev, consent: '' }));
                  }}
                />
                <span>Yes, please contact me regarding availability.</span>
              </label>
              {errors.consent && (
                <span className="wcr-cb-error" role="alert">
                  {errors.consent}
                </span>
              )}
            </fieldset>

            <div className="submit wcr-cb-actions">
              <button type="submit" className="button stroke gold wcr-cb-submit">
                CHECK AVAILABILITY
              </button>
            </div>
          </form>

          {submittedUrl && (
            <div className="wcr-cb-success" role="status" aria-live="polite">
              <div className="wcr-cb-success-head">
                <CheckCircle2 size={20} />
                <span>Availability Request Ready</span>
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.92rem',
                  color: 'rgba(255,255,255,0.9)',
                  textWrap: 'pretty',
                }}
              >
                {selectedCar} for <strong>{formatDisplayDate(weddingDate)}</strong> at{' '}
                <strong>{pickupArea.trim()}</strong>. Tap below to send directly to our Ranchi
                WhatsApp concierge for instant{'\u00A0'}confirmation.
              </p>
              <div>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button stroke gold"
                  style={{ color: '#ffffff', display: 'inline-block' }}
                >
                  SEND ON WHATSAPP
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactBand;
