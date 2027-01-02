import React, { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Info, X } from 'lucide-react';
import ProjectVisual from './ProjectVisual';
import { GithubIcon } from './SocialIcons';

/**
 * Light-mode iPortfolio-styled project details modal.
 */
export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = '';
      window.__lenis?.start();
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#040b14]/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      data-lenis-prevent
    >
      <div
        className="bevel-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto !rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#050d18]/10 bg-white px-6 py-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
            <span className="text-[#149ddd]">Project {project.number}</span>
            <span className="text-[#050d18]/25">/</span>
            <span className="text-[#5f6672]">{project.category}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#050d18]/15 text-[#050d18] transition-colors hover:border-[#149ddd] hover:bg-[#149ddd] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Media Preview */}
        <div className="group relative aspect-[16/9] w-full overflow-hidden bg-[#040b14]">
          <ProjectVisual project={project} />
          {project.imageIsPlaceholder && (
            <span className="absolute bottom-3 right-3 rounded bg-[#040b14]/85 px-2.5 py-1 text-[10px] font-medium text-white/80">
              Conceptual Visual Placeholder
            </span>
          )}
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          <h3
            id="project-modal-title"
            className="font-heading text-2xl font-bold text-[#050d18] sm:text-3xl"
          >
            {project.title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-[#272829]">
            {project.description}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {project.highlights.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded border border-[#149ddd]/20 bg-[#f4fafd] px-3.5 py-2.5 text-sm text-[#050d18]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#149ddd]" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#5f6672]">
              Technology Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#149ddd]/30 bg-white px-3 py-1 text-xs font-medium text-[#050d18]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#050d18]/10 pt-5">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group glass-shimmer btn-tactile btn-tactile-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
              >
                <GithubIcon className="h-4 w-4" />
                <span>View Source</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-[#050d18]/12 bg-[#f4fafd] px-4 py-2 text-xs text-[#5f6672]">
                <GithubIcon className="h-3.5 w-3.5 text-[#149ddd]" />
                GitHub link placeholder (editable in <code className="text-[#050d18]">projects.js</code>)
              </span>
            )}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group glass-shimmer btn-tactile btn-tactile-light inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#149ddd]"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="arrow-slide h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#050d18]/12 bg-[#f4fafd] px-4 py-2 text-xs text-[#5f6672]">
                <Info className="h-3.5 w-3.5" />
                No public live demo configured
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
