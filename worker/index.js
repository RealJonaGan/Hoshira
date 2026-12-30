/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { contactEmails, orderEmails, withdrawalEmails } from './emails.js';
import { FormError } from './fields.js';
import { sendEmails } from './resend.js';

/**
 * The small server behind the website. It runs on Cloudflare.
 * Cloudflare shows the website itself; only the forms arrive here.
 */
const forms = {
  '/api/contact': contactEmails,
  '/api/order': orderEmails,
  '/api/withdrawal': withdrawalEmails,
};

const MAX_BODY_LENGTH = 10_000;

const reply = (status, body) => Response.json(body, { status });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const makeEmails = Object.hasOwn(forms, url.pathname) ? forms[url.pathname] : null;

    if (!makeEmails) return new Response('Not found', { status: 404 });
    if (request.method !== 'POST') return reply(405, { ok: false });
    // Only accept forms that were sent from this website.
    if (request.headers.get('Origin') !== url.origin) return reply(403, { ok: false });

    // At most a few forms per minute for each visitor (see wrangler.jsonc).
    const visitor = request.headers.get('CF-Connecting-IP') ?? 'unknown';
    const { success } = await env.FORM_LIMIT.limit({ key: visitor });
    if (!success) return reply(429, { ok: false });

    try {
      // Refuse something huge before reading it.
      if (Number(request.headers.get('Content-Length')) > MAX_BODY_LENGTH) return reply(413, { ok: false });
      const body = await request.text();
      if (body.length > MAX_BODY_LENGTH) return reply(413, { ok: false });

      const data = JSON.parse(body);
      // Spam trap: only bots fill this in. Pretend it worked and send nothing.
      if (data?.botcheck) return reply(200, { ok: true });

      const { emails, result } = makeEmails(data);
      await sendEmails(emails, env);
      return reply(200, { ok: true, ...result });
    } catch (error) {
      if (error instanceof FormError || error instanceof SyntaxError) return reply(400, { ok: false });
      // Shows up in the Cloudflare logs. Never log what the customer wrote.
      console.error('Form could not be sent:', error.message);
      return reply(502, { ok: false });
    }
  },
};
