/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useState } from 'react';
import { cart } from '../content.js';
import { formLimits } from '../formLimits.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useCart } from '../shop/CartContext.jsx';

/** Field for a discount code, or the code itself once it is accepted. */
export default function DiscountCode() {
  const { t } = useLanguage();
  const { discount, applyCode, removeCode } = useCart();
  const [hasError, setHasError] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const code = new FormData(event.currentTarget).get('code');
    setHasError(!applyCode(code));
  }

  if (discount) {
    return (
      <div className="code-accepted" role="status">
        <span>✓ {discount.code}</span>
        <button type="button" className="text-button" aria-label={`${t(cart.remove)}: ${discount.code}`} onClick={removeCode}>
          {t(cart.remove)}
        </button>
      </div>
    );
  }

  return (
    <form className="code-form" onSubmit={handleSubmit}>
      <label htmlFor="discount-code">{t(cart.codeLabel)}</label>
      <div className="code-field">
        <input
          id="discount-code"
          name="code"
          type="text"
          maxLength={formLimits.code}
          autoComplete="off"
          autoCapitalize="characters"
          required
          aria-invalid={hasError}
          aria-describedby={hasError ? 'discount-code-error' : undefined}
          onChange={() => setHasError(false)}
        />
        <button type="submit" className="button button-outline">{t(cart.codeButton)}</button>
      </div>
      {hasError && <p id="discount-code-error" className="form-error" role="alert">{t(cart.codeError)}</p>}
    </form>
  );
}
