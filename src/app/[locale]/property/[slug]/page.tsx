import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { SmartPropertyWidget } from '@/components/SmartPropertyWidget';
import { SpwDetail } from '@/components/widget/SpwDetail';
import { SITE } from '@/lib/constants/site';
import { getTranslations } from '@/lib/i18n/translations';

interface PropertyPageProps {
  params: { locale: string; slug: string };
}

/**
 * IMPORTANT LIMITATION (see analysis doc, open question #5):
 * SPW has no documented server-side data endpoint, so this page cannot
 * fetch real property data to build per-listing metadata or JSON-LD ahead
 * of render — the title/price/description only exist once SPW's client
 * script populates `.rs_detail_*` elements in the browser.
 *
 * This metadata is therefore a generic, still-correct fallback. If the
 * client's SPW plan later exposes a JSON/XML feed or API, swap this
 * function to fetch real data by `params.slug` and this becomes a normal
 * fully-SSR'd detail page with no other changes needed downstream.
 */
export function generateMetadata({ params }: PropertyPageProps): Metadata {
  const t = getTranslations(params.locale).propertyDetail;

  return {
    title: t.title,
    description: t.description.replace('Domsol Real Estate', SITE.fullName),
    alternates: {
      canonical: `${SITE.url}/${params.locale}/property/${params.slug}`,
    },
  };
}

export default function PropertyDetailPage({ params }: PropertyPageProps) {
  return (
    <SmartPropertyWidget>
      <Container className="py-12">
        <SpwDetail propertyId={params.slug} />
      </Container>
    </SmartPropertyWidget>
  );
}
