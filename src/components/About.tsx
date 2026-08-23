import { BookOpen, SquareCode, GraduationCap, Users } from 'lucide-react';
import Section from './Section';
import { learningNow, profile } from '../data/portfolio';

const facts = [
  { icon: GraduationCap, label: 'Studying', value: `${profile.program}, ${profile.school}` },
  { icon: SquareCode, label: 'Focus', value: 'React · TypeScript · Node · Postgres' },
  { icon: Users, label: 'Also does', value: 'Peer tutoring & open source reviews' },
  { icon: BookOpen, label: 'Reading', value: 'Refactoring UI · Designing Data-Intensive Apps' },
];

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <>
          A student who ships, <span className="grad-text">not just submits</span>.
        </>
      }
      intro={profile.tagline}
    >
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="reveal space-y-5 text-[17px] leading-relaxed text-muted">
          {profile.longAbout.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
          <blockquote className="grad-ring glass border-l-2 border-l-brand p-5 text-ink">
            <p className="font-display text-lg leading-snug">
              “Learn it, build it, then explain it to someone else — that is when it sticks.”
            </p>
            <footer className="mt-2 text-xs text-muted">My rule for every new technology</footer>
          </blockquote>
        </div>

        <div className="space-y-4">
          <ul className="reveal glass divide-y divide-line/70 overflow-hidden">
            {facts.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex gap-4 p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-muted">{label}</span>
                  <span className="block text-sm text-ink">{value}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="reveal glass p-5" style={{ transitionDelay: '80ms' }}>
            <h3 className="text-sm font-semibold">Learning right now</h3>
            <ul className="mt-3 space-y-3">
              {learningNow.map((l) => (
                <li key={l.item} className="flex gap-3 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full grad-surface" aria-hidden="true" />
                  <span>
                    <span className="text-ink">{l.item}</span>
                    <span className="block text-xs text-muted">{l.why}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
