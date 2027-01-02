import React, { useRef } from 'react';
import { Award, GraduationCap, Sparkles } from 'lucide-react';
import { achievements } from '../data/achievements';
import { useGSAPSection, registerDefaultReveals } from '../hooks/useGSAPAnimations';

const ICON_MAP = {
  Award,
  GraduationCap,
  Sparkles,
};

/**
 * Verified Certifications & Achievements section styled as elevated white cards
 * on iPortfolio's `#f4fafd` background (replacing the template's dummy Testimonials).
 */
export default function Achievements() {
  const sectionRef = useRef(null);

  useGSAPSection(sectionRef, (gsap, ScrollTrigger, el) => {
    registerDefaultReveals(gsap, el);
  });

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="surface-sky px-6 py-16 sm:px-10 lg:px-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1140px]">
        <div data-reveal className="section-title mb-10">
          <h2>Achievements &amp; Recognition</h2>
          <p className="text-base leading-relaxed text-[#272829]">
            Verified academic honors, coding badges, and workplace recognition earned through
            consistent learning and execution.
          </p>
        </div>

        <div data-stagger-group className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {achievements.map((item) => {
            const Icon = ICON_MAP[item.icon] || Award;
            return (
              <article
                key={item.id}
                data-stagger-item
                className="ip-card flex flex-col justify-between p-6 text-center transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  <div
                    data-pop-icon
                    className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-4 border-[#149ddd]/15 bg-[#f4fafd] text-[#149ddd]"
                  >
                    <Icon className="h-7 w-7" />
                  </div>
                  <span className="inline-block rounded-full bg-[#149ddd]/10 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#149ddd]">
                    {item.category}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-[#050d18]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5f6672]">
                    {item.description}
                  </p>
                </div>

                <p className="mt-5 border-t border-[#050d18]/8 pt-4 font-heading text-xs font-bold uppercase tracking-wider text-[#050d18]">
                  {item.issuer}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
