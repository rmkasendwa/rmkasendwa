import { useTranslation } from '@/i18n/provider';

export default function Education() {
  const { t } = useTranslation();

  return (
    <section className="reference-section section-wrap" id="education">
      <div className="section-heading">
        <h2>
          {t('education.heading')} <em>{t('education.emphasis')}</em>
        </h2>
      </div>

      <article className="education-card">
        <div className="education-symbol">🎓</div>
        <div>
          <h3>{t('education.degree')}</h3>
          <p>{t('education.foundation')}</p>
        </div>
      </article>

      <article className="education-card" style={{ marginTop: 16 }}>
        <div className="education-symbol" aria-hidden="true">
          📚
        </div>
        <div>
          <h3>{t('education.independent')}</h3>
          <p>{t('education.study')}</p>
          <p className="education-resources">
            <a href="https://ocw.mit.edu/" target="_blank" rel="noopener noreferrer">
              MIT OpenCourseWare
            </a>
            <a href="https://pll.harvard.edu/" target="_blank" rel="noopener noreferrer">
              {t('education.harvard')}
            </a>
          </p>
        </div>
      </article>
    </section>
  );
}
