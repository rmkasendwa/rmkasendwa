'use client';
import { useState, useEffect, useRef } from 'react';
import './hero-polish.css';
import { detectLocale, isSupportedLocale } from '@/i18n/config';
import { useScrollReveal } from './scroll-reveal';
import ProjectMockup from './project-mockup';
import ContactGlobe from './contact-globe';
import GithubActivity from './github-activity';
import PortfolioExtras from './portfolio-extras';
import AIEngineering from './ai-engineering';
import Image from 'next/image';
import Link from 'next/link';
import { contact, selectedWork, technologies, openSourceTools } from '@/content/profile';

const resume = 'https://drive.google.com/file/d/1cLoltLQBoGfKqyHL9CoLE6y1Hg8_jTJZ/view?usp=sharing';

type ExperienceEntry = {
  role: string;
  company: string;
  period: string;
  type?: string;
  logo?: string;
  logoWidth?: number;
  description: string;
  contributions: string[];
  tags: string[];
};
const experience: ExperienceEntry[] = [
  {
    role: 'Senior Frontend Engineer',
    company: 'Locals Technologies / Rumble',
    period: 'Jan 2024 – Sep 2026',
    logo: 'locals.svg',
    logoWidth: 133,
    description:
      'Built creator-facing products across subscriptions, publishing, authentication and payments.',
    contributions: [
      'At Locals, developed account, onboarding and two-factor authentication experiences, alongside API integration and monorepo tooling.',
      'At Rumble, built reusable unified checkout components covering billing, plans, promotions, cards and payment status; collaborated with backend and QA on integration.',
    ],
    tags: ['TypeScript', 'Solid.js', 'Lit', 'CI/CD'],
  },
  {
    role: 'Full-Stack Engineer',
    company: 'Tensora / Patrol',
    period: '2025',
    type: 'Concurrent engagement',
    logo: 'tensora.svg',
    logoWidth: 183,
    description: 'Built data-driven products for Bittensor network and staking workflows.',
    contributions: [
      'Developed backend APIs and indexing pipelines over ClickHouse datasets.',
      'Provisioned AWS infrastructure using Pulumi, ECS/Fargate and load balancers.',
    ],
    tags: ['TypeScript', 'ClickHouse', 'AWS', 'Pulumi'],
  },
  {
    role: 'Full-Stack Developer',
    company: 'PayWay Uganda',
    period: '2025',
    type: 'Concurrent engagement',
    logo: 'payway.png',
    logoWidth: 125,
    description: 'Developed and supported PayWay Express payment and transaction workflows.',
    contributions: [
      'Worked on scheduled payments, authorization logic and API integrations.',
      'Investigated production issues and maintained payment functionality.',
    ],
    tags: ['Payments', 'REST APIs', 'Automation'],
  },
  {
    role: 'Software Engineer',
    company: 'Formula Monks / TheoremOne',
    period: 'Jul 2023 – Jul 2024',
    logo: 'monks.svg',
    logoWidth: 132,
    description: 'Led full-stack development of Topology, an operational workflow application.',
    contributions: [
      'Designed REST APIs, authentication and operational data flows.',
      'Built a configurable automation engine and contributed to architecture, testing and deployments.',
    ],
    tags: ['TypeScript', 'React', 'TsED', 'MongoDB', 'Airtable'],
  },
  {
    role: 'Technical Screener',
    company: 'TheoremOne',
    logo: 'theoremone.svg',
    logoWidth: 184,
    period: 'Oct 2021 – 2024',
    type: 'Concurrent engagement',
    description: 'Evaluated engineering candidates through practical technical assessments.',
    contributions: ['Reviewed candidate code, problem-solving approaches and maintainability.'],
    tags: ['Code review', 'Technical assessment'],
  },
  {
    role: 'Senior Web Developer',
    company: 'awamo GmbH',
    period: 'May 2017 – Sep 2022',
    logo: 'awamo.svg',
    logoWidth: 84,
    description:
      'Built and maintained core banking applications supporting loans, savings, deposits, shares and transactions.',
    contributions: [
      'Delivered financial workflows across awamo360 Cockpit and Backoffice.',
      'Collaborated with product and QA on requirements, automated testing, release validation and production support.',
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'Financial systems'],
  },
  {
    role: 'Senior Frontend Developer',
    company: 'Xische & Co',
    period: 'Aug – Sep 2021',
    type: 'Contract',
    description: 'Short-term frontend development engagement.',
    contributions: [],
    tags: [],
  },
  {
    role: 'Chief Technology Officer',
    company: 'Infoclan Uganda',
    period: 'Nov 2015 – May 2017',
    description:
      'Led technical delivery of client web and mobile products, infrastructure and deployments.',
    contributions: ['Mentored trainees and interns in practical technical skills.'],
    tags: ['Technical leadership', 'Web development', 'Infrastructure'],
  },
  {
    role: 'Graphic & Web Design Instructor',
    company: 'Kampala International University',
    period: 'Jun – Aug 2015',
    description:
      'Taught graphic and web design, developing practical technical communication skills.',
    contributions: [],
    tags: [],
  },
  {
    role: 'Early-career web and design work',
    company: 'Webmania / KillerDesignz',
    period: '2014',
    description: 'Combined graphic design and web technology in client-facing digital work.',
    contributions: [],
    tags: [],
  },
];

const milestones = [
  {
    year: 'c. 2010–2011',
    title: 'Learning the value of hard work',
    copy: 'While still in secondary school, I worked in a T-shirt printing workshop, contributing to large campaign and Electoral Commission print orders and later producing caps for a Nile Delta programme.',
  },
  {
    year: 'After secondary school',
    title: 'Starting my first business',
    copy: 'I spent my school holiday running a computer care and maintenance business, turning practical troubleshooting skills into a service for customers.',
  },
  {
    year: 'University',
    title: 'Building a business while studying',
    copy: 'I continued providing computer maintenance services while pursuing a degree in Computer Science, balancing academic commitments with customer responsibilities.',
  },
  {
    year: 'Early career & ongoing',
    title: 'Taking ownership of my education',
    copy: 'Alongside formal education, I built much of my technical foundation through MIT OpenCourseWare, publicly available Harvard course materials, tutorials and hands-on experimentation.',
  },
  {
    year: '2014',
    title: 'Entering the creative technology industry',
    copy: 'I joined KillerDesignz and its web development wing, Webmania, bringing together graphic design, web technology and client needs. This marked my transition from computer maintenance into creative digital work.',
  },
  {
    year: '2015',
    title: 'Teaching the next generation',
    copy: 'Worked as a graphic and web design instructor at Kampala International University, developing the ability to explain technical ideas clearly.',
  },
  {
    year: '2015–2017',
    title: 'Taking on technical leadership',
    copy: 'Served as CTO at Infoclan Uganda, expanding my responsibilities from implementation to technical decision-making.',
  },
  {
    year: '2017–2022',
    title: 'Growing into a senior engineer',
    copy: 'Worked as a senior web developer at awamo, deepening my experience with software products and long-term engineering ownership.',
  },
  {
    year: '2021–2024',
    title: 'Helping assess engineering talent',
    copy: 'Contributed as a technical screener for TheoremOne, bringing practical engineering judgment to candidate assessment.',
  },
  {
    year: '2023–2024',
    title: 'Engineering with international teams',
    copy: 'Joined Formula Monks / TheoremOne, contributing to complex software products in cross-functional international teams.',
  },
  {
    year: '2025',
    title: 'Building financial technology',
    copy: 'Worked on payment integrations, authorization and merchant-facing software at PayWay.',
  },
  {
    year: '2024–2026',
    title: 'Engineering for the creator economy',
    copy: 'Contributed to Locals and Rumble, including frontend payment experiences and unified checkout work.',
  },
  {
    year: '2026',
    title: 'Applying AI to practical problems',
    copy: 'Worked on AI-assisted document workflows and developed Sonavra, a self-hosted transcription project.',
  },
  {
    year: '2026',
    title: 'Building independent products',
    copy: 'Continued developing open-source tooling and independent projects including Passmint, Market Intel, TickScope and GlobeShift.',
  },
];

