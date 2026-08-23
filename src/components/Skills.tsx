import { useState } from 'react';
import Section from './Section';
import { skillGroups } from '../data/portfolio';

const marquee = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'Express',
  'PostgreSQL',
  'MongoDB',
  'Python',
  'Java',
  'Git',
  'Vite',
  'Jest',
  'REST APIs',
  'Accessibility',
];

export default function Skills() {
  const [activeId, setActiveId] = useState(skillGroups[0].id);
  const group = skillGroups.find((g) => g.id === activeId) ?? skillGroups[0];

  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={
        <>
          The stack I work in <span className="grad-text">every day</span>.
        </>
      }
      intro="Honest levels — strongest on the front end, growing fast on the back. Tap a category to explore."
    >
      <div className="reveal">
        <div
          role="tablist"
          aria-label="Skill categories"
          className="inline-flex flex-wrap gap-1 rounded-full border border-line bg-surface/70 p-1"
        >
          {skillGroups.map((g) => (
            <button
              key={g.id}
              role="tab"
              aria-selected={activeId === g.id}
              aria-controls={`panel-${g.id}`}
              id={`tab-${g.id}`}
              onClick={() => setActiveId(g.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ease-golden ${
                activeId === g.id
                  ? 'grad-surface text-white shadow-md shadow-brand/25'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`panel-${group.id}`}
          aria-labelledby={`tab-${group.id}`}
          className="mt-8"
        >
          <p className="max-w-xl text-sm text-muted">{group.blurb}</p>
          <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {group.skills.map((skill, i) => (
              <li key={skill.name} className="group">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-sm font-semibold text-ink">{skill.name}</h3>
                  <span className="text-xs text-muted tnum">{skill.level}%</span>
                </div>
                <div
                  className="mt-2 h-2 overflow-hidden rounded-full bg-surface2"
                  role="progressbar"
                  aria-valuenow={skill.level}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${skill.name} proficiency`}
                >
                  <div
                    key={`${group.id}-${skill.name}`}
                    className="h-full rounded-full grad-surface transition-[width] duration-1000 ease-golden"
                    style={{ width: `${skill.level}%`, transitionDelay: `${i * 90}ms` }}
                  />
                </div>
                <p className="mt-2 text-xs text-muted">{skill.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Infinite marquee */}
      <div
        className="reveal relative mt-14 overflow-hidden border-y border-line py-5"
        aria-hidden="true"
      >
        <div className="flex w-max animate-marquee gap-3">
          {[...marquee, ...marquee].map((item, i) => (
            <span key={`${item}-${i}`} className="chip whitespace-nowrap">
              {item}
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent" />
      </div>
    </Section>
  );
}
