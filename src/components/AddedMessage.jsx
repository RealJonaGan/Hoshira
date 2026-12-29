/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useEffect } from 'react';
import { shop } from '../content.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useCart } from '../shop/CartContext.jsx';
import Photo from './Photo.jsx';

const VISIBLE_MS = 6000;

/** Small message after adding a product. Goes away by itself or on the next page. */
export default function AddedMessage({ route }) {
  const { t } = useLanguage();
  const { justAdded, hideAddedMessage } = useCart();

  useEffect(() => {
    if (!justAdded) return;
    const timer = setTimeout(hideAddedMessage, VISIBLE_MS);
    return () => clearTimeout(timer);
    // hideAddedMessage does the same thing on every render
  }, [justAdded]);

  useEffect(() => hideAddedMessage(), [route]);

  return (
    <div className="added-message-area" role="status">
      {justAdded && (
        <div className="added-message">
          <Photo className="added-photo" src={justAdded.product.photo} alt="" placeholder="" />
          <div>
            <p className="muted small">{t(shop.addedMessage)}</p>
            <p className="product-name">{t(justAdded.product.name)}</p>
            <a className="button button-dark button-small" href="#cart">{t(shop.viewCart)}</a>
          </div>
        </div>
      )}
    </div>
  );
}
