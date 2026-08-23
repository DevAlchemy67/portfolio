import { Award, Briefcase, GraduationCap, Rocket } from 'lucide-react';
import Section from './Section';
import { certifications, timeline } from '../data/portfolio';

const iconFor = {
  work: Briefcase,
  school: GraduationCap,
  milestone: Rocket,
} as const;

export default function Journey() {
  return (
    <Section
      id="journey"
      eyebrow="Journey"
      title={
        <>
          Experience, school <span className="grad-text">and certifications</span>.
        </>
      }
      intro="Two years from first HTML file to shipping full stack features. Here is the path."
    >
      <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <ol className="relative space-y-8 border-l border-line pl-8">
          {timeline.map((entry, i) => {
            const Icon = iconFor[entry.kind];
            return (
              <li key={entry.title} className="reveal relative" style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="absolute -left-[2.65rem] grid h-9 w-9 place-items-center rounded-full border border-line bg-bg text-brand">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="font-mono text-xs uppercase tracking-wider text-brand">{entry.period}</p>
                <h3 className="mt-1 font-display text-lg font-semibold">{entry.title}</h3>
                <p className="text-sm text-muted">{entry.org}</p>
                <ul className="mt-3 space-y-1.5">
                  {entry.points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-sm text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>

        <div className="reveal">
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <Award className="h-4 w-4 text-brand" aria-hidden="true" />
            Certifications
          </h3>
          <ul className="mt-4 space-y-3">
            {certifications.map((cert) => (
              <li key={cert.name} className="grad-ring glass p-4">
                <p className="text-sm font-semibold text-ink">{cert.name}</p>
                <p className="mt-0.5 text-xs text-muted">
                  {cert.issuer} · {cert.year}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-6 grad-ring glass p-5">
            <h3 className="text-sm font-semibold">What I am aiming for</h3>
            <p className="mt-2 text-sm text-muted">
              A junior full stack or frontend role on a team that reviews code carefully and
              cares about the details users feel. Internships and part-time roles welcome while
              I finish my degree.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
