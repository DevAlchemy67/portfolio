import { useEffect, useRef } from 'react';

/** Animated gradient orbs, grid overlay and a cursor-following glow. */
export default function Background() {
  const glow = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = glow.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(hover: none)').matches) return;

    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.opacity = '1';
        el.style.transform = `translate3d(${e.clientX - 240}px, ${e.clientY - 240}px, 0)`;
      });
    };
    const leave = () => {
      el.style.opacity = '0';
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-bg" />
      <div className="absolute inset-x-0 top-0 h-[70vh] grid-bg opacity-40 dark:opacity-60" />
      <div className="animate-float absolute -left-32 -top-24 h-[34rem] w-[34rem] rounded-full bg-brand/10 blur-[110px] dark:bg-brand/30" />
      <div
        className="animate-float absolute -right-24 top-[22vh] h-[30rem] w-[30rem] rounded-full bg-accent/[0.07] blur-[120px] dark:bg-accent/25"
        style={{ animationDelay: '-5s' }}
      />
      <div
        className="animate-float absolute bottom-[-10rem] left-1/3 h-[28rem] w-[28rem] rounded-full bg-aqua/[0.07] blur-[120px] dark:bg-aqua/20"
        style={{ animationDelay: '-9s' }}
      />
      <div
        ref={glow}
        className="absolute left-0 top-0 h-[480px] w-[480px] rounded-full opacity-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle, hsl(var(--brand) / 0.18), hsl(var(--accent) / 0.08) 45%, transparent 68%)',
        }}
      />
    </div>
  );
}
