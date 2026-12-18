import React from 'react';

/**
 * Subtle stepped film-grain overlay respecting prefers-reduced-motion.
 */
export const GrainOverlay: React.FC = () => {
  return (
    <div
      className="grain"
      aria-hidden="true"
      style={{
        zIndex: 99,
        opacity: 0.14,
      }}
    />
  );
};

export default GrainOverlay;
