import React from 'react';
import {
  Activity,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  Smartphone,
  Terminal,
} from 'lucide-react';

/**
 * Renders either a project's image asset or a crisp iPortfolio-styled UI mockup
 * tailored to the exact project scope.
 */
export default function ProjectVisual({ project, className = '' }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt || project.title}
        loading="eager"
        className={`h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-110 ${className}`}
      />
    );
  }

  if (project.mockupType === 'rxi-care') {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#071525] via-[#0a2138] to-[#040b14] p-5 transition-transform duration-500 ease-out group-hover:scale-105 ${className}`}
        role="img"
        aria-label={project.imageAlt}
      >
        <div className="relative z-10 flex items-center justify-center gap-3">
          <div className="w-28 -rotate-3 rounded-2xl border border-white/15 bg-[#0f1f30] p-2 shadow-xl">
            <div className="rounded-xl border border-white/10 bg-[#08131f] p-2.5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[7px] font-bold tracking-wider text-[#149ddd]">RXI CARE</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#149ddd]" />
              </div>
              <div className="rounded-lg bg-[#149ddd]/15 p-2">
                <Activity className="h-3 w-3 text-[#149ddd]" />
                <svg viewBox="0 0 100 28" className="mt-1 h-5 w-full" aria-hidden="true">
                  <path
                    d="M0 16 L18 16 L26 6 L34 22 L44 9 L54 16 L72 16 L80 9 L88 20 L100 16"
                    fill="none"
                    stroke="#149ddd"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="mt-2 space-y-1">
                <div className="h-2 w-full rounded bg-white/15" />
                <div className="h-2 w-3/4 rounded bg-[#149ddd]/60" />
              </div>
            </div>
          </div>

          <div className="mt-6 w-24 rotate-3 rounded-2xl border border-white/15 bg-[#0f1f30] p-1.5 shadow-xl">
            <div className="rounded-xl border border-white/10 bg-[#08131f] p-2">
              <div className="mb-1.5 flex items-center gap-1 text-white">
                <Smartphone className="h-2.5 w-2.5 text-[#149ddd]" />
                <span className="text-[7px] font-semibold">Flutter</span>
              </div>
              <div className="space-y-1.5">
                {['Setup', 'Screens', 'QA'].map((label) => (
                  <div
                    key={label}
                    className="flex items-center justify-between rounded bg-white/5 px-1.5 py-1"
                  >
                    <span className="text-[6.5px] text-white/80">{label}</span>
                    <CheckCircle2 className="h-2.5 w-2.5 text-[#149ddd]" />
                  </div>
                ))}
              </div>
              <div className="mt-2 flex items-center justify-center gap-0.5 rounded bg-[#149ddd] py-1 text-[6.5px] font-bold text-white">
                <ShieldCheck className="h-2.5 w-2.5" />
                TESTED
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.mockupType === 'java-quiz') {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#071525] via-[#0a2138] to-[#040b14] p-5 transition-transform duration-500 ease-out group-hover:scale-105 ${className}`}
        role="img"
        aria-label={project.imageAlt}
      >
        <div className="w-full max-w-[290px] rounded-lg border border-white/15 bg-[#0f1f30] shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
            <div className="flex items-center gap-1.5 text-white/80">
              <Terminal className="h-3 w-3 text-[#149ddd]" />
              <span className="text-[8px] font-semibold">JavaOnlineTest.swing</span>
            </div>
            <span className="inline-flex items-center gap-1 rounded bg-[#149ddd]/20 px-1.5 py-0.5 text-[7px] font-bold text-[#149ddd]">
              <Clock className="h-2.5 w-2.5" />
              08:42
            </span>
          </div>
          <div className="grid grid-cols-12 gap-2.5 p-3">
            <div className="col-span-4 flex flex-col items-center rounded bg-[#08131f] p-2">
              <svg viewBox="0 0 60 60" className="h-11 w-11" aria-hidden="true">
                <circle cx="30" cy="30" r="24" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="5" />
                <circle
                  cx="30"
                  cy="30"
                  r="24"
                  fill="none"
                  stroke="#149ddd"
                  strokeWidth="5"
                  strokeDasharray="150"
                  strokeDashoffset="32"
                  strokeLinecap="round"
                  transform="rotate(-90 30 30)"
                />
                <text x="30" y="34" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">
                  25Q
                </text>
              </svg>
              <div className="mt-2 grid w-full grid-cols-5 gap-0.5">
                {Array.from({ length: 10 }).map((_, i) => (
                  <span
                    key={i}
                    className={`aspect-square rounded-[2px] ${i < 6 ? 'bg-[#149ddd]' : 'bg-white/15'}`}
                  />
                ))}
              </div>
            </div>
            <div className="col-span-8 flex flex-col justify-between">
              <div>
                <p className="text-[7px] font-bold text-[#149ddd]">QUESTION 10 / 25</p>
                <div className="mt-1.5 h-1.5 w-11/12 rounded bg-white/70" />
                <div className="mt-1 h-1.5 w-2/3 rounded bg-white/30" />
              </div>
              <div className="mt-3 space-y-1.5">
                {[false, true, false].map((active, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-2 rounded border px-2 py-1 ${
                      active ? 'border-[#149ddd] bg-[#149ddd]/15' : 'border-white/10 bg-[#08131f]'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${active ? 'bg-[#149ddd]' : 'border border-white/30'}`}
                    />
                    <span className="h-1 flex-1 rounded bg-white/45" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#071525] via-[#0a2138] to-[#040b14] p-5 transition-transform duration-500 ease-out group-hover:scale-105 ${className}`}
      role="img"
      aria-label={project.imageAlt}
    >
      <div className="w-full max-w-[290px] rounded-lg border border-white/15 bg-[#0f1f30] shadow-xl">
        <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
          <div className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-[#149ddd]" />
          </div>
          <span className="rounded bg-[#08131f] px-2 py-0.5 text-[7px] text-white/65">
            pg-rental-platform
          </span>
        </div>
        <div className="grid grid-cols-12 gap-2.5 p-3">
          <div className="col-span-7 space-y-2">
            {['Single / Shared', 'Dynamic Listing'].map((label, i) => (
              <div
                key={label}
                className="flex items-center gap-2 rounded border border-white/10 bg-[#08131f] p-2"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#149ddd]/15 text-[#149ddd]">
                  <Building2 className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="h-1.5 w-4/5 rounded bg-white/65" />
                  <p className="mt-1 text-[6.5px] text-white/60">
                    {label}
                    {i === 0 ? ' • LIVE' : ''}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="col-span-5 flex flex-col items-center justify-center rounded border border-white/10 bg-[#08131f] p-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#149ddd]/50 bg-[#149ddd]/15 text-[#149ddd]">
              <MapPin className="h-4 w-4" />
            </div>
            <span className="mt-1.5 text-[7px] font-semibold uppercase tracking-wide text-white/75">
              Map View
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
