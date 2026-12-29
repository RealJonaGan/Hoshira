/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useState } from 'react';
import { cart } from '../content.js';
import CartLines from '../sections/CartLines.jsx';
import CartSummary from '../sections/CartSummary.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useCart } from '../shop/CartContext.jsx';

export default function CartPage() {
  const { t } = useLanguage();
  const { lines, emptyCart } = useCart();
  const [isSent, setIsSent] = useState(false);

  function handleSent() {
    emptyCart();
    setIsSent(true);
    window.scrollTo(0, 0);
  }

  if (isSent) {
    return (
      <CartNotice title={cart.order.thanksTitle} text={cart.order.thanksText} button={cart.order.thanksButton} />
    );
  }

  if (lines.length === 0) {
    return <CartNotice title={cart.emptyTitle} text={cart.emptyText} button={cart.emptyButton} />;
  }

  return (
    <main className="cart-page container">
      <h1>{t(cart.title)}</h1>
      <div className="cart-columns">
        <CartLines />
        <CartSummary onSent={handleSent} />
      </div>
    </main>
  );
}

/** A title, a line of text and a button to the shop: for an empty cart and the thank you. */
function CartNotice({ title, text, button }) {
  const { t } = useLanguage();
  return (
    <main className="cart-page cart-notice container" role="status">
      <h1>{t(title)}</h1>
      <p className="lead">{t(text)}</p>
      <a className="button button-dark" href="#shop">{t(button)}</a>
    </main>
  );
}
