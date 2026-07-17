import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { Hero } from '@/components/sections/Hero';
import { Button } from '@/components/ui/Button';
import { SmartPropertyWidget } from '@/components/SmartPropertyWidget';
import Image from 'next/image';
import { PropertyListingsShowcase } from '@/components/sections/PropertyListingsShowcase';
import { SITE } from '@/lib/constants/site';
import { getTranslations } from '@/lib/i18n/translations';

export const metadata: Metadata = {
  title: 'Properties for Sale & Rent on the Costa del Sol',
  description:
    'Browse villas, apartments and townhouses for sale and rent across the Costa del Sol — Marbella, Estepona, Torremolinos, Fuengirola and Mijas. Filter by location, price, bedrooms and property type.',
  alternates: {
    // Search-result query params should not be treated as distinct canonical
    // pages — always point back to the clean listing URL.
    canonical: `${SITE.url}/en/properties`,
  },
};

export default function PropertiesPage({ params }: { params: { locale: string } }) {
  const t = getTranslations(params.locale).properties;
  const c = getTranslations(params.locale).common;

  return (
    <SmartPropertyWidget>
      <>
        <Hero
          height="md"
          image="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2400&q=80"
          eyebrow={t.heroEyebrow}
          title={t.heroTitle}
          subtitle={t.heroSubtitle}
        />

        <section className="py-16">
          <Container className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-6xl">
              <p className="rs-price-stats text-center text-ink-700">
                {t.priceStats}
              </p>

              <div id="rs_search" className="mt-6 overflow-hidden rounded-card border border-sand-200 bg-white shadow-[0_20px_50px_-28px_rgba(16,24,40,0.35)]">
                <Image
                  src="/Search bar.JPG"
                  alt={t.searchAlt}
                  width={1600}
                  height={260}
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>

              <div className="mt-10">
                <PropertyListingsShowcase
                  variant="grid"
                  title={t.showcaseTitle}
                  subtitle={t.showcaseSubtitle}
                />
              </div>

            </div>

            <aside className="mx-auto mt-10 h-fit max-w-2xl rounded-card border border-sand-200 p-6 text-center lg:mt-0">
              <p className="text-xs uppercase tracking-wide text-clay-600">{t.asideEyebrow}</p>
              <h2 className="mt-2 font-display text-xl text-ink-950">{t.asideTitle}</h2>
              <p className="mt-2 text-sm text-ink-700">{t.asideBody}</p>
              <Button href="/contact" className="mt-4 w-full">
                {c.bookCall}
              </Button>
            </aside>
          </Container>
        </section>
      </>
    </SmartPropertyWidget>
  );
}
