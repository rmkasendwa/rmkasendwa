'use client';

import { useTranslation } from '@/i18n/provider';
import Link from 'next/link';
import ProjectMockup from './project-mockup';
import './portfolio-extras.css';

const products = [
  {
    name: 'Market Intel',
    href: 'https://github.com/rmkasendwa/market-intel',
    description: 'products.market' as const,
  },
  { name: 'Sonavra', href: '/work/sonavra', description: 'products.sonavra' as const },
  {
    name: 'GlobeShift',
    href: 'https://github.com/rmkasendwa/globeshift',
    description: 'products.globe' as const,
  },
] as const;

export default function PortfolioExtras() {
  const { t } = useTranslation();
  const engagements = [
    [t('products.fullTime'), t('products.team')],
    [t('products.development'), t('products.idea')],
    [t('products.consulting'), t('products.architecture')],
  ];

  return (
    <>
      <section className="reference-section section-wrap" id="independent-products">
        <div className="section-heading">
          <h2>{t('products.title')}</h2>
          <p>{t('products.intro')}</p>
        </div>

        <div className="portfolio-spotlight">
          {products.map((p) => (
            <article key={p.name}>
              <div className="portfolio-spotlight-preview">
                <ProjectMockup
                  translate={t}
                  name={p.name}
                  label={t('projects.image', { name: p.name })}
                />
              </div>
              <div className="portfolio-extra-copy">
                <h3>{p.name}</h3>
                <p>{t(p.description)}</p>
                <Link href={p.href}>{t('products.explore')}</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="reference-section section-wrap" id="engagements">
        <div className="section-heading">
          <h2>{t('products.build')}</h2>
        </div>
        <div className="portfolio-engagements">
          {engagements.map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
              <a href="#contact">{t('products.contact')}</a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
