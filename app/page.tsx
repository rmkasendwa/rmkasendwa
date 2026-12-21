import { cookies, headers } from 'next/headers';
import Home from './reference-home';
import { detectLocale, isSupportedLocale, parseAcceptLanguage } from './locale';

export default async function Page() {
  const saved = (await cookies()).get('portfolio-language')?.value;
  const preference = isSupportedLocale(saved) ? saved : 'auto';
  const initialLocale =
    preference === 'auto'
      ? detectLocale(parseAcceptLanguage((await headers()).get('accept-language') || ''))
      : preference;
  return <Home initialLocale={initialLocale} initialPreference={preference} />;
}
