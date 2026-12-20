/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { lazy, Suspense, useState } from 'react';
import { contact, settings, whatsappUrl } from '../content.js';
import { sendContactForm } from '../services/contactForm.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

const StarScene = lazy(() => import('../three/StarScene.jsx'));

export default function ContactPage() {
  const { t } = useLanguage();
  const { form } = contact;
  // "idle" | "sending" | "sent" | "error"
  const [status, setStatus] = useState('idle');

  async function handleSubmit(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const data = Object.fromEntries(new FormData(formElement));

    setStatus('sending');
    try {
      const result = await sendContactForm(data);
      setStatus(result.ok ? 'sent' : 'error');
      if (result.ok) formElement.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <main className="contact container">
      <div className="contact-intro">
        <div className="contact-star" aria-hidden="true">
          <Suspense fallback={null}>
            <StarScene />
          </Suspense>
        </div>
        <h1>{t(contact.title)}</h1>
        <p className="lead">{t(contact.text)}</p>
        <dl className="contact-details">
          <div>
            <dt>{t(contact.emailLabel)}</dt>
            <dd><a href={`mailto:${settings.email}`}>{settings.email}</a></dd>
          </div>
          <div>
            <dt>{t(contact.whatsappLabel)}</dt>
            <dd><a href={whatsappUrl}>{t(contact.whatsappLink)}</a></dd>
          </div>
        </dl>
      </div>

      <div className="contact-card">
        {status === 'sent' ? (
          <div className="thanks" role="status">
            <h2>{t(contact.thanksTitle)}</h2>
            <p className="muted">{t(contact.thanksText)}</p>
            <button type="button" className="button button-outline" onClick={() => setStatus('idle')}>
              {t(contact.thanksButton)}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="field-row">
              <label>
                {t(form.name)}
                <input id="name" name="name" type="text" autoComplete="name" required />
              </label>
              <label>
                {t(form.email)}
                <input id="email" name="email" type="email" autoComplete="email" required />
              </label>
            </div>
            <label>
              {t(form.topic)}
              <select id="topic" name="topic">
                {form.topics.map((topic) => <option key={topic.en}>{t(topic)}</option>)}
              </select>
            </label>
            {/* Spam trap: hidden from people, bots fill it in and get ignored */}
            <input type="checkbox" name="botcheck" className="spam-trap" tabIndex="-1" autoComplete="off" aria-hidden="true" />
            <label>
              {t(form.message)}
              <textarea id="message" name="message" rows="6" required />
            </label>
            {status === 'error' && (
              <p className="form-error" role="alert">{t(contact.errorText)} {settings.email}.</p>
            )}
            <div className="form-footer">
              <span className="muted small">{t(form.note)} {settings.email}</span>
              <button type="submit" className="button button-dark" disabled={status === 'sending'}>
                {status === 'sending' ? t(form.sendingButton) : t(form.sendButton)}
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
