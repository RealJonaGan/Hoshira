/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { returns } from '../content.js';
import TextSections from '../components/TextSections.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';

/** Delivery and returns. All texts are in content.js, under "returns". */
export default function ReturnsPage() {
  const { t } = useLanguage();

  return (
    <main className="text-page container">
      <header>
        <h1>{t(returns.title)}</h1>
        <p className="muted">{t(returns.updated)}</p>
      </header>
      <TextSections sections={returns.sections} />
    </main>
  );
}
