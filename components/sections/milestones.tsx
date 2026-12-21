import { useTranslation } from '@/i18n/provider';
import { milestones } from '@/content/milestones';

export default function Milestones() {
  const { t } = useTranslation();

  return (
    <section className="reference-section section-wrap" id="milestones">
      <div className="section-heading milestone-heading">
        <h2>{t('milestones.title')}</h2>
      </div>
      <div className="milestone-list">
        {[...milestones].reverse().map((item) => (
          <article key={item.title}>
            <div className="milestone-marker" aria-hidden="true">
              <span />
            </div>
            <div className="milestone-card">
              <div className="milestone-card-heading">
                <h3>{t(item.title)}</h3>
                <span className="milestone-year">
                  {'yearKey' in item ? t(item.yearKey) : item.year}
                </span>
              </div>
              <p>{t(item.copy)}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
