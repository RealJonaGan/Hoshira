/* © 2026 Hoshira. All rights reserved. See LICENSE. */
/**
 * The most characters a visitor can type in each field, in all forms.
 * The form in the browser and the server (worker/) both use this list,
 * so change a limit only here.
 */
export const formLimits = {
  name: 50,
  email: 100,
  message: 1000, // contact form
  note: 500, // with an order
  order: 300, // "Which order?" in the withdrawal form
  code: 30, // discount code
};
