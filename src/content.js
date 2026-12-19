/* © 2026 Hoshira. All rights reserved. See LICENSE. */
/**
 * ============================================================================
 *  HOSHIRA – ALL WEBSITE CONTENT
 * ============================================================================
 *  This is the only file you need to edit to change texts, photos,
 *  the WhatsApp number or the email address. The rest of the code reads
 *  everything from here.
 *
 *  Photos: put the image files in the folder  public/images/
 *  and write the file name here, for example  'images/statue-moon.jpg'.
 *  Leave a photo as null to show a soft placeholder instead.
 * ============================================================================
 */

// ---------------------------------------------------------------------------
// Contact settings
// ---------------------------------------------------------------------------
export const settings = {
  brandName: 'Hoshira',

  // International format, digits only: no +, no spaces, no leading 0.
  // Example for a Dutch mobile 06 12345678  ->  '31612345678'
  whatsappNumber: '31600000000', // TODO: real number

  // Contact form messages are delivered here.
  email: 'info@hoshira.nl',
};

// Built from the number above, no need to change.
export const whatsappUrl = `https://wa.me/${settings.whatsappNumber}`;

// ---------------------------------------------------------------------------
// Menu
// ---------------------------------------------------------------------------
export const navigation = [
  { label: 'Statues', href: '#statues' },
  { label: 'Coming later', href: '#later' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

// ---------------------------------------------------------------------------
// Home page – top part (with the 3D statue)
// ---------------------------------------------------------------------------
export const hero = {
  smallTitle: '3D statues, made in small numbers',
  titleLine1: 'Small statues,',
  titleLine2: 'made slowly.',
  text:
    'Hoshira designs and prints statues in quiet, natural tones. Each one is shaped layer by ' +
    'layer and finished with care, to stand on a shelf for a long time.',
  mainButton: 'Ask about a statue',
  whatsappButton: 'Message on WhatsApp',
  hint: 'Drag the statue to turn it',
};

// ---------------------------------------------------------------------------
// Home page – the statues
// ---------------------------------------------------------------------------
export const statues = {
  title: 'The statues',
  intro:
    'A few pieces to start with. Want one, or something close to it? ' +
    'Send a message and we’ll talk it through.',
  photoPlaceholder: 'Photo coming soon',

  // Add, remove or reorder statues here.
  items: [
    { name: 'Statue name', size: '00 cm', photo: null }, // e.g. photo: 'images/statue-1.jpg'
    { name: 'Statue name', size: '00 cm', photo: null },
    { name: 'Statue name', size: '00 cm', photo: null },
  ],
};

// ---------------------------------------------------------------------------
// Home page – coming later
// ---------------------------------------------------------------------------
export const comingLater = {
  smallTitle: 'Coming later',
  title: 'A box for every statue, and a few other things.',
  items: [
    { title: 'Boxes to pack them', text: 'Sturdy, simple boxes made to fit each statue, for keeping or giving.' },
    { title: 'Other small objects', text: 'New products will be added here over time. The shop opens later.' },
  ],
};

// ---------------------------------------------------------------------------
// Home page – about the designer
// ---------------------------------------------------------------------------
export const about = {
  smallTitle: 'The designer',
  title: 'Hi, I’m Setareh.',
  text:
    'I’m the designer behind Hoshira. I shape every statue myself, from the first sketch to the ' +
    'finished model, and keep adjusting it until the proportions feel right. Hoshira is where I ' +
    'make the kind of objects I’d want on my own shelf: simple figures, made with patience.',
  photo: null, // e.g. 'images/setareh.jpg'
  photoAlt: 'Portrait of Setareh',
  photoPlaceholder: 'Portrait',
};

// ---------------------------------------------------------------------------
// Home page – how a statue is made
// ---------------------------------------------------------------------------
export const process = {
  title: 'How a statue is made',
  steps: [
    { mark: 'i.', title: 'Shaped on screen', text: 'Each figure starts as a 3D model, adjusted until it feels right.' },
    { mark: 'ii.', title: 'Printed in layers', text: 'Built up slowly, one thin layer at a time.' },
    { mark: 'iii.', title: 'Finished by hand', text: 'Cleaned, checked and packed before it leaves.' },
  ],
};

// ---------------------------------------------------------------------------
// Contact page
// ---------------------------------------------------------------------------
export const contact = {
  title: 'Say hello.',
  text:
    'A question about a statue, a custom idea, or just curious about the boxes that are coming? ' +
    'Write a few lines and you’ll get a reply by email.',
  emailLabel: 'Email',
  whatsappLabel: 'Faster',
  whatsappLink: 'Chat on WhatsApp',

  form: {
    name: 'Your name',
    email: 'Email address',
    topic: 'What is it about?',
    topics: ['A statue', 'A custom request', 'Boxes and packaging', 'Something else'],
    message: 'Message',
    sendButton: 'Send message',
    sendingButton: 'Sending…',
    note: 'Sent to', // followed by the email address
  },

  thanksTitle: 'Thank you.',
  thanksText: 'Your message is on its way. You’ll hear back soon.',
  thanksButton: 'Write another',
  errorText: 'Something went wrong. Please try again, or send an email to',
};

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------
export const footer = {
  contactFormLink: 'Contact form',
  whatsappLink: 'WhatsApp',
};
