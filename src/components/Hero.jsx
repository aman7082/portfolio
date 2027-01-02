import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { scrollToSection } from '../hooks/useLenis';
import { prefersReducedMotion } from '../hooks/useGSAPAnimations';
import MagneticButton from './MagneticButton';
import { MorphStatusIcon } from './MorphStatusIcon';

gsap.registerPlugin(ScrollTrigger);

/**
 * Clean editorial Hero section with:
 * - Layered beveled surface (`.surface-hero`, zero flat fill)
 * - Conic border-beam + glass shimmer sweep primary CTA with loading -> emerald checkmark morph
 * - Proximity magnetic pull physics + 3D tactile press compression + arrow micro-slide on CTAs
 * - Organic curved blob-masked studio developer portrait with GSAP ScrollTrigger parallax
 */
export default function Hero({ heroImage }) {
  const heroRef = useRef(null);
  const blobWrapRef = useRef(null);
  const photoRef = useRef(null);
  const scrollBtnRef = useRef(null);
  const roles = siteConfig.heroTypedRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [primaryState, setPrimaryState] = useState('idle');

  // Smooth GSAP entrance + ScrollTrigger parallax depth
  useEffect(() => {
    const el = heroRef.current;
    if (!el || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('[data-hero-item]'),
        { autoAlpha: 0, y: 26 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.78,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        }
      );

      if (blobWrapRef.current) {
        gsap.fromTo(
          blobWrapRef.current,
          { autoAlpha: 0, scale: 0.94, x: 24 },
          {
            autoAlpha: 1,
            scale: 1,
            x: 0,
            duration: 0.95,
            delay: 0.12,
            ease: 'power3.out',
            clearProps: 'opacity,visibility',
          }
        );

        gsap.to(blobWrapRef.current, {
          y: 36,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }

      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { scale: 1.07 },
          {
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      }

      if (scrollBtnRef.current) {
        gsap.to(scrollBtnRef.current, {
          y: 6,
          duration: 1.35,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, el);

    return () => ctx.revert();
  }, []);

  // Typewriter loop matching iPortfolio's typing subtitle
  useEffect(() => {
    if (prefersReducedMotion()) {
      setDisplayText(roles[0]);
      return undefined;
    }

    const currentWord = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayText === currentWord) {
      timeout = setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const nextLength = displayText.length + (isDeleting ? -1 : 1);
      timeout = setTimeout(
        () => setDisplayText(currentWord.slice(0, nextLength)),
        isDeleting ? 42 : 78
      );
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex, roles]);

  // Morph loading -> emerald checkmark on Hero primary CTA click
  const handleViewWork = (e) => {
    e.preventDefault();
    if (primaryState === 'loading') return;

    setPrimaryState('loading');
    setTimeout(() => {
      setPrimaryState('success');
      scrollToSection('#portfolio');
      setTimeout(() => setPrimaryState('idle'), 1400);
    }, 460);
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="surface-hero relative flex min-h-screen w-full items-center overflow-hidden px-5 pb-14 pt-20 sm:px-10 sm:py-20 lg:px-14"
    >
      {/* Inline SVG clipPath definition for the organic curved portrait mask */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id="heroOrganicBlob" clipPathUnits="objectBoundingBox">
            <path d="M0.49,0.02 C0.72,-0.02 0.91,0.08 0.97,0.28 C1.02,0.46 1.01,0.68 0.90,0.83 C0.78,0.98 0.56,1.02 0.34,0.98 C0.14,0.95 0.01,0.82 0.00,0.63 C-0.01,0.43 0.07,0.24 0.22,0.12 C0.31,0.05 0.39,0.03 0.49,0.02 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Subtle ambient decorative glow behind the blob */}
      <div
        className="pointer-events-none absolute -right-24 top-1/2 hidden h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[#149ddd]/[0.09] blur-[95px] lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Typography */}
        <div className="order-2 lg:order-1 lg:col-span-6">
          <div data-hero-item className="mb-4">
            <span className="ip-card-subtle inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#149ddd]">
              <Sparkles className="h-3.5 w-3.5" />
              {siteConfig.heroLabel}
            </span>
          </div>

          <h1
            data-hero-item
            className="font-heading text-[clamp(2.5rem,5.4vw,4.35rem)] font-bold leading-[1.06] tracking-tight text-[#050d18]"
          >
            {siteConfig.name}
          </h1>

          <p
            data-hero-item
            className="mt-4 font-heading text-2xl font-medium text-[#272829] sm:text-[28px]"
          >
            I&apos;m{' '}
            <span className="border-b-[3px] border-[#149ddd] pb-0.5 font-semibold text-[#149ddd]">
              {displayText}
            </span>
            <span className="typed-cursor" aria-hidden="true">
              |
            </span>
          </p>

          <p
            data-hero-item
            className="mt-6 max-w-lg text-base leading-relaxed text-[#5f6672] sm:text-[17px]"
          >
            {siteConfig.heroDescription}
          </p>

          <div data-hero-item className="mt-8 flex flex-wrap items-center gap-4">
            {/* Primary Hero CTA: Proximity Magnetic + Conic Border Beam + Glass Shimmer + Emerald Morph */}
            <MagneticButton as="div" strength={0.28} radius={76} className="inline-flex">
              <div className="conic-beam">
                <button
                  type="button"
                  onClick={handleViewWork}
                  className={`group glass-shimmer glass-shimmer-auto btn-tactile inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-all ${
                    primaryState === 'success'
                      ? 'btn-tactile-emerald'
                      : 'conic-beam-inner'
                  }`}
                >
                  <MorphStatusIcon
                    state={primaryState}
                    idleIcon={<span className="h-2 w-2 rounded-full bg-[#38bdf8] shadow-[0_0_8px_#38bdf8]" />}
                    size={16}
                  />
                  <span>
                    {primaryState === 'loading'
                      ? 'Opening Work...'
                      : primaryState === 'success'
                        ? 'Scroll Active!'
                        : 'View My Work'}
                  </span>
                  {primaryState === 'idle' && (
                    <ArrowRight className="arrow-slide h-4 w-4 text-[#38bdf8]" />
                  )}
                </button>
              </div>
            </MagneticButton>

            {/* Secondary Hero CTA: Proximity Magnetic + Beveled Glass + Shimmer + Arrow Slide */}
            <MagneticButton
              as="a"
              strength={0.26}
              radius={68}
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
              className="group glass-shimmer btn-tactile btn-tactile-light rounded-full px-7 py-3.5 text-sm font-semibold text-[#050d18] transition-colors duration-250 hover:border-[#149ddd]/55 hover:text-[#149ddd]"
            >
              <span>Let&apos;s Connect</span>
              <ArrowRight className="arrow-slide h-4 w-4 text-[#149ddd]" />
            </MagneticButton>
          </div>
        </div>

        {/* Right Organic Curved Blob-Masked Studio Portrait */}
        {heroImage && (
          <div
            ref={blobWrapRef}
            className="order-1 flex justify-center lg:order-2 lg:col-span-6 lg:justify-end"
          >
            <div className="relative w-full max-w-[310px] sm:max-w-[420px] lg:max-w-[540px]">
              {/* Soft subtle offset shadow silhouette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full bg-gradient-to-br from-[#149ddd]/20 to-[#10b981]/12"
                style={{ clipPath: 'url(#heroOrganicBlob)' }}
              />
              {/* Organic Masked Portrait Container */}
              <div
                className="relative aspect-[1/0.92] w-full overflow-hidden bg-gradient-to-br from-[#ece8e1] to-[#dce4ec]"
                style={{ clipPath: 'url(#heroOrganicBlob)' }}
              >
                <img
                  ref={photoRef}
                  src={heroImage}
                  alt={`${siteConfig.name} working at a modern studio desk with laptop`}
                  className="h-full w-full object-cover object-[center_18%] will-change-transform"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Subtle animated scroll indicator */}
      <button
        ref={scrollBtnRef}
        type="button"
        onClick={() => scrollToSection('#about')}
        aria-label="Scroll down to About section"
        className="group absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-[#050d18]/10 bg-white/70 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[#5f6672] shadow-[inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-md transition-colors hover:border-[#149ddd]/40 hover:text-[#149ddd] lg:inline-flex"
      >
        <span>Scroll</span>
        <ArrowDown className="arrow-slide h-4 w-4" />
      </button>
    </section>
  );
}
