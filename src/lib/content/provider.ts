import type { BlogPost, FaqItem, GuideSection, TeamMember, Testimonial } from '@/types/content';

/**
 * The single interface every content source must satisfy.
 * Pages and components import from `./index`, never from a concrete
 * provider directly — that's what makes swapping the backing CMS a
 * one-file change.
 */
export interface ContentProvider {
  getBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(slug: string): Promise<BlogPost | null>;
  getTeamMembers(): Promise<TeamMember[]>;
  getTestimonials(): Promise<Testimonial[]>;
  getFaqs(): Promise<FaqItem[]>;
  getGuideSections(): Promise<GuideSection[]>;
}
