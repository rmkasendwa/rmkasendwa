import Link from 'next/link';
import ProjectMockup from './project-mockup';
import './portfolio-extras.css';
type Translate = (en: string, fr: string, de: string, es: string, da: string, sv: string) => string;
const products = [
  {
    name: 'Market Intel',
    href: 'https://github.com/rmkasendwa/market-intel',
    description: [
      'Market data and trading intelligence research.',
      'Recherche sur les données de marché.',
      'Marktdaten und Handelsforschung.',
      'Investigación de datos de mercado.',
      'Markedsdata og handelsanalyse.',
      'Marknadsdata och handelsanalys.',
    ],
  },
  {
    name: 'Sonavra',
    href: '/work/sonavra',
    description: [
      'Self-hosted audio transcription.',
      'Transcription audio auto-hébergée.',
      'Selbst gehostete Audiotranskription.',
      'Transcripción de audio autoalojada.',
      'Selvhostet lydtransskription.',
      'Egenhostad ljudtranskribering.',
    ],
  },
  {
    name: 'GlobeShift',
    href: 'https://github.com/rmkasendwa/globeshift',
    description: [
      'Global trading session visualization.',
      'Visualisation des sessions de trading.',
      'Visualisierung globaler Handelssitzungen.',
      'Visualización de sesiones de trading.',
      'Visualisering af handelssessioner.',
      'Visualisering av handelssessioner.',
    ],
  },
] as const;
export default function PortfolioExtras({ tr }: { tr: Translate }) {
  const engagements = [
    [
      tr(
        'Full-time engineering',
        'Ingénierie à temps plein',
        'Vollzeit-Engineering',
        'Ingeniería a tiempo completo',
        'Ingeniørarbejde på fuld tid',
        'Ingenjörsarbete på heltid',
      ),
      tr(
        'Join a product team and own meaningful engineering work.',
        'Rejoindre une équipe produit et contribuer durablement.',
        'In einem Produktteam Verantwortung übernehmen.',
        'Integrarme en un equipo de producto.',
        'Blive en del af et produktteam.',
        'Bli en del av ett produktteam.',
      ),
    ],
    [
      tr(
        'Product development',
        'Développement produit',
        'Produktentwicklung',
        'Desarrollo de productos',
        'Produktudvikling',
        'Produktutveckling',
      ),
      tr(
        'Turn an idea into a useful, maintainable software product.',
        'Transformer une idée en logiciel utile et maintenable.',
        'Eine Idee in wartbare Software verwandeln.',
        'Convertir una idea en software mantenible.',
        'Omsætte en idé til vedligeholdelig software.',
        'Omvandla en idé till underhållbar mjukvara.',
      ),
    ],
    [
      tr(
        'Technical consulting',
        'Conseil technique',
        'Technische Beratung',
        'Consultoría técnica',
        'Teknisk rådgivning',
        'Teknisk rådgivning',
      ),
      tr(
        'Work through architecture, integrations and delivery challenges.',
        'Résoudre les défis d’architecture et d’intégration.',
        'Architektur- und Integrationsfragen lösen.',
        'Resolver retos de arquitectura e integración.',
        'Løse arkitektur- og integrationsudfordringer.',
        'Lösa arkitektur- och integrationsutmaningar.',
      ),
    ],
  ];
  return (
    <>
      <section className="reference-section section-wrap" id="independent-products">
        <div className="section-heading">
          <h2>
            {tr(
              'Built from the ground up.',
              'Créés de toutes pièces.',
              'Von Grund auf entwickelt.',
              'Construidos desde cero.',
              'Bygget fra bunden.',
              'Byggda från grunden.',
            )}
          </h2>
          <p>
            {tr(
              'A closer look at my independent products and experiments.',
              'Mes produits et expérimentations indépendants.',
              'Meine eigenen Produkte und Experimente.',
              'Mis productos y experimentos independientes.',
              'Mine egne produkter og eksperimenter.',
              'Mina egna produkter och experiment.',
            )}
          </p>
        </div>
        <div className="portfolio-spotlight">
          {products.map((p) => (
            <article key={p.name}>
              <div className="portfolio-spotlight-preview">
                <ProjectMockup name={p.name} />
              </div>
              <div className="portfolio-extra-copy">
                <h3>{p.name}</h3>
                <p>
                  {tr(
                    p.description[0],
                    p.description[1],
                    p.description[2],
                    p.description[3],
                    p.description[4],
                    p.description[5],
                  )}
                </p>
                <Link href={p.href}>
                  {tr(
                    'Explore project',
                    'Découvrir',
                    'Projekt ansehen',
                    'Explorar',
                    'Se projekt',
                    'Utforska',
                  )}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="reference-section section-wrap" id="engagements">
        <div className="section-heading">
          <h2>
            {tr(
              'Let’s build something.',
              'Construisons ensemble.',
              'Gemeinsam etwas entwickeln.',
              'Construyamos algo.',
              'Lad os bygge noget.',
              'Låt oss bygga något.',
            )}
          </h2>
        </div>
        <div className="portfolio-engagements">
          {engagements.map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
              <a href="#contact">
                {tr(
                  'Get in touch',
                  'Contactez-moi',
                  'Kontakt',
                  'Contactar',
                  'Kontakt',
                  'Kontakta mig',
                )}
              </a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
