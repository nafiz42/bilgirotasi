import { MetadataRoute } from 'next';
import { posts } from '@/data/posts';
import { categories } from '@/data/categories';
import { tools } from '@/data/tools';
import { games } from '@/data/games';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.bilgirotasi.tr';

  const latestUpdate = new Date(
    Math.max(...posts.map((p) => new Date(p.updatedAt || p.publishedAt || p.date || '2026-10-07').getTime()))
  );

  // 1. Static Pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: latestUpdate,
      changeFrequency: 'daily',
      priority: 1.0
    },
    {
      url: `${baseUrl}/gta-6`,
      lastModified: latestUpdate,
      changeFrequency: 'daily',
      priority: 0.95
    },
    {
      url: `${baseUrl}/araclar`,
      lastModified: latestUpdate,
      changeFrequency: 'weekly',
      priority: 0.9
    },
    {
      url: `${baseUrl}/hakkimizda`,
      lastModified: latestUpdate,
      changeFrequency: 'monthly',
      priority: 0.7
    },
    {
      url: `${baseUrl}/gizlilik-politikasi`,
      lastModified: latestUpdate,
      changeFrequency: 'monthly',
      priority: 0.6
    },
    {
      url: `${baseUrl}/kullanim-kosullari`,
      lastModified: latestUpdate,
      changeFrequency: 'monthly',
      priority: 0.6
    },
    {
      url: `${baseUrl}/iletisim`,
      lastModified: latestUpdate,
      changeFrequency: 'monthly',
      priority: 0.7
    }
  ];

  // 2. Interactive Tool Pages
  const toolPages: MetadataRoute.Sitemap = tools.map((tool) => ({
    url: `${baseUrl}/araclar/${tool.slug}`,
    lastModified: latestUpdate,
    changeFrequency: 'weekly',
    priority: 0.9
  }));

  // Mini Game Pages
  const gamePages: MetadataRoute.Sitemap = [
    { path: '/oyunlar', updatedAt: games[0].updatedAt },
    ...games.map((game) => ({ path: `/oyunlar/${game.slug}`, updatedAt: game.updatedAt }))
  ].map(({ path, updatedAt }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(updatedAt),
    changeFrequency: 'monthly',
    priority: 0.7
  }));

  // 3. Category Pages
  const categoryPages: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${baseUrl}/kategori/${cat.slug}`,
    lastModified: latestUpdate,
    changeFrequency: 'daily',
    priority: 0.9
  }));

  // 4. Post Pages
  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/kategori/${post.categorySlug}/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.publishedAt || post.date || '2026-10-07'),
    changeFrequency: 'weekly',
    priority: 0.8
  }));

  return [...staticPages, ...toolPages, ...gamePages, ...categoryPages, ...postPages];
}
