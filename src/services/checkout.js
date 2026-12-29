/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { postForm } from './api.js';

/**
 * The last step of the cart: an order request by email, without payment.
 * Only the products, the code and the delivery option are sent. The server (worker/) looks up the
 * prices and the discount itself, because a visitor can change anything in the
 * browser. Online payment can be added there later.
 *
 * @param {{ customer: object, lines: object[], discount: object | null, deliveryOption: object, language: string }} order
 * @returns {Promise<{ ok: boolean }>}
 */
export function sendOrder({ customer, lines, discount, deliveryOption, language }) {
  return postForm('order', {
    ...customer,
    quantities: Object.fromEntries(lines.map((line) => [line.product.id, line.quantity])),
    code: discount?.code ?? '',
    delivery: deliveryOption.id,
    language,
  });
}
