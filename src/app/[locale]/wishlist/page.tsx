import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { SpwWishlist } from '@/components/widget/SpwWishlist';
import { getTranslations } from '@/lib/i18n/translations';

export const metadata: Metadata = {
  title: 'Your wishlist',
  robots: { index: false, follow: false }, // per-visitor state, not content to index
};

export default function WishlistPage({ params }: { params: { locale: string } }) {
  const t = getTranslations(params.locale).wishlist;

  return (
    <Container className="py-12">
      <h1 className="font-display text-3xl text-ink-950">{t.title}</h1>
      <div className="mt-8">
        <SpwWishlist />
      </div>
    </Container>
  );
}
