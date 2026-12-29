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

/** Finds a delivery option by its id, or undefined. */
export const findDeliveryOption = (id) => delivery.options.find((option) => option.id === id);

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

/** True when the products, after the discount, cost enough for free delivery. */
export const hasFreeDelivery = (productCents) =>
  delivery.freeFrom !== null && productCents >= toCents(delivery.freeFrom);

/** Adds everything up. "canOrder" is false while a price or the delivery cost is missing. */
export function getTotals(lines, discount, deliveryOption) {
  const subtotal = lines.reduce((sum, line) => sum + (line.cents ?? 0), 0);
  const discountAmount = discount ? Math.round((subtotal * discount.percent) / 100) : 0;
  const productTotal = subtotal - discountAmount;
  const pricesKnown = lines.every((line) => line.cents !== null);
  const isFree = pricesKnown && hasFreeDelivery(productTotal);
  // An option without a cost is not ready to use yet, also when delivery is free.
  const cost = deliveryOption?.cost ?? null;
  const shipping = cost === null ? null : isFree ? 0 : toCents(cost);

  // How much more the customer must buy for free delivery; null when that doesn't apply.
  const missingForFree =
    pricesKnown && delivery.freeFrom !== null ? Math.max(toCents(delivery.freeFrom) - productTotal, 0) : null;

  return {
    subtotal: pricesKnown ? subtotal : null,
    discountAmount: pricesKnown ? discountAmount : null,
    shipping,
    isFree,
    missingForFree,
    total: pricesKnown && shipping !== null ? productTotal + shipping : null,
    canOrder: lines.length > 0 && pricesKnown && shipping !== null,
  };
}

/** 4995 -> "€ 49,95" in Dutch, "€49.95" in English. */
export function formatCents(cents, language) {
  const locale = language === 'nl' ? 'nl-NL' : 'en-IE';
  return new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }).format(cents / 100);
}
