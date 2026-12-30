/* © 2026 Hoshira. All rights reserved. See LICENSE. */
/**
 * ============================================================================
 *  HOSHIRA – ALL WEBSITE CONTENT
 * ============================================================================
 *  This is the file to edit to change texts, photos, the WhatsApp number
 *  or the email address. Company details are in aboutCompany.js. The rest of the code reads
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
 *
 *  STILL TO FILL IN
 *  Search for  null  in this file. Prices, delivery times and other facts that
 *  are still null show up on the site as a marked  [fill in: ...]  text.
 *  Customers can only send an order once the prices and the cost of the chosen delivery option are set.
 * ============================================================================
 */

// ---------------------------------------------------------------------------
// Contact settings (same in every language)
// ---------------------------------------------------------------------------
export const settings = {
  brandName: 'Hoshira',

  // Your phone number: for WhatsApp, and shown on the company page.
  // International format, digits only: no +, no spaces, no leading 0.
  // Example for a Dutch mobile 06 12345678  ->  '31612345678'
  whatsappNumber: '31617778884',

  // Shown on the site as the contact address.
  email: 'info@hoshira.nl',

  // The website sends its emails from this address. It does not need a mailbox:
  // replies go to the address above, or to the customer.
  senderEmail: 'website@hoshira.nl',
};

// Built from the number above, no need to change.
export const whatsappUrl = `https://wa.me/${settings.whatsappNumber}`;
export const phoneUrl = `tel:+${settings.whatsappNumber}`;
// '31612345678' -> '+31 6 12345678'
export const phoneText = `+${settings.whatsappNumber.replace(/^316/, '31 6 ')}`;

// ---------------------------------------------------------------------------
// Privacy facts (used on the privacy page)
// ---------------------------------------------------------------------------
export const privacyFacts = {
  // How long you keep messages from the contact form in your mailbox. Your choice.
  messageRetention: null, // e.g. { en: '1 year', nl: '1 jaar' }
};

// ---------------------------------------------------------------------------
// Products: used by the home page, the shop and the cart
// ---------------------------------------------------------------------------
// Add, remove or reorder products here.
//   id     a short unique name for the web address, never shown as text.
//          Use lowercase letters, numbers and - only.
//   price  in euros, with a point: 49.95
export const products = [
  {
    id: 'portrait-sculpture',
    name: { en: 'Realistic portrait sculpture', nl: 'Realistisch portrait sculptuur' },
    size: '17 cm',
    photo: 'images/hoshira-smiling-stone-bust.jpg',
    price: 90.00,
    material: 'PLA met steen structuur', // e.g. { en: 'Stone-look PLA', nl: 'PLA met steenlook' }
    description: null, // e.g. { en: 'A few lines...', nl: 'Een paar regels...' }
  },
  {
    id: 'statue-2',
    name: { en: 'Stone structure statue on pedestal with text', nl: 'Stenen structuur beeldje op voetstuk met tekst' },
    size: '20 cm',
    photo: 'images/Johas_patricia_daisy.JPG',
    price: 130.00,
    material: 'PLA met steen en brons structuur',
    description: null,
  },
  // turned of the third item
  //{
  //  id: 'statue-3',
  //  name: { en: 'Statue name', nl: 'Naam van het beeld' },
  //  size: '00 cm',
  //  photo: null,
  //  price: null,
  //  material: null,
  //  description: null,
  //},
];

// ---------------------------------------------------------------------------
// Delivery and discount codes
// ---------------------------------------------------------------------------
export const delivery = {
  area: { en: 'the Netherlands and Belgium', nl: 'Nederland en België' },

  // Every delivery option is free when the products cost this much or more,
  // after the discount. In euros. Use null for no free delivery.
  freeFrom: 50,

  // The drop-down menu in the cart. Add, remove or reorder options here.
  // The first one is chosen when a customer opens the cart.
  //   id    a short unique name, never shown. Lowercase letters, numbers and - only.
  //   cost  in euros per order, with a point: 4.95. Use 0 for free.
  //   time  e.g. { en: '5 to 8 working days', nl: '5 tot 8 werkdagen' }
  options: [
    {
      id: 'netherlands',
      name: { en: 'Delivery in the Netherlands', nl: 'Bezorging in Nederland' },
      cost: 4.95,
      time: { en: '3 to 5 working days', nl: '3 tot 5 werkdagen' },
    },
    {
      id: 'belgium',
      name: { en: 'Delivery in Belgium', nl: 'Bezorging in België' },
      cost: 4.95,
      time: { en: '3 to 5 working days', nl: '3 tot 5 werkdagen' },
    },
  ],
};

