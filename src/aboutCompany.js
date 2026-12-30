/* © 2026 Hoshira. All rights reserved. See LICENSE. */
/**
 * ============================================================================
 *  HOSHIRA – COMPANY DETAILS
 * ============================================================================
 *  The only place for the company details. The company page (linked in the
 *  footer), the returns page, the withdrawal page and the privacy page all read
 *  them from here.
 *
 *  Replace  null  by the real detail, between quotes. Until then the site shows
 *  a marked  [fill in: ...]  text. The email address and WhatsApp number are in
 *  content.js, under "settings".
 * ============================================================================
 */

export const company = {
  legalName: 'Hoshira', // e.g. 'Hoshira B.V.'
  address: null, // e.g. 'Street 1, 1234 AB City'. Returned statues are sent here.
  kvkNumber: '42264328', // Chamber of Commerce number, e.g. '12345678'
  vatNumber: null, // e.g. 'NL123456789B01'
};

// ---------------------------------------------------------------------------
// Texts on the company page
// ---------------------------------------------------------------------------
export const companyPage = {
  title: { en: 'Company details', nl: 'Bedrijfsgegevens' }, // also the link in the footer
  labels: {
    legalName: { en: 'Company name', nl: 'Bedrijfsnaam' },
    address: { en: 'Address', nl: 'Adres' },
    kvkNumber: { en: 'KvK number', nl: 'KvK-nummer' },
    vatNumber: { en: 'VAT number', nl: 'Btw-id' },
    phone: { en: 'Phone', nl: 'Telefoon' },
    email: { en: 'Email', nl: 'E-mail' },
  },
};
