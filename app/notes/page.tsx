import { requestLanguage } from '@/i18n/server';
import { translator } from '@/i18n/translate';
import NavigationArrow from '../navigation-arrow';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Engineering Notes',
  description:
    'Practical perspectives on product engineering, payments and asynchronous processing.',
};

const notes = [
  {
    title: 'notes.jobs',
    topic: 'notes.architecture',
    paragraphs: [
      'In Sonavra, uploading audio and processing it are separate operations. A request should not need to stay open while speech recognition runs. Persisting job state makes progress and failure visible independently of the original request.',
      'The design questions are practical: how does a worker recover after a restart, what happens when a job is retried, and how can a user distinguish pending work from a failed operation? These questions belong in the initial architecture, not only in production incident reviews.',
    ],
    link: '/work/sonavra',
  },

  {
    title: 'notes.checkout',
    topic: 'notes.payments',
    paragraphs: [
      'A unified payment experience brings together plans, billing details, promotions, payment methods and payment status. The interface needs to make these related states understandable without hiding the complexity of the underlying integrations.',
      'Reusable components are valuable when they preserve clear responsibilities. Payment method selection, validation and status feedback should have explicit boundaries so that changes to one part of the checkout do not unnecessarily affect the others.',
    ],
    link: '/work/unified-payments',
  },

  {
    title: 'notes.workflow',
    topic: 'notes.product',
    paragraphs: [
      'Configurable automation is useful when teams have recurring processes that vary in their details. The challenge is to represent those differences without creating an abstraction that is harder to maintain than the original workflow.',
      'Clear configuration, observable execution and understandable failure states are useful design goals. Start with the real operational process and let repeated needs justify additional flexibility.',
    ],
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
      <p className="case-lead">
        Practical perspectives drawn from the products and systems I work on.
      </p>
      {notes.map((note, i) => (
        <section key={t(note.title)} id={'note-' + (i + 1)}>
          <p className="project-category-line">{t(note.topic)}</p>
          <h2>{t(note.title)}</h2>
          {note.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <Link className="detail-nav-link" href={note.link}>
            {t('notes.related')} <NavigationArrow direction="right" />
          </Link>
        </section>
      ))}
    </main>
  );
}
