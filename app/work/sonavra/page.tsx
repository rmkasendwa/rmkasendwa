import { requestLanguage } from '@/i18n/server';
import { translator } from '@/i18n/translate';
import NavigationArrow from '../../navigation-arrow';
import type { Metadata } from 'next';
import Link from 'next/link';

export async function generateMetadata(): Promise<Metadata> {
  const t = translator((await requestLanguage()).initialLocale);
  return {
    title: t('sonavra.metaTitle'),
    description: t('sonavra.metaDescription'),
  };
}

const decisions = [
  {
    title: 'sonavra.pipelineTitle',
    copy: 'sonavra.pipelineCopy',
  },

  {
    title: 'sonavra.durableTitle',
    copy: 'sonavra.durableCopy',
  },

  {
    title: 'sonavra.privateTitle',
    copy: 'sonavra.privateCopy',
  },

  {
    title: 'sonavra.hostingTitle',
    copy: 'sonavra.hostingCopy',
  },
] as const;

export default async function SonavraCaseStudy() {
  const t = translator((await requestLanguage()).initialLocale);

  return (
    <main className="case-study page-shell">
      <Link className="case-study-back" href="/#projects">
        <NavigationArrow /> {t('navigation.work')}
      </Link>
      <p className="eyebrow">{t('sonavra.category')}</p>
      <h1>
        Sonavra<span className="case-study-period">.</span>
      </h1>
      <p className="case-study-lead">{t('sonavra.lead')}</p>

      <div className="case-study-meta">
        <div>
          <span>{t('sonavra.roleLabel')}</span>
          <strong>{t('sonavra.role')}</strong>
        </div>

        <div>
          <span>{t('sonavra.stackLabel')}</span>
          <strong>Next.js · TypeScript · PostgreSQL · Whisper · Docker</strong>
        </div>

        <div>
          <span>{t('sonavra.statusLabel')}</span>
          <strong>{t('sonavra.status')}</strong>
        </div>
      </div>

      <section className="case-study-section">
        <p className="eyebrow">{t('sonavra.challenge')}</p>
        <h2>{t('sonavra.challengeTitle')}</h2>
        <p>{t('sonavra.problem')}</p>
      </section>

      <section className="case-study-section">
        <p className="eyebrow">{t('sonavra.decisions')}</p>
        <h2>{t('sonavra.decisionsTitle')}</h2>
        <div className="case-study-decisions">
          {decisions.map((decision, index) => (
            <article key={decision.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{t(decision.title)}</h3>
              <p>{t(decision.copy)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-study-section">
        <p className="eyebrow">{t('sonavra.outcome')}</p>
        <h2>{t('sonavra.outcomeTitle')}</h2>
        <p>{t('sonavra.summary')}</p>

        <a
          className="case-study-link"
          href="https://github.com/Infinite-Debugger/sonavra"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('navigation.source')}
        </a>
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
