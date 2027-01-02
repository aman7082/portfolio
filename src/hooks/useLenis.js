import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// Prevent jarring ScrollTrigger jumps when mobile browser address bar expands/collapses
ScrollTrigger.config({ ignoreMobileResize: true });

const smoothEase = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

/**
 * Initializes silky Lenis smooth momentum scrolling synchronized tightly with
 * GSAP ScrollTrigger across desktop, touchscreen laptops, tablets, and mobile.
 * Respects `prefers-reduced-motion` and cleans up cleanly on unmount.
 */
export function useLenis(isReady = true) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.08,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      syncTouch: true,
      syncTouchLerp: 0.085,
      touchMultiplier: 1.35,
      autoRaf: false,
    });

    lenisRef.current = lenis;
    window.__lenis = lenis;

    const handleScroll = () => ScrollTrigger.update();
    lenis.on('scroll', handleScroll);

    const rafCallback = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    // Keep ScrollTrigger positions synced after fonts/images settle
    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);

    if (!isReady) {
      lenis.stop();
    } else {
      lenis.start();
    }

    return () => {
      window.removeEventListener('load', handleLoad);
      gsap.ticker.remove(rafCallback);
      lenis.off('scroll', handleScroll);
      lenis.destroy();
      lenisRef.current = null;
      if (window.__lenis === lenis) {
        delete window.__lenis;
      }
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (isReady) {
      lenis.start();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    } else {
      lenis.stop();
    }
  }, [isReady]);

  return lenisRef;
}

/**
 * Smoothly glides to a section anchor using Lenis exponential ease-out.
 */
export function scrollToSection(href) {
  if (!href) return;

  if (href === '#top' || href === '#home' || href === '#hero') {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.3, easing: smoothEase });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return;
  }

  const target = document.querySelector(href);
  if (!target) return;

  if (window.__lenis) {
    window.__lenis.scrollTo(target, { offset: 0, duration: 1.3, easing: smoothEase });
  } else {
    const y = target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
}
