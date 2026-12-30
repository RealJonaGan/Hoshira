/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { company, companyPage } from '../aboutCompany.js';
import { delivery, privacyFacts, returns, settings } from '../content.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { toCents } from '../shop/cartMath.js';
import FillIn from './FillIn.jsx';
import Price from './Price.jsx';

/**
 * Shows a text from content.js and replaces the words between { } with
 * facts and links, for example {email} or {deliveryArea}.
 * "values" adds words that only this one text needs.
 */
export default function RichText({ text, values }) {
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
    companyName: <FillIn value={company.legalName} label={companyPage.labels.legalName} />,
    companyAddress: <FillIn value={company.address} label={companyPage.labels.address} />,
    deliveryArea: <FillIn value={delivery.area} label={labels.deliveryArea} />,
    freeFrom: <Price cents={toCents(delivery.freeFrom ?? 0)} />,
    messageRetention: <FillIn value={privacyFacts.messageRetention} label={labels.messageRetention} />,
    ...values,
  };

  // "Mail {email} now" -> ["Mail ", "email", " now"]: every second part is a word between { }
  return t(text)
    .split(/\{(\w+)\}/)
    .map((part, index) => <span key={index}>{index % 2 ? (replacements[part] ?? `{${part}}`) : part}</span>);
}
