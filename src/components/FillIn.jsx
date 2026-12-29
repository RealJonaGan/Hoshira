/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { common } from '../content.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

/** Shows a fact from content.js, or a marked "[fill in: ...]" while it is still null. */
export default function FillIn({ value, label }) {
  const { t } = useLanguage();
  if (value !== null && value !== undefined) return t(value);
  return (
    <mark className="fill-in">
      [{t(common.fillIn)}: {t(label).toLowerCase()}]
    </mark>
  );
}
