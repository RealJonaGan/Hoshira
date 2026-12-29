/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { postForm } from './api.js';

/**
 * Sends the contact form.
 *
 * @param {{ name: string, email: string, topic: string, message: string, botcheck?: string }} data
 * @returns {Promise<{ ok: boolean }>}
 */
export function sendContactForm(data) {
  return postForm('contact', data);
}
