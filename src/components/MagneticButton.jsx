import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../hooks/useGSAPAnimations';

/**
 * Proximity magnetic pull wrapper using GSAP `quickTo` spring physics.
 * Begins gently pulling toward the cursor when it approaches within `radius` px
 * outside the element's bounding box, then springs smoothly back on exit.
 * Disabled automatically on touch devices or when `prefers-reduced-motion` is enabled.
 */
export default function MagneticButton({
  as = 'button',
  children,
  strength = 0.32,
  radius = 72,
  className = '',
  innerClassName = '',
  ...props
}) {
  const ref = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const inner = innerRef.current;
    if (!el || prefersReducedMotion()) return undefined;

    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFinePointer) return undefined;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.42, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.42, ease: 'power3.out' });
    const innerXTo = inner
      ? gsap.quickTo(inner, 'x', { duration: 0.42, ease: 'power3.out' })
      : null;
    const innerYTo = inner
      ? gsap.quickTo(inner, 'y', { duration: 0.42, ease: 'power3.out' })
      : null;

    let isPulled = false;

    const handleWindowMove = (e) => {
      const rect = el.getBoundingClientRect();
      // Skip hidden or offscreen elements
      if (rect.width === 0 || rect.height === 0) return;

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distX = Math.max(0, Math.abs(dx) - rect.width / 2);
      const distY = Math.max(0, Math.abs(dy) - rect.height / 2);
      const edgeDist = Math.hypot(distX, distY);

      if (edgeDist < radius) {
        const pullFactor = 1 - edgeDist / radius;
        const damped = Math.max(0.28, pullFactor);
        xTo(dx * strength * damped);
        yTo(dy * strength * damped);
        if (innerXTo && innerYTo) {
          innerXTo(dx * strength * damped * 0.45);
          innerYTo(dy * strength * damped * 0.45);
        }
        isPulled = true;
      } else if (isPulled) {
        xTo(0);
        yTo(0);
        if (innerXTo && innerYTo) {
          innerXTo(0);
          innerYTo(0);
        }
        isPulled = false;
      }
    };

    const handleMouseLeaveWindow = () => {
      xTo(0);
      yTo(0);
      if (innerXTo && innerYTo) {
        innerXTo(0);
        innerYTo(0);
      }
      isPulled = false;
    };

    window.addEventListener('mousemove', handleWindowMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeaveWindow);

    return () => {
      window.removeEventListener('mousemove', handleWindowMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
    };
  }, [strength, radius]);

  const Component = as;

  return (
    <Component
      ref={ref}
      className={`inline-flex items-center justify-center will-change-transform ${className}`}
      {...props}
    >
      <span
        ref={innerRef}
        className={`inline-flex items-center justify-center gap-2 ${innerClassName}`}
      >
        {children}
      </span>
    </Component>
  );
}
