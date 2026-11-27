import { Post } from '@/types';

/**
 * GTA 6 Lansmanı ve Ekim–Kasım 2026 Yeni Çıkan Oyunlar Rehber & Haber İçerikleri
 * Yazar: Bilgi Rotası (author-1)
 */
export const gamingNewsPosts: Post[] = [
  {
    id: 'post-gta6-launch-2026',
    slug: 'gta-6-cikis-tarihi-saati-ve-platformlar-2026',
    title: 'GTA 6 Çıkış Tarihi, Saati ve Platformlar (19 Kasım 2026 Resmi Lansman Rehberi)',
    description:
      'Grand Theft Auto VI (GTA 6) 19 Kasım 2026 çıkış saati, ön yükleme (pre-load) detayları, PS5 ve Xbox Series X|S platform bilgileri ile ilk gün hazırlık rehberi.',
    categorySlug: 'oyun-donanim',
    authorId: 'author-1',
    publishedAt: '2026-11-17',
    updatedAt: '2026-11-17',
    readTime: '5 dk',
    featured: true,
    trending: true,
    coverImage:
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&auto=format&fit=crop&q=80',
    tags: [
      'GTA 6',
      'Grand Theft Auto VI',
      'GTA 6 Çıkış Tarihi',
      'Rockstar Games',
      'PS5',
      'Xbox Series X',
      'Yeni Çıkan Oyunlar'
    ],
    sources: [
      {
        title: 'Rockstar Games Resmi Grand Theft Auto VI Sayfası',
        url: 'https://www.rockstargames.com/VI'
      },
      {
        title: 'Rockstar Games Haber Bülteni (Newswire)',
        url: 'https://www.rockstargames.com/newswire'
      }
    ],
    content: {
      lead: 'Rockstar Games tarafından geliştirilen Grand Theft Auto VI (GTA 6), 19 Kasım 2026 Perşembe günü PlayStation 5 ve Xbox Series X|S konsolları için resmi olarak çıkış yapıyor. Ön yükleme (pre-load), Türkiye çıkış saati ve lansman günü dikkat edilmesi gereken tüm detayları bir araya getirdik.',
      sections: [
        {
          id: 'gta-6-resmi-cikis-takvimi',
          heading: 'GTA 6 Ne Zaman ve Saat Kaçta Açılacak?',
          paragraphs: [
            'Rockstar Games resmi takvimine göre Grand Theft Auto VI, 19 Kasım 2026 Perşembe günü yerel saatle gece yarısı (00:00) itibarıyla bölgelere göre kademeli olarak erişime açılıyor.',
            'Dijital ön sipariş veren oyuncular için ön yükleme (pre-load) süreci 10 Kasım 2026 tarihinde başlatıldı. Oyunu çıkış dakikasında beklemek istemeyen konsol kullanıcılarının indirme işlemini lansman saatinden önce tamamlaması önerilir.'
          ],
          bullets: [
            'Resmi Çıkış Tarihi: 19 Kasım 2026 Perşembe',
            'Açılış Saati: Bölgesel yerel saatle 00:00 (Türkiye saati ile 19 Kasım 00:00)',
            'Ön Yükleme (Pre-Load) Başlangıcı: 10 Kasım 2026',
            'Çıkış Platformları: PlayStation 5 ve Xbox Series X|S'
          ],
          callout: {
            type: 'info',
            title: 'İlk Gün Güncellemesi (Day-One Patch)',
            message:
              'Ön yüklemeyi tamamlamış olsanız bile lansman saatine yakın küçük boyutlu bir ilk gün güncellemesi inebilir. Konsolunuzu "Dinlenme Modunda Otomatik İndir" açık şekilde bırakmanız önerilir.'
          }
        },
        {
          id: 'gta-6-platform-ve-surum-detaylari',
          heading: 'Hangi Platformlarda Yayınlanıyor? PS5 ve Xbox Series X|S',
          paragraphs: [
            'GTA 6 ilk aşamada yalnızca yeni nesil konsollar olan PlayStation 5 ve Xbox Series X|S için yayınlanıyor. PlayStation 4 ve Xbox One gibi önceki nesil konsollar desteklenmiyor.',
            'PC sürümü için Rockstar Games tarafından henüz resmi bir çıkış tarihi paylaşılmadı; stüdyonun önceki büyük yapımlarında olduğu gibi PC versiyonunun konsol lansmanından sonraki dönemde duyurulması bekleniyor.'
          ]
        },
        {
          id: 'vice-city-ve-leonida-dunyasi',
          heading: 'Leonida Eyaleti ve Vice City: Neler Bekleniyor?',
          paragraphs: [
            'Grand Theft Auto VI, oyuncuları Vice City merkezli kurgusal Leonida eyaletine götürüyor. Hikaye, Lucia ve ortağı etrafında şekillenen çok karakterli bir suç draması üzerine kurulu.',
            'Geniş bataklık bölgeleri, kıyı şeridi, yoğun şehir trafiği ve dinamik hava olaylarıyla serinin bugüne kadarki en büyük ve etkileşimli açık dünyalarından biri sunuluyor.'
          ]
        },
        {
          id: 'lansman-gunu-kontrol-listesi',
          heading: 'Lansman Günü Sorunsuz Giriş İçin Kontrol Listesi',
          paragraphs: [
            'Büyük oyun çıkışlarında mağaza ve sunucu yoğunluğu yaşanabildiği için aşağıdaki adımları önceden tamamlamak zaman kazandırır:'
          ],
          steps: [
            {
              title: '1. Adım: Depolama Alanını Kontrol Edin',
              description:
                'PS5 veya Xbox Series X|S dahili SSD diskinizde hem ana kurulum hem de ilk gün yaması için yeterli boş alan bulunduğundan emin olun.'
            },
            {
              title: '2. Adım: Sistem Yazılımını Güncelleyin',
              description:
                'Konsol sistem güncellemesinin en son sürümde olduğunu kontrol edin; eski sistem sürümleri çevrimiçi doğrulamayı geciktirebilir.'
            },
            {
              title: '3. Adım: Rockstar Social Club Bağlantısını Hazırlayın',
              description:
                'PlayStation Network veya Xbox hesabınızın Rockstar Games hesabıyla eşleştirilmiş olması ilerleme ve çevrimiçi özellikler için kolaylık sağlar.'
            }
          ]
        }
      ]
    },
    faqs: [
      {
        question: 'GTA 6 Türkiye’de saat kaçta oynanabilecek?',
        answer:
          'Dijital mağaza lansmanı yerel saatle 00:00 olarak planlandığı için Türkiye’deki oyuncular 19 Kasım 2026 gecesi saat 00:00 itibarıyla oyuna giriş yapabilir.'
      },
      {
        question: 'GTA 6 PS4 veya Xbox One’a çıkacak mı?',
        answer:
          'Hayır. Grand Theft Auto VI yalnızca PlayStation 5 ve Xbox Series X|S için geliştirilmiştir.'
      },
      {
        question: 'GTA 6 ön yükleme (pre-load) açıldı mı?',
        answer:
          'Evet, dijital ön sipariş sahipleri için ön yükleme 10 Kasım 2026 itibarıyla açılmıştır.'
      }
    ]
  },
  {
    id: 'post-gta6-pc-preload-2026',
    slug: 'gta-6-pc-ne-zaman-cikacak-ve-on-yukleme-nasil-yapilir',
    title: 'GTA 6 PC Ne Zaman Çıkacak? Ön Yükleme ve Konsol Hazırlık Rehberi',
    description:
      'GTA 6 PC sürümü hakkında resmi durum, PlayStation 5 ve Xbox Series X|S ön yükleme (pre-load) adımları ve konsol depolama hazırlığı.',
    categorySlug: 'oyun-donanim',
    authorId: 'author-1',
    publishedAt: '2026-11-17',
    updatedAt: '2026-11-17',
    readTime: '4 dk',
    featured: false,
    trending: true,
    coverImage:
      'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=1200&auto=format&fit=crop&q=80',
    tags: [
      'GTA 6',
      'GTA 6 PC',
      'GTA 6 Ön Yükleme',
      'PS5',
      'Xbox Series X',
      'Yeni Çıkan Oyunlar',
      'Rockstar Games'
    ],
    sources: [
      {
        title: 'Rockstar Games Resmi Grand Theft Auto VI Sayfası',
        url: 'https://www.rockstargames.com/VI'
      },
      {
        title: 'PlayStation Destek: Oyun Ön Yükleme Rehberi',
        url: 'https://www.playstation.com/tr-tr/support/'
      }
    ],
    content: {
      lead: 'GTA 6 konsol çıkışıyla birlikte en çok sorulan iki soru PC sürümünün ne zaman geleceği ve PS5 / Xbox Series X|S üzerinde ön yüklemenin nasıl başlatılacağı oluyor. Mevcut resmi durumu ve adım adım kurulum rehberini aşağıda bulabilirsiniz.',
      sections: [
        {
          id: 'gta-6-pc-durumu',
          heading: 'GTA 6 PC Sürümü Hakkında Resmi Durum',
          paragraphs: [
            'Rockstar Games, Grand Theft Auto VI için 19 Kasım 2026 çıkışını yalnızca PlayStation 5 ve Xbox Series X|S için duyurmuştur. PC sürümü için henüz resmi bir tarih açıklanmamıştır.',
            'Stüdyonun önceki büyük yapımlarında (GTA V ve Red Dead Redemption 2) izlediği stratejiye paralel olarak PC versiyonunun konsol lansmanı sonrasında duyurulup yayınlanması beklenmektedir. Resmi duyuru dışındaki sahte "PC indirme" bağlantılarına karşı dikkatli olunmalıdır.'
          ],
          callout: {
            type: 'warning',
            title: 'Sahte PC İndirme Linklerine Dikkat',
            message:
              'GTA 6 henüz PC için yayınlanmadığından internette "GTA 6 PC indir / crack" başlığıyla sunulan dosyalar zararlı yazılım riski taşır. Yalnızca Rockstar Games resmi kanallarını takip edin.'
          }
        },
        {
          id: 'ps5-ve-xbox-on-yukleme',
          heading: 'PS5 ve Xbox Series X|S Üzerinde Ön Yükleme (Pre-Load) Adımları',
          paragraphs: [
            '10 Kasım 2026 itibarıyla açılan ön yüklemeyi başlatmak için konsolunuzdan şu adımları izleyin:'
          ],
          steps: [
            {
              title: 'PlayStation 5 İçin Ön Yükleme',
              description:
                'Oyun Kütüphanesi > Koleksiyonunuz bölümüne girip Grand Theft Auto VI kartını seçin ve "İndir" butonuna basın. Otomatik indirmeyi açmak için Ayarlar > Kayıtlı Veriler ve Oyun/Uygulama Ayarları > Otomatik Güncellemeler yolunu kullanabilirsiniz.'
            },
            {
              title: 'Xbox Series X|S İçin Ön Yükleme',
              description:
                'Oyunlarım ve Uygulamalarım > Tam Kitaplık > Sahip Olunan Oyunlar sekmesinden GTA 6’yı seçip Yükle deyin. Ayrıca Xbox mobil uygulaması üzerinden konsolunuza uzaktan indirme komutu gönderebilirsiniz.'
            }
          ]
        }
      ]
    },
    faqs: [
      {
        question: 'GTA 6 Xbox Game Pass veya PS Plus’a ilk günden gelecek mi?',
        answer:
          'Hayır, GTA 6 çıkışında Game Pass veya PlayStation Plus kataloğunda yer almamaktadır; dijital mağazalardan veya kutulu sürüm olarak ayrı satın alınır.'
      },
      {
        question: 'Ön yükleme yaptıktan sonra çıkış saatinde tekrar indirme gerekir mi?',
        answer:
          'Oyunun ana dosyaları önceden iner; çıkış saatinde yalnızca lisans kilidinin açılması ve varsa küçük bir ilk gün güncellemesinin uygulanması gerekir.'
      }
    ]
  },
  {
    id: 'post-new-games-nov-2026',
    slug: 'kasim-2026-yeni-cikan-oyunlar-pc-ps5-xbox',
    title: 'Ekim – Kasım 2026 Yeni Çıkan Oyunlar: PC, PS5 ve Xbox Listesi',
    description:
      'Ekim ve Kasım 2026 döneminde çıkan en büyük yeni oyunlar: GTA 6, Call of Duty: Modern Warfare 4, Phantom Blade Zero, Gears of War: E-Day ve daha fazlası.',
    categorySlug: 'oyun-donanim',
    authorId: 'author-1',
    publishedAt: '2026-11-17',
    updatedAt: '2026-11-17',
    readTime: '6 dk',
    featured: true,
    trending: true,
    coverImage:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&auto=format&fit=crop&q=80',
    tags: [
      'Yeni Çıkan Oyunlar',
      '2026 Oyunları',
      'GTA 6',
      'Call of Duty Modern Warfare 4',
      'Phantom Blade Zero',
      'Gears of War E-Day'
    ],
    sources: [
      {
        title: 'Rockstar Games Resmi Sitesi',
        url: 'https://www.rockstargames.com/VI'
      },
      {
        title: 'Xbox Wire Resmi Duyuruları',
        url: 'https://news.xbox.com/'
      }
    ],
    content: {
      lead: '2026 sonbahar dönemi oyun dünyasının en yoğun çıkış takvimlerinden birine sahne oldu. GTA 6’nın Kasım lansmanının yanı sıra Ekim ve Kasım 2026’da PC, PlayStation 5 ve Xbox Series X|S için yayınlanan öne çıkan yeni oyunları tek listede topladık.',
      sections: [
        {
          id: 'kasim-2026-oyunlari',
          heading: 'Kasım 2026’da Çıkan Büyük Yapımlar',
          paragraphs: [
            'Kasım ayı takvimi büyük ölçüde Grand Theft Auto VI lansmanı etrafında şekillense de MMO ve simülasyon türlerinde dikkat çeken yapımlar oyuncularla buluştu:'
          ],
          bullets: [
            'Grand Theft Auto VI (GTA 6) — 19 Kasım 2026 (PS5, Xbox Series X|S): Vice City ve Leonida eyaletinde geçen yılın en büyük açık dünya oyunu.',
            'Project Motor Racing: World Endurance — 10 Kasım 2026 (PC, PS5, Xbox Series X|S): Dayanıklılık (endurance) pist yarışlarına odaklanan yeni nesil yarış simülasyonu.',
            'World of Warcraft: Forever — 4 Kasım 2026 (PC): Klasik Warcraft ruhunu yeni bölgeler ve modern sistemlerle birleştiren yeni dönem MMO sürümü.',
            'Godzilla: Destroy All Monsters Melee Remastered — 3 Kasım 2026 (PC, PS5, Xbox Series X|S): Yenilenmiş görseller ve çapraz platform çok oyunculu mod ile geri dönen arena dövüş oyunu.'
          ]
        },
        {
          id: 'ekim-2026-oyunlari',
          heading: 'Ekim 2026’da Yayınlanan Öne Çıkan Oyunlar',
          paragraphs: [
            'Ekim 2026, hem aksiyon-RPG hem de rekabetçi FPS tarafında oldukça güçlü oyunlara ev sahipliği yaptı:'
          ],
          bullets: [
            'Phantom Blade Zero — 29 Ekim 2026 (PC, PS5): Unreal Engine 5 ile geliştirilen hızlı tempolu karanlık dövüş sanatları aksiyon-RPG yapımı.',
            'Call of Duty: Modern Warfare 4 — 23 Ekim 2026 (PC, PS5, Xbox Series X|S): Yeni hikaye modu ve rekabetçi çok oyunculu haritalarla gelen serinin yeni halkası.',
            'Planet Zoo 2 — 13 Ekim 2026 (PC, PS5, Xbox Series X|S): Gelişmiş yönetim ve simülasyon mekanikleriyle devam oyunu.',
            'Gears of War: E-Day — 6 Ekim 2026 (PC, Xbox Series X|S): Emergence Day dönemini konu alan ve ilk günden Game Pass’e eklenen ön hikaye.',
            'Star Wars: Galactic Racer — 6 Ekim 2026 (PC, PS5, Xbox Series X|S): Yüksek hızlı bilim kurgu arcade yarış oyunu.',
            'Ace Combat 8: Wings of Theve — 2 Ekim 2026 (PC, PS5, Xbox Series X|S): Yeni hikaye senaryosu ve hava muharebesi modlarıyla serinin yeni oyunu.'
          ]
        },
        {
          id: 'hangi-oyun-kime-gore',
          heading: 'Platforma Göre Hızlı Seçim Önerisi',
          paragraphs: [
            'PC tarafında yüksek tempolu aksiyon ve rekabetçi nişancı arayanlar için Call of Duty: Modern Warfare 4 ve Phantom Blade Zero öne çıkarken, Xbox ve Game Pass aboneleri için Gears of War: E-Day güçlü bir seçenek sunuyor. Konsolda açık dünya deneyimi bekleyen oyuncuların odağında ise 19 Kasım itibarıyla GTA 6 bulunuyor.'
          ]
        }
      ]
    },
    faqs: [
      {
        question: 'Ekim–Kasım 2026’da Game Pass’e ilk günden gelen büyük oyun hangisi?',
        answer:
          'Gears of War: E-Day, 6 Ekim 2026 çıkış gününden itibaren PC ve Xbox Series X|S için Game Pass kütüphanesine eklenmiştir.'
      },
      {
        question: 'Bu oyunların PC performans ayarlarını nereden inceleyebilirim?',
        answer:
          'Oyun & Donanım kategorimizdeki Call of Duty: Modern Warfare 4 ve Phantom Blade Zero FPS/performans rehberlerinden adım adım optimizasyon ayarlarına ulaşabilirsiniz.'
      }
    ]
  },
  {
    id: 'post-cod-mw4-fps-2026',
    slug: 'call-of-duty-modern-warfare-4-fps-artirma-ve-grafik-ayarlari',
    title: 'Call of Duty: Modern Warfare 4 FPS Artırma ve En İyi Grafik Ayarları (PC)',
    description:
      '23 Ekim 2026’da çıkan Call of Duty: Modern Warfare 4 için PC’de FPS yükseltme, NVIDIA Reflex, DLSS/FSR ve rekabetçi net görüş ayarları.',
    categorySlug: 'oyun-donanim',
    authorId: 'author-1',
    publishedAt: '2026-11-17',
    updatedAt: '2026-11-17',
    readTime: '5 dk',
    featured: false,
    trending: true,
    coverImage:
      'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=1200&auto=format&fit=crop&q=80',
    tags: [
      'Call of Duty Modern Warfare 4',
      'MW4 FPS Artırma',
      'PC Performans',
      'NVIDIA Reflex',
      'Yeni Çıkan Oyunlar'
    ],
    sources: [
      {
        title: 'Call of Duty Resmi Destek Portalı',
        url: 'https://support.activision.com/'
      }
    ],
    content: {
      lead: '23 Ekim 2026’da yayınlanan Call of Duty: Modern Warfare 4 çok oyunculu modlarında akıcı nişan alma ve düşük gecikme için grafik ayarlarını doğru dengelemek kritik önem taşır. İşte görsel netliği bozmadan FPS’i artıran PC ayarları.',
      sections: [
        {
          id: 'mw4-ekran-ve-olcekleme',
          heading: '1. Ekran Modu ve Ölçekleme (Upscaling) Ayarları',
          paragraphs: [
            'Rekabetçi maçlarda giriş gecikmesini (input lag) en aza indirmek için ekran modunun mutlaka Tam Ekran Özel (Fullscreen Exclusive) seçili olması gerekir.'
          ],
          bullets: [
            'Görüntü Modu: Tam Ekran Özel (Fullscreen Exclusive)',
            'Ölçekleme / Keskinleştirme: NVIDIA DLSS (Kalite veya Dengeli) / AMD FSR 3 (Kalite) veya FidelityFX CAS',
            'NVIDIA Reflex Düşük Gecikme: Açık + Takviye (On + Boost)',
            'V-Sync (Oyun İçi ve Menü): Kapalı'
          ]
        },
        {
          id: 'mw4-yuksek-etkili-ayarlar',
          heading: '2. FPS’i En Çok Etkileyen Kalite Ayarları',
          paragraphs: [
            'Gölge çözünürlüğü, hacimsel sis ve ekran alanı yansımaları görsel katkısına kıyasla GPU yükünü en fazla artıran ayarlardır. Şu değerler net görüş ve yüksek FPS dengesi sağlar:'
          ],
          bullets: [
            'Doku Çözünürlüğü: VRAM kapasitenize göre Normal veya Yüksek',
            'Gölge Kalitesi ve Spot Gölge Kalitesi: Düşük (Low)',
            'Hacimsel Kalite (Volumetric Quality): Düşük',
            'Su Kalitesi ve Yansımalar: Kapalı / Düşük',
            'Hareket Bulanıklığı (World & Weapon Motion Blur) ve Film Greni: Kapalı (0)'
          ],
          callout: {
            type: 'tip',
            title: 'Shader Önbelleğini Tamamlayın',
            message:
              'Her sürücü veya oyun güncellemesi sonrası ana menüde "Gölgelendirici Ön Yüklemesi" (Shader Pre-loading) %100 bitmeden maça girmeyin; aksi halde ilk dakikalarda ciddi takılma (stutter) yaşarsınız.'
          }
        }
      ]
    },
    faqs: [
      {
        question: 'Modern Warfare 4’te FidelityFX CAS mı DLSS mi seçilmeli?',
        answer:
          '144 Hz ve üzeri yüksek FPS hedefliyorsanız DLSS Kalite modu daha yüksek kare hızı sunar; native çözünürlükte maksimum netlik istiyorsanız FidelityFX CAS (%50–70 keskinlik) tercih edebilirsiniz.'
      }
    ]
  },
  {
    id: 'post-phantom-blade-zero-2026',
    slug: 'phantom-blade-zero-baslangic-rehberi-ve-pc-performans-ayarlari',
    title: 'Phantom Blade Zero Başlangıç Rehberi ve PC Performans Ayarları',
    description:
      '29 Ekim 2026’da PC ve PS5 için çıkan Phantom Blade Zero’da dövüş mekanikleri, hayatta kalma ipuçları ve Unreal Engine 5 akıcı FPS ayarları.',
    categorySlug: 'oyun-donanim',
    authorId: 'author-1',
    publishedAt: '2026-11-17',
    updatedAt: '2026-11-17',
    readTime: '5 dk',
    featured: false,
    trending: false,
    coverImage:
      'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=1200&auto=format&fit=crop&q=80',
    tags: [
      'Phantom Blade Zero',
      'Yeni Çıkan Oyunlar',
      'Unreal Engine 5 FPS',
      'Aksiyon RPG',
      'PC Performans'
    ],
    sources: [
      {
        title: 'PlayStation Resmi Phantom Blade Zero Sayfası',
        url: 'https://www.playstation.com/'
      }
    ],
    content: {
      lead: '29 Ekim 2026’da PC ve PlayStation 5 için yayınlanan Phantom Blade Zero, yüksek tempolu dövüş koreografisi ve Unreal Engine 5 görselleriyle öne çıkıyor. İlk saatlerde zorlanmamak için temel dövüş ipuçlarını ve PC akıcılık ayarlarını derledik.',
      sections: [
        {
          id: 'pbz-temel-dovus',
          heading: 'Dövüş Sisteminde Dikkat Edilmesi Gereken 3 Kural',
          paragraphs: [
            'Phantom Blade Zero, klasik yavaş tempolu soulslike oyunlarından farklı olarak seri kombo ve zamanlamalı savuşturma (parry) üzerine kuruludur.'
          ],
          bullets: [
            'Savuşturma Zamanlaması: Düşman saldırısının hemen öncesinde blok tuşuna basmak duruş (posture) barını hızla kırar.',
            'Silah Değişimi (Phantom Edges): İki ana silah ve yardımcı ekipman arasında kombo ortasında geçiş yaparak düşman kalkanlarını aşabilirsiniz.',
            'Alan Kontrolü: Çoklu düşman gruplarında köşeye sıkışmamak için kaçınma (dodge) hareketini geriye değil yan açılara doğru kullanın.'
          ]
        },
        {
          id: 'pbz-pc-performans',
          heading: 'PC İçin Unreal Engine 5 Akıcılık Ayarları',
          paragraphs: [
            'Unreal Engine 5 tabanlı oyunlarda özellikle Global Illumination ve gölge ayarları kare süresini (frame time) doğrudan etkiler. Akıcı 60+ FPS için şu ayarları uygulayın:'
          ],
          bullets: [
            'Global Illumination: Orta (Medium) — Yüksek ile arasındaki görsel fark az, FPS kazancı yüksektir.',
            'Shadows (Gölgeler): Orta',
            'Upscaling: DLSS / FSR Kalite modu',
            'Arka Plan Uygulamaları: Tarayıcı ve kayıt yazılımlarının donanım hızlandırmasını kapatarak VRAM’i rahatlatın.'
          ]
        }
      ]
    },
    faqs: [
      {
        question: 'Phantom Blade Zero hangi platformlarda oynanabiliyor?',
        answer:
          'Oyun 29 Ekim 2026 itibarıyla PC ve PlayStation 5 platformlarında yayınlanmıştır.'
      }
    ]
  },
  {
    id: 'post-2026-11-epic-games-ucretsiz',
    slug: 'epic-games-ucretsiz-oyunlari-kasim-2026-mark-of-the-deep',
    title: 'Epic Games Ücretsiz Oyunları (Kasım 2026): Mark of the Deep ve Gelecek Haftanın Oyunları',
    description:
      'Epic Games Store 19–26 Kasım 2026 haftasının ücretsiz oyunu Mark of the Deep ile 26 Kasım–3 Aralık tarihlerinde ücretsiz olacak Bread & Fred ve Firestone detayları.',
    categorySlug: 'oyun-donanim',
    authorId: 'author-1',
    publishedAt: '2026-11-20',
    updatedAt: '2026-11-20',
    readTime: '4 dk',
    featured: true,
    trending: true,
    coverImage:
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&auto=format&fit=crop&q=80',
    tags: [
      'Epic Games',
      'Epic Games Ücretsiz Oyun',
      'Mark of the Deep',
      'Bread & Fred',
      'Ücretsiz PC Oyunları',
      'Kasım 2026'
    ],
    sources: [
      {
        title: 'Epic Games Store: Haftalık Ücretsiz Oyunlar',
        url: 'https://store.epicgames.com/tr/free-games'
      }
    ],
    content: {
      lead: 'Epic Games Store, her perşembe Türkiye saatiyle 19.00’da yenilenen haftalık ücretsiz oyun kampanyasını Kasım 2026’da da sürdürüyor. 19–26 Kasım haftasında Mark of the Deep ücretsiz olarak kütüphaneye eklenebilirken, gelecek haftanın oyunları da şimdiden açıklandı.',
      sections: [
        {
          id: 'bu-hafta-ucretsiz-oyun',
          heading: 'Bu Hafta Ücretsiz (19 – 26 Kasım 2026): Mark of the Deep',
          paragraphs: [
            'Korsan temalı bir dünyada geçen, Metroidvania ve Souls-like mekaniklerini izometrik aksiyonla harmanlayan Mark of the Deep, 26 Kasım 2026 saat 19.00’a kadar Epic Games Store üzerinden tamamen ücretsiz olarak alınabiliyor.',
            'Oyunu kampanya süresi içinde hesabınıza bir kez "Yükle" (satın alma ekranını 0 TL ile tamamla) adımıyla eklediğinizde, süresiz olarak kütüphanenizde kalır.'
          ],
          callout: {
            type: 'tip',
            title: 'Bilgisayarınıza İndirmeniz Şart Değil',
            message:
              'Ücretsiz oyunu hemen indirmenize gerek yoktur. Yalnızca Epic Games hesabınızla sipariş işlemini 0 TL olarak tamamlamanız oyuna kalıcı sahip olmanız için yeterlidir.'
          }
        },
        {
          id: 'gelecek-hafta-ucretsiz-oyunlar',
          heading: 'Gelecek Hafta Ücretsiz Olacaklar (26 Kasım – 3 Aralık 2026)',
          paragraphs: [
            'Epic Games Store takvimine göre 26 Kasım Perşembe saat 19.00 itibarıyla iki yeni yapım ücretsiz hale gelecek:'
          ],
          bullets: [
            'Bread & Fred: İki penguenin birbirine iple bağlı şekilde dağın zirvesine tırmanmaya çalıştığı, co-op odaklı eğlenceli ve zorlu platform oyunu.',
            'Firestone – Idle Clicker Online RPG: Çevrimiçi RPG ve otomatik ilerleme mekaniklerini birleştiren, kahraman toplama ve lonca savaşları sunan yapım.'
          ]
        },
        {
          id: 'epic-ucretsiz-oyun-alma-adimlari',
          heading: 'Epic Games Ücretsiz Oyunları Nasıl Alınır?',
          paragraphs: [
            'Daha önce hiç ücretsiz oyun almadıysanız şu adımları izleyebilirsiniz:'
          ],
          steps: [
            {
              title: '1. Adım: Epic Games Hesabına Giriş Yapın',
              description:
                'Tarayıcıdan store.epicgames.com/tr adresine veya Epic Games Launcher uygulamasına giriş yapın.'
            },
            {
              title: '2. Adım: Ücretsiz Oyunlar Bölümüne Gidin',
              description:
                'Ana sayfada aşağı kaydırarak "Ücretsiz Oyunlar" (Free Games) vitrininden Mark of the Deep kartına tıklayın.'
            },
            {
              title: '3. Adım: Siparişi 0 TL ile Tamamlayın',
              description:
                '"Yükle" (Get) butonuna basın, açılan ödeme özetinde tutarın 0,00 TL olduğunu doğrulayıp "Sipariş Ver" seçeneğine tıklayın.'
            }
          ]
        }
      ]
    },
    faqs: [
      {
        question: 'Epic Games ücretsiz oyunları ne zaman yenileniyor?',
        answer:
          'Haftalık ücretsiz oyunlar her Perşembe Türkiye saatiyle 19.00’da değişir. Yeni oyun açıldığında bir önceki haftanın oyunu ücretli hale döner.'
      },
      {
        question: 'Kütüphaneye eklediğim oyun sonradan silinir mi?',
        answer:
          'Hayır. Süresi içinde 0 TL ile siparişini tamamladığınız oyunlar hesabınıza kalıcı olarak tanımlanır.'
      }
    ]
  },
  {
    id: 'post-2026-11-valorant-van-9001-9003',
    slug: 'valorant-van-9001-ve-van-9003-hatasi-cozumu-secure-boot',
    title: 'Valorant VAN 9001 ve VAN 9003 Hatası Kesin Çözümü (Secure Boot ve TPM 2.0)',
    description:
      'Windows 11 ve Windows 10’da Valorant açılışında çıkan VAN 9001 (TPM 2.0) ve VAN 9003 (Secure Boot) hatalarını BIOS üzerinden güvenli şekilde çözme rehberi.',
    categorySlug: 'oyun-donanim',
    authorId: 'author-1',
    publishedAt: '2026-11-20',
    updatedAt: '2026-11-20',
    readTime: '6 dk',
    featured: true,
    trending: true,
    coverImage:
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&auto=format&fit=crop&q=80',
    tags: [
      'Valorant',
      'VAN 9001',
      'VAN 9003',
      'Secure Boot',
      'TPM 2.0',
      'Riot Vanguard',
      'Hata Çözümü'
    ],
    sources: [
      {
        title: 'Riot Games Destek: VAN 9001 ve VAN 9003 Hata Kodları',
        url: 'https://support-valorant.riotgames.com/'
      }
    ],
    content: {
      lead: 'Riot Vanguard anti-hile sistemi, sistem bütünlüğünü doğrulamak için anakart düzeyinde Güvenli Önyükleme (Secure Boot) ve TPM 2.0 özelliklerinin açık olmasını şart koşar. Bu iki ayardan biri kapalı veya yanlış yapılandırılmışsa Valorant açılırken VAN 9001 ya da VAN 9003 hatasıyla kapanır.',
      sections: [
        {
          id: 'van-9001-9003-farki',
          heading: 'VAN 9001 ile VAN 9003 Arasındaki Fark Nedir?',
          paragraphs: [
            'İki hata kodu da BIOS güvenlik ayarlarıyla ilgilidir ancak işaret ettikleri bileşen farklıdır:'
          ],
          bullets: [
            'VAN 9001: Sistemde TPM 2.0 (Trusted Platform Module) devre dışı veya algılanamıyor demektir.',
            'VAN 9003: Secure Boot (Güvenli Önyükleme) kapalı veya UEFI modunda doğru etkinleştirilmemiş demektir.'
          ]
        },
        {
          id: 'mevcut-durum-kontrolu',
          heading: '1. Adım: BIOS Modu ve TPM Durumunu Windows’tan Kontrol Edin',
          paragraphs: [
            'BIOS’a girmeden önce bilgisayarınızın şu an hangi modda çalıştığını kontrol etmek olası bir açılış sorununu önler:'
          ],
          steps: [
            {
              title: 'msinfo32 ile UEFI ve Secure Boot Kontrolü',
              description:
                'Windows + R tuşlarına basın, "msinfo32" yazıp Enter’a basın. "BIOS Modu" karşısında "UEFI", "Güvenli Önyükleme Durumu" karşısında "Açık" yazmalıdır.'
            },
            {
              title: 'tpm.msc ile TPM 2.0 Kontrolü',
              description:
                'Windows + R tuşlarına basıp "tpm.msc" yazın. Sağ altta "Belirtim Sürümü" değerinin 2.0 göründüğünden emin olun.'
            }
          ],
          callout: {
            type: 'warning',
            title: 'BIOS Modu "Eski (Legacy)" Yazıyorsa Dikkat!',
            message:
              'msinfo32 ekranında BIOS Modu "Eski (Legacy)" görünüyorsa diskiniz MBR biçimindedir. Bu durumda CSM’yi kapatıp Secure Boot açarsanız Windows açılmayabilir. Önce Windows’un yerleşik "mbr2gpt" aracıyla diski GPT’ye dönüştürmeniz veya yedek alıp UEFI kurulum yapmanız gerekir.'
          }
        },
        {
          id: 'bios-secure-boot-tpm-acma',
          heading: '2. Adım: BIOS Üzerinden Secure Boot ve TPM 2.0 Açma',
          paragraphs: [
            'BIOS Modunuz UEFI ise aşağıdaki adımları izleyerek VAN 9001 ve VAN 9003 hatalarını kalıcı olarak çözebilirsiniz:'
          ],
          steps: [
            {
              title: '1. Adım: BIOS Ekranına Girin',
              description:
                'Bilgisayarı yeniden başlatın ve açılış logosu gelirken anakartınıza göre Delete, F2, F10 veya F12 tuşuna art arda basın.'
            },
            {
              title: '2. Adım: TPM 2.0 Ayarını Etkinleştirin',
              description:
                'Security veya Advanced sekmesine gidin. Intel işlemcilerde "Intel PTT" (Platform Trust Technology), AMD işlemcilerde "AMD fTPM switch" veya "AMD CPU fTPM" seçeneğini Enabled yapın.'
            },
            {
              title: '3. Adım: CSM (Legacy Boot) Desteğini Kapatın',
              description:
                'Boot sekmesinde "CSM Support" (Compatibility Support Module) açıksa Disabled konumuna getirin; Secure Boot yalnızca saf UEFI modunda çalışır.'
            },
            {
              title: '4. Adım: Secure Boot’u Etkinleştirin',
              description:
                'Boot veya Security sekmesindeki "Secure Boot" ayarını Enabled yapın. Seçenek gri görünüyorsa veya "Setup Mode" yazıyorsa "Restore Factory Keys" (Fabrika Anahtarlarını Yükle) seçeneğini uygulayıp kaydedin.'
            },
            {
              title: '5. Adım: Kaydedip Çıkın',
              description:
                'F10 tuşuna basıp değişiklikleri kaydedin. Windows açıldıktan sonra msinfo32 ve tpm.msc üzerinden durumun "Açık / 2.0" olduğunu doğrulayıp Valorant’ı başlatın.'
            }
          ]
        }
      ]
    },
    faqs: [
      {
        question: 'Secure Boot açtıktan sonra PC sürekli BIOS’a dönüyor, ne yapmalıyım?',
        answer:
          'Bu durum diskinizin GPT yerine MBR bölüm düzeninde olmasından kaynaklanır. BIOS’ta CSM’yi tekrar açarak Windows’a dönebilir, ardından diski GPT’ye çevirdikten sonra Secure Boot’u etkinleştirebilirsiniz.'
      },
      {
        question: 'Windows 10 kullanıyorum, yine de VAN 9003 hatası alır mıyım?',
        answer:
          'Riot Vanguard güncellemeleriyle birlikte birçok donanım ve hesap yapılandırmasında Windows 10 kullanıcılarından da Secure Boot veya HVCI (Bellek Bütünlüğü) açık olması istenebilmektedir.'
      }
    ]
  },
  {
    id: 'post-2026-11-valorant-van-128-vgc',
    slug: 'valorant-van-128-van-84-vgc-servis-hatasi-cozumu',
    title: 'Valorant VAN 128, VAN 84 ve VGC Servis Başlatılamadı Hatası Nasıl Çözülür?',
    description:
      'Valorant oynarken veya oyuna girerken karşılaşılan VAN 128, VAN 84, VAN -81 bağlantı ve vgc servisi başlatılamadı hataları için adım adım çözüm yöntemleri.',
    categorySlug: 'oyun-donanim',
    authorId: 'author-1',
    publishedAt: '2026-11-20',
    updatedAt: '2026-11-20',
    readTime: '5 dk',
    coverImage:
      'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=1200&auto=format&fit=crop&q=80',
    tags: [
      'Valorant',
      'VAN 128',
      'VAN 84',
      'VGC Servisi',
      'Riot Vanguard',
      'Valorant Hata Çözümü'
    ],
    sources: [
      {
        title: 'Riot Games Destek: Vanguard Hata Kodları ve Çözümleri',
        url: 'https://support-valorant.riotgames.com/'
      }
    ],
    content: {
      lead: 'Valorant’ta VAN 128, VAN 84 veya "VGC servisi başlatılamadı" gibi hatalar genellikle Riot Vanguard arka plan hizmetinin Windows tarafından durdurulmasından, test imzalama modunun açık kalmasından ya da üçüncü parti güvenlik yazılımlarının engellemesinden kaynaklanır.',
      sections: [
        {
          id: 'vgc-servisini-otomatik-yapma',
          heading: '1. Yöntem: Hizmetler (services.msc) Üzerinden VGC Servisini Açma',
          paragraphs: [
            'Vanguard çekirdek servisi (vgc) kapalıysa oyun istemciyle bağlantı kuramaz. Servisi otomatik başlangıca almak çoğu vakada sorunu hemen çözer:'
          ],
          steps: [
            {
              title: '1. Adım: Hizmetler Penceresini Açın',
              description:
                'Windows + R tuşlarına basın, "services.msc" yazıp Enter’a basın.'
            },
            {
              title: '2. Adım: "vgc" Hizmetini Bulun',
              description:
                'Listede aşağı kaydırarak "vgc" satırını bulun ve üzerine sağ tıklayıp "Özellikler" deyin.'
            },
            {
              title: '3. Adım: Başlangıç Türünü Otomatik Yapın',
              description:
                'Başlangıç türü seçeneğini "Otomatik" (Automatic) olarak değiştirin, ardından "Başlat" butonuna tıklayıp Uygula > Tamam deyin.'
            }
          ]
        },
        {
          id: 'van-128-test-signing-komutu',
          heading: '2. Yöntem: VAN 128 İçin Test İmzalama (Test Signing) Modunu Kapatma',
          paragraphs: [
            'VAN 128 hatası, Windows’un "Test Modu"nda çalışması veya sürücü imza zorlamasının devre dışı bırakılması nedeniyle ortaya çıkar. Bunu kapatmak için:'
          ],
          bullets: [
            'Başlat menüsüne "cmd" yazın, Komut İstemi’ne sağ tıklayıp "Yönetici olarak çalıştır" deyin.',
            'Sırasıyla şu iki komutu girip Enter’a basın: bcdedit /set testsigning off ve bcdedit /set nointegritychecks off',
            'İşlem başarılı mesajını gördükten sonra bilgisayarı yeniden başlatın.'
          ],
          callout: {
            type: 'info',
            title: 'Güvenlik Yazılımı Çakışmaları',
            message:
              'Bazı üçüncü parti antivirüs programları veya sistem hızlandırma araçları vgc.exe ve Riot Vanguard sürücüsünü (vgk.sys) engelleyebilir. Antivirüs istisnalarına Riot Games ve Riot Vanguard klasörlerini eklemeyi deneyin.'
          }
        },
        {
          id: 'vanguard-temiz-kurulum',
          heading: '3. Yöntem: Riot Vanguard’ı Kaldırıp Yeniden Kurma',
          paragraphs: [
            'Güncelleme sırasında bozulan Vanguard dosyalarını temizlemek için Windows Ayarlar > Uygulamalar > Yüklü Uygulamalar bölümünden "Riot Vanguard"ı kaldırın. Ardından bilgisayarı yeniden başlatıp Riot Client’ı açtığınızda Vanguard otomatik olarak temiz biçimde yeniden indirilecektir.'
          ]
        }
      ]
    },
    faqs: [
      {
        question: 'vgc servisi "Başlat" dediğimde Hata 1 veya Hata 1053 veriyor, ne yapmalıyım?',
        answer:
          'Bu durum genellikle bozuk Vanguard kurulumu veya güncel olmayan Windows sürücülerinden kaynaklanır. Riot Vanguard’ı kaldırıp bilgisayarı yeniden başlattıktan sonra Riot Client üzerinden yeniden kurun.'
      },
      {
        question: 'VAN 84 hatası internetimden mi kaynaklanır?',
        answer:
          'VAN 84 çoğunlukla sunucu-istemci bağlantı kesintisi veya Vanguard servisinin geç yanıt vermesiyle ilgilidir. Modemi yeniden başlatmak, DNS’i 1.1.1.1 / 8.8.8.8 yapmak ve vgc servisini kontrol etmek sorunu giderir.'
      }
    ]
  },
  {
    id: 'post-2026-11-aralik-2026-oyunlar',
    slug: 'aralik-2026-yeni-cikacak-oyunlar-pc-ps5-xbox',
    title: 'Aralık 2026 Yeni Çıkacak Oyunlar: Path of Exile 2 (1.0), Dawn of War IV ve Öne Çıkanlar',
    description:
      'Aralık 2026’da PC, PS5, Xbox Series X|S ve Switch için çıkacak en önemli oyunlar: Path of Exile 2 tam sürüm, Warhammer 40,000: Dawn of War IV ve dahası.',
    categorySlug: 'oyun-donanim',
    authorId: 'author-1',
    publishedAt: '2026-11-20',
    updatedAt: '2026-11-20',
    readTime: '5 dk',
    coverImage:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&auto=format&fit=crop&q=80',
    tags: [
      'Aralık 2026 Oyunları',
      'Yeni Çıkacak Oyunlar',
      'Path of Exile 2',
      'Dawn of War IV',
      'PC Oyunları',
      'PS5'
    ],
    sources: [
      {
        title: 'PC Gamer: 2026 Oyun Çıkış Takvimi',
        url: 'https://www.pcgamer.com/'
      }
    ],
    content: {
      lead: 'Kasım 2026’da Grand Theft Auto VI ve World of Warcraft: Forever gibi dev yapımların çıkışının ardından, yılın son ayı olan Aralık 2026 da özellikle ARPG ve strateji tutkunları için büyük sürprizlerle geliyor. İşte Aralık 2026’da radara almanız gereken öne çıkan oyunlar.',
      sections: [
        {
          id: 'aralik-2026-ana-oyunlar',
          heading: 'Aralık 2026’nın En Çok Beklenen Çıkışları',
          paragraphs: [
            'Yıl sonu döneminde büyük stüdyoların yanı sıra tam sürüme (1.0) geçiş yapan dev projeler dikkat çekiyor:'
          ],
          bullets: [
            'Path of Exile 2 (1.0 Tam Sürüm) — PC, PS5, Xbox Series X|S: Grinding Gear Games’in aksiyon-RPG oyunu, erken erişim sürecinin ardından Aralık ayında tam 1.0 sürümüyle yeni sınıflar, endgame güncellemeleri ve dengelemelerle oyuncularla buluşuyor.',
            'Warhammer 40,000: Dawn of War IV — PC: Bilim kurgu gerçek zamanlı strateji (RTS) türünün sevilen serisi, yeni nesil büyük ölçekli savaşlar ve hikaye seferleriyle PC’ye dönüyor.',
            'Rayman Legends Retold — PC, PS5, Xbox Series X|S, Nintendo: Ubisoft’un sevilen platform klasiğinin yenilenmiş sürümü tüm güncel platformlara geliyor.',
            'Professor Layton and the New World of Steam — Nintendo Switch: Bulmaca ve macera serisinin steampunk temalı yeni bölümü.',
            'Acts of Blood — PC ve Konsollar: Yakın dövüş mekanikleriyle öne çıkan yüksek tempolu aksiyon oyunu.',
            'Hela: of Mice & Magic — PC ve Konsollar: Eşli (co-op) oynanışa odaklanan atmosferik bağımsız macera oyunu.'
          ]
        },
        {
          id: 'kasim-ozeti-ve-sistem-hazirligi',
          heading: 'Kasım 2026’yı Kaçıranlar İçin Kısa Hatırlatma',
          paragraphs: [
            'Kasım ayında çıkan yapımları henüz incelemediyseniz; 19 Kasım’da konsollara çıkış yapan GTA 6’nın yanı sıra PC tarafında 4 Kasım’da açılan World of Warcraft: Forever ve simülasyon yarış severler için Project Motor Racing: World Endurance öne çıkan başlıklardı.',
            'Yeni çıkacak PC oyunları öncesinde ekran kartı sürücülerinizi güncel tutmayı ve SSD’nizde en az 80–100 GB boş alan bırakmayı unutmayın.'
          ],
          callout: {
            type: 'tip',
            title: 'İndirme Süresini Hesaplayın',
            message:
              'Büyük boyutlu oyunları indirmeden önce internet hızınıza göre tahmini indirme süresini öğrenmek için sitemizdeki İnternet İndirme Süresi Hesaplama aracını kullanabilirsiniz.'
          }
        }
      ]
    },
    faqs: [
      {
        question: 'Path of Exile 2 tam sürüm (1.0) oynaması ücretsiz mi olacak?',
        answer:
          'Grinding Gear Games, Path of Exile 2’nin 1.0 tam sürümle birlikte oynaması ücretsiz (free-to-play) modelle yayınlanacağını açıklamıştır.'
      },
      {
        question: 'Warhammer 40,000: Dawn of War IV konsollara çıkacak mı?',
        answer:
          'Mevcut duyurulara göre Dawn of War IV öncelikli olarak PC platformuna odaklanmaktadır.'
      }
    ]
  }
];
