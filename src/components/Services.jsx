import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BrainCircuit,
  Layers,
  Layout,
  Plug,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { services } from '../data/services';
import { prefersReducedMotion } from '../hooks/useGSAPAnimations';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  Layout,
  Layers,
  Smartphone,
  Plug,
  BrainCircuit,
  ShieldCheck,
};

/**
 * InStep-inspired sticky blur-to-clear spotlight Services section (`#ffffff`).
 * - Desktop (`>= 1024px`): Pure CSS `position: sticky` inside a tall scroll runway.
 *   Scrolling smoothly moves the sharp spotlight across services 01 → 06 while
 *   inactive cards softly blur and dim (`blur(1.6px)`, `opacity: 0.38`).
 * - Tablet/Mobile (`< 1024px`): Clean static responsive grid with all cards sharp.
 */
export default function Services() {
  const runwayRef = useRef(null);
  const progressRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState(null);

  useEffect(() => {
    const runway = runwayRef.current;
    if (!runway || prefersReducedMotion()) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const trigger = ScrollTrigger.create({
        trigger: runway,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleX(${p})`;
          }
          const idx = Math.min(services.length - 1, Math.floor(p * services.length));
          setActiveIndex(idx);
        },
      });

      return () => trigger.kill();
    });

    // Mobile & Tablet: card-by-card scroll reveal + live center spotlight as user scrolls!
    mm.add('(max-width: 1023px)', () => {
      const heading = runway.querySelector('[data-services-heading]');
      if (heading) {
        gsap.fromTo(
          heading,
          { autoAlpha: 0, y: 26 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: heading,
              start: 'top 92%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      const cards = runway.querySelectorAll('[data-service-card]');
      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { autoAlpha: 0, y: 32, scale: 0.96 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.58,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        ScrollTrigger.create({
          trigger: card,
          start: 'top 62%',
          end: 'bottom 38%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });

      return () => {};
    });

    return () => mm.revert();
  }, []);

  const currentFocus = hoverIndex !== null ? hoverIndex : activeIndex;

  return (
    <section id="services" ref={runwayRef} className="surface-white relative lg:min-h-[220vh]">
      <div className="px-6 py-16 sm:px-10 lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:px-14 lg:py-16">
        <div className="mx-auto w-full max-w-[1140px]">
          {/* Section header + live InStep-style 01/06 indicator */}
          <div data-services-heading className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <h2 className="relative mb-2 inline-block pb-4 font-heading text-[2.15rem] font-bold text-[#050d18]">
                  Services
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[3px] w-[50px] rounded-full bg-gradient-to-r from-[#149ddd] to-[#38bdf8]"
                  />
                </h2>
                <span className="ip-card-subtle inline-flex items-center rounded-full px-3 py-1 font-nav text-xs font-bold tabular-nums text-[#050d18] lg:hidden">
                  <span className="text-[#149ddd]">
                    {String(currentFocus + 1).padStart(2, '0')}
                  </span>
                  &nbsp;/ {String(services.length).padStart(2, '0')}
                </span>
              </div>
              <p className="max-w-xl text-base leading-relaxed text-[#272829]">
                Practical software engineering services backed directly by my hands-on technical
                experience across web, mobile, API integration, ML, and QA testing.
              </p>
            </div>

            <div className="hidden items-center gap-4 lg:flex">
              <span className="font-heading text-sm font-bold tabular-nums text-[#050d18]">
                <span className="text-[#149ddd]">
                  {String(currentFocus + 1).padStart(2, '0')}
                </span>{' '}
                / {String(services.length).padStart(2, '0')}
              </span>
              <div className="h-[3px] w-28 overflow-hidden rounded-full bg-[#050d18]/10">
                <div
                  ref={progressRef}
                  className="h-full w-full origin-left rounded-full bg-[#149ddd]"
                  style={{ transform: 'scaleX(0)' }}
                />
              </div>
            </div>
          </div>

          {/* 3×2 Spotlight Grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => {
              const Icon = ICON_MAP[service.icon] || Layers;
              const isActive = idx === currentFocus;

              return (
                <article
                  key={service.id}
                  data-service-card
                  onMouseEnter={() => setHoverIndex(idx)}
                  onMouseLeave={() => setHoverIndex(null)}
                  onClick={() => setActiveIndex(idx)}
                  className={`spotlight-card group cursor-pointer rounded-lg border bg-white p-6 ${
                    isActive
                      ? 'is-active'
                      : 'is-dim border-[#050d18]/10'
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div
                      className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isActive
                          ? 'border-[#149ddd] bg-[#149ddd] text-white'
                          : 'border-[#149ddd]/40 bg-[#f4fafd] text-[#149ddd]'
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span
                      className={`font-nav text-xs font-bold tabular-nums ${
                        isActive ? 'text-[#149ddd]' : 'text-[#5f6672]'
                      }`}
                    >
                      {service.index}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-[#050d18]">
                    {service.title}
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-[15px] leading-relaxed text-[#5f6672]">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#149ddd]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
