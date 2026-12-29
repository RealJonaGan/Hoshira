/* © 2026 Hoshira. All rights reserved. See LICENSE. */
/**
 * Sends a form to our own small server (see the worker/ folder),
 * which checks it and sends the emails.
 *
 * @param {string} form "contact", "order" or "withdrawal"
 * @param {object} data what the visitor filled in
 * @returns {Promise<object>} { ok: true, ... } or { ok: false }
 */
export async function postForm(form, data) {
  const response = await fetch(`/api/${form}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await response.json().catch(() => ({}));
  return { ...result, ok: response.ok && result.ok === true };
}
