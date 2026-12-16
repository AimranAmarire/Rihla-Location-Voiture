import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { I18N } from '../data/i18n.js';

export const LANGS = ['en', 'fr', 'ar'];
export const LOCALE = { en: 'en-GB', fr: 'fr-FR', ar: 'ar-MA' };

// ?lang= in the URL wins, then the last choice, then the browser language
function initialLang() {
  const q = new URLSearchParams(location.search).get('lang');
  if (LANGS.includes(q)) return q;
  try { const s = localStorage.getItem('rihla-lang'); if (LANGS.includes(s)) return s; } catch { /* storage blocked */ }
  const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return LANGS.includes(nav) ? nav : 'en';
}

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('rihla-lang', lang); } catch { /* storage blocked */ }
  }, [lang]);

  // t('key', ...args): text in the current language, falling back to English
  const t = useCallback((key, ...args) => {
    const v = I18N[lang]?.[key] !== undefined ? I18N[lang][key] : I18N.en[key];
    return typeof v === 'function' ? v(...args) : v;
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t, rtl: lang === 'ar' }), [lang, t]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useI18n = () => useContext(LangContext);

// A few strings contain markup (<br>, &amp;): render those with <Html k="key" />
export function Html({ k, as: Tag = 'span', args = [], ...props }) {
  const { t } = useI18n();
  return <Tag {...props} dangerouslySetInnerHTML={{ __html: t(k, ...args) }} />;
}

// Page title + meta description, kept in sync with the language
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    const md = document.querySelector('meta[name="description"]');
    if (md && description) md.content = description;
  }, [title, description]);
}
