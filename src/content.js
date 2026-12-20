/* © 2026 Hoshira. All rights reserved. See LICENSE. */
/**
 * ============================================================================
 *  HOSHIRA – ALL WEBSITE CONTENT
 * ============================================================================
 *  This is the only file you need to edit to change texts, photos,
 *  the WhatsApp number or the email address. The rest of the code reads
 *  everything from here.
 *
 *  LANGUAGES
 *  Every text has its English and Dutch version right next to each other:
 *
 *      title: { en: 'The statues', nl: 'De beelden' },
 *
 *  So each text lives in exactly one place. Change the English and the Dutch
 *  there, and the language menu on the site switches between them.
 *  Things that are the same in every language (photos, phone number, email,
 *  sizes) are written once, without { en, nl }.
 *
 *  PHOTOS
 *  Put the image files in the folder  public/images/
 *  and write the file name here, for example  'images/statue-moon.jpg'.
 *  Leave a photo as null to show a soft placeholder instead.
 * ============================================================================
 */

// ---------------------------------------------------------------------------
// Contact settings (same in every language)
// ---------------------------------------------------------------------------
export const settings = {
  brandName: 'Hoshira',

  // International format, digits only: no +, no spaces, no leading 0.
  // Example for a Dutch mobile 06 12345678  ->  '31612345678'
  whatsappNumber: '31613434347', // TODO: real number

  // Shown on the site as the contact address.
  email: 'info@hoshira.nl',

  // Web3Forms access key for the contact form (from web3forms.com).
  // Messages go to the email address this key was created with.
  // This key is meant to be public, so it is fine in this file.
  contactFormKey: '0a84af02-ab88-44d7-9943-bbad2b4dcac3',
};

// Built from the number above, no need to change.
export const whatsappUrl = `https://wa.me/${settings.whatsappNumber}`;

// ---------------------------------------------------------------------------
// Languages in the menu (top right)
// ---------------------------------------------------------------------------
// flag can be: 'nl', 'us' or 'gb'. The first language is used when a
// visitor's browser language is neither of these.
export const languages = [
  { code: 'nl', label: 'Nederlands', flag: 'nl' },
  { code: 'en', label: 'English', flag: 'us' },
];

// ---------------------------------------------------------------------------
// Small texts used in several places
// ---------------------------------------------------------------------------
export const common = {
  languageMenu: { en: 'Choose language', nl: 'Kies taal' },
  home: { en: 'home', nl: 'home' },
  mainMenu: { en: 'Main menu', nl: 'Hoofdmenu' },
  whatsappButton: { en: 'Chat with Hoshira on WhatsApp', nl: 'Chat met Hoshira via WhatsApp' },
};

// ---------------------------------------------------------------------------
// Menu
// ---------------------------------------------------------------------------
export const navigation = [
  { label: { en: 'Statues', nl: 'Beelden' }, href: '#statues' },
  { label: { en: 'Coming later', nl: 'Binnenkort' }, href: '#later' },
  { label: { en: 'About', nl: 'Over mij' }, href: '#about' },
  { label: { en: 'Contact', nl: 'Contact' }, href: '#contact' },
];

// ---------------------------------------------------------------------------
// Home page – top part (with the 3D statue)
// ---------------------------------------------------------------------------
export const hero = {
  smallTitle: { en: '3D statues, made in small numbers', nl: '3D-beelden, in kleine aantallen gemaakt' },
  titleLine1: { en: 'Small statues,', nl: 'Kleine beelden,' },
  titleLine2: { en: 'made slowly.', nl: 'met rust gemaakt.' },
  text: {
    en: 'Hoshira designs and prints statues in quiet, natural tones. Each one is shaped layer by layer and finished with care, to stand on a shelf for a long time.',
    nl: 'Hoshira ontwerpt en print beelden in rustige, natuurlijke tinten. Elk beeld wordt laag voor laag opgebouwd en met zorg afgewerkt, om lang op een plank te blijven staan.',
  },
  mainButton: { en: 'Ask about a statue', nl: 'Vraag naar een beeld' },
  whatsappButton: { en: 'Message on WhatsApp', nl: 'Stuur een WhatsApp' },
  hint: { en: 'Drag the statue to turn it', nl: 'Sleep het beeld om het te draaien' },
};

// ---------------------------------------------------------------------------
// Home page – the statues
// ---------------------------------------------------------------------------
export const statues = {
  title: { en: 'The statues', nl: 'De beelden' },
  intro: {
    en: 'A few pieces to start with. Want one, or something close to it? Send a message and we’ll talk it through.',
    nl: 'Een paar stukken om mee te beginnen. Wil je er een, of iets wat erop lijkt? Stuur een bericht, dan bespreken we het samen.',
  },
  photoPlaceholder: { en: 'Photo coming soon', nl: 'Foto volgt binnenkort' },

  // Add, remove or reorder statues here.
  items: [
    { name: { en: 'Realistic portrait sculpture', nl: 'Realistisch portrait sculptuur' }, size: '17 cm', photo: 'images/hoshira-smiling-stone-bust.jpg' }, // e.g. photo: 'images/statue-1.jpg'
    { name: { en: 'Statue name', nl: 'Naam van het beeld' }, size: '00 cm', photo: null },
    { name: { en: 'Statue name', nl: 'Naam van het beeld' }, size: '00 cm', photo: null },
  ],
};

