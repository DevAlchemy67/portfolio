import { ArrowDown, ArrowUpRight, MapPin, Sparkles } from 'lucide-react';
import { Github } from './BrandIcons';
import { profile } from '../data/portfolio';
import { useCountUp, useTypewriter } from '../hooks';

function Stat({
  value,
  suffix,
  label,
  decimals = 0,
}: {
  value: number;
  suffix?: string;
  label: string;
  decimals?: number;
}) {
  const { ref, value: shown } = useCountUp(value, decimals);
  return (
    <div>
      <p className="font-display text-2xl font-semibold tnum">
        <span ref={ref}>{shown}</span>
        <span className="grad-text">{suffix}</span>
      </p>
      <p className="mt-1 text-xs text-muted">{label}</p>
    </div>
  );
}

const codePreview = `const tasha = {
  role: "Full Stack Developer",
  school: "Bronx Community College",
  stack: ["React", "TypeScript", "Node"],
  openTo: ["internships", "junior roles"],
  ship: () => "let's build something",
};`;

export default function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section id="home" className="relative scroll-mt-24 pb-20 pt-28 sm:pb-28 sm:pt-36">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="min-w-0">
          <div className="reveal flex flex-wrap items-center gap-2">
            {profile.available && (
              <span className="chip border-emerald-500/40 text-emerald-600 dark:text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Open to internships & junior roles
              </span>
            )}
            <span className="chip">
              <MapPin className="h-3 w-3" />
              {profile.location}
            </span>
          </div>

          <h1
            className="reveal mt-6 font-display text-[clamp(2.5rem,7vw,4.5rem)] font-semibold leading-[1.02] tracking-tight"
            style={{ transitionDelay: '60ms' }}
          >
            {profile.name}
            <span className="block grad-text">building for the web.</span>
          </h1>

          <p
            className="reveal mt-5 font-mono text-sm text-muted sm:text-base"
            style={{ transitionDelay: '120ms' }}
            aria-live="polite"
          >
            <span className="text-brand">&gt;</span> {typed}
            <span className="ml-0.5 inline-block h-4 w-[2px] animate-blink bg-accent align-middle" />
          </p>

          <p
            className="reveal mt-6 max-w-xl text-muted"
            style={{ transitionDelay: '180ms' }}
          >
            {profile.summary}
          </p>

          <div
            className="reveal mt-8 flex flex-wrap items-center gap-3"
            style={{ transitionDelay: '240ms' }}
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary"
            >
              <Sparkles className="h-4 w-4" />
              See my work
            </a>
            <a href={`mailto:${profile.email}`} className="btn-ghost">
              Get in touch
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>

          <dl
            className="reveal mt-12 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4"
            style={{ transitionDelay: '300ms' }}
          >
            {profile.stats.map((s) => (
              <Stat
                key={s.label}
                value={s.value}
                suffix={s.suffix}
                label={s.label}
                decimals={'decimals' in s ? (s.decimals as number) : 0}
              />
            ))}
          </dl>
        </div>

        {/* Code card */}
        <div className="reveal min-w-0" style={{ transitionDelay: '160ms' }}>
          <div className="grad-ring glass overflow-hidden rounded-3xl shadow-2xl shadow-brand/10">
            <div className="flex items-center gap-2 border-b border-line/70 bg-surface2/60 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
              <span className="ml-2 font-mono text-xs text-muted">tasha.config.ts</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
              <code className="text-muted">
                {codePreview.split('\n').map((line, i) => (
                  <div key={i} className="whitespace-pre">
                    <span className="mr-4 select-none text-line">{String(i + 1).padStart(2, '0')}</span>
                    <span
                      className={
                        line.includes('=>')
                          ? 'text-aqua'
                          : line.includes(':')
                            ? 'text-ink'
                            : 'text-brand'
                      }
                    >
                      {line}
                    </span>
                  </div>
                ))}
              </code>
            </pre>
            <div className="grid grid-cols-3 divide-x divide-line/70 border-t border-line/70 text-center">
              {['React', 'TypeScript', 'Tailwind'].map((t) => (
                <p key={t} className="py-3 text-xs font-medium text-muted">
                  {t}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="container-x mt-16 hidden items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink sm:flex"
      >
        <ArrowDown className="h-4 w-4 animate-bounce" />
        Scroll
      </a>
    </section>
  );
}
