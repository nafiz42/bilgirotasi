import { Post } from "@/types";

export const bilgirotasiEgitimPratikPosts: Post[] = [
  {
    "id": "bilgirotasi-egitim-dgs",
    "slug": "dgs-nedir-nasil-hazirlanilir-puan-hesaplama-ve-tercih-rehberi",
    "title": "DGS (Dikey Geçiş Sınavı) Nedir? Puan Hesaplama, ÖBP Katsayısı ve Tercih Rehberi",
    "description": "Ön lisans mezunlarının 4 yıllık lisans bölümlerine geçişini sağlayan DGS’nin 100 soruluk yapısı, ham puan barajı, ÖBP katsayı kesintisi, Tablo-2 tercihleri ve hazırlık stratejisi.",
    "categorySlug": "egitim-sinavlar",
    "authorId": "author-2",
    "publishedAt": "2026-10-29",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "DGS",
      "Dikey Geçiş Sınavı",
      "ÖSYM",
      "Ön Lisans",
      "ÖBP",
      "Üniversite"
    ],
    "sources": [
      {
        "title": "ÖSYM Dikey Geçiş Sınavı (DGS) Resmi Sayfası ve Kılavuzlar",
        "url": "https://www.osym.gov.tr/"
      },
      {
        "title": "YÖK Dikey Geçiş Yönetmeliği",
        "url": "https://www.yok.gov.tr/"
      }
    ],
    "content": {
      "lead": "Dikey Geçiş Sınavı (DGS), meslek yüksekokulları ile açıköğretim ön lisans programlarından mezun olan veya mezuniyet aşamasındaki öğrencilerin, kendi alanlarıyla ilişkili 4 yıllık lisans bölümlerine geçebilmesi için ÖSYM tarafından yılda bir kez uygulanan merkezi sınavdır. Bilgi ezberinden çok okuduğunu anlama, temel cebir ve mantıksal akıl yürütme hızını ölçer.",
      "sections": [
        {
          "id": "dgs-soru-sayisi-sure-ve-puan-hesaplama",
          "heading": "1. DGS Soru Dağılımı, 135 Dakika Süre ve ÖBP Katsayı Tablosu",
          "paragraphs": [
            "ÖSYM’nin güncellediği sınav yapısında DGS tek oturumda uygulanır ve adaylara 50 Sayısal, 50 Sözel olmak üzere toplam 100 soru için 135 dakika (2 saat 15 dakika) cevaplama süresi tanınır. Sınavda 4 yanlış cevap 1 doğru cevabı götürür; bu nedenle hiç fikir yürütülemeyen soruları boş bırakmak net kaybını önler.",
            "Sınav puanına eklenen Ön Lisans Başarı Puanı (ÖBP), 100’lük sistemdeki mezuniyet notunuzun 0,8 ile çarpılmasıyla (40 ile 80 arasında) belirlenir. Bu değer normal adaylarda 0,60 katsayısıyla çarpılarak yerleştirme puanına 24 ile 48 puan arasında katkı sağlar. Daha önceki sınavda DGS ile bir programa yerleşen adaylarda ise ertesi yıl katsayı 0,45’e düşürülür."
          ],
          "table": {
            "caption": "DGS Sınav Yapısı, Puan Türü Ağırlıkları ve ÖBP Katsayı Özeti",
            "headers": [
              "Ölçüt / Puan Türü",
              "Sayısal Test (50 Soru)",
              "Sözel Test (50 Soru)",
              "ÖBP Katsayısı ve Kritik Kural"
            ],
            "rows": [
              [
                "DGS Sayısal (SAY)",
                "Yüksek ağırlık (~3,0 standart katsayı)",
                "Düşük ağırlık (~0,6 standart katsayı)",
                "Mühendislik, Mimarlık, Hemşirelik, Bilgisayar Bilimleri"
              ],
              [
                "DGS Sözel (SÖZ)",
                "Düşük ağırlık (~0,6 standart katsayı)",
                "Yüksek ağırlık (~3,0 standart katsayı)",
                "Türkçe, İletişim, Gastronomi, Okul Öncesi, Özel Eğitim"
              ],
              [
                "DGS Eşit Ağırlık (EA)",
                "Dengeli ağırlık (~1,8 standart katsayı)",
                "Dengeli ağırlık (~1,8 standart katsayı)",
                "Hukuk, İşletme, Psikoloji, YBS, Uluslararası İlişkiler"
              ],
              [
                "Normal ÖBP Katkısı",
                "En az 1 net zorunlu",
                "En az 1 net zorunlu",
                "ÖBP × 0,60 (yerleştirme puanına +24 ile +48 puan)"
              ],
              [
                "Kırık ÖBP (Ertesi Yıl)",
                "En az 1 net zorunlu",
                "En az 1 net zorunlu",
                "ÖBP × 0,45 (önceki yıl yerleşenlerde +18 ile +36 puan)"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "0,5 Ham Puan Kuralı Güncellendi: Her İki Testten En Az 1 Net Şartı",
            "message": "Geçmiş yıllarda 0,5 ham puan olarak bilinen baraj, güncel ÖSYM DGS kılavuzlarında her iki testten ayrı ayrı en az 1 ham puan (en az 1 net) şeklinde uygulanmaktadır. Sayısal testte 50 sorunun tamamını doğru yapsanız bile Sözel testte 1 netin altında (örneğin 0,75 net) kalırsanız hiçbir DGS puanınız hesaplanmaz."
          }
        },
        {
          "id": "dgs-konu-dagilimi-ve-sure-yonetimi",
          "heading": "2. Sınav İçeriği ve 135 Dakikada Soru Başına Süre Yönetimi",
          "paragraphs": [
            "DGS’de soru başına ortalama 1,35 dakika düşer; ancak uzun paragraf ve sayısal/sözel mantık blokları bu ortalamayı zorlar. Hedeflediğiniz puan türünün ana testine 85–95 dakika ayırıp ikinci testten hızlı net toplayabileceğiniz kolay soruları seçmek en rasyonel stratejidir."
          ],
          "bullets": [
            "Sayısal Test (50 Soru): Temel kavramlar, rasyonel ve üslü/köklü sayılar, denklem-eşitsizlik, problemler (12–15 soru), sayısal mantık (8–10 soru) ve 6–7 temel geometri sorusundan oluşur.",
            "Sözel Test (50 Soru): Sözcükte/cümlede anlam, paragrafta ana düşünce ve yardımcı düşünce (yaklaşık 35 soru) ile tablo-sıralama tabanlı 2 grup sözel mantık (7–8 soru) sorusunu kapsar.",
            "Çapraz Test Sigortası: Sayısal adayları Sözel testin ilk 10–12 kısa anlam sorusunu, Sözel adayları ise Sayısal testin ilk 6–8 dört işlem ve temel cebir sorusunu mutlaka çözerek hem 1 ham puan barajını garantiye almalı hem de standart sapma avantajı elde etmelidir.",
            "Kırık ÖBP Tuzağı: Bir lisans programına yerleşip kayıt yaptırmasanız dahi ertesi yıl ÖBP katsayınız 0,45’e düşer; bu nedenle gerçekten gitmeyeceğiniz bir bölümü tercih listenize eklememelisiniz."
          ]
        },
        {
          "id": "dgs-hazirlik-ve-tercih-adimlari",
          "heading": "3. DGS Hazırlık, Tablo-2 Geçiş Kontrolü ve İntibak Süreci",
          "paragraphs": [
            "DGS kontenjanları YKS’ye kıyasla çok daha dar olduğu için (pek çok devlet üniversitesinde bölüm başına 1–5 kontenjan) yalnızca yüksek net çıkarmak değil, ön lisans diplomanızın geçiş hakkı tanıdığı lisans programlarını erkenden doğrulamak gerekir."
          ],
          "steps": [
            {
              "title": "ÖSYM Tablo-2 Geçiş Bölümlerini Doğrulayın",
              "description": "Mezun olduğunuz veya okuduğunuz ön lisans programından hangi 4 yıllık örgün ve açıköğretim lisans bölümlerine geçebileceğinizi güncel DGS Kılavuzu Tablo-2’den kontrol ederek puan türünüzü (SAY, SÖZ veya EA) kesinleştirin."
            },
            {
              "title": "Günlük Problem ve Paragraf Rutini Kurun",
              "description": "İlk 12 temel matematik konusunu tamamladıktan sonra her gün süre tutarak 25–30 paragraf ve 20–25 problem sorusu çözün; okuma hızı DGS’de bilgi kadar belirleyicidir."
            },
            {
              "title": "Çıkmış DGS ve ALES Mantık Sorularını Tarayın",
              "description": "Son 6 yılın çıkmış DGS kitapçıklarıyla birlikte ALES sayısal ve sözel mantık sorularını çözerek ÖSYM’nin soru kurgulama diline ve tablo oluşturma pratiğine alışın."
            },
            {
              "title": "Tercih Öncesi İntibak ve Ders Muafiyeti Yönetmeliğini İnceleyin",
              "description": "Devlet ve vakıf üniversitelerinin ders muafiyeti politikaları farklıdır. Tercih edeceğiniz üniversitelerin öğrenci işleri sayfalarından DGS intibak şartlarını ve muafiyet kredi üst sınırını inceleyin."
            }
          ],
          "callout": {
            "type": "tip",
            "title": "Son Sınıf Öğrencileri İçin Mezuniyet ve Şartlı Kayıt Takvimi",
            "message": "Alttan dersi veya yaz stajı kalan son sınıf öğrencileri DGS’ye girip tercih yapabilir. Kayıt tarihinde henüz mezun olamadıysanız üniversiteler genellikle güz dönemi sonuna kadar (YÖK’ün belirlediği tarihe dek) şartlı kayıt hakkı tanır; staj veya tek ders sınavınızı bu süre içinde bitirmeniz gerekir."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "DGS’de sadece Sayısal veya sadece Sözel test çözsem puanım hesaplanır mı?",
        "answer": "Hayır. Güncel ÖSYM DGS kılavuzuna göre Sayısal, Sözel ve Eşit Ağırlık puanlarınızın hesaplanabilmesi için hem Sayısal hem de Sözel testin ikisinden de ayrı ayrı en az 1 ham puan (en az 1 net) çıkarmanız zorunludur."
      },
      {
        "question": "Alttan dersi veya stajı kalan öğrenci DGS’ye girebilir mi?",
        "answer": "Evet, sınava başvurabilir ve tercih yapabilirsiniz. Yerleştiğiniz takdirde kesin kayıt döneminde mezuniyet belgesi sunamazsanız üniversiteniz tarafından ilgili dönemin belirlenen tarihine kadar şartlı kayıt yapılır; bu sürede mezuniyet şartını tamamlayamazsanız kaydınız silinir."
      },
      {
        "question": "DGS ile kazanılan 4 yıllık bölümde kaçıncı sınıftan başlanır?",
        "answer": "Sabit bir sınıf kuralı yoktur. Yerleştiğiniz fakültenin intibak komisyonu, ön lisans transkriptinizdeki derslerin içerik ve AKTS uyumunu değerlendirerek muafiyetlerinizi belirler; genellikle 2. veya 3. sınıftan (bazen ders yoğunluğuna göre 1. sınıftan) başlanır."
      },
      {
        "question": "DGS ile açıköğretim lisans bölümlerine de geçilebilir mi?",
        "answer": "Evet. ÖSYM Tablo-2’de ön lisans alanınızla uyumlu gösterilen Anadolu AÖF, Atatürk ATA-AÖF ve İstanbul AUZEF lisans programlarını (örneğin İşletme, İktisat, Yönetim Bilişim Sistemleri) tercih ederek 5. yarıyıldan (3. sınıftan) devam edebilirsiniz."
      },
      {
        "question": "DGS puanı kaç yıl geçerlidir ve ek yerleştirme yapılır mı?",
        "answer": "DGS puanı yalnızca sınavın yapıldığı yılın merkezi yerleştirmesinde ve varsa aynı yılın ek yerleştirmesinde geçerlidir; bir sonraki yıla devredilmez."
      }
    ]
  },
  {
    "id": "bilgirotasi-egitim-ales",
    "slug": "ales-nedir-kimler-girebilir-puan-turleri-ve-gecerlilik-suresi",
    "title": "ALES Nedir, Kimler Girmeli? Sayısal, Sözel, EA Puan Ağırlıkları ve 5 Yıl Geçerlilik Rehberi",
    "description": "Tezli yüksek lisans, doktora ve öğretim/araştırma görevlisi kadrolarında aranan ALES’in soru dağılımı, puan ağırlık tablosu, 5 yıl geçerlilik kuralı ve hazırlık taktikleri.",
    "categorySlug": "egitim-sinavlar",
    "authorId": "author-2",
    "publishedAt": "2026-10-26",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "ALES",
      "Yüksek Lisans",
      "Akademik Kariyer",
      "ÖSYM",
      "Doktora",
      "Puan Hesaplama"
    ],
    "sources": [
      {
        "title": "ÖSYM ALES Sınav Takvimi ve Başvuru Kılavuzları",
        "url": "https://www.osym.gov.tr/"
      },
      {
        "title": "YÖK Lisansüstü Eğitim ve Öğretim Yönetmeliği",
        "url": "https://www.yok.gov.tr/"
      }
    ],
    "content": {
      "lead": "Akademik Personel ve Lisansüstü Eğitimi Giriş Sınavı (ALES), Türkiye’deki üniversitelerin tezli yüksek lisans ve doktora programlarına başvurmak ya da öğretim görevlisi ve araştırma görevlisi kadrolarına atanmak isteyen adayların girdiği merkezi ÖSYM sınavıdır. Yılda üç kez (ALES/1, ALES/2, ALES/3) düzenlenir ve açıklanan puanlar 5 yıl geçerliliğini korur.",
      "sections": [
        {
          "id": "ales-puan-turleri-agirliklari-ve-gecerlilik",
          "heading": "1. ALES Soru Yapısı, Puan Türü Ağırlıkları ve 5 Yıllık Geçerlilik Tablosu",
          "paragraphs": [
            "ALES tek oturumda uygulanır; 50 soruluk Sayısal Test ve 50 soruluk Sözel Test olmak üzere toplam 100 soru için adaylara 150 dakika (2,5 saat) süre verilir. Her testte 4 yanlış cevap 1 doğruyu götürür ve tüm puan türleri 100 tam puan üzerinden hesaplanır.",
            "Bir aday tek bir sınavla Sayısal, Sözel ve Eşit Ağırlık olmak üzere üç farklı ALES puanı elde eder. Hangi enstitüye veya akademik ilana başvuracaksanız ilanda belirtilen puan türündeki test ağırlığına göre çalışma önceliğinizi belirlemeniz gerekir."
          ],
          "table": {
            "caption": "ALES Puan Türleri, Test Ağırlıkları, Asgari Barajlar ve Geçerlilik Özeti",
            "headers": [
              "Puan Türü",
              "Sayısal Ağırlık",
              "Sözel Ağırlık",
              "Kullanıldığı Başlıca Alanlar",
              "Asgari Baraj & Geçerlilik"
            ],
            "rows": [
              [
                "ALES Sayısal (SAY)",
                "%75",
                "%25",
                "Mühendislik, Fen Bilimleri, Mimarlık, Sağlık Bilimleri",
                "Tezli YL: ≥55 | Akademik Kadro: ≥70 | 5 Yıl"
              ],
              [
                "ALES Sözel (SÖZ)",
                "%25",
                "%75",
                "Türk Dili, Tarih, İletişim, İlahiyat, Güzel Sanatlar",
                "Tezli YL: ≥55 | Akademik Kadro: ≥70 | 5 Yıl"
              ],
              [
                "ALES Eşit Ağırlık (EA)",
                "%50",
                "%50",
                "Hukuk, İktisat, İşletme, Psikoloji, Eğitim Bilimleri",
                "Tezli YL: ≥55 | Akademik Kadro: ≥70 | 5 Yıl"
              ],
              [
                "Doktora (Lisans Sonrası)",
                "Alana göre",
                "Alana göre",
                "Bütünleşik doktora (yüksek lisans yapmadan geçiş)",
                "En az 80 ALES puanı + 3,00/4,00 AGNO | 5 Yıl"
              ],
              [
                "Tezsiz Yüksek Lisans",
                "Gerekmez",
                "Gerekmez",
                "Profesyonel / akşam / uzaktan tezsiz programlar",
                "YÖK mevzuatına göre ALES şartı aranmaz"
              ]
            ]
          },
          "callout": {
            "type": "info",
            "title": "5 Yıllık Geçerlilikte En Yüksek Puan Avantajı",
            "message": "ALES sonuçları açıklandığı tarihten itibaren tam 5 yıl geçerlidir. Bu 5 yıl içinde birden fazla ALES’e girerseniz yeni puanınız eskisini iptal etmez; başvuru yaparken geçerlilik süresi dolmamış sonuçlarınız arasından en yüksek puanlı belgeyi kullanabilirsiniz."
          }
        },
        {
          "id": "ales-kimler-girebilir-ve-kullanim-alanlari",
          "heading": "2. ALES’e Kimler Girebilir? Lisansüstü ve Akademik Kadro Şartları",
          "paragraphs": [
            "ALES’e başvurabilmek için bir lisans programından mezun olmak şart değildir; mezuniyet aşamasındaki lisans 3. ve 4. sınıf öğrencileri ile yurt dışında lisans eğitimi görüp denklik sürecinde olan adaylar da sınava girebilir. Yabancı uyruklu adaylar da yükseköğretim kurumlarının belirlediği kontenjanlarda ALES puanını sunabilir."
          ],
          "bullets": [
            "Tezli Yüksek Lisans: YÖK alt sınırı 55 puandır; ancak ODTÜ, İTÜ, Boğaziçi, Hacettepe gibi yüksek talepli üniversiteler enstitü bazında 65–75 arası taban şartı koyabilir ve ALES’in yerleştirme notuna katkısı en az %50 olur.",
            "Doktora Başvuruları: Yüksek lisans mezunu adaylar için YÖK tabanı 55 (bazı üniversitelerde 60–70), doğrudan lisans diplomasıyla doktora yapacaklar için ise en az 80 ALES puanıdır.",
            "Öğretim ve Araştırma Görevlisi Kadroları: YÖK Öğretim Üyesi Dışındaki Öğretim Elemanı Kadrolarına Yapılacak Atamalarda en az 70 ALES puanı zorunludur; ön değerlendirmede ALES %60 (araştırma görevlisinde %60 ALES + %40 yabancı dil) ağırlığa sahiptir.",
            "Yurt Dışına Lisansüstü Eğitim (YLSY): Millî Eğitim Bakanlığı’nın 1416 sayılı Kanun kapsamındaki YLSY burslarında da ilgili puan türünden güncel ALES skoru (genellikle 70–75+) esas alınır."
          ]
        },
        {
          "id": "ales-sure-yonetimi-ve-hazirlik-stratejisi",
          "heading": "3. 150 Dakikada Yüksek ALES Puanı İçin 4 Adımlı Çalışma Planı",
          "paragraphs": [
            "ALES soruları lise müfredatındaki yoğun formül bilgisinden ziyade hızlı okuma, tablo-grafik yorumlama ve mantıksal çıkarım yeteneğini sınar. Özellikle son yıllarda Sözel Test’te akademik metin uzunlukları, Sayısal Test’te ise yeni nesil veri analizi ve sayısal mantık soruları ağırlık kazanmıştır."
          ],
          "steps": [
            {
              "title": "Ağırlıklı Testten Başlayarak Süre Bütçesi Oluşturun",
              "description": "Örneğin ALES Sayısal hedefliyorsanız ilk 95–100 dakikayı 50 soruluk Sayısal Test’e, kalan 50–55 dakikayı ise Sözel Test’in hızlı çözülebilen anlam ve tekli paragraf sorularına ayırın."
            },
            {
              "title": "Sayısal ve Sözel Mantık Gruplarını Sona Bırakmayın",
              "description": "Her testin son 7–8 sorusunu oluşturan mantık blokları zihin yorgunken ciddi zaman kaybettirir. Doğru tablo kurulduğunda tek şemayla 3–4 soru birden çözüldüğü için bu bloklara dinçken bakmak net kazandırır."
            },
            {
              "title": "Son 5 Yılın Çıkmış 15 ALES Kitapçığını Deneme Olarak Çözün",
              "description": "Yılda 3 sınav yapıldığı için ÖSYM’nin elinde devasa bir güncel arşiv bulunur. Piyasa denemelerinden önce son 5 yılın tüm ALES kitapçıklarını kronometreyle çözmek en gerçekçi puan provasını verir."
            },
            {
              "title": "Geometri ve Temel Cebir Eksiklerini Hızla Kapatın",
              "description": "Sayısal Test’teki 6–7 geometri sorusu genellikle temel üçgen, çember ve analitik kurallarına dayanır; bu soruları pas geçmemek 80+ puan bandına çıkarken büyük fark yaratır."
            }
          ],
          "callout": {
            "type": "tip",
            "title": "3. ve 4. Sınıfta ALES’e Girmenin Stratejik Faydası",
            "message": "Puan 5 yıl geçerli olduğu için lisans 3. sınıfın baharında veya 4. sınıfın güz döneminde ALES’e girip hedeflediğiniz skoru cebe koymak, mezuniyet yılındaki tez, staj ve YDS/YÖKDİL hazırlığı sırasında büyük zaman kazandırır."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "ALES puanı kaç yıl geçerlidir ve yeni sınava girince eski puan yanar mı?",
        "answer": "ALES sonuçları açıklandığı tarihten itibaren 5 yıl boyunca geçerlidir. Daha sonra tekrar ALES’e girip düşük puan alsanız bile önceki yüksek puanınız geçerlilik süresi dolana kadar yanmaz; istediğiniz sonucu kullanabilirsiniz."
      },
      {
        "question": "Lisans öğrencileri mezun olmadan ALES’e girebilir mi?",
        "answer": "Evet. ÖSYM kılavuzuna göre lisans programlarının 3. ve 4. sınıf öğrencileri henüz mezun olmadan ALES’e başvurup sınava girebilir ve aldıkları puanı mezuniyet sonrası başvurularında 5 yıl boyunca kullanabilirler."
      },
      {
        "question": "Tezsiz yüksek lisans veya uzaktan eğitim programları için ALES şart mı?",
        "answer": "Hayır. YÖK Lisansüstü Eğitim Yönetmeliği uyarınca tezsiz yüksek lisans programlarına öğrenci kabulünde ALES puanı aranmaz; yalnızca lisans mezuniyet ortalaması (ve varsa kurum içi mülakat) değerlendirilir."
      },
      {
        "question": "ALES’te her iki testi de çözmek zorunlu mu?",
        "answer": "Puanınızın hesaplanabilmesi için Sayısal veya Sözel testten en az 0,5 ham puan çıkarmanız yeterlidir; ancak tek test çözmek tüm puan türlerinde %25 ila %50’lik katkıyı sıfırlayacağı için hedef puanınız ne olursa olsun ikinci testten de mutlaka net toplanmalıdır."
      },
      {
        "question": "ALES puanı kaç netle 70 veya 80 puan gelir?",
        "answer": "Puanlar standart sapmaya göre her dönem değişmekle birlikte, ağırlıklı testten yaklaşık 35–38 net ve ikinci testten 15–20 net bandı çoğu dönemde 70–75 puan aralığını; ağırlıklı testte 42+ net ve ikinci testte 25+ net ise 80–85+ bandını yakalamaktadır."
      }
    ]
  },
  {
    "id": "bilgirotasi-egitim-yds-yokdil",
    "slug": "yds-ve-yokdil-arasindaki-farklar-hangisine-girilmeli",
    "title": "YDS, e-YDS ve YÖKDİL Arasındaki Farklar Nelerdir? Hangisine Girilmeli? (Karşılaştırma)",
    "description": "ÖSYM tarafından düzenlenen YDS, e-YDS ve YÖKDİL sınavlarının alan ayrımı, soru tipleri, dil tazminatı ve yüksek lisans geçerlilik farkları ile stratejik seçim rehberi.",
    "categorySlug": "egitim-sinavlar",
    "authorId": "author-2",
    "publishedAt": "2026-10-22",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "YDS",
      "e-YDS",
      "YÖKDİL",
      "Yabancı Dil Sınavı",
      "ÖSYM",
      "Yüksek Lisans"
    ],
    "sources": [
      {
        "title": "ÖSYM YDS, e-YDS ve YÖKDİL Sınav Kılavuzları",
        "url": "https://www.osym.gov.tr/"
      },
      {
        "title": "YÖK Yabancı Dil Eşdeğerlik Duyuruları",
        "url": "https://www.yok.gov.tr/"
      }
    ],
    "content": {
      "lead": "Lisansüstü eğitim, doçentlik başvurusu, TUS/DUS uzmanlık süreci veya kamu kurumlarında yabancı dil tazminatı için puan arayan adayların önünde üç resmi seçenek bulunur: YDS, e-YDS ve YÖKDİL. Üç sınav da 80 soru ve 180 dakika formatında uygulanıp yanlışlar doğruyu götürmese de kullanım yetkileri, soru tipleri ve kelime kapsamları belirgin biçimde ayrışır.",
      "sections": [
        {
          "id": "yds-eyds-yokdil-karsilastirma-tablosu",
          "heading": "1. YDS, e-YDS ve YÖKDİL Kapsamlı Karşılaştırma Tablosu",
          "paragraphs": [
            "Sınav tercihinde yapılan en yaygın hata, yalnızca “daha kolay” olduğu düşüncesiyle YÖKDİL’e girip ardından puanın kamu kurumundaki dil tazminatında veya KPSS A grubu atamalarında geçmediğini fark etmektir. Karar vermeden önce puanı hangi kurumda kullanacağınızı aşağıdaki karşılaştırmayla netleştirin."
          ],
          "table": {
            "caption": "YDS, e-YDS ve YÖKDİL Temel Özellikler ve Geçerlilik Karşılaştırması",
            "headers": [
              "Özellik / Kriter",
              "YDS (Basılı)",
              "e-YDS (Elektronik)",
              "YÖKDİL (Basılı)"
            ],
            "rows": [
              [
                "Soru Sayısı & Süre",
                "80 Soru / 180 Dakika",
                "80 Soru / 180 Dakika",
                "80 Soru / 180 Dakika"
              ],
              [
                "Puanlama Sistemi",
                "Soru başı 1,25 puan; yanlış doğruyu götürmez",
                "Soru başı 1,25 puan; yanlış doğruyu götürmez",
                "Soru başı 1,25 puan; yanlış doğruyu götürmez"
              ],
              [
                "Alan Ayrımı",
                "Yok (Genel akademik + günlük/sosyal karışık)",
                "Yok (YDS ile birebir eşdeğer müfredat)",
                "Var: Fen Bilimleri, Sağlık Bilimleri, Sosyal Bilimler"
              ],
              [
                "Uygulama Sıklığı",
                "Yılda 2 kez (İlkbahar ve Sonbahar)",
                "Yılda ~12 kez (İngilizce neredeyse her ay)",
                "Yılda 2 kez (YÖKDİL/1 ve YÖKDİL/2)"
              ],
              [
                "Sınav Merkezi & Sonuç",
                "81 ilde basılı; sonuç ~3 haftada açıklanır",
                "Ankara, İstanbul, İzmir, Adana; sonuç aynı gün",
                "Tüm merkezlerde basılı; sonuç ~3 haftada açıklanır"
              ],
              [
                "Diyalog / Yakın Anlam / Durum",
                "Var (5 Diyalog, 4 Restatement sorusu)",
                "Var (YDS ile aynı soru dağılımı)",
                "Yok (Yerine daha fazla kelime, çeviri ve paragraf)"
              ],
              [
                "Kamu Dil Tazminatı & KPSS",
                "Geçerli (375 sayılı KHK tazminatında 5 yıl)",
                "Geçerli (YDS ile tamamen aynı hukuki geçerlilik)",
                "Geçersiz (Tazminat ve KPSS A için kabul edilmez)"
              ],
              [
                "Akademik / YL / Doktora / TUS",
                "Tümünde geçerli",
                "Tümünde geçerli",
                "Tümünde geçerli (Yüksek lisans, doktora, doçentlik, TUS/DUS)"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "e-YDS’de Kontenjan ve Yılda 1 Başvuru Kısıtı",
            "message": "e-YDS salon kontenjanları dakikalar içinde dolabildiği için başvuru saatinde ÖSYM AİS’te hazır bulunmak gerekir. Ayrıca bir aday aynı yabancı dilden (örneğin İngilizce) aynı takvim yılı içinde yalnızca bir kez e-YDS’ye girebilir; başarısız olunursa sonraki e-YDS için gelecek yılı beklemek gerekir."
          }
        },
        {
          "id": "soru-tipleri-ve-zorluk-farki",
          "heading": "2. Soru Tiplerindeki Kritik Farklar: Neden YÖKDİL Daha Yüksek Puan Getiriyor?",
          "paragraphs": [
            "Akademik hedefi olan adayların büyük bölümü aynı çalışma süresiyle YÖKDİL’de YDS’ye kıyasla ortalama 7,5 ile 15 puan daha yüksek sonuç alabilmektedir. Bunun arkasında iki somut yapısal neden vardır: alan odaklı kelime havuzu ve soru tiplerinin daraltılmış olması."
          ],
          "bullets": [
            "Uzmanlık Kelimeleri: Sağlık çalışanı bir aday YÖKDİL Sağlık’ta tıbbi terminolojiye ve klinik araştırma metinlerine aşina olduğu için okuma parçalarını çok daha hızlı çözer; YDS’de ise tarih, arkeoloji, ekonomi ve biyoloji metinleri karışık gelir.",
            "Elenen Zorlu Soru Tipleri: YDS’de adayların en çok çeldiriciye düştüğü 5 Diyalog Tamamlama ve 4 Yakın Anlamlı Cümle (Restatement) sorusu YÖKDİL’de yer almaz.",
            "Bağlaç ve Kelime Yoğunluğu: YÖKDİL’de ilk 20 sorudaki kelime, tense, edat (preposition) ve bağlaç (conjunction) soruları doğrudan şablon bilgisiyle hızlı puan toplama imkânı verir; YDS’de ise cümle yapıları daha girift ve deyimsel (phrasal verb / idiom) ifadeler daha fazladır.",
            "Boş Bırakmama Kuralı: Her üç sınavda da 4 yanlış 1 doğruyu götürmediği için sürenin son 3 dakikasında boş kalan her soruyu mantıklı tahminle işaretlemek zorunlu bir sınav disiplinidir."
          ]
        },
        {
          "id": "hedefe-gore-sinav-secimi-ve-calisma-rotasi",
          "heading": "3. Hedefinize Göre Doğru Sınavı Seçme ve 12 Haftalık Çalışma Rotası",
          "paragraphs": [
            "Hangi sınava gireceğinizi netleştirdikten sonra salt gramer ezberine takılıp kalmak yerine, sınavın %60’ından fazlasını oluşturan okuma-anlama, bağlaç ve akademik kelime havuzuna odaklanan dengeli bir program kurmalısınız."
          ],
          "steps": [
            {
              "title": "Kurum Şartını ve Hedef Barajı Doğrulayın",
              "description": "Kamu dil tazminatı (A–E düzeyi) veya uzman yardımcılığı hedefliyorsanız YDS/e-YDS seçin. Yalnızca tezli yüksek lisans (50–65), doktora/doçentlik (55+) veya TUS/DUS (50) gerekiyorsa kendi alanınızdan YÖKDİL’i seçin."
            },
            {
              "title": "Bağlaçlar ve Akademik Kelime Listesini İlk 4 Haftada Bitirin",
              "description": "Zıtlık, neden-sonuç ve koşul bağlaçları hem ilk 20 soruda hem de cümle tamamlama ve paragraf sorularında anahtar görevi görür; her gün 25 yeni akademik kelimeyi bağlam içinde cümleyle öğrenin."
            },
            {
              "title": "Her Gün 3 Akademik Paragraf Çevirisi ve Analizi Yapın",
              "description": "Sadece şık işaretlemek yerine metindeki özne-fiil dizilimini ve geçiş ifadelerini çözerek okuma hızınızı geliştirin; 180 dakikanın 75 dakikasını 5 paragraf metnine (15–20 soru) ayırabilecek kondisyona ulaşın."
            },
            {
              "title": "Çıkmış ÖSYM Kitapçıklarıyla Sınav Provası Yapın",
              "description": "Son 4 haftada yalnızca ÖSYM’nin yayımladığı gerçek YDS veya YÖKDİL kitapçıklarını 180 dakikalık bloklar hâlinde çözerek çeldirici kalıplarını (aşırı genelleme, kapsam dışı bilgi, zaman kayması) tanıyın."
            }
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Yüksek lisans ve doktora başvurularında YDS mi YÖKDİL mi daha avantajlıdır?",
        "answer": "YÖK nezdinde yüksek lisans, doktora, doçentlik ve akademik kadro başvurularında YÖKDİL puanı YDS ile birebir aynı değerde kabul edilir. Kendi alanınıza uygun metinler çıktığı ve diyalog/restatement soruları bulunmadığı için çoğu akademik aday YÖKDİL’de daha hızlı puan yükseltir."
      },
      {
        "question": "YÖKDİL puanı ile kamu kurumlarında yabancı dil tazminatı alınabilir mi?",
        "answer": "Hayır. 375 sayılı KHK kapsamındaki memur yabancı dil tazminatı ödemelerinde ve KPSS A grubu kadrolarında yalnızca YDS veya e-YDS (veya ÖSYM eşdeğerliği olan uluslararası sınavlar) geçerlidir."
      },
      {
        "question": "YDS ve YÖKDİL puanları kaç yıl geçerlidir?",
        "answer": "Kamu kurumlarında dil tazminatı için YDS/e-YDS puanı 5 yıl geçerlidir. Yüksek lisans, doktora ve doçentlik gibi akademik başvurularda ise YÖK mevzuatı uyarınca YDS ve YÖKDİL puanlarında 5 yıllık süre sınırı uygulanmaz (bazı üniversiteler kendi senato kararıyla son 5 yıl şartı koyabileceği için ilan metni kontrol edilmelidir)."
      },
      {
        "question": "YÖKDİL’de kendi mezuniyet alanımdan farklı bir alandan (örneğin Fen yerine Sosyal) sınava girebilir miyim?",
        "answer": "Çoğu üniversite enstitüsü alan ayrımına bakmaksızın YÖKDİL puanını kabul etse de bazı Sağlık veya Fen Bilimleri enstitüleri adayın kendi alanından YÖKDİL puanı şartı koyabilmektedir; başvuru yapacağınız üniversitenin güncel ilanını kontrol etmeniz önemlidir."
      },
      {
        "question": "e-YDS’ye aynı yıl içinde birden fazla kez girilebilir mi?",
        "answer": "Hayır, ÖSYM kılavuzuna göre bir aday aynı takvim yılı içinde aynı dilden en fazla 1 kez e-YDS’ye girebilir; ancak aynı yıl içinde yapılan basılı YDS’lere (YDS/1 ve YDS/2) ve YÖKDİL’e ek olarak katılmasında hiçbir engel yoktur."
      }
    ]
  },
  {
    "id": "bilgirotasi-egitim-osym-ais",
    "slug": "osym-ais-aday-islemleri-sistemi-basvuru-ve-tercih-rehberi",
    "title": "ÖSYM AİS Başvuru, Şifre Yenileme ve e-Devlet ile Giriş Rehberi (Fotoğraf & Ödeme)",
    "description": "ÖSYM AİS (ais.osym.gov.tr) üzerinden e-Devlet ile şifresiz giriş, AİS şifre yenileme, ilk kez aday kaydı, çipli kimlikten 50 ay fotoğraf güncelleme, odeme.osym.gov.tr ödeme ve geç başvuru rehberi.",
    "categorySlug": "egitim-sinavlar",
    "authorId": "author-2",
    "publishedAt": "2026-10-19",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "trending": true,
    "coverImage": "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "ÖSYM",
      "AİS",
      "Şifre Yenileme",
      "e-Devlet",
      "Sınav Başvurusu",
      "Fotoğraf Güncelleme",
      "Tercih İşlemleri"
    ],
    "sources": [
      {
        "title": "ÖSYM Aday İşlemleri Sistemi (AİS)",
        "url": "https://ais.osym.gov.tr/"
      },
      {
        "title": "ÖSYM Kartlı Ödeme Sistemi (e-Ödemeler)",
        "url": "https://odeme.osym.gov.tr/"
      },
      {
        "title": "ÖSYM Resmi İnternet Sitesi ve Duyurular",
        "url": "https://www.osym.gov.tr/"
      }
    ],
    "content": {
      "lead": "YKS, KPSS, ALES, DGS, MSÜ ve YDS başta olmak üzere tüm merkezi sınavların başvuru, tercih, şifre yönetimi ve sınava giriş belgesi işlemleri ÖSYM Aday İşlemleri Sistemi (ais.osym.gov.tr) üzerinden yürütülür. Şifrenizi unuttuğunuzda başvuru merkezine gitmeden e-Devlet ile oturum açabilir, çipli kimlik fotoğrafınızı sisteme çekebilir ve ödemenizi çevrim içi doğrulayarak başvurunuzu eksiksiz tamamlayabilirsiniz.",
      "sections": [
        {
          "id": "edevlet-ile-giris-ve-ais-sifre-yenileme",
          "heading": "1. e-Devlet ile Şifresiz Giriş, Şifre Yenileme ve İlk Kez Aday Kaydı",
          "paragraphs": [
            "ÖSYM, adayların şifre kaynaklı erişim sorunu yaşamaması için doğrudan e-Devlet Kapısı entegrasyonu sunar. AİS şifrenizi bilmiyor veya hatırlamıyorsanız yalnızca T.C. kimlik numaranız ve e-Devlet şifrenizle tüm başvuru, tercih ve belge indirme işlemlerini ek bir şifre almadan gerçekleştirebilirsiniz.",
            "Doğrudan ÖSYM şifresiyle giriş yapmak isteyen adaylar giriş ekranındaki “Şifremi Unuttum” bağlantısına tıklayarak daha önce tanımladıkları güvenlik sorusu aracılığıyla yeni şifre oluşturabilir. Güvenlik sorusunun cevabını da unuttuysanız önce e-Devlet ile AİS’e giriş yapıp “Profilim > Şifre Değiştir” menüsünden kendinize yeni bir AİS şifresi tanımlamanız yeterlidir."
          ],
          "steps": [
            {
              "title": "e-Devlet ile Giriş Seçeneğini Kullanın",
              "description": "Tarayıcınızdan ais.osym.gov.tr adresine veya ÖSYM AİS mobil uygulamasına girip sağ üstteki “Giriş” menüsünden “e-Devlet ile Giriş” butonuna tıklayın ve kimlik doğrulamasını tamamlayın."
            },
            {
              "title": "İlk Kez Aday Olacaklar İçin Kayıt Kontrolü Yapın",
              "description": "Daha önce hiçbir ÖSYM sınavına başvurmadıysanız, geçerli bir yeni çipli T.C. Kimlik Kartınız ve e-Devlet şifreniz varsa AİS üzerinden “e-Devlet ile Kayıt Ol” adımıyla merkeze gitmeden profil oluşturabilirsiniz. Eski nüfus cüzdanı kullanan veya sistemde biyometrik fotoğrafı çekilemeyen adayların bir ÖSYM Başvuru Merkezinden şahsen ilk kaydı yaptırması gerekir."
            },
            {
              "title": "Profilim > Fotoğraf ve Eğitim Bilgilerini Güncelleyin",
              "description": "Sisteme girdikten sonra fotoğrafınızın 50 aylık geçerlilik süresini, iletişim numaranızı ve YÖKSİS/MEB üzerinden çekilen güncel okul-mezuniyet bilgilerinizi kontrol edin."
            }
          ],
          "callout": {
            "type": "info",
            "title": "50 Ay Fotoğraf Geçerlilik Kuralı ve Çipli Kimlikten Güncelleme",
            "message": "ÖSYM sisteminde kayıtlı fotoğrafınız çekildiği tarihten itibaren en fazla 50 ay geçerlidir. Süresi dolan veya tanınmayı zorlaştıran fotoğrafları, geçerli çipli T.C. Kimlik Kartınız varsa AİS web/mobil üzerinden “Profilim > Fotoğraf Bilgilerim > Fotoğrafımı Güncelle” adımıyla Nüfus ve Vatandaşlık İşleri (NVİ) verisinden ücretsiz güncelleyebilirsiniz."
          }
        },
        {
          "id": "osym-ais-islem-kontrol-tablosu",
          "heading": "2. ÖSYM AİS Kritik İşlemler, Ödeme Kanalları ve Geç Başvuru Kontrol Tablosu",
          "paragraphs": [
            "Başvuru dönemlerinde en çok aday mağduriyeti; başvuru formunun kaydedilip sınav ücretinin yatırılmaması, fotoğraf süresinin son gün fark edilmesi veya geç başvuru günü kurallarının bilinmemesinden kaynaklanır. Tüm kritik aşamalar için özet kontrol listesini inceleyin."
          ],
          "table": {
            "caption": "ÖSYM AİS Başvuru, Fotoğraf, Ödeme ve Geç Başvuru Kontrol Listesi",
            "headers": [
              "İşlem Aşaması",
              "Kullanılan Kanal",
              "Kritik Kural / Süre",
              "Dikkat Edilmesi Gereken Hata"
            ],
            "rows": [
              [
                "Sisteme Giriş / Şifre",
                "ais.osym.gov.tr (e-Devlet / AİS Şifre)",
                "7/24 erişim; güvenlik sorusu veya e-Devlet ile sıfırlama",
                "Güvenlik sorusu unutulunca merkeze gitmeye gerek yok; e-Devlet ile girip değiştirin"
              ],
              [
                "Fotoğraf Güncelleme",
                "AİS Profilim (NVİ) veya Başvuru Merkezi",
                "Son 50 ay içinde çekilmiş güncel biyometrik fotoğraf",
                "50 ayı dolan fotoğraf başvuru ekranını kilitler; son güne bırakılmamalıdır"
              ],
              [
                "Normal Sınav Başvurusu",
                "AİS Web / ÖSYM AİS Mobil Uygulaması",
                "Kılavuzdaki son gün saat 23:59’a kadar kayıt",
                "“Başvuru Kaydedildi” mesajı yeterli değildir; ücret ödenmezse iptal olur"
              ],
              [
                "Sınav Ücreti Ödeme",
                "odeme.osym.gov.tr veya anlaşmalı bankalar",
                "Son başvuru gününü izleyen gün saat 23:59 (kılavuza bakınız)",
                "AİS > Başvurularım ekranında “Ödendi” ibaresi mutlaka kontrol edilmelidir"
              ],
              [
                "Geç Başvuru Günü",
                "Yalnızca AİS + odeme.osym.gov.tr (Kartlı Ödeme)",
                "Sınav ücreti %50 artırımlı; tek gün saat 23:59 sınırı",
                "Geç başvuruda banka şubesi/ATM değil sadece odeme.osym.gov.tr geçerlidir"
              ],
              [
                "Tercih & Giriş Belgesi",
                "ais.osym.gov.tr > Başvurularım / Tercihlerim",
                "Tercih bitimine kadar sınırsız güncelleme; belge sınavdan ~10 gün önce",
                "Giriş belgesinde fotoğraf net çıkmalı; sınav binasına saat 10:00’dan sonra alınmaz"
              ]
            ]
          }
        },
        {
          "id": "odeme-gec-basvuru-ve-tercih-kurallari",
          "heading": "3. Sınav Ücreti Ödeme (odeme.osym.gov.tr), Geç Başvuru ve Tercih Güncelleme",
          "paragraphs": [
            "Başvuru bilgilerinizi onayladıktan sonra sınav ücretini kılavuzda yer alan anlaşmalı bankaların mobil şubelerinden veya doğrudan ÖSYM’nin kendi kartlı ödeme sistemi olan odeme.osym.gov.tr adresinden banka/kredi kartıyla yatırabilirsiniz. Ödeme sonrasında tarayıcıyı kapatmadan AİS’e dönüp ilgili sınavın detayında “Ödeme Bilgileri: Ödendi” yazısını ve Başvuru Kayıt Bilgisi PDF’ini mutlaka kaydedin."
          ],
          "bullets": [
            "Geç Başvuru Günü Kuralları: Normal başvuru tarihini kaçıran ya da başvuru kaydı oluşturup süresi içinde ücretini yatırmayan adaylar, yalnızca kılavuzda ilan edilen Geç Başvuru Gününde (genellikle 1 veya 2 gün, saat 23:59’a kadar) %50 artırımlı ücret ödeyerek başvuru yapabilir.",
            "Ödeme Kanalı Sınırı: Geç başvuru günlerinde banka şubeleri ve ATM’ler üzerinden ödeme alınmaz; ücret yalnızca odeme.osym.gov.tr üzerinden banka veya kredi kartıyla (yurt dışı dahil 3D Secure açık kartla) ödenir.",
            "Sınav Merkezi ve İletişim Güncelleme: Başvuru süresi devam ederken sınava gireceğiniz il/ilçe tercihini AİS’ten değiştirebilirsiniz; ancak başvuru süresi kapandıktan sonra sınav merkezi değişikliği yapılamaz.",
            "Tercih Sürecinde Esneklik: YKS, KPSS veya DGS tercih dönemi bitene kadar tercih listenizi AİS üzerinden dilediğiniz kadar düzenleyip yeniden onaylayabilirsiniz; ÖSYM en son kaydettiğiniz listeyi işleme alır."
          ],
          "callout": {
            "type": "warning",
            "title": "Başvuru Onaylandı Yazısı Tek Başına Yeterli Değildir",
            "message": "Her yıl binlerce aday AİS’te başvurusunu kaydedip “Ödeme Bekleniyor” aşamasında bıraktığı için sınava girme hakkını kaybediyor. Ödeme yaptıktan sonra kart hareketinizde tutar çekilse bile AİS > Başvurularım sayfasında “Ödeme Bilgileri: Ödendi” teyidini mutlaka görün."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "e-Devlet ile giriş yapınca ayrıca ÖSYM AİS şifresi almam gerekir mi?",
        "answer": "Hayır. e-Devlet ile giriş yaptığınızda sınav başvurusu, tercih bildirimi, sınav giriş belgesi alma ve sonuç görüntüleme dahil tüm işlemleri AİS şifresi olmadan tamamlayabilirsiniz. Dilerseniz Profilim > Şifre Değiştir bölümünden yeni bir AİS şifresi de tanımlayabilirsiniz."
      },
      {
        "question": "Hem AİS şifremi hem de güvenlik sorumun cevabını unuttum, ne yapmalıyım?",
        "answer": "ÖSYM Başvuru Merkezine gitmenize gerek yoktur. ais.osym.gov.tr üzerinden “e-Devlet ile Giriş” seçeneğiyle hesabınıza erişip Profilim menüsünden AİS şifrenizi ve güvenlik sorunuzu anında yenileyebilirsiniz."
      },
      {
        "question": "ÖSYM AİS’teki fotoğrafımın 50 aylık süresi dolduysa internetten güncelleyebilir miyim?",
        "answer": "Evet, geçerli ve yeni çipli T.C. Kimlik Kartınız varsa AİS web sitesi veya ÖSYM AİS mobil uygulamasında Profilim > Fotoğraf Bilgilerim sekmesinden “Kimlik Kartı Fotoğrafını Güncelle” butonuna tıklayarak NVİ kaydındaki fotoğrafınızı saniyeler içinde aktarabilirsiniz."
      },
      {
        "question": "Normal başvuruyu yaptım ama son ödeme saatini kaçırdım, başvurum geçerli olur mu?",
        "answer": "Hayır, süresi içinde ücreti yatırılmayan başvurular otomatik olarak iptal edilir. Sınava girebilmek için kılavuzda ilan edilen Geç Başvuru Gününde odeme.osym.gov.tr üzerinden %50 artırımlı sınav ücretini ödeyerek başvurunuzu yeniden onaylamanız gerekir."
      },
      {
        "question": "İlk kez ÖSYM sınavına girecek öğrenciler başvuru merkezine gitmek zorunda mı?",
        "answer": "Yeni çipli T.C. Kimlik Kartı ve e-Devlet şifresi bulunan adaylar, AİS üzerinden “e-Devlet ile Kayıt Ol” seçeneğini kullanarak başvuru merkezine gitmeden profil oluşturabilir. Ancak kimlik fotoğrafı sistemde çekilemiyorsa veya okul/mezuniyet bilgisinde hata varsa bir ÖSYM Başvuru Merkezine şahsen başvurulmalıdır."
      }
    ]
  },
  {
    "id": "bilgirotasi-kitaplar",
    "slug": "okuma-listesi-olusturmak-icin-kitap-onerileri",
    "title": "Kişisel Okuma Listesi Nasıl Oluşturulur? Yıllık Tür Dengesi ve Okuma Alışkanlığı Sistemi",
    "description": "Sürdürülebilir okuma alışkanlığı kazanmak için türlere göre yıllık okuma dengesi tablosu, çeviri/edisyon seçimi, paralel okuma tekniği ve kalıcı okuma rutini rehberi.",
    "categorySlug": "pratik-bilgiler",
    "authorId": "author-3",
    "publishedAt": "2026-10-16",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Kitap Önerileri",
      "Okuma Alışkanlığı",
      "Okuma Listesi",
      "Edebiyat",
      "Kişisel Gelişim",
      "Kültür"
    ],
    "sources": [
      {
        "title": "T.C. Kültür ve Turizm Bakanlığı Kütüphaneler ve Yayımlar Genel Müdürlüğü",
        "url": "https://kygm.ktb.gov.tr/"
      },
      {
        "title": "Milli Kütüphane Dijital Katalog ve Arşiv",
        "url": "https://www.millikutuphane.gov.tr/"
      }
    ],
    "content": {
      "lead": "İnternetteki “ölmeden önce okunması gereken 100 kitap” listelerini sırayla kopyalamak, çoğu okuyucunun ilgi alanına uymayan 700 sayfalık ağır bir eserde tıkanıp aylarca kitap açmamasına yol açar. Sürdürülebilir bir okuma hayatı kurmanın yolu; kurgu, kurgu dışı, kısa öykü ve biyografi türlerini yıl içine dengeli yayan kişisel bir okuma portföyü ve ölçülebilir bir okuma sistemi oluşturmaktır.",
      "sections": [
        {
          "id": "turlere-gore-yillik-okuma-dengesi-tablosu",
          "heading": "1. Sıkmayan Yıllık Okuma Listesi İçin Tür Dengesi Tablosu (24 Kitaplık Model)",
          "paragraphs": [
            "Üst üste üç ağır felsefi metin veya peş peşe sadece yoğun tarih kitapları okumak zihinsel yorgunluk üretir. Yılda 12 ya da 24 kitaplık bir hedef belirlerken türleri, sayfa hacimlerini ve okuma temposunu dönüşümlü planlamak hem genel kültürü genişletir hem de okuma keyfini canlı tutar.",
            "Aşağıdaki 24 kitaplık yıllık dağılımı kendi hızınıza göre yarıya indirerek 12 kitaplık (ayda 1 kitap) bir plana da kolayca ölçekleyebilirsiniz."
          ],
          "table": {
            "caption": "Türlere Göre Dengeli Yıllık Okuma Portföyü (24 Kitap / Yıl Örnek Planı)",
            "headers": [
              "Edebi Tür / Kategori",
              "Yıllık Pay",
              "İdeal Sayfa Bandı",
              "Zihinsel Katkı ve Örnek Yazar / Eser Çizgisi"
            ],
            "rows": [
              [
                "Türk & Dünya Klasikleri",
                "6 Kitap (%25)",
                "180–450 sayfa",
                "İnsan psikolojisi, dönem dili ve anlatı derinliği (Sabahattin Ali, Yaşar Kemal, Dostoyevski, Stefan Zweig)"
              ],
              [
                "Çağdaş Roman / Kurgu",
                "4 Kitap (%17)",
                "200–380 sayfa",
                "Güncel toplumsal temalar, akıcı tempo ve empati (Orhan Pamuk, İhsan Oktay Anar, Kazuo Ishiguro)"
              ],
              [
                "Popüler Bilim & Tarih",
                "5 Kitap (%21)",
                "220–400 sayfa",
                "Analitik bakış, bilimsel yöntem ve yakın tarih bilinci (Carl Sagan, Halil İnalcık, İlber Ortaylı)"
              ],
              [
                "Kısa Öykü & Deneme",
                "4 Kitap (%17)",
                "100–200 sayfa",
                "Yoğun haftalarda tempo koruma, dil ustalığı (Sait Faik Abasıyanık, Memduh Şevket Esendal, Montaigne, Çehov)"
              ],
              [
                "Biyografi & Anı",
                "3 Kitap (%12)",
                "200–350 sayfa",
                "Karar süreçleri, tarihsel bağlam ve gerçek yaşam tecrübesi (bilim insanları, sanatçılar, gezginler)"
              ],
              [
                "Mesleki Gelişim & Düşünce",
                "2 Kitap (%8)",
                "180–300 sayfa",
                "İş yaşamı, iletişim, ekonomi veya uzmanlık alanına doğrudan katkı sağlayan temel başvuru eserleri"
              ]
            ]
          },
          "callout": {
            "type": "tip",
            "title": "Paralel Okuma Tekniği: Aynı Anda 2 Farklı Tür",
            "message": "Zihnin taze olduğu sabah veya gündüz saatlerinde not alarak bir kurgu dışı (tarih, bilim veya mesleki) kitap okuyup, akşam uykudan önce zihni dinlendiren akıcı bir roman ya da kısa öykü okumak tıkanmayı ciddi ölçüde azaltır."
          }
        },
        {
          "id": "kalici-okuma-aliskanligi-sistemi",
          "heading": "2. Motivasyona Bağlı Kalmayan 4 Adımlı Okuma Alışkanlığı Sistemi",
          "paragraphs": [
            "Okuma alışkanlığı “vakit bulunca okurum” yaklaşımıyla değil, gün içindeki sabit bir davranışa (sabah kahvesi, toplu taşıma yolculuğu veya yatmadan önceki 25 dakika) bağlandığında kalıcı hâle gelir. Günde yalnızca 25 dakika düzenli okumak, ortalama hızda yılda 18 ila 25 orta boy kitap bitirmeye denk düşer."
          ],
          "steps": [
            {
              "title": "İlk 10 Sayfa ve Çevirmen Kontrolü Yapın",
              "description": "Bir eseri listenize almadan önce kapağına veya sosyal medya popülerliğine değil; kaynak dilden doğrudan yapılmış tam metin çeviri olup olmadığına, editör/yayınevi kalitesine ve ilk birkaç sayfadaki üslup akıcılığına bakın."
            },
            {
              "title": "Sayfa Baskısı Yerine Süre Hedefi Belirleyin",
              "description": "“Günde 50 sayfa” gibi katı hedefler yoğun günlerde suçluluk yaratır ve alışkanlığı koparır. Bunun yerine telefonu başka odaya bırakarak her gün minimum 20–25 dakikalık kesintisiz okuma bloğu kurun."
            },
            {
              "title": "50 Sayfa Kuralıyla Tıkanan Kitabı Erteleyin",
              "description": "Bir kitabın ilk 40–50 sayfasını okumanıza rağmen dili, kurgusu veya konusu sizi hiç içine çekmiyorsa, “başladığımı bitirmeliyim” inadıyla haftalar kaybetmek yerine eseri ileride dönmek üzere rafa kaldırıp sıradaki kitaba geçin."
            },
            {
              "title": "Kitap Başına 3 Fikirlik Kısa Okuma Günlüğü Tutun",
              "description": "Bitirdiğiniz her kitabın ardından küçük bir deftere veya dijital nota yalnızca 5 dakikanızı ayırıp sizi en çok düşündüren 3 fikri ve beğendiğiniz 2 alıntıyı yazın; bu basit özet bilgiyi uzun süreli hafızaya taşır."
            }
          ]
        },
        {
          "id": "kitap-butcesi-ve-kutuphane-kullanimi",
          "heading": "3. Bütçe Dostu Kitap Erişimi ve Liste Güncelleme İpuçları",
          "paragraphs": [
            "Zengin bir okuma listesi yüksek harcama gerektirmez. Kültür ve Turizm Bakanlığı’na bağlı halk kütüphaneleri, üniversite kütüphaneleri ve e-kitap/sesli kitap abonelikleri sayesinde denemek istediğiniz yeni türleri satın almadan önce keşfedebilirsiniz."
          ],
          "bullets": [
            "Halk Kütüphanesi Üyeliği: e-Devlet üzerinden veya en yakın il/ilçe halk kütüphanesinden ücretsiz üyelik oluşturarak aynı anda birden fazla kitabı 15 gün süreyle ödünç alabilirsiniz.",
            "Sahaflar ve İkinci El Takas: Özellikle baskısı tükenen klasik çeviriler ve deneme kitapları için yerel sahaflar hem ekonomik hem de keşif dolu bir kaynaktır.",
            "3 Aylık Liste Revizyonu: Yılın başında 50 kitaplık katı bir liste yapmak yerine her çeyrek için 5–6 kitaplık esnek bir “yakın raf” belirleyin; okuduğunuz bir kitabın referans verdiği başka bir esere anında yer açın."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Başladığım bir kitabı sevmezsem yarıda bırakmak yanlış mıdır?",
        "answer": "Hayır. Okuma alışkanlığını en hızlı öldüren şey, ilginizi çekmeyen tek bir kitaba haftalarca takılı kalmaktır. İlk 40–50 sayfada hiçbir bağ kuramadığınız kitabı başka bir dönem tekrar denemek üzere kenara bırakmak tamamen sağlıklıdır."
      },
      {
        "question": "Çeviri roman veya inceleme alırken nelere dikkat edilmelidir?",
        "answer": "Eserin “kısaltılmış/uyarlanmış” değil tam metin olmasına, ikinci bir dilden değil özgün dilinden çevrilmesine (örneğin Rusça’dan doğrudan Türkçe’ye) ve güvenilir editöryal denetimden geçmiş köklü yayınevlerinin baskılarına dikkat edilmelidir."
      },
      {
        "question": "Sesli kitap ve e-kitap okumak basılı kitapla aynı faydayı sağlar mı?",
        "answer": "Evet. Özellikle trafikte, yürüyüşte veya ev işleri sırasında sesli kitap dinlemek; gece düşük ışıkta e-mürekkep (e-ink) ekranlı e-kitap okuyucu kullanmak okuma hacmini ciddi biçimde artırır. Derin not alma gerektiren inceleme kitaplarında ise basılı veya not alınabilen dijital baskılar daha verimlidir."
      },
      {
        "question": "Uzun süre kitap okumayan biri hangi türle geri dönmelidir?",
        "answer": "Uzun aradan sonra 600 sayfalık ağır klasiklerle değil; 100–160 sayfalık güçlü kurgulu kısa romanlarla (örneğin Stefan Zweig, Sabahattin Ali veya John Steinbeck eserleri) ya da modern kısa öykü derlemeleriyle hızlı bir bitirme duygusu kazanarak başlamak en etkili yöntemdir."
      },
      {
        "question": "Okuduklarımı çabuk unutuyorum, bunu nasıl önleyebilirim?",
        "answer": "Her bölüm sonunda kitabı kapatıp o bölümde ne anlatıldığını 1 cümleyle zihninizden özetlemek, önemli satırların kenarına küçük işaret koymak ve kitap bittiğinde 3 temel fikri deftere yazmak hatırlama oranını belirgin şekilde yükseltir."
      }
    ]
  },
  {
    "id": "bilgirotasi-egitim-paragraf",
    "slug": "tyt-turkce-paragraf-cozme-teknikleri-ve-hizlanma-rehberi",
    "title": "TYT, KPSS ve ALES Türkçe Paragraf Çözme Teknikleri: Soru Tipleri ve Hızlanma Rehberi",
    "description": "TYT, KPSS, DGS ve ALES’te paragraf sorularını hızlı ve yüksek doğrulukla çözmek için soru tipine göre strateji tablosu, süre bütçesi, çeldirici analizi ve günlük rutin.",
    "categorySlug": "egitim-sinavlar",
    "authorId": "author-2",
    "publishedAt": "2026-10-16",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Paragraf Taktikleri",
      "TYT Türkçe",
      "KPSS Türkçe",
      "ALES Sözel",
      "Hızlı Okuma",
      "Sınav Rehberi"
    ],
    "sources": [
      {
        "title": "ÖSYM YKS (TYT) ve KPSS Çıkmış Sınav Soruları Arşivi",
        "url": "https://www.osym.gov.tr/"
      },
      {
        "title": "Türk Dil Kurumu (TDK) Güncel Türkçe Sözlük ve Yazım Kılavuzu",
        "url": "https://sozluk.gov.tr/"
      }
    ],
    "content": {
      "lead": "TYT, KPSS, DGS ve ALES’te Türkçe testinin %70 ile %80’ini paragraf ve anlam soruları oluşturur. Adayların paragrafta süre kaybetmesinin ve son sorularda zihinsel yorgunluk yaşamasının ana nedeni, her soru tipini aynı düz yöntemle çözüp metni iki hatta üç kez baştan sona okumak zorunda kalmalarıdır.",
      "sections": [
        {
          "id": "paragraf-soru-tipleri-cozum-stratejisi-tablosu",
          "heading": "1. Paragraf Soru Tipine Göre Çözüm Stratejisi ve Süre Tablosu",
          "paragraphs": [
            "Paragraf çözerken değişmeyen tek altın kural, her zaman kalın yazılı soru kökünü ilk olarak okumaktır. Ancak soru kökünden sonra metne mi yoksa şıklara mı bakılacağı, sorunun ana düşünce mi yoksa yardımcı düşünce mi sorduğuna göre değişir."
          ],
          "table": {
            "caption": "Paragraf Soru Tiplerine Göre Okuma Sırası, Hedef Süre ve Çeldirici Analizi",
            "headers": [
              "Soru Tipi",
              "Okuma Sırası",
              "Odak Noktası & Taktik",
              "Hedef Süre",
              "En Sık Çeldirici Tuzağı"
            ],
            "rows": [
              [
                "Ana Düşünce / Asıl Anlatılmak İstenen",
                "Soru kökü → Metin → Şıklar",
                "Giriş tezi, zıtlık bağlaçları (ancak, oysa) ve son sonuç cümlesi",
                "45–60 sn",
                "Metnin yalnızca tek bir örneğini anlatan dar kapsamlı şıklar"
              ],
              [
                "Yardımcı Düşünce (Değinilmemiştir / Ulaşılamaz)",
                "Soru kökü → Şıklardan anahtar kelimeler → Metinle eşleştirme",
                "5 şıkkın çekirdek kavramını zihinde tutup metni okurken eleme",
                "65–80 sn",
                "Metindeki ifadeyi ters çeviren veya “yalnızca / tümü” ekleyen şıklar"
              ],
              [
                "Paragraf Tamamlama (Boşluk Doldurma)",
                "Soru kökü → Boşluktan önceki ve sonraki cümle → Tam metin",
                "Özne uyumu, “bu durum, dolayısıyla” gibi gönderim ifadeleri",
                "45–55 sn",
                "Konuyla ilgili ama akış/bağlaç yönü uymayan şıklar"
              ],
              [
                "Akışı Bozan Cümle / İkiye Bölme",
                "Soru kökü → Numaralı cümlelerin konu öznesi takibi",
                "Konunun farklı bir yönüne geçen ve önceki cümleye atıf yapmayan cümle",
                "40–50 sn",
                "Aynı anahtar kelimeyi taşıdığı için uyumlu sanılan cümle"
              ],
              [
                "Çoklu Sorular (1 Metin, 2–3 Soru)",
                "Tüm soru kökleri → Tek seferde dikkatli metin okuması",
                "Metni bir kez derinlemesine okuyup soruları arka arkaya çözme",
                "90–120 sn (toplam)",
                "İlk soruyu çözerken metni yüzeysel tarayıp ikinci soruda baştan okuma"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "Paragrafın Tamamının Altını Çizme Alışkanlığını Bırakın",
            "message": "Her satırın altını kurşun kalemle çizmek gözün blok hâlinde okumasını engeller ve hızı %25–30 düşürür. Kalemi yalnızca zıtlık bağlaçlarını (fakat, oysa, buna karşın, ne var ki), tanımları ve olumsuz soru köklerindeki kilit kelimeleri yuvarlak içine almak için kullanın."
          }
        },
        {
          "id": "odaklanma-ve-hizlanma-teknikleri",
          "heading": "2. Göz Hızını Artıran ve Geri Dönüşleri (Regresyon) Kesen Teknikler",
          "paragraphs": [
            "Paragraf süresini uzatan en büyük engel, bir satırı okuduktan sonra anlamadığını düşünüp iki satır yukarı dönmektir (regresyon). Bu refleks genellikle metni zihinde yüksek sesle heceleyerek okumaktan (iç seslendirme) ve dikkat dağınıklığından beslenir."
          ],
          "bullets": [
            "Kelime Kelime Değil Öbek Öbek Okuyun: Göz her kelimeye tek tek duraklamak yerine 2–3 kelimelik anlam gruplarını birlikte yakaladığında hem hız artar hem de cümle bütünlüğü daha net kavranır.",
            "Kendi Yorumunuzu Kapıda Bırakın: ÖSYM paragrafları bilimsel veya edebi açıdan size yanlış gelen bir görüşü savunabilir. “Bence öyle değil” diye itiraz etmeden yalnızca yazarın kurduğu mantık sınırları içinde kalın.",
            "İki Şık Arasında Kalınca Aşırı Genelleme Testi Yapın: Kalan iki şıktan birinde “her zaman, kesinlikle, yalnızca, hiçbir, tamamen” gibi keskin sınırlandırıcılar varsa ve metinde bu kesinlik açıkça geçmiyorsa o şıkkı eleyin.",
            "Zaman Kontrol Noktaları (40 Soru / 42–45 Dakika): TYT Türkçe’de 10. soruda ~10. dakika, 20. soruda ~21. dakika, 30. soruda ~32. dakika hedefi koyun. Bir soruda 90 saniyeyi aşarsanız soru numarasına küçük bir daire çizip geçin ve test sonunda temiz gözle dönün."
          ]
        },
        {
          "id": "gunluk-paragraf-rutini-ve-gelisim-plani",
          "heading": "3. Kalıcı Net Artışı İçin 4 Adımlı Günlük Paragraf Rutini",
          "paragraphs": [
            "Hafta sonu tek seferde 120 paragraf çözüp hafta içi hiç bakmamak okuma kondisyonu kazandırmaz. Paragraf tıpkı spor antrenmanı gibi her gün kısa ama disiplinli dozlarla gelişir."
          ],
          "steps": [
            {
              "title": "Her Sabah Zihin Açıkken 20–25 Soru Çözün",
              "description": "Güne sosyal medyaya bakmadan önce 25 dakikalık kronometreli bir paragraf setiyle başlamak odaklanma eşiğinizi yükseltir ve gerçek sınav saatindeki (10:15) zihinsel performansa sizi hazırlar."
            },
            {
              "title": "Soru Başına Süre Ortalamanızı Haftalık Kaydedin",
              "description": "Her setin üstüne toplam süreyi ve doğru-yanlış sayısını yazın. İlk ayda 75–80 saniye olan soru başı ortalamayı, 2–3 ay sonunda doğruluk oranını düşürmeden 55–60 saniye bandına çekmeyi hedefleyin."
            },
            {
              "title": "Yanlış Yaptığınız Soruda “Neden Çeldiriciye Düştüm?” Analizi Yapın",
              "description": "Sadece doğru şıkka bakıp geçmeyin; yanlış işaretlediğiniz şıkkın metindeki hangi kelimeyle çeliştiğini 20 saniye inceleyin. Bu alışkanlık ÖSYM’nin çeldirici mantığını kısa sürede deşifre etmenizi sağlar."
            },
            {
              "title": "Son 10 Yılın Çıkmış TYT, ALES ve MSÜ Paragraflarını Çözün",
              "description": "Piyasadaki bazı soru bankaları gereksiz muğlak veya hatalı çeldiriciler içerebilir. ÖSYM’nin özgün dilini oturtmak için çıkmış TYT, MSÜ, DGS ve ALES paragraf sorularını mutlaka kronometreyle tarayın."
            }
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Günde kaç paragraf sorusu çözmek idealdir?",
        "answer": "Sınav yılı boyunca her gün düzenli 20 ila 30 soruyu kronometreyle çözmek en verimli yöntemdir. Düzensiz biçimde tek günde 100 soru çözmek zihinsel bıkkınlık yaratır ve dikkatsizlik kaynaklı yanlışları artırır."
      },
      {
        "question": "TYT Türkçe’de 40 soru için ideal süre kaç dakikadır?",
        "answer": "Dil bilgisi ve paragraf dengesiyle birlikte TYT Türkçe testini 40 ile 45 dakika arasında tamamlamak, Matematik ve Fen testlerine rahat süre bırakmak açısından en dengeli hedeftir."
      },
      {
        "question": "İki şık arasında kaldığımda nasıl doğru karar verebilirim?",
        "answer": "Metnin tamamını tekrar okumak yerine yalnızca kalan iki şıktaki kilit fiil ve sıfatları metnin ilgili cümlesiyle karşılaştırın. Kişisel çıkarım ekleyen veya “asla, sadece, tümü” gibi aşırı genelleme yapan şık çoğunlukla çeldiricidir."
      },
      {
        "question": "Kitap okumak paragraf hızını tek başına artırır mı?",
        "answer": "Nitelikli makale, deneme ve roman okumak kelime dağarcığını ve soyut metin kavrayışını ciddi ölçüde geliştirir; ancak sınav formatındaki şık eleme ve süre yönetimi becerisi için düzenli süreli paragraf soru çözümüyle desteklenmelidir."
      },
      {
        "question": "Felsefi ve soyut sanat metinlerinde odaklanamıyorum, ne yapmalıyım?",
        "answer": "Soyut metinlerde cümlenin uzun süslemelerine takılmadan her cümlenin “kim/ne hakkında ne söylüyor?” çekirdeğini yakalayın. Özellikle ALES çıkmış sözel metinlerini ve bilimsel/kültürel denemeleri düzenli okumak bu metinlere karşı alışkanlık kazandırır."
      }
    ]
  },
  {
    "id": "bilgirotasi-egitim-matematik",
    "slug": "tyt-ayt-matematik-temel-atma-ve-problem-cozme-taktikleri",
    "title": "TYT ve AYT Matematik Nasıl Çalışılır? Konu Öncelik Sırası, Temel Atma ve Problem Rutinleri",
    "description": "Sıfırdan TYT ve AYT Matematik netlerini artırmak için konu öncelik ve ağırlık tablosu, ilk 12 cebir temeli, günlük problem-geometri rutini ve branş denemesi stratejisi.",
    "categorySlug": "egitim-sinavlar",
    "authorId": "author-2",
    "publishedAt": "2026-10-13",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "TYT Matematik",
      "AYT Matematik",
      "Problemler",
      "Geometri",
      "YKS Hazırlık",
      "Ders Çalışma"
    ],
    "sources": [
      {
        "title": "ÖSYM YKS (TYT – AYT) Sınav Kılavuzu ve Çıkmış Sorular",
        "url": "https://www.osym.gov.tr/"
      },
      {
        "title": "MEB OGM Materyal – Lise Matematik Ders İçerikleri ve Kazanım Testleri",
        "url": "https://ogmmateryal.eba.gov.tr/"
      }
    ],
    "content": {
      "lead": "YKS (TYT – AYT), KPSS ve DGS’de sıralamayı en sert biçimde belirleyen ders Matematiktir. Matematik netlerinin uzun süre 5–10 bandında takılı kalmasının başlıca nedeni zekâ veya yetenek eksikliği değil; konuyu yalnızca videodan izleyip kalem oynatmamak, temel cebir oturmadan zor yeni nesil kaynaklara atlamak ve problem rutinini kurmamaktır.",
      "sections": [
        {
          "id": "tyt-ayt-matematik-konu-oncelik-ve-agirlik-tablosu",
          "heading": "1. TYT ve AYT Matematik Konu Öncelik Sırası ve Soru Ağırlığı Tablosu",
          "paragraphs": [
            "Matematik zincirleme bir derstir; çarpanlara ayırma ve eşitsizlik bilmeden AYT Türev veya İntegral çalışmak boşa kürek çekmektir. Aşağıdaki 5 katmanlı öncelik sırası, en hızlı net artışı sağlayacak biçimde temel cebirden AYT’nin en yüksek ağırlıklı konularına doğru sıralanmıştır."
          ],
          "table": {
            "caption": "TYT ve AYT Matematik Konu Katmanları, Tahmini Soru Ağırlığı ve Çalışma Önceliği",
            "headers": [
              "Öncelik Katmanı",
              "Konu Grubu",
              "Yaklaşık Soru Ağırlığı",
              "Ön Koşul & Çalışma Stratejisi"
            ],
            "rows": [
              [
                "1. Katman (Temel Cebir)",
                "Temel Kavramlar, Rasyonel, Denklem, Eşitsizlik, Mutlak Değer, Üslü-Köklü, Çarpanlara Ayırma, Oran-Orantı",
                "TYT’de 11–13 soru",
                "Tüm matematiğin alfabesidir; klasik işlem soruları hatasız oturmadan geçilmez"
              ],
              [
                "2. Katman (Problemler)",
                "Sayı, Kesir, Yaş, Yüzde-Kâr-Zarar, Hareket, Karışım, Grafik ve Rutin Olmayan Problemler",
                "TYT’de 11–13 soru",
                "Oran-Orantı biter bitmez başlanır; konu bitse de sınava kadar her gün çözülür"
              ],
              [
                "3. Katman (TYT-AYT Köprüsü)",
                "Kümeler, Fonksiyonlar, Polinomlar, 2. Dereceden Denklemler, Karmaşık Sayılar, PKOB (Permütasyon-Olasılık)",
                "TYT’de 5–6 | AYT’de 8–10 soru",
                "Fonksiyonlar AYT’nin omurgasıdır; grafik okuma ve bileşke/ters mantığı derin öğrenilir"
              ],
              [
                "4. Katman (AYT Çekirdek)",
                "Parabol, Eşitsizlik Sistemleri, Trigonometri, Logaritma, Diziler, Limit, Türev, İntegral",
                "AYT’de 18–21 soru",
                "En yüksek standart sapmalı alandır; en az iki farklı zorlukta kaynaktan pekiştirilir"
              ],
              [
                "5. Katman (Geometri)",
                "Üçgenler, Çokgen-Dörtgenler, Çember-Daire, Analitik Geometri, Katı Cisimler",
                "TYT’de 9–10 | AYT’de 9–10 soru",
                "Üçgenler bitmeden diğerlerine geçilmez; her gün 10–15 soru görsel alışkanlık kazandırır"
              ]
            ]
          },
          "callout": {
            "type": "info",
            "title": "AYT Matematik Çalışmaya Ne Zaman Başlanmalı?",
            "message": "TYT’nin tüm konularını ve problemleri bitirmeyi beklerseniz AYT için geç kalırsınız. İlk 12 temel cebir konusu ile Fonksiyonlar tamamlanır tamamlanmaz (genellikle Kasım–Aralık bandında) bir yandan TYT problem-deneme rutini sürdürülürken eş zamanlı olarak AYT Matematik’e başlanmalıdır."
          }
        },
        {
          "id": "problem-cozme-rutinleri-ve-denklem-kurma",
          "heading": "2. Problemlerde Net Artıran Denklem Kurma ve Günlük Rutin Sistemi",
          "paragraphs": [
            "TYT Matematik’in neredeyse üçte birini oluşturan problemler, formül ezberleyerek değil Türkçe cümleyi matematiksel denkleme çevirme refleksiyle çözülür. Yeni nesil uzun metinli sorularda paniklememek için problemi tek nefeste okumak yerine cümle cümle sembole dökün."
          ],
          "bullets": [
            "Sözelden Sembole Çeviri: “Bir sayının 3 fazlasının yarısı” ifadesini okur okumaz kâğıda (x + 3) / 2 yazın; kesirli problemlerde bilinmeyene x yerine paydaların ortak katı olan 6x, 12x veya yüzde sorularında 100x vermek işlem hatasını yarıya indirir.",
            "Süreklilik Kuralı: Problemler tek haftada bitip unutulacak bir konu değildir. Oran-orantı bittikten sonra her gün sabit olarak 15–20 problem (ilk 2 ay fasikül, sonrasında karma problem denemeleri) çözmek sınava kadar 2.500+ soru tecrübesi kazandırır.",
            "Geometriyi Son Aya Bırakmayın: Üçgenler (açı, dik üçgen, benzerlik, alan) geometrinin %60’ını taşır. Üçgenleri oturtup her gün 10 geometri sorusu çözmek hem TYT’de hem AYT’de toplam 20 soruluk dev bir net alanı açar.",
            "Kaynak Merdiveni: Seviyeniz 0–10 net arasındaysa doğrudan en zor yeni nesil soru bankasıyla başlamayın; önce klasik işlem ağırlıklı kolay-orta bir kaynakla özgüven ve hız kazanıp ardından orta-zor yeni nesil kaynağa geçin."
          ]
        },
        {
          "id": "video-cozum-tuzagi-ve-brans-denemesi-adimlari",
          "heading": "3. Kalıcı Öğrenme İçin 4 Adımlı Soru ve Branş Denemesi Stratejisi",
          "paragraphs": [
            "Pek çok öğrenci video çözümünü izlerken “çok kolaymış, anladım” hissine kapılır ancak bir hafta sonra benzer soruyu yine çözemez. Çünkü başkası çözerken izlemek pasif öğrenmedir; kalıcı gelişim kendi elinizle tıkanıp yeniden denediğinizde oluşur."
          ],
          "steps": [
            {
              "title": "Çözemediğiniz Soruya İkinci Şans Verin",
              "description": "İlk denemede çıkmayan sorunun video çözümünü hemen açmayın; soruyu işaretleyip o akşam ya da ertesi gün temiz zihinle 3–4 dakika tekrar uğraşın."
            },
            {
              "title": "Video Çözümü Kapatıp Kendi Elinizle Baştan Yazın",
              "description": "Çözümü izledikten sonra videoyu kapatın ve boş bir kağıda aynı çözümü sıfırdan kendiniz yazın; takıldığınız adım gerçekten eksik olan mantık bağlantısıdır."
            },
            {
              "title": "TYT’de Turlama Tekniğiyle Branş Denemesi Çözün",
              "description": "Konuların %65–70’i bittiğinde haftada 2–3 kez 40 soruluk süreli TYT Matematik branş denemesi çözün. İlk turda 2 dakikadan uzun sürecek soruları atlayıp önce 25–30 kolay/orta soruyu toplayın, ikinci turda kalanlara dönün."
            },
            {
              "title": "AYT’de İşlem Hatasını Önlemek İçin Adım Adım Yazın",
              "description": "AYT’de süre TYT kadar sıkışık değildir; zihinden işaret değiştirme veya sadeleştirme yapmak yerine her işlem satırını net ve düzenli yazarak basit işaret hatalarını sıfırlayın."
            }
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Matematik temelim tamamen sıfır, nereden ve nasıl başlamalıyım?",
        "answer": "Dört işlem, negatif sayılarda işlem önceliği, kesirler ve birinci dereceden bir bilinmeyenli denklemleri içeren başlangıç seviyesi bir temel matematik kampı/fasikülü ile ilk 3 haftayı tamamlayın; ardından ilk 12 TYT cebir konusuna kolay-orta bir soru bankasıyla geçin."
      },
      {
        "question": "Yapamadığım matematik sorusunun çözümünü hemen izlemeli miyim?",
        "answer": "Hayır. En az 2–3 dakika uğraşıp farklı bir yol denemeden çözüm izlemek beynin problem çözme kasını çalıştırmaz. Çözümü izledikten sonra da mutlaka ekranı kapatıp çözümü kendi elinizle tekrar yazmalısınız."
      },
      {
        "question": "TYT Matematik branş denemesine ne zaman başlanmalıdır?",
        "answer": "İlk 12 temel cebir konusu, problemlerin ana başlıkları ve temel üçgenler tamamlandığında (konuların yaklaşık %65–70’i bitince) haftada 1–2 denemeyle başlanıp sınava yaklaştıkça haftada 3–4 denemeye çıkarılmalıdır."
      },
      {
        "question": "Geometri olmadan iyi bir YKS sıralaması yapılabilir mi?",
        "answer": "TYT’de 10 ve AYT’de 10 olmak üzere toplam 20 soru Geometri’den gelir. Geometriyi tamamen boş bırakmak özellikle Sayısal ve Eşit Ağırlıkta ilk 50 bin hedefini oldukça zorlaştırır; en azından üçgenler, analitik geometri ve temel katı cisimlerle 10+ net hedeflenmelidir."
      },
      {
        "question": "Yeni nesil uzun matematik sorularını görünce tıkanıyorum, nasıl aşabilirim?",
        "answer": "Yeni nesil sorular aslında ilk 12 konu ve klasik problemlerin hikâyeleştirilmiş hâlidir. Önce klasik soru bankasında işlem hızınızı oturtun, ardından yeni nesil sorularda verilen şekil veya kuralı tek tek altını çizerek klasik bir denkleme indirgeme pratiği yapın."
      }
    ]
  },
  {
    "id": "bilgirotasi-pratik-buzdolabi-kokusu",
    "slug": "buzdolabi-kokusu-nasil-giderilir-dogal-temizlik-ve-duzenleme",
    "title": "Buzdolabı Kokusu Nasıl Giderilir? Doğal Koku Emiciler, Tahliye Kanalı ve Raf Düzeni",
    "description": "Buzdolabına sinen yemek, balık ve bozulmuş süt kokusunu karbonat, kahve ve aktif kömürle giderme tablosu, arka tahliye deliği temizliği ve doğru raf sıcaklık bölgeleri.",
    "categorySlug": "pratik-bilgiler",
    "authorId": "author-3",
    "publishedAt": "2026-10-09",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Buzdolabı Temizliği",
      "Koku Giderme",
      "Doğal Temizlik",
      "Gıda Saklama",
      "Pratik Bilgiler",
      "Mutfak İpuçları"
    ],
    "sources": [
      {
        "title": "T.C. Tarım ve Orman Bakanlığı – Evde Güvenli Gıda Saklama Rehberi",
        "url": "https://www.tarimorman.gov.tr/"
      },
      {
        "title": "Türk Standardları Enstitüsü (TSE) – Ev Tipi Soğutucular Kullanım Bilgilendirmesi",
        "url": "https://www.tse.org.tr/"
      }
    ],
    "content": {
      "lead": "Buzdolabının kapağını açtığınızda yayılan ağır koku her zaman unutulmuş bir tabak yemekten gelmez; çoğu zaman sebzelik altındaki görünmeyen sızıntılar, kapak contası kıvrımları veya arka duvardaki tıkalı su tahliye kanalı kokunun asıl kaynağıdır. Çamaşır suyu gibi keskin kimyasallar gıdalara sindiği için buzdolabı temizliğinde doğru doğal koku emiciler ve sıcaklık bölgelerine uygun yerleşim esas alınmalıdır.",
      "sections": [
        {
          "id": "dogal-koku-giderici-yontemler-tablosu",
          "heading": "1. Buzdolabı İçin Doğal Koku Giderici Yöntemler Karşılaştırma Tablosu",
          "paragraphs": [
            "Koku giderici ürünler iki farklı mekanizmayla çalışır: bazıları havadaki koku moleküllerini kimyasal olarak nötralize edip emer (adsorpsiyon), bazıları ise temizlik sonrası ferah aroma bırakır. Kalıcı çözüm için önce koku kaynağı temizlenmeli, ardından aşağıdaki doğal emicilerden biri düzenli kullanılmalıdır."
          ],
          "table": {
            "caption": "Buzdolabı Koku Giderici Doğal Yöntemlerin Etki ve Kullanım Karşılaştırması",
            "headers": [
              "Doğal Yöntem",
              "Etki Mekanizması",
              "En Etkili Olduğu Kokular",
              "Uygulama & Yenileme Süresi"
            ],
            "rows": [
              [
                "Karbonat (Sodyum Bikarbonat)",
                "Asidik ve bazik koku moleküllerini doğrudan nötralize eder",
                "Süt ürünleri, genel yemek, ekşime ve nem kokusu",
                "Geniş ağızlı kâsede 4 yemek kaşığı; 30 günde bir yenileyin"
              ],
              [
                "Kuru Türk Kahvesi / Çekilmiş Kahve",
                "Gözenekli yapısıyla kokuyu emer, hafif aroma bırakır",
                "Balık, soğan, sarımsak ve keskin baharat kokuları",
                "Düz tabakta ince tabaka; ağır kokuda 24–48 saat, rutinde 2 hafta"
              ],
              [
                "Aktif Kömür (Kokusuz)",
                "Çok yüksek yüzey alanıyla ağır gazları hapseder",
                "Elektrik kesintisi sonrası bozulmuş et/tavuk kokusu",
                "Delikli kap veya bez kese içinde 2–3 ay; güneşte yenilenebilir"
              ],
              [
                "Beyaz Sirke (Silme Çözeltisi)",
                "Bakteri ve küf biyofilmini çözer, kokuyu kuruyunca bırakmaz",
                "Raf, çekmece ve kapak lastiği (conta) temizliği",
                "1 ölçü beyaz sirke + 1 ölçü ılık su ile silinip kurulanır"
              ],
              [
                "Limon + Karanfil / Saf Vanilya",
                "Temizlik sonrası hafif ve doğal ferahlık sağlar",
                "Temizlik bittikten sonraki hafif bayat hava",
                "Yarım limona 5–6 karanfil saplayın (4–5 günde bir değiştirin)"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "Çamaşır Suyu ve Parfümlü Yüzey Temizleyiciler Kullanmayın",
            "message": "Klorlu çamaşır suyu ve yoğun parfümlü mutfak spreyleri kapalı soğutucu kabinde uçucu kimyasal bırakır; bu koku kısa sürede tereyağı, peynir ve suya siner. Ayrıca sert kimyasallar zamanla kapak contalarını kurutup çatlatarak soğutma kaçağına yol açar."
          }
        },
        {
          "id": "derin-temizlik-ve-tahliye-deligi-bakimi",
          "heading": "2. Kokuyu Kökünden Çözen 4 Adımlı Temizlik ve Arka Tahliye Deliği Kontrolü",
          "paragraphs": [
            "Yüzeyleri silmenize rağmen birkaç gün içinde aynı ağır koku geri geliyorsa sorun neredeyse kesin olarak gözden kaçan iki gizli noktadadır: arka duvardaki yoğuşma tahliye deliği veya dolabın arkasındaki motor üstü buharlaşma kabı."
          ],
          "steps": [
            {
              "title": "Fişi Çekin ve Tüm Rafları Oda Sıcaklığına Getirin",
              "description": "Temizliğe başlamadan dolabın fişini çekin (veya kapatın). Soğuk cam rafları doğrudan sıcak suya tutmak çatlamaya yol açabileceği için rafları çıkarıp 5–10 dakika bekledikten sonra ılık karbonatlı suyla (1 litre suya 2 yemek kaşığı karbonat) yıkayın."
            },
            {
              "title": "Arka Duvardaki Su Tahliye Deliğini Temizleyin",
              "description": "Sebzelik çekmecesinin hemen üzerindeki arka duvarda bulunan küçük yoğuşma tahliye deliğine süt, et suyu veya sebze yaprağı kaçtığında kanal tıkanır ve koku üretir. Bir pipet, esnek temizleme fırçası veya pamuklu çubuk yardımıyla deliği açıp içine 1 yemek kaşığı ılık sirkeli su damlatın."
            },
            {
              "title": "Kapak Lastiklerinin (Conta) Kıvrımlarını Silin",
              "description": "Kapak çevresindeki körüklü lastiklerin iç olukları ekmek kırıntısı ve sıvı damlalarının biriktiği nemli alanlardır. Eski bir diş fırçası ve sirkeli ılık suyla tüm olukları temizleyip kuru mikrofiber bezle iyice kurulayın."
            },
            {
              "title": "Motor Üstü Tahliye Kabını Kontrol Edin (Ağır Kokularda)",
              "description": "Süt veya kanlı et suyu döküldüyse sıvı arka tahliye kanalından kompresörün üzerindeki buharlaşma tavasına akıp ısınınca dayanılmaz koku yayar. Fiş çekiliyken dolabı hafifçe öne çekip arka alt kısımdaki bu kabı kontrol edip silin."
            }
          ]
        },
        {
          "id": "raf-sicaklik-bolgeleri-ve-gida-duzeni",
          "heading": "3. Koku Oluşumunu Önleyen Raf Sıcaklık Bölgeleri ve Gıda Yerleşimi",
          "paragraphs": [
            "Buzdolabının içi her noktada aynı sıcaklıkta değildir; ideal soğutucu ayarı +4°C, dondurucu ayarı ise -18°C’dir. Gıdaları yanlış sıcaklık bölgesine koymak çabuk bozulmaya, çapraz bulaşmaya ve kalıcı kokuya neden olur."
          ],
          "bullets": [
            "Üst Raflar (+5°C – +7°C): Pişmiş yemekler, kahvaltılıklar ve açılmış kavanozlar için idealdir. Sıcak tencereleri kesinlikle dolaba koymayın; buharlaşma iç nemi artırır ve yanındaki gıdaları hızla bozar.",
            "Orta Raflar (+4°C – +5°C): Süt, yoğurt, peynir ve yumurta bu bölgede saklanmalıdır. Yumurta ve sütü kapağın açılıp kapanmasıyla en çok ısınan kapak raflarına koymak tazeliği ciddi biçimde kısaltır.",
            "En Alt Cam Raf (+2°C – +4°C / En Soğuk Bölge): Çiğ et, tavuk ve balık mutlaka sızdırmaz kapaklı cam kapta en alt rafa yerleştirilmelidir; böylece olası sızıntılar altındaki yiyeceklere damlamaz.",
            "Sebzelik Çekmecesi (Yüksek Nem): Sebze ve meyveleri yıkamadan (yıkandıysa tamamen kurulayarak) tabanına kâğıt havlu serilmiş çekmecede saklayın; elma ve muz gibi etilen gazı yayan meyveleri yeşilliklerden ayrı tutun.",
            "Kapak Rafları (+8°C – +10°C / En Ilık Bölge): Yalnızca su, içecekler, soslar, turşu, hardal ve ketçap gibi doğal koruyuculu ürünlere ayrılmalıdır."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Buzdolabı çamaşır suyuyla silinir mi?",
        "answer": "Hayır. Çamaşır suyu kapalı buzdolabı içinde kalıcı kimyasal koku bırakır, süt ürünlerine siner ve plastik raflar ile kapak contalarını zamanla sertleştirip çatlatır. Karbonatlı veya beyaz sirkeli ılık su gıdayla temas eden yüzeyler için en güvenli çözümdür."
      },
      {
        "question": "Elektrik kesintisi sonrası dondurucuya sinen bozulmuş et kokusu nasıl çıkar?",
        "answer": "Önce tüm çekmeceleri çıkarıp karbonatlı ılık suyla yıkayın, ardından dondurucu raflarına birkaç kâse aktif kömür (veya geniş tepsilere yayılmış karbonat ve kuru Türk kahvesi) koyup fişi çekili hâlde 24 saat havalandırın; ağır vakalarda arka tahliye tavasını mutlaka kontrol edin."
      },
      {
        "question": "Karbonat kâsesi buzdolabında ne kadar süre etkili kalır?",
        "answer": "Açık bir kâsede tutulan karbonat yaklaşık 30 gün boyunca havadaki kokuları etkili biçimde emer. Bir ayın sonunda doygunluğa ulaşan karbonatı gıdada kullanmayın; lavabo giderini temizlemek için döküp dolaba taze karbonat koyun."
      },
      {
        "question": "Buzdolabında sebzeler neden çabuk çürüyüp koku yapıyor?",
        "answer": "Sebzeleri ıslak hâlde kapalı naylon poşette saklamak yoğunlaşma ve küflenmeyi hızlandırır. Sebzeliğin altına nem emici kâğıt havlu sermek ve yeşillikleri delikli kaplarda veya bez torbada muhafaza etmek ömrünü 2 katına çıkarır."
      },
      {
        "question": "Buzdolabı içi kaç derecede ayarlanmalıdır?",
        "answer": "Gıda güvenliği ve enerji dengesi açısından soğutucu bölme +4°C, dondurucu bölme ise -18°C’de tutulmalıdır. Soğutucunun +6°C üzerine çıkması bakteri üremesini ve koku oluşumunu hızlandırır."
      }
    ]
  },
  {
    "id": "bilgirotasi-egitim-yatay-gecis",
    "slug": "universite-yatay-gecis-sartlari-gno-ve-ek-madde-1-rehberi",
    "title": "Üniversitede Yatay Geçiş Nasıl Yapılır? GNO ve Ek Madde-1 Şartları, İntibak ve KYK Nakli",
    "description": "GNO (not ortalaması) ile yatay geçiş ve Ek Madde-1 (Merkezi Yerleştirme Puanı) karşılaştırma tablosu, başvuru belgeleri, ders intibakı ve e-Devlet KYK burs nakli rehberi.",
    "categorySlug": "egitim-sinavlar",
    "authorId": "author-2",
    "publishedAt": "2026-10-08",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Yatay Geçiş",
      "Ek Madde-1",
      "GNO",
      "Ders İntibakı",
      "KYK Burs Nakli",
      "Üniversite",
      "YÖK"
    ],
    "sources": [
      {
        "title": "YÖK Yükseköğretim Kurumlarında Önlisans ve Lisans Düzeyindeki Programlar Arasında Geçiş Yönetmeliği",
        "url": "https://www.yok.gov.tr/"
      },
      {
        "title": "e-Devlet Kapısı – GSB Kredi / Burs Nakil Başvurusu",
        "url": "https://www.turkiye.gov.tr/"
      }
    ],
    "content": {
      "lead": "Okuduğu üniversiteyi, şehri veya bölümü değiştirmek isteyen ön lisans ve lisans öğrencileri için YÖK mevzuatı iki temel geçiş yolu tanır: akademik ortalamaya dayanan Kurumlar Arası Genel Not Ortalaması (GNO) ile Yatay Geçiş ve sınava girdiğiniz yıldaki YKS puanınızı esas alan Merkezi Yerleştirme Puanıyla (Ek Madde-1) Yatay Geçiş. Başarılı bir geçiş yalnızca kabul almakla bitmez; ders intibakı ve KYK burs/yurt naklini de doğru sırayla tamamlamak gerekir.",
      "sections": [
        {
          "id": "gno-ve-ek-madde-1-karsilastirma-tablosu",
          "heading": "1. GNO ile Yatay Geçiş ve Ek Madde-1 (MYP) Karşılaştırma Tablosu",
          "paragraphs": [
            "İki yatay geçiş türünün şartları, kontenjan hesaplaması ve kullanım hakları birbirinden tamamen farklıdır. Aynı yıl içinde şartlarını sağladığınız birden fazla üniversiteye hem GNO hem Ek Madde-1 üzerinden ayrı ayrı başvuruda bulunabilirsiniz."
          ],
          "table": {
            "caption": "Genel Not Ortalaması (GNO) ile Yatay Geçiş vs Ek Madde-1 (MYP) Farkları",
            "headers": [
              "Kriter",
              "GNO (Not Ortalaması) ile Geçiş",
              "Ek Madde-1 (Merkezi Yerleştirme Puanı)"
            ],
            "rows": [
              [
                "Farklı Bölüme Geçiş",
                "Hayır — Yalnızca aynı veya en az %80 eşdeğer bölüme geçilir",
                "Evet — Tamamen farklı bölüme ve 4 yıllıktan 2 yıllığa geçilebilir"
              ],
              [
                "Not Ortalaması & Alttan Ders",
                "En az 60/100 (çoğu üniversitede 2,50–3,00+ AGNO); alttan ders kısıtı olabilir",
                "Not ortalamasına bakılmaz; alttan dersiniz veya devamsızlığınız olsa da başvurulur"
              ],
              [
                "Temel Değerlendirme Ölçütü",
                "Genel Not Ortalaması (genellikle %60–80) + YKS puanı (%20–40)",
                "Yalnızca üniversiteye kayıt olduğunuz yılki YKS puanınızın hedef bölüm taban puanına ≥ olması"
              ],
              [
                "Hangi Sınıflarda Yapılır?",
                "Hazırlık, 1. sınıf ilk dönem ve son sınıf ilk/son dönem hariç ara sınıflarda",
                "Hazırlık sınıfı ve 1. sınıf dahil tüm dönemlerde (genellikle Güz dönemi) başvurulur"
              ],
              [
                "Kullanım Hakkı Sayısı",
                "Şartları sağlandığı sürece birden fazla kez başvurulabilir",
                "Öğrenim hayatı boyunca yalnızca 1 kez kullanılır (ilk okula geri dönüş hakkı saklıdır)"
              ],
              [
                "Başvuru Takvimi",
                "Genellikle Temmuz sonu – Ağustos ortası (Bahar döneminde sadece ön lisans)",
                "Genellikle 1–15 Ağustos arası (üniversitelerin kendi ilan takvimine göre)"
              ]
            ]
          },
          "callout": {
            "type": "info",
            "title": "Ek Madde-1 Puan Kontrolünde Hangi Yılın Taban Puanına Bakılır?",
            "message": "Ek Madde-1 başvurularında bu yılın değil, sizin YKS’ye girip üniversiteye yerleştiğiniz yılın ÖSYM taban puanı esas alınır. Örneğin 2024 YKS ile yerleştiyseniz, geçmek istediğiniz bölümün 2024 yılı taban puanını YÖK Atlas üzerinden kontrol etmelisiniz."
          }
        },
        {
          "id": "basvuru-adimlari-ve-belgeler",
          "heading": "2. Adım Adım Yatay Geçiş Başvurusu ve Gerekli Belgeler",
          "paragraphs": [
            "Yatay geçiş başvuruları ÖSYM üzerinden merkezi olarak değil, geçmek istediğiniz her üniversitenin kendi çevrim içi başvuru portalı (OBS) üzerinden alınır. Başvuru tarihleri üniversiteden üniversiteye değiştiği için hedef okulların Öğrenci İşleri duyurularını Temmuz ayından itibaren takip etmelisiniz."
          ],
          "steps": [
            {
              "title": "Resmi Belgeleri e-Devlet ve OBS’den Hazırlayın",
              "description": "Barkodlu Transkript (Not Dökümü), güncel Öğrenci Belgesi, “Disiplin Cezası Almamıştır” ibareli yazı (genellikle öğrenci belgesinde yer alır), ÖSYS/YKS Sonuç ve Yerleştirme Belgeleri ile onaylı ders içeriklerini PDF olarak hazırlayın."
            },
            {
              "title": "Hedef Üniversitelerin Özel Koşullarını Kontrol Edin",
              "description": "İngilizce veya %30 yabancı dil eğitim veren bölümlere geçişte YDS/YÖKDİL skoru veya üniversitenin kendi hazırlık muafiyet sınavından geçme şartı aranır; başvuru kılavuzundaki yabancı dil koşulunu mutlaka okuyun."
            },
            {
              "title": "Asıl/Yedek İlanlarını Takip Edip Kesin Kayıt Yaptırın",
              "description": "Kabul aldığınızda eski üniversitenizden ayrıca kayıt sildirmenize gerek yoktur; yeni üniversiteye “Yatay Geçişe Engel Yoktur” belgesiyle kesin kayıt yaptırdığınızda YÖKSİS üzerinden eski kaydınız otomatik düşer."
            },
            {
              "title": "Ders İntibakı ve KYK Nakil İşlemini Hemen Başlatın",
              "description": "Kayıt sonrası muafiyet dilekçenizi fakültenize teslim edin ve YÖKSİS kaydınız güncellenir güncellenmez e-Devlet üzerinden KYK burs/kredi nakli başvurusunu yapın."
            }
          ]
        },
        {
          "id": "ders-intibaki-ve-kyk-burs-devami",
          "heading": "3. Ders İntibakı (Muafiyet) ve KYK Burs / Kredi Devam Şartları",
          "paragraphs": [
            "Yatay geçiş sonrası öğrencilerin en çok sürpriz yaşadığı iki konu; önceki okulda verdikleri derslerin yeni müfredata ne kadarının sayılacağı (intibak) ve KYK burs/kredilerinin kesilip kesilmeyeceğidir."
          ],
          "bullets": [
            "Ders İntibakı ve Sınıf Tespiti: Fakülte muafiyet komisyonu, önceki okulunuzda CC ve üzeri (bazı okullarda DD/DC dahil) geçtiğiniz derslerin içerik ve AKTS uyumunu inceler. Farklı bir bölüme Ek Madde-1 ile geçtiyseniz ortak zorunlu dersler (Türk Dili, İnkılap Tarihi, Yabancı Dil, Temel Matematik vb.) sayılır ancak bölüm dersleri nedeniyle 1. sınıftan başlamanız olağandır.",
            "KYK Burs/Kredi Nakli Otomatik Yapılmaz: Yeni üniversiteye kaydınız YÖKSİS’e yansıdıktan hemen sonra e-Devlet üzerinden “Gençlik ve Spor Bakanlığı – Kredi / Burs Nakil Başvurusu” hizmetini doldurmanız şarttır; nakil başvurusu yapılmazsa ödemeler durdurulur.",
            "Burs Devamında Öğrenim Süresi Kuralı: Aynı öğrenim düzeyinde (lisanstan lisansa, ön lisanstan ön lisansa) yatay geçiş yaptığınızda normal öğrenim süreniz (lisans için 4 yıl) sıfırlanmaz; kalan burs/kredi süresi yeni okulunuzda devam eder ve işlem sırasında bekleyen aylar toplu ödenir.",
            "KYK Yurt Nakli Ayrı Başvurudur: Şehir değiştirdiyseniz burs nakli yurt naklini kapsamaz; ayrıca e-Devlet üzerinden “Yurt Nakil Başvurusu” yapmanız veya yeni ilin GSB yurt müdürlüğüyle iletişime geçmeniz gerekir."
          ],
          "callout": {
            "type": "warning",
            "title": "Kayıt Dondurmadan Önce KYK Burs Şartlarını Kontrol Edin",
            "message": "Ek Madde-1 ile farklı bir bölüme geçip yeniden 1. sınıftan veya hazırlıktan başladığınızda toplam 4 yıllık (veya hazırlık + 4 yıllık) KYK burs süreniz ilk kayıt tarihinizden itibaren işlemeye devam eder; bu nedenle son sınıfta burs süresinin erken bitme ihtimalini bütçe planınızda hesaba katın."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "Hazırlık sınıfında veya 1. sınıfın ilk döneminde yatay geçiş yapılabilir mi?",
        "answer": "Not ortalaması (GNO) ile hazırlık sınıfında, 1. sınıfın ilk döneminde ve son sınıfta yatay geçiş yapılamaz. Ancak Merkezi Yerleştirme Puanı (Ek Madde-1) ile hazırlık sınıfındayken veya 1. sınıfı bitirdiğinizde (hatta devamsızlıktan kalsanız bile) Güz döneminde geçiş başvurusu yapabilirsiniz."
      },
      {
        "question": "Ek Madde-1 ile geçtiğim yeni bölümden memnun kalmazsam eski okuluma dönebilir miyim?",
        "answer": "Evet. YÖK yönetmeliğine göre Ek Madde-1 hakkı bir kez kullanılabilse de geçiş yaptıktan sonra memnun kalmayan öğrenciler, bir sonraki başvuru döneminde ilk kayıt oldukları yükseköğretim kurumuna geri dönüş (iade) başvurusunda bulunabilirler."
      },
      {
        "question": "Yatay geçiş yapınca KYK bursum kesilir mi?",
        "answer": "Hayır, başarı ve yönetmelik şartlarını koruyarak aynı düzeyde (örneğin lisanstan lisansa) geçiş yaptığınızda bursunuz kesilmez. Ancak yeni okul kaydınız YÖKSİS’e işlendikten sonra e-Devlet’ten mutlaka “Kredi / Burs Nakil Başvurusu” yapmanız gerekir."
      },
      {
        "question": "Aynı anda birden fazla üniversiteye yatay geçiş başvurusu yapabilir miyim?",
        "answer": "Evet, başvuru sayısında yasal bir üst sınır yoktur; şartlarını sağladığınız tüm üniversitelere ayrı ayrı başvurabilir, kabul aldıklarınız arasından yalnızca birine kesin kayıt yaptırabilirsiniz."
      },
      {
        "question": "Vakıf üniversitesinden devlet üniversitesine yatay geçiş yapılır mı?",
        "answer": "Evet. İster tam burslu ister ücretli okuyor olun, GNO veya Ek Madde-1 şartlarını sağladığınız takdirde vakıf üniversitesinden devlet üniversitesine (veya devlet üniversitesinden vakıf üniversitesine) yatay geçiş yapabilirsiniz."
      }
    ]
  },
  {
    "id": "bilgirotasi-egitim-aof",
    "slug": "acikogretim-aof-sinav-sistemi-harf-notlari-ve-ders-secimi",
    "title": "Açıköğretim (AÖF, ATA-AÖF, AUZEF) Sınav Sistemi, Harf Notları ve Koşullu Geçme Rehberi",
    "description": "Anadolu AÖF, Atatürk ATA-AÖF ve İstanbul AUZEF vize-final ağırlıkları (%30/%70), 4 yanlış 1 doğru kuralı, 35/40 barajları, harf notu tablosu ve kayıt yenileme adımları.",
    "categorySlug": "egitim-sinavlar",
    "authorId": "author-2",
    "publishedAt": "2026-10-06",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Açıköğretim",
      "AÖF",
      "AUZEF",
      "ATA-AÖF",
      "Harf Notları",
      "İkinci Üniversite"
    ],
    "sources": [
      {
        "title": "Anadolu Üniversitesi Açıköğretim Sistemi (AÖF) Sınav ve Değerlendirme Esasları",
        "url": "https://www.anadolu.edu.tr/acikogretim"
      },
      {
        "title": "Atatürk Üniversitesi Açık ve Uzaktan Öğretim Fakültesi (ATA-AÖF)",
        "url": "https://ataaof.edu.tr/"
      },
      {
        "title": "İstanbul Üniversitesi Açık ve Uzaktan Eğitim Fakültesi (AUZEF)",
        "url": "https://auzef.istanbul.edu.tr/"
      }
    ],
    "content": {
      "lead": "Anadolu Üniversitesi (AÖF), Atatürk Üniversitesi (ATA-AÖF) ve İstanbul Üniversitesi (AUZEF) açıköğretim fakültelerinde dönemi alttan ders bırakmadan geçmenin sırrı; üç fakülte arasındaki alt sınır, bütünleme ve yaz okulu farklarını bilmektir. Vize %30 / final %70 ağırlığı ve 4 yanlışın 1 doğruyu götürmesi üç kurumda da ortak olsa da harf notu skalası ve telafi sistemi önemli ölçüde ayrışır.",
      "sections": [
        {
          "id": "aof-ataaof-auzef-sinav-ve-harf-notu-tablosu",
          "heading": "1. AÖF, ATA-AÖF ve AUZEF Sınav Kuralları ve Harf Notu Karşılaştırma Tablosu",
          "paragraphs": [
            "Her üç açıköğretim fakültesinde de ders başına dönem içinde 1 Ara Sınav (Vize) ve 1 Dönem Sonu Sınavı (Final) yapılır. Standart testlerde her ders için 20 çoktan seçmeli soru ve 30 dakika süre verilir; 4 yanlış cevap 1 doğruyu götürür (her net 5 ham puan değerindedir).",
            "Başarı puanı (Vize × 0,30) + (Final × 0,70) formülüyle hesaplanır ve sınıfın genel dağılımına göre bağıl değerlendirme (çan eğrisi) uygulanarak harf notuna dönüştürülür."
          ],
          "table": {
            "caption": "Anadolu AÖF, Atatürk ATA-AÖF ve İstanbul AUZEF Değerlendirme & Harf Notu Karşılaştırması",
            "headers": [
              "Ölçüt / Kural",
              "Anadolu AÖF",
              "Atatürk ATA-AÖF",
              "İstanbul AUZEF"
            ],
            "rows": [
              [
                "Vize / Final Ağırlığı",
                "%30 Vize + %70 Final",
                "%30 Vize + %70 Final",
                "%30 Vize + %70 Final"
              ],
              [
                "4 Yanlış 1 Doğru Kuralı",
                "Uygulanır (20 soru / 30 dk)",
                "Uygulanır (20 soru / 30 dk)",
                "Uygulanır (20 soru / 30 dk)"
              ],
              [
                "Başarı Alt Sınırı (Baraj)",
                "Ortalama ≥ 35 puan (35 altı doğrudan FF)",
                "Ortalama ≥ 35 puan (35 altı doğrudan FF)",
                "Ortalama ≥ 35 + Final/Büt en az 40 (Uzaktan: 50)"
              ],
              [
                "Doğrudan Geçer Notlar",
                "AA, AB, BA, BB, BC, CB, CC",
                "AA, BA, BB, CB, CC",
                "AA, BA, BB, CB, CC"
              ],
              [
                "Koşullu Geçer (AGNO ≥ 2,00)",
                "CD, DC, DD (AGNO < 2,00 ise tekrarlanır)",
                "DC, DD (Mezuniyette AGNO ≥ 2,00 şartı)",
                "DC, DD (AGNO ≥ 2,00 ise geçer)"
              ],
              [
                "Bütünleme & Yaz Okulu",
                "Bütünleme yok — Yaz Okulu var (en fazla 5 ders)",
                "Bütünleme var + Yaz Okulu var (tek sınav %100)",
                "Bütünleme var (Yaz okulu her yıl açılmayabilir)"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "AUZEF Öğrencileri İçin Ek Final/Bütünleme Barajı",
            "message": "Anadolu AÖF ve ATA-AÖF’te vizeden 100 alıp finalden 10 alan bir öğrenci 37 ortalamayla 35 barajını aşabilirken, İstanbul AUZEF açıköğretim programlarında final/bütünleme sınavından tek başına en az 40 puan (uzaktan öğretimde 50 puan) alma zorunluluğu vardır; bu puanın altında kalınırsa vize 100 olsa bile ders FF düşer."
          }
        },
        {
          "id": "kosullu-gecme-agno-ve-ders-secimi",
          "heading": "2. Koşullu Geçme (CD, DC, DD) Mantığı ve 45 AKTS Ders Seçimi",
          "paragraphs": [
            "Açıköğretim öğrencilerinin en sık karıştırdığı konu “CD, DC veya DD aldım, geçtim mi kaldım mı?” sorusudur. Bu notlar tek başına ne kesin geçer ne de kesin kalır; tamamen Genel Not Ortalamanıza (AGNO) bağlıdır."
          ],
          "bullets": [
            "AGNO 2,00 ve Üzerindeyse: Dönem sonunda veya mezuniyet aşamasında Genel Not Ortalamanız 2,00 ve üzerindeyse CD, DC ve DD notlu tüm derslerden başarılı sayılır ve bu dersleri tekrar almak zorunda kalmazsınız.",
            "AGNO 2,00’ın Altındaysa: Akademik yetersizlik (uyarı) durumu oluşur ve mezun olabilmek için sonraki dönemlerde CD/DC/DD derslerinizden seçerek not yükseltmeniz ve ortalamanızı en az 2,00 seviyesine taşımanız gerekir.",
            "45 AKTS Kredi Sınırı: Bir yarıyılda alttan kalan dersler ve yeni dönem dersleri dahil toplam en fazla 45 AKTS kredi seçilebilir. Üstten ders alabilmek için önceki dönemlerden başarısız (FF) dersinizin olmaması ve ortalamanızın yeterli olması gerekir.",
            "Kayıt Yenilemede Çift Adım Kuralı: Kayıt yenileme haftasında sadece bankaya dönem ücretini yatırmak veya sadece otomasyondan ders seçmek tek başına kayıt yenilemez; önce Ekle-Sil işlemini onaylayıp ardından oluşan tutarı son gün saat 22:00/23:59’a kadar ödemelisiniz."
          ]
        },
        {
          "id": "acikogretimde-yuksek-not-alma-ve-ikinci-universite",
          "heading": "3. Kısa Sürede Yüksek Not İçin 4 Adımlı Çalışma ve İkinci Üniversite Fırsatı",
          "paragraphs": [
            "Açıköğretim dersleri ünite bazlı yapılandırılmıştır: Ara sınav (vize) genellikle kitabın ilk 4 ünitesinden (bazı 14 ünitelik derslerde ilk 7 üniteden), dönem sonu (final) sınavı ise tüm ünitelerden (ağırlıklı olarak ikinci yarı ünitelerinden) sorulur."
          ],
          "steps": [
            {
              "title": "Fakülte Otomasyonundaki Ünite Özetlerini ve Denemeleri Kullanın",
              "description": "Anadolu eKampüs, ATA-AÖF LMS ve AUZEF AKSİS portallarında yer alan resmî PDF ünite özetleri, ünite sonu değerlendirme soruları ve çıkmış sınav arşivleri gerçek sınav soru kalıplarının doğrudan kaynağıdır."
            },
            {
              "title": "Vizeyi Ciddiye Alın ve 4 Yanlış Kuralına Göre Sallamayın",
              "description": "Vizede 70–80 bandına çıkmak finalde yalnızca 30–40 puanla dahi dersi güvenceye almanızı sağlar. Hiç fikriniz olmayan sorularda rastgele işaretleme yapmak 4 yanlış 1 doğru kuralıyla netinizi 35 sınırının altına çekebilir."
            },
            {
              "title": "Sınavsız İkinci Üniversite Hakkını Değerlendirin",
              "description": "Halihazırda herhangi bir örgün veya açıköğretim ön lisans/lisans programında öğrenci ya da mezunsanız, YKS’ye girmeden her yıl Ağustos–Ekim döneminde üç fakülteden birine “İkinci Üniversite” kapsamında kayıt yaptırabilirsiniz (ön lisans öğrenci/mezunları yalnızca ön lisansa; lisans öğrenci/mezunları hem ön lisansa hem lisansa başvurabilir)."
            },
            {
              "title": "Mezuniyet İçin Tek Ders / Yaz Okulu Takvimini Takip Edin",
              "description": "Anadolu AÖF’te başarısız dersleri veya mezuniyete kalan en fazla 5 dersi Temmuz–Ağustos Yaz Okulunda tek oturumluk sınavla vererek dönem kaybetmeden mezun olabilirsiniz."
            }
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Anadolu AÖF’te bütünleme sınavı var mı?",
        "answer": "Hayır, Anadolu Üniversitesi Açıköğretim Fakültesi’nde bütünleme sınavı uygulanmaz; bunun yerine yaz aylarında en fazla 5 ders seçilebilen tek sınavlı Yaz Okulu yapılır. ATA-AÖF ve AUZEF’te ise final sonrası bütünleme sınavı bulunmaktadır."
      },
      {
        "question": "AÖF’te 35 puan alıp geçebilir miyim, yoksa çan eğrisine mi bağlı?",
        "answer": "35 puan bağıl değerlendirmeye (çan eğrisine) girebilmek için gereken ham başarı alt sınırıdır; 35’in altı kesin FF olur. 35 ve üzeri aldığınızda sınıf ortalamasına göre harf notunuz DD, DC, CC veya daha yüksek olarak belirlenir."
      },
      {
        "question": "Açıköğretimde üst üste kayıt yenilemezsem kaydım silinir mi?",
        "answer": "Bir veya iki dönem kayıt yenilememek kaydınızı silmez; yalnızca o dönem öğrencilik haklarından (pasif öğrenci) yararlanamazsınız. Ancak ön lisansta 4 yıl, lisansta 7 yıllık azami öğrenim süresi aşılırsa ek sınav ve ilişik kesme hükümleri devreye girer."
      },
      {
        "question": "Açıköğretim okurken askerlik tecili (erteleme) yapılır mı?",
        "answer": "Evet. Aktif olarak kayıt yenileyen (harç ödeyip ders seçen) açıköğretim öğrencilerinin askerlik erteleme işlemleri, mezuniyet düzeyine uygun yaş sınırları dahilinde (lisans/ön lisans için 28 yaş sonuna kadar) üniversite tarafından YÖKSİS üzerinden MSB’ye bildirilir."
      },
      {
        "question": "İkinci Üniversite kapsamında aynı anda iki açıköğretim bölümü okunabilir mi?",
        "answer": "Aynı üniversitenin açıköğretim fakültesinde aynı anda iki bölüm okunamaz; ancak farklı iki açıköğretim üniversitesinde (örneğin bir bölüm Anadolu AÖF, diğer bölüm İstanbul AUZEF) eş zamanlı kayıt yaptırılabilmesi mevcut yönetmelik koşullarına tabidir."
      }
    ]
  },
  {
    "id": "bilgirotasi-pratik-kabin-bagaji",
    "slug": "ucak-bileti-ve-valiz-hazirlama-kabin-bagaji-sivi-kurallari",
    "title": "Uçakta Kabin Bagajı Kuralları: 100 ml Sıvı Sınırı, Powerbank Wh Limiti ve Valiz Hazırlama",
    "description": "SHGM ve IATA kurallarına göre kabin vs uçak altı bagaj kısıtlı/serbest eşya tablosu, 100 ml / 1 L şeffaf poşet kuralı, powerbank Wh hesaplama ve yer kazandıran valiz düzeni.",
    "categorySlug": "pratik-bilgiler",
    "authorId": "author-3",
    "publishedAt": "2026-10-04",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Uçak Yolculuğu",
      "Kabin Bagajı",
      "100 ml Sıvı Kuralı",
      "Powerbank Wh",
      "Valiz Hazırlama",
      "Seyahat Rehberi"
    ],
    "sources": [
      {
        "title": "Sivil Havacılık Genel Müdürlüğü (SHGM) – Havacılık Güvenliği ve Sıvı Kısıtlamaları",
        "url": "https://web.shgm.gov.tr/"
      },
      {
        "title": "Devlet Hava Meydanları İşletmesi (DHMİ) – Yolcu Bilgilendirme Rehberi",
        "url": "https://www.dhmi.gov.tr/"
      }
    ],
    "content": {
      "lead": "Havalimanı güvenlik kontrolünde parfümünüzün, kreminizin veya yüksek kapasiteli powerbank’inizin çöpe gitmesini önlemenin tek yolu; Sivil Havacılık Genel Müdürlüğü (SHGM) ve uluslararası havacılık otoritelerinin (ICAO/IATA) belirlediği 100 ml sıvı kuralı ile lityum batarya Watt-saat (Wh) sınırlarını valizinizi kapatmadan önce doğru uygulamaktır.",
      "sections": [
        {
          "id": "kabin-vs-ucak-alti-bagaj-tablosu",
          "heading": "1. Kabin Bagajı ve Uçak Altı Bagajda Serbest / Kısıtlı Eşya Tablosu",
          "paragraphs": [
            "Pek çok yolcu “ne varsa büyük bavula koyayım, sorun çıkmasın” yaklaşımıyla hareket eder; oysa powerbank, yedek lityum pil ve elektronik sigara gibi eşyalar yangın riski nedeniyle uçak altı (kargo) bagajında kesinlikle yasaktır ve yalnızca kabin bagajında taşınabilir. Diğer yandan 100 ml’yi aşan sıvılar ve kesici aletler yalnızca uçak altı bagajına kabul edilir."
          ],
          "table": {
            "caption": "SHGM / IATA Kurallarına Göre Kabin ve Uçak Altı Bagaj Taşıma Tablosu",
            "headers": [
              "Eşya / Ürün Grubu",
              "Kabin Bagajı (El Bagajı)",
              "Uçak Altı Bagaj (Kargo)",
              "Kritik Sınır ve Uygulama Kuralı"
            ],
            "rows": [
              [
                "Sıvı, Jel, Krem, Parfüm, Deodorant",
                "Sınırlı (≤100 ml kaplar)",
                "Serbest (sızdırmaz paketle)",
                "Kap hacmi maks. 100 ml; tümü tek 1 L (20×20 cm) şeffaf kilitli poşette"
              ],
              [
                "Powerbank & Yedek Lityum Pil (≤100 Wh)",
                "Serbest (genellikle maks. 2 adet)",
                "KESİNLİKLE YASAK",
                "20.000 mAh ≈ 74 Wh (serbest); 27.000 mAh ≈ 100 Wh (üst sınır)"
              ],
              [
                "Yüksek Kapasiteli Powerbank (100–160 Wh)",
                "Havayolu ön onayıyla (maks. 2)",
                "KESİNLİKLE YASAK",
                "160 Wh üzeri (örn. büyük kamp güç istasyonları) tüm uçuşlarda yasak"
              ],
              [
                "Laptop, Tablet, Fotoğraf Makinesi",
                "Serbest (önerilen yer)",
                "Önerilmez (hasar/kayıp riski)",
                "Güvenlik X-ray taramasında çantadan çıkarılıp ayrı tepsiye konur"
              ],
              [
                "Kesici / Delici Aletler (Çakı, Makas, Jilet)",
                "YASAK (tırnak makası hariç)",
                "Serbest (güvenli kılıfla)",
                "6 cm üzeri makas, bıçak, tornavida, tıraş bıçağı yalnızca uçak altına verilir"
              ],
              [
                "Reçeteli Sıvı İlaç & Bebek Maması",
                "100 ml kuralından muaf",
                "Serbest (ilaç kabinde önerilir)",
                "Reçete/rapor ibrazı gerekir; bebek uçaktaysa uçuş süresince yetecek kadar mama"
              ],
              [
                "Elektronik Sigara & Tek Kullanımlık Çakmak",
                "Üzerinizde / el çantasında",
                "KESİNLİKLE YASAK",
                "Kişi başı 1 adet normal gazlı çakmak cepte; rüzgar/pürmüz çakmak tamamen yasak"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "100 ml Kuralında Şişedeki Kalan Miktar Değil Ambalaj Hacmi Esas Alınır",
            "message": "İçinde yalnızca 20 ml parfüm kalmış 150 ml’lik bir şişe, kabın üzerinde 150 ml yazdığı için güvenlik noktasında el konulur. Ayrıca reçel, bal, zeytinyağı, fıstık ezmesi, rimel ve diş macunu da havacılık güvenliğinde sıvı/jel sayılır."
          }
        },
        {
          "id": "powerbank-wh-hesaplama-ve-kabin-olculeri",
          "heading": "2. Powerbank Watt-Saat (Wh) Hesaplama ve Bilet Tarifesi Bagaj Hakları",
          "paragraphs": [
            "Çoğu taşınabilir şarj cihazının üzerinde yalnızca mAh (miliamper-saat) değeri yazar; oysa havayolu personeli ve X-ray güvenliği Watt-saat (Wh) sınırına bakar. Cihazınızın 100 Wh sınırının altında olup olmadığını şu basit formülle kontrol edebilirsiniz: Wh = (mAh × 3,7 V) / 1000."
          ],
          "bullets": [
            "Hızlı Powerbank Referansı: 10.000 mAh ≈ 37 Wh (sorunsuz serbest), 20.000 mAh ≈ 74 Wh (sorunsuz serbest), 26.800–27.000 mAh ≈ 99–100 Wh (onaysız üst sınır). 30.000 mAh (≈111 Wh) cihazlar havayolu ön iznine tabidir ve etiketi silinmiş powerbank’ler güvenlikte alınabilir.",
            "Standart Kabin Bagajı Ölçüsü: Tam hizmet sunan havayollarında (THY vb.) standart kabin valizi genellikle 55×40×23 cm ve maksimum 8 kg’dır; yanına 40×30×15 cm boyutunda 1 kişisel eşya (sırt/el çantası) alınabilir.",
            "Ekonomik / Light Bilet Tuzağı: Düşük maliyetli (low-cost) havayollarının en ucuz “Light / Basic” biletlerinde yalnızca ön koltuk altına sığan küçük sırt çantası (örn. 40×30×20 cm, 3 kg) ücretsiz olabilir; baş üstü dolabı kabin valizi için kapıda yüksek ek ücret ödememek adına bilet sınıfınızı önceden kontrol edin.",
            "Duty Free Alışverişleri: Güvenlik kontrolünden geçtikten sonra havalimanı gümrüksüz satış mağazasından alınan 100 ml üzeri parfüm veya içecekler, fişi görünür biçimde mühürlü güvenlik poşetinde (STEB) kaldığı sürece kabine alınabilir."
          ]
        },
        {
          "id": "valiz-hazirlama-ve-rulo-yontemi",
          "heading": "3. Valizde %30 Yer Açan ve Kırışıklığı Önleyen 4 Adımlı Hazırlama Sistemi",
          "paragraphs": [
            "Sadece birkaç günlük iş veya tatil seyahatinde uçak altı bagaj teslimi ve bant bekleme süresinden kurtulmak için tüm eşyalarınızı tek bir 8 kg kabin valizine düzenli biçimde sığdırabilirsiniz."
          ],
          "steps": [
            {
              "title": "Kıyafetleri Katlamak Yerine Sıkıca Rulo Yapın",
              "description": "Tişört, pantolon, eşofman ve ince trikoları silindir şeklinde rulo yaparak yan yana dizmek, klasik üst üste katlamaya göre %25–30 daha fazla alan kazandırır ve sert kat izlerini azaltır."
            },
            {
              "title": "Ağır Eşyaları Tekerlek Tarafına Yerleştirin",
              "description": "Ayakkabı (içine çorap ve şarj adaptörlerini yerleştirerek), kot pantolon ve kozmetik çantasını valizin tekerlek hizasındaki en alt bölgesine koymak ağırlık merkezini dengeler ve valizin yürürken devrilmesini önler."
            },
            {
              "title": "1 Litrelik Şeffaf Sıvı Poşetini En Üst Bölmeye Koyun",
              "description": "X-ray bandında valizi altüst etmemek için 100 ml’lik seyahat şişelerini tek bir kilitli poşete yerleştirip valizin dış cebine veya en üst katmanına koyun; laptop ve tableti de aynı kolay erişilir gözde tutun."
            },
            {
              "title": "1 Günlük Yedek Kıyafeti ve Değerli Eşyaları Yanınıza Alın",
              "description": "Uçak altı bavulu verecekseniz bile pasaport, nakit, reçeteli ilaçlar, takı, elektronik cihazlar ve 1 takım yedek iç çamaşırı/tişörtü bagaj gecikmesi ihtimaline karşı mutlaka kabin çantanızda taşıyın."
            }
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Powerbank uçak altı (kargo) bagajına konulabilir mi?",
        "answer": "Hayır. Lityum iyon bataryalar basınçlı kargo bölümünde yangın riski oluşturduğu için powerbank, yedek kamera/drone bataryaları ve elektronik sigaralar kesinlikle uçak altına verilemez; yalnızca kabin bagajında (el çantasında) taşınmalıdır."
      },
      {
        "question": "150 ml parfüm şişesinin yarısından fazlası boşsa kabin bagajına alınır mı?",
        "answer": "Hayır. Güvenlik kontrolünde şişenin içinde kaç ml sıvı kaldığına değil, ambalajın üzerinde yazan toplam kapasiteye bakılır. Kapasitesi 100 ml’den büyük olan her şişe boşluğa bakılmaksızın kabine alınmaz."
      },
      {
        "question": "30.000 mAh powerbank ile uçağa binebilir miyim?",
        "answer": "30.000 mAh bir powerbank yaklaşık 111 Wh enerji taşır ve 100 Wh onaysız sınırını aşar. 100–160 Wh aralığında olduğu için uçuş öncesinde havayolunun yazılı/kontuar onayını almanız gerekir; onaysız getirilirse güvenlik noktasında el konulabilir."
      },
      {
        "question": "Katı deodorant, ruj veya pudra 100 ml sıvı kuralına dahil mi?",
        "answer": "Tamamen katı (stick) deodorant, kuru pudra, katı sabun ve normal ruj sıvı sayılmaz. Ancak roll-on deodorant, sprey deodorant, sıvı fondöten, krem, maskara ve lip gloss jel/sıvı kategorisinde değerlendirildiği için 1 litrelik şeffaf poşete konmalıdır."
      },
      {
        "question": "Uçak kabinine su veya termosla geçilebilir mi?",
        "answer": "Güvenlik kontrolünden içi dolu 100 ml üstü su şişesiyle geçilemez. Ancak boş matara veya boş termosunuzu kabin çantanızda güvenlikten geçirip, geçiş sonrası arındırılmış salondaki sebillerden veya kafelerden doldurarak uçağa rahatça alabilirsiniz."
      }
    ]
  },
  {
    "id": "bilgirotasi-egitim-erasmus",
    "slug": "erasmus-basvurusu-nasil-yapilir-dil-sinavi-ve-hibe-sartlari",
    "title": "Erasmus+ Başvurusu Nasıl Yapılır? Başarı Puanı, Ülke Hibeleri ve Learning Agreement Rehberi",
    "description": "Üniversite öğrencileri için Erasmus+ öğrenim ve staj başvurusu, %50 AGNO + %50 dil puanı formülü, ülke gruplarına göre aylık Euro hibeleri, Turnaportal ve Learning Agreement.",
    "categorySlug": "egitim-sinavlar",
    "authorId": "author-2",
    "publishedAt": "2026-10-03",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1513258496099-48168024aec0?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Erasmus",
      "Erasmus+ Hibe",
      "Yurt Dışı Eğitim",
      "Turnaportal",
      "Learning Agreement",
      "Üniversite"
    ],
    "sources": [
      {
        "title": "Türkiye Ulusal Ajansı – Erasmus+ Yükseköğretim Öğrenci Hareketliliği El Kitabı",
        "url": "https://www.ua.gov.tr/"
      },
      {
        "title": "Erasmus+ Başvuru Portalı (Turnaportal)",
        "url": "https://turnaportal.ua.gov.tr/"
      }
    ],
    "content": {
      "lead": "Erasmus+ programı, Türkiye’deki yükseköğretim öğrencilerinin Avrupa’daki anlaşmalı üniversitelerde 1 veya 2 yarıyıl eğitim almasını (Öğrenim Hareketliliği) ya da yurt dışındaki bir işletme/kurumda 2 ila 12 ay arası staj yapmasını (Staj Hareketliliği) finanse eder. Başvurular Türkiye Ulusal Ajansı’nın merkezi sistemi Turnaportal (turnaportal.ua.gov.tr) üzerinden e-Devlet ile alınır ve yerleştirme tamamen şeffaf puanlama kurallarıyla yapılır.",
      "sections": [
        {
          "id": "erasmus-puanlama-ve-ulke-gruplari-hibe-tablosu",
          "heading": "1. Erasmus Başarı Puanı Formülü ve Ülke Gruplarına Göre Hibe Tablosu",
          "paragraphs": [
            "Erasmus+ değerlendirmesinde temel başarı puanı, Akademik Genel Not Ortalamasının (AGNO — 100’lük sistem karşılığı) %50’si ile Yabancı Dil Sınavı puanının %50’sinin toplanmasıyla hesaplanır. Ön lisans ve lisans öğrencileri için asgari 2,20/4,00, yüksek lisans ve doktora öğrencileri için ise en az 2,50/4,00 AGNO şartı aranır.",
            "Aylık hibe miktarları gidilecek ülkenin yaşam maliyetine göre Türkiye Ulusal Ajansı tarafından iki ana bantta (1.–2. Grup ve 3. Grup) belirlenir; staj hareketliliğinde tam gün çalışma ve masraflar gözetilerek aylık 150 Euro daha yüksek hibe ödenir."
          ],
          "table": {
            "caption": "Erasmus+ Ülke Gruplarına Göre Aylık Öğrenim/Staj Hibe Yapısı ve Ek Destekler",
            "headers": [
              "Destek / Ülke Grubu",
              "Kapsamdaki Başlıca Ülkeler",
              "Aylık Öğrenim Hibesi",
              "Aylık Staj Hibesi"
            ],
            "rows": [
              [
                "1. ve 2. Grup Ülkeler (Yüksek Yaşam Maliyeti)",
                "Almanya, Avusturya, Belçika, Çekya, Danimarka, Estonya, Finlandiya, Fransa, Hollanda, İrlanda, İspanya, İsveç, İtalya, İzlanda, Letonya, Lüksemburg, Malta, Norveç, Portekiz, Slovakya, Slovenya, Yunanistan",
                "600 € / ay",
                "750 € / ay"
              ],
              [
                "3. Grup Ülkeler (Görece Düşük Maliyet)",
                "Bulgaristan, Hırvatistan, Kuzey Makedonya, Litvanya, Macaristan, Polonya, Romanya, Sırbistan",
                "450 € / ay",
                "600 € / ay"
              ],
              [
                "İmkânları Kısıtlı Öğrenci İlave Hibesi",
                "Şartları sağlayan (2828/5395 kapsamı, engellilik, şehit-gazi yakını, KYK/ekonomik destek vb.) öğrenciler",
                "+250 € / ay ek",
                "+250 € / ay ek"
              ],
              [
                "Seyahat & Yeşil Seyahat Desteği",
                "Gidiş-dönüş mesafe bandına (km) göre tek seferlik katkı (tren/otobüsle yeşil seyahatte artırımlı)",
                "Mesafe bandına göre tek seferlik",
                "Mesafe bandına göre tek seferlik"
              ],
              [
                "Hibe Ödeme Takvimi",
                "Tüm ülke gruplarında geçerli standart Ulusal Ajans sözleşme kuralı",
                "%80 gidişte + %20 dönüşte (belge sonrası)",
                "%80 gidişte + %20 dönüşte (belge sonrası)"
              ]
            ]
          },
          "callout": {
            "type": "info",
            "title": "Başarı Puanında Artı ve Eksi Ek Puanlar",
            "message": "Ulusal Ajans kurallarına göre şehit/gazi çocuklarına +15, engelli öğrencilere +10, 2828 sayılı Kanun kapsamındakilere +10 ve dijital beceriler stajına (DOTs) +5 puan eklenir. Buna karşılık aynı öğrenim kademesinde daha önce Erasmus’tan yararlandıysanız -10, vatandaşı olduğunuz ülkeye gidiyorsanız -10, hak kazanıp mücbir sebep olmadan süresinde feragat etmediyseniz sonraki başvuruda -10 puan düşülür."
          }
        },
        {
          "id": "turnaportal-basvuru-ve-learning-agreement-sureci",
          "heading": "2. Turnaportal Başvurusundan Learning Agreement Onayına 5 Adım",
          "paragraphs": [
            "Erasmus+ süreci yalnızca sınava girmekten ibaret değildir; üniversitenizin bölüm anlaşmalarını kontrol etmekten Learning Agreement (Öğrenim Anlaşması) imzalatmaya kadar sıkı takvimli bir dosya yürütmeyi gerektirir."
          ],
          "steps": [
            {
              "title": "Bölüm Anlaşmalarını ve Dil Koşullarını İnceleyin",
              "description": "Üniversitenizin Dış İlişkiler / Erasmus Ofisi sayfasından kendi bölümünüzün hangi Avrupa üniversiteleriyle ikili anlaşması (Inter-Institutional Agreement) olduğunu ve karşı okulun istediği dil seviyesini (genellikle B1 veya B2) kontrol edin."
            },
            {
              "title": "Turnaportal Üzerinden Başvurun ve Dil Sınavına Girin",
              "description": "İlan tarihlerinde turnaportal.ua.gov.tr adresine e-Devlet ile girerek güncel transkriptinizi yükleyip tercihlerinizi kaydedin. Ardından üniversitenizin yaptığı Erasmus Yabancı Dil Sınavına katılın (veya ilan izin veriyorsa son 5 yıl içindeki YDS/YÖKDİL/TOEFL puanınızı sunun)."
            },
            {
              "title": "Learning Agreement (Öğrenim Anlaşması) Hazırlayın",
              "description": "Asıl/hibeli yerleştiğinizde bölüm Erasmus koordinatörünüzle birlikte gideceğiniz üniversitede alacağınız en az 30 AKTS’lik dersleri ve kendi üniversitenizde bunlara karşılık sayılacak (tanınacak) dersleri gösteren Online Learning Agreement (OLA) belgesini üç taraflı (siz, kendi okulunuz, karşı okul) imzalayın."
            },
            {
              "title": "Kabul Mektubu, Pasaport, Vize ve Sağlık Sigortasını Tamamlayın",
              "description": "Karşı üniversiteden gelen Acceptance Letter (Kabul Mektubu) ve hibe yazınızla harçsız öğrenci pasaportu (25 yaş altı) çıkarıp ilgili ülkenin ulusal öğrenci (D tipi) vizesine en az 6–8 hafta önceden başvurun; seyahat ve sağlık sigortanızı yaptırın."
            },
            {
              "title": "Hibe Sözleşmesi ve Dönüş Belgelerini Eksiksiz Teslim Edin",
              "description": "Gitmeden önce Euro hesabınızı açıp hibe sözleşmesini imzalayın (%80 ilk taksit). Dönüşte Katılım Sertifikası (Certificate of Attendance), karşı okul transkripti ve AB anketini tamamladığınızda kalan %20 hibe hesabınıza yatırılır."
            }
          ]
        },
        {
          "id": "staj-hareketliligi-ve-butce-tuyolari",
          "heading": "3. Staj Hareketliliği, Mezuniyet Sonrası Fırsat ve Ders Başarı Şartı",
          "paragraphs": [
            "Öğrenim hareketliliğinden farklı olarak Erasmus+ Staj Hareketliliğinde üniversitenizin ikili anlaşması olması şart değildir; Avrupa’daki kendi alanınızla ilgili herhangi bir şirket, laboratuvar, hastane veya araştırma merkezinden kabul mektubu (Invitation Letter) alarak başvurabilirsiniz."
          ],
          "bullets": [
            "Mezuniyet Sonrası 12 Ay Kuralı: Son sınıf öğrencileri henüz mezun olmadan (öğrenci statüsü devam ederken) başvurup seçildikleri takdirde, mezun olduktan sonraki 12 ay içinde yurt dışında Erasmus+ stajı yapabilirler.",
            "30 AKTS ve Başarı Yükümlülüğü: Öğrenim hareketliliğinde dönemlik 30 AKTS ders seçimi standarttır; başarısızlık oranının çok yüksek olması (üniversitenin belirlediği alt sınırın, örneğin 30 AKTS’de 15–20 AKTS’nin altında kalınması) kalan %20’lik hibe taksitinde kesintiye yol açabilir.",
            "Hibesiz (Zero-Grant) Seçenek: Sıralamada hibe kontenjanı dışında kalsanız bile puanınız yeterliyse masrafları kendiniz karşılayarak “Hibesiz Erasmus Öğrencisi” statüsüyle programa katılabilir, karşı üniversiteye öğrenim harcı ödemeden aynı akademik haklardan yararlanabilirsiniz."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Erasmus kazanan her öğrenciye kesin olarak hibe çıkar mı?",
        "answer": "Hayır. Her üniversitenin Türkiye Ulusal Ajansı’ndan aldığı yıllık bütçe sınırlıdır. Bölümlerin kontenjanına göre en yüksek başarı puanlı adaylar “Hibeli” seçilir; hibe kontenjanı dışındaki yedek adaylar bütçe kalırsa hibe alabilir ya da isterlerse “Hibesiz (Zero-Grant)” statüde gidebilirler."
      },
      {
        "question": "1. sınıf öğrencileri Erasmus+ programına başvurabilir mi?",
        "answer": "Evet. 1. sınıfın Güz dönemi not ortalaması (AGNO) oluştuktan sonra Bahar döneminde açılan Erasmus ilanına başvurup, kazandığınız takdirde 2. sınıfta yurt dışına çıkabilirsiniz."
      },
      {
        "question": "Erasmus yaparken okul uzar mı veya KYK bursum kesilir mi?",
        "answer": "Learning Agreement ile ders eşleştirmesini doğru yapıp karşı üniversitede derslerinizi geçtiğinizde dönem kaybı yaşamazsınız. Ayrıca Erasmus+ hareketliliği sırasında Türkiye’deki öğrenciliğiniz aktif kaldığı için KYK burs veya krediniz kesilmeden yatmaya devam eder."
      },
      {
        "question": "Aylık Erasmus hibesi yurt dışındaki tüm yaşam masraflarını karşılar mı?",
        "answer": "Erasmus hibesi tam geçim maaşı değil, yaşam maliyeti farkına katkı desteğidir. Polonya, Macaristan ve Romanya gibi 3. grup ülkelerde yurt konaklamasıyla masrafların büyük bölümünü karşılayabilirken; Almanya, Hollanda veya İskandinav ülkelerinde ek kişisel bütçe planlamak gerekir."
      },
      {
        "question": "Erasmus dil sınavı yerine YDS veya YÖKDİL puanı geçerli olur mu?",
        "answer": "Birçok üniversite kendi yazılı/sözlü Erasmus dil sınavı yerine son 5 yıl içinde alınmış ÖSYM YDS, e-YDS veya YÖKDİL (ve uluslararası eşdeğer TOEFL/IELTS) puanlarını kabul etmektedir; ancak bu tercih üniversite senatosuna bağlı olduğundan kendi kurumunuzun güncel ilanını kontrol etmelisiniz."
      }
    ]
  },
  {
    "id": "bilgirotasi-pratik-ev-butcesi",
    "slug": "aylik-ev-butcesi-nasil-yapilir-50-30-20-tasarruf-kurali",
    "title": "Aylık Ev Bütçesi Nasıl Yapılır? 50/30/20 Kuralı, Acil Durum Fonu ve Abonelik Denetimi",
    "description": "Geliri 3 sepete ayıran 50/30/20 bütçe tablosu, yüksek kira dönemleri için esnetilmiş oranlar, acil durum fonu hesabı ve gizli abonelik giderlerini kesme rehberi.",
    "categorySlug": "pratik-bilgiler",
    "authorId": "author-3",
    "publishedAt": "2026-10-01",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Bütçe Planlama",
      "50 30 20 Kuralı",
      "Acil Durum Fonu",
      "Tasarruf",
      "Ev Ekonomisi",
      "Kişisel Finans"
    ],
    "sources": [
      {
        "title": "TCMB Herkes İçin Ekonomi – Bütçe ve Tasarruf Eğitim Kaynakları",
        "url": "https://herkesicinekonomi.tcmb.gov.tr/"
      },
      {
        "title": "SPK Finansal Okuryazarlık ve Yatırımcı Bilgilendirme Platformu",
        "url": "https://finansalokuryazarlik.gov.tr/"
      }
    ],
    "content": {
      "lead": "Geliriniz arttığı hâlde ay sonunda cebinizde hiç para kalmıyorsa sorun çoğu zaman tek bir büyük harcama değil, izlenmeyen “küçük sızıntılardır”: unutulan dijital abonelikler, plansız market alışverişleri ve kredi kartı asgari ödeme faizleri. Karmakarışık Excel tablolarıyla ilk haftada pes etmek yerine, geliri üç net sepete ayıran 50/30/20 kuralı ve “önce kendine öde” prensibiyle 15 dakikada sürdürülebilir bir ev bütçesi kurabilirsiniz.",
      "sections": [
        {
          "id": "50-30-20-butce-ve-acil-durum-fonu-tablosu",
          "heading": "1. 50/30/20 Bütçe Dağılımı, Esnetilmiş Oranlar ve Acil Durum Fonu Tablosu",
          "paragraphs": [
            "50/30/20 yöntemi, haneye giren aylık toplam net geliri (maaş, burs, kira veya ek gelirler) üç ana kategoriye böler. Büyük şehirlerde kira gideri gelirin %40’ını aşıyorsa klasik oranları zorlamak yerine 65/20/15 veya 60/25/15 şeklinde esnetmek ama birikim payını asla sıfırlamamak gerekir."
          ],
          "table": {
            "caption": "50/30/20 Bütçe Sepetleri, Yüksek Kira Uyarlaması ve Acil Durum Fonu Hedefi",
            "headers": [
              "Bütçe Sepeti",
              "Standart Oran",
              "Yüksek Kira Uyarlaması",
              "Kapsadığı Harcamalar & Yönetim Kuralı"
            ],
            "rows": [
              [
                "Zorunlu İhtiyaçlar",
                "%50",
                "%60 – %65",
                "Kira/aidat, elektrik-su-doğalgaz-internet, temel mutfak, zorunlu ulaşım, ilaç ve okul giderleri"
              ],
              [
                "Kişisel İstekler & Yaşam",
                "%30",
                "%20 – %25",
                "Dışarıda yemek, kahve, giyim yenileme, hobi, kültür-sanat, tatil ve dijital eğlence abonelikleri"
              ],
              [
                "Birikim & Borç Kapatma",
                "%20",
                "%15",
                "Maaş yattığı ilk gün otomatik ayrılır; önce yüksek faizli borç kapanır, sonra acil fon ve yatırım beslenir"
              ],
              [
                "Acil Durum Fonu Hedefi",
                "3–6 Aylık Zorunlu Gider",
                "En az 3 Aylık Zorunlu Gider",
                "İş kaybı, sağlık veya ani ev/araç arızası için vadesi bozulmadan 24 saatte nakde dönebilen araçta tutulur"
              ]
            ]
          },
          "callout": {
            "type": "tip",
            "title": "“Önce Kendine Öde” Prensibiyle Otomatik Birikim",
            "message": "“Ay sonunda artanı kenara koyarım” yaklaşımı neredeyse hiçbir zaman çalışmaz. Maaş hesabınıza yattığı ilk gün %15–20’lik birikim tutarını otomatik transfer talimatıyla ayrı bir birikim hesabına aktarıp kalan parayla ayı yönetmek birikimi iradeye değil sisteme bağlar."
          }
        },
        {
          "id": "gizli-abonelik-denetimi-ve-butce-sizintilari",
          "heading": "2. Gizli Abonelik Denetimi ve Harcama Sızıntılarını Kapatma",
          "paragraphs": [
            "Son 3 aylık banka ve kredi kartı ekstrelerinizi tek tek incelediğinizde, farkında olmadan her ay çekilen ve neredeyse hiç kullanmadığınız giderlerin aylık gelirin %5 ila %10’unu tükettiğini görebilirsiniz."
          ],
          "bullets": [
            "Dijital Abonelik Temizliği: Dizi/film platformları, müzik, bulut depolama, spor salonu, uygulama içi haftalık/aylık abonelikler (App Store / Google Play Abonelikler menüsü) ve otomatik yenilenen kargo üyeliklerini her 3 ayda bir gözden geçirin; son 30 günde kullanmadıklarınızı anında iptal edin.",
            "Kredi Kartı Asgari Ödeme Tuzağı: Kredi kartı dönem borcunun tamamını değil yalnızca asgarisini ödemek, kalan tutara yüksek akdi faiz ve KKDF/BSMV vergisi binmesine yol açar. Önce kredi kartı harcamasını nakit gelirinizle sınırlandırıp her ay dönem borcunun %100’ünü kapatın.",
            "24 Saat Bekleme Kuralı: Çevrim içi alışverişlerde acil ihtiyaç olmayan bir ürünü sepete ekledikten sonra 24 saat (büyük tutarlarda 72 saat) bekleyin; dürtüsel alışverişlerin %60’ından fazlası ertesi gün cazibesini kaybeder.",
            "Market Birim Fiyat ve Liste Disiplini: Markete tok karnına ve haftalık yemek planına göre yazılmış listeyle gidin; kampanyalı etiketlere değil rafın altındaki kg/litre birim fiyatına bakın."
          ]
        },
        {
          "id": "4-adimda-aylik-ev-butcesi-kurulumu",
          "heading": "3. İlk Ayda Bütçe Kontrolünü Ele Almak İçin 4 Adımlı Uygulama Planı",
          "paragraphs": [
            "Mükemmel bir bütçe ilk ayda oluşmaz; ilk 30 gün mevcut harcama fotoğrafınızı gerçekçi biçimde görmek, ikinci aydan itibaren ise fazlalıkları budamak için kullanılır."
          ],
          "steps": [
            {
              "title": "Sabit Gelir ve Sabit Giderleri Tek Sayfada Listeleyin",
              "description": "Elinize geçen net geliri üste yazın; kira, faturalar, aidat, ulaşım ve sabit borç taksitlerini çıkararak elinizde kalan esnek bütçeyi netleştirin."
            },
            {
              "title": "30 Günlük Harcama Röntgeni Çekin",
              "description": "Bir ay boyunca tüm harcamaları (küçük nakit kahve/atıştırmalık dahil) 5 ana kategoride (Mutfak, Dışarıda Yemek, Ulaşım, Giyim/Kişisel, Abonelik) not edin; en büyük kaçağın hangi kalemde olduğunu rakamla görün."
            },
            {
              "title": "Önce 1 Aylık Mini Acil Fon, Sonra 3–6 Aylık Tam Fon Kurun",
              "description": "Büyük hedef gözünüzü korkutmasın; ilk aşamada yalnızca 1 aylık zorunlu ev giderini biriktirin. Bu tampon oluştuğunda ani beyaz eşya arızası veya sağlık harcaması için kredi kartına taksit yapma döngüsünden kurtulursunuz."
            },
            {
              "title": "Her Ayın Son Pazar Günü 15 Dakikalık Bütçe Kapanışı Yapın",
              "description": "Bütçeyi bir kez yapıp unutmayın; ay sonunda planlanan ile gerçekleşeni kıyaslayıp gelecek ayın fatura artışlarını veya mevsimlik giderlerini (okul, tatil, kışlık yakıt, MTV/sigorta) önceden ayırın."
            }
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Acil durum fonu tam olarak ne kadar olmalıdır?",
        "answer": "İdeal acil durum fonu, lüks harcamalar hariç yalnızca kira, fatura, temel gıda ve ulaşım gibi zorunlu aylık yaşam giderlerinizin 3 ila 6 katı tutarında olmalıdır. Serbest çalışanlar veya tek gelirli haneler için 6 ay hedefi daha güvenlidir."
      },
      {
        "question": "Kira gelirim %50’yi geçiyorsa 50/30/20 kuralını nasıl uygulamalıyım?",
        "answer": "50/30/20 katı bir yasa değil başlangıç kılavuzudur. Zorunlu giderleriniz %60–65’e çıkıyorsa “istekler” sepetini %20–25’e daraltıp birikim payını en az %10–15 bandında sabit tutmak (65/20/15 modeli) en sağlıklı uyarlamadır."
      },
      {
        "question": "Borcum varken mi birikim yapmalıyım yoksa önce tüm borçları mı kapatmalıyım?",
        "answer": "Önce beklenmedik durumlarda yeniden borçlanmamak için küçük bir tampon (örneğin 1 aylık zorunlu gider) ayırın; ardından yüksek faizli kredi kartı ve KMH borçlarını kapatmaya odaklanın. Yüksek faizli borç ödenmeden yapılan küçük birikimler faiz yükü karşısında erir."
      },
      {
        "question": "Kredi kartı bütçe yönetiminde tamamen bırakılmalı mı?",
        "answer": "Dönem borcunun tamamını her ay eksiksiz ödeyebiliyorsanız kredi kartı harcamaları tek ekstrede kategorize etmek ve puan/taksit avantajı sağlamak için kullanışlıdır. Ancak limiti geliriniz sanıp asgari ödeme yapıyorsanız kontrol oturana kadar banka kartı/nakit sistemine geçmek daha güvenlidir."
      },
      {
        "question": "Market alışverişinde bütçe aşımı en kolay nasıl önlenir?",
        "answer": "Haftalık 4–5 ana yemeği önceden belirleyip yalnızca gereken malzemelerle alışveriş listesi hazırlamak, markete aç gitmemek, büyük paket yerine birim fiyatı düşük ürünü seçmek ve haftada tek büyük alışveriş yapmak market faturasını %20–30 düşürür."
      }
    ]
  },
  {
    "id": "bilgirotasi-egitim-deneme-analizi",
    "slug": "deneme-sinavi-analizi-nasil-yapilir-yanlis-defteri-tutma",
    "title": "Deneme Sınavı Analizi Nasıl Yapılır? Hata Teşhis Tablosu ve Yanlış Defteri Sistemi",
    "description": "YKS, KPSS, LGS ve DGS deneme sınavlarında net artıran 4 kodlu hata teşhis tablosu (Bilgi, Dikkat, Süre, Yorum), yanlış defteri oluşturma ve 1-7-30 gün tekrar sistemi.",
    "categorySlug": "egitim-sinavlar",
    "authorId": "author-2",
    "publishedAt": "2026-10-01",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Deneme Analizi",
      "Yanlış Defteri",
      "YKS",
      "KPSS",
      "LGS",
      "Net Artırma"
    ],
    "sources": [
      {
        "title": "ÖSYM Sınav Değerlendirme ve Raporlama İlkeleri",
        "url": "https://www.osym.gov.tr/"
      },
      {
        "title": "Bilgi Rotası Çalışma ve Hesaplama Araçları",
        "url": "https://www.bilgirotasi.tr/araclar"
      }
    ],
    "content": {
      "lead": "Bir deneme sınavını 165 dakika boyunca çözmek, hazırlık sürecinin yalnızca yarısıdır; netlerinizi gerçekten yukarı taşıyan asıl çalışma, sınav sonrasında yapılan 45–60 dakikalık sistematik deneme analizidir. Deneme kitapçığının kapağına sadece toplam neti yazıp kenara kaldırmak, aynı 5–6 konu eksiğini ve dikkat tuzağını aylarca tekrar etmenize yol açar.",
      "sections": [
        {
          "id": "deneme-hata-turu-teshis-tablosu",
          "heading": "1. Deneme Hata Türü Teşhis Tablosu: B – D – S – Y Kodlama Sistemi",
          "paragraphs": [
            "Her yanlış soru konu eksikliği anlamına gelmez; konuyu eksiksiz bildiğiniz hâlde işlem hatasıyla veya süre paniğiyle kaçırdığınız soruya tekrar konu videosu izlemek ciddi zaman israfıdır. Kontrol sırasında yanlış, boş ve iki şık arasında kalarak tutturduğunuz her sorunun yanına aşağıdaki 4 teşhis kodundan birini yazın."
          ],
          "table": {
            "caption": "Deneme Sınavı Hata Türleri, Kök Nedenleri ve Net Artıran Müdahale Planı",
            "headers": [
              "Hata Kodu & Türü",
              "Tipik Belirti",
              "Kök Neden",
              "Uygulanacak Kesin Aksiyon"
            ],
            "rows": [
              [
                "B – Bilgi / Konu Eksikliği",
                "Formülü hatırlamama, kuralı hiç bilmeme veya soruya hiç başlayamama",
                "Konunun oturmamış olması ya da tekrar edilmediği için unutulması",
                "Aynı konudan üst üste 2 denemede B çıkarsa 45 dk özet tekrar + 2 orta seviye test çöz"
              ],
              [
                "D – Dikkat & İşlem Hatası",
                "“Değildir / ulaşılamaz” kökünü atlama, eksi işaretini veya şık kaydırmayı kaçırma",
                "Acele okuma, zihinden işlem yapma veya uykusuzluk/odak kopması",
                "Soru kökündeki olumsuz kelimeleri yuvarlak içine al; matematikte her satırı yazılı çöz"
              ],
              [
                "S – Süre & Turlama Hatası",
                "Sınav bitince bakabildiğiniz son 10–15 kolay soruyu rahatça çözebilme",
                "Tek bir zor soruya 4–5 dakika inat edip turlama yapmama",
                "Branş denemelerinde 90 sn eşiği koy; tıkandığın soruya daire çizip ikinci tura bırak"
              ],
              [
                "Y – Yorum & Çeldirici Hatası",
                "Konuyu bilip iki şık arasında kalarak sürekli yanlış olan çeldiriciyi seçme",
                "Soru kalıbına/ÖSYM diline alışmama veya soruya kendi yorumunu katma",
                "Doğru ile yanlış seçtiğin şık arasındaki tek kelime farkını yanlış defterine not et"
              ]
            ]
          },
          "callout": {
            "type": "info",
            "title": "Şans Eseri Doğru İşaretlediğiniz Yıldızlı (*) Soruları Atlamayın",
            "message": "Sınav esnasında iki şık arasında kalıp tahminle işaretlediğiniz her sorunun yanına küçük bir yıldız (*) koyun. Kontrol ederken doğru çıksa bile bu yıldızlı soruların çözümünü mutlaka inceleyin; çünkü gerçek sınavda aynı belirsizlik size net kaybettirebilir."
          }
        },
        {
          "id": "yanlis-defteri-nasil-tutulur",
          "heading": "2. Gerçekten İşe Yarayan Yanlış Defteri (Soru Kesme / Dijital Arşiv) Sistemi",
          "paragraphs": [
            "Yanlış defteri, sadece soruları kesip yapıştırdığınız ve bir daha kapağını açmadığınız bir hurdalık olmamalıdır. Az ama öğretici soru seçmek ve düzenli aralıklarla tekrar çözmek sistemin kalbidir."
          ],
          "steps": [
            {
              "title": "Sadece Öğretici ve Kaliteli Soruları Seçin",
              "description": "Basit bir toplama hatasıyla (D kodu) kaçırdığınız soruyu deftere yapıştırmanıza gerek yoktur. Yeni bir bakış açısı öğreten, kritik bir istisnayı hatırlatan veya tekrar tekrar karıştırdığınız B ve Y kodlu soruları kesin (ya da telefonunuzda ders klasörlerine fotoğraf olarak kaydedin)."
            },
            {
              "title": "Cevabı Soruyla Aynı Sayfaya Değil Arka Sayfaya Yazın",
              "description": "Çözüm doğrudan sorunun altında görünürse tekrar ettiğinizde gözünüz cevaba kayar ve kendinizi test edemezsiniz. Soruyu ön yüze, kısa çözümü ve “Neden kaçırdım?” 1 cümlelik notunu arka yüze (veya dijitalde ayrı bir görsel olarak) kaydedin."
            },
            {
              "title": "1 – 7 – 30 Gün Aralıklı Tekrar Döngüsü Kurun",
              "description": "Deftere eklediğiniz soruları ertesi gün gözden geçirin, her Pazar günü o hafta biriken tüm soruları sıfırdan tekrar çözün ve ay sonunda zorlandıklarınızı son kez tarayın. İki kez üst üste hatasız çözdüğünüz sorunun üstüne yeşil tik atıp arşivden çıkarın."
            },
            {
              "title": "4 Haftalık Konu Isı Haritası Tutun",
              "description": "Tek bir defter sayfasına son 4 denemenin ders ve konu yanlışlarını yan yana işleyin. Dört denemede de karşınıza çıkan 3 konu (örneğin Optik, Paragrafta Yapı, Permütasyon) ertesi haftanın öncelikli ders programını otomatik olarak belirler."
            }
          ]
        },
        {
          "id": "deneme-analizinde-sik-yapilan-hatalar",
          "heading": "3. Deneme Analizinde Yapılan 3 Yaygın Hata",
          "paragraphs": [
            "Pek çok aday haftada 3–4 deneme çözmesine rağmen analiz kalitesi düşük olduğu için netlerinin aylarca sabit kalmasından şikâyet eder."
          ],
          "bullets": [
            "Analizi Ertesi Haftaya Bırakmak: Denemeyi bitirdikten 30–60 dakika sonra (henüz çözerken ne düşündüğünüz tazeyken) analiz yapılmazsa hangi çeldiricide neden takıldığınızı hatırlamazsınız.",
            "Sadece Toplam Nete Takılıp Dalgalanmada Moral Bozmak: Farklı yayınların zorluk seviyesi değişkendir; tek bir denemedeki 5 netlik düşüşe değil, 4 haftalık hareketli ortalamanıza ve aynı konudaki hata sayınızın azalıp azalmadığına odaklanın.",
            "Boş Soruları Tekrar Uğraşmadan Çözüme Bakmak: Analize başlarken cevap anahtarını açmadan önce boş bıraktığınız sorulara süresiz olarak 10–15 dakika yeniden uğraşın; böylece bilmediğiniz sorularla sadece süre yetmediği için kaçırdıklarınızı net biçimde ayırabilirsiniz."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Deneme sınavı analizi sınavdan ne kadar sonra yapılmalıdır?",
        "answer": "En verimli zaman, sınav bittikten 20–45 dakikalık kısa bir dinlenmenin hemen sonrasıdır. Aynı gün içinde yapıldığında soruyu çözerken kurduğunuz yanlış mantığı hatırlayıp doğrudan düzeltebilirsiniz."
      },
      {
        "question": "Yanlış defteri kağıt defter mi yoksa tablet/telefon fotoğraf klasörü mü olmalı?",
        "answer": "Hangisini düzenli açıp tekrar ediyorsanız o daha iyidir. Fiziksel defterde kes-yapıştır vakit alıyorsa, telefonunuzda “Matematik Yanlışlar”, “Fen Yanlışlar” gibi albümler açıp her Pazar tabletten veya bilgisayardan çözmek çok daha hızlı ve sürdürülebilirdir."
      },
      {
        "question": "Deneme sıklığı ne kadar olmalı; her gün deneme çözmek net artırır mı?",
        "answer": "Konu eksikleri varken her gün analizsiz deneme çözmek net artırmaz, yalnızca eksikleri tekrarlatır. Konuların büyük bölümü bitene kadar haftada 1 genel deneme + 2–3 branş denemesi; son 2 ayda ise her denemeye tam analiz süresi bırakarak haftada 3–4 genel deneme idealdir."
      },
      {
        "question": "Dikkat hatalarını (D kodu) azaltmak için ne yapılabilir?",
        "answer": "Denemeyi gerçek sınav saati olan 10:15’te, tam uyku düzeniyle ve masada telefon olmadan çözün. Soru kökündeki olumsuz eklerin altını çizin, optik kodlamayı sayfa sayfa yapın ve matematikte ara işlemleri kafadan değil kalemle yazın."
      },
      {
        "question": "Doğru yaptığım sorulara analizde bakmam gerekir mi?",
        "answer": "Emin olarak çözdüğünüz sorulara bakmanıza gerek yoktur; yalnızca sınav sırasında tereddüt edip yanına yıldız (*) koyduğunuz doğruların çözümünü kontrol etmeniz yeterlidir."
      }
    ]
  },
  {
    "id": "bilgirotasi-pratik-camasir-makinesi",
    "slug": "camasir-makinesinde-kirec-ve-koku-onleme-bakim-rehberi",
    "title": "Çamaşır Makinesinde Kireç ve Kötü Koku Nasıl Önlenir? Bakım Periyodu ve Kazan Temizliği",
    "description": "Çamaşır makinesinde rutubet kokusu, körük lastiği küflenmesi ve rezistans kireçlenmesini önlemek için periyodik bakım tablosu, 90°C kazan temizliği ve doğru deterjan kullanımı.",
    "categorySlug": "pratik-bilgiler",
    "authorId": "author-3",
    "publishedAt": "2026-09-29",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1544717305-2782549b5136?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Çamaşır Makinesi Bakımı",
      "Kazan Temizliği",
      "Kireç Önleme",
      "Kötü Koku",
      "Ev Temizliği",
      "Pratik Bilgiler"
    ],
    "sources": [
      {
        "title": "T.C. Enerji ve Tabii Kaynaklar Bakanlığı – Ev Aletlerinde Enerji Verimliliği Rehberi",
        "url": "https://enerji.gov.tr/"
      },
      {
        "title": "Türk Standardları Enstitüsü (TSE) – Beyaz Eşya Kullanım ve Bakım Bilgilendirmesi",
        "url": "https://www.tse.org.tr/"
      }
    ],
    "content": {
      "lead": "Yeni yıkanmış çamaşırların ferah kokmak yerine ağır rutubet veya lağım benzeri bir koku taşımasının temel sebebi makinenin bozulması değil; sürekli 30–40°C düşük sıcaklıkta yıkama, aşırı deterjan/yumuşatıcı birikimi ve yıkama sonrası kapağın hemen kapatılmasıdır. Düzenli periyodik bakım ile hem kötü kokuyu ve siyah küf lekelerini yok edebilir hem de rezistansı kireçten koruyarak elektrik tüketimini düşürebilirsiniz.",
      "sections": [
        {
          "id": "camasir-makinesi-bakim-periyodu-tablosu",
          "heading": "1. Çamaşır Makinesi Periyodik Bakım ve Temizlik Tablosu",
          "paragraphs": [
            "Makinedeki koku ve kireç problemi tek bir parçadan değil, nemin ve deterjan kalıntısının biriktiği dört kritik noktadan beslenir. Aşağıdaki bakım takvimini uygulamak cihazın ömrünü yıllarca uzatır ve servis ihtiyacını en aza indirir."
          ],
          "table": {
            "caption": "Çamaşır Makinesi Parçalarına Göre İdeal Bakım Periyodu ve Temizlik Yöntemi",
            "headers": [
              "Makine Bölümü",
              "Bakım Periyodu",
              "Temizlik Yöntemi & Malzeme",
              "İhmal Edilirse Ne Olur?"
            ],
            "rows": [
              [
                "Kapak Körük Lastiği (Conta)",
                "Her yıkama sonrası kurulama + Ayda 1 derin silme",
                "Kıvrım içlerini kuru bezle silin; ayda bir karbonatlı ılık suyla (keskin çamaşır suyu olmadan) temizleyin",
                "Siyah küf/mantar tabakası oluşur, lastik sertleşir ve çamaşırlara ağır rutubet kokusu siner"
              ],
              [
                "Deterjan Çekmecesi & Yuvası",
                "2–4 haftada bir",
                "Mandalına basıp çıkarın; yumuşatıcı sifonunu ve makine içindeki üst su püskürtme deliklerini fırçalayın",
                "Yumuşatıcı çamurlaşır, su kanalı tıkanır ve deterjan yıkama suyuna tam karışmaz"
              ],
              [
                "Kazan & Rezistans (90°C Temizlik)",
                "Ayda 1 kez (boş makine)",
                "“Kazan Temizleme” veya 90°C Pamuklu programda makine temizleyici / kontrollü karbonat-sitrik asit kürü",
                "30°C yıkamalarda biriken deterjan biyofilmi bakteri üretir; rezistans kireçlenip fazla elektrik yakar"
              ],
              [
                "Sağ Alt Pompa Filtresi",
                "2–3 ayda bir",
                "Önce ince tahliye hortumundan suyu kaba boşaltın, sonra filtre kapağını çevirip tüy/bozuk paraları temizleyin",
                "Su tahliyesi yavaşlar, sıkma iptal olur, pis su kazanda bekleyerek ağır koku ve pompa arızası yapar"
              ],
              [
                "Su Giriş Hortumu Süzgeci",
                "6 ayda bir",
                "Musluğu kapatıp arka su giriş hortumunu sökün; ince metal/plastik filtreyi su altında durulayın",
                "Tortu ve pas birikerek su alım süresini uzatır ve makinenin hata kodu vermesine yol açar"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "Sirke ve Limon Tuzunu Aşırı Dozda veya Her Yıkamada Kullanmayın",
            "message": "Yüksek konsantrasyonda beyaz sirke veya limon tuzu her yıkamada kullanıldığında zamanla makinenin kauçuk contalarını, hortumlarını ve metal kazan millerini aşındırabilir. Asidik çözümleri yalnızca ayda bir boş bakım yıkamasında ölçülü kullanın ya da üreticinin önerdiği çamaşır makinesi temizleyicilerini tercih edin."
          }
        },
        {
          "id": "4-adimli-aylik-kazan-ve-filtre-bakimi",
          "heading": "2. Koku ve Kireci Söken 4 Adımlı Aylık Derin Temizlik",
          "paragraphs": [
            "Makinenizde şimdiden ağır koku veya körük lastiğinde gri-siyah birikinti başladıysa aşağıdaki 4 adımı aynı gün sırayla uygulayarak sistemi sıfırlayabilirsiniz."
          ],
          "steps": [
            {
              "title": "Deterjan Gözünü Söküp İç Yuvasını Fırçalayın",
              "description": "Çekmecenin ortasındaki mavi/gri kilit mandalına bastırarak çekmeceyi tamamen çıkarın. Sıcak suda bekletip yumuşatıcı gözündeki jöleleşmiş kalıntıları ve çekmecenin girdiği tavan kısmındaki siyah lekeleri eski bir diş fırçasıyla temizleyin."
            },
            {
              "title": "Körük Lastiğinin Alt Kıvrımını Temizleyin ve Kurulayın",
              "description": "Gri kauçuk contayı parmağınızla nazikçe geriye doğru esnetin; alt olukta biriken su, saç, hav ve çamurlaşmış deterjanı karbonatlı ılık nemli bezle silin, ardından kuru bir havluyla sıfır nem kalacak şekilde kurulayın."
            },
            {
              "title": "Sağ Alttaki Pompa Filtresini Güvenle Boşaltın",
              "description": "Alt kapağın önüne sığ bir tepsi ve bez koyun. Önce küçük tahliye hortumunun tıpasını açıp biriken kirli suyu boşaltın, ardından filtre kapağını saat yönünün tersine çevirip çıkararak içindeki tüy yumaklarını, toka ve madeni paraları alın."
            },
            {
              "title": "90°C’de Boş Kazan Temizliği Çalıştırın",
              "description": "Makine tamamen boşken doğrudan kazan içine 2 yemek kaşığı karbonat veya üretici onaylı kazan temizleme tableti (kireç yoğun illerde ayda 1 kez 1 yemek kaşığı limon tuzu ya da 1 çay bardağı beyaz sirke) ekleyip “Kazan Temizleme” ya da 90°C uzun Pamuklu programını çalıştırın."
            }
          ]
        },
        {
          "id": "koku-ve-kireci-engelleyen-gunluk-aliskanliklar",
          "heading": "3. Koku ve Kireç Oluşumunu Baştan Önleyen 4 Günlük Alışkanlık",
          "paragraphs": [
            "Aylık temizlik ne kadar iyi olursa olsun günlük yıkama hataları devam ederse koku 2 hafta içinde geri döner. Şu dört basit alışkanlık makinenizi yıl boyu kokusuz tutar:"
          ],
          "bullets": [
            "Kapağı ve Deterjan Gözünü Aralık Bırakın: Yıkama bitip çamaşırları aldıktan sonra makine kapağını ve deterjan çekmecesini en az 2–3 saat aralık bırakın; nem içeride hapsolmadığı sürece küf ve bakteri üreyemez.",
            "Ölçekten Fazla Deterjan ve Yumuşatıcı Koymayın: “Daha çok deterjan = daha temiz çamaşır” yaygın bir yanılgıdır. Fazla deterjan durulanamaz, tamburun dış duvarında ve hortumlarda yağlı bir çamur tabakası (biyofilm) oluşturarak kokunun baş kaynağı hâline gelir.",
            "Haftada Bir 60°C Yıkama Yapın: Havlu, nevresim ve beyaz pamukluları haftada en az bir kez 60°C’de yıkamak, sadece 30°C yıkamalarda biriken bakteri ve yağ kalıntılarını doğal olarak çözer.",
            "Yıkama Bitince Çamaşırları İçeride Bekletmeyin: Islak çamaşırların kapalı kazanda 2–3 saatten uzun beklemesi hem kumaşta çıkmayan küf kokusu bırakır hem de kazan içindeki bakteri yükünü hızla artırır."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Fazla deterjan veya yumuşatıcı kullanmak çamaşırların daha güzel kokmasını sağlar mı?",
        "answer": "Hayır, tam tersi etki yapar. Fazla deterjan ve yumuşatıcı suyla tamamen atılamadığı için hem kumaş liflerinde yapışkan tabaka bırakır hem de makine hortumlarında çamurlaşarak birkaç hafta içinde ağır rutubet kokusu üretir."
      },
      {
        "question": "Çamaşır makinesinde kireç çözücü olarak karbonat mı sirke mi daha güvenlidir?",
        "answer": "Karbonat koku ve yağ tabakasını çözmede yumuşak ve güvenlidir; ancak kireç (kalsiyum karbonat) yalnızca asidik ortamda çözünür. Ayda bir yapılan boş 90°C temizlikte kontrollü miktarda limon tuzu (sitrik asit) veya beyaz eşya üreticilerinin onayladığı makine temizleyiciler contalara zarar vermeden kireci çözer."
      },
      {
        "question": "Körük lastiğindeki siyah küf lekeleri nasıl çıkar?",
        "answer": "Hafif küf lekeleri oksijenli su (hidrojen peroksit) veya karbonat-su macunuyla fırçalanarak temizlenebilir. Ancak küf kauçuğun içine tamamen işlemişse kimyasal zorlamak yerine servis aracılığıyla körük lastiğini yenilemek en hijyenik çözümdür."
      },
      {
        "question": "Kireç önleyici tablet/tozları her yıkamada kullanmak şart mı?",
        "answer": "Kullandığınız kaliteli otomatik makine deterjanlarının büyük çoğunluğu zaten su yumuşatıcı bileşenler içerir. Şebeke suyunuz aşırı sert değilse her yıkamada ekstra kireç önleyici eklemek yerine, doğru dozda deterjan kullanıp ayda bir 90°C bakım yıkaması yapmak genellikle yeterlidir."
      },
      {
        "question": "Çamaşır makinesinden lağım kokusu geliyorsa sorun nerededir?",
        "answer": "Koku makinenin kendisinden değil gider bağlantısından geliyor olabilir. Tahliye hortumunun duvar giderine doğrudan düz bağlanması yerine S-kıvrımı (sifon/koku tutucu conta) ile ve yerden 60–90 cm yükseklikten bağlanmış olması gerekir."
      }
    ]
  },
  {
    "id": "bilgirotasi-egitim-msu",
    "slug": "msu-milli-savunma-universitesi-sinavi-basvuru-ve-mulakat-asamalari",
    "title": "MSÜ Sınavı Nedir? Harp Okulları / MYO Puan Türleri, YKS Zorunluluğu ve FYT Mülakat Aşamaları",
    "description": "Milli Savunma Üniversitesi (MSÜ) sınavı başvuru şartları, HHO/KHO/DHO/MYO puan türleri ve YKS zorunluluğu tablosu, FYT spor testi (mekik-şınav-400m) ve mülakat süreci.",
    "categorySlug": "egitim-sinavlar",
    "authorId": "author-2",
    "publishedAt": "2026-09-28",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "MSÜ",
      "Milli Savunma Üniversitesi",
      "Harp Okulu",
      "FYT",
      "ÖSYM",
      "YKS Zorunluluğu"
    ],
    "sources": [
      {
        "title": "Milli Savunma Üniversitesi (MSÜ) Resmi Web Sitesi",
        "url": "https://www.msu.edu.tr/"
      },
      {
        "title": "MSB Personel Temin Sistemi (PERTEM)",
        "url": "https://personeltemin.msb.gov.tr/"
      },
      {
        "title": "ÖSYM MSÜ Sınav Kılavuzu ve Takvimi",
        "url": "https://www.osym.gov.tr/"
      }
    ],
    "content": {
      "lead": "Milli Savunma Üniversitesi Askeri Öğrenci Aday Belirleme Sınavı (MSÜ), Kara, Deniz ve Hava Harp Okulları ile Astsubay Meslek Yüksekokullarında subay veya astsubay adayı olarak eğitim görmek isteyen adaylar için ÖSYM tarafından her yıl bahar başında düzenlenen merkezi sınavdır. 120 soru ve 165 dakika formatıyla TYT’nin birebir provası niteliğinde olsa da askeri okullara yerleşebilmek için tek başına MSÜ’ye girmek yeterli değildir; YKS oturumlarına katılım yasal zorunluluktur.",
      "sections": [
        {
          "id": "msu-okullari-puan-turleri-ve-yks-zorunlulugu-tablosu",
          "heading": "1. HHO, KHO, DHO ve MYO Puan Türleri ile YKS Zorunluluğu Tablosu",
          "paragraphs": [
            "MSÜ yazılı sınavı, adayların yalnızca 2. Seçim Aşamalarına (FYT, mülakat, sağlık) çağrılmasını sağlayan bir ön eleme sınavıdır. Asıl yerleştirme sıralaması olan Aday Değerlendirme Puanı (ADP) hesaplanırken aynı yıl Haziran ayında girilen YKS puanları, FYT puanı ve sözlü mülakat puanı birleştirilir.",
            "Bu nedenle MSÜ’de Türkiye derecesi yapsanız bile hedeflediğiniz askeri okulun şart koştuğu YKS oturumlarına (TYT ve/veya AYT) başvurup girmezseniz askeri yerleştirme hakkınız tamamen yanar."
          ],
          "table": {
            "caption": "MSÜ Harp Okulları ve Astsubay MYO Puan Türleri, YKS Zorunluluğu ve Özel Şartlar",
            "headers": [
              "Askeri Okul / Program",
              "MSÜ Çağrı Puan Türü",
              "Zorunlu YKS Oturumu",
              "Özel Başvuru & Tercih Şartları"
            ],
            "rows": [
              [
                "Hava Harp Okulu (HHO)",
                "MSÜ Sayısal (SAY)",
                "YKS TYT + AYT (SAY)",
                "PERTEM tercihlerinde 1. sırada seçilmeli; ek psikomotor ve öğrenci seçme uçuşu (ÖSU) aşaması var"
              ],
              [
                "Deniz Harp Okulu (DHO)",
                "MSÜ Sayısal (SAY)",
                "YKS TYT + AYT (SAY)",
                "Kadın ve erkek adaylar başvurabilir; TSK Sağlık Yeteneği Yönetmeliği deniz/askeri öğrenci raporu"
              ],
              [
                "Kara Harp Okulu (KHO)",
                "MSÜ SAY, EA ve SÖZ",
                "YKS TYT + AYT (İlgili Puan)",
                "SAY ve EA’ya kadın-erkek; SÖZ puan türüne güncel kılavuzlarda yalnızca erkek aday temini"
              ],
              [
                "Astsubay MYO (Kara / Deniz / Hava / Sahil Güvenlik)",
                "MSÜ Genel (GEN)",
                "YKS TYT (Tek Oturum)",
                "Yalnızca erkek adaylar (kılavuz şartlarına göre); 2 yıllık ön lisans + astsubay yetiştirme"
              ],
              [
                "Bando Astsubay MYO",
                "MSÜ Genel (GEN)",
                "YKS TYT (Tek Oturum)",
                "2. seçim aşamalarında ek Müzik Yeteneği ve Müzik Bilgisi Seviye Tespit Sınavı uygulanır"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "Hava Harp Okulu İçin 1. Tercih Zorunluluğu",
            "message": "MSÜ sınav sonuçları açıklandıktan sonra MSB Personel Temin (personeltemin.msb.gov.tr) ekranında okul tercihleri yapılırken Hava Harp Okulu’nu (HHO) isteyen adayların HHO’yu mutlaka 1. sıraya yazmaları gerekir; alt sıralara yazılan HHO tercihleri değerlendirmeye alınmaz."
          }
        },
        {
          "id": "msu-asamalari-fyt-mulakat-ve-saglik",
          "heading": "2. Başvurudan Kesin Kayda 4 Aşamalı MSÜ Seçim Süreci",
          "paragraphs": [
            "MSÜ yazılı sınavında Türkçe (40), Sosyal Bilimler (20), Temel Matematik (40) ve Fen Bilimleri (20) olmak üzere 120 soru sorulur, 165 dakika verilir ve 4 yanlış 1 doğruyu götürür. Yazılı sınavı başarıyla geçip tercih yapan adaylar yaz aylarında Ankara’daki (HHO özel aşamaları Yalova/İzmir) 2. Seçim Aşamalarına davet edilir."
          ],
          "steps": [
            {
              "title": "1. Aşama: ÖSYM MSÜ Başvurusu, Yaş Şartı ve Yazılı Sınav",
              "description": "ÖSYM AİS üzerinden başvuru yapılır. Başvuru yılında yayımlanan kılavuzdaki doğum yılı sınırını (genellikle Harp Okulları için en fazla 20, MYO için en fazla 21 yaş bandı — gün ve aya bakılmaksızın doğum yılı esas alınır) ve lise mezuniyet/son sınıf şartını sağlamak gerekir."
            },
            {
              "title": "2. Aşama: PERTEM Okul Tercihleri ve Haziran YKS Oturumları",
              "description": "MSÜ sonuçları açıklandıktan sonra personeltemin.msb.gov.tr üzerinden okul öncelik sırası belirlenir. Haziran ayında Harp Okulları için TYT+AYT, Astsubay MYO için TYT oturumlarına eksiksiz girilir."
            },
            {
              "title": "3. Aşama: Evrak Kontrolü, Boy-Kilo ve Fiziki Yeterlilik Testi (FYT)",
              "description": "Çağrılan adaylar evrak ve boy-kilo ölçümünden geçtikten sonra 100 puanlık FYT’ye alınır. FYT’de engelli parkur yoktur; 3 branş uygulanır: 1 dakika mekik (maks. 25 puan), 1 dakika şınav (maks. 25 puan — kadınlarda dizler yerde) ve 400 metre koşu (maks. 50 puan). Üç branşın en az ikisinden geçerli puan alamayan aday elenir."
            },
            {
              "title": "4. Aşama: Sözlü Mülakat, Sağlık Kurulu Raporu ve ADP Yerleştirmesi",
              "description": "FYT’yi geçen adaylar komisyon önünde sözlü mülakata girer; ardından TSK Sağlık Yeteneği Yönetmeliği kapsamında yetkilendirilmiş tam teşekküllü hastaneden “Askeri Öğrenci Olur” sağlık kurulu raporu alınır. Güvenlik soruşturması ve YKS + FYT + Mülakat birleşiminden oluşan ADP sıralamasına göre kesin çağrı yapılır."
            }
          ]
        },
        {
          "id": "sivil-adaylar-icin-msu-ve-saglik-hazirligi",
          "heading": "3. Hem Askeri Adaylar Hem Sivil YKS Öğrencileri İçin Kritik Notlar",
          "paragraphs": [
            "MSÜ sınavı her yıl yüz binlerce sivil YKS öğrencisi tarafından da “gerçek ÖSYM atmosferinde ilk büyük TYT provası” olarak kullanılır."
          ],
          "bullets": [
            "Sivil Adaylar İçin Hiçbir Yükümlülük Yoktur: MSÜ sınavına girip ardından PERTEM’den askeri okul tercihi yapmadığınız sürece herhangi bir askeri süreç başlamaz; YKS puanınız, OBP’niz veya sivil üniversite tercih hakkınız hiçbir şekilde etkilenmez.",
            "Sağlık Elemesine Dikkat (Göz, Skolyoz, Düz Taban): Askeri hedefi olan adayların yazılı sınavdan önce TSK Sağlık Yeteneği Yönetmeliği’ndeki göz derecesi (HHO ve diğer sınıflarda farklı sınırlar), renk körlüğü, skolyoz açısı, dövme/jilet izi ve boy-kilo endeksi şartlarını bir hekimle önceden kontrol etmesi büyük hayal kırıklıklarını önler.",
            "FYT Hazırlığına Son Hafta Başlamayın: Özellikle 400 metre koşu (toplam FYT puanının %50’si) anaerobik dayanıklılık gerektirir; MSÜ sonuçları açıklanır açıklanmaz haftada 3–4 gün nizami şınav, mekik ve 400 m interval koşu antrenmanına başlamak ciddi sıralama avantajı sağlar."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "MSÜ sınavına girip askeri tercih yapmazsam YKS puanım veya OBP’m etkilenir mi?",
        "answer": "Hayır, kesinlikle etkilenmez. MSÜ sınavına yalnızca gerçek ÖSYM sınav atmosferini deneyimlemek ve TYT seviyenizi ölçmek için girebilirsiniz; PERTEM üzerinden tercih yapmadığınızda süreç kendiliğinden kapanır."
      },
      {
        "question": "MSÜ puanı sivil devlet veya vakıf üniversitesi tercihlerinde kullanılabilir mi?",
        "answer": "Hayır. Sivil yükseköğretim programlarına yerleştirmede yalnızca Haziran ayında yapılan YKS (TYT, AYT, YDT) puanları geçerlidir; MSÜ puanı sadece askeri okulların 2. seçim aşamasına çağrıda kullanılır."
      },
      {
        "question": "Harp Okulları ve Astsubay MYO için YKS’ye girmek gerçekten zorunlu mu?",
        "answer": "Evet, mutlak zorunluluktur. MSÜ puanınız ne kadar yüksek olursa olsun Harp Okulları için o yılın YKS TYT ve AYT oturumlarına, Astsubay MYO için ise YKS TYT oturumuna girmediğiniz takdirde yerleştirme dışı kalırsınız."
      },
      {
        "question": "MSÜ FYT (Fiziki Yeterlilik Testi) branşları nelerdir ve kaç branştan geçmek gerekir?",
        "answer": "MSÜ FYT üç branştan oluşur: 1 dakika mekik (25 puan), 1 dakika şınav (25 puan) ve 400 metre koşu (50 puan). Adayın elenmemesi için bu üç branşın en az ikisinden asgari barajı aşarak puan alması şarttır."
      },
      {
        "question": "Gözlük kullanan veya göz çizdirme (lazer) ameliyatı olan adaylar MSÜ’ye girebilir mi?",
        "answer": "Hava Harp Okulu için göz şartları son derece katıdır; Kara ve Deniz Harp Okulları ile MYO’da ise TSK Sağlık Yeteneği Yönetmeliği’nin izin verdiği sınırlı diyoptri (miyop/hipermetrop/astigmat toplamı) aralıkları geçerlidir. Lazer/PRK/LASIK ameliyatlarının kabul durumu okul ve güncel yönetmelik maddesine göre değiştiği için başvuru öncesi resmi yönetmelik mutlaka incelenmelidir."
      }
    ]
  }
];
