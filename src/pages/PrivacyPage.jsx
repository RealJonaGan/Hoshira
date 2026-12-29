/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { privacy } from '../content.js';
import TextSections from '../components/TextSections.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';

/** Privacy statement. All texts are in content.js, under "privacy". */
export default function PrivacyPage() {
  const { t } = useLanguage();

  return (
    <main className="text-page container">
      <header>
        <h1>{t(privacy.title)}</h1>
        <p className="muted">{t(privacy.updated)}</p>
      </header>
      <TextSections sections={privacy.sections} />
    </main>
  );
}
