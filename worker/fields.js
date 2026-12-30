/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { languages } from '../src/content.js';
import { formLimits } from '../src/formLimits.js';

/**
 * Checks everything a form sends. A visitor can get around the limits in the
 * browser, so the server never trusts what comes in.
 */

/** Thrown when a form is filled in wrong; nothing is sent. */
export class FormError extends Error {}

// Invisible characters that can hide or turn around text in an email.
const HIDDEN_CHARACTERS = /[\u0000-\u0009\u000B-\u001F\u007F-\u009F\u200B\u200E\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g;

// The same rule browsers use for an email address, plus a dot after the @.
const EMAIL = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i;

/** Reads a text field. Throws when it is missing or longer than its limit. */
export function readText(data, field, { required = true, max = formLimits[field] } = {}) {
  const value = data?.[field] ?? '';
  if (typeof value !== 'string') throw new FormError(`${field} is not text`);
  const text = value.replace(/\r\n?/g, '\n').replace(/\t/g, ' ').replace(HIDDEN_CHARACTERS, '').trim();
  if (required && !text) throw new FormError(`${field} is missing`);
  if (text.length > max) throw new FormError(`${field} is too long`);
  return text;
}

/** Reads a text field that must stay on one line, such as a name. */
export const readLine = (data, field) => readText(data, field).replace(/\s+/g, ' ');

export function readEmail(data) {
  const email = readText(data, 'email');
  if (!EMAIL.test(email)) throw new FormError('email is not valid');
  return email;
}

/** Reads a choice from a list of { en, nl } texts and gives back the Dutch one. */
export function readChoice(data, field, choices) {
  const choice = choices.find((texts) => Object.values(texts).includes(data?.[field]));
  if (!choice) throw new FormError(`${field} is not in the list`);
  return choice.nl;
}

export function readLanguage(data) {
  const isKnown = languages.some((language) => language.code === data?.language);
  return isKnown ? data.language : languages[0].code;
}

/**
 * Breaks web addresses, so that they can't be clicked: "evil.com" -> "evil. com".
 * For emails to an address that a visitor typed: nobody can use our emails to
 * send someone else a link.
 */
export const breakLinks = (text) => text.replace(/:\/\//g, ' ').replace(/([.。．｡])(?=\p{L})/gu, '$1 ');
