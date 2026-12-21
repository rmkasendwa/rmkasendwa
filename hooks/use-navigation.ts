import { useEffect, useState } from 'react';

export const sections = [
  'home',
  'about',
  'experience',
  'education',
  'projects',
  'milestones',
  'contact',
] as const;

export function useNavigation(drawerOpen: boolean) {
  useEffect(() => {
    let frame = 0;

    const restoreFragment = (event?: HashChangeEvent) => {
      const hash = window.location.hash;
      if (!hash) return;

      const fragment = hash.split('#').filter(Boolean).pop();
      const id = fragment === 'work' ? 'projects' : fragment;
      if (!id) return;

      const target = document.getElementById(id);
      if (!target) return;

      if (hash !== '#' + id)
        window.history.replaceState(
          window.history.state,
          '',
          window.location.pathname + window.location.search + '#' + id,
        );

      if (frame) cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() =>
        target.scrollIntoView({
          block: 'start',
          behavior:
            event && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
              ? 'smooth'
              : 'instant',
        }),
      );
    };

    restoreFragment();
    window.addEventListener('hashchange', restoreFragment);

    return () => {
      window.removeEventListener('hashchange', restoreFragment);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const ids = sections;
    let frame = 0;

    const update = () => {
      frame = 0;

      const header = document.querySelector('.reference-header');
      const headerBottom = Math.max(0, header?.getBoundingClientRect().bottom ?? 0);
      const offset = Math.min(
        window.innerHeight * 0.45,
        headerBottom + Math.min(120, window.innerHeight * 0.25),
      );
      let current = 'home';

      for (const id of ids) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= offset) current = id;
      }

      if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
      )
        current = 'contact';

      setActiveSection(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    document.addEventListener('scroll', schedule, { passive: true, capture: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);

    const observer = new ResizeObserver(schedule);

    observer.observe(document.body);
    update();

    return () => {
      window.removeEventListener('scroll', schedule);
      document.removeEventListener('scroll', schedule, true);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [drawerOpen]);

  return activeSection;
}
