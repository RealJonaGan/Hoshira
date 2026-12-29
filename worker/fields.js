/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { languages } from '../src/content.js';

/** Thrown when a form is filled in wrong; the visitor gets the error message. */
export class FormError extends Error {}

/** Reads a text field. Throws when it is missing or longer than "max" characters. */
export function readText(data, field, max, { required = true } = {}) {
  const value = data?.[field] ?? '';
  if (typeof value !== 'string') throw new FormError(`${field} is not text`);
  const text = value.trim();
  if (required && !text) throw new FormError(`${field} is missing`);
  if (text.length > max) throw new FormError(`${field} is too long`);
  return text;
}

/** Reads a text field that must stay on one line, such as a name. */
export const readLine = (data, field, max) => readText(data, field, max).replace(/\s+/g, ' ');

export function readEmail(data) {
  const email = readText(data, 'email', 254);
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) throw new FormError('email is not valid');
  return email;
}

export function readLanguage(data) {
  const isKnown = languages.some((language) => language.code === data?.language);
  return isKnown ? data.language : languages[0].code;
}