// The discount is taken off the products, not off the shipping cost.
// These codes are part of the public website, so a curious visitor can find
// them. Do not use this list for secret codes.
export const discountCodes = [
  { code: 'Welkom20', percent: 20 }, // TODO: replace with a real code, or remove this line
];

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
  fillIn: { en: 'fill in', nl: 'nog invullen' }, // marks facts that are still null
  // Messages in all forms. The limits are in formLimits.js.
  fieldMissing: { en: 'Please fill this in.', nl: 'Vul dit in.' },
  emailInvalid: { en: 'Enter a full email address, like name@example.com.', nl: 'Vul een volledig e-mailadres in, zoals naam@voorbeeld.nl.' },
  fieldFull: { en: 'maximum reached', nl: 'maximum bereikt' },
  whatsappButton: { en: 'Chat with Hoshira on WhatsApp', nl: 'Chat met Hoshira via WhatsApp' },
};

// ---------------------------------------------------------------------------
// Menu
// ---------------------------------------------------------------------------
export const navigation = [
  { label: { en: 'Shop', nl: 'Winkel' }, href: '#shop' },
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
  // The statues themselves are in the  products  list near the top of this file.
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
        en: 'New products will be added to the shop over time.',
        nl: 'In de winkel komen in de loop van de tijd nieuwe producten bij.',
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
      { en: 'An order or a return', nl: 'Een bestelling of retour' },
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
// Shop page and product pages
// ---------------------------------------------------------------------------
export const shop = {
  title: { en: 'Shop', nl: 'Winkel' },
  size: { en: 'Size', nl: 'Formaat' },
  price: { en: 'price', nl: 'prijs' },
  material: { en: 'Material', nl: 'Materiaal' },
  description: { en: 'description', nl: 'beschrijving' },
  delivery: { en: 'Delivery', nl: 'Bezorging' },
  quantity: { en: 'Quantity', nl: 'Aantal' },
  less: { en: 'One less', nl: 'Eén minder' },
  more: { en: 'One more', nl: 'Eén meer' },
  addButton: { en: 'Add to cart', nl: 'In winkelwagen' },
  addedMessage: { en: 'Added to your cart', nl: 'Toegevoegd aan je winkelwagen' },
  viewCart: { en: 'View cart', nl: 'Bekijk winkelwagen' },
  questionLink: { en: 'Ask about this statue on WhatsApp', nl: 'Vraag naar dit beeld via WhatsApp' },
};

// ---------------------------------------------------------------------------
// Shopping cart
// ---------------------------------------------------------------------------
export const cart = {
  title: { en: 'Your cart', nl: 'Je winkelwagen' },
  emptyTitle: { en: 'Your cart is empty.', nl: 'Je winkelwagen is leeg.' },
  emptyText: {
    en: 'Have a look at the statues, there may be one that fits your shelf.',
    nl: 'Bekijk de beelden, misschien past er een op jouw plank.',
  },
  emptyButton: { en: 'See the statues', nl: 'Bekijk de beelden' },
  remove: { en: 'Remove', nl: 'Verwijder' },
  keepLooking: { en: 'Keep looking around', nl: 'Verder kijken' },

  summaryTitle: { en: 'Summary', nl: 'Overzicht' },
  subtotal: { en: 'Products', nl: 'Producten' },
  discount: { en: 'Discount', nl: 'Korting' },
  shipping: { en: 'Delivery', nl: 'Bezorging' },
  freeShipping: { en: 'free', nl: 'gratis' },
  freeFrom: { en: 'Free delivery from {freeFrom}.', nl: 'Gratis bezorging vanaf {freeFrom}.' },
  freeMissing: {
    en: 'Add {missing} more for free delivery.',
    nl: 'Nog {missing} en je bezorging is gratis.',
  },
  freeReached: { en: 'Your delivery is free.', nl: 'Je bezorging is gratis.' },
  total: { en: 'Total', nl: 'Totaal' },
  vatNote: { en: 'Including VAT', nl: 'Inclusief btw' }, // TODO: check that your prices include VAT

  deliveryLabel: { en: 'How would you like to receive it?', nl: 'Hoe wil je het ontvangen?' },
  codeLabel: { en: 'Discount code', nl: 'Kortingscode' },
  codeButton: { en: 'Apply', nl: 'Toepassen' },
  codeError: {
    en: 'This code doesn’t work. Check the spelling.',
    nl: 'Deze code werkt niet. Controleer de spelling.',
  },

  // The last step: customers send an order request, they do not pay online yet.
  order: {
    name: { en: 'Your name', nl: 'Je naam' },
    email: { en: 'Email address', nl: 'E-mailadres' },
    note: { en: 'Note (optional)', nl: 'Opmerking (niet verplicht)' },
    button: { en: 'Send order request', nl: 'Verstuur bestelaanvraag' },
    sendingButton: { en: 'Sending…', nl: 'Bezig met versturen…' },
    explanation: {
      en: 'You don’t pay yet. You’ll get an email to confirm the order and arrange payment. Read about {returns} and the {privacy} first.',
      nl: 'Je betaalt nog niet. Je krijgt een e-mail om de bestelling te bevestigen en de betaling te regelen. Lees eerst {returns} en de {privacy}.',
    },
    notOpen: {
      en: 'Ordering isn’t open yet. Interested in a statue? Use the {contact}.',
      nl: 'Bestellen kan nog niet. Interesse in een beeld? Gebruik het {contact}.',
    },
    errorText: {
      en: 'Something went wrong. Please try again, or send an email to {email}.',
      nl: 'Er ging iets mis. Probeer het opnieuw, of stuur een e-mail naar {email}.',
    },
    thanksTitle: { en: 'Thank you.', nl: 'Dank je wel.' },
    thanksText: {
      en: 'Your order request is on its way. You’ll get an email to confirm it.',
      nl: 'Je bestelaanvraag is onderweg. Je krijgt een e-mail om hem te bevestigen.',
    },
    thanksButton: { en: 'Back to the shop', nl: 'Terug naar de winkel' },
  },
};

// ---------------------------------------------------------------------------
// Delivery and returns page
// ---------------------------------------------------------------------------
// Words between { } are filled in automatically, so a fact lives in one place:
//   {deliveryArea} {freeFrom}                     from  delivery  above
//   {companyName} {companyAddress}                from  aboutCompany.js
//   {messageRetention}                            from  privacyFacts  above
//   {email} {contact} {returns} {privacy} {withdraw} {consuwijzer}
//   {privacyAuthority}                            become links
// Start a line with "- " to make it a bullet point.
// showDeliveryOptions: true  adds the list of delivery options under the text.
export const returns = {
  title: { en: 'Delivery and returns', nl: 'Levering en retour' },
  updated: { en: 'Updated on 29 December 2026.', nl: 'Bijgewerkt op 29 december 2026.' },
  sections: [
    {
      title: { en: 'Delivery', nl: 'Levering' },
      text: {
        en: `We deliver in {deliveryArea}. We always deliver within 30 days, unless we agree on something else together. You choose one of these options in your cart, with the cost per order and the delivery time:`,
        nl: `We leveren in {deliveryArea}. We leveren in elk geval binnen 30 dagen, tenzij we samen iets anders afspreken. In je winkelwagen kies je een van deze opties, met de kosten per bestelling en de levertijd:`,
      },
      showDeliveryOptions: true,
    },
    {
      title: { en: '14 days to change your mind', nl: '14 dagen bedenktijd' },
      text: {
        en: `You can cancel your purchase up to 14 days after you receive it. You don’t have to give a reason. The easiest way: {withdraw}. You can also send a clear message to {email}.`,
        nl: `Je mag je aankoop tot 14 dagen na ontvangst herroepen. Je hoeft geen reden te geven. Het makkelijkst: {withdraw}. Je kunt ook een duidelijk bericht sturen naar {email}.`,
      },
    },
    {
      title: { en: 'Exception: made especially for you', nl: 'Uitzondering: speciaal voor jou gemaakt' },
      text: {
        en: `Statues we make to your wishes, such as a portrait from your own photos or your own design, can’t be cancelled this way (article 6:230p of the Dutch Civil Code). Choosing one of our standard options doesn’t count as custom: you then simply keep the 14 days.`,
        nl: `Beelden die we volgens jouw wensen maken, zoals een portret van je eigen foto’s of een eigen ontwerp, kun je niet herroepen (artikel 6:230p BW). Kiezen uit onze standaardopties valt hier niet onder: dan houd je gewoon 14 dagen bedenktijd.`,
      },
    },
    {
      title: { en: 'Sending it back', nl: 'Terugsturen' },
      text: {
        en: `- Send the product back within 14 days after you cancel.
- Address: {companyName}, {companyAddress}.
- You pay the cost of sending it back.
- You may look at the product and try it as you would in a shop. If further use has made it worth less, we may deduct that.`,
        nl: `- Stuur het product binnen 14 dagen na je herroeping terug.
- Adres: {companyName}, {companyAddress}.
- De kosten van het terugsturen betaal je zelf.
- Je mag het product bekijken en proberen zoals in een winkel. Is het door verder gebruik minder waard geworden, dan mogen we dat verrekenen.`,
      },
    },
    {
      title: { en: 'Your money back', nl: 'Je geld terug' },
      text: {
        en: `We refund the purchase price and the standard shipping cost within 14 days after you cancel. If you return part of the order, we refund the amount for that part. We may wait until we have the product back, or until you show that you’ve sent it. You get your money back through the payment method you used.`,
        nl: `We betalen het aankoopbedrag en de standaard verzendkosten terug binnen 14 dagen na je herroeping. Stuur je een deel van de bestelling terug, dan betalen we het bedrag voor dat deel terug. We mogen wachten tot we het product terug hebben of tot je laat zien dat je het hebt verstuurd. Je krijgt je geld terug via de betaalmethode die je hebt gebruikt.`,
      },
    },
    {
      title: { en: 'Broken, wrong or not right', nl: 'Kapot, verkeerd of niet goed' },
      text: {
        en: `You always have the right to a good product, also when it was made especially for you. Report the problem as soon as you can with the {contact} or by email to {email}, preferably with a photo. We repair or replace it for free. If that isn’t possible, you can get your money back. Sending it back then costs you nothing.`,
        nl: `Je hebt altijd recht op een goed product, ook als het speciaal voor jou is gemaakt. Meld het probleem zo snel mogelijk via het {contact} of per e-mail naar {email}, liefst met een foto. We repareren of vervangen het gratis. Lukt dat niet, dan kun je je geld terugkrijgen. Terugsturen kost je dan niets.`,
      },
    },
    {
      title: { en: 'Complaints', nl: 'Klachten' },
      text: {
        en: `Send your complaint to {email}. We reply within 14 days. If we can’t work it out together, you can go to the Dutch court. You can read about your rights on {consuwijzer}.`,
        nl: `Stuur je klacht naar {email}. We antwoorden binnen 14 dagen. Komen we er niet uit, dan kun je naar de Nederlandse rechter. Informatie over je rechten staat op {consuwijzer}.`,
      },
    },
  ],

  // Names of the automatic facts, shown in  [fill in: ...]  while they are null.
  labels: {
    deliveryCost: { en: 'Delivery cost', nl: 'Bezorgkosten' },
    deliveryArea: { en: 'Delivery area', nl: 'Bezorggebied' },
    deliveryTime: { en: 'Delivery time', nl: 'Levertijd' },
    messageRetention: { en: 'Retention period', nl: 'Bewaartermijn' },
  },
  // The words used for the links inside the texts.
  contactLinkText: { en: 'contact form', nl: 'contactformulier' },
  returnsLinkText: { en: 'delivery and returns', nl: 'levering en retour' },
  privacyLinkText: { en: 'privacy statement', nl: 'privacyverklaring' },
  withdrawLinkText: { en: 'withdraw from your purchase here', nl: 'herroep je aankoop hier' },
};

// ---------------------------------------------------------------------------
// Withdrawal page ("herroepingsknop")
// ---------------------------------------------------------------------------
// Dutch webshops must offer this since 19 June 2026. The customer must get a
// confirmation by email with the statement, the date and the time.
export const withdrawal = {
  title: { en: 'Withdraw from your purchase', nl: 'Je aankoop herroepen' },
  intro: {
    en: 'Changed your mind? You can withdraw up to 14 days after you receive your order. You don’t have to give a reason. Read about {returns} to see how sending it back works, and which statues are an exception.',
    nl: 'Bedacht? Je kunt je aankoop herroepen tot 14 dagen na ontvangst. Je hoeft geen reden te geven. Lees bij {returns} hoe terugsturen werkt en voor welke beelden een uitzondering geldt.',
  },
  form: {
    name: { en: 'Your name', nl: 'Je naam' },
    email: { en: 'Email address for the confirmation', nl: 'E-mailadres voor de bevestiging' },
    order: { en: 'Which order?', nl: 'Om welke bestelling gaat het?' },
    orderHint: {
      en: 'For example the name of the statue and the date you ordered. Returning only a part? Say which part.',
      nl: 'Bijvoorbeeld de naam van het beeld en de datum van je bestelling. Stuur je maar een deel terug? Schrijf dan welk deel.',
    },
    // The law asks for these words, or words that are just as clear.
    button: { en: 'Confirm withdrawal', nl: 'Herroeping bevestigen' },
    sendingButton: { en: 'Sending…', nl: 'Bezig met versturen…' },
    errorText: {
      en: 'Something went wrong, your withdrawal has not been sent. Please try again, or send an email to {email}.',
      nl: 'Er ging iets mis, je herroeping is niet verstuurd. Probeer het opnieuw, of stuur een e-mail naar {email}.',
    },
  },

  receivedTitle: { en: 'We’ve received your withdrawal.', nl: 'We hebben je herroeping ontvangen.' },
  receivedText: {
    en: 'This is your confirmation. You’ll also get it by email. Send the product back within 14 days.',
    nl: 'Dit is je bevestiging. Je krijgt die ook per e-mail. Stuur het product binnen 14 dagen terug.',
  },
  saveButton: { en: 'Save confirmation', nl: 'Bevestiging opslaan' },
  fileName: { en: 'hoshira-withdrawal.txt', nl: 'hoshira-herroeping.txt' },

  emailSubject: { en: 'Confirmation of your withdrawal', nl: 'Bevestiging van je herroeping' },
  // The confirmation itself: on the page, in the saved file and in the email.
  // { } is filled in with what the customer wrote.
  statement: {
    en: `Confirmation of withdrawal
I withdraw from my purchase at Hoshira.

Order: {order}
Name: {name}
Email: {email}
Received on: {date}`,
    nl: `Bevestiging van herroeping
Ik herroep mijn aankoop bij Hoshira.

Bestelling: {order}
Naam: {name}
E-mail: {email}
Ontvangen op: {date}`,
  },

  // The official model form, for customers who prefer email or post.
  modelForm: {
    title: { en: 'Rather by email or post?', nl: 'Liever per e-mail of post?' },
    text: {
      en: 'Copy this model form, fill it in and send it to {email} or to {companyName}, {companyAddress}.',
      nl: 'Neem dit modelformulier over, vul het in en stuur het naar {email} of naar {companyName}, {companyAddress}.',
    },
    lines: {
      en: `I/We (*) hereby give notice that I/we (*) withdraw from my/our (*) contract of sale of the following goods:
Ordered on (*) / received on (*):
Name of consumer(s):
Address of consumer(s):
Signature of consumer(s) (only if this form is sent on paper):
Date:
(*) Delete what does not apply.`,
      nl: `Ik/Wij (*) deel/delen (*) u hierbij mede dat ik/wij (*) onze overeenkomst betreffende de verkoop van de volgende goederen herroep/herroepen (*):
Besteld op (*) / ontvangen op (*):
Naam/namen consument(en):
Adres consument(en):
Handtekening van consument(en) (alleen wanneer dit formulier op papier wordt ingediend):
Datum:
(*) Doorhalen wat niet van toepassing is.`,
    },
  },
};

// ---------------------------------------------------------------------------
// Privacy page (same { } words as the delivery and returns page)
// ---------------------------------------------------------------------------
// Update this text when something changes, for example with online payment,
// visitor statistics or another form service.
export const privacy = {
  title: { en: 'Privacy statement', nl: 'Privacyverklaring' },
  updated: { en: 'Updated on 29 December 2026.', nl: 'Bijgewerkt op 29 december 2026.' },
  sections: [
    {
      title: { en: 'Who we are', nl: 'Wie we zijn' },
      text: {
        en: `{companyName}, {companyAddress}, is responsible for your personal data on this website. Questions about privacy? Send an email to {email}.`,
        nl: `{companyName}, {companyAddress}, is verantwoordelijk voor je persoonsgegevens op deze website. Vragen over privacy? Stuur een e-mail naar {email}.`,
      },
    },
    {
      title: { en: 'What we use, and why', nl: 'Wat we gebruiken, en waarom' },
      text: {
        en: `- Contact form and email: your name, email address and message, to answer you. We have a legitimate interest in answering messages.
- WhatsApp: your phone number, profile name and messages, if you choose to write to us there. We have a legitimate interest in answering messages.
- Order request: your name, email address, order and note, and later your delivery address. We need these to make and carry out the agreement with you.
- Withdrawal: your name, email address and order, to handle and confirm it. The law requires this.`,
        nl: `- Contactformulier en e-mail: je naam, e-mailadres en bericht, om je te antwoorden. We hebben een gerechtvaardigd belang bij het beantwoorden van berichten.
- WhatsApp: je telefoonnummer, profielnaam en berichten, als je ervoor kiest om ons daar te schrijven. We hebben een gerechtvaardigd belang bij het beantwoorden van berichten.
- Bestelaanvraag: je naam, e-mailadres, bestelling en opmerking, en later je bezorgadres. Die hebben we nodig om de overeenkomst met jou te sluiten en uit te voeren.
- Herroeping: je naam, e-mailadres en bestelling, om die te verwerken en te bevestigen. Dat moet volgens de wet.`,
      },
    },
    {
      title: { en: 'How long we keep it', nl: 'Hoe lang we het bewaren' },
      text: {
        en: `- Messages: {messageRetention}.
- Orders and invoices: 7 years, because tax law requires it.`,
        nl: `- Berichten: {messageRetention}.
- Bestellingen en facturen: 7 jaar, omdat de belastingwet dat vraagt.`,
      },
    },
    {
      title: { en: 'Who else receives it', nl: 'Wie het ook ontvangt' },
      text: {
        en: `- Cloudflare (United States) hosts this website and handles visitors’ IP addresses to show it and keep it safe.
- Resend (United States) sends the forms on this website, and our confirmations, by email.
- Google supplies the fonts and receives your IP address when the page loads.
- WhatsApp (Meta), only if you write to us there.
- The companies that handle our email and deliver your order.`,
        nl: `- Cloudflare (Verenigde Staten) host deze website en verwerkt IP-adressen van bezoekers om de site te tonen en te beveiligen.
- Resend (Verenigde Staten) verstuurt de formulieren op deze website en onze bevestigingen per e-mail.
- Google levert de lettertypen en ontvangt je IP-adres als de pagina laadt.
- WhatsApp (Meta), alleen als je ons daar schrijft.
- De bedrijven die onze e-mail verzorgen en je bestelling bezorgen.`,
      },
    },
    {
      title: { en: 'Outside Europe', nl: 'Buiten Europa' },
      text: {
        en: `Some of these companies process data outside the European Economic Area. Want to know how your data is protected there? Send an email to {email}.`,
        nl: `Sommige van deze bedrijven verwerken gegevens buiten de Europese Economische Ruimte. Wil je weten hoe je gegevens daar beschermd zijn? Stuur een e-mail naar {email}.`,
      },
    },
    {
      title: { en: 'Cookies', nl: 'Cookies' },
      text: {
        en: `This website uses no tracking cookies and no visitor statistics. Your browser only remembers your language and what is in your cart. That stays on your own device.`,
        nl: `Deze website gebruikt geen trackingcookies en geen bezoekersstatistieken. Je browser onthoudt alleen je taal en wat er in je winkelwagen zit. Dat blijft op je eigen apparaat.`,
      },
    },
    {
      title: { en: 'Your rights', nl: 'Je rechten' },
      text: {
        en: `You can ask us to see, correct, delete or transfer your data, or to limit its use. You can also object to its use. Send an email to {email}; we reply within one month. We don’t take automated decisions about you. Not happy with our answer? You can file a complaint with the {privacyAuthority}.`,
        nl: `Je mag ons vragen om je gegevens in te zien, te verbeteren, te verwijderen of over te dragen, of om het gebruik te beperken. Je mag ook bezwaar maken tegen het gebruik. Stuur een e-mail naar {email}; we antwoorden binnen een maand. We nemen geen automatische besluiten over jou. Niet tevreden met ons antwoord? Je kunt een klacht indienen bij de {privacyAuthority}.`,
      },
    },
  ],
};

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------
export const footer = {
  // Shown at the bottom of every page as:  © <current year> Hoshira. All rights reserved.
  // The year updates automatically; the name comes from settings.brandName.
  copyright: { en: 'All rights reserved.', nl: 'Alle rechten voorbehouden.' },
  returnsLink: { en: 'Delivery and returns', nl: 'Levering en retour' },
  // Required by law for webshops: keep this link easy to find and its words clear.
  withdrawLink: { en: 'Withdraw from your purchase here', nl: 'Hier je aankoop herroepen' },
  privacyLink: { en: 'Privacy', nl: 'Privacy' },
  contactFormLink: { en: 'Contact form', nl: 'Contactformulier' },
  whatsappLink: { en: 'WhatsApp', nl: 'WhatsApp' },
};
