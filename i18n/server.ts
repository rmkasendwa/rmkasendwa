import { cookies, headers } from 'next/headers';
import { languageKey, parseAcceptLanguage, resolveLanguage, resolvePreference } from './config';

export async function requestLanguage() {
  const initialPreference = resolvePreference((await cookies()).get(languageKey)?.value);
  const languages = parseAcceptLanguage((await headers()).get('accept-language') ?? '');

  return { initialPreference, initialLocale: resolveLanguage(initialPreference, languages) };
}
