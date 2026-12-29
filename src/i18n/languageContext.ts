import { createContext } from 'react';
import type { Dict } from './translations';
import type { Locale } from '@/types/content';

export interface LanguageContextValue {
  lang: Locale;
  dir: 'ltr' | 'rtl';
  isRtl: boolean;
  dict: Dict;
  setLang: (lang: Locale) => void;
  toggleLang: () => void;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);
