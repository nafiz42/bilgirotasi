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
    title: 'Kaşif: Forest Survivor, Ormanda Hayatta Kalma Oyunu',
    shortTitle: 'Kaşif',
    description:
      'Karanlık bir ormanda birinci şahıs hayatta kalma oyunu: ağaç devirin, kampınızı çitle çevirin, köpek ve kedi sahiplenin, patronlarla savaşın. Tarayıcıda ücretsiz ve üyeliksiz.',
    lead: 'Ormana kendi gözünüzden bakın: ağaçları devirip kütükleri omzunuzda taşıyın, kulübenizi yapın ve karanlıkta sizi izleyen Gözcülere karşı ateşinizi canlı tutun.',
    duration: '10–20 dakika',
    updatedAt: '2027-01-02',
    howTo: [
      '“Oyna” düğmesine basın ve oyun yüklenince “Misafir olarak oyna”yı seçin.',
      'Bilgisayarda WASD ile yürüyün, fareyle bakın, Shift’i basılı tutarak koşun, boşluk tuşuyla zıplayın, sol tıkla vurun. E tuşu eşya toplar ve inşaata malzeme koyar.',
      'Telefonda ekranı yatay tutun. Sol taraftaki kolla yürüyün, ekranın boş yerinde parmağınızı kaydırarak çevreye bakın; “Vur”, “Koş”, “Zıpla” ve “Işık” düğmeleri sağdadır.',
      'B tuşuyla veya “İnşa” düğmesiyle bir yapı seçin. Şablon yeşilken vurarak yerleştirin, sonra yanına malzeme taşıyın. R veya “Çevir” şablonu döndürür, G veya “Vazgeç” kapatır.',
      'Hava kararınca F tuşuyla veya “Işık” düğmesiyle ışığınızı yakın. Esc veya “II” düğmesi oyunu duraklatır.',
      'Q tuşu yükseltmeleri, I tuşu çantayı, M tuşu büyük haritayı açar. Telefonda sağ üstteki haritaya dokunmanız yeterlidir.'
    ],
    sections: [
      {
        heading: 'Ağaç nasıl kesilir, kütük nasıl taşınır?',
        paragraphs: [
          'Büyük bir ağaç 6 balta vuruşunda devrilir ve yere çarpınca 4 kütüğe ayrılır. Devrilen gövdenin altında kalmayın, canınızı azaltır.',
          'Kütükler çantaya girmez; omzunuzda en fazla 2 tane taşırsınız (Güçlü omuz yükseltmesiyle 4) ve bu sırada koşamazsınız. Sopa için fidan kesin, taş için kaya kırın ya da yerden toplayın.'
        ]
      },
      {
        heading: 'Neler inşa edilir?',
        paragraphs: ['Her yapı önce saydam bir şablon olarak yerleşir ve siz malzeme koydukça parça parça tamamlanır. Menüde her malzemenin yanında elinizdeki ve gereken sayı yazar.'],
        bullets: [
          'Kamp ateşi: 6 taş ve 4 sopa. Isıtır, et pişirir, Gözcüleri uzak tutar',
          'Kulübe: 12 kütük ve 6 sopa. İçi sıcaktır, gece uyuyup sabaha geçebilirsiniz',
          'Kazık duvar: 4 kütük. Gözcülerin yolunu keser',
          'Direk meşale: 3 sopa ve 2 taş. Çevresini aydınlatır',
          'Küçük barınak: 4 kütük ve 4 sopa. Kulübeden ucuzdur, içinde uyunur',
          'Büyük ateş: 10 taş ve 3 kütük. İki kat uzun yanar, Gözcüleri daha uzakta tutar',
          'Kazık tuzak: 8 sopa. Üstüne basan Gözcüyü yaralar',
          'Su toplayıcı: 6 taş ve 3 sopa. Kampta su biriktirir',
          'Çit: parça başına 3 sopa. Kampın kenarına kendiliğinden oturur',
          'Çit kapısı: 4 sopa. Açılıp kapanır, açıkken yaratıklar da girer',
          'Eşya sandığı: 6 sopa ve 2 taş. 150 eşya saklar'
        ]
      },
      {
        heading: 'Kamp nasıl çitle korunur?',
        paragraphs: [
          'Kamp alanı karedir. Dört kenarını çit ve kapıyla kapatırsanız yaratıklar içeri giremez, önce çiti kırmaları gerekir. Yeşil balçık bir parçayı yaklaşık 17, gece balçığı 7 saniyede kırar.',
          'Hasarlı çitin yanına gidip E tuşuna basarsanız sopayla onarırsınız. Dışarı çıkarken kapıyı kapatmayı unutmayın.'
        ]
      },
      {
        heading: 'Çantaya ne kadar eşya sığar?',
        paragraphs: [
          'Çanta 40 eşya alır ve dolunca yerden yeni eşya toplayamazsınız. Altın, kılıç ve matara yer kaplamaz.',
          'Fazla malzemeyi kampa kurduğunuz eşya sandığına koyabilir, Büyük çanta yükseltmesiyle sınırı seviye başına 15 artırabilirsiniz.'
        ]
      },
      {
        heading: 'Hangi yaratıklar ve patronlar var?',
        paragraphs: ['Yaratıklar yenilince altın düşürür. Altınla dokuz farklı yükseltme alınır ve kılıç yapılır. Bayılırsanız altınınızın dörtte biri düşer.'],
        bullets: [
          'Yeşil balçık: yavaştır, 10 altın düşürür',
          'Gece balçığı: yalnızca gece çıkar, 15 altın düşürür',
          'Örümcek: hızlıdır, 5 altın ve bandaj için ip düşürür',
          'Kurt: ikinci günden itibaren gelir, 10 altın ve bazen et düşürür',
          'Dev Balçık: Balçık Bataklığı’nda yaşar, 50 altın düşürür',
          'Orman Devi: Dev Mağarası’nın önündedir, 80 altın düşürür. Kollarını kaldırınca uzaklaşın'
        ]
      },
      {
        heading: 'Köpek ve kedi nasıl sahiplenilir?',
        paragraphs: [
          'İkisi de kampın kenarında bekler. Köpeğe kemik ya da et, kediye et verince peşinizden gelirler; hiçbir zaman ölmezler.',
          'Köpek size saldıran yaratıkları ısırır, kedi ara sıra altın veya eşya bulur.'
        ]
      },
      {
        heading: 'Haritada hangi yerler var?',
        paragraphs: ['Gitmediğiniz yerler haritada soru işaretiyle görünür. Dört yerde sandık vardır ve sandıklar üç gün sonra yeniden dolar.'],
        bullets: [
          'Elma Bahçesi: elma ve bal toplanır',
          'Eski Harabe ve Terk Edilmiş Kamp: içinde altın ve eşya olan sandıklar',
          'Balçık Bataklığı ve Dev Mağarası: patronların yuvaları'
        ]
      },
      {
        heading: 'Gözcüler nasıl davranır?',
        paragraphs: [
          'Gözcüler hemen saldırmaz. Önce ağaçların arkasından izler, cesaretleri artınca yaklaşıp gözdağı verir, sonra saldırırlar. Gece sayıları ve cesaretleri artar.',
          'Ateşten ve meşaleden çekinirler. Ağaç kesmek gürültü çıkarır ve onları çekebilir. Oyun karanlık ve ürkütücüdür, küçük çocuklar için uygun olmayabilir.'
        ]
      },
      {
        heading: 'Açlık, susuzluk ve soğuk nasıl işler?',
        paragraphs: [
          'Sağ üstteki dört çubuk gücünüzü, tokluğunuzu, suyunuzu ve vücut ısınızı gösterir. Bir gündüz 4 dakika, bir gece 2,5 dakika sürer ve gece hızla üşürsünüz.',
          'Göletten su için, tavşan avlayıp etini ateşte pişirin. Üşüyünce daha çabuk acıkırsınız; aç, susuz veya donmuş kalırsanız canınız azalır. Ateşi sopa ya da kütükle beslemezseniz söner.'
        ],
        bullets: [
          'Meşale: 3 sopa, çantadan yapılır ve yaklaşık 2,5 dakika yanar',
          'Matara: 5 sopa ve 3 taş, yanınızda su taşırsınız',
          'Kılıç: 8 taş, 5 sopa ve 30 altın; yaratıklara iki kat vurur',
          'Bandaj: 2 örümcek ipi, 3 can verir',
          'Mantar çorbası: ateş başında 3 mantarla pişer'
        ]
      },
      {
        heading: 'Yükseltmeler nasıl alınır?',
        paragraphs: ['Soldaki “Yükselt” düğmesine veya Q tuşuna basın. Yükseltmeler altın ile sopa, taş, kemik, mantar ya da ip ister. Altını yaratıkları yenerek ve sandıklardan kazanırsınız.'],
        bullets: [
          'Yürüme hızı: seviye başına %12, en çok 5 seviye',
          'Vuruş hızı: seviye başına %15, en çok 5 seviye',
          'Vuruş gücü: en çok 4 seviye',
          'Ek kalp: seviye başına bir kalp, en çok 3 seviye',
          'Nefes ve Tok karın: daha geç yorulur, daha geç acıkırsınız',
          'Sıcak giysi: soğukta daha geç üşürsünüz',
          'Güçlü omuz: seviye başına bir kütük fazla taşırsınız',
          'Büyük çanta: seviye başına 15 eşya fazla taşırsınız, en çok 5 seviye'
        ]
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
          'Evet, yaklaşık 20 saniyede bir ve her yapı bittiğinde kaydedilir. Kayıt yalnızca kullandığınız tarayıcıda durur, bize gönderilmez. Tarayıcı verilerini silerseniz kaybolur.'
      },
      {
        question: 'Eski Kaşif oyunundaki kaydım ne oldu?',
        answer: 'Oyun yenilendi ve artık birinci şahıs oynanıyor. Eski oyundaki ilerleme yeni ormana aktarılmaz, yeni bir oyunla başlarsınız.'
      }
    ]
  }
];

export function getGameBySlug(slug: string): GameItem | undefined {
  return games.find((g) => g.slug === slug);
}
