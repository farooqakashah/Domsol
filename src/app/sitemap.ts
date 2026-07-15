import type { MetadataRoute } from 'next';
import { content } from '@/lib/content';
import { SUPPORTED_LOCALES } from '@/lib/constants/nav';
import { SITE } from '@/lib/constants/site';

const STATIC_PATHS = ['', '/properties', '/guide', '/blog', '/about', '/contact', '/privacy'];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await content.getBlogPosts();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of SUPPORTED_LOCALES) {
    for (const path of STATIC_PATHS) {
      entries.push({ url: `${SITE.url}/${locale}${path}`, changeFrequency: 'weekly' });
    }
    for (const post of posts) {
      entries.push({
        url: `${SITE.url}/${locale}/blog/${post.slug}`,
        lastModified: post.publishedAt,
        changeFrequency: 'monthly',
      });
    }
  }

  // NOTE: individual /property/[slug] URLs are intentionally NOT enumerated
  // here — SPW owns that data and there's no server-side feed to read it
  // from (see analysis doc, open question #5). Once a feed exists, add a
  // loop here the same way the blog posts loop works.
  return entries;
}
