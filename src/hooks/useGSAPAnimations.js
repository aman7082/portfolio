import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Returns true if the user has requested reduced motion.
 */
export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Reusable GSAP ScrollTrigger hook that scopes animations to a section ref,
 * respects `prefers-reduced-motion`, and cleans up all triggers automatically.
 */
export function useGSAPSection(scopeRef, setupFn, deps = []) {
  useEffect(() => {
    const el = scopeRef?.current;
    if (!el) return undefined;

    if (prefersReducedMotion()) {
      el.querySelectorAll(
        '[data-reveal], [data-stagger-item], [data-clip-reveal], [data-pop-icon]'
      ).forEach((node) => {
        node.style.opacity = '1';
        node.style.transform = 'none';
        node.style.clipPath = 'none';
      });
      return undefined;
    }

    const ctx = gsap.context(() => {
      if (typeof setupFn === 'function') {
        setupFn(gsap, ScrollTrigger, el);
      }
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/**
 * Registers rich, clearly noticeable scroll-driven GSAP ScrollTrigger animations:
 * - `.section-title` — slide-up + blue underline bar draw synced to scroll
 * - `[data-reveal]` — snappy slide/fade that replays cleanly when scrolling back up
 * - `[data-stagger-group]` + `[data-stagger-item]` — wave card stagger reveal + replay
 * - `[data-clip-reveal]` — editorial image wipe reveal
 * - `[data-pop-icon]` — crisp `back.out` pop-in on icons
 * - `[data-parallax-img]` — continuous scroll-scrubbed depth parallax
 * - `[data-scrub-shift]` — continuous scroll-scrubbed gentle elevation drift
 */
export function registerDefaultReveals(gsapInstance, el) {
  // Section title reveal + animated blue underline bar draw
  el.querySelectorAll('.section-title').forEach((title) => {
    const heading = title.querySelector('h2');
    gsapInstance.fromTo(
      title,
      { autoAlpha: 0, y: 38 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: title,
          start: 'top 92%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    if (heading) {
      gsapInstance.fromTo(
        heading,
        { '--bar-scale': 0 },
        {
          '--bar-scale': 1,
          duration: 0.7,
          delay: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: title,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }
  });

  // Individual reveals (replay smoothly on scroll up/down)
  el.querySelectorAll('[data-reveal]:not(.section-title)').forEach((node) => {
    const yOffset = Number(node.getAttribute('data-reveal-y') || 36);
    const xOffset = Number(node.getAttribute('data-reveal-x') || 0);
    const delay = Number(node.getAttribute('data-reveal-delay') || 0);

    gsapInstance.fromTo(
      node,
      { autoAlpha: 0, y: yOffset, x: xOffset },
      {
        autoAlpha: 1,
        y: 0,
        x: 0,
        duration: 0.68,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: node,
          start: 'top 92%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });

  // Staggered card / list waves (replay smoothly)
  el.querySelectorAll('[data-stagger-group]').forEach((group) => {
    const items = group.querySelectorAll('[data-stagger-item]');
    if (!items.length) return;

    gsapInstance.fromTo(
      items,
      { autoAlpha: 0, y: 42, scale: 0.94 },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: group,
          start: 'top 89%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });

  // Editorial clip-path image wipe reveal
  el.querySelectorAll('[data-clip-reveal]').forEach((node) => {
    gsapInstance.fromTo(
      node,
      { clipPath: 'inset(18% 0% 0% 0%)', autoAlpha: 0.25, scale: 1.06 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        autoAlpha: 1,
        scale: 1,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: node,
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });

  // Crisp icon pop-in
  el.querySelectorAll('[data-pop-icon]').forEach((icon) => {
    gsapInstance.fromTo(
      icon,
      { scale: 0.5, autoAlpha: 0, rotate: -10 },
      {
        scale: 1,
        autoAlpha: 1,
        rotate: 0,
        duration: 0.55,
        ease: 'back.out(1.8)',
        scrollTrigger: {
          trigger: icon,
          start: 'top 92%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });

  // Continuous scroll-scrubbed depth parallax on images
  el.querySelectorAll('[data-parallax-img]').forEach((img) => {
    gsapInstance.fromTo(
      img,
      { yPercent: -6, scale: 1.06 },
      {
        yPercent: 6,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: img.parentElement || img,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      }
    );
  });

  // Subtle continuous scroll-scrubbed vertical float on key cards/blocks
  el.querySelectorAll('[data-scrub-shift]').forEach((node) => {
    const distance = Number(node.getAttribute('data-scrub-shift') || 24);
    gsapInstance.fromTo(
      node,
      { y: distance },
      {
        y: -distance,
        ease: 'none',
        scrollTrigger: {
          trigger: node,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.65,
        },
      }
    );
  });
}
