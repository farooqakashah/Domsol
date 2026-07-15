/**
 * CMS-agnostic content types.
 *
 * These shapes are the contract between the UI and whatever content source
 * backs it. Today they're satisfied by hardcoded arrays in `lib/content/*`.
 * Swapping in a real CMS later (Sanity, Contentful, a headless WP instance,
 * MDX + a git-based CMS, etc.) means writing a new function that returns the
 * same shape — no component or page should need to change.
 */

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  publishedAt: string; // ISO date
  author: string;
  readingTimeMinutes: number;
  body: string; // Markdown/MDX source
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  quote: string;
  bio: string;
  photo: string;
  responsibilities: string[];
  email: string;
  phone: string;
}

export interface Testimonial {
  quote: string;
  authorName: string;
  authorLocation: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface GuideSection {
  id: string;
  title: string;
  body: string; // Markdown
}

export interface NavLink {
  href: string;
  label: string;
}
