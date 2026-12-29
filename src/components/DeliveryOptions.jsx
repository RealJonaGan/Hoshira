/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { cart, delivery, returns } from '../content.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { toCents } from '../shop/cartMath.js';
import FillIn from './FillIn.jsx';
import Price from './Price.jsx';
import RichText from './RichText.jsx';

/** A list of all delivery options from content.js, with their cost and time. */
export default function DeliveryOptions() {
  const { t } = useLanguage();
  const { labels } = returns;

  return (
    <ul className="delivery-options">
      {delivery.options.map((option) => (
        <li key={option.id}>
          {t(option.name)}:{' '}
          {option.cost === null ? <FillIn value={null} label={labels.deliveryCost} /> : <Price cents={toCents(option.cost)} />}
          {', '}
          <FillIn value={option.time} label={labels.deliveryTime} />
        </li>
      ))}
      {delivery.freeFrom !== null && <li><RichText text={cart.freeFrom} /></li>}
    </ul>
  );
}
