import { Post } from '@/types';

const RG = 'https://www.resmigazete.gov.tr/eskiler/2026/12/20261231M5';

export const ocak2027Makaleler: Post[] = [
  {
    id: 'post-2027-01-osym-takvimi',
    slug: 'osym-2027-sinav-takvimi-basvuru-ve-sonuc-tarihleri',
    title: 'ÖSYM 2027 Sınav Takvimi: YKS, KPSS, DGS, ALES, YDS ve MSÜ Başvuru Tarihleri',
    description:
      'ÖSYM’nin resmî 2027 takviminden YKS, MSÜ, KPSS A Grubu, DGS, ALES, YDS, YÖKDİL ve AGS sınav, başvuru, geç başvuru ve sonuç tarihleri tek tabloda.',
    categorySlug: 'egitim-sinavlar',
    publishedAt: '2027-01-01',
    updatedAt: '2027-01-01',
    readTime: '6 dk',
    featured: true,
    trending: true,
    tags: ['ÖSYM', '2027 sınav takvimi', 'YKS 2027', 'KPSS 2027', 'DGS 2027', 'ALES 2027'],
    sources: [
      {
        title: 'ÖSYM 2027 Yılı Sınav Takvimi (resmî PDF)',
        url: 'https://dokuman.osym.gov.tr/web/2026/10/osym-2027-yili-sinav-takvimi-7d09wi-28090734.pdf'
      },
      { title: 'ÖSYM resmî internet sitesi', url: 'https://www.osym.gov.tr' }
    ],
    content: {
      lead:
        '2027-YKS başvuruları 4 Şubat’ta açılıp 2 Mart’ta kapanıyor; TYT 19 Haziran, AYT ve YDT 20 Haziran 2027’de. Yılın kaçırılması en kolay başvurusu ise MSÜ: son gün 10 Şubat. Aşağıdaki tarihlerin tamamını ÖSYM’nin yayımladığı takvim belgesinden aldık.',
      sections: [
        {
          id: 'yks-ve-msu-2027',
          heading: 'Üniversite adayları: YKS, MSÜ ve özel yetenek',
          paragraphs: [
            'YKS’nin üç oturumu için tek başvuru dönemi var. Ana dönemi kaçıranlar 16-18 Mart’ta geç başvuru yapabiliyor, ancak bu günlerde sınav ücreti artırımlı ödeniyor.',
            'Askerî öğrenci olmayı düşünen adaylar MSÜ’ye ayrıca başvurmalı. MSÜ başvurusu YKS başvurusundan yaklaşık üç hafta önce kapandığı için ikisini aynı güne bırakmak riskli. Spor bilimleri programlarını hedefleyenlerin takviminde bir de 1-10 Haziran’daki ÖZYES başvurusu bulunuyor.'
          ],
          table: {
            caption: 'Üniversiteye giriş sınavları, 2027',
            headers: ['Sınav', 'Başvuru', 'Geç başvuru', 'Sınav tarihi', 'Sonuç'],
            rows: [
              ['MSÜ', '13 Ocak - 10 Şubat', '16 Şubat', '20 Mart', '15 Nisan'],
              ['YKS 1. oturum (TYT)', '4 Şubat - 2 Mart', '16-18 Mart', '19 Haziran', '21 Temmuz'],
              ['YKS 2. oturum (AYT)', '4 Şubat - 2 Mart', '16-18 Mart', '20 Haziran', '21 Temmuz'],
              ['YKS 3. oturum (YDT)', '4 Şubat - 2 Mart', '16-18 Mart', '20 Haziran', '21 Temmuz'],
              ['ÖZYES (spor bilimleri)', '1-10 Haziran', '17 Haziran', '21-24 Temmuz', '18 Ağustos'],
              ['DGS', '26 Mayıs - 3 Haziran', '15 Haziran', '18 Temmuz', '12 Ağustos']
            ]
          }
        },
        {
          id: 'kpss-ve-ags-2027',
          heading: 'Kamu ve öğretmenlik: KPSS A Grubu, AGS ve ÖABT',
          paragraphs: [
            'Yayımlanan 2027 takviminde KPSS için yalnızca A Grubu oturumları yer alıyor. Takvimde B Grubu için lisans, ön lisans veya ortaöğretim oturumu yok; bu sınavları bekleyenler başvuru planını 2027’ye göre yapmamalı, ÖSYM’nin güncellemelerini izlemeli.',
            'Öğretmen adayları için AGS 8 Mayıs Cumartesi, ÖABT ise ertesi gün yapılıyor. İki sınavın başvurusu aynı dönemde alınıyor.'
          ],
          table: {
            caption: 'KPSS ve öğretmenlik sınavları, 2027',
            headers: ['Sınav', 'Başvuru', 'Geç başvuru', 'Sınav tarihi', 'Sonuç'],
            rows: [
              ['MEB-AGS', '19-29 Mart', '6 Nisan', '8 Mayıs', '11 Haziran'],
              ['MEB-AGS ÖABT', '19-29 Mart', '6 Nisan', '9 Mayıs', '11 Haziran'],
              ['KPSS A Grubu (Genel Yetenek-Genel Kültür)', '8-19 Temmuz', '28-29 Temmuz', '12 Eylül', '13 Ekim'],
              ['KPSS A Grubu (Alan Bilgisi)', '8-19 Temmuz', '28-29 Temmuz', '18-19 Eylül', '13 Ekim'],
              ['MEB-EKYS (yönetici seçme)', '6-13 Ocak', '20 Ocak', '21 Şubat', '19 Mart']
            ]
          }
        },
        {
          id: 'ales-yds-yokdil-2027',
          heading: 'Lisansüstü ve akademik: ALES, YDS, YÖKDİL',
          paragraphs: [
            'Yüksek lisans veya doktoraya güz döneminde başvuracaklar için belirleyici olan sonuç tarihleri. ALES/2 sonucu 30 Temmuz’da, YÖKDİL/2 sonucu 13 Ağustos’ta açıklanacak. Başvuracağınız enstitünün son belge tarihi bunlardan önceyse ilkbahardaki ALES/1 ve YDS/1 tek seçeneğiniz olur.'
          ],
          table: {
            caption: 'ALES ve kâğıt üzerindeki dil sınavları, 2027',
            headers: ['Sınav', 'Başvuru', 'Geç başvuru', 'Sınav tarihi', 'Sonuç'],
            rows: [
              ['YÖKDİL/1', '12-20 Ocak', '28 Ocak', '28 Şubat', '26 Mart'],
              ['YDS/1', '3-11 Şubat', '18 Şubat', '28 Mart', '21 Nisan'],
              ['ALES/1', '24 Şubat - 4 Mart', '17 Mart', '18 Nisan', '7 Mayıs'],
              ['ALES/2', '25 Mayıs - 2 Haziran', '9 Haziran', '11 Temmuz', '30 Temmuz'],
              ['YÖKDİL/2', '8-16 Haziran', '23 Haziran', '25 Temmuz', '13 Ağustos'],
              ['YDS/2', '5-13 Ekim', '20 Ekim', '21 Kasım', '10 Aralık'],
              ['ALES/3', '12-20 Ekim', '27 Ekim', '28 Kasım', '17 Aralık']
            ]
          },
          callout: {
            type: 'warning',
            title: 'e-YDS’de son günü beklemeyin',
            message:
              'Elektronik sınavlarda başvuru, e-Sınav merkezlerinin kapasitesi kadar alınıyor. Kontenjan dolarsa ÖSYM başvuruyu ilan edilen son günden önce kapatıyor. İlk e-YDS İngilizce sınavı 16 Ocak’ta, başvurusu 4-7 Ocak arasında.'
          }
        },
        {
          id: 'hukuk-ve-saglik-2027',
          heading: 'Hukuk ve sağlık alanı sınavları',
          paragraphs: [
            'Hukuk mezunları için HMGS yılda iki kez yapılıyor. İkinci HMGS ile İdari Yargı Ön Sınavı (İYÖS) takvimde aynı güne, 26 Eylül’e yazılmış durumda; ikisini de düşünenlerin başvurudan önce oturum saatlerini kılavuzdan kontrol etmesi gerekir.'
          ],
          table: {
            caption: 'Hukuk ve sağlık sınavları, 2027',
            headers: ['Sınav', 'Başvuru', 'Geç başvuru', 'Sınav tarihi', 'Sonuç'],
            rows: [
              ['TUS 1. dönem', '2-10 Şubat', '17 Şubat', '27 Mart', '22 Nisan'],
              ['HMGS/1', '5-17 Mart', '24 Mart', '25 Nisan', '14 Mayıs'],
              ['YDUS', '17-25 Mart', '1 Nisan', '2 Mayıs', '4 Haziran'],
              ['TUS 2. dönem', '5-13 Temmuz', '22 Temmuz', '22 Ağustos', '16 Eylül'],
              ['HMGS/2', '10-18 Ağustos', '25 Ağustos', '26 Eylül', '20 Ekim'],
              ['İYÖS', '10-18 Ağustos', '25 Ağustos', '26 Eylül', '20 Ekim'],
              ['DUS', '7-15 Eylül', '23 Eylül', '24 Ekim', '18 Kasım'],
              ['EUS', '22-30 Eylül', '7 Ekim', '6 Kasım', '25 Kasım']
            ]
          }
        },
        {
          id: 'takvimi-kullanirken',
          heading: 'Takvimi kullanırken bilmeniz gerekenler',
          paragraphs: [
            'ÖSYM takvimi yıl içinde yenileyebileceğini belgede açıkça belirtiyor. Sonuç tarihleri de planlanan tarihlerdir; sınavla ilgili dava açılırsa açıklama mahkeme kararından sonraya kalabilir.'
          ],
          bullets: [
            'Geç başvuru çoğu sınavda yalnızca bir gün sürer ve ücret aynı gün 23.59’a kadar kartla ödenmelidir.',
            'e-YDS, e-YÖKDİL ve e-TEP gibi elektronik sınavlarda geç başvuru günü yoktur.',
            'Başvuru yapmadan önce sınavın kılavuzunu okuyun: katılma şartları ve ücret takvimde değil kılavuzda yer alır.'
          ]
        }
      ]
    },
    faqs: [
      {
        question: 'YKS 2027 ne zaman yapılacak?',
        answer: 'TYT 19 Haziran 2027 Cumartesi, AYT ve YDT 20 Haziran 2027 Pazar günü yapılacak. Sonuçların 21 Temmuz 2027’de açıklanması planlanıyor.'
      },
      {
        question: '2027’de KPSS B Grubu sınavı var mı?',
        answer: 'ÖSYM’nin yayımladığı 2027 takviminde KPSS için yalnızca A Grubu oturumları bulunuyor. Takvim yenilenirse bu durum değişebilir.'
      },
      {
        question: 'YKS başvurusunu kaçırırsam ne olur?',
        answer: '16-18 Mart 2027 tarihlerinde geç başvuru yapabilirsiniz. Bu dönemde sınav ücreti artırımlı ödenir.'
      }
    ]
  },
  {
    id: 'post-2027-01-asgari-ucret',
    slug: '2027-asgari-ucret-net-brut-kesinti-ve-isveren-maliyeti',
    title: '2027 Asgari Ücret: Net 36.521 TL, Brüt Tutar, Kesintiler ve Fazla Mesai Hesabı',
    description:
      '2027 asgari ücretinin netten brüte hesabı, SGK ve işsizlik kesintisi, işveren maliyeti, günlük ve saatlik ücret ile fazla mesai örneği.',
    categorySlug: 'pratik-bilgiler',
    publishedAt: '2027-01-01',
    updatedAt: '2027-01-01',
    readTime: '5 dk',
    featured: true,
    trending: true,
    coverImage: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=1200&auto=format&fit=crop&q=80',
    tags: ['asgari ücret', '2027 asgari ücret', 'brüt ücret', 'fazla mesai hesaplama', 'işveren maliyeti'],
    sources: [
      {
        title: 'Çalışma ve Sosyal Güvenlik Bakanlığı: 2027 yılında geçerli olacak asgari ücret duyurusu (22 Aralık 2026)',
        url: 'https://www.csgb.gov.tr/haberler/2027-yilinda-gecerli-olacak-yeni-asgari-ucret-36-bin-521-lira-olarak-belirlendi/'
      },
      {
        title: 'Sözcü: 2027 asgari ücret net, brüt ve işveren maliyeti tablosu',
        url: 'https://www.sozcu.com.tr/asgari-ucret-ne-kadar-oldu-iste-2027-yeni-net-ve-brut-maas-tablosu-p392875'
      }
    ],
    content: {
      lead:
        '1 Ocak 2027’den itibaren net asgari ücret 36.521,10 TL. Bakanlık kararı 22 Aralık 2026’da duyurdu; artış yaklaşık yüzde 30. Bordronuzu kontrol edebilmeniz için brüt tutarı, kesintileri ve mesai ücretini hesap adımlarıyla gösteriyoruz.',
      sections: [
        {
          id: 'netten-brute',
          heading: 'Brüt ücret nasıl 42.966 TL ediyor?',
          paragraphs: [
            'Asgari ücretten gelir vergisi ve damga vergisi alınmıyor. Geriye işçinin ödediği iki kesinti kalıyor: yüzde 14 SGK primi ve yüzde 1 işsizlik sigortası. Yani net ücret, brütün yüzde 85’i.',
            'Hesabı tersine çevirmek kolay: 36.521,10 ÷ 0,85 = 42.966,00 TL. Bakanlığın duyurusunda net tutar yazıyor, brüt tutar yazmıyor; basında yayımlanan tablolardaki 42.966 TL bu hesapla birebir örtüşüyor. 42.939 TL yazan haberler de var, ancak o tutarın yüzde 85’i açıklanan net ücreti vermiyor.'
          ],
          table: {
            caption: '2027 asgari ücret bordrosu (aylık)',
            headers: ['Kalem', 'Oran', 'Tutar'],
            rows: [
              ['Brüt ücret', '-', '42.966,00 TL'],
              ['SGK işçi payı', '%14', '6.015,24 TL'],
              ['İşsizlik sigortası işçi payı', '%1', '429,66 TL'],
              ['Gelir ve damga vergisi', 'İstisna', '0 TL'],
              ['Net ücret', '-', '36.521,10 TL']
            ]
          }
        },
        {
          id: 'gunluk-saatlik-mesai',
          heading: 'Günlük, saatlik ve fazla mesai ücreti',
          paragraphs: [
            'Aylık ücret 30 güne, saatlik ücret ise aylık 225 saate bölünerek bulunur. Haftalık 45 saati aşan çalışmada saat ücreti yüzde 50 artırımlı ödenir.',
            'Örnek: Ocak ayında 10 saat fazla mesai yapan bir asgari ücretlinin brüt mesai alacağı 190,96 × 1,5 × 10 = 2.864,40 TL olur. Mesai ücretinin asgari ücreti aşan kısmı vergi istisnasının dışında kaldığı için bu tutardan SGK ve işsizlik payına ek olarak gelir ve damga vergisi de kesilir; ele geçen net tutar daha düşüktür.'
          ],
          table: {
            caption: 'Asgari ücretin gün ve saat karşılığı (brüt)',
            headers: ['Birim', 'Hesap', 'Brüt tutar'],
            rows: [
              ['Günlük', '42.966 ÷ 30', '1.432,20 TL'],
              ['Saatlik', '42.966 ÷ 225', '190,96 TL'],
              ['1 saat fazla mesai', '190,96 × 1,5', '286,44 TL']
            ]
          }
        },
        {
          id: 'isveren-maliyeti-2027',
          heading: 'İşverene maliyeti ve 2.270 TL destek',
          paragraphs: [
            'Teşviksiz hesapta bir asgari ücretlinin işverene aylık maliyeti 53.170,43 TL. Beş puanlık SGK prim teşvikinden yararlanan işyerinde bu tutar 51.022,13 TL’ye iniyor.',
            'Bakanlık, işverene verilen asgari ücret desteğini 2027 için aylık 2.270 TL olarak açıkladı. Yukarıdaki iki tutarda bu destek düşülmemiştir. Desteğin hangi işyerlerine ve kaç çalışan için verileceği SGK uygulama esaslarına bağlıdır.'
          ],
          table: {
            caption: 'Teşviksiz işveren maliyeti (aylık)',
            headers: ['Kalem', 'Tutar'],
            rows: [
              ['Brüt ücret', '42.966,00 TL'],
              ['SGK işveren payı', '9.345,11 TL'],
              ['İşsizlik sigortası işveren payı (%2)', '859,32 TL'],
              ['Toplam', '53.170,43 TL']
            ]
          }
        },
        {
          id: 'bordro-kontrol',
          heading: 'Ocak bordronuzda neye bakmalısınız?',
          paragraphs: [
            'Yeni tutar ocak ayı çalışmasından itibaren geçerli. Aralık ayına ait olup ocakta yatan maaş eski ücret üzerinden hesaplanır, bu bir hata değildir.'
          ],
          bullets: [
            'Brüt ücret satırı tam ay çalışmada 42.966 TL’nin altında olmamalı.',
            'e-Devlet’teki SGK hizmet dökümünde prime esas kazancınızın brüt ücretle uyumlu olduğunu kontrol edin.',
            'Ücretin bir bölümü elden ödeniyorsa prime esas kazanç düşük görünür; bu durum emekli aylığını ve işsizlik ödeneğini etkiler.',
            'Anlaşmazlıkta ALO 170 üzerinden bilgi alabilir veya şikâyette bulunabilirsiniz.'
          ]
        }
      ]
    },
    faqs: [
      {
        question: '2027 asgari ücret net ne kadar?',
        answer: 'Net 36.521,10 TL. Tutar 1 Ocak 2027’den itibaren geçerlidir.'
      },
      {
        question: 'Zamlı asgari ücret ne zaman yatar?',
        answer: 'Ocak ayı çalışmasının karşılığı olan maaşla birlikte yatar. Maaşını ay sonunda veya izleyen ayın başında alanlar yeni tutarı o tarihte görür.'
      },
      {
        question: 'Asgari ücretten vergi kesiliyor mu?',
        answer: 'Hayır, asgari ücret gelir ve damga vergisinden istisnadır. Kesilen tutar SGK primi ile işsizlik sigortasıdır.'
      }
    ]
  },
  {
    id: 'post-2027-01-harclar',
    slug: '2027-pasaport-ehliyet-kimlik-ve-yurt-disi-cikis-harci-ucretleri',
    title: '2027 Pasaport, Ehliyet, Kimlik Kartı ve Yurt Dışı Çıkış Harcı Ücretleri',
    description:
      'Resmî Gazete tebliğlerine göre 2027 pasaport harcı ve defter bedeli, ehliyet harcı, kimlik kartı ücreti, yurt dışı çıkış harcı ve IMEI kayıt bedeli.',
    categorySlug: 'pratik-bilgiler',
    publishedAt: '2027-01-01',
    updatedAt: '2027-01-01',
    readTime: '5 dk',
    featured: true,
    trending: true,
    coverImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&auto=format&fit=crop&q=80',
    tags: ['2027 pasaport ücreti', 'ehliyet harcı 2027', 'kimlik kartı ücreti', 'yurt dışı çıkış harcı', 'IMEI kayıt ücreti'],
    sources: [
      { title: 'Resmî Gazete 31.12.2026 (5. Mükerrer): Harçlar Kanunu Genel Tebliği, Seri No: 100', url: `${RG}-18.pdf` },
      { title: 'Resmî Gazete 31.12.2026 (5. Mükerrer): Değerli Kâğıtlar Tebliği, Sıra No: 103', url: `${RG}-8.pdf` },
      { title: 'Resmî Gazete 31.12.2026 (5. Mükerrer): Yurt Dışına Çıkış Harcı Tebliği, Seri No: 2', url: `${RG}-9.pdf` }
    ],
    content: {
      lead:
        '2027’de uzun süreli bir bordo pasaport, defter bedeliyle birlikte 18.869,50 TL’ye mal oluyor. Harçlar yüzde 27,83’lük yeniden değerleme oranına göre güncellendi ve 1 Ocak’ta yürürlüğe girdi. Tutarları 31 Aralık 2026 tarihli Resmî Gazete’de yayımlanan tebliğlerden aldık.',
      sections: [
        {
          id: 'pasaport-2027',
          heading: '2027 pasaport ücretleri',
          paragraphs: [
            'Bordo pasaportta iki ayrı ödeme yapılır: seçtiğiniz süreye göre değişen harç ve herkes için aynı olan 1.727 TL’lik defter (değerli kâğıt) bedeli.',
            'Üç yıldan uzun bütün süreler aynı harca tabi. Bu yüzden yurt dışına düzenli çıkan bir yetişkin için 4 yıllık pasaport ile 10 yıllık pasaport arasında fiyat farkı yok; 3 yıllık pasaporttan uzun süreliye geçmenin farkı ise 4.978,20 TL.'
          ],
          table: {
            caption: 'Bordo (umuma mahsus) pasaport, 2027',
            headers: ['Süre', 'Harç', 'Defter bedeli', 'Toplam'],
            rows: [
              ['6 aya kadar', '3.587,50 TL', '1.727 TL', '5.314,50 TL'],
              ['1 yıl', '5.244,80 TL', '1.727 TL', '6.971,80 TL'],
              ['2 yıl', '8.562,60 TL', '1.727 TL', '10.289,60 TL'],
              ['3 yıl', '12.164,30 TL', '1.727 TL', '13.891,30 TL'],
              ['3 yıldan uzun', '17.142,50 TL', '1.727 TL', '18.869,50 TL']
            ]
          },
          callout: {
            type: 'tip',
            title: 'Harçtan muafsanız yalnızca defter bedeli',
            message:
              '25 yaşını doldurmamış öğrenciler ile yeşil (hususi) pasaport sahipleri harç ödemez, yalnızca 1.727 TL defter bedeli yatırır. Öğrencilik kaydınızın başvuru günü sistemde aktif göründüğünden emin olun.'
          }
        },
        {
          id: 'ehliyet-2027',
          heading: '2027 ehliyet harcı ve belge bedeli',
          paragraphs: [
            'Ehliyet harcı, sınıf başına bir kez alınır. İlk kez B sınıfı ehliyet alan bir sürücü 8.634,40 TL harç ve 2.160 TL belge bedeli olmak üzere 10.794,40 TL öder. Süresi dolan ehliyeti yenilerken belge bedeli yeniden ödenir.',
            'Başvuruda ayrıca vakıf payı da tahsil ediliyor. Bu tutar incelediğimiz tebliğlerde yer almadığı için tabloya eklemedik; ödeme ekranında ayrı bir satır olarak görürsünüz. Kurs, sınav ve sağlık raporu masrafları da bu hesaba dahil değildir.'
          ],
          table: {
            caption: 'Sürücü belgesi harçları, 2027',
            headers: ['Belge', 'Harç', 'Belge bedeli dahil'],
            rows: [
              ['A sınıfı (A1 ve A2 dahil)', '2.863,20 TL', '5.023,20 TL'],
              ['B sınıfı', '8.634,40 TL', '10.794,40 TL'],
              ['F ve H sınıfı', '2.863,20 TL', '5.023,20 TL'],
              ['Diğer sınıflar', '14.407,90 TL', '16.567,90 TL'],
              ['Uluslararası sürücü belgesi', '5.752,40 TL', 'Başvuru kurumuna sorun']
            ]
          }
        },
        {
          id: 'kimlik-cikis-imei-2027',
          heading: 'Kimlik kartı, yurt dışı çıkış harcı ve IMEI',
          paragraphs: [
            'Kimlik kartını kaybetmek, yıpranma veya bilgi değişikliği nedeniyle yenilemenin iki katına mal oluyor. Yurt dışı çıkış harcı ise 1.250 TL’den 1.590 TL’ye yükseldi.'
          ],
          table: {
            caption: 'Sık ödenen diğer bedeller, 2027',
            headers: ['İşlem', 'Tutar'],
            rows: [
              ['Kimlik kartı değiştirme', '281 TL'],
              ['Kayıp nedeniyle kimlik kartı', '562 TL'],
              ['Yurt dışına çıkış harcı', '1.590 TL'],
              ['Yurt dışından getirilen telefonun kullanım izni (IMEI)', '69.358 TL'],
              ['Aile cüzdanı', '1.537 TL'],
              ['Motorlu araç tescil belgesi', '1.932 TL']
            ]
          }
        },
        {
          id: 'yil-sonu-odeme',
          heading: 'Örnek: Tek kişilik ilk yurt dışı seyahatinin resmî masrafı',
          paragraphs: [
            'Pasaportu olmayan ve 1 yıllık pasaport çıkaran bir yetişkin düşünelim: 6.971,80 TL pasaport ile 1.590 TL çıkış harcı, toplam 8.561,80 TL eder. Aynı kişi uzun süreli pasaport seçerse toplam 20.459,50 TL olur. 25 yaş altı bir öğrencide ise hesap 1.727 + 1.590 = 3.317 TL’ye iner. Vize ve sigorta bu tutarlara dahil değildir.'
          ],
          bullets: [
            'Ödemeyi randevudan önce Gelir İdaresi’nin Dijital Vergi Dairesi’nden veya bankanızın harç ödeme menüsünden yapın.',
            'Ödeme ekranında T.C. kimlik numarasını başvuru sahibine göre girin; çocuk için ödeme yapıyorsanız çocuğun numarasını yazın.',
            'Arama sonuçlarındaki “harç ödeme” reklamlarına değil, adresi .gov.tr ile biten siteye girin.'
          ]
        }
      ]
    },
    faqs: [
      {
        question: '2027’de 10 yıllık pasaport ne kadar?',
        answer: 'Harç 17.142,50 TL, defter bedeli 1.727 TL; toplam 18.869,50 TL. Üç yıldan uzun tüm süreler için tutar aynıdır.'
      },
      {
        question: 'Öğrenci pasaportu 2027’de ne kadar?',
        answer: 'Harç muafiyetinden yararlanan 25 yaş altı öğrenciler yalnızca 1.727 TL defter bedeli öder.'
      },
      {
        question: 'B sınıfı ehliyet harcı 2027’de kaç TL?',
        answer: 'Harç 8.634,40 TL, sürücü belgesi bedeli 2.160 TL’dir. Toplam 10.794,40 TL’ye vakıf payı ayrıca eklenir.'
      }
    ]
  }
];
