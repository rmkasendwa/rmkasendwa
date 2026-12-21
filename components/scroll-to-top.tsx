import { useEffect, useRef, useState } from 'react';

export default function ScrollToTop({ drawerOpen, label }: { drawerOpen: boolean; label: string }) {
  const button = useRef<HTMLButtonElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;

      const root = document.scrollingElement || document.documentElement;
      const y = root.scrollTop;
      const hero = document.getElementById('home');
      const header = document.querySelector('.reference-header');
      const threshold = hero
        ? hero.getBoundingClientRect().bottom + y - (header?.getBoundingClientRect().bottom ?? 0)
        : window.innerHeight;
      const max = root.scrollHeight - root.clientHeight;

      setVisible(max > 0 && y > Math.max(240, threshold));
      ring.current?.setAttribute(
        'stroke-dashoffset',
        String(100 * (1 - Math.min(1, Math.max(0, max > 0 ? y / max : 0)))),
      );
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const observer = new ResizeObserver(schedule);

    observer.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const shown = visible && !drawerOpen;

  return (
    <button
      ref={button}
      type="button"
      className={`scroll-to-top${shown ? ' is-visible' : ''}`}
      aria-label={label}
      title={label}
      aria-hidden={!shown}
      tabIndex={shown ? 0 : -1}
      disabled={!shown}
      onClick={() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
      }}
    >
      <svg viewBox="0 0 48 48" width="48" height="48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="22" className="scroll-top-track" strokeWidth="1.5" />
        <circle
          ref={ring}
          cx="24"
          cy="24"
          r="22"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset="100"
          transform="rotate(-90 24 24)"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M24 32V16m-7 7 7-7 7 7"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
