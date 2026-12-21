'use client';
import { useState, useEffect, useRef } from 'react';
import './hero-polish.css';
import { LanguageProvider, useTranslation, type InitialLanguage } from '@/i18n/provider';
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

export default function Home(props: InitialLanguage) {
  return (
    <LanguageProvider {...props}>
      <Portfolio />
    </LanguageProvider>
  );
}
function Portfolio() {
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
  const { locale, preference, changeLocale, t } = useTranslation();
  const [languageOpen, setLanguageOpen] = useState(false);
  const languages = [
    { id: 'en', name: 'English' },
    { id: 'fr', name: 'Français' },
    { id: 'de', name: 'Deutsch' },
    { id: 'es', name: 'Español' },
    { id: 'da', name: 'Dansk' },
    { id: 'sv', name: 'Svenska' },
  ] as const;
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
        {t('navigation.skip')}
      </a>
      <header className="reference-header">
        <a className="reference-brand" href="#home">
          Ronald<span> Kasendwa.</span>
        </a>
        <nav className="desktop-navigation" aria-label={t('navigation.main')}>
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
                      Home: t('navigation.home'),
                      About: t('navigation.about'),
                      Experience: t('navigation.experience'),
                      Education: t('navigation.education'),
                      Projects: t('navigation.projects'),
                      Milestones: t('navigation.milestones'),
                      Contact: t('navigation.contact'),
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
            aria-label={theme === 'dark' ? t('navigation.lightMode') : t('navigation.darkMode')}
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
              aria-label={t('navigation.choose')}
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
                {[{ id: 'auto' as const, name: t('navigation.automatic') }, ...languages].map(
                  (l) => (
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
                  ),
                )}
              </div>
            )}
          </div>
          <a className="header-contact" href="#contact">
            {t('navigation.talk')}
          </a>
        </div>
        <button
          ref={menuRef}
          type="button"
          className="mobile-menu-trigger"
          aria-label={t('navigation.open')}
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
        aria-label={t('navigation.menu')}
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
          <button type="button" autoFocus aria-label={t('navigation.close')} onClick={closeDrawer}>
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
        <nav aria-label={t('navigation.mobile')}>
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
                      Home: t('navigation.home'),
                      About: t('navigation.about'),
                      Experience: t('navigation.experience'),
                      Education: t('navigation.education'),
                      Projects: t('navigation.projects'),
                      Milestones: t('navigation.milestones'),
                      Contact: t('navigation.contact'),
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
            aria-label={t('navigation.dark')}
            onClick={toggleTheme}
          >
            <span>{t('navigation.appearance')}</span>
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
              {[{ id: 'auto' as const, name: t('navigation.automatic') }, ...languages].map((l) => (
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
                Kampala, Uganda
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
                    <ul className="experience-tags" aria-label={t('experience.skills')}>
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
            <a href="#projects">{t('experience.explore')}</a>
          </div>
        </section>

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

        <section className="reference-section section-wrap" id="projects">
          <div className="section-heading">
            <h2>
              {t('projects.heading')} <em>{t('projects.emphasis')}</em>
            </h2>
            <p>{t('projects.intro')}</p>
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
                    {t('projects.details')}
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <h3 className="subheading">{t('projects.recent')}</h3>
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

        <AIEngineering />
        <PortfolioExtras />
        <GithubActivity />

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
            <h2>{t('notes.title')}</h2>
            <p>{t('notes.intro')}</p>
          </div>
          <div className="portfolio-engagements">
            {['Background Job Design', 'Beyond Checkout', 'Workflow Automation'].map((title, i) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{['Architecture', 'Payments', 'Product engineering'][i]}</p>
                <Link href={'/notes#note-' + (i + 1)}>{t('notes.read')}</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="reference-contact" id="contact">
          <div className="section-wrap contact-layout">
            <div className="contact-heading">
              <h2>{t('contact.title')}</h2>
              <p>{t('contact.intro')}</p>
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
                    <h3>{t('contact.sent')}</h3>
                    <p>{t('contact.thanks')}</p>
                  </div>
                  <button type="button" className="outline-button" onClick={() => setStatus('')}>
                    {t('contact.again')}
                  </button>
                </div>
              ) : (
                <>
                  <label>
                    {t('contact.name')}
                    <input
                      name="name"
                      required
                      maxLength={120}
                      placeholder={t('contact.nameHint')}
                    />
                  </label>
                  <label>
                    {t('contact.email')}
                    <input
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      placeholder={t('contact.emailHint')}
                    />
                  </label>
                  <label>
                    {t('contact.message')}
                    <textarea
                      name="message"
                      required
                      maxLength={5000}
                      rows={6}
                      placeholder={t('contact.placeholder')}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </label>
                  <small className="message-count">{message.length}/5000</small>
                  <input name="website" tabIndex={-1} autoComplete="off" hidden />
                  <button className="primary-button" disabled={busy}>
                    {busy ? t('contact.sending') : t('contact.send')}{' '}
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
                      {t('contact.error')}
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
      <ScrollToTop drawerOpen={drawerOpen} label={t('navigation.top')} />
      <footer className="reference-footer">
        <span>© {new Date().getFullYear()} Ronald M. Kasendwa</span>
        <span>
          {t('navigation.signature')} · <a href="/credits">{t('navigation.credits')}</a>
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
