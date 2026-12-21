import Home from './reference-home';
import { requestLanguage } from '@/i18n/server';

export default async function Page() {
  return <Home {...await requestLanguage()} />;
}