// ---------------------------------------------------------------------------
// Home page – coming later
// ---------------------------------------------------------------------------
export const comingLater = {
  smallTitle: { en: 'Coming later', nl: 'Binnenkort' },
  title: {
    en: 'A box for every statue, and a few other things.',
    nl: 'Een doos voor elk beeld, en nog een paar andere dingen.',
  },
  items: [
    {
      title: { en: 'Boxes to pack them', nl: 'Dozen om ze in te verpakken' },
      text: {
        en: 'Sturdy, simple boxes made to fit each statue, for keeping or giving.',
        nl: 'Stevige, eenvoudige dozen op maat van elk beeld, om te bewaren of cadeau te geven.',
      },
    },
    {
      title: { en: 'Other small objects', nl: 'Andere kleine objecten' },
      text: {
        en: 'New products will be added here over time. The shop opens later.',
        nl: 'Hier komen in de loop van de tijd nieuwe producten bij. De webshop opent later.',
      },
    },
  ],
};

// ---------------------------------------------------------------------------
// Home page – about the designer
// ---------------------------------------------------------------------------
export const about = {
  smallTitle: { en: 'The designer', nl: 'De ontwerper' },
  title: { en: 'Hi, I’m Setareh.', nl: 'Hoi, ik ben Setareh.' },
  text: {
    en: 'I’m the designer behind Hoshira. I shape every statue myself, from the first sketch to the finished model, and keep adjusting it until the proportions feel right. Hoshira is where I make the kind of objects I’d want on my own shelf: simple figures, made with patience.',
    nl: 'Ik ben de ontwerper achter Hoshira. Ik vorm elk beeld zelf, van de eerste schets tot het afgewerkte model, en blijf schaven tot de verhoudingen goed voelen. Bij Hoshira maak ik de objecten die ik zelf op mijn plank zou willen: eenvoudige figuren, met geduld gemaakt.',
  },
  photo: 'images/Setareh_portrait.jpg', // e.g. 'images/setareh.jpg'  (file names: lowercase, no spaces, use - instead)
  photoAlt: { en: 'Portrait of Setareh', nl: 'Portret van Setareh' },
  photoPlaceholder: { en: 'Portrait', nl: 'Portret' },
};

// ---------------------------------------------------------------------------
// Home page – how a statue is made
// ---------------------------------------------------------------------------
export const process = {
  title: { en: 'How a statue is made', nl: 'Zo ontstaat een beeld' },
  steps: [
    {
      mark: 'i.',
      title: { en: 'Shaped on screen', nl: 'Vormgegeven op het scherm' },
      text: {
        en: 'Each figure starts as a 3D model, adjusted until it feels right.',
        nl: 'Elk figuur begint als 3D-model en wordt bijgeschaafd tot het goed voelt.',
      },
    },
    {
      mark: 'ii.',
      title: { en: 'Printed in layers', nl: 'Laag voor laag geprint' },
      text: {
        en: 'Built up slowly, one thin layer at a time.',
        nl: 'Langzaam opgebouwd, één dunne laag tegelijk.',
      },
    },
    {
      mark: 'iii.',
      title: { en: 'Finished by hand', nl: 'Met de hand afgewerkt' },
      text: {
        en: 'Cleaned, checked and packed before it leaves.',
        nl: 'Schoongemaakt, gecontroleerd en ingepakt voordat het vertrekt.',
      },
    },
  ],
};

// ---------------------------------------------------------------------------
// Contact page
// ---------------------------------------------------------------------------
export const contact = {
  title: { en: 'Say hello.', nl: 'Zeg hallo.' },
  text: {
    en: 'A question about a statue, a custom idea, or just curious about the boxes that are coming? Write a few lines and you’ll get a reply by email.',
    nl: 'Een vraag over een beeld, een eigen idee, of benieuwd naar de dozen die eraan komen? Schrijf een paar regels en je krijgt antwoord per e-mail.',
  },
  emailLabel: { en: 'Email', nl: 'E-mail' },
  whatsappLabel: { en: 'Faster', nl: 'Sneller' },
  whatsappLink: { en: 'Chat on WhatsApp', nl: 'Chat via WhatsApp' },

  form: {
    name: { en: 'Your name', nl: 'Je naam' },
    email: { en: 'Email address', nl: 'E-mailadres' },
    topic: { en: 'What is it about?', nl: 'Waar gaat het over?' },
    topics: [
      { en: 'A statue', nl: 'Een beeld' },
      { en: 'A custom request', nl: 'Een speciaal verzoek' },
      { en: 'Boxes and packaging', nl: 'Dozen en verpakking' },
      { en: 'Something else', nl: 'Iets anders' },
    ],
    message: { en: 'Message', nl: 'Bericht' },
    sendButton: { en: 'Send message', nl: 'Verstuur bericht' },
    sendingButton: { en: 'Sending…', nl: 'Bezig met versturen…' },
    note: { en: 'Sent to', nl: 'Wordt verstuurd naar' }, // followed by the email address
  },

  thanksTitle: { en: 'Thank you.', nl: 'Dank je wel.' },
  thanksText: {
    en: 'Your message is on its way. You’ll hear back soon.',
    nl: 'Je bericht is onderweg. Je hoort snel van me.',
  },
  thanksButton: { en: 'Write another', nl: 'Nog een bericht schrijven' },
  errorText: {
    en: 'Something went wrong. Please try again, or send an email to',
    nl: 'Er ging iets mis. Probeer het opnieuw, of stuur een e-mail naar',
  },
};

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------
export const footer = {
  // Shown at the bottom of every page as:  © <current year> Hoshira. All rights reserved.
  // The year updates automatically; the name comes from settings.brandName.
  copyright: { en: 'All rights reserved.', nl: 'Alle rechten voorbehouden.' },
  contactFormLink: { en: 'Contact form', nl: 'Contactformulier' },
  whatsappLink: { en: 'WhatsApp', nl: 'WhatsApp' },
};
