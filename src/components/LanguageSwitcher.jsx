/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useEffect, useRef, useState } from 'react';
import { common, languages } from '../content.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import Flag from './Flags.jsx';

/** Drop-down in the top-right corner to switch between the languages in content.js. */
export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const wrapper = useRef(null);
  const current = languages.find((item) => item.code === language) ?? languages[0];

  // Close the menu when clicking elsewhere or pressing Escape.
  useEffect(() => {
    if (!open) return;
    const onClick = (event) => {
      if (!wrapper.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  function choose(code) {
    setLanguage(code);
    setOpen(false);
  }

  return (
    <div className="language-switcher" ref={wrapper}>
      <button
        type="button"
        className="language-button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`${t(common.languageMenu)}: ${current.label}`}
        onClick={() => setOpen(!open)}
      >
        <Flag code={current.flag} />
        <span>{current.code.toUpperCase()}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
          <path d="M2 3.5 L5 6.5 L8 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </button>

      {open && (
        <ul className="language-menu">
          {languages.map((item) => (
            <li key={item.code}>
              <button
                type="button"
                lang={item.code}
                aria-current={item.code === language ? 'true' : undefined}
                onClick={() => choose(item.code)}
              >
                <Flag code={item.flag} />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
