import { useTranslation } from '@/i18n/provider';
import { useState } from 'react';
import { contact, technologies } from '@/content/profile';
export default function About() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  return (
    <section className="reference-section section-wrap" id="about">
      <div className="section-heading">
        <h2>
          {t('about.heading')} <em>{t('about.emphasis')}</em>
        </h2>
      </div>
      <div className="about-layout">
        <div className="about-copy">
          <p className="lead">{t('about.intro')}</p>
          <p>{t('about.stack')}</p>
          <p>{t('about.ai')}</p>
          <p>{t('about.principles')}</p>
          <p>{t('about.learning')}</p>
          <div className="availability">{t('about.remote')}</div>
        </div>
        <div className="about-highlight">
          <span>{t('about.core')}</span>
          <div className="code-card">
            <div className="mock-toolbar">
              <i />
              <i />
              <i />
              <span>engineer.ts</span>
            </div>
            <pre>
              <code>
                <span>const</span>
                {
                  ' engineer = {\n  name: "Ronald",\n  stack: ["TypeScript", "React", "Node.js"],\n  passion: "Building useful products",\n  available: true\n};'
                }
              </code>
            </pre>
          </div>
          <p>{t('about.range')}</p>
        </div>
        <div className="bento-extra bento-tech">
          <div className="tech-cloud">
            {[
              'TypeScript',
              'React',
              'Next.js',
              'Node.js',
              'AWS',
              'Docker',
              'PostgreSQL',
              'GraphQL',
              'Terraform',
              'GitHub',
            ].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <h3>{t('about.passion')}</h3>
          <p>{t('about.product')}</p>
        </div>
        <div className="bento-extra">
          <h3>{t('about.inquiry')}</h3>
          <button
            className="outline-button copy-email"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(contact.email.replace('mailto:', ''));
                setCopied(true);
              } catch {
                setCopied(false);
              }
            }}
          >
            {copied ? t('about.copied') : t('about.copy')}
          </button>
        </div>
      </div>
      <h3 className="subheading">{t('about.skills')}</h3>
      <div className="skills-grid">
        {technologies.map((group) => (
          <article key={group.category}>
            <h4>
              {(
                {
                  Frontend: t('about.frontend'),
                  Backend: t('about.backend'),
                  Data: t('about.data'),
                  Infrastructure: t('about.infrastructure'),
                  Tooling: t('about.tooling'),
                  'Testing & Quality': t('about.quality'),
                } as Record<string, string>
              )[group.category] || group.category}
            </h4>
            <div className="skill-tags">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
        <article>
          <h4>{t('about.automation')}</h4>
          <div className="skill-tags">
            {[
              'LLM integration',
              'RAG',
              'Whisper',
              'AI agents',
              'MCP',
              'Codex',
              'Claude',
              'Cursor',
            ].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
