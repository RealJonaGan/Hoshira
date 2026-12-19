/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { settings, whatsappUrl } from '../content.js';
import { WhatsAppIcon } from './Icons.jsx';

/** Round button that stays in the bottom-right corner on every page. */
export default function WhatsAppButton() {
  return (
    <a className="whatsapp-float" href={whatsappUrl} aria-label={`Chat with ${settings.brandName} on WhatsApp`}>
      <WhatsAppIcon size={28} />
    </a>
  );
}
