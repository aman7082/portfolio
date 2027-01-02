import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import {
  ArrowRight,
  Award,
  Code2,
  FileText,
  Home,
  Images,
  Mail,
  Menu,
  Phone,
  Server,
  User,
  X,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { scrollToSection } from '../hooks/useLenis';
import { prefersReducedMotion } from '../hooks/useGSAPAnimations';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import MagneticButton from './MagneticButton';
import { MorphStatusIcon } from './MorphStatusIcon';

const ICON_MAP = {
  Home,
  User,
  Code2,
  FileText,
  Images,
  Server,
  Award,
  Mail,
};

/**
 * Frosted dark-glass sidebar with:
 * - Layered specular bevel & subtle glow (`.sidebar-frosted`)
 * - Frosted navigation dock with sliding hover/active pill (`layoutId`)
 * - Frosted glowing social dock with proximity magnetic pull
 * - Conic border-beam Reserve/Let's Talk button with loading -> emerald checkmark morph
 * - Frosted secondary Resume pill button
 */
export default function Navbar({ profileImage }) {
  const sidebarRef = useRef(null);
  const [activeSection, setActiveSection] = useState('#hero');
  const [hoveredNav, setHoveredNav] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [reserveState, setReserveState] = useState('idle');

  // Subtle staggered GSAP entrance for desktop sidebar
  useEffect(() => {
    const el = sidebarRef.current;
    if (!el || prefersReducedMotion() || window.innerWidth < 1280) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('[data-sidebar-item]'),
        { autoAlpha: 0, x: -16 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.55,
          stagger: 0.045,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  // Track active section as user scrolls
  useEffect(() => {
    const sectionIds = siteConfig.navLinks.map((item) => item.href.replace('#', ''));
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(`#${id}`);
            }
          });
        },
        { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  // Lock body scroll on mobile when drawer is open
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
      window.__lenis?.stop();
    } else {
      document.body.style.overflow = '';
      window.__lenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setActiveSection(href);
    setDrawerOpen(false);
    scrollToSection(href);
  };

  // Click -> loading spinner -> emerald checkmark morph -> initiate normal phone call
  const handleReserveClick = (e) => {
    e.preventDefault();
    if (reserveState === 'loading') return;

    setReserveState('loading');
    setTimeout(() => {
      setReserveState('success');
      setDrawerOpen(false);
      window.location.href = `tel:${siteConfig.phone}`;
      setTimeout(() => setReserveState('idle'), 1600);
    }, 450);
  };

  const pillTarget = hoveredNav || activeSection;

  return (
    <>
      {/* Fixed Mobile/Tablet Frosted Toggle Button */}
      <div className="fixed right-4 top-4 z-[9999] xl:hidden">
        <MagneticButton
          as="button"
          type="button"
          strength={0.28}
          radius={48}
          onClick={() => setDrawerOpen((prev) => !prev)}
          aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={drawerOpen}
          className="btn-tactile btn-tactile-primary flex h-11 w-11 items-center justify-center rounded-full text-white"
        >
          {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </MagneticButton>
      </div>

      {/* Mobile backdrop overlay */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[995] bg-[#040b14]/55 backdrop-blur-sm xl:hidden"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Fixed Frosted Dark-Glass Left Sidebar (`data-lenis-prevent` allows smooth independent scrolling) */}
      <header
        id="header"
        ref={sidebarRef}
        data-lenis-prevent
        data-lenis-prevent-wheel
        data-lenis-prevent-touch
        className={`sidebar-scroll sidebar-frosted fixed bottom-0 left-0 top-0 z-[997] flex w-[300px] flex-col overflow-y-auto overscroll-contain touch-pan-y px-4 py-4 text-white transition-transform duration-300 ease-in-out xl:translate-x-0 ${
          drawerOpen
            ? 'translate-x-0 shadow-[12px_0_40px_-10px_rgba(0,0,0,0.65)]'
            : '-translate-x-full'
        }`}
      >
        {/* Profile Avatar with translucent glass bevel ring */}
        <div data-sidebar-item className="mb-2 mt-1 flex shrink-0 justify-center">
          <div className="flex h-[96px] w-[96px] items-center justify-center overflow-hidden rounded-full border-[5px] border-white/15 bg-gradient-to-br from-[#0e2640] to-[#040b14] shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_0_28px_-6px_rgba(20,157,221,0.5)] xl:h-[104px] xl:w-[104px]">
            {profileImage ? (
              <img
                src={profileImage}
                alt={`${siteConfig.name} profile`}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="font-heading text-3xl font-extrabold tracking-tight text-white">
                A<span className="text-[#149ddd]">V</span>
              </span>
            )}
          </div>
        </div>

        {/* Name */}
        <a
          data-sidebar-item
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="mb-3 block text-center font-heading text-2xl font-bold tracking-tight text-white transition-colors hover:text-[#38bdf8]"
        >
          {siteConfig.name}
        </a>

        {/* Frosted Glowing Social Dock */}
        <div
          data-sidebar-item
          className="glass-dock mx-auto mb-4 flex items-center justify-center gap-2 rounded-full px-3 py-2"
        >
          <MagneticButton
            as="a"
            strength={0.3}
            radius={42}
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
            className="glass-icon-glow btn-tactile flex h-9 w-9 items-center justify-center rounded-full text-white"
          >
            <GithubIcon className="h-4 w-4" />
          </MagneticButton>

          {siteConfig.linkedinUrl ? (
            <MagneticButton
              as="a"
              strength={0.3}
              radius={42}
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
              className="glass-icon-glow btn-tactile flex h-9 w-9 items-center justify-center rounded-full text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
            </MagneticButton>
          ) : (
            <span
              title="Add LinkedIn URL in src/data/siteConfig.js"
              aria-label="LinkedIn profile placeholder"
              className="flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/35"
            >
              <LinkedinIcon className="h-4 w-4" />
            </span>
          )}

          <MagneticButton
            as="a"
            strength={0.3}
            radius={42}
            href={`mailto:${siteConfig.email}`}
            aria-label="Send email"
            title={siteConfig.email}
            className="glass-icon-glow btn-tactile flex h-9 w-9 items-center justify-center rounded-full text-white"
          >
            <Mail className="h-4 w-4" />
          </MagneticButton>
        </div>

        {/* Frosted Navigation Dock with Sliding Hover/Active Pill */}
        <nav
          id="navmenu"
          className="font-nav glass-dock shrink-0 rounded-2xl p-2"
          aria-label="Sidebar navigation"
          onMouseLeave={() => setHoveredNav(null)}
        >
          <ul className="space-y-0.5">
            {siteConfig.navLinks.map((item) => {
              const Icon = ICON_MAP[item.icon] || Home;
              const isActive = activeSection === item.href;
              const isPillHere = pillTarget === item.href;

              return (
                <li
                  key={item.href}
                  data-sidebar-item
                  onMouseEnter={() => setHoveredNav(item.href)}
                >
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`group relative flex items-center justify-between rounded-xl px-3 py-2 text-[14.5px] transition-colors duration-200 ${
                      isActive || isPillHere
                        ? 'font-medium text-white'
                        : 'text-[#a8a9b4] hover:text-white'
                    }`}
                  >
                    {/* Sliding frosted glass highlight pill */}
                    {isPillHere && (
                      <motion.span
                        layoutId="sidebarGlassPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        aria-hidden="true"
                        className={`absolute inset-0 -z-0 rounded-xl border ${
                          isActive
                            ? 'border-[#149ddd]/45 bg-gradient-to-r from-[#149ddd]/25 via-[#149ddd]/15 to-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_18px_-6px_rgba(20,157,221,0.55)]'
                            : 'border-white/15 bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                        }`}
                      />
                    )}

                    <span className="relative z-10 flex items-center gap-3">
                      <Icon
                        className={`h-[18px] w-[18px] shrink-0 transition-colors duration-200 ${
                          isActive || isPillHere
                            ? 'text-[#38bdf8]'
                            : 'text-[#a8a9b4] group-hover:text-[#38bdf8]'
                        }`}
                      />
                      <span>{item.label}</span>
                    </span>

                    <ArrowRight
                      className={`arrow-slide relative z-10 h-3.5 w-3.5 transition-opacity duration-200 ${
                        isPillHere ? 'text-[#38bdf8] opacity-100' : 'opacity-0'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Frosted Action: Conic-Beam Reserve a Call CTA (initiates normal phone call) */}
        <div data-sidebar-item className="mt-auto shrink-0 pt-4">
          <div className="conic-beam w-full">
            <a
              href={`tel:${siteConfig.phone}`}
              onClick={handleReserveClick}
              aria-label={`Call Aman Verma at ${siteConfig.phoneDisplay}`}
              className={`group glass-shimmer glass-shimmer-auto btn-tactile flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white transition-all ${
                reserveState === 'success'
                  ? 'btn-tactile-emerald'
                  : 'conic-beam-inner'
              }`}
            >
              <MorphStatusIcon
                state={reserveState}
                idleIcon={<Phone className="h-4 w-4 text-[#38bdf8]" />}
                size={16}
              />
              <span>
                {reserveState === 'loading'
                  ? 'Connecting...'
                  : reserveState === 'success'
                    ? 'Calling Now!'
                    : 'Reserve a Call'}
              </span>
              {reserveState === 'idle' && (
                <ArrowRight className="arrow-slide h-4 w-4 text-[#38bdf8]" />
              )}
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
