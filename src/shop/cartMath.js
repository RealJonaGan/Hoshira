/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { delivery, discountCodes, products } from '../content.js';

/**
 * All the counting for the cart, without any screen code.
 * Amounts are whole cents, so adding them up never gives rounding errors.
 */

export const MAX_QUANTITY = 20;

export const toCents = (euros) => Math.round(euros * 100);

export const findProduct = (id) => products.find((product) => product.id === id);

/** Finds a discount code; capitals and spaces around it don't matter. */
export function findDiscount(code) {
  const wanted = (code ?? '').trim().toUpperCase();
  return discountCodes.find((discount) => discount.code.toUpperCase() === wanted) ?? null;
}

/**
 * Turns the saved quantities, for example { 'statue-2': 1 }, into cart lines.
 * Products that no longer exist in content.js are skipped.
 */
export function getLines(quantities) {
  return products
    .filter((product) => quantities[product.id] > 0)
    .map((product) => ({
      product,
      quantity: quantities[product.id],
      // null while the price is not filled in yet
      cents: product.price === null ? null : toCents(product.price) * quantities[product.id],
    }));
}

/** Adds everything up. "canOrder" is false while a price or the shipping cost is missing. */
export function getTotals(lines, discount) {
  const subtotal = lines.reduce((sum, line) => sum + (line.cents ?? 0), 0);
  const discountAmount = discount ? Math.round((subtotal * discount.percent) / 100) : 0;
  const shipping = delivery.shippingCost === null ? null : toCents(delivery.shippingCost);
  const pricesKnown = lines.every((line) => line.cents !== null);

  return {
    subtotal: pricesKnown ? subtotal : null,
    discountAmount: pricesKnown ? discountAmount : null,
    shipping,
    total: pricesKnown && shipping !== null ? subtotal - discountAmount + shipping : null,
    canOrder: lines.length > 0 && pricesKnown && shipping !== null,
  };
}

/** 4995 -> "€ 49,95" in Dutch, "€49.95" in English. */
export function formatCents(cents, language) {
  const locale = language === 'nl' ? 'nl-NL' : 'en-IE';
  return new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }).format(cents / 100);
}
