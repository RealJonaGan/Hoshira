/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useState } from 'react';
import { common } from '../content.js';
import { formLimits } from '../formLimits.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

/**
 * One field of a form, with its label and its limit from formLimits.js.
 * Give "rows" for a large text field. A large field always shows how many
 * characters are used, a small one only when it is almost full.
 */
export default function FormField({ name, label, hint, type = 'text', rows, required = false, autoComplete }) {
  const { t } = useLanguage();
  const [length, setLength] = useState(0);
  const max = formLimits[name];
  const Input = rows ? 'textarea' : 'input';
  const showCount = Boolean(rows) || length >= max * 0.8;

  // Our own messages, so they are in the language of the site.
  function handleChange({ target }) {
    setLength(target.value.length);
    const onlySpaces = required && !target.value.trim();
    target.setCustomValidity(onlySpaces ? t(common.fieldMissing) : '');
  }

  function handleInvalid({ target }) {
    target.setCustomValidity(t(target.value.trim() ? common.emailInvalid : common.fieldMissing));
  }

  return (
    <label>
      {t(label)}
      {hint && <span className="hint">{t(hint)}</span>}
      <Input
        name={name}
        type={rows ? undefined : type}
        rows={rows}
        // An email address needs a dot after the @
        pattern={type === 'email' ? '.+@.+[.].+' : undefined}
        maxLength={max}
        autoComplete={autoComplete}
        required={required}
        onChange={handleChange}
        onInvalid={handleInvalid}
      />
      {showCount && (
        <span className={length >= max ? 'field-count is-full' : 'field-count'}>
          {length} / {max}
          {length >= max && ` · ${t(common.fieldFull)}`}
        </span>
      )}
    </label>
  );
}
