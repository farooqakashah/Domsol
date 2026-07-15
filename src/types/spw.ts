/**
 * Types for Smart Property Widget (SPW) v3.9.0 configuration.
 * These mirror `window.RealtySoftConfig` exactly as documented —
 * see https://smartpropertywidget.com/spw/Documentation.html
 */

export type SpwLanguage =
  | 'en_US' | 'es_ES' | 'de_DE' | 'fr_FR' | 'nl_NL' | 'pt_PT' | 'it_IT'
  | 'ru_RU' | 'sv_SE' | 'no_NO' | 'da_DK' | 'fi_FI' | 'pl_PL' | 'cs_CZ'
  | 'ar_SA' | 'zh_CN';

export type SpwListingType = 'resale' | 'long_rental' | 'short_rental' | 'development';

export interface SpwBrandingConfig {
  companyName: string;
  logoUrl: string;
  websiteUrl: string;
  primaryColor: string;
  emailHeaderColor?: string;
}

export interface SpwSimilarPropertiesConfig {
  limit?: number;
  minResults?: number;
  priceRange?: number;
}

export interface SpwLabelOverrides {
  _default?: Record<string, string>;
  [languageCode: string]: Record<string, string> | undefined;
}

export interface RealtySoftConfig {
  apiKey: string;
  language: SpwLanguage;
  ownerEmail: string;
  privacyPolicyUrl: string;
  propertyPageSlug: string;
  resultsPage: string;
  perPage: number;
  mapPerPage?: number;
  enableMapView?: boolean;
  enableCurrencyConverter?: boolean;
  baseCurrency?: string;
  availableCurrencies?: string[];
  enableMortgageCalculator?: boolean;
  labelOverrides?: SpwLabelOverrides;
  lockedFilters?: Record<string, string | number>;
  branding: SpwBrandingConfig;
  similarProperties?: SpwSimilarPropertiesConfig;
  debug?: boolean;
}

declare global {
  interface Window {
    RealtySoftConfig?: RealtySoftConfig;
    RealtySoft?: {
      init?: () => void;
      reinit?: () => void;
      refresh?: () => void;
      getMode?: () => string;
      State?: { getState: () => unknown; get: (key: string) => unknown };
      search?: () => void;
      reset?: () => void;
    };
  }
}

/** Locked/pre-filled filter attributes shared by search + listing containers. */
export interface SpwFilterAttrs {
  location?: string;
  propertyType?: string;
  listingType?: SpwListingType;
  bedsMin?: string;
  bedsMax?: string;
  bathsMin?: string;
  bathsMax?: string;
  priceMin?: string;
  priceMax?: string;
  builtMin?: string;
  builtMax?: string;
  plotMin?: string;
  plotMax?: string;
  features?: string;
  ref?: string;
  columns?: '1' | '2' | '3' | '4';
}
