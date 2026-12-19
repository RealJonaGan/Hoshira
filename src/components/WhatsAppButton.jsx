/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { common, whatsappUrl } from '../content.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { WhatsAppIcon } from './Icons.jsx';

/** Round button that stays in the bottom-right corner on every page. */
export default function WhatsAppButton() {
  const { t } = useLanguage();
  return (
    <a className="whatsapp-float" href={whatsappUrl} aria-label={t(common.whatsappButton)}>
      <WhatsAppIcon size={28} />
    </a>
  );
}
