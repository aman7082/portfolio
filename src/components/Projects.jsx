import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Link2, ZoomIn } from 'lucide-react';
import { projectFilters, projects } from '../data/projects';
import { prefersReducedMotion } from '../hooks/useGSAPAnimations';
import ProjectVisual from './ProjectVisual';
import ProjectModal from './ProjectModal';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

/**
 * Unified single-row horizontal-scrolling Portfolio section across ALL viewports
 * (desktop, tablet, AND mobile):
 * - Pins cleanly via GSAP ScrollTrigger and slides cards horizontally as you scroll vertically.
 * - Live `01 — 05` scrubbed progress bar works identically on mobile and desktop.
 * - Sliding hover/active dual-layer filter pills cleanly reset and re-sync ScrollTrigger.
 */
export default function Projects() {
  const sectionRef = useRef(null);
  const pinWrapRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const [filter, setFilter] = useState('all');
  const [hoveredFilter, setHoveredFilter] = useState(null);
  const [activeProject, setActiveProject] = useState(null);
  const [hasHorizontalScroll, setHasHorizontalScroll] = useState(true);

  const filteredProjects =
    filter === 'all'
      ? projects
      : projects.filter((project) => project.filterGroup === filter);

  // Unified GSAP ScrollTrigger pinned horizontal scroll on mobile, tablet, AND desktop
  useEffect(() => {
    const pinWrap = pinWrapRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!pinWrap || !viewport || !track) return undefined;

    gsap.set(track, { x: 0 });
    if (progressRef.current) {
      progressRef.current.style.transform = 'scaleX(0)';
    }

    if (prefersReducedMotion()) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const getScrollAmount = () => {
        const overflow = track.scrollWidth - viewport.clientWidth;
        return Math.max(0, overflow + 12);
      };

      const scrollDist = getScrollAmount();
      setHasHorizontalScroll(scrollDist > 10);

      // Subtle card fade-in on filter change
      gsap.fromTo(
        track.querySelectorAll('article'),
        { autoAlpha: 0, y: 18, scale: 0.97 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.42,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'opacity,visibility',
        }
      );

      // Only pin when cards overflow horizontally
      if (scrollDist <= 10) {
        if (progressRef.current) {
          progressRef.current.style.transform = 'scaleX(1)';
        }
        return undefined;
      }

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinWrap,
          start: 'top top',
          end: () => `+=${Math.max(600, getScrollAmount() * 1.05)}`,
          pin: true,
          scrub: 0.55,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });
    }, pinWrap);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      ctx.revert();
    };
  }, [filter]);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="surface-sky relative"
    >
      {/* Unified Pinned Viewport (Desktop + Tablet + Mobile) */}
      <div
        ref={pinWrapRef}
        className="flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 py-12 sm:px-10 lg:px-14 lg:py-14"
      >
        <div className="mx-auto w-full max-w-[1140px]">
          {/* Section Heading + Scroll Cue */}
          <div className="mb-5 flex flex-col justify-between gap-3 sm:mb-7 lg:flex-row lg:items-end">
            <div>
              <h2 className="relative mb-3 inline-block pb-3 font-heading text-[1.9rem] font-bold text-[#050d18] sm:mb-4 sm:pb-4 sm:text-[2.15rem]">
                Portfolio
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[3px] w-[50px] rounded-full bg-gradient-to-r from-[#149ddd] to-[#38bdf8]"
                />
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-[#272829] sm:text-base">
                Selected projects built across Flutter mobile development, full-stack web
                applications, Java desktop software, and native Android development.
              </p>
            </div>

            {hasHorizontalScroll && (
              <div className="ip-card-subtle group hidden items-center gap-2 rounded-full px-4 py-1.5 font-nav text-[11px] font-semibold uppercase tracking-wider text-[#149ddd] lg:inline-flex">
                <span>Scroll to slide</span>
                <ArrowRight className="arrow-slide h-3.5 w-3.5" />
              </div>
            )}
          </div>

          {/* Centered Dual-Layer Sliding Filter Pill Dock */}
          <div className="mb-6 flex justify-start sm:mb-8 sm:justify-center">
            <ul
              onMouseLeave={() => setHoveredFilter(null)}
              className="ip-card-subtle no-scrollbar touch-scroll-x flex w-max max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full p-1.5 sm:flex-wrap sm:justify-center"
              role="tablist"
              aria-label="Filter portfolio projects"
            >
              {projectFilters.map((item) => {
                const isActive = filter === item.id;
                const isHovered = hoveredFilter === item.id && !isActive;
                return (
                  <li key={item.id} className="shrink-0" onMouseEnter={() => setHoveredFilter(item.id)}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setFilter(item.id)}
                      className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 font-nav text-[12px] font-semibold uppercase tracking-wider transition-colors duration-200 sm:px-4 sm:py-2 sm:text-[13px] ${
                        isActive
                          ? 'text-white'
                          : isHovered
                            ? 'text-[#050d18]'
                            : 'text-[#5f6672] hover:text-[#050d18]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="portfolioActivePill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          aria-hidden="true"
                          className="btn-tactile-primary absolute inset-0 rounded-full"
                        />
                      )}
                      {isHovered && (
                        <motion.span
                          layoutId="portfolioHoverPill"
                          transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full border border-[#149ddd]/30 bg-gradient-to-b from-white to-[#e3f2fb] shadow-[inset_0_1px_0_#fff]"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Single-Row Scroll-Driven Viewport (NO horizontal swipe — vertical scroll moves cards!) */}
          <div ref={viewportRef} className="w-full overflow-hidden">
            <div
              ref={trackRef}
              className="flex w-max flex-nowrap gap-5 will-change-transform sm:gap-6"
            >
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="bevel-card group flex w-[80vw] max-w-[330px] shrink-0 flex-col overflow-hidden sm:w-[360px] sm:max-w-none lg:w-[380px]"
                >
                  {/* Image / Mockup with Hover Overlay */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#071525] to-[#040b14]">
                    <ProjectVisual project={project} />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 flex flex-col justify-between bg-[#040b14]/65 p-4 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                      <div className="flex items-start justify-between">
                        <span className="btn-tactile-primary inline-block rounded-full px-3 py-1 text-[11px] font-semibold text-white">
                          {project.shortTag}
                        </span>
                        <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                          {project.number}
                        </span>
                      </div>

                      <div className="flex items-center justify-center gap-4">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          aria-label={`Inspect ${project.title} details`}
                          title="View project details"
                          className="glass-icon-glow btn-tactile flex h-10 w-10 items-center justify-center rounded-full text-white"
                        >
                          <ZoomIn className="h-5 w-5" />
                        </button>

                        {project.githubUrl || project.liveUrl ? (
                          <a
                            href={project.liveUrl || project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title} link`}
                            title="Open project link"
                            className="glass-icon-glow btn-tactile flex h-10 w-10 items-center justify-center rounded-full text-white"
                          >
                            <Link2 className="h-5 w-5" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setActiveProject(project)}
                            aria-label={`View ${project.title} details and link status`}
                            title="Link placeholder — view details"
                            className="glass-icon-glow btn-tactile flex h-10 w-10 items-center justify-center rounded-full text-white"
                          >
                            <Link2 className="h-5 w-5" />
                          </button>
                        )}
                      </div>

                      <p className="text-center text-xs font-medium text-white/90">
                        {project.title}
                      </p>
                    </div>
                  </div>

                  {/* Clean Beveled Card Caption Footer */}
                  <div className="flex flex-1 flex-col justify-between gap-3 px-4 py-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-heading text-base font-bold leading-snug text-[#050d18]">
                          {project.title}
                        </h3>
                        <span className="shrink-0 font-nav text-xs font-semibold text-[#149ddd]">
                          {project.number}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-[#5f6672]">{project.category}</p>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#050d18]/8 pt-3">
                      <span className="text-xs font-medium text-[#5f6672]">
                        {project.shortTag}
                      </span>
                      <MagneticButton
                        as="button"
                        type="button"
                        strength={0.22}
                        radius={48}
                        onClick={() => setActiveProject(project)}
                        className="group glass-shimmer btn-tactile btn-tactile-primary rounded-full px-4 py-1.5 text-xs font-semibold text-white"
                      >
                        <span>Details</span>
                        <ArrowRight className="arrow-slide h-3.5 w-3.5" />
                      </MagneticButton>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Unified Horizontal Scroll Progress Bar (Mobile + Tablet + Desktop) */}
          {hasHorizontalScroll && (
            <div className="mt-6 flex flex-col gap-2 sm:mt-8">
              <div className="flex items-center gap-3 sm:gap-4">
                <span className="font-nav text-xs font-semibold text-[#5f6672]">01</span>
                <div className="h-[4px] flex-1 overflow-hidden rounded-full bg-[#050d18]/10 shadow-[inset_0_1px_1px_rgba(0,0,0,0.08)]">
                  <div
                    ref={progressRef}
                    className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#149ddd] to-[#38bdf8]"
                    style={{ transform: 'scaleX(0)' }}
                  />
                </div>
                <span className="font-nav text-xs font-semibold text-[#5f6672]">
                  {String(filteredProjects.length).padStart(2, '0')}
                </span>
              </div>
              <p className="flex items-center justify-center gap-1.5 text-xs text-[#5f6672] lg:hidden">
                <span>Scroll down to slide projects</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#149ddd]" />
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Case Study / Detail Modal */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
