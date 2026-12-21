import { useEffect, useRef, useState } from 'react';
import { useTranslation } from '@/i18n/provider';
import LanguageFlag from './language-flag';
import { useTheme } from '@/hooks/use-theme';
import { sections, useNavigation } from '@/hooks/use-navigation';
function NavigationLinks({ active, onClick }: { active: string; onClick?: () => void }) {
  const { t } = useTranslation();
  return sections.map((id) => (
    <a
      key={id}
      onClick={onClick}
      href={'#' + id}
      aria-current={active === id ? 'location' : undefined}
    >
      {t(`navigation.${id}`)}
    </a>
  ));
}
export default function Header({
  drawerOpen,
  setDrawerOpen,
}: {
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
}) {
  const activeSection = useNavigation(drawerOpen);
  const { theme, toggleTheme } = useTheme();
  const drawerRef = useRef<HTMLDialogElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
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
          <NavigationLinks active={activeSection} />{' '}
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
          <NavigationLinks active={activeSection} onClick={closeDrawer} />{' '}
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
    </>
  );
}
