import type { ContentProvider } from './provider';
import { BLOG_POSTS } from '@/lib/constants/blog';
import { TEAM_MEMBERS } from '@/lib/constants/team';
import { TESTIMONIALS } from '@/lib/constants/testimonials';
import { FAQS } from '@/lib/constants/faq';
import { GUIDE_SECTIONS } from '@/lib/constants/guide';
import { getTranslations } from '@/lib/i18n/translations';

/**
 * Local, hardcoded implementation of ContentProvider.
 * This is the default wired up in `content/index.ts`. Replace that one
 * import to switch to a real CMS — nothing else in the app needs to know.
 */
function getLocalizedBlogPosts(locale = 'en') {
  const translations = getTranslations(locale);
  const localizedPosts = translations.blog.posts ?? [];

  return [...BLOG_POSTS]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .map((post, index) => {
      const localizedPost = localizedPosts[index];
      if (!localizedPost) return post;

      return {
        ...post,
        title: localizedPost.title ?? post.title,
        excerpt: localizedPost.excerpt ?? post.excerpt,
        author: localizedPost.author ?? post.author,
        body: localizedPost.body ?? post.body,
        readingTimeMinutes: localizedPost.readingTimeMinutes ?? post.readingTimeMinutes,
      };
    });
}

function getLocalizedFaqs(locale = 'en') {
  const translations = getTranslations(locale);
  const localizedFaqs = translations.home?.faqs ?? [];

  return FAQS.map((faq, index) => {
    const localizedFaq = localizedFaqs[index];
    if (!localizedFaq) return faq;

    return {
      question: localizedFaq.question ?? faq.question,
      answer: localizedFaq.answer ?? faq.answer,
    };
  });
}

function getLocalizedTeamMembers(locale = 'en') {
  const translations = getTranslations(locale);
  const localizedMembers = translations.team?.members ?? [];

  return TEAM_MEMBERS.map((member, index) => {
    const localizedMember = localizedMembers[index];
    if (!localizedMember) return member;

    return {
      ...member,
      name: localizedMember.name ?? member.name,
      role: localizedMember.role ?? member.role,
      quote: localizedMember.quote ?? member.quote,
      bio: localizedMember.bio ?? member.bio,
      responsibilities: localizedMember.responsibilities?.length
        ? localizedMember.responsibilities
        : member.responsibilities,
      email: localizedMember.email ?? member.email,
      phone: localizedMember.phone ?? member.phone,
    };
  });
}

export const localProvider: ContentProvider = {
  async getBlogPosts(locale = 'en') {
    return getLocalizedBlogPosts(locale);
  },
  async getBlogPost(slug: string, locale = 'en') {
    return getLocalizedBlogPosts(locale).find((post) => post.slug === slug) ?? null;
  },
  async getTeamMembers(locale = 'en') {
    return getLocalizedTeamMembers(locale);
  },
  async getTestimonials() {
    return TESTIMONIALS;
  },
  async getFaqs(locale = 'en') {
    return getLocalizedFaqs(locale);
  },
  async getGuideSections() {
    return GUIDE_SECTIONS;
  },
};
