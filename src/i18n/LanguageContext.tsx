import React, { createContext, useContext, useState, useEffect, useRef, useCallback, ReactNode } from 'react';
import { AppLanguage, translations, SUPPORTED_LANGUAGES, LanguageInfo } from './translations';
import { useAuth } from '../contexts/AuthContext';

export const getLocaleForLanguage = (lang: AppLanguage): string => {
  if (lang === 'en') return 'en-US';
  if (lang === 'es') return 'es-ES';
  return 'pt-BR';
};

export const trByLang = <T = string>(lang: AppLanguage, pt: T, en: T, es: T): T => {
  if (lang === 'en') return en;
  if (lang === 'es') return es;
  return pt;
};

interface LanguageContextType {
  language: AppLanguage;
  locale: string;
  setLanguage: (lang: AppLanguage) => Promise<void>;
  t: typeof translations['pt'];
  tr: <T = string>(pt: T, en: T, es: T) => T;
  supportedLanguages: LanguageInfo[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'multicloud_app_language';

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { userPreferences, updatePreferences, currentUser } = useAuth();
  const lastSyncedUidRef = useRef<string | null>(null);
  const isManualSelectionRef = useRef(false);

  // Detect initial language: localStorage -> userPreferences -> navigator -> 'pt' default
  const [language, setLanguageState] = useState<AppLanguage>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as AppLanguage | null;
      if (stored && (stored === 'pt' || stored === 'en' || stored === 'es')) {
        return stored;
      }
      const cachedPrefs = localStorage.getItem('multicloud_user_preferences');
      if (cachedPrefs) {
        const parsed = JSON.parse(cachedPrefs);
        if (parsed?.language && ['pt', 'en', 'es'].includes(parsed.language)) {
          return parsed.language;
        }
      }
      if (typeof navigator !== 'undefined' && navigator.language) {
        const navLang = navigator.language.toLowerCase();
        if (navLang.startsWith('es')) return 'es';
        if (navLang.startsWith('en')) return 'en';
        if (navLang.startsWith('pt')) return 'pt';
      }
    } catch (e) {
      console.warn('Could not read stored language preference:', e);
    }
    return 'pt';
  });

  // Sync HTML lang attribute whenever language changes
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = getLocaleForLanguage(language);
    }
  }, [language]);

  // Sync language from Firestore preferences on login / initial load only (never overwrite a manual switch)
  useEffect(() => {
    const uid = currentUser?.uid || null;
    if (uid !== lastSyncedUidRef.current) {
      lastSyncedUidRef.current = uid;
      isManualSelectionRef.current = false;
    }

    if (
      !isManualSelectionRef.current &&
      userPreferences?.language &&
      ['pt', 'en', 'es'].includes(userPreferences.language)
    ) {
      const prefLang = userPreferences.language as AppLanguage;
      if (prefLang !== language) {
        setLanguageState(prefLang);
        try {
          localStorage.setItem(STORAGE_KEY, prefLang);
        } catch {
          // ignore
        }
      }
    }
  }, [userPreferences?.language, currentUser?.uid]);

  const setLanguage = useCallback(
    async (newLang: AppLanguage) => {
      if (!['pt', 'en', 'es'].includes(newLang)) return;
      isManualSelectionRef.current = true;
      setLanguageState(newLang);
      try {
        localStorage.setItem(STORAGE_KEY, newLang);
      } catch (err) {
        console.warn('Failed to save language to localStorage:', err);
      }

      // Persist to user preferences (local + Firestore if logged in)
      try {
        await updatePreferences({ language: newLang });
      } catch (e) {
        console.warn('Failed to sync language to user preferences:', e);
      }
    },
    [updatePreferences]
  );

  const tr = useCallback(
    <T = string>(pt: T, en: T, es: T): T => trByLang(language, pt, en, es),
    [language]
  );

  const locale = getLocaleForLanguage(language);
  const currentTranslations = translations[language] || translations.pt;

  return (
    <LanguageContext.Provider
      value={{
        language,
        locale,
        setLanguage,
        t: currentTranslations,
        tr,
        supportedLanguages: SUPPORTED_LANGUAGES,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
