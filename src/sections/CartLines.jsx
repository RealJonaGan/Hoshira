/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { cart } from '../content.js';
import Photo from '../components/Photo.jsx';
import Price from '../components/Price.jsx';
import QuantityStepper from '../components/QuantityStepper.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useCart } from '../shop/CartContext.jsx';

/** The products in the cart. */
export default function CartLines() {
  const { t } = useLanguage();
  const { lines, setQuantity, removeProduct } = useCart();

  return (
    <div className="cart-lines">
      <ul>
        {lines.map(({ product, quantity, cents }) => (
          <li key={product.id} className="cart-line">
            <Photo className="cart-photo" src={product.photo} alt="" placeholder="" />
            <div className="cart-line-text">
              <a className="product-link product-name" href={`#product/${product.id}`}>{t(product.name)}</a>
              <span className="muted">{t(product.size)}</span>
              <button
                type="button"
                className="text-button"
                aria-label={`${t(cart.remove)}: ${t(product.name)}`}
                onClick={() => removeProduct(product.id)}
              >
                {t(cart.remove)}
              </button>
            </div>
            <QuantityStepper
              quantity={quantity}
              onChange={(next) => setQuantity(product.id, next)}
              productName={t(product.name)}
            />
            <span className="cart-line-price"><Price cents={cents} /></span>
          </li>
        ))}
      </ul>
      <a href="#shop">{t(cart.keepLooking)}</a>
    </div>
  );
}
