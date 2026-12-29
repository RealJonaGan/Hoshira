/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { cart } from '../content.js';
import Price from '../components/Price.jsx';
import RichText from '../components/RichText.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useCart } from '../shop/CartContext.jsx';
import DeliveryChoice from './DeliveryChoice.jsx';
import DiscountCode from './DiscountCode.jsx';
import OrderForm from './OrderForm.jsx';

/** Delivery, discount code, totals and the order form. */
export default function CartSummary({ onSent }) {
  const { t } = useLanguage();
  const { discount, totals } = useCart();

  return (
    <aside className="cart-summary">
      <h2>{t(cart.summaryTitle)}</h2>
      <DeliveryChoice />
      <DiscountCode />

      <dl className="cart-totals">
        <div>
          <dt>{t(cart.subtotal)}</dt>
          <dd><Price cents={totals.subtotal} /></dd>
        </div>
        {discount && (
          <div className="cart-discount">
            <dt>{t(cart.discount)} ({discount.percent}%)</dt>
            <dd><Price cents={totals.discountAmount} minus /></dd>
          </div>
        )}
        <div>
          <dt>{t(cart.shipping)}</dt>
          <dd><Price cents={totals.shipping} /></dd>
        </div>
        <div className="cart-total">
          <dt>{t(cart.total)}</dt>
          <dd><Price cents={totals.total} /></dd>
        </div>
      </dl>
      <p className="muted small">{t(cart.vatNote)}</p>

      {totals.canOrder ? (
        <OrderForm onSent={onSent} />
      ) : (
        <p className="cart-not-open"><RichText text={cart.order.notOpen} /></p>
      )}
    </aside>
  );
}
