import { requestLanguage } from '@/i18n/server';
import { translator } from '@/i18n/translate';
import NavigationArrow from '../navigation-arrow';
import Link from 'next/link';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const t = translator((await requestLanguage()).initialLocale);
  return {
    title: t('articles.metaTitle'),
    description: t('articles.metaDescription'),
  };
}

const notes = [
  {
    title: 'notes.jobs',
    topic: 'notes.architecture',
    paragraphs: ['articles.jobsIntro', 'articles.jobsBody'],
    link: '/work/sonavra',
  },

  {
    title: 'notes.checkout',
    topic: 'notes.payments',
    paragraphs: ['articles.checkoutIntro', 'articles.checkoutBody'],
    link: '/work/unified-payments',
  },

  {
    title: 'notes.workflow',
    topic: 'notes.product',
    paragraphs: ['articles.workflowIntro', 'articles.workflowBody'],
    link: '/projects/formula-monks-topology',
  },
] as const;

export default async function Notes() {
  const t = translator((await requestLanguage()).initialLocale);

  return (
    <main className="section-wrap project-case">
      <Link className="detail-nav-link" href="/#engineering-notes">
        <NavigationArrow /> {t('navigation.back')}
      </Link>
      <h1>{t('notes.title')}</h1>
      <p className="case-lead">{t('articles.intro')}</p>
      {notes.map((note, i) => (
        <section key={t(note.title)} id={'note-' + (i + 1)}>
          <p className="project-category-line">{t(note.topic)}</p>
          <h2>{t(note.title)}</h2>
          {note.paragraphs.map((p) => (
            <p key={p}>{t(p)}</p>
          ))}
          <Link className="detail-nav-link" href={note.link}>
            {t('notes.related')} <NavigationArrow direction="right" />
          </Link>
        </section>
      ))}
    </main>
  );
}
