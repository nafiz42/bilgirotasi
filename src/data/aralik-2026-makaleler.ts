import { Post } from '@/types';

export const aralik2026Makaleler: Post[] = [
  {
    id: 'post-2026-12-askerlik-durum-belgesi',
    slug: 'e-devlet-askerlik-durum-belgesi-sorgulama-alma-rehberi',
    title: 'e-Devlet Askerlik Durum Belgesi Alma ve Celp Dönemi Sorgulama Rehberi (2026 Barkodlu Belge)',
    description: 'e-Devlet üzerinden barkodlu askerlik durum belgesi nasıl alınır? Askerlik erteleme (tecil), muafiyet ve celp dönemi sorgulama adımları.',
    categorySlug: 'e-devlet-basvurular',
    authorId: 'author-2',
    publishedAt: '2026-11-28',
    updatedAt: '2026-11-30',
    readTime: '4 dk',
    featured: true,
    trending: true,
    coverImage: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=1200&auto=format&fit=crop&q=80',
    tags: [
      'e-Devlet',
      'askerlik durum belgesi',
      'e devlet askerlik sorgulama',
      'celp dönemi',
      'askerlik erteleme',
      'barkodlu askerlik belgesi',
      'MSB'
    ],
    sources: [
      {
        title: 'Milli Savunma Bakanlığı Askeralma Genel Müdürlüğü (ASAL)',
        url: 'https://www.msb.gov.tr/Askeralma'
      },
      {
        title: 'e-Devlet Kapısı: Askerlik Durum Belgesi Sorgulama',
        url: 'https://www.turkiye.gov.tr/askerlik-durum-belgesi-sorgulama'
      }
    ],
    content: {
      lead: 'İş başvurularında, üniversite kayıtlarında veya resmi kamu işlemlerinde sıkça talep edilen Askerlik Durum Belgesi, askerlik şubesine gitmeye gerek kalmadan e-Devlet Kapısı üzerinden saniyeler içinde barkodlu ve resmi geçerliliğe sahip olarak üretilebilir.',
      sections: [
        {
          id: 'askerlik-durum-belgesi-nedir',
          heading: '1. Askerlik Durum Belgesi Nedir ve Hangi Bilgileri İçerir?',
          paragraphs: [
            'Askerlik Durum Belgesi; Türkiye Cumhuriyeti vatandaşı erkek yükümlülerin askerlik hizmetini tamamlayıp tamamlamadığını, tecilli (ertelemeli) olup olmadığını veya muafiyet durumunu resmi olarak gösteren resmi bir belgedir.',
            'e-Devlet üzerinden alınan belgenin alt kısmında yer alan benzersiz barkod numarası ve karekod sayesinde kurumlar belgenin orijinalliğini doğrudan doğrulayabilir; bu nedenle ıslak imza veya mühür gerektirmez.'
          ]
        },
        {
          id: 'e-devletten-askerlik-belgesi-alma-adimlari',
          heading: '2. e-Devlet Üzerinden Askerlik Durum Belgesi Alma Adımları',
          paragraphs: [
            'Belgenizi oluşturmak için aşağıdaki sıralı adımları uygulayabilirsiniz:'
          ],
          steps: [
            {
              title: 'e-Devlet Sistemine Giriş Yapın',
              description: 'turkiye.gov.tr adresine gidin veya e-Devlet Mobil uygulamasını açarak T.C. kimlik numaranız ve şifrenizle giriş yapın.'
            },
            {
              title: 'Milli Savunma Bakanlığı Hizmetini Açın',
              description: 'Arama çubuğuna "Askerlik Durum Belgesi Sorgulama" yazın ve Milli Savunma Bakanlığı bünyesindeki resmi hizmete tıklayın.'
            },
            {
              title: 'Bilgilendirme Metnini Onaylayın',
              description: 'Ekranda yer alan yasal uyarı ve aydınlatma metnini okuyup "Yukarıdaki bilgilendirme metnini okudum ve kabul ediyorum" kutucuğunu işaretleyerek Devam Et butonuna basın.'
            },
            {
              title: 'Barkodlu Belgeyi Oluşturun ve İndirin',
              description: 'Açılan ekranda "Dosyayı İndir" butonuna tıklayarak barkodlu PDF belgesini cihazınıza kaydedin veya doğrudan çıktısını alın.'
            }
          ],
          callout: {
            type: 'tip',
            title: 'Kurum İbrazı İpucu',
            message: 'Belge üzerinde yazan son geçerlilik tarihine dikkat edin. Askerlik durum belgeleri genellikle üretildiği tarihten itibaren 1 ila 3 ay süreyle geçerlidir.'
          }
        },
        {
          id: 'belgedeki-ifadelerin-anlami',
          heading: '3. Belgede Yer Alan İfadeler Ne Anlama Gelir?',
          paragraphs: [
            'Askerlik belgenizde yer alan ibareler yükümlülük durumunuzu özetler:'
          ],
          bullets: [
            'AŞAĞIDA KİMLİĞİ YAZILI YÜKÜMLÜNÜN ASKERLİK HİZMETİ İLE İLİŞİĞİ YOKTUR: Askerlik görevinin tamamlandığını veya muafiyet durumunu ifade eder.',
            '... TARİHİNE KADAR ASKERLİK YÖNÜNDEN BİR SAKINCASI YOKTUR: Öğrenim, staj veya sağlık nedeniyle tecilinizin (ertelemenizin) devam ettiğini gösterir.',
            'YÜKÜMLÜNÜN EN YAKIN ASKERLİK ŞUBESİNE BAŞVURMASI GEREKMEKTEDİR: Tecil süresinin dolduğunu veya yoklama işlemlerinin tamamlanması gerektiğini belirtir.'
          ]
        }
      ]
    },
    faqs: [
      {
        question: 'e-Devlet askerlik durum belgesi işe girişte geçerli midir?',
        answer: 'Evet. Belge üzerindeki barkod ve karekod, 5070 sayılı Elektronik İmza Kanunu uyarınca resmi geçerliliğe sahiptir ve tüm kamu ve özel kurumlar tarafından kabul edilir.'
      },
      {
        question: 'Tecil süresi biten bir yükümlü ne yapmalıdır?',
        answer: 'Tecil süresi dolan vatandaşların e-Devlet üzerinden "Askerliğim" menüsünden yoklama başvurusu yapması ve aile hekiminde sağlık muayenesini tamamlaması gerekir.'
      }
    ]
  },
  {
    id: 'post-2026-12-tapu-bilgileri-sorgulama',
    slug: 'e-devlet-tapu-bilgileri-sorgulama-webtapu-rehberi',
    title: 'e-Devlet Üzerinden Tapu Bilgileri ve İntikal Sorgulama Nasıl Yapılır? (Web-Tapu Rehberi 2026)',
    description: 'e-Devlet ve Web-Tapu sistemi üzerinden adınıza kayıtlı hisseli veya müstakil taşınmazları sorgulama, tapu kaydı belgesi alma adımları.',
    categorySlug: 'e-devlet-basvurular',
    authorId: 'author-2',
    publishedAt: '2026-11-28',
    updatedAt: '2026-11-30',
    readTime: '5 dk',
    featured: false,
    trending: true,
    coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&auto=format&fit=crop&q=80',
    tags: [
      'e-Devlet',
      'tapu sorgulama',
      'web tapu',
      'TAKBİS',
      'hisseli tapu sorgulama',
      'taşınmaz sorgulama',
      'Tapu Kadastro'
    ],
    sources: [
      {
        title: 'Tapu ve Kadastro Genel Müdürlüğü (TKGM) Web-Tapu Portalı',
        url: 'https://webtapu.tkgm.gov.tr'
      },
      {
        title: 'e-Devlet Kapısı: Tapu Bilgileri Sorgulama (TAKBİS)',
        url: 'https://www.turkiye.gov.tr/tapu-bilgileri-sorgulama'
      }
    ],
    content: {
      lead: 'Üzerinize kayıtlı konut, arsa, tarla ve dükkan gibi tüm taşınmazların parsel, ada ve hisse detaylarını öğrenmek; miras yoluyla kalan intikal işlemlerini kontrol etmek için Tapu ve Kadastro Genel Müdürlüğü’nün (TKGM) e-Devlet entegrasyonunu kullanabilirsiniz.',
      sections: [
        {
          id: 'takbis-ve-webtapu-farki',
          heading: '1. TAKBİS ve Web-Tapu Sistemleri Nedir?',
          paragraphs: [
            'Tapu ve Kadastro Bilgi Sistemi (TAKBİS), Türkiye genelindeki tüm mülkiyet kayıtlarının elektronik ortama aktarıldığı merkezi veri tabanıdır.',
            'e-Devlet üzerinden sunulan "Tapu Bilgileri Sorgulama" hizmeti mülklerinizi hızlıca listelerken; TKGM Web-Tapu sistemi tapu kaydı belgesi üretme, ipotek kontrolü ve satış/devir randevusu alma işlemlerini sağlar.'
          ]
        },
        {
          id: 'e-devlet-tapu-sorgulama-adimlari',
          heading: '2. e-Devlet Üzerinden Tapu Sorgulama Adımları',
          paragraphs: [
            'Adınıza kayıtlı gayrimenkulleri listelemek için aşağıdaki aşamaları takip edin:'
          ],
          steps: [
            {
              title: 'e-Devlet Portalına Giriş Yapın',
              description: 'T.C. kimlik numaranız ve şifrenizle turkiye.gov.tr adresinden oturum açın.'
            },
            {
              title: 'Tapu Bilgileri Sorgulama Hizmetini Bulun',
              description: 'Arama kutucuğuna "Tapu Bilgileri Sorgulama" yazarak Tapu ve Kadastro Genel Müdürlüğü hizmetini seçin.'
            },
            {
              title: 'Taşınmaz Listesini İnceleyin',
              description: 'Ekranda adınıza kayıtlı il, ilçe, mahalle, ada, parsel ve ana taşınmaz niteliği (arsa, mesken vb.) listelenecektir.'
            },
            {
              title: 'Hisse ve Detay Görüntüleme',
              description: 'İlgili mülkün yanındaki "Detay" butonuna tıklayarak hisse oranınızı (örneğin 1/1 tam mülkiyet veya 1/4 miras hissesi) kontrol edin.'
            }
          ]
        },
        {
          id: 'webtapu-ile-belge-alma',
          heading: '3. Web-Tapu Üzerinden Resmi Tapu Kaydı Belgesi Alma',
          paragraphs: [
            'Banka kredi başvurusu veya noter işlemleri için resmi tapu kaydı gerektiğinde e-Devlet şifrenizle webtapu.tkgm.gov.tr adresine giriş yapabilirsiniz.',
            'Bireysel Giriş yaptıktan sonra "Taşınmazlarım" menüsünden ilgili taşınmazı seçip "Tapu Kayıt Belgesi Oluştur" seçeneğiyle QR kodlu resmi belgeyi anında indirebilirsiniz.'
          ],
          callout: {
            type: 'warning',
            title: 'Miras ve İntikal Kontrolü',
            message: 'Vefat eden yakınlarınızdan kalan taşınmazlar, tapu müdürlüğünde intikal işlemi yapılmadığı sürece e-Devlet sisteminizde otomatik olarak görünmez. Önce veraset ilamı ile intikal tamamlanmalıdır.'
          }
        }
      ]
    },
    faqs: [
      {
        question: 'Başkasına ait bir tapu e-Devlet’ten sorgulanabilir mi?',
        answer: 'Hayır. Kişisel Verilerin Korunması Kanunu (KVKK) uyarınca yalnızca kendi T.C. kimlik numaranıza kayıtlı taşınmazları görebilirsiniz.'
      },
      {
        question: 'Tapu sorgulamasında hisse pay/payda ne anlama gelir?',
        answer: 'Pay ve payda, taşınmaz üzerindeki mülkiyet oranınızı gösterir. Örneğin pay 1 payda 1 ise mülk tamamen size aittir; pay 1 payda 4 ise 4 eşit hisseden birine sahipsiniz demektir.'
      }
    ]
  },
  {
    id: 'post-2026-12-alt-ust-soy-soyagaci',
    slug: 'e-devlet-alt-ust-soy-bilgisi-soy-agaci-sorgulama-rehberi',
    title: 'e-Devlet Alt-Üst Soy Bilgisi (Soy Ağacı) Sorgulama ve Belge İndirme Rehberi (2026)',
    description: 'e-Devlet üzerinden alt-üst soy kütüğü belgesi nasıl sorgulanır? 1800’lü yıllara kadar uzanan aile soy ağacını barkodlu PDF olarak kaydetme adımları.',
    categorySlug: 'e-devlet-basvurular',
    authorId: 'author-2',
    publishedAt: '2026-11-28',
    updatedAt: '2026-11-30',
    readTime: '4 dk',
    featured: false,
    trending: true,
    coverImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=1200&auto=format&fit=crop&q=80',
    tags: [
      'e-Devlet',
      'soy ağacı sorgulama',
      'alt üst soy bilgisi e devlet',
      'e devlet soy ağacı',
      'nüfus ve vatandaşlık işleri',
      'NVİ'
    ],
    sources: [
      {
        title: 'Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü (NVİ)',
        url: 'https://www.nvi.gov.tr'
      },
      {
        title: 'e-Devlet Kapısı: Alt-Üst Soy Bilgisi Sorgulama',
        url: 'https://www.turkiye.gov.tr/nvi-alt-ust-soy-bilgisi-sorgulama'
      }
    ],
    content: {
      lead: 'Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü (NVİ) merkezi veri tabanındaki tarihi nüfus kütüklerine dayanan Alt-Üst Soy Bilgisi hizmeti, vatandaşların aile geçmişini 1800\'lü yılların sonlarına kadar adım adım görüntülemesini sağlar.',
      sections: [
        {
          id: 'soy-agaci-hizmeti-neleri-kapsar',
          heading: '1. Alt-Üst Soy Bilgisi Hizmeti Hangi Bilgileri Kapsar?',
          paragraphs: [
            'Sistem, başvuran kişinin anne ve baba soyunu ayrı kollar hâlinde listeler. Her bir aile ferdi için adı, soyadı, baba adı, anne adı, doğum yeri ve tarihi ile medeni hali ve sağ/ölü durumu yer alır.',
            'Osmanlı İmparatorluğu döneminde 1904 yılında yapılan ilk modern genel nüfus sayımı (Genel Nüfus Yazımı) temel alındığı için kayıtlar genellikle 1850-1880 yıllarına kadar uzanır.'
          ]
        },
        {
          id: 'e-devlet-soy-agaci-alma-adimlari',
          heading: '2. e-Devlet’ten Soy Ağacı Belgesi Nasıl Çıkarılır?',
          paragraphs: [
            'Belgenize ulaşmak için aşağıdaki adımları uygulayın:'
          ],
          steps: [
            {
              title: 'e-Devlet Girişi Yapın',
              description: 'turkiye.gov.tr adresinden T.C. kimlik numaranız ve e-Devlet şifrenizle giriş sağlayın.'
            },
            {
              title: 'Hizmeti Arayın',
              description: 'Arama alanına "Alt-Üst Soy Bilgisi Sorgulama" yazın ve NVİ hizmetini açın.'
            },
            {
              title: 'Soy Kütüğü Tablosunu İnceleyin',
              description: 'Ekranda sizden başlayarak anne, baba, dede ve ninelerinize uzanan hiyerarşik soy ağacı tablosu oluşturulacaktır.'
            },
            {
              title: 'Barkodlu Belgeyi İndirin',
              description: 'Sayfanın üst kısmında bulunan "Barkodlu Belge Oluştur" butonuna basarak resmi arşiv niteliğindeki PDF belgesini cihazınıza kaydedin.'
            }
          ]
        }
      ]
    },
    faqs: [
      {
        question: 'Soy ağacı kayıtları neden 1800 öncesine gitmiyor?',
        answer: 'Türkiye Cumhuriyeti modern nüfus kayıtları, 1904 yılında yapılan Osmanlı genel nüfus sayımına dayanmaktadır. Bu tarihten önceki kayıtlar yerel şeriyye sicillerinde ve vakıf defterlerinde bulunduğu için merkezi e-Devlet kütüğünde yer almaz.'
      },
      {
        question: 'Soy ağacı belgesinde hata varsa nasıl düzeltilir?',
        answer: 'Kayıtlarda maddi bir harf hatası veya yanlışlık olduğunu düşünüyorsanız, eski Osmanlıca nüfus kütüklerinin incelenmesi için İlçe Nüfus Müdürlüğüne yazılı dilekçe ile başvurabilirsiniz.'
      }
    ]
  },
  {
    id: 'post-2026-12-windows-11-baslangic-hizlandirma',
    slug: 'windows-11-baslangic-programlarini-kapatma-acilis-hizlandirma',
    title: 'Windows 11 Başlangıç Programlarını Kapatma ve Bilgisayar Açılışını Hızlandırma Rehberi (2026)',
    description: 'Windows 11 bilgisayarın yavaş açılmasını önleme, başlangıçta otomatik açılan gereksiz uygulamaları kapatma ve SSD açılış süresini hızlandırma adımları.',
    categorySlug: 'teknoloji-mobil',
    authorId: 'author-1',
    publishedAt: '2026-11-29',
    updatedAt: '2026-11-30',
    readTime: '5 dk',
    featured: false,
    trending: true,
    coverImage: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200&auto=format&fit=crop&q=80',
    tags: [
      'Windows 11',
      'başlangıç programlarını kapatma',
      'windows 11 yavaş açılıyor',
      'görev yöneticisi başlangıç',
      'pc açılış hızlandırma',
      'SSD Optimizasyonu'
    ],
    sources: [
      {
        title: 'Microsoft Destek: Windows’ta başlangıç uygulamalarını değiştirme',
        url: 'https://support.microsoft.com/tr-tr/windows/windows-ta-ba%C5%9Flang%C4%B1%C3%A7-uygulamalar%C4%B1n%C4%B1-de%C4%9Fi%C5%9Ftirme-4005ba3c-50e4-46b0-b9f1-32b0f89d7744'
      }
    ],
    content: {
      lead: 'Bilgisayarınızı açtığınızda arka planda otomatik olarak yüklenen Spotify, Discord, Steam, OneDrive ve tarayıcı güncelleyicileri sistem kaynaklarını tüketerek açılış süresini (Boot Time) iki katına çıkarabilir. Doğru başlangıç yönetimiyle bilgisayarınızı saniyeler içinde masaüstüne hazır hale getirebilirsiniz.',
      sections: [
        {
          id: 'gorev-yoneticisi-ile-baslangic-kapatma',
          heading: '1. Görev Yöneticisi ile Başlangıç Uygulamalarını Kapatma',
          paragraphs: [
            'En hızlı ve etkili yöntem Görev Yöneticisi arayüzünü kullanmaktır:'
          ],
          steps: [
            {
              title: 'Görev Yöneticisini Açın',
              description: 'Klavyenizden Ctrl + Shift + Esc tuşlarına aynı anda basın veya Başlat menüsü simgesine sağ tıklayarak "Görev Yöneticisi"ni seçin.'
            },
            {
              title: 'Başlangıç Uygulamaları Sekmesine Geçin',
              description: 'Sol menüde yer alan sayaç simgeli "Başlangıç Uygulamaları" sekmesine tıklayın.'
            },
            {
              title: 'Başlangıç Etkisini İnceleyin',
              description: 'Listelenen programların "Başlangıç etkisi" sütununa bakın. "Yüksek" olarak işaretlenen programlar açılışı en çok geciktirenlerdir.'
            },
            {
              title: 'Gereksiz Uygulamaları Devre Dışı Bırakın',
              description: 'Her açılışta gerek duymadığınız uygulamaya (örneğin Steam, Discord, Spotify) sağ tıklayıp "Devre Dışı Bırak" seçeneğini seçin.'
            }
          ]
        },
        {
          id: 'hangi-programlar-kapatilmali',
          heading: '2. Hangi Uygulamalar Güvenle Kapatılabilir, Hangileri Açık Kalmalıdır?',
          paragraphs: [
            'Programları kapatırken sistem bileşenleri ile sonradan yüklenen kullanıcı yazılımlarını ayırt etmek önemlidir:'
          ],
          bullets: [
            'Güvenle Kapatılabilecekler: Spotify, Discord, Steam, Epic Games, Skype, Adobe Creative Cloud, uTorrent ve tarayıcı yardımcıları.',
            'Açık Kalması Gerekenler: Windows Security (Güvenlik Bildirim Simgesi), Realtek Audio Yöneticisi, dokunmatik yüzey (Synaptics/ELAN) sürücüleri ve fare yazılımları (Logitech G HUB, Razer Synapse).'
          ],
          callout: {
            type: 'tip',
            title: 'Kapatılan Uygulama Silinmez',
            message: 'Bir başlangıç uygulamasını devre dışı bıraktığınızda uygulama bilgisayarınızdan silinmez; yalnızca bilgisayar açılırken otomatik çalışması durdurulur. İstediğiniz zaman simgesine çift tıklayarak normal şekilde açabilirsiniz.'
          }
        }
      ]
    },
    faqs: [
      {
        question: 'Başlangıç programlarını kapatmak FPS artırır mı?',
        answer: 'Evet. Arka planda RAM ve işlemci tüketimi azalacağı için oyunlarda anlık takılmalar (stuttering) ve gecikmeler belirgin şekilde azalır.'
      },
      {
        question: 'Windows 11 Hızlı Başlatma (Fast Startup) nasıl açılır?',
        answer: 'Denetim Masası > Güç Seçenekleri > "Güç düğmelerinin yapacaklarını seçin" menüsünden "Hızlı başlatmayı aç" seçeneğini işaretleyerek mekanik disklerde açılışı hızlandırabilirsiniz.'
      }
    ]
  },
  {
    id: 'post-2026-12-valorant-fps-artirma-ayarlari',
    slug: 'valorant-fps-artirma-ve-donma-kasma-cozumu',
    title: 'Valorant FPS Artırma ve Donma-Kasma Sorunları Kesin Çözüm Rehberi (2026 Güncel Ayarlar)',
    description: 'Valorant’ta anlık FPS düşüşü (drop), takılma ve kasma sorunlarını çözme; rekabetçi avantaj sağlayan en yüksek FPS video ve grafik ayarları rehberi.',
    categorySlug: 'oyun-donanim',
    authorId: 'author-1',
    publishedAt: '2026-11-29',
    updatedAt: '2026-11-30',
    readTime: '6 dk',
    featured: true,
    trending: true,
    coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&auto=format&fit=crop&q=80',
    tags: [
      'Valorant',
      'valorant fps artırma',
      'valorant drop sorunu çözümü',
      'valorant kasma sorunu',
      'valorant grafik ayarları 2026',
      'NVIDIA Reflex',
      'Vanguard'
    ],
    sources: [
      {
        title: 'Riot Games Destek: VALORANT Grafik ve Performans Sorunları',
        url: 'https://support-valorant.riotgames.com/hc/tr'
      }
    ],
    content: {
      lead: 'Taktiksel birinci şahıs nişancı oyunu VALORANT’ta yüksek kare hızı (FPS) ve düşük giriş gecikmesi (input lag), mermilerinizin hedefe anında ulaşması ve çatışmaları kazanmanız için hayati önem taşır. Bu rehberde profesyonel espor oyuncularının kullandığı en optimize ayarları bulabilirsiniz.',
      sections: [
        {
          id: 'en-iyi-oyun-ici-grafik-ayarlari',
          heading: '1. En Yüksek FPS ve Netlik Sağlayan Oyun İçi Ayarlar',
          paragraphs: [
            'Ayarlar > Görüntü > Grafik Kalitesi menüsüne giderek aşağıdaki değerleri uygulayın:'
          ],
          bullets: [
            'Materyal Kalitesi: Düşük (Karakter modellerini sadeleştirerek GPU yükünü azaltır).',
            'Doku Kalitesi: Düşük (Ekran kartı VRAM kullanımını minimuma çeker).',
            'Ayrıntı Kalitesi: Düşük (Gereksiz çevresel efektleri kaldırır).',
            'Arayüz Kalitesi: Düşük.',
            'V-Sync (Dikey Eşitleme): Kapalı (Giriş gecikmesini önlemek için mutlaka kapatılmalıdır).',
            'Kenar Yumuşatma (Anti-Aliasing): MSAA 2x veya 4x (Düşük sistemlerde Hiçbiri).',
            'Netliği Arttır: Açık (Düşük grafiklerde rakiplerin siluetini belirginleştirir).',
            'NVIDIA Reflex Düşük Gecikme: Açık + Takviye (On + Boost).'
          ]
        },
        {
          id: 'windows-ve-ekran-karti-optimizasyonu',
          heading: '2. Windows ve Arka Plan Optimizasyonları',
          paragraphs: [
            'Valorant işlemci (CPU) ağırlıklı bir oyun olduğu için Windows arka plan ayarları FPS\'i doğrudan etkiler:'
          ],
          steps: [
            {
              title: 'Windows Oyun Modunu Açın',
              description: 'Windows Ayarları > Oyun > Oyun Modu seçeneğini "Açık" konuma getirin. Bu ayar arka plan güncellemelerini durdurur.'
            },
            {
              title: 'Tam Ekran İyileştirmelerini Devre Dışı Bırakın',
              description: 'VALORANT-Win64-Shipping.exe dosyasına sağ tıklayıp Özellikler > Uyumluluk sekmesinden "Tam ekran iyileştirmelerini devre dışı bırak" kutusunu işaretleyin.'
            },
            {
              title: 'Discord ve Tarayıcı Donanım Hızlandırmasını Kapatın',
              description: 'Oyun esnasında arka planda Discord veya Chrome çalışıyorsa ayarlarından "Donanım İvmesi"ni kapatın; böylece GPU gücü tamamen oyuna aktarılır.'
            }
          ]
        }
      ]
    },
    faqs: [
      {
        question: 'Valorant FPS sabitlemek (Limit FPS) gecikme yapar mı?',
        answer: 'Monitörünüzün yenileme hızından (örneğin 144Hz) daha yüksek bir FPS alabiliyorsanız FPS sınırlaması koymamak giriş gecikmesini azaltır. Ancak sistem aşırı ısınıp ani düşüşler yapıyorsa monitör yenileme hızının biraz üzerine sabitlemek dalgalanmayı önler.'
      },
      {
        question: 'NVIDIA Reflex Açık mı yoksa Açık + Takviye mi olmalı?',
        answer: 'İşlemcinizin ekran kartını beslemekte zorlandığı (CPU darboğazı) durumlarda "Açık + Takviye" (On + Boost) seçeneği GPU saat hızlarını yüksek tutarak en düşük gecikmeyi sağlar.'
      }
    ]
  }
];
