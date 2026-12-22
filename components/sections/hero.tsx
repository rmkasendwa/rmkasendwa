import { useTranslation } from '@/i18n/provider';
import Image from 'next/image';
import { contact } from '@/content/profile';

const resume = 'https://drive.google.com/file/d/1cLoltLQBoGfKqyHL9CoLE6y1Hg8_jTJZ/view?usp=sharing';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <>
      {' '}
      <section className="reference-hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="reference-eyebrow">
            <span className="live-dot" /> {t('hero.availability')}
          </div>
          <h1>
            Ronald M. <strong>Kasendwa</strong>
            <span className="title-dot">.</span>
          </h1>
          <p className="hero-title">
            <span>{t('hero.role')}</span>
          </p>
          <p className="hero-summary">{t('hero.summary')}</p>
          <div className="hero-actions">
            <a className="primary-button" href={resume} target="_blank" rel="noopener noreferrer">
              {t('hero.resume')}{' '}
            </a>
            <a className="outline-button" href="#projects">
              {t('hero.projects')}{' '}
            </a>
          </div>

          <div className="hero-socials">
            <a href={contact.github} target="_blank" rel="noopener noreferrer">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.16a10.8 10.8 0 0 1 5.62 0c2.14-1.46 3.08-1.16 3.08-1.16.62 1.55.23 2.7.12 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.64 5.27-5.15 5.55.4.35.76 1.04.76 2.1v3.08c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
              </svg>
              GitHub
            </a>

            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3 9h4v12H3zm6 0h4v1.7c.8-1.2 2-2 3.7-2 3.7 0 4.3 2.5 4.3 5.7V21h-4v-6c0-1.5-.3-2.8-2-2.8s-2 1.4-2 2.8v6H9z" />
              </svg>
              LinkedIn
            </a>

            <a href={contact.email}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="3" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              {t('hero.email')}
            </a>
          </div>
        </div>

        <div className="hero-portrait-group">
          <div className="portrait-wrap">
            <img
              src="https://avatars.githubusercontent.com/u/11789085?v=4"
              alt={t('hero.photo')}
              width="400"
              height="400"
            />
          </div>

          <div className="hero-location">
            <span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              {t('social.location')}
            </span>
            <small>{t('hero.location')}</small>
          </div>
        </div>
      </section>
      <div className="hero-credibility section-wrap" aria-label={t('hero.experience')}>
        <div>
          <strong>{t('hero.years')}</strong>
          <span>{t('hero.engineering')}</span>
        </div>

        <div>
          <strong>{t('hero.global')}</strong>
          <span>{t('hero.teams')}</span>
        </div>

        <div>
          <strong>{t('hero.endToEnd')}</strong>
          <span>{t('hero.product')}</span>
        </div>
      </div>
      <div className="hero-companies section-wrap">
        <p>{t('hero.companies')}</p>
        <div className="company-marquee">
          <div className="company-marquee-track">
            {[0, 1].map((copy) => (
              <div
                className="company-marquee-group"
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
              >
                {[
                  'Rumble',
                  'Locals',
                  'Formula Monks',
                  'TheoremOne',
                  'PayWay',
                  'awamo',
                  'Infoclan',
                  'Webmania / KillerDesignz',
                  'Skattebasserne',
                  'Tensora / Patrol',
                ].map((name) => (
                  <span key={name}>
                    {name === 'Rumble' ? (
                      <Image
                        className="company-wordmark"
                        src="/logos/rumble.svg"
                        alt="Rumble"
                        width={111}
                        height={28}
                      />
                    ) : name === 'Locals' ? (
                      <Image
                        className="company-wordmark"
                        src="/logos/locals.svg"
                        alt="Locals"
                        width={133}
                        height={28}
                      />
                    ) : name === 'awamo' ? (
                      <Image
                        className="company-wordmark"
                        src="/logos/awamo.svg"
                        alt="awamo"
                        width={84}
                        height={28}
                      />
                    ) : name === 'TheoremOne' ? (
                      <Image
                        className="company-wordmark"
                        src="/logos/theoremone.svg"
                        alt="TheoremOne"
                        width={184}
                        height={22}
                      />
                    ) : name === 'Formula Monks' ? (
                      <Image
                        className="company-wordmark"
                        src="/logos/monks.svg"
                        alt="Formula Monks"
                        width={132}
                        height={28}
                      />
                    ) : name === 'PayWay' ? (
                      <Image
                        className="company-wordmark"
                        src="/logos/payway.png"
                        alt="PayWay"
                        width={125}
                        height={28}
                      />
                    ) : name === 'Tensora / Patrol' ? (
                      <Image
                        className="company-wordmark"
                        src="/logos/tensora.svg"
                        alt="Tensora / Patrol"
                        width={183}
                        height={28}
                      />
                    ) : (
                      name
                    )}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
