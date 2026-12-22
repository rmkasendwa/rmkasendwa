'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  type Locale,
  type Preference,
  direction,
  languageKey,
  resolveLanguage,
  resolvePreference,
} from './config';
import { translator } from './translate';

export interface InitialLanguage {
  initialLocale: Locale;
  initialPreference: Preference;
}

interface LanguageContext {
  locale: Locale;
  preference: Preference;
  changeLocale: (next: Preference) => void;
  t: ReturnType<typeof translator>;
}

const Context = createContext<LanguageContext | null>(null);

export function useTranslation() {
  const value = useContext(Context);
  if (!value) throw new Error('Missing LanguageProvider');

  return value;
}

function persist(next: Preference) {
  try {
    if (next === 'auto') localStorage.removeItem(languageKey);
    else localStorage.setItem(languageKey, next);
  } catch {
    /* Storage may be disabled. */
  }

  try {
    document.cookie =
      languageKey +
      '=' +
      (next === 'auto' ? 'auto; Max-Age=0' : next + '; Max-Age=31536000') +
      '; Path=/; SameSite=Lax' +
      (location.protocol === 'https:' ? '; Secure' : '');
  } catch {
    /* Keep the in-memory preference in restricted browsers. */
  }
}

export function LanguageProvider({
  children,
  initialLocale,
  initialPreference,
}: InitialLanguage & { children: ReactNode }) {
  const [locale, setLocale] = useState(initialLocale);
  const [preference, setPreference] = useState(initialPreference);

  function changeLocale(next: Preference) {
    setPreference(next);
    setLocale(resolveLanguage(next, navigator.languages));
    persist(next);
  }

  useEffect(() => {
    let stored = null;
    try {
      stored = localStorage.getItem(languageKey);
    } catch {
      /* Use server preference. */
    }

    const next = resolvePreference(initialPreference === 'auto' ? null : initialPreference, stored);

    if (next !== 'auto') changeLocale(next);
    else setLocale(resolveLanguage('auto', navigator.languages));

    const sync = (event: StorageEvent) => {
      if (event.key === languageKey || event.key === null)
        changeLocale(resolvePreference(null, event.newValue));
    };

    window.addEventListener('storage', sync);

    return () => window.removeEventListener('storage', sync);
  }, [initialPreference]);

  useEffect(() => {
    if (preference !== 'auto') return;

    const sync = () => setLocale(resolveLanguage('auto', navigator.languages));

    window.addEventListener('languagechange', sync);

    return () => window.removeEventListener('languagechange', sync);
  }, [preference]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = direction(locale);

    // Streamed metadata can arrive after hydration with the server's earlier language.
    const title = 'Ronald M. Kasendwa | ' + translator(locale)('hero.role');

    const syncTitle = () => {
      if (location.pathname === '/' && document.title !== title) document.title = title;
    };

    syncTitle();

    const observer = new MutationObserver(syncTitle);

    observer.observe(document.head, { childList: true, subtree: true, characterData: true });

    return () => observer.disconnect();
  }, [locale]);

  return (
    <Context.Provider value={{ locale, preference, changeLocale, t: translator(locale) }}>
      {children}
    </Context.Provider>
  );
}
