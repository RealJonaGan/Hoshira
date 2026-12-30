/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { contact, settings, withdrawal } from '../src/content.js';
import { findDeliveryOption, findDiscount, formatCents, getLines, getTotals, MAX_QUANTITY } from '../src/shop/cartMath.js';
import { breakLinks, FormError, readChoice, readEmail, readLanguage, readLine, readText } from './fields.js';

/**
 * Turns each form into the emails that must be sent.
 * Every function returns { emails, result }; "result" goes back to the website.
 * Emails to Hoshira are in Dutch, emails to a customer in the customer's language.
 */

/** An email to Hoshira. Pressing "Reply" answers the customer. */
const toHoshira = (customerEmail, subject, text) => ({
  to: settings.email,
  replyTo: customerEmail,
  subject: `${settings.brandName} website: ${subject}`,
  text,
});

export function contactEmails(data) {
  const name = readLine(data, 'name');
  const email = readEmail(data);
  const topic = readChoice(data, 'topic', contact.form.topics);
  const message = readText(data, 'message');

  return {
    emails: [toHoshira(email, topic, `Van: ${name} (${email})\nOnderwerp: ${topic}\n\n${message}`)],
  };
}

export function orderEmails(data) {
  const name = readLine(data, 'name');
  const email = readEmail(data);
  const note = readText(data, 'note', { required: false });
  const language = readLanguage(data);

  // Prices and discount come from content.js, never from the browser.
  const lines = getLines(readQuantities(data));
  const discount = findDiscount(readText(data, 'code', { required: false }));
  const deliveryOption = findDeliveryOption(readText(data, 'delivery', { max: 50 }));
  if (!deliveryOption) throw new FormError('this delivery option does not exist');

  const totals = getTotals(lines, discount, deliveryOption);
  if (!totals.canOrder) throw new FormError('this order is not possible');

  const euro = (cents) => formatCents(cents, 'nl');
  const text = [
    `Van: ${name} (${email})`,
    `Taal van de klant: ${language}`,
    '',
    ...lines.map((line) => `${line.quantity} x ${line.product.name.nl} (${line.product.id}): ${euro(line.cents)}`),
    '',
    `Subtotaal: ${euro(totals.subtotal)}`,
    ...(discount ? [`Korting ${discount.code} (${discount.percent}%): -${euro(totals.discountAmount)}`] : []),
    `${deliveryOption.name.nl}: ${euro(totals.shipping)}`,
    `Totaal: ${euro(totals.total)}`,
    '',
    `Opmerking: ${note || 'geen'}`,
  ].join('\n');

  return { emails: [toHoshira(email, 'Bestelaanvraag', text)] };
}

function readQuantities(data) {
  const quantities = data?.quantities;
  if (!quantities || typeof quantities !== 'object') throw new FormError('quantities are missing');
  for (const quantity of Object.values(quantities)) {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
      throw new FormError('a quantity is not valid');
    }
  }
  return quantities;
}

export function withdrawalEmails(data) {
  const language = readLanguage(data);
  const facts = {
    name: breakLinks(readLine(data, 'name')),
    email: readEmail(data),
    order: breakLinks(readText(data, 'order')),
    date: formatNow(language),
  };
  const statement = withdrawal.statement[language].replace(/\{(\w+)\}/g, (match, word) => facts[word] ?? match);

  return {
    emails: [
      // The law asks for this confirmation, with the date and time.
      { to: facts.email, replyTo: settings.email, subject: withdrawal.emailSubject[language], text: statement },
      toHoshira(facts.email, 'Herroeping', `De klant heeft deze bevestiging ook gekregen.\n\n${statement}`),
    ],
    result: { statement },
  };
}

/** The date and time in the Netherlands, for example "29 december 2026 om 20:15:00 CET". */
function formatNow(language) {
  return new Intl.DateTimeFormat(language === 'nl' ? 'nl-NL' : 'en-GB', {
    dateStyle: 'long',
    timeStyle: 'long',
    timeZone: 'Europe/Amsterdam',
  }).format(new Date());
}
