export const supported = ['en', 'fr', 'de', 'es', 'da', 'sv', 'ar'] as const;

export type Locale = (typeof supported)[number];
export type Preference = Locale | 'auto';

export const languageKey = 'portfolio-language';

export function direction(locale: Locale) {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export function isSupportedLocale(value: string | null | undefined): value is Locale {
  return typeof value === 'string' && supported.some((code) => code === value);
}

export function detectLocale(languages: readonly string[]): Locale {
  for (const language of languages) {
    const base = language.trim().toLowerCase().split('-')[0];
    if (isSupportedLocale(base)) return base;
  }

  return 'en';
}

export function parseAcceptLanguage(header: string): string[] {
  return header
    .split(',')
    .map((entry) => {
      const [language, ...params] = entry.trim().split(';');
      const q = params.find((p) => p.trim().startsWith('q='));

      return { language, quality: q ? Number(q.trim().slice(2)) : 1 };
    })
    .filter((x) => x.quality > 0 && x.quality <= 1)
    .sort((a, b) => b.quality - a.quality)
    .map((x) => x.language);
}

export function resolvePreference(cookie?: string | null, stored?: string | null): Preference {
  if (isSupportedLocale(cookie)) return cookie;

  return cookie !== 'auto' && isSupportedLocale(stored) ? stored : 'auto';
}

export function resolveLanguage(preference: Preference, languages: readonly string[]) {
  return preference === 'auto' ? detectLocale(languages) : preference;
}
