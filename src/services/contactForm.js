/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { settings } from '../content.js';

const WEB3FORMS_URL = 'https://api.web3forms.com/submit';

/**
 * Sends the contact form through Web3Forms, which emails it to the address
 * linked to settings.contactFormKey (info@hoshira.nl).
 *
 * @param {{ name: string, email: string, topic: string, message: string, botcheck?: string }} data
 * @returns {Promise<{ ok: boolean }>}
 */
export async function sendContactForm(data) {
  const response = await fetch(WEB3FORMS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: settings.contactFormKey,
      subject: `${settings.brandName} website: ${data.topic}`,
      from_name: `${settings.brandName} website`,
      name: data.name,
      email: data.email, // lets you press "Reply" in your mail
      topic: data.topic,
      message: data.message,
      botcheck: data.botcheck ?? '', // spam trap, filled only by bots
    }),
  });

  const result = await response.json().catch(() => ({}));
  return { ok: response.ok && result.success === true };
}
