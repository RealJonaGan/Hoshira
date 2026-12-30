/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useState } from 'react';
import { cart } from '../content.js';
import FormField from '../components/FormField.jsx';
import RichText from '../components/RichText.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { sendOrder } from '../services/checkout.js';
import { useCart } from '../shop/CartContext.jsx';

/** The last step: name, email and a button that sends the order request. */
export default function OrderForm({ onSent }) {
  const { language, t } = useLanguage();
  const { lines, discount, deliveryOption } = useCart();
  const { order } = cart;
  // "idle" | "sending" | "error"
  const [status, setStatus] = useState('idle');

  async function handleSubmit(event) {
    event.preventDefault();
    const customer = Object.fromEntries(new FormData(event.currentTarget));

    setStatus('sending');
    try {
      const result = await sendOrder({ customer, lines, discount, deliveryOption, language });
      if (result.ok) onSent();
      else setStatus('error');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="order-form" onSubmit={handleSubmit}>
      <FormField name="name" label={order.name} autoComplete="name" required />
      <FormField name="email" type="email" label={order.email} autoComplete="email" required />
      <FormField name="note" label={order.note} rows={2} />
      {/* Spam trap: hidden from people, bots fill it in and get ignored */}
      <input type="checkbox" name="botcheck" className="spam-trap" tabIndex="-1" autoComplete="off" aria-hidden="true" />

      {status === 'error' && <p className="form-error" role="alert"><RichText text={order.errorText} /></p>}
      <button type="submit" className="button button-dark" disabled={status === 'sending'}>
        {status === 'sending' ? t(order.sendingButton) : t(order.button)}
      </button>
      <p className="muted small"><RichText text={order.explanation} /></p>
    </form>
  );
}
