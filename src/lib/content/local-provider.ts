import type { ContentProvider } from './provider';
import { BLOG_POSTS } from '@/lib/constants/blog';
import { TEAM_MEMBERS } from '@/lib/constants/team';
import { TESTIMONIALS } from '@/lib/constants/testimonials';
import { FAQS } from '@/lib/constants/faq';
import { GUIDE_SECTIONS } from '@/lib/constants/guide';

/**
 * Local, hardcoded implementation of ContentProvider.
 * This is the default wired up in `content/index.ts`. Replace that one
 * import to switch to a real CMS — nothing else in the app needs to know.
 */
export const localProvider: ContentProvider = {
  async getBlogPosts() {
    return [...BLOG_POSTS].sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
  },
  async getBlogPost(slug: string) {
    return BLOG_POSTS.find((post) => post.slug === slug) ?? null;
  },
  async getTeamMembers() {
    return TEAM_MEMBERS;
  },
  async getTestimonials() {
    return TESTIMONIALS;
  },
  async getFaqs() {
    return FAQS;
  },
  async getGuideSections() {
    return GUIDE_SECTIONS;
  },
};
