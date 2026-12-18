import React from 'react';

interface OrbitRingsOverlayProps {
  visible: boolean;
  isFlipped?: boolean;
}

/**
 * Hand-drawn-style organic gold (#D4AF37) orbiting rings revealed
 * when hovering over the centered active car on the 3D shelf.
 */
export const OrbitRingsOverlay: React.FC<OrbitRingsOverlayProps> = ({
  visible,
  isFlipped = false,
}) => {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 4,
        opacity: visible ? 1 : 0,
        transform: `scale(${visible ? (isFlipped ? 0.94 : 1) : 0.9})`,
        transition:
          'opacity 420ms cubic-bezier(0.32, 0.72, 0, 1), transform 520ms cubic-bezier(0.32, 0.72, 0, 1)',
      }}
    >
      <svg
        viewBox="0 0 600 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: 'min(74vw, 660px)',
          height: 'auto',
          overflow: 'visible',
          filter: 'drop-shadow(0 0 12px rgba(212, 175, 55, 0.22))',
        }}
      >
        <style>{`
          @keyframes wcrrOrbitCw {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes wcrrOrbitCcw {
            from { transform: rotate(0deg); }
            to { transform: rotate(-360deg); }
          }
          .wcrr-ring-cw {
            transform-origin: 300px 210px;
            animation: wcrrOrbitCw 26s linear infinite;
          }
          .wcrr-ring-ccw {
            transform-origin: 300px 210px;
            animation: wcrrOrbitCcw 34s linear infinite;
          }
          @media (prefers-reduced-motion: reduce) {
            .wcrr-ring-cw, .wcrr-ring-ccw {
              animation: none;
            }
          }
        `}</style>

        {/* Primary organic gold loop */}
        <g className="wcrr-ring-cw">
          <path
            d="M 304 28
               C 424 24, 548 82, 566 196
               C 582 298, 488 386, 318 394
               C 162 402, 42 332, 34 218
               C 26 106, 166 32, 304 28 Z"
            stroke="#D4AF37"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeOpacity="0.92"
          />
        </g>

        {/* Secondary counter-rotating offset loop */}
        <g className="wcrr-ring-ccw">
          <path
            d="M 292 38
               C 438 30, 560 110, 556 214
               C 552 324, 434 396, 286 386
               C 146 376, 36 300, 44 198
               C 52 98, 172 44, 292 38 Z"
            stroke="#EBD27B"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeOpacity="0.72"
            strokeDasharray="240 16 140 12 310 18"
          />
        </g>

        {/* Subtle outer hairline shimmer arc */}
        <g className="wcrr-ring-cw" style={{ animationDuration: '46s' }}>
          <path
            d="M 312 18
               C 456 20, 574 102, 578 212
               C 582 326, 464 404, 300 404
               C 142 404, 22 320, 22 208
               C 22 98, 168 16, 312 18 Z"
            stroke="#D4AF37"
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeOpacity="0.4"
            strokeDasharray="110 28 220 34"
          />
        </g>
      </svg>
    </div>
  );
};
