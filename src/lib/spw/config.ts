import type { RealtySoftConfig } from '@/types/spw';
import { SITE } from '@/lib/constants/site';

/**
 * Single source of truth for `window.RealtySoftConfig`.
 * Built once here so every page that needs the widget (`SpwScriptLoader`)
 * injects an identical config — SPW re-reads this on every page load.
 *
 * NOTE: no CRM data feed was made available for this build (see analysis
 * doc, open question #5), so this config assumes SPW's own hosted backend
 * is the only data source — exactly as documented.
 */
export function buildRealtySoftConfig(
  language: RealtySoftConfig['language'],
  apiKey: string,
  locale: string
): RealtySoftConfig {
  return {
    apiKey,
    language,
    ownerEmail: 'info@properties-fuengirola.es', // TODO: confirm real inquiry-recipient inbox with client
    privacyPolicyUrl: `/${locale}/privacy`,
    propertyPageSlug: 'property',
    resultsPage: `/${locale}/properties`,
    perPage: 12,
    mapPerPage: 50,
    enableMapView: true,
    enableCurrencyConverter: true,
    baseCurrency: 'EUR',
    availableCurrencies: ['EUR', 'GBP', 'USD', 'PLN'],
    enableMortgageCalculator: true,
    branding: {
      companyName: SITE.fullName,
      logoUrl: `${SITE.url}/domsol_logo.png`,
      websiteUrl: SITE.url,
      primaryColor: '#0f1620',
      emailHeaderColor: '#0f1620',
    },
    similarProperties: {
      limit: 6,
      minResults: 3,
      priceRange: 0.3,
    },
  };
}
