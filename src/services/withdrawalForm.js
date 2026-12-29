/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { postForm } from './api.js';

/**
 * Sends a withdrawal ("herroeping"). The server emails the confirmation to the
 * customer and to Hoshira, and gives the same text back to show on the page.
 *
 * @param {{ name: string, email: string, order: string, botcheck?: string }} data
 * @param {string} language
 * @returns {Promise<{ ok: boolean, statement?: string }>}
 */
export function sendWithdrawal(data, language) {
  return postForm('withdrawal', { ...data, language });
}
