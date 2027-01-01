export type GameSlug = 'kelime-tahmin' | 'hafiza-kartlari' | 'tepki-suresi-testi' | 'kasif';

export interface GameItem {
  slug: GameSlug;
  title: string;
  shortTitle: string;
  description: string;
  lead: string;
  duration: string;
  updatedAt: string;
  howTo: string[];
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: { question: string; answer: string }[];
  related?: { label: string; href: string }[];
}

export const games: GameItem[] = [
  {
    slug: 'kelime-tahmin',
    title: 'Türkçe Kelime Tahmin Oyunu: Günün 5 Harfli Kelimesi',
    shortTitle: 'Kelime Tahmin',
    description:
      'Her gün yeni bir 5 harfli Türkçe kelimeyi 6 denemede bulun. Serbest modda istediğiniz kadar oynayın; üyelik ve indirme gerekmez.',
    lead: 'Beş harfli gizli kelimeyi altı denemede bulun. Günün kelimesi her gece Türkiye saatiyle 00.00’da yenilenir ve herkese aynı kelime sorulur.',
    duration: '3–5 dakika',
    updatedAt: '2027-01-01',
    howTo: [
      'Ekran klavyesiyle veya kendi klavyenizle beş harfli bir kelime yazın ve Enter tuşuna basın.',
      'Yeşil harf doğru yerdedir. Sarı harf kelimede vardır ama yeri yanlıştır. Gri harf kelimede yoktur.',
      'İpuçlarına göre yeni bir tahmin yapın. Toplam altı hakkınız var.',
      'Günün kelimesini bitirince “Yeni serbest oyun” ile rastgele kelimelerle devam edebilirsiniz.'
    ],
    sections: [
      {
        heading: 'İlk tahminde hangi harflerle başlamalı?',
        paragraphs: [
          'Oyunun cevap listesindeki 212 kelimeyi saydık. A harfi kelimelerin %55’inde geçiyor. Onu %34 ile E ve R, %32 ile K, %28 ile L izliyor. Bu yüzden ilk tahminde bu harflerden birkaçını birden denemek çok bilgi kazandırır.',
          'Örneğin “kalem” kelimesi, listede en sık geçen yedi harften beşini tek seferde yoklar. İkinci tahminde henüz denemediğiniz R, İ, T, N ve S harflerine yönelebilirsiniz.'
        ]
      },
      {
        heading: 'Daha az denemede bulmak için ipuçları',
        paragraphs: ['Her tahmin hem cevap adayı hem de bilgi toplama fırsatıdır. Şu alışkanlıklar işe yarar:'],
        bullets: [
          'İlk iki tahminde aynı harfleri tekrar kullanmayın; on farklı harf denemek aday sayısını hızla azaltır.',
          'Sarı harfi aynı yere bir daha koymayın. Yeri yanlış olduğu kesindir.',
          'I ile İ, O ile Ö, U ile Ü, S ile Ş, C ile Ç ve G ile Ğ ayrı harflerdir. Bir harf gri çıktıysa benzerini ayrıca düşünün.',
          'Tıkandığınızda ünlü uyumunu kullanın: Türkçe kökenli kelimelerde kalın ve ince ünlüler çoğunlukla bir arada bulunmaz. Kitap ve limon gibi alıntı kelimeler bu kurala uymayabilir.'
        ]
      },
      {
        heading: 'Aynı harf iki kez geçerse ne olur?',
        paragraphs: [
          'Oyun, tekrar eden harfleri kelimede kaç kez geçiyorsa o kadar işaretler. Cevap “kitap” iken “kasap” yazarsanız ilk K, ikinci A ve P yeşil olur; ilk A ise gri kalır, çünkü kelimede yalnızca bir A vardır.',
          'Listedeki 212 kelimenin 86’sında en az bir harf tekrar ediyor. Elinizdeki harflerle uygun kelime bulamıyorsanız tekrar eden bir harf olabileceğini düşünün.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Günün kelimesi ne zaman değişir?',
        answer: 'Her gece Türkiye saatiyle 00.00’da değişir. Sayfa gece yarısı açıksa yeni kelime için sayfayı yenileyin.'
      },
      {
        question: 'Yazdığım kelimenin sözlükte olması gerekiyor mu?',
        answer:
          'Hayır. Oyun beş harfli her tahmini kabul eder ve sözlük kontrolü yapmaz. Cevaplar ise yaygın Türkçe kelimelerden seçilir; özel ad sorulmaz.'
      },
      {
        question: 'İstatistiklerim nerede saklanıyor?',
        answer:
          'Yalnızca kullandığınız tarayıcıda saklanır, bize gönderilmez. Tarayıcı verilerini silerseniz veya başka cihaza geçerseniz sıfırdan başlar. Serbest oyunlar istatistiğe eklenmez.'
      }
    ],
    related: [{ label: 'Kelime ve okuma süresi hesaplama', href: '/araclar/kelime-ve-okuma-suresi-hesaplama' }]
  },
  {
    slug: 'hafiza-kartlari',
    title: 'Hafıza Kartları Oyunu: Eş Kartları Bulma',
    shortTitle: 'Hafıza Kartları',
    description:
      'Kapalı kartları ikişer ikişer açıp eşleri bulun. Kolay, orta ve zor seviyeli ücretsiz hafıza oyunu; telefonda ve bilgisayarda çalışır.',
    lead: 'Kartları ikişer ikişer açın, gördüklerinizi aklınızda tutun ve bütün eşleri en az hamleyle bulun.',
    duration: '1–4 dakika',
    updatedAt: '2027-01-01',
    howTo: [
      'Bir seviye seçin: Kolay 6 çift, Orta 8 çift, Zor 12 çift kart içerir.',
      'İki kart açın. Aynıysa açık kalırlar, farklıysa kısa süre sonra kapanırlar.',
      'Açtığınız her iki kart bir hamle sayılır. Süre ilk kartla birlikte başlar.',
      'Bütün çiftleri bulunca oyun biter ve seviyedeki en iyi sonucunuz kaydedilir.'
    ],
    sections: [
      {
        heading: 'Daha az hamleyle bitirmenin yolu',
        paragraphs: [
          'Bir turu bitirmek için gereken en az hamle, çift sayısı kadardır: Kolayda 6, Ortada 8, Zorda 12. Buna ulaşmak büyük ölçüde şans ister. Asıl hedef, daha önce gördüğünüz bir kartı boşuna açmamaktır.'
        ],
        bullets: [
          'Önce hiç görmediğiniz bir kartı açın. Eşini hatırlıyorsanız ikinci kartta ona gidin.',
          'Eşini hatırlamıyorsanız ikinci kart olarak da yeni bir kart açın; böylece bir hamlede iki yeni bilgi edinirsiniz.',
          'Kartları rastgele değil, satır satır açın. Konumu hatırlamak kolaylaşır.',
          'Gördüğünüz simgenin adını ve yerini içinizden söyleyin: “roket, sağ üst” gibi.'
        ]
      },
      {
        heading: 'Hangi seviyeyle başlamalı?',
        paragraphs: [
          'Küçük çocuklarla oynarken Kolay seviye uygundur; 12 kart telefonda da büyük görünür. Kartları sırayla açıp kartın adını birlikte söyleyebilirsiniz.',
          'Zor seviyede 24 kart vardır. Burada satır satır ilerlemek, hızlı ve dağınık açmaktan genellikle daha az hamle harcatır. Rekor sıralamasında önce hamle sayısına, eşitlikte süreye bakılır.'
        ]
      },
      {
        heading: 'Bu oyun hafızayı geliştirir mi?',
        paragraphs: [
          'Oynadıkça bu oyunda daha iyi sonuç almanız beklenir, çünkü kart yerlerini izleme yöntemini öğrenirsiniz. Ancak bunu bir hafıza testi veya sağlık ölçümü olarak görmeyin; oyun eğlence amaçlıdır. Günlük yaşamınızı etkileyen bir unutkanlık varsa hekime başvurun.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Kartların yeri her oyunda değişir mi?',
        answer: 'Evet. Her yeni oyunda simgeler ve yerleri rastgele seçilir.'
      },
      {
        question: 'Rekorum nasıl belirlenir?',
        answer:
          'Her seviye için en az hamleli sonuç kaydedilir. Hamle sayısı eşitse daha kısa süre geçerli olur. Rekor yalnızca kullandığınız tarayıcıda saklanır.'
      },
      {
        question: 'Oyunu klavyeyle oynayabilir miyim?',
        answer: 'Evet. Sekme (Tab) tuşuyla kartlar arasında gezinip Enter veya boşluk tuşuyla kart açabilirsiniz.'
      }
    ]
  },
  {
    slug: 'tepki-suresi-testi',
    title: 'Tepki Süresi Testi: Kaç Milisaniyede Basıyorsunuz?',
    shortTitle: 'Tepki Süresi Testi',
    description:
      'Panel yeşile dönünce basın, tepki sürenizi milisaniye olarak görün. 5 turluk ortalama alan ücretsiz refleks testi; fare, dokunmatik ve klavyeyle çalışır.',
    lead: 'Panel yeşile döndüğü anda basın. Beş turun sonunda ortalama tepki sürenizi milisaniye olarak görürsünüz.',
    duration: '1 dakika',
    updatedAt: '2027-01-01',
    howTo: [
      'Mavi panele dokunun veya tıklayın. Panel koyu renge döner ve bekleme başlar.',
      'Panel 1,5 ile 4 saniye arasında rastgele bir anda yeşile döner ve “ŞİMDİ!” yazar.',
      'Yeşili görür görmez basın. Erken basarsanız tur sayılmaz, yeniden denersiniz.',
      'Beş geçerli turun ortalaması sonucunuzdur.'
    ],
    sections: [
      {
        heading: 'Sonuç neden cihazdan cihaza değişir?',
        paragraphs: [
          'Ekranda gördüğünüz süre yalnızca sizin refleksiniz değildir. Görüntünün ekrana gelmesi ve farenin ya da dokunmatik ekranın basışı bilgisayara iletmesi de sonuca eklenir.',
          'Ekran yenileme hızı bunun bir parçasıdır. 60 Hz ekranda görüntü yaklaşık 16,7 milisaniyede bir, 144 Hz ekranda yaklaşık 6,9 milisaniyede bir yenilenir. Bu nedenle telefonunuzla bilgisayarınızın sonuçlarını değil, aynı cihazdaki sonuçlarınızı karşılaştırın.'
        ]
      },
      {
        heading: 'Tutarlı ölçüm için ne yapmalı?',
        paragraphs: ['Tek bir hızlı tur şansa bağlı olabilir. Ortalamanızın anlamlı olması için koşulları sabit tutun:'],
        bullets: [
          'Aynı cihazı, aynı fareyi ve aynı parmağı kullanın.',
          'Ağır programları ve indirmeleri kapatın; takılan bir tarayıcı süreyi uzatır.',
          'Yeşili tahmin etmeye çalışmayın. Bekleme süresi rastgele olduğu için tahmin çoğunlukla erken basışla biter.',
          'Testi birkaç kez yapın ve en iyi tura değil ortalamaya bakın.'
        ]
      },
      {
        heading: 'Oyunlarda tepki süresi tek başına yeter mi?',
        paragraphs: [
          'Counter-Strike 2 ve VALORANT gibi oyunlarda hızlı basmak işe yarar, ama rakibin çıkacağı köşeye önceden nişan almak gereken tepkiyi baştan azaltır. Bu test yalnızca basit bir görsel uyarana ne kadar hızlı bastığınızı gösterir; nişan alma veya karar verme becerinizi ölçmez.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Milisaniye (ms) ne demek?',
        answer: 'Saniyenin binde biridir. 250 ms, saniyenin dörtte biri demektir.'
      },
      {
        question: 'Erken basarsam ne olur?',
        answer: 'O tur sayılmaz ve önceki turlarınız silinmez. Panele yeniden dokunarak aynı turu tekrar denersiniz.'
      },
      {
        question: 'Bu test tıbbi bir ölçüm müdür?',
        answer:
          'Hayır. Sonuç ekran, fare ve tarayıcı gecikmesini de içerir. Sağlık durumu veya araç kullanmaya uygunluk hakkında bilgi vermez.'
      }
    ],
    related: [
      { label: 'CS2’de FPS gösterme ve performans ayarları', href: '/kategori/oyun-donanim/cs2-fps-gosterme-ve-performans-ipuclari' },
      { label: 'Counter-Strike 2’ye yeni başlayanlar için rehber', href: '/kategori/oyun-donanim/counter-strike-2-nedir-yeni-baslayan-rehberi' }
    ]
  },
  {
    slug: 'kasif',
    title: 'Kaşif: Ormanda Hayatta Kalma ve Ev Yapma Oyunu',
    shortTitle: 'Kaşif',
    description:
      'Ağaç kesin, taş toplayın, evinizi yapın ve gece gelen canavarlara karşı koyun. Bilgisayarda ve telefonda, tarayıcıda üyeliksiz oynanan ücretsiz 3B oyun.',
    lead: 'Ağaç kesip taş toplayın, üç aşamada evinizi yapın ve gece çoğalan canavarları kılıcınızla yenip altın kazanın.',
    duration: '5–10 dakika',
    updatedAt: '2027-01-01',
    howTo: [
      '“Oyna” düğmesine basın ve oyun yüklenince “Misafir olarak oyna”yı seçin.',
      'Bilgisayarda WASD veya ok tuşlarıyla yürüyün, Shift’i basılı tutarak koşun, boşluk tuşu veya sol tıkla vurun.',
      'Telefonda ekranı yatay tutun. Sol tarafa dokunup parmağınızı sürükleyerek yürüyün, “Koş” düğmesini basılı tutarak koşun, “Vur” düğmesiyle vurun.',
      'Ağaca, kayaya veya canavara yaklaşınca Kaşif doğru aleti kendisi seçer.',
      'Yeterli malzemeniz olunca ev alanına gidip E tuşuyla, telefonda “Yap” düğmesiyle inşa edin. Esc veya “II” düğmesi oyunu duraklatır.'
    ],
    sections: [
      {
        heading: 'Ev için ne kadar malzeme gerekir?',
        paragraphs: ['Ev üç aşamada biter ve toplam 24 odun ile 12 taş ister. Her ağaç 3 odun, her kaya 3 taş verir; yani 8 ağaç ve 4 kaya yeter.'],
        bullets: [
          'Temel: 8 taş',
          'Duvarlar: 14 odun',
          'Çatı: 10 odun ve 4 taş'
        ]
      },
      {
        heading: 'Geceye nasıl hazırlanmalı?',
        paragraphs: [
          'Bir gündüz 80 saniye, bir gece 45 saniye sürer. Gündüz en fazla 3 canavar dolaşır. Gece sayıları artar ve her yeni gün biraz daha çoğalırlar.',
          'Canınız azaldığında kamp ateşinin yanında bekleyin. Ev bitince onun yanında da canınız dolar. Beş kalbiniz de biterse Kaşif bayılır, altınının yarısını kaybeder ve kampta uyanır.'
        ]
      },
      {
        heading: 'Açlık, susuzluk ve güç nasıl işler?',
        paragraphs: [
          'Sağ üstteki çubuklar gücünüzü, tokluğunuzu ve suyunuzu gösterir. Vurmak ve koşmak güç harcar; dolu güçle yaklaşık 7 saniye koşabilirsiniz. Güç biterse Kaşif yorulur ve biraz dinlenmeden koşamaz.',
          'Göletten su için, mantar toplayıp kamp ateşinde pişirin. Tokluk ya da su biterse canınız azalır. İkisi de yüksekken canınız yavaşça dolar.'
        ],
        bullets: [
          'Çanta: I veya Tab tuşu, telefonda “Çanta” düğmesi',
          'Mantar şiş: 2 mantar ve 1 odun, ateş başında pişer',
          'Matara: 5 odun ve 3 taş, yanınızda su taşırsınız',
          'Ay mantarı: yalnızca gece çıkar, gücünüzü hemen doldurur'
        ]
      },
      {
        heading: 'Altınla neler yükseltilir?',
        paragraphs: ['Soldaki “Yükselt” düğmesine veya U tuşuna basın. Oyun durur ve dört yükseltme çıkar. Her seviye altının yanında biraz odun ya da taş ister, bedel seviye arttıkça büyür.'],
        bullets: [
          'Yürüme hızı: seviye başına %12, en çok 5 seviye',
          'Vuruş hızı: seviye başına %15, en çok 5 seviye',
          'Vuruş gücü: ağaç, kaya ve canavarlar daha az vuruşla biter, en çok 3 seviye',
          'Ek kalp: seviye başına bir kalp, en çok 3 seviye'
        ]
      },
      {
        heading: 'Kesilen ağaçlar geri gelir mi?',
        paragraphs: ['Evet. Ağaçlar ve kayalar 90 saniye sonra yenilenir, bu yüzden malzeme tükenmez.']
      }
    ],
    faqs: [
      {
        question: 'Telefonda oynayabilir miyim?',
        answer: 'Evet. Telefonu yatay çevirin; yürüme kolu ve düğmeler ekranda çıkar. Oyun 3B olduğu için eski telefonlarda yavaş çalışabilir.'
      },
      {
        question: 'İlerlemem kaydediliyor mu?',
        answer:
          'Evet, yaklaşık 15 saniyede bir ve menüye dönerken kaydedilir. Kayıt yalnızca kullandığınız tarayıcıda durur, bize gönderilmez. Tarayıcı verilerini silerseniz kaybolur.'
      },
      {
        question: 'Altın ne işe yarıyor?',
        answer: 'Yükseltmelere harcanır: daha hızlı yürüyebilir, daha hızlı ve güçlü vurabilir, ek kalp alabilirsiniz. Altını canavarları yenerek kazanırsınız.'
      }
    ]
  }
];

export function getGameBySlug(slug: string): GameItem | undefined {
  return games.find((g) => g.slug === slug);
}
