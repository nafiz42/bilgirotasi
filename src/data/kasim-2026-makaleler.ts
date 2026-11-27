import { Post } from '@/types';

/**
 * Kasım 2026 Güncel Rehber Makaleleri
 * Yazar: Bilgi Rotası (author-1)
 */
export const kasim2026Makaleler: Post[] = [
  {
    id: 'post-2026-11-adli-sicil',
    slug: 'e-devlet-adli-sicil-kaydi-sabika-kaydi-alma-rehberi',
    title: 'e-Devlet Adli Sicil Kaydı (Sabıka Kaydı) Nasıl Alınır? Barkodlu Belge Rehberi',
    description:
      'İşe giriş, vize, ehliyet ve resmi başvurular için e-Devlet üzerinden Adli Sicil Kaydı (sabıka kaydı) alma, kurum türü seçimi ve barkodlu PDF indirme adımları.',
    categorySlug: 'e-devlet-basvurular',
    authorId: 'author-1',
    publishedAt: '2026-11-20',
    updatedAt: '2026-11-20',
    readTime: '4 dk',
    featured: true,
    trending: true,
    coverImage: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=1200&auto=format&fit=crop&q=80',
    tags: ['e-Devlet', 'Adli Sicil Kaydı', 'Sabıka Kaydı', 'Barkodlu Belge', 'Adalet Bakanlığı'],
    sources: [
      {
        title: 'e-Devlet Kapısı: Adli Sicil Kaydı Sorgulama',
        url: 'https://www.turkiye.gov.tr/adli-sicil-kaydi'
      },
      {
        title: 'Adalet Bakanlığı Adli Sicil ve İstatistik Genel Müdürlüğü',
        url: 'https://adlisicil.adalet.gov.tr/'
      }
    ],
    content: {
      lead: 'İşe giriş süreçlerinden ehliyet yenilemeye, vize başvurularından okul kayıtlarına kadar pek çok işlemde adli sicil kaydı (sabıka kaydı) istenir. Adliyeye gitmeye gerek kalmadan e-Devlet Kapısı üzerinden birkaç dakikada resmi ve barkodlu adli sicil belgesi oluşturabilirsiniz.',
      sections: [
        {
          id: 'adli-sicil-alma-adimlari',
          heading: 'e-Devlet Üzerinden Adli Sicil Kaydı Nasıl Alınır?',
          paragraphs: [
            'Adalet Bakanlığı tarafından sunulan bu hizmet tamamen ücretsizdir ve günün her saatinde kullanılabilir. Oluşturulan barkodlu PDF belgesi, fiziki ıslak imzalı belge ile aynı hukuki geçerliliğe sahiptir.'
          ],
          steps: [
            {
              title: '1. Adım: e-Devlet Kapısına Giriş Yapın',
              description:
                'turkiye.gov.tr adresine veya e-Devlet mobil uygulamasına T.C. kimlik numaranız ve şifrenizle giriş yapın.'
            },
            {
              title: '2. Adım: Hizmeti Arayın',
              description:
                'Arama çubuğuna "Adli Sicil Kaydı Sorgulama" yazın ve Adalet Bakanlığı altında listelenen hizmete tıklayın.'
            },
            {
              title: '3. Adım: Bilgilendirme Metnini Onaylayın',
              description:
                'Ekrana gelen bilgilendirme yazısını okuyup "Yukarıdaki bilgilendirme yazısını okudum" kutucuğunu işaretleyin ve "Devam Et" butonuna basın.'
            },
            {
              title: '4. Adım: Kurum Türü ve Veriliş Nedenini Seçin',
              description:
                'Belgenin hangi amaçla kullanılacağını (Resmi, Özel veya Yabancı Ülke) ve veriliş nedenini (örneğin İşe Giriş, Ehliyet, Vize) doğru şekilde seçin.'
            },
            {
              title: '5. Adım: Belgeyi Oluşturun ve İndirin',
              description:
                '"Sorgula" butonuna tıkladıktan sonra sağ üstteki "Dosyayı İndir" seçeneğiyle barkodlu PDF belgesini cihazınıza kaydedin.'
            }
          ],
          callout: {
            type: 'warning',
            title: 'Kurum Türü Seçimine Dikkat',
            message:
              'Özel bir şirkete iş başvurusu yapıyorsanız "Özel", devlet kurumuna başvuruyorsanız "Resmi" seçeneğini işaretleyin. Yanlış kurum türü seçilen belgeler bazı insan kaynakları birimlerince kabul edilmeyebilir.'
          }
        },
        {
          id: 'gunluk-sinir-ve-yabanci-dil',
          heading: 'Yabancı Dil Seçeneği ve Günlük Sorgulama Sınırı',
          paragraphs: [
            'Vize veya yurt dışı eğitim başvurularında belgeyi İngilizce, Almanca, Fransızca gibi desteklenen dillerde de oluşturabilirsiniz. Bunun için "Belgenin Neden Verileceği" adımında "Yabancı Ülke" seçeneğini işaretlemeniz gerekir.',
            'Güvenlik ve sistem sağlığı amacıyla aynı gün içinde oluşturulabilecek barkodlu belge sayısında belirli bir kota bulunur. Hatalı seçim yapmamak için indirmeden önce kurum bilgilerini kontrol edin.'
          ],
          bullets: [
            'Barkodlu belgeyi e-Devlet "Belge Doğrulama" ekranından T.C. kimlik numarası ve barkod koduyla saniyeler içinde teyit edebilirsiniz.',
            'Yurt dışında resmi makamlara sunulacak belgelerde Apostil şerhi gerekip gerekmediğini ilgili konsolosluktan kontrol edin.'
          ]
        }
      ]
    },
    faqs: [
      {
        question: 'e-Devlet’ten alınan adli sicil kaydı ne kadar süre geçerlidir?',
        answer:
          'Belgenin üzerinde oluşturulma tarihi yer alır. Çoğu kurum ve işveren son 1 ay veya son 3 ay içinde alınmış güncel belge talep eder; kesin süre talepte bulunan kurumun kurallarına bağlıdır.'
      },
      {
        question: 'Adli sicil kaydı alırken ücret ödeniyor mu?',
        answer:
          'Hayır. e-Devlet üzerinden yapılan adli sicil kaydı sorgulama ve barkodlu PDF indirme işlemleri tamamen ücretsizdir.'
      }
    ]
  },
  {
    id: 'post-2026-11-iphone-depolama',
    slug: 'iphone-depolama-alani-acma-sistem-verileri-temizligi',
    title: 'iPhone Depolama Alanı Açma: "Sistem Verileri" Temizliği ve iCloud Ayarları',
    description:
      'iPhone’da "Depolama Alanı Neredeyse Dolu" uyarısı alanlar için Sistem Verileri (Diğer) alanını azaltma, Safari önbelleği silme ve fotoğraf optimizasyonu rehberi.',
    categorySlug: 'teknoloji-mobil',
    authorId: 'author-1',
    publishedAt: '2026-11-20',
    updatedAt: '2026-11-20',
    readTime: '5 dk',
    featured: true,
    coverImage: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=1200&auto=format&fit=crop&q=80',
    tags: ['iPhone', 'iOS', 'Depolama Alanı', 'Sistem Verileri', 'iCloud', 'Telefon Hızlandırma'],
    sources: [
      {
        title: 'Apple Destek: iPhone ve iPad saklama alanını denetleme',
        url: 'https://support.apple.com/tr-tr/108429'
      },
      {
        title: 'Apple Destek: iCloud Fotoğrafları ile alan yönetimi',
        url: 'https://support.apple.com/tr-tr/108782'
      }
    ],
    content: {
      lead: 'iPhone kullanırken en sık karşılaşılan sorunlardan biri fotoğraf ve uygulamaların yanı sıra "Sistem Verileri" bölümünün onlarca gigabayt yer kaplamasıdır. Veri kaybetmeden iPhone hafızasını güvenli şekilde rahatlatmak için aşağıdaki adımları sırayla uygulayabilirsiniz.',
      sections: [
        {
          id: 'iphone-depolama-analizi',
          heading: '1. Adım: Hangi Uygulamanın Yer Kapladığını Görün',
          paragraphs: [
            'Rastgele uygulama silmeden önce Ayarlar > Genel > iPhone Saklama Alanı menüsüne girin. Grafik çubuğunun yüklenmesi birkaç saniye sürebilir.',
            'Burada en üstte listelenen uygulamalar en çok yer kaplayanlardır. Özellikle mesajlaşma uygulamaları (WhatsApp, Telegram) ve sosyal medya önbellekleri listenin başında yer alır.'
          ]
        },
        {
          id: 'sistem-verileri-azaltma',
          heading: '2. Adım: "Sistem Verileri" ve Uygulama Önbelleklerini Temizleme',
          paragraphs: [
            'Sistem Verileri; Safari önbelleği, akış medyası kalıntıları, Siri sesleri ve geçici sistem günlüklerinden oluşur. Tek bir tuşla tamamen sıfırlanmasa da boyutunu ciddi oranda düşürebilirsiniz.'
          ],
          steps: [
            {
              title: 'Safari Geçmişi ve Web Sitesi Verilerini Silin',
              description:
                'Ayarlar > Uygulamalar > Safari (veya Ayarlar > Safari) yolunu izleyip "Geçmişi ve Web Sitesi Verilerini Sil" seçeneğine dokunun.'
            },
            {
              title: 'Kullanılmayan Uygulamaları Boşaltın (Offload)',
              description:
                'iPhone Saklama Alanı menüsünde nadir kullandığınız büyük uygulamaların üzerine dokunup "Uygulamayı Boşalt" deyin. Belgeleriniz ve verileriniz korunurken uygulamanın kendi boyutu silinir.'
            },
            {
              title: 'WhatsApp Medya ve Önbelleğini Yönetin',
              description:
                'WhatsApp içinde Ayarlar > Depolama ve Veriler > Depolamayı Yönet bölümüne girerek 5 MB’tan büyük videoları ve çok kez iletilmiş gereksiz dosyaları temizleyin.'
            },
            {
              title: 'Mesaj Saklama Süresini Kısaltın',
              description:
                'Ayarlar > Mesajlar > Mesajları Tut bölümünü "Süresiz" yerine "1 Yıl" veya "30 Gün" olarak değiştirmek eski SMS/iMessage eklerini otomatik temizler.'
            }
          ],
          callout: {
            type: 'tip',
            title: 'Fotoğrafları Silmeden Yer Açın',
            message:
              'iCloud alanınız varsa Ayarlar > [Adınız] > iCloud > Fotoğraflar menüsünden "iPhone’da En İyi Saklama" seçeneğini açın. Tam çözünürlüklü dosyalar iCloud’da tutulurken cihazda yalnızca küçük önizlemeler kalır.'
          }
        },
        {
          id: 'yeniden-baslatma-ve-son-silinenler',
          heading: '3. Adım: "Son Silinenler" Albümünü Boşaltın',
          paragraphs: [
            'Fotoğraflar veya Dosyalar uygulamasından sildiğiniz öğeler 30 gün boyunca "Son Silinenler" klasöründe bekler ve hafızada yer kaplamaya devam eder.',
            'Fotoğraflar > Albümler > Son Silinenler klasörüne girip gereksiz öğeleri kalıcı olarak sildikten sonra iPhone’u yeniden başlatmak, geçici sistem önbelleklerinin de temizlenmesine yardımcı olur.'
          ]
        }
      ]
    },
    faqs: [
      {
        question: 'Uygulamayı Boşalt (Offload) seçeneği verilerimi siler mi?',
        answer:
          'Hayır. Uygulamanın kendisini cihazdan kaldırır ancak giriş bilgileriniz, ayarlarınız ve belgeleriniz korunur. Uygulamayı yeniden indirdiğinizde kaldığınız yerden devam edersiniz.'
      },
      {
        question: 'Sistem Verileri neden sürekli artıyor?',
        answer:
          'Tarayıcı önbellekleri, sosyal medya ve video uygulamalarının indirdiği geçici akış dosyaları ile iOS güncelleme kalıntıları zamanla Sistem Verileri altında birikir.'
      }
    ]
  },
  {
    id: 'post-2026-11-osym-ais',
    slug: 'osym-ais-sifre-yenileme-ve-e-devlet-ile-giris-rehberi',
    title: 'ÖSYM AİS Şifre Yenileme ve e-Devlet ile Giriş Nasıl Yapılır?',
    description:
      'YKS, KPSS, ALES ve DGS başvuruları öncesinde ÖSYM Aday İşlemleri Sistemi (AİS) şifre sıfırlama, e-Devlet ile kayıt/giriş ve fotoğraf güncelleme adımları.',
    categorySlug: 'egitim-sinavlar',
    authorId: 'author-1',
    publishedAt: '2026-11-20',
    updatedAt: '2026-11-20',
    readTime: '4 dk',
    trending: true,
    coverImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&auto=format&fit=crop&q=80',
    tags: ['ÖSYM', 'AİS', 'Şifre Yenileme', 'e-Devlet', 'YKS', 'KPSS'],
    sources: [
      {
        title: 'ÖSYM Aday İşlemleri Sistemi (AİS)',
        url: 'https://ais.osym.gov.tr/'
      },
      {
        title: 'ÖSYM Resmi İnternet Sitesi',
        url: 'https://www.osym.gov.tr/'
      }
    ],
    content: {
      lead: 'Sınav başvurusu yapmak, sınav giriş belgesini indirmek veya sonuçları görüntülemek için ÖSYM Aday İşlemleri Sistemi’ne (AİS) erişmeniz gerekir. AİS şifrenizi unuttuysanız başvuru merkezine gitmeden de şifrenizi yenileyebilir ya da e-Devlet ile doğrudan giriş yapabilirsiniz.',
      sections: [
        {
          id: 'edevlet-ile-ais-giris',
          heading: '1. Yöntem: Şifresiz Olarak e-Devlet ile AİS’e Giriş',
          paragraphs: [
            'ÖSYM, adayların şifre hatırlama sorunu yaşamaması için e-Devlet entegrasyonu sunar. AİS şifrenizi bilmeseniz bile e-Devlet şifrenizle tüm sınav işlemlerini yapabilirsiniz.'
          ],
          steps: [
            {
              title: '1. Adım: AİS Sayfasını Açın',
              description: 'Tarayıcınızdan ais.osym.gov.tr adresine veya ÖSYM AİS mobil uygulamasına girin.'
            },
            {
              title: '2. Adım: e-Devlet ile Giriş Butonuna Tıklayın',
              description: 'Sağ üstteki "Giriş" bölümünden "e-Devlet ile Giriş" seçeneğini seçin.'
            },
            {
              title: '3. Adım: Kimlik Doğrulamasını Tamamlayın',
              description: 'T.C. kimlik numaranız ve e-Devlet şifrenizle oturum açtığınızda otomatik olarak ÖSYM aday profilinize yönlendirilirsiniz.'
            }
          ],
          callout: {
            type: 'info',
            title: 'İlk Kez ÖSYM Adayı Olacaklar İçin',
            message:
              'Daha önce hiçbir ÖSYM sınavına başvurmadıysanız ve sistemde güncel biyometrik fotoğrafınız (veya T.C. kimlik kartı fotoğraf entegrasyonunuz) yoksa, e-Devlet ile kayıt olamama durumunda bir ÖSYM Başvuru Merkezinden ilk kaydı yaptırmanız gerekebilir.'
          }
        },
        {
          id: 'ais-sifre-yenileme',
          heading: '2. Yöntem: AİS Şifresini Sıfırlama',
          paragraphs: [
            'AİS giriş ekranındaki "Şifremi Unuttum" bağlantısını kullanarak güvenlik sorunuzla yeni şifre belirleyebilirsiniz. Güvenlik sorusunun cevabını da unuttuysanız yukarıdaki e-Devlet yöntemiyle sisteme girip Profilim > Şifre Değiştir menüsünden yeni bir AİS şifresi tanımlayabilirsiniz.'
          ],
          bullets: [
            'Sınav başvuru günlerinin son saatlerinde sistemde yoğunluk yaşanabileceğinden giriş ve fotoğraf kontrollerinizi birkaç gün önceden yapın.',
            'İletişim bilgilerinizdeki (telefon ve e-posta) değişiklikleri AİS profilinizden güncel tutun.'
          ]
        }
      ]
    },
    faqs: [
      {
        question: 'e-Devlet ile giriş yapınca AİS şifresi almam gerekir mi?',
        answer:
          'Hayır, e-Devlet ile giriş yaptıktan sonra başvuru, tercih ve belge indirme dahil tüm işlemleri ek şifre olmadan gerçekleştirebilirsiniz.'
      },
      {
        question: 'ÖSYM fotoğrafımın geçerlilik süresi dolmuşsa ne yapmalıyım?',
        answer:
          'Fotoğraf güncelleme süresi dolan adaylar, güncel çipli T.C. kimlik kartı fotoğrafını sistem üzerinden çekebilir veya başvuru kılavuzunda belirtilen süre içinde bir ÖSYM Başvuru Merkezine giderek fotoğrafını yenileyebilir.'
      }
    ]
  },
  {
    id: 'post-2026-11-calisma-teknikleri',
    slug: 'verimli-ders-calisma-teknikleri-pomodoro-aktif-hatirlama',
    title: 'Verimli Ders Çalışma Teknikleri: Pomodoro, Aktif Hatırlama ve Aralıklı Tekrar',
    description:
      'Sınavlara hazırlanırken saatlerce masa başında kalmak yerine bilgiyi kalıcı hale getiren bilimsel ders çalışma yöntemleri ve uygulama planı.',
    categorySlug: 'egitim-sinavlar',
    authorId: 'author-1',
    publishedAt: '2026-11-20',
    updatedAt: '2026-11-20',
    readTime: '6 dk',
    coverImage: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1200&auto=format&fit=crop&q=80',
    tags: ['Ders Çalışma', 'Pomodoro', 'Aktif Hatırlama', 'Aralıklı Tekrar', 'YKS', 'KPSS'],
    sources: [
      {
        title: 'Bilgi Rotası Çalışma Planlayıcı Aracı',
        url: 'https://www.bilgirotasi.tr/araclar'
      }
    ],
    content: {
      lead: 'Uzun saatler boyunca aynı notları tekrar tekrar okumak, beynin bilgiyi öğrendiğini sanmasına (akıcılık yanılsaması) yol açar ancak sınav anında hatırlamayı garanti etmez. Odaklanmayı ve kalıcı öğrenmeyi artıran üç temel tekniği günlük rutininize nasıl uyarlayacağınızı inceleyelim.',
      sections: [
        {
          id: 'pomodoro-teknigi',
          heading: '1. Odaklanma İçin Pomodoro Tekniği (ve Esnek Süreler)',
          paragraphs: [
            'Klasik Pomodoro tekniği 25 dakika kesintisiz çalışma ve 5 dakika mola döngüsüne dayanır. Her 4 döngünün ardından 15–20 dakikalık uzun mola verilir.',
            'Deneme çözümü veya uzun paragraf/matematik bloklarında 25 dakika kısa geliyorsa 50 dakika çalışma + 10 dakika mola şeklinde uyarlayabilirsiniz. Önemli olan çalışma bloğu sırasında telefonu başka odada tutmak ve tek bir göreve odaklanmaktır.'
          ]
        },
        {
          id: 'aktif-hatirlama',
          heading: '2. Pasif Okuma Yerine Aktif Hatırlama (Active Recall)',
          paragraphs: [
            'Bir konuyu okuduktan veya videoyu izledikten sonra kitabı kapatıp öğrendiklerinizi boş bir kağıda kendi cümlelerinizle yazın ya da sesli olarak anlatın.',
            'Beyni bilgiyi geri çağırmaya zorlamak, yalnızca altını çizerek okumaya kıyasla sinaptik bağlantıları çok daha güçlü biçimde pekiştirir.'
          ],
          steps: [
            {
              title: 'Konu Sonu Boş Kağıt Testi',
              description: 'Çalışma bittikten hemen sonra kaynaklara bakmadan ana başlıkları ve formülleri kağıda dökün.'
            },
            {
              title: 'Eksik Alanları İşaretleme',
              description: 'Notlarınızı açıp unuttuğunuz kısımları farklı renkte bir kalemle tamamlayın.'
            },
            {
              title: 'Soru Üzerinden Pekiştirme',
              description: 'Konu özetini çıkardıktan hemen sonra o konuya ait orta zorlukta 15–20 soru çözün.'
            }
          ]
        },
        {
          id: 'aralikli-tekrar',
          heading: '3. Unutma Eğrisini Kırmak İçin Aralıklı Tekrar (Spaced Repetition)',
          paragraphs: [
            'Yeni öğrenilen bir bilginin büyük bölümü ilk birkaç gün içinde hızla unutulur. Bunu önlemek için tekrarları aynı güne yığmak yerine zaman aralıklarına bölün.'
          ],
          bullets: [
            '1. Tekrar: Konuyu çalıştığınız günün akşamı (10 dakikalık hızlı gözden geçirme).',
            '2. Tekrar: 3 gün sonra (yanlış yaptığınız sorular ve kısa notlar üzerinden).',
            '3. Tekrar: 1 hafta sonra (karma soru çözümü ile).',
            '4. Tekrar: 1 ay sonra (genel deneme veya özet taraması ile).'
          ],
          callout: {
            type: 'tip',
            title: 'Haftalık Programınızı Otomatikleştirin',
            message:
              'Ders ve konu dağılımınızı planlamak için sitemizdeki Çalışma Planlayıcı aracını kullanarak haftalık bloklarınızı oluşturabilirsiniz.'
          }
        }
      ]
    },
    faqs: [
      {
        question: 'Pomodoro molalarında telefona bakmak doğru mu?',
        answer:
          'Kısa molalarda sosyal medyaya veya kısa videolara bakmak beyni yeni uyaranlarla yorar ve bir sonraki çalışma bloğuna geçişi zorlaştırır. Su içmek, esnemek veya pencereden uzağa bakmak daha verimlidir.'
      },
      {
        question: 'Günde kaç saat çalışmak idealdir?',
        answer:
          'Sabit bir saat sayısından ziyade odaklanabildiğiniz nitelikli süre önemlidir. Başlangıçta günde 3–4 saatlik kesintisiz ve aktif hatırlamalı çalışma, dağınık 8 saatten daha yüksek verim sağlar.'
      }
    ]
  },
  {
    id: 'post-2026-11-dogalgaz-tasarruf',
    slug: 'dogalgaz-faturasini-dusurme-ve-kombi-ayarlari',
    title: 'Kış Aylarında Doğalgaz Faturasını Düşürmenin Etkili Yolları ve Kombi Ayarları',
    description:
      'Kombiyi kapatıp açmak mı yoksa düşük derecede sabit tutmak mı daha tasarruflu? Petek havası alma, oda termostatı ve yalıtım ipuçlarıyla doğalgaz tasarrufu.',
    categorySlug: 'pratik-bilgiler',
    authorId: 'author-1',
    publishedAt: '2026-11-20',
    updatedAt: '2026-11-20',
    readTime: '5 dk',
    featured: true,
    coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&auto=format&fit=crop&q=80',
    tags: ['Doğalgaz Tasarrufu', 'Kombi Ayarları', 'Kış Hazırlığı', 'Ev Ekonomisi', 'Fatura Düşürme'],
    sources: [
      {
        title: 'T.C. Enerji ve Tabii Kaynaklar Bakanlığı: Enerji Verimliliği',
        url: 'https://enerji.gov.tr/evced-enerji-verimliligi'
      }
    ],
    content: {
      lead: 'Havaların soğumasıyla birlikte ev bütçesinin en büyük kalemlerinden biri ısınma giderleri olur. Kombi kullanım alışkanlıklarında yapılacak küçük düzenlemeler ve basit bakım adımlarıyla konforunuzdan ödün vermeden doğalgaz tüketimini kayda değer ölçüde azaltabilirsiniz.',
      sections: [
        {
          id: 'kombiyi-kapatip-acma-yanilgisi',
          heading: 'Kombiyi Kapatıp Açmak Yerine Sabit Düşük Derecede Çalıştırın',
          paragraphs: [
            'Evden birkaç saatliğine çıkarken kombiyi tamamen kapatmak, duvarların ve eşyaların soğumasına neden olur. Eve döndüğünüzde ortamı tekrar ısıtmak için kombi uzun süre tam kapasite çalışır ve daha fazla gaz tüketir.',
            'Bunun yerine evden çıkarken veya gece uyurken kombiyi tamamen kapatmak yerine birkaç derece düşürmek (örneğin oda sıcaklığını 21–22 °C’den 18–19 °C seviyesine çekmek) daha dengeli bir tüketim sağlar.'
          ],
          callout: {
            type: 'tip',
            title: '1 Derece Kuralı',
            message:
              'Oda sıcaklığını yalnızca 1 °C düşürmek, yıllık ısınma tüketiminde yaklaşık %6–7 civarında tasarruf sağlayabilir.'
          }
        },
        {
          id: 'petek-ve-izolasyon-adimlari',
          heading: 'Faturaları Düşüren 6 Pratik Kontrol Adımı',
          paragraphs: [
            'Kombinin ürettiği ısının odaya verimli şekilde yayılması için şu kontrolleri kış başında mutlaka yapın:'
          ],
          steps: [
            {
              title: '1. Peteklerin Havasını Alın',
              description:
                'Radyatörün üst kısmı soğuk, alt kısmı sıcaksa içinde hava birikmiş demektir. Purjör anahtarıyla su gelene kadar havasını alarak ısınma verimini artırın.'
            },
            {
              title: '2. Petek Önlerini ve Üstlerini Kapatmayın',
              description:
                'Kalın perdeler, koltuklar veya çamaşır kurutmalıklar ısı sirkülasyonunu engeller. Perdelerin peteklerin arkasında değil, üzerinde kalmasına dikkat edin.'
            },
            {
              title: '3. Oda Termostatı ve Termostatik Vana Kullanın',
              description:
                'Oda termostatı ev istediğiniz sıcaklığa ulaştığında kombiyi durdurarak gereksiz yanmayı önler. Kullanılmayan odaların petek vanalarını kısın (tamamen kapatmayın).'
            },
            {
              title: '4. Pencere ve Kapı Fitillerini Kontrol Edin',
              description:
                'Soğuk hava sızıntısı yapan pencere ve dış kapı kenarlarına yapışkanlı izolasyon bandı uygulamak ısı kaybını hızla azaltır.'
            },
            {
              title: '5. Yıllık Kombi Bakımını İhmal Etmeyin',
              description:
                'Kirlenmiş eşanjör ve yanma odası kombinin aynı ısıyı üretmek için daha çok gaz harcamasına yol açar. Yetkili servise yıllık bakım yaptırın.'
            },
            {
              title: '6. Sıcak Su Derecesini Optimize Edin',
              description:
                'Kullanım suyu sıcaklığını 42–45 °C aralığında tutmak, muslukta soğuk suyla karıştırma ihtiyacını ve gereksiz enerji harcamasını azaltır.'
            }
          ]
        }
      ]
    },
    faqs: [
      {
        question: 'Kombi basıncı kaç bar olmalıdır?',
        answer:
          'Kombi soğukken su basıncının genellikle 1.2 ile 1.5 bar arasında olması idealdir. 1 barın altına düştüğünde doldurma musluğuyla su eklenmelidir.'
      },
      {
        question: 'Petek arkası ısı yalıtım folyosu gerçekten işe yarar mı?',
        answer:
          'Özellikle dış cepheye bakan ve yalıtımı zayıf duvarların önündeki peteklerde ısıyı odaya geri yansıtarak duvar üzerinden gerçekleşen ısı kaybını azaltmaya yardımcı olur.'
      }
    ]
  },
  {
    id: 'post-2026-11-ehliyet-yenileme',
    slug: 'ehliyet-yenileme-randevu-ve-gerekli-evraklar-rehberi',
    title: 'Ehliyet Yenileme Nasıl Yapılır? Randevu, Sağlık Raporu ve Harç Adımları',
    description:
      'Sürücü belgesi yenileme veya kayıp/değişim başvurusu için Nüfus ve Vatandaşlık İşleri (NVİ) randevu alma, sağlık raporu, biyometrik fotoğraf ve ücret ödeme adımları.',
    categorySlug: 'pratik-bilgiler',
    authorId: 'author-1',
    publishedAt: '2026-11-20',
    updatedAt: '2026-11-20',
    readTime: '5 dk',
    coverImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=1200&auto=format&fit=crop&q=80',
    tags: ['Ehliyet Yenileme', 'Sürücü Belgesi', 'NVİ Randevu', 'Sağlık Raporu', 'Pratik Bilgiler'],
    sources: [
      {
        title: 'NVİ: Sürücü Belgesi İşlemleri ve Randevu',
        url: 'https://randevu.nvi.gov.tr/'
      },
      {
        title: 'GİB Dijital Vergi Dairesi: Harç ve Değerli Kağıt Ödemeleri',
        url: 'https://dijital.gib.gov.tr/'
      }
    ],
    content: {
      lead: 'Süresi dolan sürücü belgesini yenilemek, eski tip ehliyeti yeni çipli karta çevirmek veya kayıp/yıpranma nedeniyle yeni belge çıkarmak için Nüfus Müdürlüğüne gitmeden önce sağlık raporu, ödeme ve randevu adımlarını tamamlamanız gerekir.',
      sections: [
        {
          id: 'ehliyet-yenileme-evraklar',
          heading: 'Ehliyet Yenileme İçin Gerekli Evraklar',
          paragraphs: [
            'Nüfus Müdürlüğündeki randevunuza giderken eksiksiz şekilde yanınızda bulundurmanız gereken belgeler şunlardır:'
          ],
          bullets: [
            'T.C. kimlik kartı veya geçerli nüfus cüzdanı.',
            'Son 6 ay içinde çekilmiş 1 adet biyometrik fotoğraf.',
            '"Sürücü Olur" ibareli güncel sağlık raporu (aile hekiminden ücretsiz veya yetkili sağlık kuruluşlarından alınabilir).',
            'Mevcut sürücü belgesi (kayıp/çalıntı durumları hariç).',
            'Kan grubunu gösterir belge veya yazılı beyan (sistemde kayıtlı değilse).',
            'İlgili yıl için belirlenen değerli kağıt bedeli ve vakıf payı/harç ödemesi (randevudan önce ödenmelidir).'
          ],
          callout: {
            type: 'info',
            title: 'Ödemeyi Randevudan Önce Yapın',
            message:
              'Güncel değerli kağıt bedeli, harç ve vakıf payı tutarlarını Gelir İdaresi Başkanlığı (dijital.gib.gov.tr) veya anlaşmalı bankaların mobil uygulamaları üzerinden T.C. kimlik numaranızla ödeyebilirsiniz. Sistem ödemeyi otomatik gördüğü için dekont çıktısı zorunlu olmasa da yanınızda bulundurmanız faydalıdır.'
          }
        },
        {
          id: 'ehliyet-yenileme-adimlari',
          heading: 'Adım Adım Ehliyet Yenileme Süreci',
          paragraphs: [
            'İşlemlerinizi tek seferde sorunsuz tamamlamak için aşağıdaki sırayı izleyin:'
          ],
          steps: [
            {
              title: '1. Adım: Sağlık Raporunu Alın',
              description:
                'Öncelikle e-Devlet üzerinden "Kişisel Sağlık Bilgi Formu"nu doldurup aile hekiminizden veya yetkili hastanelerden sürücü sağlık raporu alın. Rapor elektronik ortamda sisteme işlenir.'
            },
            {
              title: '2. Adım: Harç ve Değerli Kağıt Bedelini Ödeyin',
              description:
                'Dijital Vergi Dairesi veya bankalar üzerinden sürücü belgesi yenileme/değişim ödemesini gerçekleştirin.'
            },
            {
              title: '3. Adım: NVİ Randevusu Oluşturun',
              description:
                'randevu.nvi.gov.tr adresinden veya ALO 199 çağrı merkezinden "Sürücü Belgesi" kategorisini seçerek uygun ilçe nüfus müdürlüğünden randevu alın.'
            },
            {
              title: '4. Adım: Başvuru ve Geçici Belge',
              description:
                'Randevu gününde evraklarınızla başvuruyu tamamlayın. Yeni kartınız PTT ile adresinize gelene kadar kullanabileceğiniz geçici sürücü belgesi size verilir (e-Devlet üzerinden de indirilebilir).'
            }
          ]
        }
      ]
    },
    faqs: [
      {
        question: 'Yeni ehliyet kaç günde teslim edilir?',
        answer:
          'Başvurunun ardından sürücü belgesi genellikle birkaç iş günü içinde basılarak PTT Kargo ile beyan ettiğiniz adrese gönderilir. Bu süreçte geçici sürücü belgesi ile araç kullanabilirsiniz.'
      },
      {
        question: 'Adli sicil kaydını çıktı alıp götürmem gerekir mi?',
        answer:
          'Hayır. Başvuru sırasında Nüfus Müdürlüğü memurları adli sicil ve sağlık raporu bilgilerini elektronik sistem üzerinden otomatik olarak kontrol eder.'
      }
    ]
  }
];
