import { Post } from '@/types';
import { bilgirotasiPosts } from './bilgirotasi-posts';
import { gamingNewsPosts } from './gaming-news-posts';
import { kasim2026Makaleler } from './kasim-2026-makaleler';
import { ocak2027Makaleler } from './ocak-2027-makaleler';
import { aralik2026Makaleler } from './aralik-2026-makaleler';
import { originalPostsA } from './original-posts-a';
import { originalPostsB } from './original-posts-b';

/**
 * Arşiv: kaynak gösterilmemiş ve Google aramasında karşılığı olmayan yazılar.
 * Adresleri açılmaya devam eder ama noindex'tir; listelerde ve site haritasında yer almaz.
 * Kaynaklandırılıp güncellenen yazıyı geri almak için slug'ını buradan silmek yeterlidir.
 */
const archivedSlugs = new Set<string>([
  'gta-6-pc-gereksinimleri-hakkinda-dogrulama-rehberi',
  'csgo-sistem',
  'valorant-sistem-gereksinimleri-kontrol-rehberi',
  'valorant-iade',
  'valorant-skin-fiyat',
  'valorant-ajans-acma',
  'valorant-karakterler',
  'valorant-sage',
  'minecraft-ors',
  'minecraft-huni',
  'minecraft-iksir',
  'lol-gwen-karakteri-hikayesi-ve-oyun-rolu',
  'brawl-stars-oyun-ici-ilerleme-ve-taktik-onerileri',
  'fortnite-bilgisayar-uyumlulugu-nasil-kontrol-edilir',
  'autocad-bilgisayar-gereksinimleri-nasil-kontrol-edilir',
  'javascript-iki-sayiyi-carpma-ornekleri'
]);

export const allPosts: Post[] = [
  ...ocak2027Makaleler,
  ...aralik2026Makaleler,
  ...kasim2026Makaleler,
  ...gamingNewsPosts,
  ...bilgirotasiPosts,
  ...originalPostsA,
  ...originalPostsB
];

export const posts: Post[] = allPosts.filter((p) => !archivedSlugs.has(p.slug));

export function isArchivedPost(slug: string): boolean {
  return archivedSlugs.has(slug);
}

export function getAllPosts(): Post[] {
  return [...posts].sort(
    (a, b) =>
      new Date(b.publishedAt || b.date || '2026-10-07').getTime() -
      new Date(a.publishedAt || a.date || '2026-10-07').getTime()
  );
}

export function getPostBySlug(slug: string): Post | undefined {
  return allPosts.find((p) => p.slug === slug);
}

export function getPostsByCategory(categorySlug: string): Post[] {
  return posts
    .filter((p) => p.categorySlug === categorySlug)
    .sort(
      (a, b) =>
        new Date(b.publishedAt || b.date || '2026-10-07').getTime() -
        new Date(a.publishedAt || a.date || '2026-10-07').getTime()
    );
}

export function getFeaturedPosts(): Post[] {
  return posts
    .filter((p) => p.featured)
    .sort((a, b) => new Date(b.publishedAt || b.date || '2000-01-01').getTime() - new Date(a.publishedAt || a.date || '2000-01-01').getTime());
}

export function getTrendingPosts(): Post[] {
  return posts.filter((p) => p.trending);
}

export function getRelatedPosts(currentPostId: string, categorySlug: string, limit = 3): Post[] {
  const current = posts.find((post) => post.id === currentPostId);
  const currentTags = new Set((current?.tags || []).map((tag) => tag.toLocaleLowerCase('tr-TR')));
  return posts
    .filter((post) => post.id !== currentPostId && post.categorySlug === categorySlug)
    .map((post) => ({ post, overlap: (post.tags || []).filter((tag) => currentTags.has(tag.toLocaleLowerCase('tr-TR'))).length }))
    .sort((a, b) => b.overlap - a.overlap || new Date(b.post.publishedAt || b.post.date || '2000-01-01').getTime() - new Date(a.post.publishedAt || a.post.date || '2000-01-01').getTime())
    .slice(0, limit)
    .map(({ post }) => post);
}

export function searchPosts(query: string): Post[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase().trim();
  return posts.filter((p) => {
    return (
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      (p.tags ? p.tags.some((t) => t.toLowerCase().includes(q)) : false)
    );
  });
}
