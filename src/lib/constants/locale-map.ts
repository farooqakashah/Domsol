import type { Locale } from './nav';
import type { SpwLanguage } from '@/types/spw';

/** Site locale → SPW's own language code. Keep in sync if locales are added. */
export const LOCALE_TO_SPW_LANGUAGE: Record<Locale, SpwLanguage> = {
  en: 'en_US',
  es: 'es_ES',
  pl: 'pl_PL',
};
