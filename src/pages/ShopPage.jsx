/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { products, shop, statues } from '../content.js';
import Photo from '../components/Photo.jsx';
import Price from '../components/Price.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useCart } from '../shop/CartContext.jsx';
import { toCents } from '../shop/cartMath.js';

/** All products, each with a button to put it in the cart. */
export default function ShopPage() {
  const { t } = useLanguage();
  const { addProduct } = useCart();

  return (
    <main className="shop-page container">
      <h1>{t(shop.title)}</h1>

      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <a className="product-link" href={`#product/${product.id}`}>
              <Photo className="product-photo" src={product.photo} alt="" placeholder={t(statues.photoPlaceholder)} />
              <h2 className="product-name">{t(product.name)}</h2>
            </a>
            <div className="product-facts">
              <span className="muted">{t(product.size)}</span>
              <Price cents={product.price === null ? null : toCents(product.price)} />
            </div>
            <button
              type="button"
              className="button button-outline"
              aria-label={`${t(shop.addButton)}: ${t(product.name)}`}
              onClick={() => addProduct(product.id)}
            >
              {t(shop.addButton)}
            </button>
          </article>
        ))}
      </div>
    </main>
  );
}
