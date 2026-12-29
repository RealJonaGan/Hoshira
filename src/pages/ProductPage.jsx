/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useState } from 'react';
import { shop, statues, whatsappUrl } from '../content.js';
import DeliveryOptions from '../components/DeliveryOptions.jsx';
import FillIn from '../components/FillIn.jsx';
import Photo from '../components/Photo.jsx';
import Price from '../components/Price.jsx';
import QuantityStepper from '../components/QuantityStepper.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useCart } from '../shop/CartContext.jsx';
import { findProduct, toCents } from '../shop/cartMath.js';
import ShopPage from './ShopPage.jsx';

/** One product. "detail" is the product id from the address (#product/id). */
export default function ProductPage({ detail }) {
  const { t } = useLanguage();
  const { addProduct } = useCart();
  const [quantity, setQuantity] = useState(1);
  const product = findProduct(detail);

  if (!product) return <ShopPage />;

  return (
    <main className="product-page container">
      <Photo className="product-photo" src={product.photo} alt={t(product.name)} placeholder={t(statues.photoPlaceholder)} />

      <div className="product-details">
        <a className="small" href="#shop">← {t(shop.title)}</a>
        <h1>{t(product.name)}</h1>
        <p className="product-price">
          <Price cents={product.price === null ? null : toCents(product.price)} />
        </p>
        <p className="lead">
          <FillIn value={product.description} label={shop.description} />
        </p>

        <dl className="product-specs">
          <dt>{t(shop.size)}</dt>
          <dd>{t(product.size)}</dd>
          <dt>{t(shop.material)}</dt>
          <dd><FillIn value={product.material} label={shop.material} /></dd>
          <dt>{t(shop.delivery)}</dt>
          <dd><DeliveryOptions /></dd>
        </dl>

        <div className="button-row">
          <QuantityStepper quantity={quantity} onChange={setQuantity} productName={t(product.name)} />
          <button type="button" className="button button-dark" onClick={() => addProduct(product.id, quantity)}>
            {t(shop.addButton)}
          </button>
        </div>
        <a href={whatsappUrl}>{t(shop.questionLink)}</a>
      </div>
    </main>
  );
}
