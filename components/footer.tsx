import { useTranslation } from '@/i18n/provider';
import { contact } from '@/content/profile';

export default function Footer() {
  const { t } = useTranslation();

  return (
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

        <a href={contact.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3ZM6.5 7.5A1.75 1.75 0 1 1 6.5 4a1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5.2c0-1.4-.6-2-1.5-2-1.1 0-1.5.8-1.5 2V19h-3V9h3v1.3a3.2 3.2 0 0 1 2.8-1.5c2.1 0 3.2 1.3 3.2 4Z" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
