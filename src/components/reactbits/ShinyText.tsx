'use client';

import React from 'react';

export interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  variant?: 'gold' | 'wine';
  className?: string;
}

const GRADIENTS: Record<'gold' | 'wine', string> = {
  gold: 'linear-gradient(120deg, #D4AF37 0%, #D4AF37 38%, #FFF6D6 50%, #EBD27B 56%, #D4AF37 64%, #D4AF37 100%)',
  wine: 'linear-gradient(120deg, #3D0814 0%, #3D0814 38%, #8C6A0A 48%, #D4AF37 54%, #3D0814 64%, #3D0814 100%)',
};

export const ShinyText: React.FC<ShinyTextProps> = ({
  text,
  disabled = false,
  speed = 4.5,
  variant = 'gold',
  className = '',
}) => {
  const animationDuration = `${speed}s`;
  const fallbackColor =
    variant === 'wine' ? 'var(--color-wine, #3D0814)' : 'var(--color-gold, #D4AF37)';

  return (
    <>
      <style>{`
        @keyframes wcrr-shiny-sweep {
          0% {
            background-position: 200% center;
          }
          100% {
            background-position: -200% center;
          }
        }
      `}</style>
      <span
        className={className}
        style={{
          display: 'inline-block',
          backgroundImage: disabled ? 'none' : GRADIENTS[variant],
          backgroundSize: '220% auto',
          color: disabled ? fallbackColor : 'transparent',
          WebkitBackgroundClip: disabled ? 'border-box' : 'text',
          backgroundClip: disabled ? 'border-box' : 'text',
          animation: disabled
            ? 'none'
            : `wcrr-shiny-sweep ${animationDuration} linear infinite`,
        }}
      >
        {text}
      </span>
    </>
  );
};

export default ShinyText;
