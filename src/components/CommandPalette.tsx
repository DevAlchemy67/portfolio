import { useEffect, useMemo, useRef, useState } from 'react';
import { CornerDownLeft, Mail, Moon, Search, Sun } from 'lucide-react';
import { Github } from './BrandIcons';
import { navLinks, profile, projects } from '../data/portfolio';
import type { Theme } from '../hooks';

type Props = {
  open: boolean;
  onClose: () => void;
  theme: Theme;
  onToggleTheme: () => void;
};

type Item = { id: string; label: string; hint: string; run: () => void };

export default function CommandPalette({ open, onClose, theme, onToggleTheme }: Props) {
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items: Item[] = useMemo(() => {
    const scrollTo = (id: string) => () => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    return [
      ...navLinks.map((l) => ({
        id: `nav-${l.id}`,
        label: `Go to ${l.label}`,
        hint: 'Section',
        run: scrollTo(l.id),
      })),
      ...projects.map((p) => ({
        id: `proj-${p.slug}`,
        label: p.title,
        hint: p.category,
        run: scrollTo('projects'),
      })),
      {
        id: 'theme',
        label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`,
        hint: 'Theme',
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'email',
        label: 'Email Tasha',
        hint: 'Contact',
        run: () => {
          window.location.href = `mailto:${profile.email}`;
          onClose();
        },
      },
      {
        id: 'github',
        label: 'Open GitHub profile',
        hint: 'Link',
        run: () => {
          window.open(profile.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];
  }, [theme, onToggleTheme, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? items.filter((i) => i.label.toLowerCase().includes(q)) : items;
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setCursor(0);
    const t = setTimeout(() => inputRef.current?.focus(), 40);
    document.body.style.overflow = 'hidden';
    return () => {
      clearTimeout(t);
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setCursor((c) => (results.length ? (c + 1) % results.length : 0));
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setCursor((c) => (results.length ? (c - 1 + results.length) % results.length : 0));
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        results[cursor]?.run();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, results, cursor, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/50 p-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick navigation"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCursor(0);
            }}
            placeholder="Jump to a section or project…"
            aria-label="Search sections and projects"
            className="w-full bg-transparent py-4 text-sm text-ink placeholder:text-muted focus:outline-none"
          />
          <kbd className="hidden rounded border border-line px-1.5 py-0.5 text-[10px] text-muted sm:block">
            ESC
          </kbd>
        </div>

        {results.length === 0 ? (
          <p className="p-8 text-center text-sm text-muted">
            Nothing matches “{query}”. Try “projects” or “skills”.
          </p>
        ) : (
          <ul className="max-h-[46vh] overflow-y-auto p-2">
            {results.map((item, i) => (
              <li key={item.id}>
                <button
                  onMouseEnter={() => setCursor(i)}
                  onClick={item.run}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                    i === cursor ? 'bg-surface2 text-ink' : 'text-muted'
                  }`}
                >
                  <span className="flex-1 truncate">{item.label}</span>
                  <span className="text-[11px] uppercase tracking-wider text-muted">{item.hint}</span>
                  {i === cursor && <CornerDownLeft className="h-3.5 w-3.5 text-brand" />}
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 text-[11px] text-muted">
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span className="ml-auto inline-flex items-center gap-1.5">
            {theme === 'dark' ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3" />}
            {theme} mode
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Github className="h-3 w-3" />@{profile.githubUser}
          </span>
          <Mail className="h-3 w-3" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
