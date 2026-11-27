import { Author } from '@/types';

export const authors: Author[] = [
  {
    id: 'author-1',
    name: 'Murat Yılmaz',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    role: 'Bilişim & Donanım Sistemleri Editörü',
    bio: 'Bilgisayar sistemleri ve donanım mimarileri alanında araştırmacı. PC bileşenleri, Windows optimizasyonu, GPU telemetrisi ve rekabetçi espor ayarları üzerine 8+ yıllık teknik inceleme deneyimine sahiptir.',
    socials: {
      website: 'https://www.bilgirotasi.tr/hakkimizda'
    }
  },
  {
    id: 'author-2',
    name: 'Zeynep Kaya',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
    role: 'Eğitim & Resmi Mevzuat Danışmanı',
    bio: 'Eğitim yönetimi ve kamu yönetimi araştırmacısı. ÖSYM sınav takvimleri, YKS/DGS/ALES hazırlık yöntemleri, e-Devlet kamu başvuruları ve üniversite burs mevzuatları konusunda resmi kılavuzlara dayalı rehberler hazırlar.',
    socials: {
      website: 'https://www.bilgirotasi.tr/hakkimizda'
    }
  },
  {
    id: 'author-3',
    name: 'Emre Çelik',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
    role: 'Tüketici Elektroniği & Yaşam Rehberi Editörü',
    bio: 'Mobil işletim sistemleri (iOS/Android), cihaz batarya sağlığı, enerji verimliliği ve ev ekonomisi pratik rehberleri alanında uzmanlaşmış teknoloji editörüdür.',
    socials: {
      website: 'https://www.bilgirotasi.tr/hakkimizda'
    }
  }
];

export function getAuthorById(id: string): Author | undefined {
  return authors.find((a) => a.id === id);
}

export function getAuthorForPost(categorySlug: string, authorId?: string): Author {
  if (authorId && authorId !== 'author-1') {
    const found = authors.find((a) => a.id === authorId);
    if (found) return found;
  }
  if (categorySlug === 'egitim-sinavlar' || categorySlug === 'e-devlet-basvurular') {
    return authors[1]; // Zeynep Kaya
  }
  if (categorySlug === 'pratik-bilgiler') {
    return authors[2]; // Emre Çelik
  }
  return authors[0]; // Murat Yılmaz (oyun-donanim, teknoloji-mobil)
}
