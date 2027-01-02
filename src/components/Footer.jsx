import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { scrollToSection } from '../hooks/useLenis';
import MagneticButton from './MagneticButton';

/**
 * Beveled layered footer on `.surface-sky` with proximity magnetic
 * circular scroll-to-top button featuring 3D press compression & glow.
 */
export default function Footer() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 180);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer
        id="footer"
        className="surface-sky px-6 py-8 text-center text-sm text-[#272829]"
      >
        <p>
          &copy; {new Date().getFullYear()}{' '}
          <strong className="font-semibold text-[#050d18]">{siteConfig.name}</strong> — All
          Rights Reserved
        </p>
        <p className="mt-1 text-xs text-[#5f6672]">
          Built with React.js, Tailwind CSS, GSAP, Framer Motion &amp; Lenis
        </p>
      </footer>

      {/* Fixed Magnetic Beveled Scroll-To-Top Button (anchor locked outside magnetic transform) */}
      <div
        className={`fixed bottom-5 right-5 z-[996] transition-all duration-300 ${
          showTopBtn
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <MagneticButton
          as="button"
          type="button"
          strength={0.3}
          radius={56}
          onClick={() => scrollToSection('#hero')}
          aria-label="Scroll back to top"
          className="btn-tactile btn-tactile-primary glass-shimmer flex h-11 w-11 items-center justify-center rounded-full text-white"
        >
          <ArrowUp className="h-5 w-5" />
        </MagneticButton>
      </div>
    </>
  );
}
