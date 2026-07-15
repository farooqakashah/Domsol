import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SpwScriptLoader } from '@/components/widget/SpwScriptLoader';
import { SUPPORTED_LOCALES, type Locale } from '@/lib/constants/nav';
import { LOCALE_TO_SPW_LANGUAGE } from '@/lib/constants/locale-map';
import { SITE } from '@/lib/constants/site';
import { organizationJsonLd } from '@/lib/seo/json-ld';

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: {
    default: `${SITE.fullName} — Costa del Sol`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    siteName: SITE.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: Locale };
}) {
  const spwLanguage = LOCALE_TO_SPW_LANGUAGE[params.locale] ?? 'en_US';
  const apiKey = process.env.SPW_API_KEY ?? 'VBE7-2c47054e5f1370a24aba696c0808c82d9ffa0838';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
      />
      <Navbar locale={params.locale} />
      <main>{children}</main>
      <Footer locale={params.locale} />
      <SpwScriptLoader language={spwLanguage} apiKey={apiKey} locale={params.locale} />
    </>
  );
}
