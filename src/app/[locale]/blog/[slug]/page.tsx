import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { content } from '@/lib/content';
import { formatDate } from '@/lib/utils/format-date';
import { articleJsonLd } from '@/lib/seo/json-ld';
import { SITE } from '@/lib/constants/site';
import { getTranslations } from '@/lib/i18n/translations';

interface BlogPostPageProps {
  params: { locale: string; slug: string };
}

export async function generateStaticParams() {
  const posts = await content.getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = await content.getBlogPost(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { images: [post.coverImage] },
    alternates: { canonical: `${SITE.url}/${params.locale}/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await content.getBlogPost(params.slug, params.locale);
  const t = getTranslations(params.locale).propertyDetail;
  if (!post) notFound();

  const url = `${SITE.url}/${params.locale}/blog/${post.slug}`;
  const dateLocale = params.locale === 'es' ? 'es-ES' : params.locale === 'pl' ? 'pl-PL' : 'en-US';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(post, url)) }}
      />
      <div className="relative h-72 w-full sm:h-96">
        <Image src={post.coverImage} alt="" fill priority className="object-cover" />
      </div>
      <Container className="max-w-2xl py-12">
        <p className="text-sm text-ink-500">
          {formatDate(post.publishedAt, dateLocale)} · {post.readingTimeMinutes} min read · {post.author}
        </p>
        <h1 className="mt-2 font-display text-4xl text-ink-950">{post.title}</h1>
        <div className="prose prose-neutral mt-8 max-w-none">
          {/* TODO: replace with real MDX/CMS rendering once content source is confirmed */}
          <p>{post.body}</p>
        </div>
      </Container>
    </>
  );
}
