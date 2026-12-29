/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { company, delivery, privacyFacts, returns, settings } from '../content.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { toCents } from '../shop/cartMath.js';
import FillIn from './FillIn.jsx';
import Price from './Price.jsx';

/**
 * Shows a text from content.js and replaces the words between { } with
 * facts and links, for example {email} or {shippingCost}.
 */
export default function RichText({ text }) {
  const { t } = useLanguage();
  const { labels } = returns;

  const replacements = {
    email: <a href={`mailto:${settings.email}`}>{settings.email}</a>,
    contact: <a href="#contact">{t(returns.contactLinkText)}</a>,
    returns: <a href="#returns">{t(returns.returnsLinkText)}</a>,
    privacy: <a href="#privacy">{t(returns.privacyLinkText)}</a>,
    withdraw: <a href="#withdraw">{t(returns.withdrawLinkText)}</a>,
    privacyAuthority: <a href="https://www.autoriteitpersoonsgegevens.nl">Autoriteit Persoonsgegevens</a>,
    consuwijzer: <a href="https://www.consuwijzer.nl">ConsuWijzer</a>,
    companyName: <FillIn value={company.legalName} label={labels.companyName} />,
    companyAddress: <FillIn value={company.address} label={labels.companyAddress} />,
    deliveryArea: <FillIn value={delivery.area} label={labels.deliveryArea} />,
    deliveryTime: <FillIn value={delivery.time} label={labels.deliveryTime} />,
    messageRetention: <FillIn value={privacyFacts.messageRetention} label={labels.messageRetention} />,
    shippingCost:
      delivery.shippingCost === null ? (
        <FillIn value={null} label={labels.shippingCost} />
      ) : (
        <Price cents={toCents(delivery.shippingCost)} />
      ),
  };

  // "Mail {email} now" -> ["Mail ", "email", " now"]: every second part is a word between { }
  return t(text)
    .split(/\{(\w+)\}/)
    .map((part, index) => <span key={index}>{index % 2 ? (replacements[part] ?? `{${part}}`) : part}</span>);
}
