/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { settings } from '../src/content.js';

const RESEND_URL = 'https://api.resend.com/emails/batch';

/**
 * Sends one or more emails through Resend, in one go. Throws when it fails.
 * RESEND_API_KEY is a secret: it is set in Cloudflare and never in this code.
 *
 * @param {{ to: string, replyTo: string, subject: string, text: string }[]} emails
 */
export async function sendEmails(emails, env) {
  if (!env.RESEND_API_KEY) throw new Error('RESEND_API_KEY is not set in Cloudflare');

  const response = await fetch(RESEND_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(
      emails.map(({ to, replyTo, subject, text }) => ({
        from: `${settings.brandName} <${settings.senderEmail}>`,
        to: [to],
        reply_to: replyTo,
        subject,
        text,
      }))
    ),
  });

  if (!response.ok) throw new Error(`Resend answered with status ${response.status}`);
}
