import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * Reusable morphing icon/status indicator that smoothly transitions:
 * idle (children) -> loading spinner -> emerald checkmark SVG path draw!
 */
export function MorphStatusIcon({ state = 'idle', idleIcon, size = 16 }) {
  return (
    <span
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {state === 'loading' && (
          <motion.svg
            key="loading"
            viewBox="0 0 24 24"
            className="h-full w-full"
            initial={{ opacity: 0, scale: 0.65, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: 360 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{
              opacity: { duration: 0.16 },
              scale: { duration: 0.16 },
              rotate: { duration: 0.72, repeat: Infinity, ease: 'linear' },
            }}
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r="9"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.28"
              strokeWidth="2.8"
            />
            <path
              d="M12 3a9 9 0 0 1 9 9"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </motion.svg>
        )}

        {state === 'success' && (
          <motion.svg
            key="success"
            viewBox="0 0 24 24"
            className="h-full w-full text-white"
            initial={{ opacity: 0, scale: 0.55 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
            aria-hidden="true"
          >
            <motion.circle
              cx="12"
              cy="12"
              r="10"
              fill="none"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            />
            <motion.path
              d="M7.5 12.5l3 3 6-6.5"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.34, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.svg>
        )}

        {state === 'idle' && (
          <motion.span
            key="idle"
            className="inline-flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.16 }}
          >
            {idleIcon}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
