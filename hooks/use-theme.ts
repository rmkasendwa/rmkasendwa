import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';

export function useTheme() {
  const wipe = useRef<ViewTransition | null>(null);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    let saved = null;
    try {
      saved = localStorage.getItem('portfolio-theme');
    } catch {
      /* Use device theme. */
    }

    const initial =
      saved === 'light' || saved === 'dark'
        ? saved
        : matchMedia('(prefers-color-scheme: light)').matches
          ? 'light'
          : 'dark';

    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  const applyTheme = () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';

    setTheme(next);
    document.documentElement.dataset.theme = next;

    try {
      localStorage.setItem('portfolio-theme', next);
    } catch {
      /* In-memory only. */
    }
  };

  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;

    wipe.current?.skipTransition();

    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyTheme();
      return;
    }

    // Use the switch itself for the wide mobile row, including keyboard activation.
    const control = event.currentTarget.querySelector('.drawer-switch') ?? event.currentTarget;
    const rect = control.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)));

    root.dataset.themeWipe = '';
    root.style.setProperty('--wipe-origin', `${x}px ${y}px`);
    root.style.setProperty('--wipe-radius', `${radius}px`);

    // Capture the updated switch and palette in the same frame.
    const transition = document.startViewTransition(() => flushSync(applyTheme));

    wipe.current = transition;

    void transition.finished.finally(() => {
      if (wipe.current === transition) {
        wipe.current = null;
        delete root.dataset.themeWipe;
        root.style.removeProperty('--wipe-origin');
        root.style.removeProperty('--wipe-radius');
      }
    });
  };

  return { theme, toggleTheme };
}
