/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { languages } from '../content.js';

/**
 * Keeps track of the chosen language and gives every component a small
 * helper, t(), that picks the right version of a text from content.js.
 *
 *   const { t } = useLanguage();
 *   t({ en: 'Hello', nl: 'Hallo' })   ->  'Hallo' when Dutch is chosen
 *   t('Hoshira')                      ->  'Hoshira' (plain text stays as it is)
 */

const STORAGE_KEY = 'hoshira-language';
const codes = languages.map((language) => language.code);

function pickStartLanguage() {
  // 1. The visitor chose before
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (codes.includes(saved)) return saved;
  } catch {
    // storage not available: ignore
  }
  // 2. The browser's language (for example "nl-NL" -> "nl")
  const browser = (navigator.language || '').slice(0, 2).toLowerCase();
  if (codes.includes(browser)) return browser;
  // 3. The first language in content.js
  return codes[0];
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(pickStartLanguage);

  const setLanguage = useCallback((code) => {
    setLanguageState(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // storage not available: the choice lasts for this visit only
    }
  }, []);

  // Tell the browser (and screen readers, and Google) which language is shown.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = useCallback(
    (value) => {
      if (value && typeof value === 'object') return value[language] ?? value[codes[0]] ?? '';
      return value;
    },
    [language]
  );

  const contextValue = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <LanguageContext.Provider value={contextValue}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
