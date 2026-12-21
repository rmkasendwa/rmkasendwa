import { useState, useEffect } from 'react';

export function useTheme() {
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

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';

    setTheme(next);
    document.documentElement.dataset.theme = next;

    try {
      localStorage.setItem('portfolio-theme', next);
    } catch {
      /* In-memory only. */
    }
  };

  return { theme, toggleTheme };
}
