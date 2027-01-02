import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  ShieldCheck,
  Smartphone,
  Wrench,
} from 'lucide-react';
import { skillCategories } from '../data/skills';

const ICON_MAP = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  mobile: Smartphone,
  databases: Database,
  ml: BrainCircuit,
  testing: ShieldCheck,
  tools: Wrench,
  'core-cs': Cpu,
};

const cardVariants = {
  hidden: { opacity: 0, y: 38, scale: 0.94 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 130,
      damping: 18,
      mass: 0.8,
      delay: (index % 3) * 0.07,
    },
  }),
  exit: {
    opacity: 0,
    scale: 0.92,
    y: -16,
    transition: { duration: 0.22, ease: 'easeIn' },
  },
};

const badgeVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (idx) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.28,
      delay: Math.min(idx * 0.04, 0.25),
      ease: 'easeOut',
    },
  }),
};

/**
 * Framer Motion scroll-animated Skills section on layered beveled `.surface-sky`.
 * Features a sliding frosted filter pill on hover (`layoutId="skillsHoverPill"`),
 * bevel cards with 1px top-rim specular highlights, and zero fake percentages.
 */
export default function Skills() {
  const sectionRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredFilter, setHoveredFilter] = useState(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const headingY = useTransform(smoothProgress, [0, 0.5, 1], [28, 0, -18]);
  const barScaleX = useTransform(smoothProgress, [0.05, 0.85], [0, 1]);

  const visibleCategories =
    activeFilter === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeFilter);

  const filterTabs = [
    { id: 'all', label: 'All' },
    ...skillCategories.map((c) => ({ id: c.id, label: c.title })),
  ];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="surface-sky relative overflow-hidden px-6 py-16 sm:px-10 lg:px-14 lg:py-20"
    >
      {/* Subtle scroll-linked ambient accent bar along top edge of Skills */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#149ddd]/10"
        aria-hidden="true"
      >
        <motion.div
          className="h-full w-full origin-left bg-gradient-to-r from-[#149ddd] to-[#38bdf8]"
          style={{ scaleX: barScaleX }}
        />
      </div>

      <div className="mx-auto max-w-[1140px]">
        {/* Scroll-linked heading block */}
        <motion.div
          style={{ y: headingY }}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <h2 className="relative mb-5 inline-block pb-4 font-heading text-[2.15rem] font-bold text-[#050d18]">
            Skills
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-0 left-0 h-[3px] w-[50px] origin-left rounded-full bg-gradient-to-r from-[#149ddd] to-[#38bdf8]"
            />
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-[#272829]">
            Core technologies, tools, and engineering fundamentals organized by domain—without
            arbitrary rating bars or invented percentages.
          </p>
        </motion.div>

        {/* Sliding Hover Filter Pill Dock (single-row horizontal swipe on mobile) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          onMouseLeave={() => setHoveredFilter(null)}
          className="ip-card-subtle no-scrollbar touch-scroll-x mb-8 flex flex-nowrap gap-1.5 overflow-x-auto rounded-2xl p-2 sm:mb-10 sm:flex-wrap sm:overflow-visible"
          role="tablist"
          aria-label="Filter skills by category"
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            const isHovered = hoveredFilter === tab.id && !isActive;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onMouseEnter={() => setHoveredFilter(tab.id)}
                onClick={() => setActiveFilter(tab.id)}
                className={`relative shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 font-nav text-[12.5px] font-semibold uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'text-white'
                    : isHovered
                      ? 'text-[#050d18]'
                      : 'text-[#5f6672] hover:text-[#050d18]'
                }`}
              >
                {/* Persistent active blue bevel pill (always keeps white text crisp) */}
                {isActive && (
                  <motion.span
                    layoutId="skillsActivePill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    aria-hidden="true"
                    className="btn-tactile-primary absolute inset-0 rounded-xl"
                  />
                )}
                {/* Separate sliding frosted hover pill on inactive tabs */}
                {isHovered && (
                  <motion.span
                    layoutId="skillsHoverPill"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-xl border border-[#149ddd]/30 bg-gradient-to-b from-white to-[#e3f2fb] shadow-[inset_0_1px_0_#fff,0_4px_12px_-4px_rgba(20,157,221,0.22)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Framer Motion Spring Grid with 1px Top-Rim Bevel Cards */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat, idx) => {
              const Icon = ICON_MAP[cat.id] || Code2;
              return (
                <motion.article
                  key={cat.id}
                  layout
                  custom={idx}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  exit="exit"
                  viewport={{ once: false, amount: 0.08 }}
                  whileHover={{
                    y: -5,
                    scale: 1.015,
                    transition: { type: 'spring', stiffness: 320, damping: 20 },
                  }}
                  className="ip-card-subtle flex flex-col justify-between p-6"
                >
                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <motion.div
                        whileHover={{ rotate: 8, scale: 1.1 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 16 }}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#149ddd]/25 bg-gradient-to-b from-[#e6f5fd] to-[#d0eaf9] text-[#149ddd] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]"
                      >
                        <Icon className="h-5 w-5" />
                      </motion.div>
                      <h3 className="font-heading text-lg font-bold text-[#050d18]">
                        {cat.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#5f6672]">{cat.summary}</p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 border-t border-[#050d18]/8 pt-4">
                    {cat.skills.map((skill, sIdx) => (
                      <motion.span
                        key={skill}
                        custom={sIdx}
                        variants={badgeVariants}
                        whileHover={{ y: -2, scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="cursor-default rounded-full border border-[#149ddd]/25 bg-gradient-to-b from-white to-[#edf6fc] px-3.5 py-1.5 text-sm font-medium text-[#050d18] shadow-[inset_0_1px_0_rgba(255,255,255,1)] transition-colors hover:border-[#149ddd] hover:from-[#1eaef0] hover:to-[#118ec9] hover:text-white"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