const extraProjects = [
  {
    name: 'Axios API Adapter',
    detail: 'An adapter project for Axios-based API integrations.',
    href: 'https://github.com/rmkasendwa/axios-api-adapter',
  },
  {
    name: 'Market Intel',
    detail: 'Market data and trading intelligence experiments.',
    href: 'https://github.com/rmkasendwa/market-intel',
  },
  {
    name: 'TickScope',
    detail: 'Real-time market tick capture and streaming.',
    href: 'https://github.com/rmkasendwa/tickscope',
  },
  {
    name: 'GlobeShift',
    detail: 'Trading-session visualization.',
    href: 'https://github.com/rmkasendwa/globeshift',
  },
  {
    name: 'Passmint',
    detail: 'Independent software product.',
    href: 'https://github.com/rmkasendwa/passmint',
  },
];

export default function Home({
  initialLocale = 'en',
  initialPreference = 'auto',
}: {
  initialLocale?: string;
  initialPreference?: string;
}) {
  useScrollReveal();
  const drawerRef = useRef<HTMLDialogElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeDrawer = () => drawerRef.current?.close();
  useEffect(() => {
    const desktop = matchMedia('(min-width: 901px)');
    const close = () => {
      if (desktop.matches) drawerRef.current?.close();
    };
    desktop.addEventListener('change', close);
    return () => desktop.removeEventListener('change', close);
  }, []);
  useEffect(() => {
    if (!drawerOpen) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    const previousBody = document.body.style.overflow;
    root.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previous;
      document.body.style.overflow = previousBody;
    };
  }, [drawerOpen]);
  const [theme, setTheme] = useState('dark');
  const [locale, setLocale] = useState(initialLocale);
  const [preference, setPreference] = useState(initialPreference);
  const [languageOpen, setLanguageOpen] = useState(false);
  const languages = [
    { id: 'en', name: 'English' },
    { id: 'fr', name: 'Français' },
    { id: 'de', name: 'Deutsch' },
    { id: 'es', name: 'Español' },
    { id: 'da', name: 'Dansk' },
    { id: 'sv', name: 'Svenska' },
  ];
  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme');
    const initial =
      saved === 'light' || saved === 'dark'
        ? saved
        : matchMedia('(prefers-color-scheme: light)').matches
          ? 'light'
          : 'dark';
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem('portfolio-theme', next);
  };
  useEffect(() => {
    const titles: Record<string, string> = {
      en: 'Senior Full-Stack & Product Engineer',
      fr: 'Ingénieur senior full-stack et produit',
      de: 'Senior Full-Stack- und Produktingenieur',
      es: 'Ingeniero sénior full-stack y de producto',
      da: 'Senior fullstack- og produktingeniør',
      sv: 'Senior fullstack- och produktingenjör',
    };
    document.title = 'Ronald M. Kasendwa | ' + (titles[locale] ?? titles.en);
  }, [locale]);
  useEffect(() => {
    const sync = () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem('portfolio-language');
      } catch {}
      const selected = isSupportedLocale(saved) ? saved : 'auto';
      setPreference(selected);
      setLocale(selected === 'auto' ? detectLocale(navigator.languages) : selected);
    };
    sync();
    window.addEventListener('languagechange', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('languagechange', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  const changeLocale = (next: string) => {
    setPreference(next);
    setLocale(next === 'auto' ? detectLocale(navigator.languages) : next);
    try {
      if (next === 'auto') localStorage.removeItem('portfolio-language');
      else localStorage.setItem('portfolio-language', next);
    } catch {}
    document.cookie =
      'portfolio-language=' +
      (next === 'auto' ? 'auto; Max-Age=0' : next + '; Max-Age=31536000') +
      '; Path=/; SameSite=Lax' +
      (location.protocol === 'https:' ? '; Secure' : '');
  };
  const tr = (en: string, fr: string, de: string, es: string, da: string, sv: string) =>
    (({ en, fr, de, es, da, sv }) as Record<string, string>)[locale] || en;
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let frame = 0;
    const restoreFragment = (event?: HashChangeEvent) => {
      const hash = window.location.hash;
      if (!hash) return;
      const fragment = hash.split('#').filter(Boolean).pop();
      const id = fragment === 'work' ? 'projects' : fragment;
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      if (hash !== '#' + id)
        window.history.replaceState(
          window.history.state,
          '',
          window.location.pathname + window.location.search + '#' + id,
        );
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() =>
        target.scrollIntoView({
          block: 'start',
          behavior:
            event && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
              ? 'smooth'
              : 'instant',
        }),
      );
    };
    restoreFragment();
    window.addEventListener('hashchange', restoreFragment);
    return () => {
      window.removeEventListener('hashchange', restoreFragment);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  const [activeSection, setActiveSection] = useState('home');
  useEffect(() => {
    const ids = ['home', 'about', 'experience', 'education', 'projects', 'milestones', 'contact'];
    let frame = 0;
    const update = () => {
      frame = 0;
      const header = document.querySelector('.reference-header');
      const headerBottom = Math.max(0, header?.getBoundingClientRect().bottom ?? 0);
      const offset = Math.min(
        window.innerHeight * 0.45,
        headerBottom + Math.min(120, window.innerHeight * 0.25),
      );
      let current = 'home';
      for (const id of ids) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= offset) current = id;
      }
      if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
      )
        current = 'contact';
      setActiveSection(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    document.addEventListener('scroll', schedule, { passive: true, capture: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    update();
    return () => {
      window.removeEventListener('scroll', schedule);
      document.removeEventListener('scroll', schedule, true);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [drawerOpen]);

  return (
    <>
      <a className="skip-link" href="#home">
        Skip to content
      </a>
      <header className="reference-header">
        <a className="reference-brand" href="#home">
          Ronald<span> Kasendwa.</span>
        </a>
        <nav className="desktop-navigation" aria-label="Main navigation">
          {['Home', 'About', 'Experience', 'Education', 'Projects', 'Milestones', 'Contact'].map(
            (item) => (
              <a
                href={'#' + item.toLowerCase()}
                key={item}
                aria-current={activeSection === item.toLowerCase() ? 'location' : undefined}
              >
                {
                  (
                    {
                      Home: tr('Home', 'Accueil', 'Startseite', 'Inicio', 'Hjem', 'Hem'),
                      About: tr('About', 'À propos', 'Über mich', 'Acerca de', 'Om mig', 'Om mig'),
                      Experience: tr(
                        'Experience',
                        'Expérience',
                        'Erfahrung',
                        'Experiencia',
                        'Erfaring',
                        'Erfarenhet',
                      ),
                      Education: tr(
                        'Education',
                        'Formation',
                        'Ausbildung',
                        'Educación',
                        'Uddannelse',
                        'Utbildning',
                      ),
                      Projects: tr(
                        'Projects',
                        'Projets',
                        'Projekte',
                        'Proyectos',
                        'Projekter',
                        'Projekt',
                      ),
                      Milestones: tr(
                        'Milestones',
                        'Parcours',
                        'Meilensteine',
                        'Hitos',
                        'Milepæle',
                        'Milstolpar',
                      ),
                      Contact: tr(
                        'Contact',
                        'Contact',
                        'Kontakt',
                        'Contacto',
                        'Kontakt',
                        'Kontakt',
                      ),
                    } as Record<string, string>
                  )[item]
                }
              </a>
            ),
          )}
        </nav>
        <div className="header-controls">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <div
            className="language-picker"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setLanguageOpen(false);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setLanguageOpen(false);
                e.currentTarget.querySelector('button')?.focus();
              }
            }}
          >
            <button
              type="button"
              className="language-trigger"
              aria-label="Choose language"
              aria-expanded={languageOpen}
              onClick={() => setLanguageOpen(!languageOpen)}
            >
              <span aria-hidden="true">🌐</span>
              <LanguageFlag locale={locale} />
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  display: 'block',
                  flexShrink: 0,
                  transform: languageOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 180ms ease',
                }}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            {languageOpen && (
              <div className="language-options">
                {[
                  {
                    id: 'auto',
                    name: tr(
                      'Automatic (device)',
                      'Automatique (appareil)',
                      'Automatisch (Gerät)',
                      'Automático (dispositivo)',
                      'Automatisk (enhed)',
                      'Automatiskt (enhet)',
                    ),
                  },
                  ...languages,
                ].map((l) => (
                  <button
                    type="button"
                    key={l.id}
                    aria-pressed={preference === l.id}
                    onClick={() => {
                      changeLocale(l.id);
                      setLanguageOpen(false);
                    }}
                  >
                    {l.id === 'auto' ? (
                      <svg
                        className="language-flag-icon"
                        viewBox="0 0 30 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        aria-hidden="true"
                      >
                        <circle cx="15" cy="10" r="8" />
                        <ellipse cx="15" cy="10" rx="3.5" ry="8" />
                        <path d="M7 10h16" />
                      </svg>
                    ) : (
                      <LanguageFlag locale={l.id} />
                    )}
                    <span>{l.name}</span>
                    <span className="language-check">{preference === l.id ? '✓' : ''}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <a className="header-contact" href="#contact">
            {tr(
              "Let's talk",
              'Discutons',
              'Kontakt',
              'Hablemos',
              'Lad os tale sammen',
              'Låt oss prata',
            )}
          </a>
        </div>
        <button
          ref={menuRef}
          type="button"
          className="mobile-menu-trigger"
          aria-label={tr(
            'Open menu',
            'Ouvrir le menu',
            'Menü öffnen',
            'Abrir menú',
            'Åbn menu',
            'Öppna meny',
          )}
          aria-haspopup="dialog"
          aria-expanded={drawerOpen}
          aria-controls="mobile-navigation"
          onClick={() => {
            drawerRef.current?.showModal();
            setDrawerOpen(true);
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </header>
      <dialog
        ref={drawerRef}
        id="mobile-navigation"
        className="mobile-navigation-drawer"
        aria-label={tr(
          'Navigation',
          'Navigation',
          'Navigation',
          'Navegación',
          'Navigation',
          'Navigering',
        )}
        onClose={() => {
          setDrawerOpen(false);
          menuRef.current?.focus({ preventScroll: true });
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            const r = e.currentTarget.getBoundingClientRect();
            if (
              e.clientX < r.left ||
              e.clientX > r.right ||
              e.clientY < r.top ||
              e.clientY > r.bottom
            )
              closeDrawer();
          }
        }}
      >
        <div className="drawer-top">
          <button
            type="button"
            autoFocus
            aria-label={tr(
              'Close menu',
              'Fermer le menu',
              'Menü schließen',
              'Cerrar menú',
              'Luk menu',
              'Stäng meny',
            )}
            onClick={closeDrawer}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {['Home', 'About', 'Experience', 'Education', 'Projects', 'Milestones', 'Contact'].map(
            (item) => (
              <a
                onClick={closeDrawer}
                href={'#' + item.toLowerCase()}
                key={item}
                aria-current={activeSection === item.toLowerCase() ? 'location' : undefined}
              >
                {
                  (
                    {
                      Home: tr('Home', 'Accueil', 'Startseite', 'Inicio', 'Hjem', 'Hem'),
                      About: tr('About', 'À propos', 'Über mich', 'Acerca de', 'Om mig', 'Om mig'),
                      Experience: tr(
                        'Experience',
                        'Expérience',
                        'Erfahrung',
                        'Experiencia',
                        'Erfaring',
                        'Erfarenhet',
                      ),
                      Education: tr(
                        'Education',
                        'Formation',
                        'Ausbildung',
                        'Educación',
                        'Uddannelse',
                        'Utbildning',
                      ),
                      Projects: tr(
                        'Projects',
                        'Projets',
                        'Projekte',
                        'Proyectos',
                        'Projekter',
                        'Projekt',
                      ),
                      Milestones: tr(
                        'Milestones',
                        'Parcours',
                        'Meilensteine',
                        'Hitos',
                        'Milepæle',
                        'Milstolpar',
                      ),
                      Contact: tr(
                        'Contact',
                        'Contact',
                        'Kontakt',
                        'Contacto',
                        'Kontakt',
                        'Kontakt',
                      ),
                    } as Record<string, string>
                  )[item]
                }
              </a>
            ),
          )}
        </nav>
        <div className="drawer-preferences">
          <button
            type="button"
            className="drawer-appearance"
            role="switch"
            aria-checked={theme === 'dark'}
            aria-label={tr(
              'Dark mode',
              'Mode sombre',
              'Dunkelmodus',
              'Modo oscuro',
              'Mørk tilstand',
              'Mörkt läge',
            )}
            onClick={toggleTheme}
          >
            <span>
              {tr('Appearance', 'Apparence', 'Darstellung', 'Apariencia', 'Udseende', 'Utseende')}
            </span>
            <span className="drawer-switch" aria-hidden="true">
              <span>{theme === 'dark' ? '☾' : '☀'}</span>
            </span>
          </button>
          <details className="drawer-language">
            <summary>
              <LanguageFlag locale={locale} />
              <span>{languages.find((l) => l.id === locale)?.name}</span>
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <div className="drawer-language-options">
              {[
                {
                  id: 'auto',
                  name: tr(
                    'Automatic (device)',
                    'Automatique (appareil)',
                    'Automatisch (Gerät)',
                    'Automático (dispositivo)',
                    'Automatisk (enhed)',
                    'Automatiskt (enhet)',
                  ),
                },
                ...languages,
              ].map((l) => (
                <button
                  type="button"
                  key={l.id}
                  aria-pressed={preference === l.id}
                  onClick={(e) => {
                    changeLocale(l.id);
                    e.currentTarget.closest('details')?.removeAttribute('open');
                  }}
                >
                  {l.id === 'auto' ? (
                    <svg
                      className="language-flag-icon"
                      viewBox="0 0 30 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      aria-hidden="true"
                    >
                      <circle cx="15" cy="10" r="8" />
                      <ellipse cx="15" cy="10" rx="3.5" ry="8" />
                      <path d="M7 10h16" />
                    </svg>
                  ) : (
                    <LanguageFlag locale={l.id} />
                  )}
                  <span>{l.name}</span>
                  <span aria-hidden="true">{preference === l.id ? '✓' : ''}</span>
                </button>
              ))}
            </div>
          </details>
        </div>
      </dialog>

      <main>
        <section className="reference-hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="reference-eyebrow">
              <span className="live-dot" />{' '}
              {tr(
                'Open to global opportunities',
                'Ouvert aux opportunités internationales',
                'Offen für globale Möglichkeiten',
                'Abierto a oportunidades globales',
                'Åben for internationale muligheder',
                'Öppen för internationella möjligheter',
              )}
            </div>
            <h1>
              Ronald M. <strong>Kasendwa</strong>
              <span className="title-dot">.</span>
            </h1>
            <p className="hero-title">
              <span>
                {tr(
                  'Senior Full-Stack & Product Engineer',
                  'Ingénieur senior full-stack et produit',
                  'Senior Full-Stack- und Produktingenieur',
                  'Ingeniero sénior full-stack y de producto',
                  'Senior fullstack- og produktingeniør',
                  'Senior fullstack- och produktingenjör',
                )}
              </span>
            </p>
            <p className="hero-summary">
              {tr(
                'I build digital products and AI-powered systems that solve real problems. With nearly a decade of experience across international teams, I bring together product thinking, technical depth and end-to-end ownership.',
                'Je crée des produits numériques et des systèmes d’IA qui répondent à des problèmes concrets. Avec près de dix ans d’expérience au sein d’équipes internationales, j’allie vision produit, expertise technique et responsabilité de bout en bout.',
                'Ich entwickle digitale Produkte und KI-Systeme, die echte Probleme lösen. Mit fast zehn Jahren Erfahrung in internationalen Teams verbinde ich Produktdenken, technische Expertise und ganzheitliche Verantwortung.',
                'Creo productos digitales y sistemas de IA que resuelven problemas reales. Con casi diez años de experiencia en equipos internacionales, combino visión de producto, profundidad técnica y responsabilidad de principio a fin.',
                'Jeg udvikler digitale produkter og AI-systemer, der løser reelle problemer. Med næsten ti års erfaring i internationale teams kombinerer jeg produktforståelse, teknisk dybde og ansvar fra start til slut.',
                'Jag utvecklar digitala produkter och AI-system som löser verkliga problem. Med nästan tio års erfarenhet i internationella team kombinerar jag produkttänkande, tekniskt djup och helhetsansvar.',
              )}
            </p>
            <div className="hero-actions">
              <a className="primary-button" href={resume} target="_blank" rel="noopener noreferrer">
                {tr(
                  'View résumé',
                  'Voir mon CV',
                  'Lebenslauf ansehen',
                  'Ver mi CV',
                  'Se mit CV',
                  'Visa mitt CV',
                )}{' '}
              </a>
              <a className="outline-button" href="#projects">
                {tr(
                  'Explore projects',
                  'Découvrir les projets',
                  'Projekte entdecken',
                  'Explorar proyectos',
                  'Se projekter',
                  'Utforska projekt',
                )}{' '}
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
                {tr('Email', 'E-mail', 'E-Mail', 'Correo', 'E-mail', 'E-post')}
              </a>
            </div>
          </div>
          <div className="hero-portrait-group">
            <div className="portrait-wrap">
              <img
                src="https://avatars.githubusercontent.com/u/11789085?v=4"
                alt="Ronald Kasendwa — GitHub profile photo"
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
                Kampala, Uganda
              </span>
              <small>
                {tr(
                  'Working globally · Open to relocation',
                  'Travail international · Mobilité géographique',
                  'International tätig · Umzugsbereit',
                  'Trabajo global · Disponible para reubicación',
                  'Arbejder globalt · Åben for flytning',
                  'Arbetar globalt · Öppen för flytt',
                )}
              </small>
            </div>
          </div>
        </section>

        <div
          className="hero-credibility section-wrap"
          aria-label={tr(
            'Professional experience',
            'Expérience professionnelle',
            'Berufserfahrung',
            'Experiencia profesional',
            'Erhvervserfaring',
            'Yrkeserfarenhet',
          )}
        >
          <div>
            <strong>
              {tr('~10 years', '~10 ans', '~10 Jahre', '~10 años', '~10 år', '~10 år')}
            </strong>
            <span>
              {tr(
                'Engineering experience',
                'Expérience en ingénierie',
                'Engineering-Erfahrung',
                'Experiencia en ingeniería',
                'Udviklingserfaring',
                'Utvecklingserfarenhet',
              )}
            </span>
          </div>
          <div>
            <strong>{tr('Global', 'International', 'Global', 'Global', 'Global', 'Global')}</strong>
            <span>
              {tr(
                'International teams',
                'Équipes internationales',
                'Internationale Teams',
                'Equipos internacionales',
                'Internationale teams',
                'Internationella team',
              )}
            </span>
          </div>
          <div>
            <strong>
              {tr(
                'End-to-end',
                'De bout en bout',
                'Ganzheitlich',
                'De principio a fin',
                'Fra start til slut',
                'Från början till slut',
              )}
            </strong>
            <span>
              {tr(
                'Product engineering',
                'Ingénierie produit',
                'Produktentwicklung',
                'Ingeniería de producto',
                'Produktudvikling',
                'Produktutveckling',
              )}
            </span>
          </div>
        </div>

        <div className="hero-companies section-wrap">
          <p>
            {tr(
              'Professional experience across',
              'Expérience professionnelle chez',
              'Berufserfahrung bei',
              'Experiencia profesional en',
              'Erhvervserfaring fra',
              'Yrkeserfarenhet från',
            )}
          </p>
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

        <section className="reference-section section-wrap" id="about">
          <div className="section-heading">
            <h2>
              About <em>me</em>
            </h2>
          </div>
          <div className="about-layout">
            <div className="about-copy">
              <p className="lead">
                {tr(
                  "I'm a software engineer based in Kampala, Uganda, with nearly a decade of experience turning ideas into dependable products.",
                  'Je suis ingénieur logiciel à Kampala, en Ouganda, avec près de dix ans d’expérience dans la création de produits fiables.',
                  'Ich bin Softwareentwickler in Kampala, Uganda, mit fast zehn Jahren Erfahrung in der Entwicklung zuverlässiger Produkte.',
                  'Soy ingeniero de software en Kampala, Uganda, con casi diez años de experiencia creando productos fiables.',
                  'Jeg er softwareingeniør i Kampala, Uganda, med næsten ti års erfaring i at omsætte idéer til pålidelige produkter.',
                  'Jag är mjukvaruingenjör i Kampala, Uganda, med nästan tio års erfarenhet av att omsätta idéer till tillförlitliga produkter.',
                )}
              </p>
              <p>
                {tr(
                  'I work across interfaces, backend services, databases, cloud infrastructure and developer tooling. My experience spans payments, enterprise platforms, creator products and independent software ventures.',
                  'Je travaille sur les interfaces, services backend, bases de données, infrastructure cloud et outils de développement, notamment dans les paiements et les plateformes d’entreprise et de créateurs.',
                  'Ich arbeite an Oberflächen, Backend-Diensten, Datenbanken, Cloud-Infrastruktur und Entwicklerwerkzeugen, unter anderem für Zahlungs-, Unternehmens- und Creator-Plattformen.',
                  'Trabajo con interfaces, servicios backend, bases de datos, infraestructura cloud y herramientas de desarrollo, en pagos, plataformas empresariales y productos para creadores.',
                  'Jeg arbejder med brugergrænseflader, backendtjenester, databaser, cloudinfrastruktur og udviklerværktøjer. Min erfaring omfatter betalinger, virksomhedsplatforme, produkter til indholdsskabere og selvstændige softwareprojekter.',
                  'Jag arbetar med gränssnitt, backendtjänster, databaser, molninfrastruktur och utvecklarverktyg. Min erfarenhet omfattar betalningar, företagsplattformar, produkter för innehållsskapare och egna mjukvaruprojekt.',
                )}
              </p>
              <p>
                {tr(
                  'I use AI as both a product capability and an engineering tool, with attention to reliability, validation and human oversight.',
                  'J’utilise l’IA dans les produits et le développement, en privilégiant la fiabilité, la validation et le contrôle humain.',
                  'Ich nutze KI als Produktfunktion und Entwicklungswerkzeug mit Fokus auf Zuverlässigkeit, Validierung und menschliche Kontrolle.',
                  'Utilizo la IA en productos y desarrollo, priorizando la fiabilidad, la validación y la supervisión humana.',
                  'Jeg bruger AI i produkter og udvikling med fokus på pålidelighed, validering og menneskeligt tilsyn.',
                  'Jag använder AI i produkter och utveckling med fokus på tillförlitlighet, validering och mänsklig tillsyn.',
                )}
              </p>
              <p>
                {tr(
                  'I care about clear communication, maintainable systems and making useful things that survive beyond their first release.',
                  'Je privilégie la communication claire, les systèmes maintenables et les produits utiles et durables.',
                  'Mir sind klare Kommunikation, wartbare Systeme und langlebige, nützliche Produkte wichtig.',
                  'Valoro la comunicación clara, los sistemas mantenibles y los productos útiles y duraderos.',
                  'Jeg lægger vægt på klar kommunikation, vedligeholdbare systemer og nyttige produkter, der holder efter første lancering.',
                  'Jag värdesätter tydlig kommunikation, underhållbara system och användbara produkter som håller efter första lanseringen.',
                )}
              </p>
              <p>
                {tr(
                  'Independent learning has shaped much of my technical education. Alongside my university studies, I built my skills through MIT OpenCourseWare, publicly available Harvard course materials, technical tutorials and hands-on projects. That habit of learning independently continues to shape how I approach engineering today.',
                  'L’apprentissage autonome a façonné une grande partie de ma formation technique. En parallèle de mes études universitaires, j’ai développé mes compétences grâce à MIT OpenCourseWare, aux ressources pédagogiques publiques de Harvard, aux tutoriels techniques et aux projets pratiques. Cette habitude guide encore mon approche de l’ingénierie.',
                  'Selbstständiges Lernen hat einen großen Teil meiner technischen Ausbildung geprägt. Neben meinem Studium habe ich meine Fähigkeiten mit MIT OpenCourseWare, öffentlich zugänglichen Harvard-Kursmaterialien, technischen Tutorials und praktischen Projekten aufgebaut. Diese Gewohnheit prägt bis heute meine Arbeit.',
                  'El aprendizaje autónomo ha marcado gran parte de mi formación técnica. Junto con mis estudios universitarios, desarrollé mis habilidades mediante MIT OpenCourseWare, materiales públicos de Harvard, tutoriales técnicos y proyectos prácticos. Este hábito sigue guiando mi trabajo.',
                  'Selvstændig læring har præget en stor del af min tekniske uddannelse. Ved siden af universitetsstudierne udviklede jeg mine færdigheder gennem MIT OpenCourseWare, offentligt tilgængeligt kursusmateriale fra Harvard, tekniske vejledninger og praktiske projekter. Denne vane præger stadig min tilgang til softwareudvikling.',
                  'Självständigt lärande har format en stor del av min tekniska utbildning. Vid sidan av universitetsstudierna utvecklade jag mina färdigheter genom MIT OpenCourseWare, offentligt tillgängligt kursmaterial från Harvard, tekniska handledningar och praktiska projekt. Den vanan präglar fortfarande mitt sätt att arbeta.',
                )}
              </p>
              <div className="availability">
                {tr(
                  'Open to remote international roles and relocation to Canada or Europe.',
                  'Ouvert au télétravail international et à une mobilité vers le Canada ou l’Europe.',
                  'Offen für internationale Remote-Stellen und einen Umzug nach Kanada oder Europa.',
                  'Abierto a puestos remotos internacionales y a trasladarme a Canadá o Europa.',
                  'Åben for internationale fjernstillinger og flytning til Canada eller Europa.',
                  'Öppen för internationellt distansarbete och flytt till Kanada eller Europa.',
                )}
              </div>
            </div>
            <div className="about-highlight">
              <span>
                {tr(
                  'MY TECH CORE',
                  'MON SOCLE TECHNIQUE',
                  'MEIN TECHNISCHER KERN',
                  'MI BASE TECNOLÓGICA',
                  'MIT TEKNISKE FUNDAMENT',
                  'MIN TEKNISKA GRUND',
                )}
              </span>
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
              <p>
                {tr(
                  'From interface to infrastructure.',
                  'De l’interface à l’infrastructure.',
                  'Von der Oberfläche bis zur Infrastruktur.',
                  'De la interfaz a la infraestructura.',
                  'Fra brugergrænseflade til infrastruktur.',
                  'Från gränssnitt till infrastruktur.',
                )}
              </p>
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
              <h3>
                {tr(
                  'Passionate about building software',
                  'Passionné par le développement logiciel',
                  'Leidenschaft für Softwareentwicklung',
                  'Apasionado por crear software',
                  'Brænder for softwareudvikling',
                  'Brinner för mjukvaruutveckling',
                )}
              </h3>
              <p>
                {tr(
                  'Product engineering, open source and reliable systems.',
                  'Ingénierie produit, open source et systèmes fiables.',
                  'Produktentwicklung, Open Source und zuverlässige Systeme.',
                  'Ingeniería de producto, código abierto y sistemas fiables.',
                  'Produktudvikling, open source og pålidelige systemer.',
                  'Produktutveckling, öppen källkod och tillförlitliga system.',
                )}
              </p>
            </div>
            <div className="bento-extra">
              <h3>
                {tr(
                  'Have a project in mind?',
                  'Un projet en tête ?',
                  'Ein Projekt im Sinn?',
                  '¿Tienes un proyecto en mente?',
                  'Har du et projekt i tankerne?',
                  'Har du ett projekt i åtanke?',
                )}
              </h3>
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
                {copied
                  ? tr(
                      'Email copied',
                      'E-mail copié',
                      'E-Mail kopiert',
                      'Correo copiado',
                      'E-mail kopieret',
                      'E-post kopierad',
                    )
                  : tr(
                      'Copy my email address',
                      'Copier mon adresse e-mail',
                      'E-Mail-Adresse kopieren',
                      'Copiar mi correo electrónico',
                      'Kopiér min e-mailadresse',
                      'Kopiera min e-postadress',
                    )}
              </button>
            </div>
          </div>
          <h3 className="subheading">
            {tr(
              'My tech skills',
              'Mes compétences techniques',
              'Meine technischen Fähigkeiten',
              'Mis habilidades técnicas',
              'Mine tekniske færdigheder',
              'Mina tekniska färdigheter',
            )}
          </h3>
          <div className="skills-grid">
            {technologies.map((group) => (
              <article key={group.category}>
                <h4>
                  {(
                    {
                      Frontend: tr(
                        'Frontend',
                        'Frontend',
                        'Frontend',
                        'Frontend',
                        'Frontend',
                        'Frontend',
                      ),
                      Backend: tr('Backend', 'Backend', 'Backend', 'Backend', 'Backend', 'Backend'),
                      Data: tr('Data', 'Données', 'Daten', 'Datos', 'Data', 'Data'),
                      Infrastructure: tr(
                        'Infrastructure',
                        'Infrastructure',
                        'Infrastruktur',
                        'Infraestructura',
                        'Infrastruktur',
                        'Infrastruktur',
                      ),
                      Tooling: tr(
                        'Tooling',
                        'Outils',
                        'Werkzeuge',
                        'Herramientas',
                        'Værktøjer',
                        'Verktyg',
                      ),
                      'Testing & Quality': tr(
                        'Testing & Quality',
                        'Tests et qualité',
                        'Tests und Qualität',
                        'Pruebas y calidad',
                        'Test og kvalitet',
                        'Testning och kvalitet',
                      ),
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
              <h4>
                {tr(
                  'AI & Automation',
                  'IA et automatisation',
                  'KI & Automatisierung',
                  'IA y automatización',
                  'AI og automatisering',
                  'AI och automatisering',
                )}
              </h4>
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

        <section className="reference-section section-wrap" id="experience">
          <div className="section-heading">
            <h2>
              My work <em>experience</em>
            </h2>
          </div>
          <p className="experience-intro">
            {tr(
              'Selected professional roles across product engineering, financial technology and technical leadership.',
              'Parcours professionnel en ingénierie produit, technologie financière et direction technique.',
              'Berufserfahrung in Produktentwicklung, Finanztechnologie und technischer Leitung.',
              'Experiencia profesional en ingeniería de producto, tecnología financiera y liderazgo técnico.',
              'Udvalgte roller inden for produktudvikling, finansiel teknologi og teknisk ledelse.',
              'Utvalda roller inom produktutveckling, finansiell teknik och tekniskt ledarskap.',
            )}
          </p>
          <div className="experience-list">
            {experience.map((job) => (
              <article key={job.company} className="experience-entry">
                <div className="experience-meta">
                  <span className="experience-period">{job.period}</span>
                  {job.type && <small>{job.type}</small>}
                </div>
                <div className="experience-body">
                  <div className="experience-role-heading">
                    <div>
                      <h3>{job.role}</h3>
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
                  <p>{job.description}</p>
                  {job.contributions.length > 0 && (
                    <ul className="experience-contributions">
                      {job.contributions.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {job.tags.length > 0 && (
                    <ul className="experience-tags" aria-label="Technologies and skills">
                      {job.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
          <div className="experience-consulting">
            <h3>Independent engineering &amp; consulting</h3>
            <p>
              Alongside my professional roles, I develop independent products and client solutions,
              including AI-assisted document workflows for Skattebasserne, developer tooling and
              self-hosted applications.
            </p>
            <a href="#projects">Explore selected projects</a>
          </div>
        </section>

        <section className="reference-section section-wrap" id="education">
          <div className="section-heading">
            <h2>
              My <em>education</em>
            </h2>
          </div>
          <article className="education-card">
            <div className="education-symbol">🎓</div>
            <div>
              <h3>
                {tr(
                  "Bachelor's degree in Computer Science",
                  'Licence en informatique',
                  'Bachelor in Informatik',
                  'Grado en informática',
                  'Bachelorgrad i datalogi',
                  'Kandidatexamen i datavetenskap',
                )}
              </h3>
              <p>
                {tr(
                  'Foundation in algorithms, software development, data structures, databases and computer systems.',
                  'Bases en algorithmique, développement logiciel, structures de données, bases de données et systèmes informatiques.',
                  'Grundlagen in Algorithmen, Softwareentwicklung, Datenstrukturen, Datenbanken und Computersystemen.',
                  'Fundamentos de algoritmos, desarrollo de software, estructuras de datos, bases de datos y sistemas informáticos.',
                  'Grundlag i algoritmer, softwareudvikling, datastrukturer, databaser og computersystemer.',
                  'Grund inom algoritmer, mjukvaruutveckling, datastrukturer, databaser och datorsystem.',
                )}
              </p>
            </div>
          </article>
          <article className="education-card" style={{ marginTop: 16 }}>
            <div className="education-symbol" aria-hidden="true">
              📚
            </div>
            <div>
              <h3>
                {tr(
                  'Independent study & lifelong learning',
                  'Études autonomes et formation continue',
                  'Selbststudium und lebenslanges Lernen',
                  'Estudio independiente y aprendizaje continuo',
                  'Selvstudium og livslang læring',
                  'Självstudier och livslångt lärande',
                )}
              </h3>
              <p>
                {tr(
                  'A substantial part of my technical education comes from self-directed study, open university course materials, technical tutorials and practical experimentation.',
                  'Une grande partie de ma formation technique repose sur l’étude autonome, les cours universitaires ouverts, les tutoriels et l’expérimentation pratique.',
                  'Ein wesentlicher Teil meiner technischen Ausbildung beruht auf Selbststudium, offenen Hochschulkursen, Tutorials und praktischen Experimenten.',
                  'Gran parte de mi formación técnica procede del estudio autónomo, cursos universitarios abiertos, tutoriales y experimentación práctica.',
                  'En stor del af min tekniske uddannelse stammer fra selvstudier, åbent universitetsmateriale, tekniske vejledninger og praktiske eksperimenter.',
                  'En stor del av min tekniska utbildning kommer från självstudier, öppet universitetsmaterial, tekniska handledningar och praktiska experiment.',
                )}
              </p>
              <p className="education-resources">
                <a href="https://ocw.mit.edu/" target="_blank" rel="noopener noreferrer">
                  MIT OpenCourseWare
                </a>
                <a href="https://pll.harvard.edu/" target="_blank" rel="noopener noreferrer">
                  {tr(
                    'Harvard open learning resources',
                    'Ressources ouvertes de Harvard',
                    'Offene Lernressourcen von Harvard',
                    'Recursos abiertos de Harvard',
                    'Harvards åbne læringsressourcer',
                    'Harvards öppna lärresurser',
                  )}
                </a>
              </p>
            </div>
          </article>
        </section>

        <section className="reference-section section-wrap" id="projects">
          <div className="section-heading">
            <h2>
              Featured <em>projects</em>
            </h2>
            <p>
              {tr(
                'Selected products, engineering contributions and experiments.',
                'Produits, contributions techniques et expérimentations.',
                'Ausgewählte Produkte, technische Beiträge und Experimente.',
                'Productos, contribuciones técnicas y experimentos.',
                'Udvalgte produkter, tekniske bidrag og eksperimenter.',
                'Utvalda produkter, tekniska bidrag och experiment.',
              )}
            </p>
          </div>
          <div className="reference-project-grid">
            {selectedWork.slice(0, 5).map((project, index) => (
              <article className="reference-project" key={project.name}>
                <div className="project-preview">
                  <ProjectMockup name={project.name} />
                </div>
                <div className="project-details">
                  <div className="project-category-line">{project.category}</div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <ul>
                    {project.technologies.slice(0, 4).map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <Link
                    className="project-action"
                    href={
                      project.href ||
                      `/projects/${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
                    }
                  >
                    {tr(
                      'View details',
                      'Voir les détails',
                      'Details ansehen',
                      'Ver detalles',
                      'Se detaljer',
                      'Visa detaljer',
                    )}
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <h3 className="subheading">
            {tr(
              'A small selection of recent projects',
              'Une sélection de projets récents',
              'Eine Auswahl aktueller Projekte',
              'Una selección de proyectos recientes',
              'Et lille udvalg af nyere projekter',
              'Ett litet urval av aktuella projekt',
            )}
          </h3>
          <div className="more-projects">
            {selectedWork.slice(5).map((p) => (
              <Link
                key={p.name}
                href={`/projects/${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
              >
                <ProjectMockup name={p.name} />
                <strong>{p.name}</strong>
                <span>{p.description}</span>
              </Link>
            ))}
            {extraProjects.map((project) => (
              <a href={project.href} key={project.name} target="_blank" rel="noopener noreferrer">
                <ProjectMockup name={project.name} />
                <strong>{project.name}</strong>
                <span>{project.detail}</span>
              </a>
            ))}
            {openSourceTools.map((tool) => (
              <div key={tool.name}>
                <ProjectMockup name={tool.name} />
                <strong>{tool.name}</strong>
                <span>{tool.description}</span>
              </div>
            ))}
          </div>
        </section>

        <AIEngineering tr={tr} />
        <PortfolioExtras tr={tr} />
        <GithubActivity tr={tr} />

        <section className="reference-section section-wrap" id="milestones">
          <div className="section-heading milestone-heading">
            <h2>
              {tr(
                'A Decade In. Just Getting Started.',
                'Dix ans déjà. Et ce n’est que le début.',
                'Zehn Jahre dabei. Und das ist erst der Anfang.',
                'Una década. Y esto apenas comienza.',
                'Ti år inde. Og det er kun begyndelsen.',
                'Tio år in. Och det är bara början.',
              )}
            </h2>
          </div>
          <div className="milestone-list">
            {[...milestones].reverse().map((item) => (
              <article key={item.title}>
                <div className="milestone-marker" aria-hidden="true">
                  <span />
                </div>
                <div className="milestone-card">
                  <div className="milestone-card-heading">
                    <h3>{item.title}</h3>
                    <span className="milestone-year">{item.year}</span>
                  </div>
                  <p>{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="reference-section section-wrap" id="engineering-notes">
          <div className="section-heading">
            <h2>
              {tr(
                'Engineering notes',
                'Notes techniques',
                'Engineering-Notizen',
                'Notas de ingeniería',
                'Tekniske noter',
                'Tekniska anteckningar',
              )}
            </h2>
            <p>
              {tr(
                'Practical perspectives on building and operating software.',
                'Perspectives pratiques sur le développement logiciel.',
                'Praktische Perspektiven auf Softwareentwicklung.',
                'Perspectivas prácticas sobre desarrollo de software.',
                'Praktiske perspektiver på softwareudvikling.',
                'Praktiska perspektiv på mjukvaruutveckling.',
              )}
            </p>
          </div>
          <div className="portfolio-engagements">
            {['Background Job Design', 'Beyond Checkout', 'Workflow Automation'].map((title, i) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{['Architecture', 'Payments', 'Product engineering'][i]}</p>
                <Link href={'/notes#note-' + (i + 1)}>
                  {tr('Read note', 'Lire', 'Lesen', 'Leer', 'Læs', 'Läs')}
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="reference-contact" id="contact">
          <div className="section-wrap contact-layout">
            <div className="contact-heading">
              <h2>
                {tr(
                  'Ready to take your digital presence to the next level?',
                  'Prêt à faire passer votre présence numérique au niveau supérieur ?',
                  'Bereit, Ihre digitale Präsenz auf die nächste Stufe zu bringen?',
                  '¿Listo para llevar tu presencia digital al siguiente nivel?',
                  'Klar til at løfte din digitale tilstedeværelse?',
                  'Redo att ta din digitala närvaro till nästa nivå?',
                )}
              </h2>
              <p>
                {tr(
                  'Reach out to me today and let’s discuss how I can help you achieve your goals.',
                  'Contactez-moi et discutons de vos objectifs.',
                  'Kontaktieren Sie mich und lassen Sie uns über Ihre Ziele sprechen.',
                  'Contáctame y hablemos de cómo alcanzar tus objetivos.',
                  'Kontakt mig, så vi kan tale om, hvordan jeg kan hjælpe dig med at nå dine mål.',
                  'Kontakta mig så pratar vi om hur jag kan hjälpa dig att nå dina mål.',
                )}
              </p>
            </div>
            <form
              className="contact-panel"
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                setStatus('');
                const form = e.currentTarget;
                const data = Object.fromEntries(new FormData(form));
                try {
                  const res = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data),
                  });
                  setStatus(res.ok ? 'success' : 'error');
                  if (res.ok) {
                    form.reset();
                    setMessage('');
                  }
                } catch {
                  setStatus('error');
                } finally {
                  setBusy(false);
                }
              }}
            >
              {status === 'success' ? (
                <div className="contact-confirmation">
                  <div className="contact-confirmation-icon">
                    <svg
                      aria-hidden="true"
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </div>
                  <div role="status">
                    <h3>
                      {tr(
                        'Message sent!',
                        'Message envoyé !',
                        'Nachricht gesendet!',
                        '¡Mensaje enviado!',
                        'Besked sendt!',
                        'Meddelande skickat!',
                      )}
                    </h3>
                    <p>
                      {tr(
                        'Thank you for reaching out. I’ll get back to you as soon as I can.',
                        'Merci pour votre message. Je vous répondrai dès que possible.',
                        'Vielen Dank für Ihre Nachricht. Ich melde mich so bald wie möglich.',
                        'Gracias por escribir. Te responderé lo antes posible.',
                        'Tak for din besked. Jeg vender tilbage hurtigst muligt.',
                        'Tack för ditt meddelande. Jag återkommer så snart jag kan.',
                      )}
                    </p>
                  </div>
                  <button type="button" className="outline-button" onClick={() => setStatus('')}>
                    {tr(
                      'Send another message',
                      'Envoyer un autre message',
                      'Weitere Nachricht senden',
                      'Enviar otro mensaje',
                      'Send en ny besked',
                      'Skicka ett nytt meddelande',
                    )}
                  </button>
                </div>
              ) : (
                <>
                  <label>
                    {tr('Your name', 'Votre nom', 'Ihr Name', 'Tu nombre', 'Dit navn', 'Ditt namn')}
                    <input name="name" required maxLength={120} placeholder="Your name" />
                  </label>
                  <label>
                    {tr(
                      'Your email',
                      'Votre e-mail',
                      'Ihre E-Mail',
                      'Tu correo',
                      'Din e-mail',
                      'Din e-post',
                    )}
                    <input
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      placeholder="Your email address"
                    />
                  </label>
                  <label>
                    {tr(
                      'Your message',
                      'Votre message',
                      'Ihre Nachricht',
                      'Tu mensaje',
                      'Din besked',
                      'Ditt meddelande',
                    )}
                    <textarea
                      name="message"
                      required
                      maxLength={5000}
                      rows={6}
                      placeholder={tr(
                        'What would you like to say?',
                        'Votre message',
                        'Ihre Nachricht',
                        'Tu mensaje',
                        'Hvad vil du gerne sige?',
                        'Vad vill du säga?',
                      )}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </label>
                  <small className="message-count">{message.length}/5000</small>
                  <input name="website" tabIndex={-1} autoComplete="off" hidden />
                  <button className="primary-button" disabled={busy}>
                    {busy
                      ? tr('Sending…', 'Envoi…', 'Senden…', 'Enviando…', 'Sender…', 'Skickar…')
                      : tr(
                          'Let’s get in touch',
                          'Contactez-moi',
                          'Kontakt aufnehmen',
                          'Contactemos',
                          'Lad os komme i kontakt',
                          'Låt oss höras',
                        )}{' '}
                    <svg
                      aria-hidden="true"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M21.7 2.3a1 1 0 0 0-1.1-.2L2.7 9.5a1 1 0 0 0 .1 1.9l7.1 2.1 2.1 7.1a1 1 0 0 0 1.9.1l7.9-17.3a1 1 0 0 0-.1-1.1ZM11 12l6-5-4.8 6.2-.8 4-1.3-4.3L6 11.6l5 .4Z" />
                    </svg>
                  </button>
                  {status === 'error' && (
                    <p className="contact-error" role="alert">
                      {tr(
                        'Unable to send. Please try again or email me directly.',
                        'Envoi impossible. Réessayez ou contactez-moi par e-mail.',
                        'Senden fehlgeschlagen. Bitte erneut versuchen oder direkt per E-Mail kontaktieren.',
                        'No se pudo enviar. Inténtalo de nuevo o escríbeme directamente.',
                        'Kunne ikke sende. Prøv igen eller send mig en e-mail.',
                        'Kunde inte skicka. Försök igen eller mejla mig direkt.',
                      )}
                    </p>
                  )}
                </>
              )}
            </form>
            <div className="contact-globe">
              <ContactGlobe />
            </div>
          </div>
        </section>
      </main>
      <ScrollToTop
        drawerOpen={drawerOpen}
        label={tr(
          'Back to top',
          'Retour en haut',
          'Nach oben',
          'Volver arriba',
          'Til toppen',
          'Till toppen',
        )}
      />
      <footer className="reference-footer">
        <span>© {new Date().getFullYear()} Ronald M. Kasendwa</span>
        <span>
          Designed with intention. Built with code. ·{' '}
          <a href="/credits">
            {tr('Credits', 'Crédits', 'Bildnachweise', 'Créditos', 'Kreditering', 'Bildkrediter')}
          </a>
        </span>
        <div className="footer-socials">
          <a href={contact.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.28-5.14 5.56.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
            </svg>
          </a>
          <a
            href={contact.linkedin}
            aria-label="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3ZM6.5 7.5A1.75 1.75 0 1 1 6.5 4a1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5.2c0-1.4-.6-2-1.5-2-1.1 0-1.5.8-1.5 2V19h-3V9h3v1.3a3.2 3.2 0 0 1 2.8-1.5c2.1 0 3.2 1.3 3.2 4Z" />
            </svg>
          </a>
        </div>
      </footer>
    </>
  );
}

function LanguageFlag({ locale }: { locale: string }) {
  return (
    <svg className="language-flag-icon" viewBox="0 0 30 20" aria-hidden="true" focusable="false">
      {locale === 'da' ? (
        <>
          <path fill="#c8102e" d="M0 0h30v20H0z" />
          <path stroke="#fff" strokeWidth="3" d="M10 0v20M0 10h30" />
        </>
      ) : locale === 'sv' ? (
        <>
          <path fill="#006aa7" d="M0 0h30v20H0z" />
          <path stroke="#fecc00" strokeWidth="3.5" d="M10 0v20M0 10h30" />
        </>
      ) : locale === 'fr' ? (
        <>
          <path fill="#fff" d="M0 0h30v20H0z" />
          <path fill="#0055a4" d="M0 0h10v20H0z" />
          <path fill="#ef4135" d="M20 0h10v20H20z" />
        </>
      ) : locale === 'de' ? (
        <>
          <path fill="#000" d="M0 0h30v7H0z" />
          <path fill="#dd0000" d="M0 7h30v6H0z" />
          <path fill="#ffce00" d="M0 13h30v7H0z" />
        </>
      ) : locale === 'es' ? (
        <>
          <path fill="#aa151b" d="M0 0h30v20H0z" />
          <path fill="#f1bf00" d="M0 5h30v10H0z" />
        </>
      ) : (
        <>
          <path fill="#012169" d="M0 0h30v20H0z" />
          <path stroke="#fff" strokeWidth="4" d="M0 0l30 20M30 0L0 20" />
          <path stroke="#c8102e" strokeWidth="1.5" d="M0 0l30 20M30 0L0 20" />
          <path stroke="#fff" strokeWidth="7" d="M15 0v20M0 10h30" />
          <path stroke="#c8102e" strokeWidth="4" d="M15 0v20M0 10h30" />
        </>
      )}
    </svg>
  );
}

function ScrollToTop({ drawerOpen, label }: { drawerOpen: boolean; label: string }) {
  const button = useRef<HTMLButtonElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.scrollingElement || document.documentElement;
      const y = root.scrollTop;
      const hero = document.getElementById('home');
      const header = document.querySelector('.reference-header');
      const threshold = hero
        ? hero.getBoundingClientRect().bottom + y - (header?.getBoundingClientRect().bottom ?? 0)
        : window.innerHeight;
      const max = root.scrollHeight - root.clientHeight;
      setVisible(max > 0 && y > Math.max(240, threshold));
      ring.current?.setAttribute(
        'stroke-dashoffset',
        String(100 * (1 - Math.min(1, Math.max(0, max > 0 ? y / max : 0)))),
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  const shown = visible && !drawerOpen;
  return (
    <button
      ref={button}
      type="button"
      className={`scroll-to-top${shown ? ' is-visible' : ''}`}
      aria-label={label}
      title={label}
      aria-hidden={!shown}
      tabIndex={shown ? 0 : -1}
      disabled={!shown}
      onClick={() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
      }}
    >
      <svg viewBox="0 0 48 48" width="48" height="48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="22" className="scroll-top-track" strokeWidth="1.5" />
        <circle
          ref={ring}
          cx="24"
          cy="24"
          r="22"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset="100"
          transform="rotate(-90 24 24)"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M24 32V16m-7 7 7-7 7 7"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
