type IconProps = { className?: string };

/** GitHub mark (brand icons are not part of the icon library, so it lives here). */
export function Github({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12.02c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.55v-1.94c-3.2.7-3.88-1.54-3.88-1.54-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.78 2.7 1.27 3.36.97.1-.75.4-1.27.73-1.56-2.56-.29-5.25-1.29-5.25-5.74 0-1.27.45-2.3 1.19-3.11-.12-.3-.52-1.48.11-3.08 0 0 .97-.31 3.18 1.19a10.9 10.9 0 0 1 5.8 0c2.2-1.5 3.17-1.19 3.17-1.19.63 1.6.23 2.78.12 3.08.74.81 1.19 1.84 1.19 3.11 0 4.46-2.7 5.44-5.27 5.73.42.36.79 1.08.79 2.18v3.23c0 .31.2.66.8.55A11.5 11.5 0 0 0 23.5 12.02C23.5 5.66 18.35.5 12 .5Z" />
    </svg>
  );
}

/** LinkedIn mark. */
export function Linkedin({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM2.9 9.75h4.16V21H2.9V9.75Zm6.77 0h3.99v1.54h.06c.56-1.02 1.92-2.1 3.95-2.1 4.22 0 5 2.62 5 6.02V21h-4.15v-4.94c0-1.18-.02-2.7-1.67-2.7-1.68 0-1.93 1.29-1.93 2.61V21H9.67V9.75Z" />
    </svg>
  );
}
