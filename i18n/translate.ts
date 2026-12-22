import type { Locale } from './config';
import en from './messages/en';
import fr from './messages/fr';
import de from './messages/de';
import es from './messages/es';
import da from './messages/da';
import ar from './messages/ar';
import sv from './messages/sv';

export const messages = { en, fr, de, es, da, sv, ar } satisfies Record<Locale, typeof en>;

type Schema = typeof en;
export type Key = { [D in keyof Schema]: `${D}.${keyof Schema[D] & string}` }[keyof Schema];

export function interpolate(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (token, key: string) =>
    Object.hasOwn(values, key) ? String(values[key]) : token,
  );
}

export function translator(locale: Locale) {
  const current: Record<string, Record<string, string>> = messages[locale];
  const fallback: Record<string, Record<string, string>> = en;

  return (key: Key, values?: Record<string, string | number>) => {
    const [domain, id] = key.split('.');
    const text = current?.[domain]?.[id] || fallback[domain][id];

    return values ? interpolate(text, values) : text;
  };
}
