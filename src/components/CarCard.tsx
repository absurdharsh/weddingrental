import React from 'react';
import { Link } from 'react-router-dom';
import type { CarItem } from '../data/fleet';

export interface CarCardProps {
  car: CarItem;
  className?: string;
}

export const CarCard: React.FC<CarCardProps> = ({ car, className = '' }) => {
  const variantLabel =
    car.badgeAccent || (car.category === 'luxury' ? 'Royal Luxury' : 'Heritage Vintage');

  return (
    <article className={`car-card ${className}`.trim()}>
      <Link
        to={`/car/${car.slug}`}
        className="wrapper"
        style={{
          display: 'block',
          textDecoration: 'none',
          background: '#f2eee7',
          color: '#133922',
          boxShadow:
            '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        }}
      >
        <div
          className="image"
          style={{
            position: 'relative',
            paddingBottom: '66%',
            overflow: 'hidden',
            backgroundColor: '#dad6cc',
          }}
        >
          <img
            src={car.showcaseImg}
            alt={`${car.name} — chauffeur-driven wedding car in Ranchi`}
            loading="lazy"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </div>

        <div
          className="info"
          style={{
            padding: '20px 15px 30px',
            textAlign: 'center',
            textTransform: 'uppercase',
          }}
        >
          <h4
            className="make-model"
            style={{
              fontFamily: 'DINBoldCondensed, sans-serif',
              fontSize: '1.25rem',
              lineHeight: '1.05em',
              letterSpacing: '1px',
              color: '#133922',
              margin: '0 0 6px',
            }}
          >
            {car.name}
          </h4>

          <h4
            className="variant"
            style={{
              fontFamily: 'DINBoldCondensed, sans-serif',
              fontSize: '1rem',
              lineHeight: '1.1em',
              letterSpacing: '1px',
              color: '#133922',
              minHeight: '15px',
              margin: 0,
              opacity: 0.85,
            }}
          >
            {variantLabel}
          </h4>

          <div
            className="misc"
            style={{
              padding: '18px 0 20px',
              fontFamily: 'DINLight, sans-serif',
              fontSize: '0.95rem',
              lineHeight: '1.3em',
              color: '#133922',
            }}
          >
            <span>YEAR: {car.year}</span>
            <span
              className="line"
              style={{
                marginLeft: '10px',
                marginRight: '10px',
                opacity: 0.55,
              }}
            >
              |
            </span>
            <span>{car.packageBreakdown.baseDurationKm}</span>
          </div>

          <div className="price">
            <h3
              style={{
                fontFamily: 'DINBoldCondensed, sans-serif',
                fontSize: '1.56rem',
                lineHeight: '0.95em',
                letterSpacing: '1px',
                color: '#c2a05b',
                margin: 0,
              }}
            >
              {car.rate}
            </h3>
          </div>
        </div>
      </Link>
    </article>
  );
};

export default CarCard;
