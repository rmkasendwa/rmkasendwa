'use client';

import { useTranslation } from '@/i18n/provider';

export default function AIEngineering() {
  const { t } = useTranslation();

  return (
    <section className="reference-section section-wrap" id="ai-engineering">
      <div className="section-heading">
        <h2>{t('ai.title')}</h2>
        <p>{t('ai.intro')}</p>
      </div>

      <div className="ai-capabilities">
        <article>
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3v18M5 7h14M5 17h14M5 7v10M19 7v10M9 12h6" />
          </svg>
          <h3>{t('ai.application')}</h3>
          <p>{t('ai.integration')}</p>
        </article>

        <article>
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 3h6v6H5zM13 15h6v6h-6zM8 9v9h5M16 15V6h-5" />
          </svg>
          <h3>{t('ai.workflows')}</h3>
          <p>{t('ai.agents')}</p>
        </article>

        <article>
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 10v4M7 6v12M12 3v18M17 6v12M21 10v4" />
          </svg>
          <h3>{t('ai.applied')}</h3>
          <p>{t('ai.speech')}</p>
        </article>

        <article>
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16" />
          </svg>
          <h3>{t('ai.development')}</h3>
          <p>{t('ai.assisted')}</p>
        </article>
      </div>

      <div className="ai-evidence">
        <h3>{t('ai.practice')}</h3>
        <div className="ai-evidence-grid">
          <article>
            <h4>
              <a href="/work/sonavra">Sonavra</a>
            </h4>
            <p>{t('ai.audio')}</p>
          </article>

          <article>
            <h4>Aktindsigt</h4>
            <p>{t('ai.legal')}</p>
          </article>

          <article>
            <h4>
              <a
                href="https://github.com/Infinite-Debugger/company"
                target="_blank"
                rel="noopener noreferrer"
              >
                Infinite Debugger
              </a>
            </h4>
            <p>{t('ai.experiments')}</p>
          </article>

          <article>
            <h4>
              <a
                href="https://github.com/rmkasendwa/market-intel"
                target="_blank"
                rel="noopener noreferrer"
              >
                Market Intel
              </a>
            </h4>
            <p>{t('ai.market')}</p>
          </article>
        </div>
      </div>

      <div className="skill-tags ai-tools">
        {[
          'OpenAI',
          'Claude',
          'Codex',
          'Cursor',
          'Whisper',
          'RAG',
          'LLMs',
          'MCP',
          'AI Agents',
          'Prompt Engineering',
        ].map((tool) => (
          <span key={tool}>{tool}</span>
        ))}
      </div>
    </section>
  );
}
