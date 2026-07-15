import type { BlogPost } from '@/types/content';
import { BlogCard } from './BlogCard';

export function BlogGrid({ posts, locale }: { posts: BlogPost[]; locale: string }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <BlogCard key={post.slug} post={post} locale={locale} />
      ))}
    </div>
  );
}
