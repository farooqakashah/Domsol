import Image from 'next/image';
import Link from 'next/link';
import type { BlogPost } from '@/types/content';
import { formatDate } from '@/lib/utils/format-date';
import { getTranslations } from '@/lib/i18n/translations';

export function BlogCard({ post, locale }: { post: BlogPost; locale: string }) {
  const t = getTranslations(locale).common;
  return (
    <Link
      href={`/${locale}/blog/${post.slug}`}
      className="group block overflow-hidden rounded-card border border-sand-200 transition-shadow hover:shadow-lg"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={post.coverImage}
          alt=""
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(min-width: 1024px) 33vw, 100vw"
        />
      </div>
      <div className="p-5">
        <p className="text-xs text-ink-500">{formatDate(post.publishedAt, locale === 'es' ? 'es-ES' : locale === 'pl' ? 'pl-PL' : 'en-US')}</p>
        <h3 className="mt-2 font-display text-lg text-ink-950 group-hover:text-clay-600">{post.title}</h3>
        <p className="mt-2 text-sm text-ink-700">{post.excerpt}</p>
        <span className="mt-3 inline-block text-sm font-medium text-clay-600">{t.readArticle} →</span>
      </div>
    </Link>
  );
}
