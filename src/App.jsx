import React from 'react';
import { MotionConfig } from 'framer-motion';
import { useLenis } from './hooks/useLenis';
import avatarImg from './assets/images/aman-avatar-mural.jpg';
import aboutPhotoImg from './assets/images/aman-about-mural.jpg';
import studioHeroImg from './assets/images/aman-studio-hero.jpg';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import Hero from './components/Hero';
import About from './components/About';
import TechMarquee from './components/TechMarquee';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Services from './components/Services';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useLenis(true);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen text-[#272829]">
      {/* Fixed Left Dark Sidebar (`300px` on desktop, off-canvas drawer on mobile/tablet) */}
      <Navbar profileImage={avatarImg} />

      {/* Top GSAP Scroll Progress Bar */}
      <ScrollProgress />

      {/* Main Content offset cleanly by 300px on xl+ viewports */}
      <main id="top" className="xl:ml-[300px]">
        <Hero heroImage={studioHeroImg} />
        <About profileImage={aboutPhotoImg} />
        <TechMarquee />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <Achievements />
        <Contact />
      </main>

      <div className="xl:ml-[300px]">
        <Footer />
      </div>
      </div>
    </MotionConfig>
  );
}
