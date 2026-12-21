import { useTranslation } from '@/i18n/provider';
import Link from 'next/link';
export default function Notes() {
  const { t } = useTranslation();
  return (
    <section className="reference-section section-wrap" id="engineering-notes">
      <div className="section-heading">
        <h2>{t('notes.title')}</h2>
        <p>{t('notes.intro')}</p>
      </div>
      <div className="portfolio-engagements">
        {['Background Job Design', 'Beyond Checkout', 'Workflow Automation'].map((title, i) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{['Architecture', 'Payments', 'Product engineering'][i]}</p>
            <Link href={'/notes#note-' + (i + 1)}>{t('notes.read')}</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
