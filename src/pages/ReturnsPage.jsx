/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { company, returns } from '../content.js';
import FillIn from '../components/FillIn.jsx';
import TextSections from '../components/TextSections.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';

/** Delivery and returns. All texts are in content.js, under "returns". */
export default function ReturnsPage() {
  const { t } = useLanguage();
  const { labels } = returns;

  const companyDetails = [
    { label: labels.companyName, value: company.legalName },
    { label: labels.companyAddress, value: company.address },
    { label: labels.kvkNumber, value: company.kvkNumber },
    { label: labels.vatNumber, value: company.vatNumber },
  ];

  return (
    <main className="text-page container">
      <header>
        <h1>{t(returns.title)}</h1>
        <p className="muted">{t(returns.updated)}</p>
      </header>

      <TextSections sections={returns.sections} />

      <section>
        <h2>{t(returns.companyTitle)}</h2>
        <dl className="product-specs">
          {companyDetails.map(({ label, value }) => (
            <div key={label.en}>
              <dt>{t(label)}</dt>
              <dd><FillIn value={value} label={label} /></dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
