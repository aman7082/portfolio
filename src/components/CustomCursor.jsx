import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../hooks/useGSAPAnimations';

/**
 * Desktop-only custom cursor with smooth GSAP tracking and contextual hover labels.
 * Disabled automatically on touch devices or when `prefers-reduced-motion` is enabled.
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('');
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFinePointer || prefersReducedMotion()) {
      return undefined;
    }

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    return () => {
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.36, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.36, ease: 'power3.out' });

    let isVisible = false;

    const handleMouseMove = (e) => {
      if (!isVisible) {
        gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
        gsap.to([dot, ring], { autoAlpha: 1, duration: 0.25 });
        isVisible = true;
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      const labelEl = target.closest('[data-cursor-label]');
      if (labelEl) {
        setCursorLabel(labelEl.getAttribute('data-cursor-label') || '');
        setIsHovering(true);
        return;
      }

      const interactive = target.closest('a, button, [role="button"], input, textarea, select');
      if (interactive) {
        setCursorLabel('');
        setIsHovering(true);
      } else {
        setCursorLabel('');
        setIsHovering(false);
      }
    };

    const handleMouseLeave = () => {
      gsap.to([dot, ring], { autoAlpha: 0, duration: 0.2 });
      isVisible = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block" aria-hidden="true">
      {/* Inner neon dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B6FF00] opacity-0 transition-[width,height,background-color] duration-200 ${
          cursorLabel ? 'h-0 w-0' : isHovering ? 'h-2 w-2' : 'h-1.5 w-1.5'
        }`}
      />
      {/* Outer ring / contextual badge */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full opacity-0 transition-[width,height,background-color,border-color] duration-300 ${
          cursorLabel
            ? 'h-20 w-20 border border-[#B6FF00] bg-[#B6FF00]/95 text-[#080808] shadow-[0_0_24px_rgba(182,255,0,0.3)]'
            : isHovering
              ? 'h-12 w-12 border border-[#B6FF00]/75 bg-[#B6FF00]/10'
              : 'h-8 w-8 border border-white/30 bg-transparent'
        }`}
      >
        {cursorLabel && (
          <span className="font-mono-label text-[10px] font-semibold tracking-[0.14em]">
            {cursorLabel}
          </span>
        )}
      </div>
    </div>
  );
}
