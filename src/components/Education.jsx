import React, { useRef } from 'react';
import { Calendar, GraduationCap } from 'lucide-react';
import { education } from '../data/education';
import { useGSAPSection, registerDefaultReveals } from '../hooks/useGSAPAnimations';

/**
 * Minimal editorial Education section highlighting Aman Verma's academic degrees.
 */
export default function Education() {
  const sectionRef = useRef(null);

  useGSAPSection(sectionRef, (gsap, ScrollTrigger, el) => {
    registerDefaultReveals(gsap, el);
  });

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#080808] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div data-reveal className="mb-6 flex items-center gap-3">
          <span className="font-mono-label text-[11px] text-[#B6FF00]">05</span>
          <span className="h-[1px] w-10 bg-white/15" />
          <span className="font-mono-label text-[11px] text-[#999999]">Education</span>
        </div>

        <h2
          data-reveal
          className="font-display text-[clamp(2.1rem,4.5vw,4rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#F5F5F5]"
        >
          Academic <span className="text-[#B6FF00]">Foundation.</span>
        </h2>

        <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {education.map((item, idx) => (
            <article
              key={item.id}
              data-reveal
              data-reveal-delay={idx * 0.08}
              className="group grid grid-cols-1 gap-6 py-9 transition-colors duration-300 hover:bg-[#111111]/60 md:grid-cols-12 md:items-center md:px-6"
            >
              <div className="flex items-center gap-4 md:col-span-2">
                <span className="font-mono-label text-xs text-[#B6FF00]">{item.index}</span>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#111111] text-[#B6FF00] transition-colors group-hover:border-[#B6FF00]/50">
                  <GraduationCap className="h-5 w-5" />
                </div>
              </div>

              <div className="md:col-span-6">
                <span className="font-mono-label text-[10px] text-[#999999]">
                  {item.level}
                </span>
                <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#F5F5F5] transition-colors group-hover:text-[#B6FF00] sm:text-3xl">
                  {item.degree}
                </h3>
                <p className="mt-1.5 text-base text-[#999999]">{item.institution}</p>
              </div>

              <div className="flex md:col-span-4 md:justify-end">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111111] px-4 py-2 font-mono text-xs text-[#F5F5F5]">
                  <Calendar className="h-3.5 w-3.5 text-[#B6FF00]" />
                  {item.duration}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
