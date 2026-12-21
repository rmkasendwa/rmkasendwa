import { requestLanguage } from '@/i18n/server';
import { translator } from '@/i18n/translate';
import NavigationArrow from '../navigation-arrow';
import Link from 'next/link';

export default async function Credits() {
  const t = translator((await requestLanguage()).initialLocale);

  return (
    <main style={{ maxWidth: 720, margin: '80px auto', padding: '24px', lineHeight: 1.8 }}>
      <Link className="detail-nav-link" href="/">
        <NavigationArrow /> {t('navigation.back')}
      </Link>
      <h1>{t('navigation.assets')}</h1>
      <h2>{t('navigation.planet')}</h2>
      <p>
        3D model by cmzw.{' '}
        <a href="https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70">
          {t('navigation.model')}
        </a>
        , licensed under{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/">
          Creative Commons Attribution 4.0 International
        </a>
        . The model is displayed with custom lighting, scale and rotation.
      </p>
    </main>
  );
}
