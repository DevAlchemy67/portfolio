type Props = { className?: string; title?: string };

/** Custom mark: a bracketed "T" ascending — code + growth. */
export default function Logo({ className = 'h-8 w-8', title = 'Tasha Rodriguez' }: Props) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="logoGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="hsl(258 95% 66%)" />
          <stop offset="0.55" stopColor="hsl(320 90% 64%)" />
          <stop offset="1" stopColor="hsl(187 95% 52%)" />
        </linearGradient>
      </defs>
      <rect x="1.25" y="1.25" width="29.5" height="29.5" rx="9" stroke="url(#logoGrad)" strokeWidth="2.5" />
      <path d="M9.5 11h13" stroke="url(#logoGrad)" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M16 11v11.5" stroke="url(#logoGrad)" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M20.5 22.5l4-4-4-4"
        stroke="url(#logoGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.75"
      />
    </svg>
  );
}
