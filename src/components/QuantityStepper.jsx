/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { shop } from '../content.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { MAX_QUANTITY } from '../shop/cartMath.js';

/** The  − 1 +  control. */
export default function QuantityStepper({ quantity, onChange, productName }) {
  const { t } = useLanguage();

  return (
    <div className="stepper" role="group" aria-label={`${t(shop.quantity)}: ${productName}`}>
      <button type="button" aria-label={t(shop.less)} disabled={quantity <= 1} onClick={() => onChange(quantity - 1)}>
        −
      </button>
      <span aria-live="polite">{quantity}</span>
      <button type="button" aria-label={t(shop.more)} disabled={quantity >= MAX_QUANTITY} onClick={() => onChange(quantity + 1)}>
        +
      </button>
    </div>
  );
}
