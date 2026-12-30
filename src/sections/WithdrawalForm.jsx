/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useState } from 'react';
import { withdrawal } from '../content.js';
import FormField from '../components/FormField.jsx';
import RichText from '../components/RichText.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { sendWithdrawal } from '../services/withdrawalForm.js';

/** Asks only what is needed to find the order and to send the confirmation. */
export default function WithdrawalForm({ onSent }) {
  const { language, t } = useLanguage();
  const { form } = withdrawal;
  // "idle" | "sending" | "error"
  const [status, setStatus] = useState('idle');

  async function handleSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));

    setStatus('sending');
    try {
      const result = await sendWithdrawal(data, language);
      if (result.ok) onSent(result.statement);
      else setStatus('error');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="withdrawal-form" onSubmit={handleSubmit}>
      <FormField name="name" label={form.name} autoComplete="name" required />
      <FormField name="email" type="email" label={form.email} autoComplete="email" required />
      <FormField name="order" label={form.order} hint={form.orderHint} rows={3} required />
      {/* Spam trap: hidden from people, bots fill it in and get ignored */}
      <input type="checkbox" name="botcheck" className="spam-trap" tabIndex="-1" autoComplete="off" aria-hidden="true" />

      {status === 'error' && <p className="form-error" role="alert"><RichText text={form.errorText} /></p>}
      <button type="submit" className="button button-dark" disabled={status === 'sending'}>
        {status === 'sending' ? t(form.sendingButton) : t(form.button)}
      </button>
    </form>
  );
}
