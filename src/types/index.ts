export interface Category {
  id: string;
  slug: string;
  title: string;
  description: string;
  iconName: string;
  badgeColor: string;
  featuredCount?: number;
}

export interface Author {
  id: string;
  name: string;
  avatar: string;
  role: string;
  bio: string;
  socials?: {
    twitter?: string;
    linkedin?: string;
    website?: string;
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PostStep {
  title: string;
  description: string;
}

export interface PostTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  description: string;
  categorySlug: string;
  category?: string;
  authorId?: string;
  publishedAt?: string;
  updatedAt?: string;
  date?: string;
  readTime: string;
  featured?: boolean;
  trending?: boolean;
  coverImage?: string;
  tags?: string[];
  sources?: { title: string; url: string }[];
  content:
    | string
    | {
        lead: string;
        sections: {
          id: string;
          heading: string;
          paragraphs: string[];
          bullets?: string[];
          steps?: PostStep[];
          table?: PostTable;
          callout?: {
            type: 'info' | 'warning' | 'tip';
            title: string;
            message: string;
          };
        }[];
      };
  faqs?: FaqItem[];
}

export interface SearchResult {
  post: Post;
  category: Category;
}
