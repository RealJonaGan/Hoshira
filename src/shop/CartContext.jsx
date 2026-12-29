/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { delivery } from '../content.js';
import { findDeliveryOption, findDiscount, findProduct, getLines, getTotals, MAX_QUANTITY } from './cartMath.js';

/**
 * Remembers what is in the cart, also after closing the browser.
 *
 *   const { lines, totals, addProduct } = useCart();
 */

const STORAGE_KEY = 'hoshira-cart';
const EMPTY_CART = { quantities: {}, code: '', deliveryId: '' };

const limit = (quantity) => Math.min(Math.max(quantity, 1), MAX_QUANTITY);

function readSavedCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const quantities = {};
    for (const [id, quantity] of Object.entries(saved?.quantities ?? {})) {
      if (Number.isInteger(quantity) && quantity > 0) quantities[id] = limit(quantity);
    }
    return { quantities, code: String(saved?.code ?? ''), deliveryId: String(saved?.deliveryId ?? '') };
  } catch {
    return EMPTY_CART; // nothing saved, or storage not available
  }
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readSavedCart);
  // The product in the "added to your cart" message, or null.
  const [justAdded, setJustAdded] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // storage not available: the cart lasts for this visit only
    }
  }, [cart]);

  const value = useMemo(() => {
    const lines = getLines(cart.quantities);
    const discount = findDiscount(cart.code);
    // Nothing chosen yet, or the option was removed from content.js: use the first one.
    const deliveryOption = findDeliveryOption(cart.deliveryId) ?? delivery.options[0];

    return {
      lines,
      discount,
      deliveryOption,
      totals: getTotals(lines, discount, deliveryOption),
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      justAdded,
      hideAddedMessage: () => setJustAdded(null),

      addProduct(id, quantity = 1) {
        setCart((old) => ({
          ...old,
          quantities: { ...old.quantities, [id]: limit((old.quantities[id] ?? 0) + quantity) },
        }));
        // A new object each time, so adding the same product again restarts the message.
        setJustAdded({ product: findProduct(id) });
      },
      setQuantity(id, quantity) {
        setCart((old) => ({ ...old, quantities: { ...old.quantities, [id]: limit(quantity) } }));
      },
      removeProduct(id) {
        setCart((old) => {
          const { [id]: removed, ...quantities } = old.quantities;
          return { ...old, quantities };
        });
      },
      /** Returns false when the code does not exist. */
      applyCode(code) {
        const found = findDiscount(code);
        if (found) setCart((old) => ({ ...old, code: found.code }));
        return Boolean(found);
      },
      chooseDelivery: (id) => setCart((old) => ({ ...old, deliveryId: id })),
      removeCode: () => setCart((old) => ({ ...old, code: '' })),
      emptyCart: () => setCart(EMPTY_CART),
    };
  }, [cart, justAdded]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
