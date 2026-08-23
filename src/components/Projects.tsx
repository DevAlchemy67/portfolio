import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Search, X } from 'lucide-react';
import { Github } from './BrandIcons';
import Section from './Section';
import { projects } from '../data/portfolio';
import type { Project } from '../data/portfolio';
import ProjectModal from './ProjectModal';

const filters = ['All', 'Full Stack', 'Frontend', 'API', 'Open Source'] as const;

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article className="grad-ring glass group flex h-full flex-col overflow-hidden transition-transform duration-300 ease-golden hover:-translate-y-1">
      <div
        className={`relative flex h-36 items-end bg-gradient-to-br ${project.gradient} p-5`}
      >
        <span className="absolute right-4 top-4 text-3xl" aria-hidden="true">
          {project.emoji}
        </span>
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-white/80">
            {project.category} · {project.year}
          </p>
          <h3 className="font-display text-xl font-semibold text-white">{project.title}</h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-muted">{project.tagline}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
          {project.stack.length > 4 && (
            <li className="chip">+{project.stack.length - 4}</li>
          )}
        </ul>

        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line/70 pt-4">
          <button
            onClick={onOpen}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-transform duration-200 hover:translate-x-0.5"
          >
            Case study
            <ArrowUpRight className="h-4 w-4" />
          </button>
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
          >
            <Github className="h-4 w-4" />
            Code
          </a>
          {project.demo && project.demo !== '#' && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
            >
              <ExternalLink className="h-4 w-4" />
              Live
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesFilter = filter === 'All' || p.category === filter;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title={
        <>
          Things I designed, built <span className="grad-text">and shipped</span>.
        </>
      }
      intro="Filter by type or search the stack. Every card opens a short case study: the problem, how I built it, and what happened."
    >
      <div className="reveal flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1 rounded-full border border-line bg-surface/70 p-1">
          {filters.map((f) => {
            const count = f === 'All' ? projects.length : projects.filter((p) => p.category === f).length;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-full px-3.5 py-2 text-sm transition-all duration-200 ease-golden ${
                  filter === f
                    ? 'grad-surface text-white shadow-md shadow-brand/25'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {f}
                <span className="ml-1.5 text-xs opacity-70 tnum">{count}</span>
              </button>
            );
          })}
        </div>

        <label className="relative flex items-center sm:w-64">
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-muted" aria-hidden="true" />
          <span className="sr-only">Search projects</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search React, Node, API…"
            className="w-full rounded-full border border-line bg-surface/70 py-2.5 pl-9 pr-9 text-sm text-ink placeholder:text-muted focus:border-brand/60 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 text-muted hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
      </div>

      {visible.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, i) => (
            <div key={project.slug} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <ProjectCard project={project} onOpen={() => setSelected(project)} />
            </div>
          ))}
        </div>
      ) : (
        <div className="glass mt-8 flex flex-col items-center gap-3 p-14 text-center">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-surface2 text-muted">
            <Search className="h-5 w-5" />
          </span>
          <h3 className="font-display text-lg font-semibold">No projects match that</h3>
          <p className="max-w-sm text-sm text-muted">
            Try a different keyword — or reset the filters to see all {projects.length} projects.
          </p>
          <button
            onClick={() => {
              setQuery('');
              setFilter('All');
            }}
            className="btn-ghost mt-1"
          >
            Reset filters
          </button>
        </div>
      )}

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}
