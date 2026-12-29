/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { formatCents } from '../shop/cartMath.js';

/** Shows an amount in euros, or a marked "€ 00,00" while the price is not known yet. */
export default function Price({ cents, minus = false }) {
  const { language } = useLanguage();
  if (cents === null) return <mark className="fill-in">€ 00,00</mark>;
  return (
    <>
      {minus && '− '}
      {formatCents(cents, language)}
    </>
  );
}
