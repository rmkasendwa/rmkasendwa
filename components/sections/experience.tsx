import { useTranslation } from '@/i18n/provider';
import Image from 'next/image';
import { experience } from '@/content/experience';

export default function Experience() {
  const { t } = useTranslation();

  return (
    <section className="reference-section section-wrap" id="experience">
      <div className="section-heading">
        <h2>
          {t('experience.heading')} <em>{t('experience.emphasis')}</em>
        </h2>
      </div>
      <p className="experience-intro">{t('experience.intro')}</p>
      <div className="experience-list">
        {experience.map((job) => (
          <article key={job.company} className="experience-entry">
            <div className="experience-meta">
              <span className="experience-period">
                {typeof job.period === 'number' ? job.period : t(job.period)}
              </span>
              {job.type && <small>{t(job.type)}</small>}
            </div>

            <div className="experience-body">
              <div className="experience-role-heading">
                <div>
                  <h3>{t(job.role)}</h3>
                  <h4>{job.company}</h4>
                </div>
                {job.logo && (
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'flex-end',
                      alignItems: 'center',
                      gap: 12,
                    }}
                  >
                    <Image
                      className="company-wordmark experience-logo"
                      src={'/logos/' + job.logo}
                      alt=""
                      width={job.logoWidth ?? 120}
                      height={job.logo === 'theoremone.svg' ? 22 : 28}
                    />
                    {job.company === 'Locals Technologies / Rumble' && (
                      <Image
                        className="company-wordmark experience-logo"
                        src="/logos/rumble.svg"
                        alt="Rumble"
                        width={111}
                        height={28}
                      />
                    )}
                    {job.company === 'Formula Monks / TheoremOne' && (
                      <Image
                        className="company-wordmark experience-logo"
                        src="/logos/theoremone.svg"
                        alt="TheoremOne"
                        width={184}
                        height={22}
                      />
                    )}
                  </div>
                )}
              </div>
              <p>{t(job.description)}</p>
              {job.contributions.length > 0 && (
                <ul className="experience-contributions">
                  {job.contributions.map((item) => (
                    <li key={item}>{t(item)}</li>
                  ))}
                </ul>
              )}
              {job.tags.length > 0 && (
                <ul className="experience-tags" aria-label={t('experience.skills')}>
                  {job.tags
                    .map((tag) => (typeof tag === 'string' ? tag : t(tag.label)))
                    .map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="experience-consulting">
        <h3>{t('experience.consulting')}</h3>
        <p>{t('experience.independent')}</p>
        <a href="#projects">{t('experience.explore')}</a>
      </div>
    </section>
  );
}
