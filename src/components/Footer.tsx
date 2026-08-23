import { Heart, Mail } from 'lucide-react';
import { Github } from './BrandIcons';
import Logo from './Logo';
import { navLinks, profile } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="container-x grid gap-8 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <a href="#home" className="flex items-center gap-2.5 font-display text-base font-semibold">
            <Logo className="h-8 w-8" />
            Tasha<span className="grad-text">.dev</span>
          </a>
          <p className="mt-3 max-w-xs text-sm text-muted">
            {profile.program} student at {profile.school}, building toward a full stack career in
            New York City.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">Sections</h2>
          <ul className="mt-3 space-y-2">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="text-sm text-muted transition-colors hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">Elsewhere</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </li>
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x mt-10 flex flex-col items-start justify-between gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p className="inline-flex items-center gap-1.5">
          Built with React, TypeScript & Tailwind
          <Heart className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
        </p>
      </div>
    </footer>
  );
}
