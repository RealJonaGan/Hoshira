/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { cart } from '../content.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useCart } from '../shop/CartContext.jsx';
import { BagIcon } from './Icons.jsx';

/** The bag in the header, with the number of products in the cart. */
export default function CartLink({ isCurrent }) {
  const { t } = useLanguage();
  const { count } = useCart();

  return (
    <a
      className="cart-link"
      href="#cart"
      aria-label={`${t(cart.title)} (${count})`}
      aria-current={isCurrent ? 'page' : undefined}
    >
      <BagIcon />
      {count > 0 && <span className="cart-count">{count}</span>}
    </a>
  );
}
