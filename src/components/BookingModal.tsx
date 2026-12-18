import React, { useMemo, useState } from 'react';
import { Check, Copy, Mail, X } from 'lucide-react';

export interface BookingCarInfo {
  name: string;
  slug: string;
  category: 'luxury' | 'vintage';
  baseRateInr: number;
  year: number;
  hub: string;
  chauffeur: string;
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  car: BookingCarInfo;
}

const RANCHI_ZONES = [
  { id: 'kanke-road', label: 'Kanke Road', surcharge: 0 },
  { id: 'morabadi', label: 'Morabadi', surcharge: 0 },
  { id: 'bariatu', label: 'Bariatu', surcharge: 0 },
  { id: 'ormanjhi', label: 'Ormanjhi', surcharge: 2500 },
  { id: 'patratu-valley', label: 'Patratu Valley', surcharge: 4500 },
] as const;

const SERVICE_PACKAGES = [
  { id: 'baraat-4h', label: 'Baraat Arrival · 4 Hrs', multiplier: 0.75 },
  { id: 'wedding-8h', label: 'Full Wedding Day · 8 Hrs', multiplier: 1.0 },
  { id: 'royal-24h', label: 'Royal Weekend · 24 Hrs', multiplier: 2.1 },
] as const;

const DECOR_OPTIONS = [
  { id: 'marigold-rose', label: 'Fresh Marigold & Rose', cost: 3500 },
  { id: 'white-orchid', label: 'White Orchid Minimal', cost: 5500 },
  { id: 'unadorned', label: 'Unadorned (Factory Finish)', cost: 0 },
] as const;

