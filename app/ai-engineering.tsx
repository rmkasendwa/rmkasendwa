type Translate = (en: string, fr: string, de: string, es: string, da: string, sv: string) => string;
export default function AIEngineering({ tr }: { tr: Translate }) {
  return (
    <section className="reference-section section-wrap" id="ai-engineering">
      <div className="section-heading">
        <h2>
          {tr(
            'Engineering in the AI Era.',
            'L’ingénierie à l’ère de l’IA.',
            'Engineering im KI-Zeitalter.',
            'Ingeniería en la era de la IA.',
            'Ingeniørarbejde i AI-æraen.',
            'Ingenjörsarbete i AI-eran.',
          )}
        </h2>
        <p>
          {tr(
            'I combine established software engineering principles with modern AI capabilities to build intelligent products, automate workflows and accelerate delivery.',
            'J’associe les principes du génie logiciel aux capacités de l’IA pour créer des produits intelligents, automatiser les processus et accélérer la livraison.',
            'Ich verbinde bewährte Softwareentwicklung mit moderner KI, um intelligente Produkte zu entwickeln, Abläufe zu automatisieren und die Umsetzung zu beschleunigen.',
            'Combino principios de ingeniería de software con IA moderna para crear productos inteligentes, automatizar procesos y acelerar la entrega.',
            'Jeg kombinerer softwaretekniske principper med moderne AI for at bygge intelligente produkter, automatisere arbejdsgange og fremskynde leverancer.',
            'Jag kombinerar etablerade mjukvaruprinciper med modern AI för att bygga intelligenta produkter, automatisera arbetsflöden och påskynda leveranser.',
          )}
        </p>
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
          <h3>
            {tr(
              'AI application engineering',
              'Ingénierie d’applications IA',
              'KI-Anwendungsentwicklung',
              'Ingeniería de aplicaciones de IA',
              'AI-applikationsudvikling',
              'AI-applikationsutveckling',
            )}
          </h3>
          <p>
            {tr(
              'LLM integration, retrieval-augmented generation (RAG), document intelligence and structured outputs.',
              'Intégration de LLM, RAG, analyse documentaire et sorties structurées.',
              'LLM-Integration, RAG, Dokumentenanalyse und strukturierte Ausgaben.',
              'Integración de LLM, RAG, análisis documental y salidas estructuradas.',
              'LLM-integration, RAG, dokumentanalyse og strukturerede output.',
              'LLM-integration, RAG, dokumentanalys och strukturerade utdata.',
            )}
          </p>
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
          <h3>
            {tr(
              'Agentic workflows',
              'Flux de travail agentiques',
              'Agentenbasierte Workflows',
              'Flujos de trabajo con agentes',
              'Agentbaserede arbejdsgange',
              'Agentbaserade arbetsflöden',
            )}
          </h3>
          <p>
            {tr(
              'AI agents, tool integration, task orchestration and human review.',
              'Agents IA, intégration d’outils, orchestration et validation humaine.',
              'KI-Agenten, Tool-Integration, Aufgabenorchestrierung und menschliche Prüfung.',
              'Agentes de IA, integración de herramientas, orquestación y revisión humana.',
              'AI-agenter, værktøjsintegration, orkestrering og menneskelig gennemgang.',
              'AI-agenter, verktygsintegration, orkestrering och mänsklig granskning.',
            )}
          </p>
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
          <h3>
            {tr(
              'Applied AI systems',
              'Systèmes d’IA appliquée',
              'Angewandte KI-Systeme',
              'Sistemas de IA aplicada',
              'Anvendte AI-systemer',
              'Tillämpade AI-system',
            )}
          </h3>
          <p>
            {tr(
              'Speech recognition, transcription, speaker diarization and document processing.',
              'Reconnaissance vocale, transcription, diarisation et traitement documentaire.',
              'Spracherkennung, Transkription, Sprecherdiarisierung und Dokumentenverarbeitung.',
              'Reconocimiento de voz, transcripción, diarización y procesamiento documental.',
              'Talegenkendelse, transskription, talerdiarisering og dokumentbehandling.',
              'Taligenkänning, transkribering, talardiarisering och dokumentbehandling.',
            )}
          </p>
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
          <h3>
            {tr(
              'AI-augmented development',
              'Développement assisté par IA',
              'KI-gestützte Entwicklung',
              'Desarrollo asistido por IA',
              'AI-understøttet udvikling',
              'AI-stödd utveckling',
            )}
          </h3>
          <p>
            {tr(
              'AI-assisted architecture, implementation, code review, testing and engineering automation.',
              'Architecture, implémentation, revue de code, tests et automatisation assistés par IA.',
              'KI-gestützte Architektur, Implementierung, Code-Reviews, Tests und Automatisierung.',
              'Arquitectura, implementación, revisión de código, pruebas y automatización asistidas por IA.',
              'AI-understøttet arkitektur, implementering, kodegennemgang, test og automatisering.',
              'AI-stödd arkitektur, implementation, kodgranskning, testning och automatisering.',
            )}
          </p>
        </article>
      </div>
      <div className="ai-evidence">
        <h3>
          {tr(
            'Applied in practice',
            'En pratique',
            'In der Praxis',
            'En la práctica',
            'I praksis',
            'I praktiken',
          )}
        </h3>
        <div className="ai-evidence-grid">
          <article>
            <h4>
              <a href="/work/sonavra">Sonavra</a>
            </h4>
            <p>
              {tr(
                'Speech recognition and asynchronous transcription.',
                'Reconnaissance vocale et transcription asynchrone.',
                'Spracherkennung und asynchrone Transkription.',
                'Reconocimiento de voz y transcripción asíncrona.',
                'Talegenkendelse og asynkron transskription.',
                'Taligenkänning och asynkron transkribering.',
              )}
            </p>
          </article>
          <article>
            <h4>Aktindsigt</h4>
            <p>
              {tr(
                'Legal document retrieval and RAG workflows.',
                'Recherche documentaire juridique et RAG.',
                'Juristische Dokumentensuche und RAG.',
                'Recuperación de documentos jurídicos y RAG.',
                'Juridisk dokumentsøgning og RAG.',
                'Juridisk dokumentsökning och RAG.',
              )}
            </p>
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
            <p>
              {tr(
                'Experiments in agent-assisted engineering workflows.',
                'Expériences de développement assisté par agents.',
                'Experimente mit agentengestützten Entwicklungsabläufen.',
                'Experimentos de ingeniería asistida por agentes.',
                'Eksperimenter med agentunderstøttet udvikling.',
                'Experiment med agentstödd utveckling.',
              )}
            </p>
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
            <p>
              {tr(
                'Ongoing market data and intelligent analytics research.',
                'Recherche en cours sur les données de marché et l’analyse intelligente.',
                'Laufende Forschung zu Marktdaten und intelligenter Analyse.',
                'Investigación en curso sobre datos de mercado y análisis inteligente.',
                'Igangværende forskning i markedsdata og intelligent analyse.',
                'Pågående forskning om marknadsdata och intelligent analys.',
              )}
            </p>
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
