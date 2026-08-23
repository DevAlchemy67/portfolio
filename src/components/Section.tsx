import type { ReactNode } from 'react';

type Props = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  children: ReactNode;
  className?: string;
};

export default function Section({ id, eyebrow, title, intro, children, className = '' }: Props) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-28 ${className}`}>
      <div className="container-x">
        <header className="reveal max-w-2xl">
          <p className="eyebrow">
            <span className="h-px w-8 grad-surface" aria-hidden="true" />
            {eyebrow}
          </p>
          <h2 className="mt-4 font-display text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-[1.12] tracking-tight">
            {title}
          </h2>
          {intro && <p className="mt-4 text-muted">{intro}</p>}
        </header>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
