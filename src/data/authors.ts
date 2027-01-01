import { Author } from '@/types';

/** Yazılar kişi adıyla değil, yayıncı adıyla imzalanır. Gerçek bir yazar eklenirse burada tanımlanmalıdır. */
export const publisher: Author = {
  id: 'bilgi-rotasi',
  name: 'Bilgi Rotası',
  avatar: '',
  role: 'Yayıncı',
  bio: 'Bilgi Rotası; resmî başvurular, sınavlar, teknoloji ve oyun konularında Türkçe rehberler ve hesaplama araçları yayımlayan bağımsız bir sitedir. Hata bildirimleri için iletişim sayfasını kullanabilirsiniz.'
};
