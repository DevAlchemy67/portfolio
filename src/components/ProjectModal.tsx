import { useEffect, useRef } from 'react';
import { Check, ExternalLink, X } from 'lucide-react';
import { Github } from './BrandIcons';
import type { Project } from '../data/portfolio';

type Props = { project: Project | null; onClose: () => void };

export default function ProjectModal({ project, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/55 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-line bg-bg shadow-2xl sm:rounded-3xl"
      >
        <div className={`relative bg-gradient-to-br ${project.gradient} p-6 sm:p-8`}>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close case study"
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-black/25 text-white transition-colors hover:bg-black/40"
          >
            <X className="h-4 w-4" />
          </button>
          <p className="text-xs font-medium uppercase tracking-wider text-white/85">
            {project.category} · {project.year}
          </p>
          <h2
            id="project-modal-title"
            className="mt-1 font-display text-[clamp(1.5rem,4vw,2rem)] font-semibold leading-tight text-white"
          >
            {project.title} <span aria-hidden="true">{project.emoji}</span>
          </h2>
          <p className="mt-2 max-w-lg text-sm text-white/90">{project.tagline}</p>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <ul className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>

          {[
            { label: 'The problem', body: project.problem },
            { label: 'What I built', body: project.build },
            { label: 'The outcome', body: project.outcome },
          ].map((block) => (
            <div key={block.label}>
              <h3 className="eyebrow">{block.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{block.body}</p>
            </div>
          ))}

          <div>
            <h3 className="eyebrow">Technical highlights</h3>
            <ul className="mt-3 space-y-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-2.5 text-sm text-muted">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-line pt-5">
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Github className="h-4 w-4" />
              View source
            </a>
            {project.demo && project.demo !== '#' && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <ExternalLink className="h-4 w-4" />
                Live demo
              </a>
            )}
            <button onClick={onClose} className="btn-ghost">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
