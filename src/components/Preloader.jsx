import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../hooks/useGSAPAnimations';

/**
 * Editorial GSAP preloader with percentage counter, AV monogram reveal,
 * and smooth vertical curtain exit into the Hero section.
 */
export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const progressBarRef = useRef(null);
  const logoRef = useRef(null);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    if (prefersReducedMotion()) {
      onComplete?.();
      return undefined;
    }

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        onComplete?.();
      },
    });

    tl.fromTo(
      logoRef.current,
      { y: 24, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.55, ease: 'power3.out' }
    )
      .to(
        counter,
        {
          val: 100,
          duration: 1.35,
          ease: 'power2.inOut',
          onUpdate: () => {
            const nextVal = Math.round(counter.val);
            setPercent(nextVal);
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${counter.val / 100})`;
            }
          },
        },
        '-=0.25'
      )
      .to(
        container.querySelectorAll('.preloader-fade'),
        {
          y: -24,
          autoAlpha: 0,
          duration: 0.4,
          stagger: 0.06,
          ease: 'power3.in',
        },
        '+=0.08'
      )
      .to(container, {
        yPercent: -100,
        duration: 0.75,
        ease: 'power4.inOut',
      });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#080808] px-6 py-8 sm:px-10 md:px-14"
      aria-label="Loading portfolio"
    >
      {/* Top strip */}
      <div className="preloader-fade flex items-center justify-between border-b border-white/10 pb-5">
        <span className="font-mono-label text-[11px] text-[#999999]">
          PORTFOLIO // 2026
        </span>
        <span className="flex items-center gap-2 font-mono-label text-[11px] text-[#B6FF00]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00] animate-pulse-dot" />
          INITIALIZING
        </span>
      </div>

      {/* Center monogram & identity */}
      <div className="flex flex-col items-center justify-center text-center">
        <div ref={logoRef} className="preloader-fade flex flex-col items-center gap-5 opacity-0">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-[#B6FF00]/40 bg-[#111111] shadow-[0_0_40px_rgba(182,255,0,0.12)] sm:h-24 sm:w-24">
            <span className="font-display text-3xl font-extrabold tracking-tight text-[#F5F5F5] sm:text-4xl">
              A<span className="text-[#B6FF00]">V</span>
            </span>
          </div>
          <div>
            <p className="font-display text-xl font-bold tracking-wide text-[#F5F5F5] sm:text-2xl">
              AMAN VERMA
            </p>
            <p className="mt-1 font-mono-label text-[11px] text-[#999999]">
              FULL STACK DEVELOPER
            </p>
          </div>
        </div>
      </div>

      {/* Bottom counter & progress line */}
      <div className="preloader-fade flex flex-col gap-4">
        <div className="flex items-end justify-between">
          <span className="font-mono-label text-[11px] text-[#999999]">
            React.js · Flutter · Machine Learning
          </span>
          <span className="font-display text-5xl font-bold leading-none tabular-nums text-[#B6FF00] sm:text-7xl">
            {String(percent).padStart(2, '0')}
            <span className="text-2xl text-[#F5F5F5]/60 sm:text-3xl">%</span>
          </span>
        </div>
        <div className="h-[2px] w-full overflow-hidden bg-white/10">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[#B6FF00]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </div>
  );
}
