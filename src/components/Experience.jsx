import React, { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { experiences } from '../data/experience';
import { education } from '../data/education';
import { siteConfig } from '../data/siteConfig';
import { useGSAPSection, registerDefaultReveals } from '../hooks/useGSAPAnimations';

/**
 * iPortfolio 2-column Resume section enhanced with InStep-style sticky left column,
 * continuously scrubbed vertical `#149ddd` progress rail, and active step counter (`01 / 03`).
 */
export default function Experience() {
  const sectionRef = useRef(null);
  const railFillRef = useRef(null);
  const expColumnRef = useRef(null);
  const [activeExpIdx, setActiveExpIdx] = useState(0);

  useGSAPSection(sectionRef, (gsap, ScrollTrigger, el) => {
    registerDefaultReveals(gsap, el);

    // Continuous scrubbed vertical rail drawing through Experience column
    if (railFillRef.current && expColumnRef.current) {
      gsap.fromTo(
        railFillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: expColumnRef.current,
            start: 'top 65%',
            end: 'bottom 55%',
            scrub: 0.45,
          },
        }
      );
    }

    // Track active experience entry as user scrolls
    const expItems = el.querySelectorAll('[data-exp-step]');
    expItems.forEach((item, idx) => {
      ScrollTrigger.create({
        trigger: item,
        start: 'top 60%',
        end: 'bottom 40%',
        onEnter: () => setActiveExpIdx(idx),
        onEnterBack: () => setActiveExpIdx(idx),
      });
    });

    // Slide-in reveal on each resume timeline item
    el.querySelectorAll('.resume-item').forEach((item) => {
      gsap.fromTo(
        item,
        { autoAlpha: 0, x: -28 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });
  });

  return (
    <section id="resume" ref={sectionRef} className="surface-white px-6 py-16 sm:px-10 lg:px-14 lg:py-20">
      <div className="mx-auto max-w-[1140px]">
        <div data-reveal className="section-title mb-10">
          <h2>Resume</h2>
          <p className="text-base leading-relaxed text-[#272829]">
            A concise overview of my academic background, full-time software engineering role,
            and internship experiences across web, mobile, and Machine Learning.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Sticky Left Column: Summary + Education + Live Step Counter */}
          <div className="lg:sticky lg:top-10 lg:col-span-5">
            <div data-reveal>
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-heading text-[26px] font-bold text-[#050d18]">
                  Summary
                </h3>
                <span className="ip-card-subtle inline-flex rounded-full px-3 py-1 font-nav text-[11px] font-bold tabular-nums text-[#149ddd]">
                  {String(activeExpIdx + 1).padStart(2, '0')} /{' '}
                  {String(experiences.length).padStart(2, '0')}
                </span>
              </div>

              <div className="resume-item">
                <h4 className="font-heading text-lg font-bold uppercase tracking-wide text-[#050d18]">
                  {siteConfig.name}
                </h4>
                <p className="mt-2 text-[14.5px] italic leading-relaxed text-[#5f6672]">
                  Full Stack Developer with nearly one year of professional experience contributing
                  to real-world web and mobile applications using React.js, JavaScript, Flutter,
                  Dart, RESTful APIs, databases, and Machine Learning model training.
                </p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14.5px] text-[#272829]">
                  <li>{siteConfig.location}</li>
                  <li>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-[#149ddd] hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#149ddd] hover:underline"
                    >
                      github.com/{siteConfig.githubUsername}
                    </a>
                  </li>
                </ul>
              </div>

              <h3 className="mb-5 mt-10 font-heading text-[26px] font-bold text-[#050d18]">
                Education
              </h3>
              <div>
                {education.map((edu) => (
                  <div key={edu.id} className="resume-item">
                    <h4 className="font-heading text-[17px] font-bold uppercase tracking-wide text-[#050d18]">
                      {edu.degree}
                    </h4>
                    <h5 className="mt-2 inline-block bg-[#f4fafd] px-3 py-1 font-heading text-[13px] font-semibold text-[#050d18]">
                      {edu.duration}
                    </h5>
                    <p className="mt-2 text-[15px] italic text-[#5f6672]">
                      {edu.institution}
                    </p>
                    <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#149ddd]">
                      {edu.level}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Experience with Continuous Scrubbed Vertical Progress Rail */}
          <div ref={expColumnRef} className="lg:col-span-7">
            <h3 data-reveal className="mb-5 font-heading text-[26px] font-bold text-[#050d18]">
              Professional Experience
            </h3>

            <div className="relative pl-6">
              {/* Base muted rail */}
              <div
                className="pointer-events-none absolute bottom-3 left-[3px] top-2 w-[3px] rounded-full bg-[#050d18]/10"
                aria-hidden="true"
              />
              {/* Scrubbed glowing blue progress rail */}
              <div
                ref={railFillRef}
                className="pointer-events-none absolute bottom-3 left-[3px] top-2 w-[3px] origin-top rounded-full bg-[#149ddd] shadow-[0_0_10px_rgba(20,157,221,0.45)]"
                aria-hidden="true"
                style={{ transform: 'scaleY(0)' }}
              />

              <div className="space-y-8">
                {experiences.map((exp, idx) => {
                  const isActive = idx === activeExpIdx;
                  return (
                    <article
                      key={exp.id}
                      data-exp-step={idx}
                      className={`bevel-card relative p-6 transition-all duration-350 ${
                        isActive
                          ? '!border-[#149ddd]/55 opacity-100 !shadow-[inset_0_1px_0_#fff,0_16px_36px_-10px_rgba(20,157,221,0.18)]'
                          : 'opacity-75 lg:opacity-55'
                      }`}
                    >
                      {/* Timeline Marker Node */}
                      <span
                        className={`absolute -left-[29px] top-7 h-4 w-4 rounded-full border-2 transition-all duration-300 ${
                          isActive
                            ? 'scale-110 border-[#149ddd] bg-[#149ddd] shadow-[0_0_12px_rgba(20,157,221,0.5)]'
                            : 'border-[#149ddd] bg-white'
                        }`}
                        aria-hidden="true"
                      />

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-nav text-xs font-bold text-[#149ddd]">
                          {exp.index}
                        </span>
                        <h4 className="font-heading text-[18px] font-bold uppercase tracking-wide text-[#050d18]">
                          {exp.role}
                        </h4>
                        {exp.badge === 'Current' && (
                          <span className="rounded-full bg-[#149ddd] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                            Current
                          </span>
                        )}
                      </div>

                      <h5 className="mt-2 inline-block bg-[#f4fafd] px-3 py-1 font-heading text-[13px] font-semibold text-[#050d18]">
                        {exp.duration}
                      </h5>

                      <div className="mt-2 flex flex-wrap items-center gap-3 text-[15px] italic text-[#5f6672]">
                        <span>
                          {exp.company} · {exp.location}
                        </span>
                        {exp.website && (
                          <a
                            href={exp.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-xs font-medium not-italic text-[#149ddd] hover:underline"
                          >
                            {exp.website.replace(/^https?:\/\//, '')}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </div>

                      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-[#272829]">
                        {exp.responsibilities.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
