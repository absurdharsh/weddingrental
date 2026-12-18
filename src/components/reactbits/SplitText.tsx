'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface SplitTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  splitType?: 'chars' | 'words';
  delay?: number;
  duration?: number;
  stagger?: number;
  ease?: string;
  fromY?: number;
  scrollTrigger?: boolean;
  onAnimationComplete?: () => void;
}

export const SplitText: React.FC<SplitTextProps> = ({
  text,
  className = '',
  as: Component = 'span',
  splitType = 'chars',
  delay = 0,
  duration = 0.75,
  stagger = 0.028,
  ease = 'power3.out',
  fromY = 28,
  scrollTrigger = false,
  onAnimationComplete,
}) => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const targets = container.querySelectorAll<HTMLElement>('[data-split-unit]');
      if (!targets.length) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) {
        gsap.set(targets, { opacity: 1, y: 0 });
        onAnimationComplete?.();
        return;
      }

      gsap.fromTo(
        targets,
        {
          opacity: 0,
          y: fromY,
        },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          stagger,
          ease,
          clearProps: 'transform',
          ...(scrollTrigger
            ? {
                scrollTrigger: {
                  trigger: container,
                  start: 'top 88%',
                  once: true,
                },
              }
            : {}),
          onComplete: onAnimationComplete,
        }
      );
    },
    { scope: containerRef, dependencies: [text, splitType, scrollTrigger] }
  );

  const units =
    splitType === 'words'
      ? text.split(' ').map((word, index, arr) => ({
          key: `w-${index}`,
          content: index < arr.length - 1 ? `${word}\u00A0` : word,
        }))
      : Array.from(text).map((char, index) => ({
          key: `c-${index}`,
          content: char === ' ' ? '\u00A0' : char,
        }));

  return (
    <Component
      ref={containerRef as React.RefObject<never>}
      className={className}
      aria-label={text}
      style={{ display: 'inline-block' }}
    >
      {units.map((unit) => (
        <span
          key={unit.key}
          data-split-unit=""
          aria-hidden="true"
          style={{
            display: 'inline-block',
            willChange: 'transform, opacity',
          }}
        >
          {unit.content}
        </span>
      ))}
    </Component>
  );
};

export default SplitText;
