import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { getTranslations } from '@/lib/i18n/translations';

export const metadata: Metadata = {
  title: 'Privacy Policy',
};

export default function PrivacyPage({ params }: { params: { locale: string } }) {
  const t = getTranslations(params.locale).privacy;

  return (
    <Container className="max-w-2xl py-16">
      <h1 className="font-display text-3xl text-ink-950">{t.title}</h1>
      <div className="prose prose-neutral mt-8 max-w-none">
        <p>{t.body}</p>
      </div>
    </Container>
  );
}
