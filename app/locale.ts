const supported = ['en', 'fr', 'de', 'es', 'da', 'sv'];
export function isSupportedLocale(value: string | null | undefined): value is string {
  return typeof value === 'string' && supported.includes(value);
}
export function detectLocale(languages: readonly string[]): string {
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
