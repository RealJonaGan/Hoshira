/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { settings } from '../content.js';

/**
 * Sends the contact form so it arrives at settings.email.
 *
 * DRAFT: this only pretends to send. When the site goes live, connect a
 * form-to-email service here (for example Web3Forms or Formspree, or a small
 * PHP script on the hosting). Only this function needs to change.
 *
 * @param {{ name: string, email: string, topic: string, message: string }} data
 */
export async function sendContactForm(data) {
  console.info(`[draft] Would send to ${settings.email}:`, data);
  await new Promise((resolve) => setTimeout(resolve, 700));
  return { ok: true };
}
