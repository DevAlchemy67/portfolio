import { useEffect, useState } from 'react';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { Github } from './BrandIcons';
import Logo from './Logo';
import { navLinks, profile } from '../data/portfolio';
import type { Theme } from '../hooks';

type Props = {
  theme: Theme;
  onToggleTheme: () => void;
  active: string;
  progress: number;
  onOpenPalette: () => void;
};

export default function Nav({ theme, onToggleTheme, active, progress, onOpenPalette }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-golden ${
        scrolled ? 'bg-bg/80 backdrop-blur-xl border-b border-line/70' : 'border-b border-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            go('home');
          }}
          className="flex items-center gap-2.5 font-display text-base font-semibold"
        >
          <Logo className="h-8 w-8" />
          <span>
            Tasha<span className="grad-text">.dev</span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => go(link.id)}
              aria-current={active === link.id ? 'true' : undefined}
              className={`relative rounded-full px-3.5 py-2 text-sm transition-colors duration-200 ${
                active === link.id ? 'text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {active === link.id && (
                <span className="absolute inset-0 -z-10 rounded-full bg-surface2 ring-1 ring-line" />
              )}
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenPalette}
            className="hidden items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-2 text-xs text-muted transition-colors hover:text-ink lg:inline-flex"
            aria-label="Open quick navigation"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="tnum">K</span>
          </button>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface/70 text-muted transition-colors hover:text-ink"
          >
            <Github className="h-4 w-4" />
          </a>
          <button
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface/70 text-muted transition-colors hover:text-ink"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface/70 text-ink md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div
        className="h-0.5 origin-left grad-surface transition-transform duration-150"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      {/* Mobile sheet */}
      <div
        className={`fixed inset-x-0 top-16 z-40 origin-top border-b border-line bg-bg/95 backdrop-blur-xl transition-all duration-300 ease-golden md:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
      >
        <nav aria-label="Mobile" className="container-x flex flex-col py-4">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => go(link.id)}
              className={`flex items-center justify-between border-b border-line/60 py-4 text-left text-base ${
                active === link.id ? 'text-brand' : 'text-ink'
              }`}
            >
              {link.label}
              <span className="text-xs text-muted">0{navLinks.indexOf(link) + 1}</span>
            </button>
          ))}
          <a href={`mailto:${profile.email}`} className="btn-primary mt-5">
            Hire me
          </a>
        </nav>
      </div>
    </header>
  );
}
