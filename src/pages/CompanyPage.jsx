/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { company, companyPage } from '../aboutCompany.js';
import { phoneText, phoneUrl, settings } from '../content.js';
import FillIn from '../components/FillIn.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';

/** Company details. Everything on this page is in aboutCompany.js. */
export default function CompanyPage() {
  const { t } = useLanguage();
  const { labels } = companyPage;

  return (
    <main className="text-page container">
      <h1>{t(companyPage.title)}</h1>
      <dl className="product-specs">
        {Object.entries(company).map(([detail, value]) => (
          <div key={detail}>
            <dt>{t(labels[detail])}</dt>
            <dd><FillIn value={value} label={labels[detail]} /></dd>
          </div>
        ))}
        <div>
          <dt>{t(labels.phone)}</dt>
          <dd><a href={phoneUrl}>{phoneText}</a></dd>
        </div>
        <div>
          <dt>{t(labels.email)}</dt>
          <dd><a href={`mailto:${settings.email}`}>{settings.email}</a></dd>
        </div>
      </dl>
    </main>
  );
}
