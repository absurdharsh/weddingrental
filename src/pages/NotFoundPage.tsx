import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../data/siteContent';

export const NotFoundPage: React.FC = () => (
  <main
    style={{
      minHeight: '75vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '6rem 1.5rem 4rem',
      background: '#152a16',
      color: '#f5efe6',
      textAlign: 'center',
    }}
  >
    <div style={{ maxWidth: '600px' }}>
      <p style={{ letterSpacing: '0.18em', textTransform: 'uppercase', fontSize: '0.8rem', opacity: 0.75 }}>
        404 — Page Not Found
      </p>
      <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', margin: '0.75rem 0 1rem' }}>
        This Route Is Not In Our Convoy
      </h1>
      <p style={{ opacity: 0.85, lineHeight: 1.6, marginBottom: '2rem' }}>
        The page you requested may have moved. Explore our chauffeur-driven luxury and 1934
        vintage wedding cars in Ranchi below, or call our concierge directly.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
        <Link
          to="/"
          style={{
            padding: '0.75rem 1.25rem',
            border: '1px solid rgba(245, 239, 230, 0.35)',
            color: '#f5efe6',
            textDecoration: 'none',
          }}
        >
          Home
        </Link>
        <Link
          to="/fleet"
          style={{
            padding: '0.75rem 1.25rem',
            border: '1px solid rgba(245, 239, 230, 0.35)',
            color: '#f5efe6',
            textDecoration: 'none',
          }}
        >
          Wedding Fleet
        </Link>
        <Link
          to="/vintage"
          style={{
            padding: '0.75rem 1.25rem',
            border: '1px solid rgba(245, 239, 230, 0.35)',
            color: '#f5efe6',
            textDecoration: 'none',
          }}
        >
          1934 Vintage Tourer
        </Link>
        <Link
          to="/wedding-car-rental-jamshedpur"
          style={{
            padding: '0.75rem 1.25rem',
            border: '1px solid rgba(245, 239, 230, 0.35)',
            color: '#f5efe6',
            textDecoration: 'none',
          }}
        >
          Jamshedpur Weddings
        </Link>
        <Link
          to="/wedding-car-rental-dhanbad"
          style={{
            padding: '0.75rem 1.25rem',
            border: '1px solid rgba(245, 239, 230, 0.35)',
            color: '#f5efe6',
            textDecoration: 'none',
          }}
        >
          Dhanbad Weddings
        </Link>
        <Link
          to="/wedding-car-rental-bokaro"
          style={{
            padding: '0.75rem 1.25rem',
            border: '1px solid rgba(245, 239, 230, 0.35)',
            color: '#f5efe6',
            textDecoration: 'none',
          }}
        >
          Bokaro Weddings
        </Link>
        <Link
          to="/wedding-car-rental-deoghar"
          style={{
            padding: '0.75rem 1.25rem',
            border: '1px solid rgba(245, 239, 230, 0.35)',
            color: '#f5efe6',
            textDecoration: 'none',
          }}
        >
          Deoghar Weddings
        </Link>
        <Link
          to="/contact"
          style={{
            padding: '0.75rem 1.25rem',
            border: '1px solid rgba(245, 239, 230, 0.35)',
            color: '#f5efe6',
            textDecoration: 'none',
          }}
        >
          Book Now
        </Link>
        <a
          href={CONTACT_INFO.phoneHref}
          style={{
            padding: '0.75rem 1.25rem',
            background: '#f5efe6',
            color: '#152a16',
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          Call {CONTACT_INFO.phone}
        </a>
      </div>
    </div>
  </main>
);
