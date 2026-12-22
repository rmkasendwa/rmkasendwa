import { useTranslation } from '@/i18n/provider';
import ContactGlobe from '@/app/contact-globe';
import { useState } from 'react';

export default function Contact() {
  const { t } = useTranslation();
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  return (
    <section className="reference-contact" id="contact">
      <div className="section-wrap contact-layout">
        <div className="contact-heading">
          <h2>{t('contact.title')}</h2>
          <p>{t('contact.intro')}</p>
        </div>

        <form
          className="contact-panel"
          onInput={(e) => {
            const field = e.target;

            if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)
              field.setCustomValidity('');
          }}
          onInvalid={(e) => {
            const field = e.target;

            if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)
              field.setCustomValidity(
                field.validity.valueMissing ? t('contact.required') : t('contact.invalid'),
              );
          }}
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
                  dir="auto"
                  name="name"
                  required
                  maxLength={120}
                  placeholder={t('contact.nameHint')}
                />
              </label>

              <label>
                {t('contact.email')}
                <input
                  dir="ltr"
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
                  dir="auto"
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
  );
}
