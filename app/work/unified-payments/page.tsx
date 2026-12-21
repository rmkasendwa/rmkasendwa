import { requestLanguage } from '@/i18n/server';
import { translator } from '@/i18n/translate';
import NavigationArrow from '../../navigation-arrow';
import type { Metadata } from 'next';
import Link from 'next/link';

export async function generateMetadata(): Promise<Metadata> {
  const t = translator((await requestLanguage()).initialLocale);
  return {
    title: t('payments.metaTitle'),
    description: t('payments.metaDescription'),
  };
}

const areas = [
  ['payments.statusTitle', 'payments.statusCopy'],
  ['payments.methodsTitle', 'payments.methodsCopy'],
  ['payments.walletTitle', 'payments.walletCopy'],
  ['payments.integrationTitle', 'payments.integrationCopy'],
] as const;

export default async function PaymentCaseStudy() {
  const t = translator((await requestLanguage()).initialLocale);

  return (
    <main className="case-study page-shell">
      <Link className="case-study-back" href="/#projects">
        <NavigationArrow /> {t('navigation.work')}
      </Link>
      <p className="eyebrow">{t('payments.category')}</p>
      <h1>
        Unified<span className="case-study-period">.</span>
      </h1>
      <p className="case-study-lead">{t('payments.lead')}</p>
      <div className="case-study-meta">
        <div>
          <span>{t('payments.companyLabel')}</span>
          <strong>Rumble</strong>
        </div>

        <div>
          <span>{t('payments.roleLabel')}</span>
          <strong>{t('payments.role')}</strong>
        </div>

        <div>
          <span>{t('payments.focusLabel')}</span>
          <strong>{t('payments.focus')}</strong>
        </div>
      </div>

      <section className="case-study-section">
        <p className="eyebrow">{t('payments.challenge')}</p>
        <h2>{t('payments.challengeTitle')}</h2>
        <p>{t('payments.problem')}</p>
      </section>

      <section className="case-study-section">
        <p className="eyebrow">{t('payments.contributions')}</p>
        <h2>{t('payments.contributionsTitle')}</h2>
        <div className="case-study-decisions">
          {areas.map(([title, copy], index) => (
            <article key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{t(title)}</h3>
              <p>{t(copy)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-study-section">
        <p className="eyebrow">{t('payments.lessons')}</p>
        <h2>{t('payments.lessonsTitle')}</h2>
        <p>{t('payments.summary')}</p>
      </section>

      <footer className="case-study-footer">
        <Link className="detail-nav-link" href="/#projects">
          <NavigationArrow /> {t('navigation.selected')}
        </Link>
        <a href="mailto:kasendwaronald@gmail.com">{t('navigation.discuss')}</a>
      </footer>
    </main>
  );
}
