/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { cart, delivery, returns } from '../content.js';
import FillIn from '../components/FillIn.jsx';
import Price from '../components/Price.jsx';
import RichText from '../components/RichText.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useCart } from '../shop/CartContext.jsx';
import { formatCents, toCents } from '../shop/cartMath.js';

/** The drop-down menu to choose a delivery option, with its delivery time below. */
export default function DeliveryChoice() {
  const { language, t } = useLanguage();
  const { deliveryOption, chooseDelivery, totals } = useCart();
  const { labels } = returns;

  if (!deliveryOption) return null; // no options in content.js

  /** For example "Delivery in the Netherlands (€4.95)" */
  function describe({ name, cost }) {
    if (cost === null) return t(name);
    return `${t(name)} (${cost === 0 || totals.isFree ? t(cart.freeShipping) : formatCents(toCents(cost), language)})`;
  }

  return (
    <div className="delivery-choice">
      <label htmlFor="delivery-option">{t(cart.deliveryLabel)}</label>
      <select id="delivery-option" value={deliveryOption.id} onChange={(event) => chooseDelivery(event.target.value)}>
        {delivery.options.map((option) => (
          <option key={option.id} value={option.id}>{describe(option)}</option>
        ))}
      </select>
      <p className="muted small">
        {t(labels.deliveryTime)}: <FillIn value={deliveryOption.time} label={labels.deliveryTime} />
      </p>
      {/* Not needed for an option that is always free, such as picking up */}
      {totals.missingForFree !== null && deliveryOption.cost !== 0 && (
        <p className="free-delivery small" role="status">
          {totals.isFree ? (
            t(cart.freeReached)
          ) : (
            <RichText text={cart.freeMissing} values={{ missing: <Price cents={totals.missingForFree} /> }} />
          )}
        </p>
      )}
    </div>
  );
}
