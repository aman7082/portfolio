import React from 'react';

const STACK_ITEMS = [
  'React.js',
  'JavaScript',
  'Flutter',
  'Dart',
  'Node.js',
  'RESTful APIs',
  'PostgreSQL',
  'MySQL',
  'Firebase',
  'Java',
  'Tailwind CSS',
  'Machine Learning',
  'Manual Testing',
  'Git & GitHub',
];

/**
 * InStep-inspired continuous edge-faded marquee band showcasing Aman's resume stack.
 */
export default function TechMarquee() {
  return (
    <div
      className="surface-sky overflow-hidden border-y border-[#149ddd]/15 py-5"
      aria-label="Core technologies marquee"
    >
      <div className="instep-marquee-mask mx-auto max-w-[1280px] overflow-hidden">
        <div className="instep-marquee-track flex items-center gap-10 pr-10">
          {[...STACK_ITEMS, ...STACK_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex shrink-0 items-center gap-10">
              <span className="font-heading text-lg font-bold tracking-tight text-[#050d18]/75 transition-colors hover:text-[#149ddd] sm:text-xl">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#149ddd]" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
