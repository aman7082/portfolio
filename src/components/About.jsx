import React, { useRef } from 'react';
import {
  Award,
  Briefcase,
  ChevronRight,
  FolderKanban,
  Layers,
  User,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useGSAPSection, registerDefaultReveals } from '../hooks/useGSAPAnimations';

const STAT_ICONS = {
  Briefcase,
  Award,
  FolderKanban,
  Layers,
};

/**
 * Classic iPortfolio About + 4-column Stats section on pure `#ffffff`.
 */
export default function About({ profileImage }) {
  const sectionRef = useRef(null);

  useGSAPSection(sectionRef, (gsap, ScrollTrigger, el) => {
    registerDefaultReveals(gsap, el);

    const counterNodes = el.querySelectorAll('[data-counter-target]');
    counterNodes.forEach((node, idx) => {
      const target = Number(node.getAttribute('data-counter-target') || 0);
      const prefix = node.getAttribute('data-counter-prefix') || '';
      const suffix = node.getAttribute('data-counter-suffix') || '';
      const state = { value: 0 };

      gsap.to(state, {
        value: target,
        duration: 1.25,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: node,
          start: 'top 90%',
          once: true,
        },
        onUpdate: () => {
          node.textContent = `${prefix}${Math.round(state.value)}${suffix}`;
        },
      });

      // Subtle InStep-style horizontal scrubbed parallax drift on stat figures
      gsap.fromTo(
        node,
        { x: idx % 2 === 0 ? -12 : 12 },
        {
          x: idx % 2 === 0 ? 12 : -12,
          ease: 'none',
          scrollTrigger: {
            trigger: node,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    });
  });

  const leftMeta = [
    { label: 'Role', value: 'Full Stack Developer' },
    { label: 'Company', value: 'Instep Technology' },
    { label: 'City', value: siteConfig.city },
    { label: 'GitHub', value: `github.com/${siteConfig.githubUsername}`, href: siteConfig.githubUrl },
  ];

  const rightMeta = [
    { label: 'Experience', value: 'Nearly 1 Year Professional' },
    { label: 'Degree', value: siteConfig.degree },
    { label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { label: 'Availability', value: 'Open to opportunities' },
  ];

  return (
    <div ref={sectionRef}>
      {/* About Section */}
      <section id="about" className="surface-white px-6 py-16 sm:px-10 lg:px-14 lg:py-20">
        <div className="mx-auto max-w-[1140px]">
          <div data-reveal className="section-title mb-10">
            <h2>About</h2>
            <p className="text-[15px] leading-relaxed text-[#272829]">
              {siteConfig.about.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* Complete Uncropped Portrait Frame with scroll drift (outer) + clip-path reveal (inner) */}
            <div data-scrub-shift="18" className="lg:col-span-4">
              <div
                data-clip-reveal
                className="bevel-card overflow-hidden p-1.5"
              >
                {profileImage ? (
                  <img
                    data-parallax-img
                    src={profileImage}
                    alt={`${siteConfig.name} portrait`}
                    loading="lazy"
                    className="block h-auto w-full rounded object-contain will-change-transform"
                  />
                ) : (
                  <div className="aspect-[4/5] flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0e2640] via-[#071626] to-[#040b14] p-6 text-center text-white">
                    <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full border-4 border-[#149ddd]/40 bg-white/5">
                      <User className="h-11 w-11 text-[#149ddd]" />
                    </div>
                    <p className="font-heading text-xl font-bold">{siteConfig.name}</p>
                    <p className="mt-1 text-xs uppercase tracking-widest text-[#149ddd]">
                      {siteConfig.role}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Bio + Metadata List */}
            <div data-reveal className="lg:col-span-8">
              <h3 className="font-heading text-2xl font-bold text-[#050d18]">
                {siteConfig.about.heading}
              </h3>
              <p className="mt-3 text-[15px] italic leading-relaxed text-[#5f6672]">
                Working across Web Development, Cross-Platform Mobile Apps with Flutter, REST API
                Integration, Machine Learning Model Training, and Application Testing.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 lg:grid-cols-[1fr_1.22fr]">
                <ul className="space-y-3">
                  {leftMeta.map((item) => (
                    <li key={item.label} className="flex items-start gap-1.5 text-[14.5px]">
                      <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-[#149ddd]" />
                      <span>
                        <strong className="font-semibold text-[#050d18]">{item.label}:</strong>{' '}
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith('http') ? '_blank' : undefined}
                            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="break-words text-[#149ddd] hover:underline"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <span className="text-[#272829]">{item.value}</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>

                <ul className="space-y-3">
                  {rightMeta.map((item) => (
                    <li key={item.label} className="flex items-start gap-1.5 text-[14.5px]">
                      <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-[#149ddd]" />
                      <span>
                        <strong className="font-semibold text-[#050d18]">{item.label}:</strong>{' '}
                        {item.href ? (
                          <a
                            href={item.href}
                            className="break-words text-[#149ddd] hover:underline sm:whitespace-nowrap"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <span className="text-[#272829]">{item.value}</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-3 text-[15px] leading-relaxed text-[#272829]">
                {siteConfig.about.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Row (layered beveled surface) */}
      <section id="stats" className="surface-white border-t-0 px-6 pb-16 pt-4 sm:px-10 lg:px-14">
        <div
          data-stagger-group
          className="mx-auto grid max-w-[1140px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {siteConfig.stats.map((stat) => {
            const Icon = STAT_ICONS[stat.icon] || Briefcase;
            return (
              <div
                key={stat.label}
                data-stagger-item
                className="ip-card-subtle flex items-start gap-4 p-5"
              >
                <Icon
                  data-pop-icon
                  className="mt-1 h-10 w-10 shrink-0 stroke-[1.7] text-[#149ddd]"
                />
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span
                      data-counter-target={stat.value}
                      data-counter-prefix={stat.prefix}
                      data-counter-suffix={stat.suffix}
                      className="font-heading text-5xl font-bold leading-none tabular-nums text-[#050d18]"
                    >
                      {stat.prefix}
                      {stat.value}
                      {stat.suffix}
                    </span>
                    {stat.unit && (
                      <span className="font-heading text-xl font-bold text-[#050d18]">
                        {stat.unit}
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 font-heading text-base leading-snug text-[#272829]">
                    <strong className="font-bold text-[#050d18]">{stat.label}</strong>
                    <span className="mt-0.5 block text-sm text-[#5f6672]">{stat.note}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
