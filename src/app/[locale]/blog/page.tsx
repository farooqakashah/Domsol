import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { Hero } from '@/components/sections/Hero';
import { BlogGrid } from '@/components/sections/BlogGrid';
import { content } from '@/lib/content';
import { getTranslations } from '@/lib/i18n/translations';

export const metadata: Metadata = {
  title: 'Blog — Costa del Sol Property Insights',
  description: 'Guides, comparisons, and practical advice for buying and renting on the Costa del Sol.',
};

export default async function BlogIndexPage({ params }: { params: { locale: string } }) {
  const posts = await content.getBlogPosts(params.locale);
  const t = getTranslations(params.locale).blog;

  return (
    <>
      <Hero
        height="md"
        image="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=2400&q=80"
        eyebrow={t.heroEyebrow}
        title={t.heroTitle}
      />
      <Container className="py-16">
        <BlogGrid posts={posts} locale={params.locale} />
      </Container>
    </>
  );
}
