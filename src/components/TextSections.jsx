/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useLanguage } from '../i18n/LanguageContext.jsx';
import DeliveryOptions from './DeliveryOptions.jsx';
import RichText from './RichText.jsx';

/** The headings and texts of a text page, such as returns or privacy. */
export default function TextSections({ sections }) {
  const { t } = useLanguage();

  return sections.map((section) => (
    <section key={section.title.en}>
      <h2>{t(section.title)}</h2>
      <SectionText text={t(section.text)} />
      {section.showDeliveryOptions && <DeliveryOptions />}
    </section>
  ));
}

/** Lines that start with "- " become a list, anything else is a normal paragraph. */
function SectionText({ text }) {
  const lines = text.split('\n');
  if (!lines.every((line) => line.startsWith('- '))) {
    return <p><RichText text={text} /></p>;
  }
  return (
    <ul>
      {lines.map((line) => <li key={line}><RichText text={line.slice(2)} /></li>)}
    </ul>
  );
}