const formatInr = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, car }) => {
  const [weddingDate, setWeddingDate] = useState('2026-11-24');
  const [zoneId, setZoneId] = useState<string>('kanke-road');
  const [packageId, setPackageId] = useState<string>('wedding-8h');
  const [decorId, setDecorId] = useState<string>('marigold-rose');
  const [copied, setCopied] = useState(false);

  const selectedZone = useMemo(
    () => RANCHI_ZONES.find((z) => z.id === zoneId) ?? RANCHI_ZONES[0],
    [zoneId]
  );
  const selectedPackage = useMemo(
    () => SERVICE_PACKAGES.find((p) => p.id === packageId) ?? SERVICE_PACKAGES[1],
    [packageId]
  );
  const selectedDecor = useMemo(
    () => DECOR_OPTIONS.find((d) => d.id === decorId) ?? DECOR_OPTIONS[0],
    [decorId]
  );

  const quote = useMemo(() => {
    const packageRate = Math.round(car.baseRateInr * selectedPackage.multiplier);
    const total = packageRate + selectedZone.surcharge + selectedDecor.cost;
    return {
      packageRate,
      zoneSurcharge: selectedZone.surcharge,
      decorCost: selectedDecor.cost,
      total,
    };
  }, [car.baseRateInr, selectedPackage.multiplier, selectedZone.surcharge, selectedDecor.cost]);

  if (!isOpen) return null;

  const briefText = [
    `WEDDING CAR RENTAL RANCHI — RESERVATION BRIEF`,
    `Vehicle: ${car.name} (${car.year}, ${car.category.toUpperCase()})`,
    `Chauffeur: ${car.chauffeur} · Dispatch Hub: ${car.hub}`,
    `Wedding Date: ${weddingDate || 'TBD'}`,
    `Ranchi Venue Zone: ${selectedZone.label}`,
    `Service Package: ${selectedPackage.label}`,
    `Floral Decor: ${selectedDecor.label}`,
    `---`,
    `Package Fare: ${formatInr(quote.packageRate)}`,
    `Zone Dispatch: ${formatInr(quote.zoneSurcharge)}`,
    `Floral Styling: ${formatInr(quote.decorCost)}`,
    `Estimated Total: ${formatInr(quote.total)}`,
  ].join('\n');

  const mailtoHref = `mailto:bookings@weddingcarrentalranchi.in?subject=${encodeURIComponent(
    `Wedding Car Inquiry: ${car.name} (${weddingDate || 'Date TBD'})`
  )}&body=${encodeURIComponent(briefText)}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Book ${car.name}`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 5200,
        backgroundColor: 'rgba(34, 4, 11, 0.88)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25em',
        overflowY: 'auto',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '44em',
          backgroundColor: 'var(--color-wine)',
          border: '0.5px solid var(--color-gold-dim)',
          color: 'var(--color-ivory)',
          padding: '2em',
          position: 'relative',
          maxHeight: '92dvh',
          overflowY: 'auto',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            borderBottom: '0.5px solid var(--color-gold-dim)',
            paddingBottom: '1em',
            marginBottom: '1.5em',
          }}
        >
          <div>
            <span className="eyebrow paragraph-xs" style={{ color: 'var(--color-gold)' }}>
              Ranchi Wedding Reservation &amp; Instant Fare Estimator
            </span>
            <h2 className="heading-s" style={{ marginTop: '0.25em', color: 'var(--color-ivory)' }}>
              {car.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking estimator"
            style={{
              color: 'var(--color-ivory-muted)',
              padding: '0.25em',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(16em, 1fr))',
            gap: '1.25em',
            marginBottom: '1.5em',
          }}
        >
          {/* Wedding Date */}
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4em' }}>
            <span className="eyebrow paragraph-xxs" style={{ color: 'var(--color-gold)' }}>
              Wedding Date
            </span>
            <input
              type="date"
              value={weddingDate}
              onChange={(e) => setWeddingDate(e.target.value)}
              style={{
                backgroundColor: 'var(--color-wine-deep)',
                border: '0.5px solid var(--color-gold-dim)',
                color: 'var(--color-ivory)',
                padding: '0.75em 0.9em',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.95em',
              }}
            />
          </label>

          {/* Ranchi Zone */}
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4em' }}>
            <span className="eyebrow paragraph-xxs" style={{ color: 'var(--color-gold)' }}>
              Ranchi Venue / Zone
            </span>
            <select
              value={zoneId}
              onChange={(e) => setZoneId(e.target.value)}
              style={{
                backgroundColor: 'var(--color-wine-deep)',
                border: '0.5px solid var(--color-gold-dim)',
                color: 'var(--color-ivory)',
                padding: '0.75em 0.9em',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.95em',
              }}
            >
              {RANCHI_ZONES.map((z) => (
                <option key={z.id} value={z.id}>
                  {z.label} {z.surcharge > 0 ? `(+${formatInr(z.surcharge)})` : '(Included)'}
                </option>
              ))}
            </select>
          </label>

          {/* Service Package */}
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4em' }}>
            <span className="eyebrow paragraph-xxs" style={{ color: 'var(--color-gold)' }}>
              Service Package
            </span>
            <select
              value={packageId}
              onChange={(e) => setPackageId(e.target.value)}
              style={{
                backgroundColor: 'var(--color-wine-deep)',
                border: '0.5px solid var(--color-gold-dim)',
                color: 'var(--color-ivory)',
                padding: '0.75em 0.9em',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.95em',
              }}
            >
              {SERVICE_PACKAGES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>

          {/* Floral Decor */}
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4em' }}>
            <span className="eyebrow paragraph-xxs" style={{ color: 'var(--color-gold)' }}>
              Floral Decor Styling
            </span>
            <select
              value={decorId}
              onChange={(e) => setDecorId(e.target.value)}
              style={{
                backgroundColor: 'var(--color-wine-deep)',
                border: '0.5px solid var(--color-gold-dim)',
                color: 'var(--color-ivory)',
                padding: '0.75em 0.9em',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.95em',
              }}
            >
              {DECOR_OPTIONS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.label} {d.cost > 0 ? `(+${formatInr(d.cost)})` : ''}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Itemized Transparent Quote */}
        <div
          style={{
            backgroundColor: 'var(--color-wine-deep)',
            border: '0.5px solid var(--color-gold-dim)',
            padding: '1.25em',
            marginBottom: '1.5em',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              paddingBottom: '0.6em',
              borderBottom: '0.5px solid var(--color-gold-dim)',
              marginBottom: '0.6em',
            }}
          >
            <span className="paragraph-s" style={{ color: 'var(--color-ivory-muted)' }}>
              {selectedPackage.label}
            </span>
            <span className="paragraph-s" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {formatInr(quote.packageRate)}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              paddingBottom: '0.6em',
              borderBottom: '0.5px solid var(--color-gold-dim)',
              marginBottom: '0.6em',
            }}
          >
            <span className="paragraph-s" style={{ color: 'var(--color-ivory-muted)' }}>
              Zone Dispatch ({selectedZone.label})
            </span>
            <span className="paragraph-s" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {formatInr(quote.zoneSurcharge)}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              paddingBottom: '0.75em',
              borderBottom: '0.5px solid var(--color-gold-dim)',
              marginBottom: '0.75em',
            }}
          >
            <span className="paragraph-s" style={{ color: 'var(--color-ivory-muted)' }}>
              Floral Styling ({selectedDecor.label})
            </span>
            <span className="paragraph-s" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {formatInr(quote.decorCost)}
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span className="eyebrow paragraph-xs" style={{ color: 'var(--color-gold)' }}>
              Estimated Total (Chauffeur &amp; Fuel Included)
            </span>
            <span
              className="heading-s"
              data-testid="booking-total"
              style={{ color: 'var(--color-gold-light)', fontVariantNumeric: 'tabular-nums' }}
            >
              {formatInr(quote.total)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1em',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <button
            type="button"
            onClick={handleCopyBrief}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5em',
              padding: '0.8em 1.25em',
              border: '0.5px solid var(--color-gold-dim)',
              color: 'var(--color-ivory)',
              backgroundColor: 'var(--color-wine-mid)',
            }}
          >
            {copied ? <Check size={16} color="#D4AF37" /> : <Copy size={16} />}
            <span className="eyebrow paragraph-xs">{copied ? 'Copied Brief' : 'Copy Booking Brief'}</span>
          </button>

          <a
            href={mailtoHref}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6em',
              padding: '0.85em 1.5em',
              backgroundColor: 'var(--color-gold)',
              color: 'var(--color-wine-deep)',
              fontWeight: 600,
            }}
          >
            <Mail size={16} />
            <span className="eyebrow paragraph-xs">Dispatch Booking Email</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
