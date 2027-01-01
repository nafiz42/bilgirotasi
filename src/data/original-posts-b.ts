import { Post } from "@/types";

export const originalPostsB: Post[] = [
  {
    "id": "post-10",
    "slug": "yks-calisma-programi-hazirlama-ve-net-artirma-taktikleri",
    "title": "YKS Çalışma Programı Hazırlama ve Net Artırma Taktikleri (TYT-AYT)",
    "description": "Haftalık ders dağılımı, konu tekrarları, deneme analizi ve çalışma süresini gerçekçi biçimde planlama önerileri.",
    "categorySlug": "egitim-sinavlar",
    "authorId": "author-2",
    "publishedAt": "2026-10-05",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "featured": true,
    "trending": true,
    "coverImage": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "YKS",
      "TYT",
      "AYT",
      "ÖSYM",
      "Ders Çalışma",
      "Deneme",
      "Branş Denemesi"
    ],
    "sources": [
      {
        "title": "ÖSYM: Sınav duyuruları ve kılavuzlar",
        "url": "https://www.osym.gov.tr/"
      }
    ],
    "content": {
      "lead": "Yükseköğretim Kurumları Sınavı’na (YKS) hazırlanırken yalnızca masa başında geçirilen saat sayısını artırmak tek başına net artışı getirmez. Gerçekçi bir haftalık blok planı, TYT ile AYT arasındaki ağırlık dengesini doğru kurmak, branş denemelerini zamanında devreye almak ve her yanlış soruyu sistemli biçimde analiz etmek, uzun soluklu hazırlık sürecinde puanı belirleyen temel etkenlerdir.",
      "sections": [
        {
          "id": "haftalik-blok-plan",
          "heading": "1. Alanlara Göre Haftalık Blok Çalışma Programı (Sayısal, EA, Sözel)",
          "paragraphs": [
            "Bir gün içinde beş ayrı derse yüzeysel bakmak yerine zihnin derinleşmesine izin veren 2 veya 3 derslik blok çalışma düzeni çok daha yüksek verim sağlar. Her blok 50 dakika kesintisiz çalışma ve 10 dakika ekransız mola (veya 45/10 düzeni) şeklinde kurgulanmalı; konu çalışmasının hemen ardından en az iki orta düzey soru bankasından pekiştirme testi çözülmelidir.",
            "Haftalık programda sabit günlük alışkanlıklar (20–30 paragraf, 15–20 problem ve 10 geometri sorusu gibi) ana ders bloklarından ayrı bir sabah rutini olarak konumlandırıldığında hem okuma hızı korunur hem de uzun metinli TYT sorularında süre baskısı azalır. Aşağıdaki örnek blok dağılımını okul veya dershane saatlerinize göre esnetebilirsiniz."
          ],
          "table": {
            "caption": "Sayısal, Eşit Ağırlık (EA) ve Sözel Adayları İçin Örnek Haftalık Blok Dağılımı",
            "headers": [
              "Gün",
              "Sayısal (SAY)",
              "Eşit Ağırlık (EA)",
              "Sözel (SÖZ)"
            ],
            "rows": [
              [
                "Pazartesi",
                "TYT Rutini + AYT Matematik + AYT Fizik",
                "TYT Rutini + AYT Matematik + AYT Edebiyat",
                "TYT Rutini + AYT Edebiyat + Tarih-1"
              ],
              [
                "Salı",
                "TYT Rutini + AYT Kimya + TYT Geometri",
                "TYT Rutini + AYT Tarih-1 + TYT Geometri",
                "TYT Rutini + AYT Coğrafya-1/2 + Dil Bilgisi"
              ],
              [
                "Çarşamba",
                "TYT Rutini + AYT Matematik + AYT Biyoloji",
                "TYT Rutini + AYT Matematik + AYT Coğrafya-1",
                "TYT Rutini + AYT Tarih-2 + Felsefe Grubu"
              ],
              [
                "Perşembe",
                "TYT Rutini + AYT Fizik + AYT Kimya (Tekrar)",
                "TYT Rutini + AYT Edebiyat + TYT Fen Temel",
                "TYT Rutini + AYT Edebiyat + Din Kültürü"
              ],
              [
                "Cuma",
                "TYT Rutini + AYT Biyoloji + Haftalık Yanlış Tekrarı",
                "TYT Rutini + AYT Matematik + Haftalık Yanlış Tekrarı",
                "TYT Rutini + Branş Denemeleri + Yanlış Tekrarı"
              ],
              [
                "Cumartesi",
                "Süre Tutarak Genel TYT Denemesi + Detaylı Analiz",
                "Süre Tutarak Genel TYT Denemesi + Detaylı Analiz",
                "Süre Tutarak Genel TYT Denemesi + Detaylı Analiz"
              ],
              [
                "Pazar",
                "AYT Denemesi (veya Branş) + Eksik Konu Telafisi + Dinlenme",
                "AYT Denemesi (veya Branş) + Eksik Konu Telafisi + Dinlenme",
                "AYT Denemesi (veya Branş) + Eksik Konu Telafisi + Dinlenme"
              ]
            ]
          },
          "callout": {
            "type": "tip",
            "title": "Haftada Bir Yarım Gün Tampon Bırakın",
            "message": "Programın yüzde 100 dolu olması küçük bir aksaklıkta tüm haftayı çökertebilir. Pazar öğleden sonrayı telafi ve zihinsel dinlenme bloğu olarak ayırmak, çalışma sürekliliğini korumanın en pratik yoludur."
          }
        },
        {
          "id": "tyt-ayt-agirlik-dengesi",
          "heading": "2. TYT ve AYT Ağırlık Dengesi Döneme Göre Nasıl Kurulmalı?",
          "paragraphs": [
            "Yerleştirme puanında TYT’nin etkisi yüzde 40, AYT’nin etkisi ise yüzde 60’tır. Buna rağmen pek çok aday yılın büyük bölümünü yalnızca TYT netlerini birkaç puan daha yükseltmek için harcar ve asıl sıralamayı belirleyen AYT konularını bahar aylarına sıkıştırır. TYT hız ve yorum sınavıdır; temel konular bittikten sonra saatlerce konu anlatımı izlemek yerine düzenli deneme ve analizle gelişir. AYT ise doğrudan derin bilgi ve işlem hakimiyeti ister.",
            "Bu nedenle hazırlık sürecini dönemlere ayırmak daha sağlıklıdır. İlk aylarda (Eylül–Kasım) TYT temel matematik, paragraf ve dil bilgisi oturtulurken çalışma süresinin yaklaşık yüzde 65’i TYT’ye, yüzde 35’i temel AYT başlıklarına ayrılabilir. Aralık–Mart döneminde denge yüzde 35 TYT ve yüzde 65 AYT yönüne kaydırılmalıdır. Nisan–Haziran aralığında ise TYT yalnızca genel ve branş denemeleriyle sıcak tutulmalı, konu çalışma süresinin yüzde 75’ten fazlası AYT eksiklerini kapatmaya ve çıkmış soru analizine ayrılmalıdır."
          ],
          "bullets": [
            "TYT’yi bitirmeden AYT’ye başlamama hatasına düşmeyin: Temel kavramlar, fonksiyonlar ve çarpanlara ayırma bittiği anda AYT Matematik paralel yürütülebilir.",
            "Aralıklı tekrar döngüsü (1–7–21 gün kuralı) uygulayın: Yeni öğrenilen bir AYT konusunu aynı akşam özetleyin, 7 gün sonra karma testle sınayın, 21 gün sonra branş denemesinde kontrol edin.",
            "Soru çözerken kronometre kullanın: Özellikle TYT Türkçe ve Matematik’te süresiz çözülen testler gerçek sınav temposunu yansıtmaz."
          ]
        },
        {
          "id": "brans-denemesi-zamanlamasi",
          "heading": "3. Branş Denemelerine Ne Zaman ve Nasıl Başlanmalı?",
          "paragraphs": [
            "Branş denemeleri, genel deneme öncesinde tek bir dersteki hız ve bilgi boşluklarını en hızlı gösteren ölçüm aracıdır. Bir derste konuların yaklaşık yüzde 70’i tamamlandığında o dersin branş denemelerine başlamak idealdir; örneğin TYT Türkçe ve Sosyal denemelerine sonbaharda, TYT Matematik ve Fen branş denemelerine kış ortasında, AYT alan branş denemelerine ise konuların büyük bölümü bitmeye yaklaştığında geçilebilir.",
            "Branş denemesi çözerken gerçek sınav sürelerinden birkaç dakika daha sıkı bir hedef koymak sınav anında güvenlik payı yaratır. TYT Türkçe için 40–45 dakika, TYT Sosyal için 15–18 dakika, TYT Fen için 18–20 dakika ve TYT Matematik için 60–65 dakika hedefi idealdir. AYT oturumunda ise süre baskısı daha düşük olduğundan her soruda işlem hatasını önleyen kontrollü çözüm alışkanlığı geliştirilmelidir."
          ]
        },
        {
          "id": "deneme-analizi",
          "heading": "4. Netleri Kalıcı Biçimde Artıran Deneme Analizi Defteri",
          "paragraphs": [
            "Sadece doğru ve yanlış sayısına bakıp net hesaplamak denemenin gerçek değerinin neredeyse tamamını boşa harcar. Net sıçraması deneme bittikten sonraki analiz saatinde gerçekleşir; bu yüzden her genel deneme için en az 60–90 dakika analiz süresi programda önceden ayrılmalıdır."
          ],
          "steps": [
            {
              "title": "Yanlış ve Boş Soruları Konularına Göre Etiketleyin",
              "description": "Kaçırdığınız soruları tek bir deftere veya tarihli dijital klasöre toplayın; her sorunun yanına hangi alt başlığa ait olduğunu yazın."
            },
            {
              "title": "Hatanın Kök Nedenini Sınıflandırın",
              "description": "Sorunun bilgi eksikliğinden mi, işlem/okuma dikkatsizliğinden mi yoksa süre yetersizliğinden mi kaçtığını işaretleyin. Üst üste iki denemede aynı alt başlıktan bilgi hatası çıkıyorsa o konuyu yeniden çalışın."
            },
            {
              "title": "Çözümü Öğrenip 7 Gün Sonra Baştan Çözün",
              "description": "Video çözümünü izlediğiniz veya öğretmeninizden dinlediğiniz soruyu o an anladığınızı düşünseniz bile bir hafta sonra çözüme bakmadan yeniden çözmeyi deneyin; takıldığınız soru kalıcı öğrenme için işaretlenmelidir."
            },
            {
              "title": "Süre Dağılımını Kaydedin",
              "description": "Deneme kitapçığının kapağına her testi kaç dakikada bitirdiğinizi not edin; hangi derste gereğinden fazla vakit kaybettiğinizi üç deneme sonunda net biçimde görebilirsiniz."
            }
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "YKS hazırlığında günde kaç soru çözülmeli?",
        "answer": "Soru sayısı öğrencinin konu düzeyine göre değişir; asıl belirleyici olan soru niteliği ve analizidir. Yanlışlarına bakılmadan çözülen 250 kolay soru yerine, her hatası incelenen 80–120 orta ve zor seviye soru çok daha hızlı net artışı sağlar."
      },
      {
        "question": "Paragraf ve problem rutinine ne zaman başlanmalı?",
        "answer": "Hazırlığın ilk haftasından sınava kadar her gün düzenli olarak 20–25 paragraf ve 10–15 problem sorusunu süre tutarak çözmek en etkili yöntemdir. Haftada bir gün topluca 100 paragraf çözmek yerine günlük küçük dozlar okuma dayanıklılığını kalıcı kılar."
      },
      {
        "question": "TYT netleri 60–70 bandında takıldığında ne yapılmalı?",
        "answer": "Netlerin belirli bir aralıkta sabitlenmesi genellikle tüm konulara eşit süre ayrılmasından kaynaklanır. Son beş denemenin yanlış dağılımını çıkarıp en çok hata gelen 3–4 alt konuyu hedefleyen nokta atışı tekrarlar ve haftada 3–4 branş denemesi bu platoyu kırar."
      },
      {
        "question": "AYT çalışmalarına başlamak için TYT’nin tamamen bitmesi şart mı?",
        "answer": "Hayır. TYT konularının tamamının bitmesini beklemek AYT için kritik zaman kaybına yol açar. Temel matematik, fonksiyonlar ve okuduğunu anlama zemini oluştuktan sonra TYT ve AYT paralel götürülmelidir."
      },
      {
        "question": "Genel denemeler haftada kaç kez çözülmeli?",
        "answer": "Konu yoğunluğunun yüksek olduğu sonbahar ve kış aylarında haftada 1 genel TYT denemesi yeterlidir. Bahar aylarında konuların büyük kısmı tamamlandığında haftada 2–3 genel TYT/AYT denemesine, son ayda ise gün aşırı seri deneme düzenine geçilebilir."
      }
    ]
  },
  {
    "id": "post-11",
    "slug": "kpss-puan-turleri-ve-kadro-dagilimi-kapsamli-rehber",
    "title": "KPSS Puan Türleri ve Kadro Dağılımı Kapsamlı Rehber (P1, P2, P3, P93, P94)",
    "description": "Hangi KPSS puanı ile hangi memurluklara başvurulur? Lisans (P3), Ön Lisans (P93), Ortaöğretim (P94) ve A Grubu uzman yardımcılığı kadroları arasındaki farklar.",
    "categorySlug": "egitim-sinavlar",
    "authorId": "author-2",
    "publishedAt": "2026-10-05",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "featured": false,
    "trending": false,
    "coverImage": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "KPSS",
      "Memuriyet",
      "P3 Puanı",
      "P93 Puanı",
      "P94 Puanı",
      "ÖSYM",
      "Atamalar"
    ],
    "sources": [
      {
        "title": "ÖSYM: KPSS duyuruları ve kılavuzlar",
        "url": "https://www.osym.gov.tr/"
      },
      {
        "title": "Kariyer Kapısı Kamu İşe Alım Platformu",
        "url": "https://kariyerkapisi.gov.tr/isealim"
      }
    ],
    "content": {
      "lead": "Kamu Personel Seçme Sınavı’na (KPSS) hazırlanan adayların en sık karıştırdığı konuların başında puan türlerinin test ağırlıkları, çift yıl ile tek yıl sınavlarının kapsamı ve B Grubu ile A Grubu kadrolar arasındaki ayrım gelir. Mezuniyet düzeyinize ve hedeflediğiniz kamu kurumuna göre hangi oturumlara girmeniz gerektiğini ve her puan türünün hangi kapıları açtığını tek rehberde topladık.",
      "sections": [
        {
          "id": "puan-turleri-tablosu",
          "heading": "1. KPSS Puan Türleri Karşılaştırma Tablosu (P1, P2, P3, P93, P94, P10, P121)",
          "paragraphs": [
            "KPSS tek bir puandan oluşmaz; ÖSYM her oturumun standart sapmasına ve belirlenen test yüzdelerine göre farklı puan türleri hesaplar. Sadece Genel Yetenek (60 soru) ve Genel Kültür (60 soru) oturumuna giren adaylar B Grubu temel puanlarına ulaşırken, kariyer meslekleri veya öğretmenlik hedefleyen adayların ek alan oturumlarına katılması gerekir.",
            "Aşağıdaki tabloda en yaygın kullanılan KPSS puan türlerinin test ağırlıklarını, hangi sınav yıllarında geçerli olduklarını ve başlıca kadro alanlarını karşılaştırmalı olarak inceleyebilirsiniz."
          ],
          "table": {
            "caption": "Temel KPSS Puan Türleri, Test Ağırlıkları ve Hedef Kadrolar",
            "headers": [
              "Puan Türü",
              "Eğitim Düzeyi",
              "Test Ağırlıkları",
              "Sınav Yılı",
              "Başlıca Hedef Kadrolar"
            ],
            "rows": [
              [
                "KPSS P1",
                "Lisans",
                "%70 Genel Yetenek + %30 Genel Kültür",
                "Her yıl (A Grubu)",
                "Merkez Bankası, SPK, BDDK, kamu bankaları ve bazı kurum uzman yardımcılığı ön elemeleri"
              ],
              [
                "KPSS P2",
                "Lisans",
                "%60 Genel Yetenek + %40 Genel Kültür",
                "Her yıl (A Grubu)",
                "Bakanlık ve üst kurul uzman yardımcılığı, müfettiş yardımcılığı ve denetmenlik ilanları"
              ],
              [
                "KPSS P3",
                "Lisans (B Grubu)",
                "%50 Genel Yetenek + %50 Genel Kültür",
                "Çift yıllar (2024, 2026...)",
                "Merkezi atama düz memur, mühendis, mimar, hemşire, avukat, büro personeli, 4/B sözleşmeli alımlar"
              ],
              [
                "KPSS P93",
                "Ön Lisans (2 yıllık MYO)",
                "%50 Genel Yetenek + %50 Genel Kültür",
                "Çift yıllar (2024, 2026...)",
                "Tekniker, sağlık teknikeri, paramedik, büro personeli, zabıt katibi ve infaz koruma memuru"
              ],
              [
                "KPSS P94",
                "Ortaöğretim (Lise)",
                "%50 Genel Yetenek + %50 Genel Kültür",
                "Çift yıllar (2024, 2026...)",
                "Teknisyen, destek personeli, şoför, koruma ve güvenlik görevlisi, hizmetli, zabıt katibi"
              ],
              [
                "KPSS P10",
                "Lisans (Öğretmenlik)",
                "%30 GY + %30 GK + %40 Eğitim Bilimleri",
                "İlgili yıl kılavuzuna göre",
                "ÖABT kapsamı dışındaki bazı öğretmenlik branşları (güncel MEB-AGS geçiş takvimi kontrol edilmelidir)"
              ],
              [
                "KPSS P121",
                "Lisans (Öğretmenlik - ÖABT)",
                "%15 GY + %15 GK + %20 Eğitim Bilimleri + %50 ÖABT",
                "İlgili yıl kılavuzuna göre",
                "Sınıf, Türkçe, Matematik, Fen, İngilizce gibi ÖABT kapsamındaki branşlar (güncel MEB-AGS kılavuzu esastır)"
              ]
            ]
          },
          "callout": {
            "type": "info",
            "title": "Öğretmen Adayları İçin Güncel Mevzuat Notu",
            "message": "Milli Eğitim Bakanlığı öğretmen istihdamında Akademi Giriş Sınavı (MEB-AGS) uygulamasına geçiş düzenlemeleri yürürlüğe girdiğinden, öğretmenlik hedefleyen adayların tercih ve sınav oturumlarını mutlaka o yıl yayımlanan resmi ÖSYM ve MEB kılavuzlarından doğrulaması gerekir."
          }
        },
        {
          "id": "cift-yil-tek-yil-kurali",
          "heading": "2. Çift Yıl ve Tek Yıl Kuralı Nasıl İşler?",
          "paragraphs": [
            "KPSS takvimindeki en kritik ayrım çift yıllarda ve tek yıllarda yapılan sınavların hukuki geçerliliğidir. Çift yıllarda (örneğin 2024 ve 2026) yapılan KPSS oturumları hem B Grubu merkezi yerleştirmeler hem de kurumsal sözleşmeli alımlar için temel alınır. Ön Lisans (P93) ve Ortaöğretim (P94) sınavları zaten yalnızca çift yıllarda düzenlenir ve puanları bir sonraki çift yıl sınav sonuçları açıklanana kadar 2 yıl boyunca geçerli kalır.",
            "Tek yıllarda (örneğin 2025 ve 2027) yapılan KPSS oturumlarına yalnızca lisans mezunları veya son sınıf öğrencileri katılabilir ve elde edilen puanlar yalnızca A Grubu kariyer meslek alımlarında (ve ilgili dönem kılavuzunda belirtilmişse öğretmenlik/özel ilanlarda) kullanılır. Tek yılda alınan bir P3 puanı ile ÖSYM’nin B Grubu merkezi yerleştirmelerine (KPSS-2025/1, KPSS-2025/2 gibi) başvuru yapılamaz."
          ]
        },
        {
          "id": "a-grubu-ve-b-grubu-farki",
          "heading": "3. B Grubu Merkezi Atama ile A Grubu Kariyer Meslekler Arasındaki Fark",
          "paragraphs": [
            "B Grubu kadrolar bakanlıkların, üniversitelerin, KİT’lerin ve yerel yönetimlerin genel hizmet kadrolarını kapsar. ÖSYM tarafından yılda iki kez (genellikle Temmuz ve Aralık aylarında) açılan merkezi yerleştirmelerde mülakat yapılmaz; adaylar yalnızca P3, P93 veya P94 puan üstünlüğüne ve bölüm nitelik kodlarına göre doğrudan yerleştirilir. Bunun yanında bakanlıkların 4/B sözleşmeli personel alımları Cumhurbaşkanlığı Kariyer Kapısı üzerinden duyurulur ve bazı kurumlar (Adalet Bakanlığı, Sağlık Bakanlığı, GSB vb.) kendi başvuru şartlarını ilan eder.",
            "A Grubu kadrolar ise müfettiş yardımcılığı, uzman yardımcılığı, denetmen yardımcılığı ve kaymakam adaylığı gibi yarışma sınavıyla girilen kariyer meslekleridir. Bu kadrolarda P1 ve P2’nin yanı sıra Hukuk, İktisat, Maliye, İşletme, Muhasebe, Kamu Yönetimi, Çalışma Ekonomisi, Uluslararası İlişkiler ve İstatistik oturumlarından hesaplanan P4–P48 arası puanlar ön eleme şartı olarak kullanılır; puan barajını aşan adaylar kurumun kendi yazılı ve/veya sözlü sınavına çağrılır."
          ],
          "bullets": [
            "4001, 3001 ve 2001 Genel Kodları: Bölüm şartı aramadan sırasıyla herhangi bir lisans (4001), ön lisans (3001) veya ortaöğretim (2001) mezununun başvurabildiği kadroları gösterir; rekabet en yüksek bu kodlardadır.",
            "Bölüm Özel Nitelik Kodları: Mühendislik, hemşirelik, adalet, tıbbi sekreterlik veya muhasebe gibi alan kodları yalnızca ilgili diploma sahiplerine açıldığı için taban puanlar genel kodlara kıyasla daha erişilebilir düzeyde kalabilir.",
            "Ek Şart Kodları: 6225 (MEB onaylı bilgisayar işletmeni sertifikası veya transkriptte bilgisayar dersi), sürücü belgesi sınıfı veya YDS/YÖKDİL puanı gibi yardımcı nitelik kodları tercih öncesi mutlaka doğrulanmalıdır."
          ]
        },
        {
          "id": "tercih-ve-basvuru-adimlari",
          "heading": "4. Sınav Sonrası Atama ve Tercih Süreci Nasıl Takip Edilir?",
          "paragraphs": [
            "Yüksek puan almak kadar ilan takvimini ve nitelik koşullarını doğru okumak da atama başarısını belirler. Aşağıdaki sırayı izleyerek hem merkezi hem açıktan alımları eksiksiz yönetebilirsiniz:"
          ],
          "steps": [
            {
              "title": "Mezuniyet Düzeyinize Uygun Sınava Girin",
              "description": "Lisans mezunları ön lisans veya lise KPSS’ye başvuramaz; başvuru tarihindeki en yüksek mezuniyet düzeyine uygun oturum seçilmelidir."
            },
            {
              "title": "Nitelik Kodu Kılavuzundan Bölüm Kodunuzu Doğrulayın",
              "description": "ÖSYM’nin yayımladığı nitelik kodları listesinde diplomanızın tam adına karşılık gelen 4 haneli kodu not edin ve sertifika/dil şartlarını karşılayıp karşılamadığınızı kontrol edin."
            },
            {
              "title": "ÖSYM AİS ve Kariyer Kapısı’nı Paralel İzleyin",
              "description": "Mülakatsız merkezi atamaları ais.osym.gov.tr üzerinden, bakanlık ve üniversitelerin 4/B sözleşmeli personel ve A Grubu ilanlarını ise kariyerkapisi.gov.tr üzerinden haftalık olarak takip edin."
            },
            {
              "title": "Geçmiş Atama Taban Puanlarını Kıyaslayın",
              "description": "ÖSYM’nin önceki yerleştirmelere ait en küçük ve en büyük puan istatistiklerini inceleyerek listenizi gerçekçi bir risk dengesiyle (üst, orta ve güvenli tercihler) oluşturun."
            }
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "KPSS B Grubu puanı kaç yıl geçerlidir?",
        "answer": "Çift yıllarda yapılan KPSS Lisans (P3), Ön Lisans (P93) ve Ortaöğretim (P94) puanları, sonuçların açıklandığı tarihten itibaren bir sonraki çift yıl sınav sonuçları açıklanana kadar 2 yıl boyunca geçerlidir."
      },
      {
        "question": "4001, 3001 ve 2001 nitelik kodları ne anlama gelir?",
        "answer": "4001 kodu herhangi bir lisans programından mezun olmayı, 3001 kodu herhangi bir ön lisans (2 yıllık) programından mezun olmayı, 2001 kodu ise herhangi bir ortaöğretim (lise) kurumundan mezun olmayı ifade eder."
      },
      {
        "question": "Lisans mezunları Ön Lisans (P93) veya Ortaöğretim (P94) KPSS’ye girebilir mi?",
        "answer": "Hayır. ÖSYM kurallarına göre sınav başvurusu veya sınav tarihi itibarıyla lisans diplomasına sahip bir aday, daha alt öğrenim düzeyi olan ön lisans veya ortaöğretim KPSS oturumlarına giremez ve bu puanlarla atanamaz."
      },
      {
        "question": "Tek yılda alınan KPSS P3 puanı ile merkezi atamaya başvurulabilir mi?",
        "answer": "Hayır. Tek yıllarda yapılan KPSS Lisans oturumu yalnızca A Grubu kariyer meslek alımları için geçerlidir; ÖSYM’nin B Grubu merkezi yerleştirmelerinde yalnızca çift yıl KPSS puanı kullanılır."
      },
      {
        "question": "4/A merkezi atama ile 4/B sözleşmeli personel alımı arasındaki fark nedir?",
        "answer": "4/A merkezi atamalar ÖSYM tarafından mülakatsız ve doğrudan puan sıralamasıyla kadrolu memurluk için yapılır. 4/B sözleşmeli alımlar ise kurumların kendi ilanlarıyla (genellikle Kariyer Kapısı üzerinden) yürütülür; mevzuata göre belirli bir çalışma süresi sonunda kadroya geçiş hakkı tanınabilir ancak tayin ve fesih şartları 4/A’dan farklılık gösterebilir."
      }
    ]
  },
  {
    "id": "post-12",
    "slug": "universite-kayit-icin-gerekli-belgeler-ve-e-kayit-adimlari",
    "title": "Üniversite Kayıt İçin Gerekli Belgeler ve e-Devlet e-Kayıt Rehberi",
    "description": "YKS ve DGS yerleştirme sonuçları sonrası e-Devlet üzerinden üniversiteye elektronik kayıt (e-Kayıt) nasıl yapılır? Yüz yüze kayıt evrakları ve dikkat edilecekler.",
    "categorySlug": "egitim-sinavlar",
    "authorId": "author-2",
    "publishedAt": "2026-10-05",
    "updatedAt": "2026-12-06",
    "readTime": "6 dk",
    "featured": false,
    "trending": false,
    "coverImage": "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Üniversite Kayıt",
      "e-Kayıt",
      "e-Devlet",
      "YÖK",
      "YKS",
      "DGS"
    ],
    "sources": [
      {
        "title": "e-Devlet Kapısı: Üniversite e-Kayıt Hizmeti",
        "url": "https://www.turkiye.gov.tr/yok-universite-ekayit"
      },
      {
        "title": "YÖK: Yükseköğretim Kurulu",
        "url": "https://www.yok.gov.tr/"
      }
    ],
    "content": {
      "lead": "YKS veya DGS yerleştirme sonuçlarıyla bir yükseköğretim programına yerleşen adayların büyük çoğunluğu, kampüse gitmeden e-Devlet Kapısı üzerinden dakikalar içinde elektronik kayıt (e-Kayıt) yaptırabilir. Ancak sağlık kurulu raporu, güvenlik soruşturması, askerlik engel kontrolü veya mezuniyet belgesi eksikliği gibi özel durumlarda yüz yüze kayıt zorunlu hale gelir. İki kayıt yöntemi arasındaki farkları ve adım adım yapılacakları derledik.",
      "sections": [
        {
          "id": "ekayit-vs-yuzyuze",
          "heading": "1. e-Kayıt ile Yüz Yüze Kayıt Karşılaştırması",
          "paragraphs": [
            "Devlet ve vakıf üniversitelerinin neredeyse tamamı YÖK’ün elektronik kayıt altyapısına entegredir. Yine de yerleştiğiniz programın özel koşulları veya eğitim bilgilerinize ait sistem kayıtları hangi yöntemi kullanacağınızı doğrudan belirler. Kayıt haftası başlamadan önce aşağıdaki tablodan kendi durumunuzu kontrol etmeniz zaman kaybını önler."
          ],
          "table": {
            "caption": "e-Devlet e-Kayıt ve Üniversitede Yüz Yüze Kayıt Farkları",
            "headers": [
              "Kriter",
              "e-Devlet Elektronik Kayıt (e-Kayıt)",
              "Üniversitede Yüz Yüze (Şahsen) Kayıt"
            ],
            "rows": [
              [
                "Kimler Yapabilir?",
                "MEB e-Okul’da mezuniyeti görünen, engel kaydı ve özel belge şartı bulunmayan tüm YKS/DGS yerleşenleri",
                "e-Kayıt kapsamı dışındaki özel koşullu bölümler, e-Okul kaydı görünmeyenler, yurt dışı lise mezunları"
              ],
              [
                "Başvuru Kanalı",
                "turkiye.gov.tr veya e-Devlet Mobil uygulaması (öğrencinin kendi hesabı)",
                "Yerleşilen üniversitenin Öğrenci İşleri Daire Başkanlığı veya fakülte kayıt masası"
              ],
              [
                "Belge Teslimi",
                "Fiziki evrak teslimi gerekmez; mezuniyet ve askerlik durumu sistemden otomatik sorgulanır",
                "Diploma aslı/mezuniyet belgesi, kimlik, fotoğraf ve varsa sağlık/özel koşul evrakları teslim edilir"
              ],
              [
                "Kayıt Süresi",
                "ÖSYM takviminde belirtilen daha dar aralıkta (genellikle ilk 3 gün) açıktır",
                "ÖSYM kayıt haftası boyunca mesai saatlerinde (genellikle 5 iş günü) yapılır"
              ],
              [
                "Kayıt Kanıtı",
                "İşlem sonunda anında indirilen karekodlu ve barkodlu PDF Elektronik Kayıt Belgesi",
                "Öğrenci işlerinden alınan onaylı kayıt formu veya OBS aktif öğrenci kaydı"
              ],
              [
                "Vakıf Üniversitesi / Ücret",
                "Ücretli programlarda mali kayıt/taksit onayı tamamlandıktan sonra aktifleşebilir",
                "Üniversitenin mali işler birimiyle sözleşme ve ödeme adımları eş zamanlı tamamlanır"
              ]
            ]
          }
        },
        {
          "id": "e-kayit-nasil-yapilir",
          "heading": "2. e-Devlet Üzerinden Adım Adım Üniversite e-Kayıt İşlemi",
          "paragraphs": [
            "Elektronik kayıt işlemi yalnızca öğrencinin kendi T.C. kimlik numarası ve e-Devlet şifresiyle yapılabilir; anne veya babanın e-Devlet hesabından kayıt gerçekleştirilemez. Şifreniz yoksa kayıt dönemi başlamadan önce PTT şubesinden veya internet bankacılığı/yeni kimlik doğrulamasıyla şifre edinmeniz gerekir."
          ],
          "steps": [
            {
              "title": "e-Devlet Kapısına Kendi Hesabınızla Giriş Yapın",
              "description": "turkiye.gov.tr adresine veya resmi e-Devlet Mobil uygulamasına girin. Yoğunluk nedeniyle ilk günün sabah saatlerinde kısa gecikmeler yaşanabileceğini göz önünde bulundurun."
            },
            {
              "title": "YÖK Üniversite E-Kayıt Hizmetini Açın",
              "description": "Arama çubuğuna Üniversite E-Kayıt yazarak Yükseköğretim Kurulu Başkanlığı altındaki resmi kayıt ekranına geçin."
            },
            {
              "title": "Yerleştiğiniz Programı ve İletişim Bilgilerini Doğrulayın",
              "description": "Üniversite, fakülte ve bölüm adının yerleştirme belgenizle eşleştiğini kontrol edin; SMS doğrulaması için güncel cep telefonu ve e-posta adresinizi onaylayın."
            },
            {
              "title": "Barkodlu Kayıt Belgesini İndirip Saklayın",
              "description": "Kaydı tamamla adımının ardından oluşturulan barkodlu PDF belgeyi telefonunuza ve bulut hesabınıza kaydedin. Bu belge olası sistem uyuşmazlıklarında kesin kanıttır."
            }
          ],
          "callout": {
            "type": "warning",
            "title": "Ders Kaydı (İnteraktif Kayıt) Unutulmamalı",
            "message": "e-Devlet üzerinden e-Kayıt yapmak yalnızca üniversite öğrencisi statüsü kazandırır. Akademik yıl başlamadan önce üniversitenin Öğrenci Bilgi Sistemi’ne (OBS) giriş yaparak dönem ders kaydını ve varsa yabancı dil muafiyet sınavı başvurusunu ayrıca tamamlamanız gerekir."
          }
        },
        {
          "id": "ozel-kosul-askerlik-saglik",
          "heading": "3. Askerlik Kontrolü ve Sağlık Raporu Gerektiren Bölümler",
          "paragraphs": [
            "Her bölüm elektronik kayıt kapsamına alınmaz. ÖSYM tercih kılavuzunda yer alan özel koşul (Bk.) maddeleri arasında tam teşekküllü hastane raporu, boy-kilo ölçümü, adli sicil kaydı veya belirli fiziki yeterlilik şartı bulunan programlarda üniversiteler evrakları yüz yüze incelemek isteyebilir. Özellikle Sivil Havacılık (Pilotaj, Kabin Hizmetleri), Denizcilik (Deniz Ulaştırma İşletme, Gemi Makineleri), Özel Güvenlik ve Koruma, Sivil Savunma ve İtfaiyecilik ile bazı sağlık/spor bilimleri programlarında heyet raporu şartı sıkça aranır.",
            "Erkek adaylarda e-Kayıt sırasında Milli Savunma Bakanlığı (ASAL) üzerinden otomatik askerlik durum sorgusu yapılır. Askerlik yönünden sakınca (yoklama kaçağı veya bakaya kaydı) çıkarsa sistem e-Kayıt işlemini durdurabilir; bu durumda adayın en yakın askerlik şubesine başvurarak durumunu netleştirmesi ve kayıt süresi bitmeden üniversiteye şahsen kayıt yaptırması gerekir."
          ]
        },
        {
          "id": "yuz-yuze-kayit-belgeleri",
          "heading": "4. Yüz Yüze Kayıt Belgeleri ve Kayıt Sonrası Kontrol Listesi",
          "paragraphs": [
            "Şahsen kayıt yapacak adayların üniversitenin web sitesindeki güncel kayıt duyurusunu kontrol ederek aşağıdaki temel dosyayla kampüse gitmesi yeterlidir:"
          ],
          "bullets": [
            "YKS veya DGS Yerleştirme Sonuç Belgesinin internet çıktısı.",
            "Lise (veya DGS için ön lisans) diplomasının aslı ya da e-Devlet/okul onaylı yeni tarihli mezuniyet belgesi (henüz mezun olamayan ancak bütünleme/tek ders sınavıyla mezun olabilecek adaylar için geçici kayıt kuralı uygulanır).",
            "T.C. Kimlik Kartı aslı ve okunaklı fotokopisi.",
            "Son 6 ay içinde çekilmiş 4 ila 6 adet vesikalık veya biyometrik fotoğraf (üniversite duyurusuna göre).",
            "Bölümün Bk. özel koşulunda belirtilmişse tam teşekküllü devlet veya üniversite hastanesinden alınmış sağlık kurulu (heyet) raporu ve/veya e-Devlet barkodlu adli sicil kaydı.",
            "İkinci öğretim, uzaktan eğitim veya vakıf üniversitesi programları için katkı payı / öğrenim ücreti ödeme dekontu."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "e-Kayıt yaptıktan sonra üniversiteye belge götürmek gerekir mi?",
        "answer": "Standart devlet üniversitesi bölümlerinde e-Kayıt yapan öğrencilerin ayrıca basılı diploma veya evrak götürmesi gerekmez. Ancak yerleştiğiniz üniversitenin duyurusunda özel koşul belgesi (sağlık raporu, adli sicil kaydı veya muafiyet dilekçesi) isteniyorsa belirtilen tarihe kadar teslim edilmelidir."
      },
      {
        "question": "Aynı anda iki üniversitede kayıtlı olunabilir mi?",
        "answer": "YÖK mevzuatına göre bir öğrenci aynı anda iki örgün lisans veya iki örgün ön lisans programına kayıtlı olamaz. Ancak bir örgün lisans programı ile bir ön lisans programı ya da açıköğretim/uzaktan öğretim programı aynı anda okunabilir; yeni kayıt öncesi çakışan eski örgün kaydın sildirilmesi gerekir."
      },
      {
        "question": "Lise mezuniyeti e-Okul’da görünmüyorsa veya bütünleme sınavım varsa ne yapmalıyım?",
        "answer": "Mezuniyet bilginiz e-Okul’a işlenmemişse e-Kayıt ekranı uyarı verir; bu durumda mezuniyet belgenizle üniversiteye şahsen kayıt yaptırabilirsiniz. Liseden henüz mezun olamayıp sorumluluk veya tek ders sınavı bekleyen adaylar ise geçici kayıt hakkından yararlanarak belirlenen son tarihe kadar diplomalarını ibraz edebilir."
      },
      {
        "question": "e-Kayıt işlemini tamamladıktan sonra iptal edebilir miyim?",
        "answer": "e-Kayıt onaylandıktan sonra sistem üzerinden tek tuşla iptal edilemez. Kaydınızı sildirmek isterseniz yerleştiğiniz üniversitenin öğrenci işlerine dilekçe ile (veya üniversitenin sunduğu online kayıt sildirme ekranından) başvurmanız gerekir."
      },
      {
        "question": "e-Kayıt yaptıktan sonra OBS’den ders kaydı yapmazsam kaydım silinir mi?",
        "answer": "Üniversite kaydınız silinmez ancak o dönem için ders seçimi yapılmadığından aktif öğrencilik ve sınavlara giriş hakkınız oluşmaz. Ayrıca bazı üniversitelerde ilk yıl dersleri otomatik atanırken bazılarında öğrencinin onaylaması gerekir; OBS duyurularını mutlaka takip edin."
      }
    ]
  },
  {
    "id": "post-13",
    "slug": "evde-pratik-leke-cikarma-ve-temizlik-tuyolari",
    "title": "Evde Pratik Leke Çıkarma Rehberi: Yağ, Kahve, Çay ve Mürekkep Lekeleri",
    "description": "Kıyafet, gömlek ve halılardaki kurumuş yağ, kahve, çay, çimen ve tükenmez kalem mürekkebi lekelerini kumaşa zarar vermeden çıkarma yöntemleri.",
    "categorySlug": "pratik-bilgiler",
    "authorId": "author-3",
    "publishedAt": "2026-10-05",
    "updatedAt": "2027-01-01",
    "readTime": "6 dk",
    "featured": true,
    "trending": false,
    "coverImage": "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Temizlik",
      "Pratik Bilgiler",
      "Leke Çıkarma",
      "Ev Yaşam",
      "Kumaş Bakımı"
    ],
    "sources": [
      {
        "title": "New Mexico State University: Removing Clothing Stains (İngilizce)",
        "url": "https://pubs.nmsu.edu/_c/C502/"
      },
      {
        "title": "Texas A&M AgriLife Extension: Quick Stain Removal Guide (İngilizce, PDF)",
        "url": "https://agrilifeextension.tamu.edu/wp-content/uploads/2025/04/Quick-Stain-Removal-Guide.pdf"
      },
      {
        "title": "New Jersey Sağlık Bakanlığı: Temizlik ürünlerini karıştırma uyarısı (İngilizce, PDF)",
        "url": "https://www.nj.gov/health/workplacehealthandsafety/occupational-health-surveillance/Hazard_Alert-Mixing-Cleaners.pdf"
      },
      {
        "title": "Alabama Halk Sağlığı Dairesi: Don’t Mix Household Chemicals (İngilizce)",
        "url": "https://www.alabamapublichealth.gov/blog/2025/10/chemicals.html"
      }
    ],
    "content": {
      "lead": "Kıyafetlere, koltuk döşemelerine veya halıya dökülen yağ, kahve, çay, kan ya da tükenmez kalem mürekkebi; yanlış ilk müdahale yapıldığında kumaş liflerine kalıcı olarak sabitlenir. Lekenin kimyasal yapısına uygun su sıcaklığını ve doğru çözücüyü seçmek, hem kumaş rengini korur hem de pahalı temizlik ürünlerine gerek kalmadan sonuç almanızı sağlar.",
      "sections": [
        {
          "id": "leke-mudahale-tablosu",
          "heading": "1. Leke Türüne Göre Kumaş ve Su Sıcaklığı Müdahale Tablosu",
          "paragraphs": [
            "Evde leke çıkarırken yapılan en yaygın hata her lekeye sıcak su dökmek ve sertçe ovalamaktır. Protein bazlı lekeler (kan, süt, yumurta) sıcak suyla karşılaştığında pıhtılaşarak liflere kenetlenir; buna karşılık yağ bazlı lekeler soğuk suda donar ve çözücü olmadan ayrılmaz. Müdahale etmeden önce aşağıdaki özet tablodan lekenin sınıfına uygun yöntemi seçin."
          ],
          "table": {
            "caption": "Yaygın Ev Lekelerinde Doğru Su Sıcaklığı, Çözücü ve Kumaş Uyarısı",
            "headers": [
              "Leke Türü",
              "Su Sıcaklığı",
              "İlk Müdahale ve Etkili Çözücü",
              "Kumaş / Yüzey Uyarısı"
            ],
            "rows": [
              [
                "Yemek Yağı, Sos, Tereyağı",
                "Ilık su (çözücü sonrası)",
                "Kağıt havluyla bastırıp karbonat/nişasta ile yağı emin; renksiz sıvı bulaşık deterjanı sürün",
                "Leke tamamen çıkmadan kurutma makinesine ve ütüye sokmayın"
              ],
              [
                "Kahve ve Çay (Tanen)",
                "Soğuk veya ılık su",
                "Dıştan içe tamponlayın; ılık su + birkaç damla beyaz sirke + sıvı deterjan uygulayın",
                "Sütlü kahvede sıcak su kullanmayın; yün ve ipekte sirke oranını çok düşük tutun"
              ],
              [
                "Kan, Süt, Yumurta (Protein)",
                "Mutlaka soğuk su",
                "Hemen soğuk su altında tersinden akıtın; kalıp beyaz sabun veya enzimli deterjanla bekletin",
                "Sıcak su proteini pişirip lekeyi kalıcı hale getirir"
              ],
              [
                "Tükenmez Kalem Mürekkebi",
                "Soğuk su (durulama)",
                "Kumaşın altına kağıt havlu koyup üstten kolonya veya izopropil alkol damlatarak tamponlayın",
                "Asetat, suni deri ve hassas boyalı kumaşlarda alkolü önce görünmeyen iç dikişte deneyin"
              ],
              [
                "Çimen ve Klorofil",
                "Soğuk veya ılık su",
                "Alkol/kolonya ile pigmenti çözün veya enzimli sıvı deterjanla 20 dakika ön bekletme yapın",
                "İlk denemede sıcak su ve kurutma makinesi kullanmayın; ısı lekeyi sabitler"
              ],
              [
                "Sarı Ter ve Deodorant",
                "Ilık su",
                "Karbonat + ılık su + birkaç damla oksijenli su (veya beyaz sirke) macununu 30 dk bekletin",
                "Klorlu çamaşır suyu kullanmayın; oksijenli su ile sirkeyi aynı karışımda birleştirmeyin"
              ],
              [
                "Nar, Vişne, Kırmızı Meyve",
                "Soğuk su",
                "Hemen soğuk suyla tersinden akıtın; limon suyu veya seyreltilmiş beyaz sirkeyle tamponlayın",
                "Leke çıkmadan kurutma makinesine veya ütüye vermeyin"
              ]
            ]
          }
        },
        {
          "id": "yag-lekesi",
          "heading": "2. Kıyafetlerdeki Taze ve Kurumuş Yağ Lekesi Nasıl Çıkar?",
          "paragraphs": [
            "Zeytinyağı, kızartma yağı, sos veya makine yağı suyla karışmaz; doğrudan çamaşır makinesine atıldığında özellikle düşük ısıda tam çözülmez, ardından ütü veya kurutma ısısıyla kumaş lifine işler. En güvenilir sonuç için emici toz ve yağ çözücü sürfaktan (bulaşık deterjanı) birlikte kullanılmalıdır:"
          ],
          "steps": [
            {
              "title": "Fazla Yağı Bastırarak ve Emici Tozla Çekin",
              "description": "Leke tazeyse kağıt havluyla yaymadan tamponlayın. Üzerine bolca karbonat, mısır nişastası veya bebek pudrası serpip en az 15–20 dakika yağın toza geçmesini bekleyin."
            },
            {
              "title": "Renksiz Sıvı Bulaşık Deterjanı Uygulayın",
              "description": "Tozu silkeledikten sonra lekenin hem ön hem arka yüzüne birkaç damla şeffaf/renksiz bulaşık deterjanı damlatın; parmak uçlarınızla veya yumuşak bir diş fırçasıyla lifleri zedelemeden yedirin."
            },
            {
              "title": "Ilık Suyla Durulayıp Yıkama Öncesi Kontrol Edin",
              "description": "15 dakika beklettikten sonra ılık suyla durulayın ve kumaş etiketinin izin verdiği en uygun sıcaklıkta makinede yıkayın. Yıkama sonrasında leke hâlâ gölge yapıyorsa kurutma makinesine atmadan işlemi bir kez daha tekrarlayın."
            }
          ]
        },
        {
          "id": "kahve-murekkep-hali",
          "heading": "3. Halı, Koltuk ve Hassas Kumaşlarda Güvenli Uygulama Kuralları",
          "paragraphs": [
            "Halı ve koltuk döşemeleri makinede yıkanamadığı için nem kontrolü ve doğru hareket yönü kritik önem taşır. Lekenin kenarından merkezine doğru çalışmak halkanın büyümesini önler; aşırı su dökmek ise lekenin halı tabanına inip kuruduktan sonra yeniden yüzeye çıkmasına (fitilleme etkisi) yol açar.",
            "Yün, kaşmir ve ipek gibi doğal protein liflerinden üretilen kıyafetlerde yüksek alkali ürünler (yoğun karbonat macunu, çamaşır suyu) lif yapısını bozarak sertleşmeye ve sararmaya neden olur. Bu tür hassas kumaşlarda pH nötr yün deterjanı ve soğuk su dışına çıkmamak, leke dirençliyse profesyonel kuru temizlemeye başvurmak en güvenli yoldur."
          ],
          "bullets": [
            "Halıda Köpük Tamponlama: Yarım su bardağı ılık suya 1 tatlı kaşığı beyaz sirke ve 2–3 damla sıvı bulaşık deterjanı ekleyip temiz beyaz mikrofiber bezle yalnızca bastırarak uygulayın; ardından sade nemli bezle deterjan kalıntısını alın.",
            "Mürekkebi Alttan Çekme: Tükenmez kalem lekesinde kumaşın altına katlanmış kağıt havlu koyup üstten kolonya damlatın; alt kağıt boyandıkça temiz kağıtla değiştirerek mürekkebin kumaşa yayılmasını engelleyin.",
            "Ön Test Alışkanlığı: Renkli veya koyu kumaşlarda sirke, oksijenli su ya da alkol kullanmadan önce giysinin iç etek ucu gibi görünmeyen bir noktasında 2 dakikalık renk dayanıklılığı testi yapın."
          ]
        },
        {
          "id": "kimyasal-guvenlik",
          "heading": "4. Evde Temizlik Yaparken Hayati Kimyasal Güvenlik Kuralları",
          "paragraphs": [
            "Leke veya banyo/mutfak temizliğinde daha güçlü sonuç almak düşüncesiyle farklı temizlik ürünlerini aynı kovada veya yüzeyde karıştırmak, evde ciddi zehirlenmelere yol açabilir. Özellikle sodyum hipoklorit içeren çamaşır suyu ile asidik veya amonyaklı maddelerin teması saniyeler içinde ağır solunum tahrişine yol açan gazlar üretir.",
            "Çamaşır suyu kullanılan bir yüzeye hemen ardından kireç çözücü, tuz ruhu veya sirke dökmek de aynı tehlikeli tepkimeyi başlatır; farklı bir ürüne geçmeden önce yüzeyi bol suyla durulayıp alanı havalandırmak zorunludur."
          ],
          "callout": {
            "type": "warning",
            "title": "Çamaşır Suyunu Asla Tuz Ruhu, Sirke veya Amonyakla Karıştırmayın",
            "message": "Çamaşır suyu (sodyum hipoklorit) + tuz ruhu, kireç çözücü veya sirke birleştiğinde zehirli klor gazı; çamaşır suyu + amonyak birleştiğinde ise zehirli kloramin gazı açığa çıkar. Çamaşır suyunu kolonya veya izopropil alkolle de karıştırmayın; bu karışım kloroform oluşturabilir. Oksijenli su ile sirkenin karışımı da gözü, cildi ve akciğeri tahriş eden perasetik asit oluşturur. Kapalı banyolarda bu karışımlar ciddi solunum yetmezliğine yol açabilir. Temizlik sırasında mutlaka pencereyi açın, eldiven takın ve ürünleri her zaman tek başına kullanın."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "Sarı ter ve deodorant lekeleri beyaz tişörtlerden nasıl çıkar?",
        "answer": "2 yemek kaşığı karbonat, 1 yemek kaşığı ılık su ve birkaç damla oksijenli suyla macun hazırlayın. Önce görünmeyen bir yerde deneyin, lekeye sürüp 30 dakika bekletin ve makinede yıkayın. Leke çıkmadan kurutma makinesine vermeyin; ısı lekeyi sabitler."
      },
      {
        "question": "Kan lekesi sıcak suyla mı soğuk suyla mı yıkanmalı?",
        "answer": "Kan protein yapılı olduğu için sıcak su proteini anında pıhtılaştırıp kumaş liflerine kilitler. Taze ya da kurumuş kan lekesine mutlaka soğuk suyla müdahale edilmeli, gerekirse soğuk suda beyaz kalıp sabun veya enzimli deterjanla bekletilmelidir."
      },
      {
        "question": "Yıkanıp kurumuş eski yağ lekesi kıyafetten tekrar çıkar mı?",
        "answer": "Evet, çoğu pamuklu ve sentetik kumaşta çıkarılabilir. Kurumuş yağın üzerine renksiz sıvı bulaşık deterjanı sürüp yumuşak fırçayla yedirin, üzerine ince bir tabaka karbonat serpip 30–60 dakika beklettikten sonra ılık suyla durulayıp yeniden yıkayın."
      },
      {
        "question": "Halıya dökülen kahve veya çay neden ovalanmamalıdır?",
        "answer": "Ovalama hareketi sıvıyı daha geniş bir alana yayar, halı havlarının yapısını bozar (tüylenme yapar) ve pigmenti ipliklerin derinliğine iter. Bunun yerine beyaz kağıt havlu veya mikrofiber bezle dıştan içe bastırarak sıvıyı emdirmek gerekir."
      },
      {
        "question": "Leke çıkarma sonrası kıyafet kurutma makinesine hemen atılabilir mi?",
        "answer": "Hayır. Kurutma makinesinin yüksek ısısı tam çıkmamış hafif leke izlerini kumaşa kalıcı olarak sabitler. Giysiyi mutlaka gün ışığında kontrol edip lekenin tamamen kaybolduğundan emin olduktan sonra kurutma makinesine veya ütüye verin."
      }
    ]
  },
  {
    "id": "post-14",
    "slug": "elektrik-faturasini-dusurmenin-etkili-10-yolu",
    "title": "Elektrik Faturasını Düşürmenin ve Evde Enerji Tasarrufunun Etkili Yolları",
    "description": "Evde en çok elektrik harcayan cihazlar, 2027’deki 3.000 kWh yıllık tüketim sınırı, üç zamanlı tarife ve faturayı düşüren pratik yöntemler.",
    "categorySlug": "pratik-bilgiler",
    "authorId": "author-3",
    "publishedAt": "2026-10-05",
    "updatedAt": "2027-01-01",
    "readTime": "7 dk",
    "featured": false,
    "trending": true,
    "coverImage": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Tasarruf",
      "Elektrik Faturası",
      "Enerji Verimliliği",
      "Pratik Bilgiler",
      "kWh Hesaplama"
    ],
    "sources": [
      {
        "title": "CNBC-e: 1 Ocak 2027’de elektrikte yeni tüketim sınırı (29 Aralık 2026)",
        "url": "https://www.cnbce.com/haberler/elektrik-faturalarinda-1-ocakta-yeni-donem-65-milyon-abone-icin-ne-degisecek-g45024"
      },
      {
        "title": "Gazelektrik: Tek zamanlı ve üç zamanlı tarife saatleri",
        "url": "https://gazelektrik.com/faydali-bilgiler/hangi-tarife"
      },
      {
        "title": "ENERGY STAR: Çamaşır makinesi kullanım önerileri (İngilizce)",
        "url": "https://www.energystar.gov/products/clothes_washers"
      },
      {
        "title": "ENERGY STAR: Buzdolabı kullanım önerileri (İngilizce)",
        "url": "https://www.energystar.gov/products/refrigerators"
      },
      {
        "title": "Avrupa Komisyonu: Bulaşık makinesi enerji etiketi ve ipuçları (İngilizce)",
        "url": "https://energy-efficient-products.ec.europa.eu/product-list/household-dishwashers_en"
      }
    ],
    "content": {
      "lead": "Ev bütçesindeki sabit kalemlerden biri olan elektrik faturasını düşürmek için yaşam konforundan ödün vermeye gerek yoktur. Hanelerdeki toplam tüketimin büyük bölümünü oluşturan soğutma, su ısıtma, rezistanslı mutfak aletleri ve bekleme (standby) güç kayıplarını ölçerek yönettiğinizde aylık kWh kullanımını belirgin biçimde aşağı çekebilirsiniz.",
      "sections": [
        {
          "id": "cihaz-kwh-tablosu",
          "heading": "1. Ev Aletlerinin Yaklaşık kWh Tüketim Karşılaştırması",
          "paragraphs": [
            "Tasarrufa doğru yerden başlamak için hangi cihazın faturada ne kadar pay tuttuğunu bilmek gerekir. Kısa süre çalışan ama 2000 Watt üstü güç çeken rezistanslı aletlerle, düşük güçte fakat 7/24 çalışan buzdolabı gibi cihazlar toplam tüketimde farklı ağırlıklara sahiptir. Aşağıdaki tablo örnek kullanım sürelerine göre hesaplanmış yaklaşık değerleri gösterir; kendi cihazınızın gerçek değeri için enerji etiketine bakın."
          ],
          "table": {
            "caption": "Yaygın Ev Aletlerinin Ortalama Güç ve Aylık Elektrik (kWh) Tüketimleri",
            "headers": [
              "Cihaz",
              "Ortalama Güç",
              "Tipik Aylık Kullanım",
              "Yaklaşık Aylık Tüketim",
              "En Etkili Tasarruf Hamlesi"
            ],
            "rows": [
              [
                "Buzdolabı (No-Frost, orta verim)",
                "120–200 W (döngülü)",
                "7/24 kesintisiz",
                "35–55 kWh",
                "+4°C / -18°C ayarı, arkada 10 cm hava boşluğu, sıcak yemek koymama"
              ],
              [
                "Çamaşır Makinesi",
                "1800–2200 W (ısıtmada)",
                "Haftada 4 yıkama (40°C)",
                "15–25 kWh",
                "60°C yerine 30–40°C ve tam dolulukta çalıştırma"
              ],
              [
                "Bulaşık Makinesi",
                "1800–2100 W (ısıtmada)",
                "Haftada 5 yıkama (Eco)",
                "18–28 kWh",
                "Hızlı program yerine Eco modu ve ön durulama yapmama"
              ],
              [
                "Inverter Klima (12.000 BTU)",
                "700–1300 W (yüke göre)",
                "Günde 5 saat (yaz/kış)",
                "105–195 kWh",
                "Yazın 25–26°C, kışın 20–22°C sabit ayar ve aylık filtre temizliği"
              ],
              [
                "Elektrikli Ankastre Fırın",
                "2000–2500 W",
                "Haftada 3 kez × 1 saat",
                "18–25 kWh",
                "Kapağı sık açmama, son 5–10 dk kala kapatıp kalan ısıyı kullanma"
              ],
              [
                "Kettle / Elektrikli Çaycı",
                "2000–2200 W",
                "Günde 20 dk kaynatma",
                "20–25 kWh",
                "Yalnızca içilecek kupa kadar su koyma, kireç birikimini temizleme"
              ],
              [
                "Çamaşır Kurutma Makinesi (Isı Pompalı)",
                "800–1000 W",
                "Haftada 3 kurutma",
                "18–26 kWh",
                "Yüksek devir sıkma sonrası çalıştırma, tiftik filtresini her seferde temizleme"
              ],
              [
                "LED Aydınlatma (8 ampul × 9W)",
                "72 W toplam",
                "Günde 5 saat",
                "10–12 kWh",
                "Eski 60W akkor/halojenleri 8–9W LED ile değiştirme (%85’e kadar tasarruf)"
              ],
              [
                "Bekleme Modu (TV, Konsol, Modem, Prizler)",
                "20–40 W toplam",
                "Günde 18–24 saat",
                "12–25 kWh",
                "Anahtarlı grup prizle TV/konsol/ses sisteminin akımını gece kesme"
              ]
            ]
          }
        },
        {
          "id": "beyaz-esya-ve-isitma",
          "heading": "2. Beyaz Eşya, Klima ve Mutfak Kullanımında 10 Etkili Tasarruf Yöntemi",
          "paragraphs": [
            "Çamaşır ve bulaşık makinelerinde harcanan elektriğin büyük bölümü motoru döndürmeye değil suyu ısıtmaya gider; ENERGY STAR bu payı çamaşır makinesi için yaklaşık yüzde 90 olarak veriyor. Benzer biçimde elektrikli su ısıtıcılarında rezistans üzerinde biriken kireç tabakası ısı transferini düşürerek kaynama süresini ve tüketimi uzatır. Günlük rutinde uygulayabileceğiniz en yüksek getirili 10 alışkanlık şunlardır:"
          ],
          "bullets": [
            "1. Buzdolabını ideal derecede tutun: Soğutucuyu +4°C veya +5°C, dondurucuyu -18°C ayarında kullanın; gereğinden soğuk ayar tüketimi artırır.",
            "2. Buzdolabı konumunu ve kapı lastiğini kontrol edin: Fırın, kalorifer veya doğrudan güneş ışığı yanına koymayın; arka duvarla arasında 5–10 cm hava boşluğu bırakın ve kağıt testiyle kapı fitilinin sızdırmadığını doğrulayın.",
            "3. Çamaşırda 30–40°C programları tercih edin: Çok kirli olmayan günlük çamaşırları 60°C yerine 30–40°C’de yıkamak, suyu ısıtmak için harcanan elektriği belirgin biçimde azaltır.",
            "4. Bulaşık makinesinde Eco modunu kullanın: Eco programı daha uzun sürse de suyu daha düşük sıcaklıkta ısıtıp ıslatma süresini uzattığı için hızlı/yoğun programlara göre genellikle daha az enerji tüketir.",
            "5. Makineleri tam kapasiteyle çalıştırın: Çamaşır makinesi yarım doluyken de tam dolu haline yakın enerji harcar.",
            "6. Kettle ve çaycıda yalnızca ihtiyaç kadar su kaynatın: İki bardak çay için 1,5 litre su kaynatmak harcanan enerjiyi üç-dört katına çıkarır; rezistans kirecini ayda bir sirke/limon tuzuyla temizleyin.",
            "7. Klima sıcaklığını kademeli ve makul tutun: Yazın 25–26°C, kışın 20–22°C ayarı hem konforlu hem ekonomiktir; iç ünite toz filtrelerini ayda bir yıkamak hava akışını açarak kompresör yükünü düşürür.",
            "8. Fırında ön ısıtmayı kısa tutun ve kapağı gereksiz açmayın: Kapak her açıldığında içerideki sıcaklığın önemli bölümü kaçar ve rezistans yeniden tam güçte devreye girer.",
            "9. Tüm ev aydınlatmasını LED’e dönüştürün: Eski halojen spotlar ve akkor ampuller yerine A–D sınıfı yeni etiketli LED ampuller kullanarak aydınlatma giderini kökten düşürün.",
            "10. Ütüyü ve kurutmayı toplu yapın: Ütüyü sık sık açıp kapatmak yerine haftalık çamaşırları nemliyken tek seferde ütüleyin; uygun havalarda çamaşırları doğal kurutun."
          ]
        },
        {
          "id": "uc-zamanli-tarife-ve-kademe",
          "heading": "3. Üç Zamanlı Tarife Saat Dilimleri ve Kademeli Mesken Sınırı",
          "paragraphs": [
            "Türkiye’de mesken aboneleri varsayılan olarak tek zamanlı kademeli tarifededir. Günlük ortalama 8 kWh’e (30 günde 240 kWh) kadar olan tüketim düşük kademeden, üzeri yüksek kademeden ücretlendirilir. 2027’de ikinci bir eşik daha önemli hale geldi: 1 Ocak 2027’den itibaren yıllık 3.000 kWh’i (ayda ortalama 250 kWh) aşan mesken aboneleri devlet destekli tarifeden çıkıyor ve maliyete göre değişen tarifeye geçiyor. Bu sınır 2026’da 4.000 kWh’ti.",
            "Geçiş, sınırın aşıldığı ayı izleyen üçüncü ayın ilk günü başlıyor. 2026 tüketimi de hesaba katılıyor: Sınırı Ekim 2026’da aşan abone 1 Ocak 2027’de, Aralık 2026’da aşan 1 Mart 2027’de yeni tarifeye geçiyor. Yaşam destek cihazına bağımlı aboneler ile şehit aileleri ve gaziler kapsam dışında. Faturanızdaki yıllık tüketim bilgisini kontrol edin. Öte yandan elektronik sayaca sahip haneler isterlerse üç zamanlı tarifeye geçebilir. Üç zamanlı tarifede gün üç fiyat dilimine ayrılır: Gündüz (06:00–17:00) standart birim fiyat, Puant (17:00–22:00) en yüksek birim fiyat ve Gece (22:00–06:00) en ekonomik birim fiyattır. Çamaşır, bulaşık, kurutma makinesi, elektrikli termosifon veya evde araç şarjı gibi ağır yükleri 22:00 sonrasına kaydırabiliyorsanız üç zamanlı tarife belirgin avantaj sunar; buna karşılık akşam 17:00–22:00 arasında fırın, klima ve elektrikli ısıtıcıyı yoğun kullanan hanelerde faturayı yükseltebilir."
          ],
          "callout": {
            "type": "info",
            "title": "Tarife Değişikliği Öncesi 1 Ay Gözlem Yapın",
            "message": "Elektrik sayacınızın üzerindeki T1 (Gündüz), T2 (Puant) ve T3 (Gece) endekslerini bir fatura dönemi boyunca not ederek tüketiminizin yüzde kaçının 17:00–22:00 puant saatlerine denk geldiğini görebilir, tarife değişikliğinin size gerçekten kâr ettirip ettirmeyeceğini kesin olarak ölçebilirsiniz."
          }
        },
        {
          "id": "bekleme-standby-gucu",
          "heading": "4. Bekleme Modu (Standby) Hayalet Tüketimini Sıfırlamak",
          "paragraphs": [
            "Kumandadan kapatılan televizyonlar, uydu alıcıları, oyun konsolları, ses sistemleri, masaüstü bilgisayarlar ve prizde bırakılan adaptörler kapalı görünürken bile sürekli akım çekmeye devam eder. Tek başına küçük görünen 3–10 Watt’lık bekleme yükleri, bir evde toplam 20–40 Watt’a ulaştığında yılda yaklaşık 175–350 kWh tüketim demektir."
          ],
          "steps": [
            {
              "title": "Eğlence ve Çalışma Köşelerini Anahtarlı Grup Prize Bağlayın",
              "description": "Televizyon, uydu kutusu, oyun konsolu ve hoparlörü tek bir anahtarlı/akım korumalı grup prizde toplayıp gece tek tuşla tamamen kapatın."
            },
            {
              "title": "Oyun Konsolu ve Bilgisayarda Güç Tasarrufu Modunu Seçin",
              "description": "Konsollarda hızlı açılış (Rest/Instant-On) yerine tam kapanma veya enerji tasarrufu modunu etkinleştirin; bilgisayarda 15 dakikalık otomatik uyku süresi tanımlayın."
            },
            {
              "title": "Ölçer Prizle Gizli Tüketicileri Yakalayın",
              "description": "Eski bir derin dondurucu, arızalı kombi pompası veya sürekli sıcak tutma modundaki çay makinesi faturayı sessizce kabartabilir; basit bir Watt ölçer prizle şüpheli cihazların 24 saatlik tüketimini ölçebilirsiniz."
            }
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Üç zamanlı (Gündüz - Puant - Gece) elektrik tarifesi kimler için avantajlıdır?",
        "answer": "Çamaşır/bulaşık makinesi, kurutma makinesi, termosifon veya elektrikli araç şarjı gibi yüksek tüketimli cihazları gece 22:00–06:00 saatleri arasında çalıştırabilen haneler için avantajlıdır. Akşam 17:00–22:00 puant diliminde yoğun yemek pişirme, klima veya ısıtıcı kullanan evlerde ise tek zamanlı tarife daha ekonomiktir."
      },
      {
        "question": "Eco programı 3 saat sürerken nasıl daha az elektrik harcıyor?",
        "answer": "Bulaşık ve çamaşır makinelerinde enerjinin büyük bölümü suyu yüksek sıcaklığa çıkarmak için harcanır. Eco modu suyu daha düşük sıcaklıkta ısıtır ve temizlik etkisini uzun ıslatma/bekletme süresiyle telafi eder; bu nedenle süre uzasa da toplam kWh tüketimi belirgin biçimde düşer."
      },
      {
        "question": "Inverter klimayı sürekli düşük ayarda bırakmak mı yoksa gerektiğinde açmak mı daha tasarruflu?",
        "answer": "Kısa süreli oda çıkışlarında (30–60 dakika) inverter klimayı sabit ideal derecede (yazın 25–26°C) bırakmak yeniden yüksek güçte soğutma yapmasını önler. Ancak evden saatlerce veya tüm gün ayrılırken klimayı kapatmak her zaman daha fazla enerji tasarrufu sağlar."
      },
      {
        "question": "Modemi geceleri kapatmak elektrik faturasını ne kadar düşürür?",
        "answer": "Standart bir ev modemi ortalama 8–12 Watt güç çeker ve 24 saat çalıştığında ayda yaklaşık 6–8 kWh tüketir. Yalnızca modemi geceleri kapatmak faturada küçük bir fark yaratır; ancak TV, konsol ve bilgisayar grubuyla birlikte yönetildiğinde toplam bekleme tasarrufu anlamlı düzeye ulaşır."
      },
      {
        "question": "Kademeli elektrik tarifesinde 240 kWh sınırı nasıl hesaplanır?",
        "answer": "Sınır sabit 240 kWh değil, fatura okuma dönemindeki gün sayısı çarpı günlük 8 kWh olarak hesaplanır. Örneğin 30 günlük bir faturada ilk 240 kWh düşük kademeden, 32 günlük bir faturada ise ilk 256 kWh düşük kademeden ücretlendirilir; aşan kısım üst kademeye geçer."
      }
    ]
  },
  {
    "id": "post-15",
    "slug": "pasaport-randevusu-alma-ve-gerekli-evraklar-listesi",
    "title": "Pasaport Randevusu Alma, Başvuru Evrakları ve Harç Ödeme Rehberi (NVİ)",
    "description": "Bordo (Umuma Mahsus), Yeşil (Hususi) ve Öğrenci pasaportu başvurusu nasıl yapılır? NVİ randevu alma, harç/defter bedeli ödeme ve biyometrik fotoğraf kuralları.",
    "categorySlug": "pratik-bilgiler",
    "authorId": "author-3",
    "publishedAt": "2026-10-05",
    "updatedAt": "2027-01-01",
    "readTime": "7 dk",
    "featured": false,
    "trending": false,
    "coverImage": "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Pasaport",
      "NVİ Randevu",
      "Seyahat",
      "Bordo Pasaport",
      "Yeşil Pasaport",
      "Öğrenci Pasaportu"
    ],
    "sources": [
      {
        "title": "NVİ: Pasaport işlemleri ve sıkça sorulan sorular",
        "url": "https://www.nvi.gov.tr/pasaport"
      },
      {
        "title": "Resmî Gazete: Harçlar Kanunu Genel Tebliği (Seri No: 100), 2027 pasaport harçları",
        "url": "https://www.resmigazete.gov.tr/eskiler/2026/12/20261231M5-18.pdf"
      },
      {
        "title": "NVİ Online Randevu Sistemi",
        "url": "https://randevu.nvi.gov.tr/"
      },
      {
        "title": "Gelir İdaresi Başkanlığı: Dijital Vergi Dairesi",
        "url": "https://dijital.gib.gov.tr/"
      }
    ],
    "content": {
      "lead": "Yurt dışı seyahati için ilk kez pasaport çıkaracak veya süresi dolan pasaportunu yenileyecek vatandaşların tüm başvuru işlemleri Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü (NVİ) tarafından yürütülür. Pasaport türleri arasındaki farkları, 25 yaş altı öğrenci harç muafiyetini, randevu öncesi online harç ve defter bedeli ödeme kanallarını ve eksiksiz evrak listesini adım adım inceledik.",
      "sections": [
        {
          "id": "pasaport-turleri-tablosu",
          "heading": "1. Pasaport Türleri Karşılaştırması (Bordo, Yeşil, Gri, Siyah)",
          "paragraphs": [
            "Türkiye Cumhuriyeti tarafından verilen dört ana pasaport türü bulunur. Başvuracağınız pasaportun rengi hangi nüfus müdürlüğüne gideceğinizi (bordo pasaport tüm il/ilçe nüfus müdürlüklerinden, yeşil ve gri pasaport ise il nüfus müdürlüklerinden alınır) ve harç ödeyip ödemeyeceğinizi doğrudan belirler."
          ],
          "table": {
            "caption": "Türkiye Cumhuriyeti Pasaport Türleri, Başvuru Koşulları ve Süreleri",
            "headers": [
              "Pasaport Türü",
              "Kimlere Verilir?",
              "Harç ve Defter Bedeli",
              "Azami Süre",
              "Başvuru Yeri ve Notlar"
            ],
            "rows": [
              [
                "Bordo (Umuma Mahsus)",
                "Herhangi bir kısıtlaması bulunmayan tüm T.C. vatandaşları",
                "Harç + Defter Bedeli (25 yaş altı aktif öğrenciler harçtan muaf)",
                "6 ay ile 10 yıl arası (18 yaş altına en fazla 5 yıl)",
                "Tüm il ve ilçe nüfus müdürlüklerinden alınır"
              ],
              [
                "Yeşil (Hususi Damgalı)",
                "1., 2., 3. derece kadrolu kamu görevlileri, şartları taşıyan emekliler, eski milletvekilleri, belirli kıdemdeki avukatlar ve ihracatçılar ile hak sahibi eş/çocukları",
                "Harçtan muaf; yalnızca Defter Bedeli ödenir",
                "En fazla 10 yıl (hak sahibi çocuklarda yaş/öğrenim sınırına göre)",
                "İl nüfus müdürlükleri; kurum onaylı talep formu veya e-Devlet talep ekranı gerekir"
              ],
              [
                "Gri (Hizmet Damgalı)",
                "Devlet adına resmî görevle yurt dışına gönderilen kamu/kurum personeli, milli sporcular ve görevli akademik personel",
                "Harçtan muaf; yalnızca Defter Bedeli ödenir",
                "Görev süresi kadar (genellikle en fazla 5 yıl)",
                "İl nüfus müdürlükleri; görev dönüşü kuruma iade edilir, şahsi tatilde kullanılamaz"
              ],
              [
                "Siyah (Diplomatik)",
                "Dışişleri Bakanlığı tarafından belirlenen üst düzey devlet yetkilileri, diplomatlar ve temsilciler",
                "Harç ve defter bedelinden muaf",
                "Görev süresi boyunca",
                "Doğrudan Dışişleri Bakanlığı tarafından düzenlenir"
              ]
            ]
          }
        },
        {
          "id": "ogrenci-harc-muafiyeti-ve-odeme",
          "heading": "2. Harç ve Defter Bedeli Ödeme Kanalları ile 25 Yaş Altı Öğrenci Muafiyeti",
          "paragraphs": [
            "Pasaport başvurusu iki ayrı ödeme kaleminden oluşur: seçtiğiniz süreye göre değişen Pasaport Harcı ve her başvuruda sabit olarak ödenen Pasaport Defter (Değerli Kağıt) Bedeli. 2027’de defter bedeli 1.727 TL’dir. Harç 6 aya kadar 3.587,50 TL, 1 yıl için 5.244,80 TL, 2 yıl için 8.562,60 TL, 3 yıl için 12.164,30 TL, 3 yıldan uzun süreler için 17.142,50 TL’dir (Resmî Gazete, 31 Aralık 2026). Nüfus müdürlüklerinde vezne bulunmaz; ödemelerin randevudan önce yapılmış olması şarttır.",
            "Ödemelerinizi Dijital Vergi Dairesi (dijital.gib.gov.tr), GİB Mobil uygulaması, anlaşmalı bankaların mobil/internet şubelerindeki Vergi ve Harç Ödemeleri menüsü, PTT şubeleri veya vergi dairesi vezneleri üzerinden T.C. kimlik numaranızla gerçekleştirebilirsiniz. Ödeme NVİ sistemine elektronik olarak anlık yansır; yine de banka veya GİB dekont PDF’ini telefonunuzda saklamanız olası iletişim kesintilerinde işinizi kolaylaştırır."
          ],
          "callout": {
            "type": "tip",
            "title": "25 Yaş Altı Öğrencilere Harçsız Pasaport Hakkı",
            "message": "Örgün, açıköğretim veya uzaktan öğretim programlarında aktif öğrenciliği devam eden ve 25 yaşını henüz doldurmamış vatandaşlar pasaport harcından muaftır. Yalnızca Pasaport Defter Bedeli ödeyerek 25 yaş sınırına kadar geçerli Bordo pasaport alabilirsiniz. YÖK veya MEB sisteminde aktif öğrenciliğiniz otomatik görünüyorsa ayrıca ıslak imzalı öğrenci belgesi istenmez; görünmüyorsa e-Devlet barkodlu öğrenci belgesi götürmeniz gerekir."
          }
        },
        {
          "id": "pasaport-adimlari",
          "heading": "3. Adım Adım NVİ Pasaport Başvuru ve Teslimat Süreci",
          "paragraphs": [
            "Ödemenizi tamamladıktan sonra başvuru işlemini sırayla şu adımlarla yürütebilirsiniz:"
          ],
          "steps": [
            {
              "title": "Harç ve Defter Bedelini Ayrı Ayrı Yatırın",
              "description": "dijital.gib.gov.tr veya mobil bankacılık üzerinden önce Pasaport Değerli Kağıt (Defter) Bedelini, muaf değilseniz ayrıca seçtiğiniz süreye uygun Pasaport Harcını yatırın."
            },
            {
              "title": "NVİ Randevu Sisteminden Saat Seçin",
              "description": "randevu.nvi.gov.tr adresinden, e-Devlet üzerinden veya Alo 199 hattından pasaport türünüze uygun nüfus müdürlüğünü ve uygun zaman dilimini seçin. Yoğun dönemlerde sabah erken saatlerde iptal edilen randevular sisteme yeniden düşebilir."
            },
            {
              "title": "Başvuru Gününde Parmak İzi ve Evrak Kontrolünü Tamamlayın",
              "description": "Randevu saatinden 15 dakika önce kimlik kartınız, biyometrik fotoğrafınız ve varsa eski pasaportunuzla salonda hazır bulunun. Memur parmak izinizi ve teslimat adresinizi sisteme işler."
            },
            {
              "title": "PTT Kargo ile Teslimatı Takip Edin",
              "description": "Ankara’daki basım merkezinde kişiselleştirilen pasaportunuz PTT Kargo ile adresinize gönderilir. Başvuru durumunu e-Devlet’teki Pasaport Başvuru Durumu Sorgulama hizmetinden ve gelen SMS barkod numarasından izleyebilirsiniz."
            }
          ]
        },
        {
          "id": "evraklar-ve-biyometrik-kurallar",
          "heading": "4. Başvuru Evrakları ve Biyometrik Fotoğraf Standartları",
          "paragraphs": [
            "Başvurunun tek seferde onaylanması için özellikle fotoğraf standartlarına ve 18 yaş altı muvafakatname kuralına dikkat edilmelidir. Standart dışı çekilmiş veya eski vesikalık fotoğraflar tarayıcı tarafından reddedilir."
          ],
          "bullets": [
            "T.C. Kimlik Kartı veya geçici kimlik belgesinin aslı.",
            "Son 6 ay içinde çekilmiş, 50×60 mm ölçülerinde, arka fonu tamamen düz beyaz, parlama/gölge bulunmayan, gözlüksüz ve nötr yüz ifadeli 1 adet ICAO uyumlu biyometrik fotoğraf.",
            "Varsa daha önce alınmış ve iptal edilmemiş eski pasaportların aslı (süresi bitmiş olsa dahi iptal işlemi için ibraz edilmelidir).",
            "18 yaşından küçükler (ergin olmayanlar) için anne ve babanın başvuru sırasında birlikte hazır bulunması; biri gelemiyorsa noter onaylı veya nüfus müdürlüğünde düzenlenmiş muvafakatname.",
            "Yeşil (Hususi) Pasaport başvurularında görevdeki veya emekli memur için kurum onaylı Hususi Damgalı Pasaport Talep Formu (veya e-Devlet üzerinden kurum onaylı elektronik talep kaydı)."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Pasaport başvurudan sonra kaç günde elime ulaşır?",
        "answer": "Başvurunuz onaylandıktan ve Ankara basım merkezinde kişiselleştirildikten sonra il merkezlerine genellikle 2–4 iş günü, ilçelere ve yoğun yaz sezonlarında ise 4–7 iş günü içinde PTT Kargo aracılığıyla teslim edilir."
      },
      {
        "question": "Vize başvurusu için pasaportun en az kaç ay geçerlilik süresi olmalıdır?",
        "answer": "Schengen bölgesi ve pek çok ülke, planlanan seyahat dönüş tarihinden itibaren pasaportun en az 3 veya 6 ay daha geçerli olmasını ve en az iki boş vize sayfası bulunmasını şart koşar. Sık seyahat eden yetişkinler için uzun süreli pasaport seçmek hem maliyet hem vize süreci açısından daha avantajlıdır."
      },
      {
        "question": "Harç ve defter bedeli tek ödeme olarak mı yoksa ayrı ayrı mı yatırılır?",
        "answer": "İki kalem vergi sisteminde farklı kodlarla takip edilir. Dijital Vergi Dairesi veya banka uygulamasında Pasaport Harcı ve Pasaport Değerli Kağıt (Defter) Bedeli seçeneklerinin ikisinin de ödendiğini doğrulayın; harçtan muaf öğrenci ve yeşil pasaport sahipleri yalnızca Değerli Kağıt Bedelini yatırır."
      },
      {
        "question": "Eski pasaportumda geçerli vize varsa yenileme sırasında iptal edilir mi?",
        "answer": "Hayır. Nüfus müdürlüğüne eski pasaportunuzu ibraz ettiğinizde görevliye içinde geçerli vizeniz olduğunu mutlaka belirtin; görevli yalnızca boş/kimlik sayfalarını delerek pasaportu iptal eder, geçerli vize sayfasına dokunmaz. Seyahatte eski ve yeni pasaportu birlikte taşıyarak vizenizi kullanabilirsiniz."
      },
      {
        "question": "Randevuya gidemezsem yatırdığım harç ve defter bedeli yanar mı?",
        "answer": "Hayır. Aynı takvim yılı içinde yeni bir randevu alarak yatırdığınız tutarı kullanabilirsiniz. Yıl değiştiğinde tarife artışı olursa yalnızca aradaki farkı tamamlamanız veya başvurudan tamamen vazgeçtiyseniz Dijital Vergi Dairesi üzerinden harç iadesi talep etmeniz gerekir."
      }
    ]
  },
  {
    "id": "post-new-16",
    "slug": "pc-oyunlarinda-takilma-ve-fps-dususu-teshis-rehberi",
    "title": "PC Oyunlarında Takılma ve FPS Düşüşü: Adım Adım Teşhis Rehberi",
    "description": "Oyun içi takılma, anlık FPS düşüşü ve uzun yükleme sorunlarını güvenli sırayla ayırt edip çözmek için ölçülebilir kontrol listesi.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-22",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "featured": true,
    "trending": false,
    "coverImage": "https://images.unsplash.com/photo-1542751110-97427bbecf20?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "PC Oyun",
      "FPS",
      "Takılma",
      "Frametime",
      "Performans",
      "MSI Afterburner",
      "HWiNFO64"
    ],
    "sources": [
      {
        "title": "PCGamingWiki: oyun bazlı hata ve performans notları",
        "url": "https://www.pcgamingwiki.com/wiki/Home"
      },
      {
        "title": "Steam Destek: oyun dosyalarının bütünlüğünü doğrulama",
        "url": "https://help.steampowered.com/en/faqs/view/0C48-FCBD-DA71-93EB"
      },
      {
        "title": "Tom’s Hardware: FPS ölçümü ve performans sayaçları",
        "url": "https://www.tomshardware.com/how-to/check-fps-windows"
      },
      {
        "title": "GamersNexus: FPS ortalaması ve takılma ölçümlerinin farkı",
        "url": "https://gamersnexus.net/site-news/2513-testing-methodology-explained-1percent-lows-and-delta-t"
      },
      {
        "title": "Ars Technica: PC oyunlarında shader derleme ve takılmalar",
        "url": "https://arstechnica.com/gaming/2026/03/microsoft-is-working-to-eliminate-pc-gamings-compiling-shaders-wait-times/"
      },
      {
        "title": "PC Gamer: Shader derleme ekranı ve oyun performansı",
        "url": "https://www.pcgamer.com/games/the-compiling-shaders-screen-is-the-worst-screen-in-gaming-heres-how-to-make-it-suck-less/"
      }
    ],
    "content": {
      "lead": "PC oyunlarında yaşanan takılma (stutter) veya FPS düşüşü her zaman ekran kartının yetersiz olduğu anlamına gelmez. Ortalama FPS yüksek görünürken bile frametime sıçramaları, VRAM taşması, işlemci darboğazı, termal kısma (thermal throttling) veya shader derlemesi oyunu akıcı olmaktan çıkarabilir. Tahmin yürütmek yerine ölçülebilir metriklerle sorunun kaynağını hızlıca ayırabilirsiniz.",
      "sections": [
        {
          "id": "belirti-darbogaz-tablosu",
          "heading": "1. Belirti → Olası Darboğaz → Teşhis Aracı → Çözüm Tablosu",
          "paragraphs": [
            "Sorun gidermenin ilk kuralı belirtiyi doğru sınıflandırmaktır. Sabit düşük FPS ile saniyelik donmaların nedeni tamamen farklıdır; keza tek oyunculu haritada yaşanan takılma ile çevrimiçi maçtaki ışınlanma aynı bileşenden kaynaklanmaz. Aşağıdaki teşhis tablosu en yaygın altı senaryoyu doğrudan araç ve çözümle eşleştirir."
          ],
          "table": {
            "caption": "PC Oyunlarında Takılma ve FPS Düşüşü Hızlı Teşhis Tablosu",
            "headers": [
              "Gözlenen Belirti",
              "Olası Darboğaz",
              "Teşhis Aracı ve Metrik",
              "Öncelikli Çözüm"
            ],
            "rows": [
              [
                "FPS her sahnede sürekli düşük, takılma yok",
                "GPU darboğazı (grafik yükü fazla)",
                "MSI Afterburner: GPU kullanımı %97–%100",
                "Çözünürlük ölçeği, DLSS/FSR/XeSS açma, gölge ve ışın izlemeyi düşürme"
              ],
              [
                "GPU kullanımı %60–%80’de kalıyor, kalabalık sahnede FPS düşüyor",
                "CPU darboğazı veya tek çekirdek/RAM sınırı",
                "PresentMon (GPU Busy < Frame Time) + çekirdek bazlı CPU yükü",
                "Kalabalık/çizim mesafesi ayarını azaltma, arka plan uygulamalarını kapatma, XMP/EXPO kontrolü"
              ],
              [
                "Ortalama FPS yüksek ama kamera dönerken keskin takılma",
                "VRAM taşması veya RAM doluluğu (disk paging)",
                "MSI Afterburner: VRAM kullanımı limite dayalı, RAM %90+",
                "Doku kalitesini (Texture Quality) bir kademe indirme, tarayıcı/overlay kapatma"
              ],
              [
                "İlk açılışta veya yeni efekt/bölge girerken kısa donmalar",
                "Anlık shader derleme (Shader Compilation Stutter)",
                "Frametime grafiğinde tekil keskin pikler; tekrar geçince azalır",
                "Menüdeki shader ön derlemesini bekleme, sürücü önbelleğini gereksiz silmeme"
              ],
              [
                "İlk 15 dakika akıcı, sonra FPS kademeli yarıya düşüyor",
                "Termal kısma (Thermal Throttling)",
                "HWiNFO64: CPU/GPU sıcaklığı ve Thermal Throttling = Yes bayrağı",
                "Hava kanallarını açma, dizüstünde sert zemin/soğutucu, fan ve termal macun bakımı"
              ],
              [
                "Harita yüklenirken donma, geç beliren dokular",
                "Yavaş HDD veya ağzına kadar dolu SSD",
                "Görev Yöneticisi: Disk etkin süresi %100 ve yüksek yanıt süresi",
                "Oyunu NVMe/SATA SSD’ye taşıma, SSD’de en az %15 boş alan bırakma"
              ],
              [
                "FPS sabit ama karakterler geri sarıyor veya komut geç işliyor",
                "Ağ gecikmesi, jitter veya paket kaybı",
                "Oyun içi ağ grafiği (Ping / Packet Loss) ve Ethernet testi",
                "Wi-Fi yerine kablolu Ethernet’e geçme, arka plan indirmelerini durdurma"
              ]
            ]
          }
        },
        {
          "id": "olcum-araclari-metrikler",
          "heading": "2. MSI Afterburner, PresentMon ve HWiNFO64 ile Doğru Metrikleri Okuma",
          "paragraphs": [
            "Tek başına ortalama FPS değeri takılmaları gizler; bir saniyede 119 kare çizilip tek bir kare 180 milisaniye beklerse sayaç hâlâ yüksek FPS gösterir ama gözünüz belirgin bir donma hisseder. Bu nedenle teşhis sırasında frametime grafiği ve yüzdelik dip değerler mutlaka açık olmalıdır."
          ],
          "bullets": [
            "MSI Afterburner + RivaTuner Statistics Server (RTSS): Ekranda (OSD) Ortalama FPS’nin yanında %1 Low FPS, Frametime grafiği (ms), GPU kullanımı, VRAM kullanımı, RAM kullanımı ve CPU/GPU saat hızlarını açın. Düz bir frametime çizgisi akıcılığı, testere dişi şeklindeki sivri pikler takılmayı gösterir.",
            "Intel PresentMon: Modern DirectX 12 ve Vulkan oyunlarında NVIDIA, AMD ve Intel kartların tamamıyla çalışır. Frame Time ile GPU Busy değerlerini kıyaslayarak gecikmenin ekran kartından mı yoksa işlemcinin kare hazırlama süresinden mi kaynaklandığını kesin olarak ayırır.",
            "HWiNFO64 (Sensors-Only modu): Oyun arka planda 15–20 dakika çalıştıktan sonra CPU Paket sıcaklığı, GPU Hotspot (bağlantı noktası) sıcaklığı, VRM ısısı ve Thermal Throttling / Power Limit Throttling sütunlarının Maximum değerinde Evet (Yes) yazıp yazmadığını kontrol edin."
          ],
          "callout": {
            "type": "tip",
            "title": "Aynı Sahnede Tek Değişiklik Kuralı",
            "message": "Her testte aynı kayıt dosyasını veya yerleşik benchmark sahnesini kullanın ve her seferinde yalnızca tek bir ayarı değiştirin. Aynı anda sürücü güncelleyip beş grafik ayarını birden değiştirmek, sorunun asıl kaynağını bulmanızı imkansızlaştırır."
          }
        },
        {
          "id": "shader-ve-ilk-acilis",
          "heading": "3. İlk Açılış ve Güncelleme Sonrası Shader Derleme Takılmaları",
          "paragraphs": [
            "Unreal Engine ve modern DirectX 12 oyunlarının büyük bölümü, ilk çalıştırmada veya ekran kartı sürücüsü güncellendikten sonra gölgelendiricileri (shader) sisteminize özel olarak derler. Açılış ekranında shader derleme çubuğu görünüyorsa sabırla bitmesini bekleyin; bu ekranı atlamak veya yarıda kesmek oyun içi şiddetli takılmalara yol açar.",
            "Shader ön derlemesi sunmayan oyunlarda yeni bir bölgeye veya ilk patlama efektine girerken tek seferlik kısa donmalar yaşanabilir; aynı bölgeden ikinci geçişte takılma kayboluyorsa sorun donanımınız değil oyunun derleme davranışıdır. Sürücü shader önbelleğini rastgele silmek bu süreci başa sardığı için yalnızca oyunun resmi destek notunda ya da PCGamingWiki sayfasında önerildiğinde uygulanmalıdır."
          ]
        },
        {
          "id": "guvenli-kontrol-sirasi",
          "heading": "4. Güvenli ve Ölçülebilir Sorun Giderme Sırası",
          "paragraphs": [
            "Üçüncü taraf sözde FPS artırıcı yazılımlardan ve kayıt defteri müdahalelerinden uzak durarak aşağıdaki altı adımı sırayla uygulayın:"
          ],
          "steps": [
            {
              "title": "Güç Planı ve Doğru GPU Seçimini Doğrulayın",
              "description": "Dizüstü bilgisayarlarda adaptörün takılı olduğundan, Windows Ayarları > Sistem > Ekran > Grafikler menüsünde oyunun Yüksek Performans (harici GPU) ile atandığından ve üretici uygulamasında Sessiz/Pil modunda kalınmadığından emin olun."
            },
            {
              "title": "Çakışan Bindirmeleri (Overlay) ve Arka Plan Yükünü Kapatın",
              "description": "Discord, tarayıcı donanım hızlandırması, RGB yazılımları ve birden fazla kayıt/overlay aracı aynı anda çalıştığında frametime pikleri oluşturabilir. Test süresince yalnızca tek bir izleme aracı bırakın."
            },
            {
              "title": "VRAM ve RAM Sınırına Göre Grafik Ayarlarını Kademelendirin",
              "description": "VRAM doluyorsa önce Doku Kalitesi ve Işın İzleme (Ray Tracing) ayarlarını düşürün. GPU %99 çalışıyorsa gölge, hacimsel sis (volumetric fog) ve yansımalar en yüksek FPS kazanımını veren ayarlardır."
            },
            {
              "title": "FPS Limiti ile Frametime Grafiğini Düzleştirin",
              "description": "FPS değerinin sürekli 55 ile 110 arasında dalgalanması yerine RTSS veya sürücü panelinden monitör yenileme hızının 2–3 FPS altına (VRR/G-Sync/FreeSync ile) ya da sistemin rahat koruduğu sabit bir değere sabitlemek algılanan akıcılığı belirgin biçimde artırır."
            },
            {
              "title": "Oyun Dosyalarının Bütünlüğünü Doğrulayın",
              "description": "Steam’de Kütüphane > oyuna sağ tık > Özellikler > Yüklü Dosyalar > Dosyaların bütünlüğünü doğrula adımını çalıştırın; bozuk paket veya eksik doku dosyaları takılma ve çökme yaratabilir."
            },
            {
              "title": "Ekran Kartı Sürücüsünü Kontrollü Güncelleyin veya Geri Alın",
              "description": "Sorun belirli bir sürücü güncellemesinden hemen sonra başladıysa önceki kararlı sürüme dönün; sürücü karmaşasından şüpheleniyorsanız yalnızca güvenli modda temiz kurulum uygulayın."
            }
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "FPS yüksek görünürken oyun neden takılıyor gibi hissettiriyor?",
        "answer": "Ortalama FPS yalnızca bir saniyedeki toplam kare sayısını gösterir; kareler arasındaki bekleme süresi (frametime) düzensizse 100 FPS’te bile donma hissedersiniz. MSI Afterburner frametime grafiğine ve %1 Low FPS değerine bakarak bunun VRAM taşması, shader derleme veya arka plan işleminden kaynaklanıp kaynaklanmadığını görebilirsiniz."
      },
      {
        "question": "%1 Low FPS değeri ne anlama gelir?",
        "answer": "Oyun süresince kaydedilen en yavaş yüzde 1’lik karelerin ortalama FPS karşılığıdır. Ortalama FPS 120 iken %1 Low değeri 35’e düşüyorsa sistemde ciddi takılmalar vardır; akıcı bir deneyimde %1 Low değeri ortalamaya mümkün olduğunca yakın ve tutarlı kalır."
      },
      {
        "question": "Ekran kartı VRAM’i tamamen dolduğunda oyunda ne olur?",
        "answer": "GPU, ekran kartı belleğine sığmayan dokuları çok daha yavaş olan sistem RAM’ine PCIe veri yolu üzerinden taşır. Bu durum özellikle kamera hızla döndürüldüğünde ani frametime sıçramalarına, düşük çözünürlüklü dokulara veya oyun çökmesine neden olur."
      },
      {
        "question": "Steam’de oyun dosyalarını doğrulamak kayıt dosyalarımı siler mi?",
        "answer": "Hayır. Dosya bütünlüğü doğrulaması yalnızca oyunun kurulum klasöründeki bozuk veya eksik çekirdek dosyaları onarır; kullanıcı kayıt dosyaları ayrı klasörlerde tutulur. Yine de mod kurulu oyunlarda değiştirilmiş oyun dosyaları orijinaline döneceği için öncesinde yedek almak iyi bir önlemdir."
      },
      {
        "question": "Birden fazla oyunda görüntü bozulması ve mavi ekran oluyorsa ne yapılmalı?",
        "answer": "Tek bir oyuna özgü olmayan çökme, kararma, artefakt (renkli kareler) veya ani kapanmalar genellikle yüksek sıcaklık, kararsız RAM XMP profili, yetersiz güç kaynağı (PSU) veya donanımsal GPU/SSD arızasına işaret eder. HWiNFO64 sıcaklık kayıtlarını alıp donanımı varsayılan saat hızlarında test edin ve gerekirse yetkili servise başvurun."
      }
    ]
  },
  {
    "id": "post-new-17",
    "slug": "windows-dizustu-pil-sagligi-battery-report-okuma",
    "title": "Battery Report Nedir, Nasıl Alınır? Windows Dizüstü Pil Sağlığı Testi (Adım Adım)",
    "description": "Windows’ta battery report (pil raporu) nasıl oluşturulur? CMD powercfg /batteryreport komutu, pil sağlığı yüzdesi hesaplama ve batarya ömrü analizi.",
    "categorySlug": "teknoloji-mobil",
    "authorId": "author-1",
    "publishedAt": "2026-10-22",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "featured": false,
    "trending": false,
    "coverImage": "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Windows",
      "battery report",
      "Pil Sağlığı",
      "Dizüstü Bilgisayar",
      "powercfg",
      "Batarya Testi",
      "powercfg /energy"
    ],
    "sources": [
      {
        "title": "Microsoft Support: Windows’ta pil bakımı ve battery report",
        "url": "https://support.microsoft.com/en-au/windows/experience/power-battery/caring-for-your-battery-in-windows"
      },
      {
        "title": "Microsoft Learn: Powercfg komut satırı seçenekleri",
        "url": "https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/powercfg-command-line-options"
      }
    ],
    "content": {
      "lead": "Dizüstü bilgisayarınızın şarjı eskisine göre çok daha hızlı bitiyorsa veya ikinci el bir laptop almadan önce batarya durumunu görmek istiyorsanız ek bir program kurmanıza gerek yoktur. Windows 10 ve Windows 11’in yerleşik battery report (pil raporu) aracı; fabrika kapasitesi, mevcut tam dolum kapasitesi, şarj döngü sayısı ve son aylardaki aşınma eğrisini saniyeler içinde HTML raporu olarak sunar.",
      "sections": [
        {
          "id": "rapor-olustur",
          "heading": "1. Windows Battery Report Nasıl Alınır? (CMD ve PowerShell Komutları)",
          "paragraphs": [
            "Pil raporunu oluşturmak için Komut İstemi (CMD) veya Windows Terminal / PowerShell kullanabilirsiniz. Standart komut raporu o an açık olan çalışma klasörüne yazar; dosya yolunu aramadan doğrudan Masaüstüne kaydetmek için çıkış parametresi (/output) eklemek çok daha pratiktir."
          ],
          "steps": [
            {
              "title": "Komut İstemi veya Windows Terminal’i Açın",
              "description": "Başlat menüsüne sağ tıklayıp Terminal (veya Komut İstemi) seçeneğini açın; ek enerji teşhisi de çalıştıracaksanız Yönetici olarak başlatın."
            },
            {
              "title": "Standart veya Masaüstü Hedefli Battery Report Komutunu Çalıştırın",
              "description": "Kısa komut için powercfg /batteryreport yazıp Enter’a basın. Raporu doğrudan Masaüstüne kaydetmek için CMD’de powercfg /batteryreport /output \"%USERPROFILE%\\Desktop\\battery-report.html\" veya PowerShell’de powercfg /batteryreport /output \"$env:USERPROFILE\\Desktop\\battery-report.html\" komutunu girin."
            },
            {
              "title": "Oluşturulan HTML Raporunu Tarayıcıda Açın",
              "description": "Ekranda Pil ömrü raporu şu dosya yoluna kaydedildi mesajını gördükten sonra Masaüstündeki battery-report.html dosyasına çift tıklayın ya da aynı pencerede start \"\" \"%USERPROFILE%\\Desktop\\battery-report.html\" yazarak raporu doğrudan varsayılan tarayıcınızda açın."
            }
          ]
        },
        {
          "id": "kapasite-yuzdesi-ve-tablo",
          "heading": "2. Design Capacity ve Full Charge Capacity: Pil Sağlığı Yüzdesi Nasıl Hesaplanır?",
          "paragraphs": [
            "Raporu açtığınızda ilk incelemeniz gereken alan Installed batteries (Yüklü piller) tablosudur. Burada yer alan Design Capacity (Tasarım Kapasitesi) pilin fabrikadan çıktığı orijinal enerji kapasitesini mWh cinsinden, Full Charge Capacity (Tam Şarj Kapasitesi) ise pilin bugün tam dolduğunda tutabildiği gerçek enerji miktarını gösterir.",
            "Pil sağlığı yüzdesini hesaplama formülü şudur: Pil Sağlığı (%) = (Full Charge Capacity ÷ Design Capacity) × 100. Örneğin Design Capacity değeri 56.000 mWh, Full Charge Capacity değeri 46.480 mWh olan bir dizüstü bilgisayarda hesaplama (46.480 ÷ 56.000) × 100 = %83 pil sağlığı verir. Elde ettiğiniz yüzdeyi aşağıdaki referans tablosuyla yorumlayabilirsiniz."
          ],
          "table": {
            "caption": "Windows Battery Report Pil Sağlığı Yüzdesi Yorumlama Tablosu",
            "headers": [
              "Pil Sağlığı Oranı",
              "Durum Değerlendirmesi",
              "Günlük Kullanımda Beklenen Etki",
              "Önerilen Aksiyon"
            ],
            "rows": [
              [
                "%90 – %100",
                "Mükemmel / Yeniye Yakın",
                "Fabrika süresine çok yakın pil ömrü ve kararlı gerilim",
                "Normal kullanıma devam edin; sürekli prizdeyse %80 şarj sınırı açın"
              ],
              [
                "%80 – %89",
                "İyi / Sağlıklı Aşınma",
                "1–2 yıllık doğal kimyasal yaşlanma; günlük mobil kullanımda sorun yaratmaz",
                "Pil değişimine gerek yoktur; aşırı ısınmadan koruyun"
              ],
              [
                "%65 – %79",
                "Orta / Belirgin Kapasite Kaybı",
                "Prizsiz çalışma süresi ilk güne göre hissedilir biçimde kısalır",
                "Mobil çalışıyorsanız güç tasarrufu ve orta vadede batarya değişimi planlayın"
              ],
              [
                "%65 Altı",
                "Zayıf / Değişim Zamanı",
                "Hızlı yüzde düşüşü, yüksek yükte ani kapanma ve voltaj dalgalanması görülebilir",
                "Yetkili serviste orijinal batarya değişimi veya üretici tanılama testi yaptırın"
              ]
            ]
          }
        },
        {
          "id": "cycle-count-ve-rapor-bolumleri",
          "heading": "3. Cycle Count (Döngü Sayısı) ve Diğer Rapor Bölümlerini Okuma",
          "paragraphs": [
            "Installed batteries tablosunun en altında bulunan Cycle Count (Döngü Sayısı), pilin toplamda kaç tam şarj-deşarj döngüsü geçirdiğini gösterir. Bir döngü pilin tek seferde %100’den %0’a inmesi değildir; örneğin bir gün %50 tüketip şarj etmek ve ertesi gün tekrar %50 tüketmek toplamda 1 tam döngü sayılır. Modern lityum-iyon dizüstü pilleri çoğunlukla 300–500 tam döngü civarında %80 sağlık bandına geriler; 800–1000 döngü sonrasında kapasite kaybı hızlanır.",
            "Raporun alt kısımlarındaki Battery Capacity History (Pil Kapasitesi Geçmişi) tablosu, tam dolum kapasitesinin son aylarda kademeli mi yoksa tek bir günde sert biçimde mi düştüğünü gösterir; ani ve keskin düşüşler hücre arızasına veya kalibrasyon sapmasına işaret edebilir. En alttaki Battery Life Estimates (Pil Ömrü Tahminleri) bölümü ise güncel kapasiteyle (At Full Charge) fabrika kapasitesinde (At Design Capacity) alabileceğiniz tahmini kullanım saatlerini yan yana kıyaslar."
          ]
        },
        {
          "id": "powercfg-energy-ve-oem-uygulamalari",
          "heading": "4. Bonus Teşhis (powercfg /energy) ve Pil Ömrünü Koruyan Üretici Araçları",
          "paragraphs": [
            "Pil sağlığınız %85’in üzerindeyken şarjınız yine de olağan dışı hızlı tükeniyorsa sorun batarya aşınması değil, arka planda cihazı uyutmadan güç çeken bir sürücü veya USB aygıtı olabilir. Yönetici olarak açtığınız Komut İstemi’nde powercfg /energy komutunu çalıştırdığınızda Windows cihazınızı 60 saniye boyunca boşta izleyerek ayrıntılı bir energy-report.html dosyası üretir. Bu rapordaki kırmızı Errors (Hatalar) başlığı altında yüksek işlemci kullanımı, uyku moduna geçmeyen USB aygıtları ve hatalı güç politikaları doğrudan listelenir; uyku modunda pil erimesi yaşıyorsanız ayrıca powercfg /sleepstudy komutuyla Modern Standby tüketimini inceleyebilirsiniz.",
            "Lityum-iyon pilleri en hızlı yaşlandıran iki etken yüksek sıcaklık ve uzun süre %100 dolu voltajda beklemektir. Bilgisayarınızı çoğunlukla masada şarja takılı kullanıyorsanız üreticinizin resmi şarj sınırlama uygulamasını etkinleştirmeniz pil ömrünü yıllarca uzatır:"
          ],
          "bullets": [
            "Lenovo Vantage: Cihaz > Güç menüsünden Koruma Kipi (Conservation Mode) açıldığında şarjı yaklaşık %55–%60 veya modele göre %75–%80 bandında sabitler.",
            "ASUS MyASUS: Cihaz Ayarları > Güç ve Performans altındaki Pil Sağlığı Şarjı (Battery Health Charging) seçeneği pili %80 seviyesinde sınırlar.",
            "Dell Power Manager / MyDell: Batarya ayarlarında Öncelikli AC Kullanımı (Primarily AC Use) veya Özel (Custom) profiliyle %50–%80 arası koruma eşiği tanımlanabilir.",
            "HP ve MSI Modelleri: HP dizüstülerde BIOS içindeki Adaptive Battery Optimizer / Battery Care Function (%80), MSI modellerinde ise MSI Center içindeki System Diagnosis > Best for Battery (%60) veya Balanced (%80) modu aynı görevi görür."
          ],
          "callout": {
            "type": "warning",
            "title": "Fiziksel Pil Şişmesinde Cihazı Kullanmayı Bırakın",
            "message": "Trackpad’in yukarı kabarması, kasa birleşiminde açıklık, alışılmadık kimyasal koku veya el yakacak düzeyde aşırı ısınma fark ederseniz battery report sonucu ne olursa olsun cihazı fişten çekip kapatın. Şişmiş pili asla delmeyin, bastırmayın veya kendiniz sökmeye çalışmayın; yetkili servisten destek alın."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "powercfg /batteryreport komutu raporu hangi klasöre kaydeder?",
        "answer": "Normal kullanıcı penceresinde çalıştırıldığında genellikle C:\\Users\\<KullanıcıAdınız>\\battery-report.html konumuna, Yönetici olarak açılmış CMD’de ise C:\\WINDOWS\\system32\\battery-report.html konumuna kaydedilir. Klasör aramamak için powercfg /batteryreport /output \"%USERPROFILE%\\Desktop\\battery-report.html\" komutunu kullanabilirsiniz."
      },
      {
        "question": "Full Charge Capacity değeri Design Capacity değerinden yüksek çıkarsa sorun var mı?",
        "answer": "Hayır. Yeni üretilmiş pillerde üretim toleransı nedeniyle tam dolum kapasitesi fabrika tasarım değerinin yüzde 1 ila 3 üzerinde (örneğin %102) raporlanabilir; bu tamamen normal ve olumlu bir durumdur."
      },
      {
        "question": "Battery Report içinde Cycle Count (Döngü Sayısı) neden tire (-) görünüyor?",
        "answer": "Her dizüstü bilgisayarın pil yönetim yongası (BMS) veya anakart BIOS/ACPI arayüzü döngü sayacını Windows’a aktarmaz. Tire işareti pilde arıza olduğu anlamına gelmez; bu durumda aşınmayı takip etmek için Full Charge Capacity ve Battery Capacity History tablolarını baz almalısınız."
      },
      {
        "question": "Dizüstü bilgisayarı sürekli şarjda kullanmak pil sağlığını bozar mı?",
        "answer": "Modern laptoplarda pil dolduğunda şarj kesilir ancak bataryanın aylarca %100 voltajda ve yüksek oyun/işlem ısısı altında beklemesi kimyasal yaşlanmayı hızlandırır. Lenovo Vantage, MyASUS veya Dell Power Manager gibi resmi araçlardan %80 şarj limiti açtığınızda cihazı prizde kullanmak pil sağlığını çok iyi korur."
      },
      {
        "question": "Pil kalibrasyonu yapmak Full Charge Capacity değerini yükseltir mi?",
        "answer": "Kalibrasyon kimyasal olarak aşınmış hücreleri yenilemez; ancak uzun süre hiç tam boşaltılmamış bir pilde sensörün yanlış okuma yapması nedeniyle gerçekte %85 olan pilin %72 gibi görünmesini düzeltebilir. Gerçek değerden şüpheleniyorsanız tek bir normal dolum-boşalım döngüsünün ardından raporu yeniden alabilirsiniz."
      }
    ]
  },
  {
    "id": "post-new-18",
    "slug": "e-devlet-iki-asamali-giris-nasil-acilir",
    "title": "e-Devlet İki Aşamalı Giriş Nasıl Açılır? Güvenlik Rehberi",
    "description": "e-Devlet hesabında iki aşamalı girişi web ve mobil uygulamadan etkinleştirme, telefon doğrulama ve giriş kodu sorunları.",
    "categorySlug": "e-devlet-basvurular",
    "authorId": "author-2",
    "publishedAt": "2026-10-22",
    "updatedAt": "2026-12-06",
    "readTime": "6 dk",
    "featured": true,
    "trending": false,
    "coverImage": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "e-Devlet",
      "Hesap Güvenliği",
      "İki Aşamalı Giriş",
      "SMS Doğrulama",
      "e-Devlet Mobil Onay"
    ],
    "sources": [
      {
        "title": "e-Devlet Kapısı: İki aşamalı giriş ayarını açma",
        "url": "https://www.turkiye.gov.tr/iletisim?hizli=CozumMerkeziV2&nodeId=233"
      },
      {
        "title": "e-Devlet Kapısı: İki aşamalı giriş nedir?",
        "url": "https://www.turkiye.gov.tr/2fa-tanitim"
      },
      {
        "title": "e-Devlet Kapısı: Sıkça sorulan sorular",
        "url": "https://www.turkiye.gov.tr/bilgilendirme?konu=sikcaSorulanlar"
      }
    ],
    "content": {
      "lead": "e-Devlet hesabı; tapu kayıtları, SGK hizmet dökümü, icra/dava dosyaları, vergi borçları ve resmi kurum başvuruları gibi kritik kişisel verilere doğrudan erişim sağlar. İki aşamalı girişi (2FA) etkinleştirmek, şifreniz bir şekilde ele geçirilse bile telefonunuzdaki ikinci doğrulama adımı olmadan hesabınıza giriş yapılmasını engeller.",
      "sections": [
        {
          "id": "sms-vs-mobil-onay",
          "heading": "1. SMS Doğrulama ve e-Devlet Mobil Onay Karşılaştırması",
          "paragraphs": [
            "e-Devlet Kapısı, iki aşamalı girişte geleneksel SMS kodu yöntemine ek olarak resmi mobil uygulama üzerinden anlık bildirim ve karekod (QR) destekli e-Devlet Mobil Onay seçeneğini sunar. İki yöntemin çalışma mantığını, güvenlik düzeyini ve yurt dışı kullanım durumunu aşağıdaki tabloda kıyaslayabilirsiniz."
          ],
          "table": {
            "caption": "e-Devlet İki Aşamalı Giriş Yöntemleri: SMS vs e-Devlet Mobil Onay",
            "headers": [
              "Kriter",
              "SMS ile Doğrulama",
              "e-Devlet Mobil Onay (Uygulama Bildirimi / QR)"
            ],
            "rows": [
              [
                "Çalışma Prensibi",
                "Kayıtlı cep telefonuna tek kullanımlık 6 haneli SMS kodu gelir",
                "Resmi e-Devlet Mobil uygulamasına anlık onay bildirimi gelir veya ekrandaki QR kod okutulur"
              ],
              [
                "Bağlantı Gereksinimi",
                "GSM operatör şebekesi (SMS alabilme) gerekir",
                "Wi-Fi veya mobil internet bağlantısı gerekir"
              ],
              [
                "Güvenlik Seviyesi",
                "Yüksek (tek başına şifreye göre çok daha güvenli, ancak SIM kopyalama riskine açık)",
                "Çok Yüksek (cihaz eşleştirmesi + telefonun parmak izi/Face ID/PIN kilidiyle korunur)"
              ],
              [
                "Yurt Dışı Kullanım",
                "Yurt dışı dolaşım (roaming) kapalıysa SMS gecikebilir veya ulaşmayabilir",
                "Aktif cihaz eşleştirmesi varsa Wi-Fi üzerinden yurt dışında da kesintisiz çalışır"
              ],
              [
                "Ön Şart",
                "Hesapta kimlikle doğrulanmış yurt içi cep telefonu numarası bulunması",
                "Doğrulanmış cep telefonu + resmi e-Devlet Mobil uygulamasında cihaz eşleştirmesi"
              ]
            ]
          }
        },
        {
          "id": "web-ve-mobilden-acma",
          "heading": "2. Tarayıcıdan ve Mobil Uygulamadan İki Aşamalı Girişi Etkinleştirme",
          "paragraphs": [
            "Ayarları yalnızca tarayıcı adres çubuğuna doğrudan turkiye.gov.tr yazarak veya resmi mağazalardan (Google Play / App Store) indirilen e-Devlet Kapısı uygulaması üzerinden yönetin. İşleme başlamadan önce İletişim Seçenekleri bölümünde kendi adınıza aktif ve doğrulanmış bir yurt içi cep telefonu numarası tanımlı olmalıdır."
          ],
          "steps": [
            {
              "title": "İletişim Numaranızın Doğrulandığını Kontrol Edin",
              "description": "turkiye.gov.tr’ye giriş yaptıktan sonra sağ üstteki adınıza tıklayıp İletişim Seçenekleri sayfasında cep telefonunuzun yanında Doğrulandı ibaresinin yer aldığını görün."
            },
            {
              "title": "Güvenlik ve Ayarlar > İki Aşamalı Giriş İşlemleri’ne Girin",
              "description": "Web sitesinde Hesap Ayarları > Şifre ve Güvenlik Ayarlarım > İki Aşamalı Giriş İşlemleri yolunu; mobil uygulamada ise Profilim > Ayarlar > İki Aşamalı Giriş İşlemleri menüsünü açın."
            },
            {
              "title": "Kullanım Koşullarını Onaylayıp Yöntemi Aktifleştirin",
              "description": "İki aşamalı girişi Aktif konuma getirin, aydınlatma metnini onaylayın ve tercih ettiğiniz doğrulama yöntemini (SMS veya Mobil Onay) seçerek devam edin."
            },
            {
              "title": "Test Doğrulamasını Tamamlayın",
              "description": "Telefonunuza gelen tek kullanımlık SMS kodunu girin (veya Mobil Onay eşleştirmesini tamamlayın). Ekranda aktif onay mesajını gördükten sonra çıkış yapıp yeniden giriş yaparak çalıştığını doğrulayın."
            }
          ]
        },
        {
          "id": "numara-degisikligi-kurtarma",
          "heading": "3. Telefon Numarası Değişikliğinde ve Kayıp/Çalıntı Durumunda Kurtarma Senaryosu",
          "paragraphs": [
            "İki aşamalı giriş kullanan vatandaşların en çok endişe ettiği konu telefon numarasını değiştirdiklerinde veya telefonlarını kaybettiklerinde hesaplarına nasıl erişecekleridir. Atılacak adımlar eski hattınıza hâlâ erişiminiz olup olmamasına göre ikiye ayrılır.",
            "Eski hattınız hâlâ aktifken numara değişikliği yapıyorsanız, hattı kapatmadan önce e-Devlet’e giriş yapıp İletişim Seçenekleri ekranından yeni numaranızı tanımlayın, gelen SMS ile yeni numarayı doğrulayın ve İki Aşamalı Giriş ayarlarını güncelleyin. Bu sırayı izlediğinizde hiçbir kesinti yaşamazsınız."
          ],
          "bullets": [
            "Eski Hatta Erişim Kesildiyse (İptal, Kayıp veya Çalıntı): Öncelikle mobil operatörünüzü arayarak kayıp/çalıntı hattı derhal kapattırın ve yedek SIM kart çıkarın; aynı numara yeni SIM’de aktifleştiğinde SMS akışı sürer.",
            "Alternatif Resmi Giriş Kanallarıyla Numara Güncelleme: Kayıtlı numaraya artık erişemiyorsanız e-Devlet giriş ekranında Şifre yerine İnternet Bankacılığı, yeni T.C. Kimlik Kartı (NFC / kart okuyucu), e-İmza veya Mobil İmza seçeneklerinden biriyle hesabınıza girerek yeni cep telefonunuzu doğrulayabilirsiniz.",
            "Alternatif Kanallara Erişim Yoksa PTT ve Çözüm Merkezi: İnternet bankacılığı veya e-İmza kullanmıyorsanız T.C. kimlik kartınızla şahsen PTT merkez şubelerine başvurarak kimlik doğrulamasıyla telefon/şifre güncellemesi yaptırabilir veya Alo 160 e-Devlet Çağrı Merkezi’nden güncel prosedürü öğrenebilirsiniz.",
            "Aktif Oturumları Kontrol Edin: Güvenlik endişesi yaşadığınızda e-Devlet içinde Sisteme Giriş Yaptığınız Cihazlar / Kullanım Geçmişi ekranından tanımadığınız tüm oturumları tek tıkla sonlandırın."
          ]
        },
        {
          "id": "dolandiricilik-ve-sms-sorunlari",
          "heading": "4. SMS Gelmeme Sorunları ve Oltalama (Phishing) Koruması",
          "paragraphs": [
            "Giriş sırasında SMS kodu ulaşmıyorsa önce telefonun uçak modunda olmadığını, SMS kutusunun veya spam filtresinin devlet mesajlarını engellemediğini ve operatör değişikliği (numara taşıma) sonrası kısa bir SIM bloke durumu bulunmadığını kontrol edin. Numara taşıma işlemlerinden sonra bazı banka ve kamu güvenlik sistemleri kısa süreli koruma uygulayabilir.",
            "Ayrıca son dönemde arama motoru reklamları veya sahte SMS bağlantılarıyla turkiye.gov.tr’yi birebir taklit eden oltalama siteleri sıkça görülmektedir. Tarayıcı adres çubuğunun tam olarak https://giris.turkiye.gov.tr ile başladığını görmeden şifrenizi ve doğrulama kodunuzu asla yazmayın."
          ],
          "callout": {
            "type": "warning",
            "title": "Tek Kullanımlık Doğrulama Kodunu Asla Kimseyle Paylaşmayın",
            "message": "e-Devlet, PTT, emniyet veya banka görevlisi olduğunu söyleyen hiç kimse sizden telefonla tek kullanımlık SMS doğrulama kodu ya da Mobil Onay istemez. Bu kodu paylaşmak hesabınızın tüm kontrolünü karşı tarafa devretmek anlamına gelir."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "İki aşamalı giriş için cep telefonumun kimlikle doğrulanmış olması şart mı?",
        "answer": "Evet. e-Devlet Kapısı güvenlik kuralları gereği iki aşamalı girişi açabilmek için hesabınızda doğrulanmış ve yurt içi bir mobil operatöre kayıtlı aktif cep telefonu numarası bulunmalıdır; başkasının numarasını hesabınıza tanımlamamalısınız."
      },
      {
        "question": "Telefon numaram değişti ve eski hattım kapandı, e-Devlet hesabıma nasıl girerim?",
        "answer": "İnternet bankacılığı, e-İmza, Mobil İmza veya yeni çipli T.C. Kimlik Kartı ile e-Devlet’e giriş yapıp İletişim Seçenekleri bölümünden yeni telefonunuzu güncelleyebilirsiniz. Bu yöntemlere erişiminiz yoksa kimliğinizle PTT şubesine başvurarak güncelleme yaptırabilirsiniz."
      },
      {
        "question": "SMS doğrulama mı yoksa e-Devlet Mobil Onay mı daha güvenlidir?",
        "answer": "e-Devlet Mobil Onay daha güvenlidir çünkü telefonunuzun biyometrik kilidi veya PIN’i ile korunur, SIM kart kopyalama saldırılarından etkilenmez ve Wi-Fi bağlantısı üzerinden yurt dışında da sorunsuz çalışır."
      },
      {
        "question": "Yeni bir telefon aldığımda e-Devlet Mobil Onay otomatik aktarılır mı?",
        "answer": "Hayır. Güvenlik nedeniyle Mobil Onay cihaz donanımına eşleştirilir. Eski telefonunuzu sıfırlamadan önce e-Devlet uygulamasındaki eşleşmiş cihazı kaldırıp yeni telefonunuzda yeniden eşleştirme yapmanız kesinti yaşamanızı önler."
      },
      {
        "question": "SMS kodumu e-Devlet destek hattına veya arayan görevliye iletebilir miyim?",
        "answer": "Kesinlikle hayır. Tek kullanımlık doğrulama kodları yalnızca sizin bizzat açtığınız resmi giris.turkiye.gov.tr ekranına veya resmi mobil uygulamaya girilmelidir; hiçbir kurum çalışanı bu kodu talep etmez."
      }
    ]
  },
  {
    "id": "post-new-19",
    "slug": "steam-cloud-esitleme-cakismasi-kayit-dosyasi-koruma",
    "title": "Steam Cloud Eşitleme Çakışması: Kayıt Dosyanızı Korumak",
    "description": "Steam yerel kayıt ile bulut kaydı uyuşmadığında doğru sürümü seçme, çevrimdışı oturum riskini anlama ve ilerlemeyi koruma adımları.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-22",
    "updatedAt": "2026-12-06",
    "readTime": "6 dk",
    "featured": true,
    "trending": false,
    "coverImage": "https://images.unsplash.com/photo-1600861194942-f883de0dfe96?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Steam",
      "Steam Cloud",
      "Oyun Kaydı",
      "Eşitleme",
      "PC Oyun",
      "userdata"
    ],
    "sources": [
      {
        "title": "Steam Destek: Steam Cloud ve çakışma çözümü",
        "url": "https://help.steampowered.com/en/faqs/view/68D2-35AB-09A9-7678"
      },
      {
        "title": "Steam Destek: oyun dosyalarının bütünlüğünü doğrulama",
        "url": "https://help.steampowered.com/en/faqs/view/0C48-FCBD-DA71-93EB"
      }
    ],
    "content": {
      "lead": "Steam Cloud çakışması (Bulut Eşitleme Çakışması), bilgisayarınızdaki yerel kayıt dosyası ile Steam sunucularındaki bulut kopyasının birbiriyle uyuşmadığı anlarda ortaya çıkar. Bu pencerede aceleyle yanlış seçeneğe tıklamak onlarca saatlik oyun ilerlemenizin üzerine yazılmasına yol açabilir. Karar vermeden önce hangi seçeneğin hangi senaryoda doğru olduğunu ve yerel dosyayı nasıl yedekleyeceğinizi netleştirin.",
      "sections": [
        {
          "id": "cakisma-karar-tablosu",
          "heading": "1. Steam Cloud Çakışma Karar Tablosu: Yerel Dosyalar mı, Bulut Dosyaları mı?",
          "paragraphs": [
            "Çakışma ekranı size iki seçenek sunar: bu bilgisayardaki Yerel Dosyaları buluta yüklemek veya Steam’deki Bulut Dosyalarını indirip yerel dosyaların üzerine yazmak. Yalnızca ekrandaki tarih damgasına bakmak her zaman güvenli değildir; çünkü yanlış sistem saati, oyunun menüde kısa süre açılıp kapanması veya çökme anında yazılan bozuk bir dosya daha yeni tarihli görünebilir. Gerçek oturum geçmişinize göre aşağıdaki tabloyu izleyin."
          ],
          "table": {
            "caption": "Steam Cloud Çakışmasında Senaryoya Göre Doğru Seçim Rehberi",
            "headers": [
              "Yaşanan Senaryo",
              "Önerilen Seçim",
              "Neden Bu Seçim Doğru?",
              "Seçim Öncesi Kontrol"
            ],
            "rows": [
              [
                "İnternet kesikken veya Çevrimdışı Modda uzun süre bu PC’de oynadım",
                "Yerel Dosyalar",
                "En son ilerlemeniz yalnızca bu bilgisayarın diskine yazıldı, buluta henüz gitmedi",
                "Yerel kayıt klasörünü Masaüstüne kopyalayın"
              ],
              [
                "Başka bir PC veya Steam Deck’te oynayıp çıktım, şimdi bu PC’yi açtım",
                "Bulut Dosyaları",
                "Diğer cihazdaki güncel ilerleme Steam Cloud’a yüklendi, bu PC’deki dosya eski",
                "Diğer cihazda oyunun Bulut Durumu: Güncel olduğunu doğrulayın"
              ],
              [
                "Oyun aniden çöktü veya elektrik kesildi, yeniden açarken çakışma çıktı",
                "Önce Yedekle → Genellikle Bulut Dosyaları",
                "Çökme anında yerel kayıt dosyası yarım yazılmış veya bozulmuş olabilir",
                "Yerel klasörü mutlaka yedekleyin; bulut çok eskiyse yereli koruyabilirsiniz"
              ],
              [
                "Yeni bilgisayar kurdum, format attım veya oyunu yeniden yükledim",
                "Bulut Dosyaları",
                "Yerel klasörde boş/varsayılan yeni profil oluşmuş olabilir",
                "Oyunu açmadan önce Remote Storage sayfasından bulut dosyasının tarihine bakın"
              ],
              [
                "Hangi kaydın en güncel ilerleme olduğundan kesinlikle emin değilim",
                "Hiçbirini Seçmeden Önce Yedek Alın",
                "Seçim yapıldığı anda diğer sürümün üzerine yazılır ve geri alma butonu yoktur",
                "Hem yerel userdata klasörünü hem de web’deki Remote Storage dosyalarını ayrı klasörlere indirin"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "Seçim Yaptığınız Anda Diğer Sürümün Üzerine Yazılır",
            "message": "Steam Cloud çakışma penceresinde Yerel Dosyalar veya Bulut Dosyaları butonuna bastığınızda Steam diğer kopyayı kalıcı olarak ezer. Şüphe duyduğunuz her durumda pencereye tıklamadan önce yerel kayıt klasörünü ayrı bir dizine kopyalayın."
          }
        },
        {
          "id": "userdata-yedekleme-yolu",
          "heading": "2. Seçim Yapmadan Önce userdata ve Kayıt Dosyalarını Yedekleme Yolu",
          "paragraphs": [
            "Çakışma ekranı açıkken bile Windows Dosya Gezgini’ni açarak hem yerel kayıtlarınızı hem de buluttaki dosyalarınızı bağımsız olarak güvenceye alabilirsiniz. Steam Cloud kullanan oyunların büyük bölümü kayıtlarını Steam kurulum dizini altındaki userdata klasöründe saklar.",
            "Standart Windows dosya yolu C:\\Program Files (x86)\\Steam\\userdata\\<SteamID3>\\<AppID>\\remote klasörüdür. Buradaki ilk sayı dizisi sizin Steam hesap kimliğiniz (tek hesap kullanıyorsanız yalnızca tek bir klasör görürsünüz), ikinci sayı ise oyunun Steam AppID numarasıdır. Oyunun AppID numarasını Steam mağaza sayfası adresinden (örneğin store.steampowered.com/app/1091500/ içindeki sayı) veya Kütüphane > oyuna sağ tık > Özellikler > Güncellemeler sekmesinden anında görebilirsiniz."
          ],
          "bullets": [
            "Alternatif Yerel Kayıt Yolları: Bazı geliştiriciler Steam Cloud kullansa bile kayıtları %USERPROFILE%\\Documents\\My Games\\, %APPDATA% (Roaming) veya %LOCALAPPDATA% klasörlerinde tutar; emin olmak için PCGamingWiki’de ilgili oyunun Save game data location başlığına bakabilirsiniz.",
            "Bulut Dosyalarını Tarayıcıdan İndirme: Tarayıcınızdan store.steampowered.com/account/remotestorage adresine Steam hesabınızla giriş yaparak her oyunun Steam Cloud sunucularında saklanan tüm dosyalarını, boyutlarını ve son yüklenme saatlerini tek tek görebilir ve doğrudan bilgisayarınıza indirebilirsiniz.",
            "Güvenli Yedekleme Kuralı: İlgili <AppID> klasörünü kopyalayıp Masaüstünde OyunAdi-Yerel-Yedek adında yeni bir klasöre yapıştırdıktan sonra çakışma ekranında güvenle ilerleyebilirsiniz."
          ]
        },
        {
          "id": "esitleme-hatasi-ve-onleme",
          "heading": "3. Eşitleme Hatasını Çözme ve Çakışmaları Kalıcı Olarak Önleme",
          "paragraphs": [
            "Kütüphanede oyunun yanında Bulut Durumu: Eşitlenemedi uyarısı görüyorsanız oyunu hemen başlatmak yeni bir çakışma doğurur. Aşağıdaki sırayla eşitlemeyi sağlıklı duruma getirebilirsiniz:"
          ],
          "steps": [
            {
              "title": "Steam’in Çevrimiçi Olduğunu ve Diğer Cihazları Kontrol Edin",
              "description": "Sol üstteki Steam menüsünden çevrimdışı modda olmadığınızı doğrulayın; aynı oyunun başka bir bilgisayar veya Steam Deck üzerinde hâlâ açık ya da uyku modunda beklemediğinden emin olun."
            },
            {
              "title": "Bulut Durumu Simgesinden Yeniden Dene Seçeneğini Kullanın",
              "description": "Oyunun Kütüphane sayfasındaki Bulut Eşitlenemedi yazısının üzerine tıklayıp Tekrar Dene seçeneğiyle eşitlemeyi manuel tetikleyin."
            },
            {
              "title": "Oyunun Steam Cloud Ayarını ve Kotasını İnceleyin",
              "description": "Oyuna sağ tık > Özellikler > Genel altında Steam Cloud kutusunun açık olduğunu ve bulut depolama kotasının dolmadığını kontrol edin. Çok fazla manuel kayıt (örneğin 100’den fazla eski slot) bazı oyunlarda bulut kotasını doldurarak eşitlemeyi kesebilir."
            },
            {
              "title": "Oyun Kapanışında 10 Saniye Bekleme Alışkanlığı Edinin",
              "description": "Oyundan çıktığınız anda bilgisayarı kapatmak veya kapağı örtmek yerine Steam kütüphanesinde Eşitleniyor yazısının Bulut Durumu: Güncel durumuna dönmesini bekleyin."
            }
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Steam Cloud çakışmasında en yeni tarihli dosyayı seçmek her zaman doğru mudur?",
        "answer": "Hayır. Bilgisayarın saat dilimi yanlışsa, oyun yanlışlıkla açılıp boş profil oluşturduysa veya çökme anında dosya bozulduysa en yeni tarihli görünen kayıt gerçekte daha az ilerleme içeriyor olabilir. Her zaman son oynadığınız cihazı ve oturumu esas alın."
      },
      {
        "question": "Yanlış seçeneğe tıkladım, eski kayıt dosyamı geri getirebilir miyim?",
        "answer": "Çoğu durumda Steam seçilmeyen kopyanın üzerine doğrudan yazar. Ancak bazı oyunlar kendi klasörlerinde otomatik yedek (.bak veya önceki slot) dosyaları saklar ve bazen store.steampowered.com/account/remotestorage sayfasında farklı dosya adlarıyla eski slotlar kalmış olabilir; oyunu yeniden kaydetmeden hemen bu klasörleri kontrol edin."
      },
      {
        "question": "Oyunun AppID numarasını ve yerel kayıt klasörünü nasıl bulurum?",
        "answer": "Steam Kütüphanesi’nde oyuna sağ tıklayıp Özellikler > Güncellemeler sekmesine baktığınızda AppID numarası doğrudan görünür. Ardından C:\\Program Files (x86)\\Steam\\userdata\\<HesapKodu>\\<AppID>\\remote klasörüne veya Belgelerim / AppData içindeki oyun klasörüne ulaşabilirsiniz."
      },
      {
        "question": "Steam Cloud’da tutulan dosyaları oyunu açmadan görebilir miyim?",
        "answer": "Evet. Tarayıcıdan store.steampowered.com/account/remotestorage adresine giriş yaptığınızda hesabınızdaki tüm oyunların Steam Cloud dosyalarını, tarihlerini ve boyutlarını görebilir, istediğinizi yedek olarak bilgisayarınıza indirebilirsiniz."
      },
      {
        "question": "Steam Cloud her oyunun kayıt dosyalarını otomatik olarak yedekler mi?",
        "answer": "Hayır. Steam Cloud desteği tamamen geliştiricinin entegrasyonuna bağlıdır. Bazı eski veya bağımsız oyunlar bulut kaydı desteklemez, bazıları ise yalnızca ayar dosyasını değil karakter kaydını ayrı tutar; format öncesi oyunun mağaza ve özellikler sayfasından Cloud desteğini mutlaka doğrulayın."
      }
    ]
  },
  {
    "id": "post-new-20",
    "slug": "windows-depolama-alani-acma-storage-sense-guvenli-temizlik",
    "title": "Windows’ta Depolama Alanı Açma: Storage Sense’i Güvenle Kullanma",
    "description": "Windows 10 ve 11’de büyük dosyaları bulma, Storage Sense ayarlarını inceleme ve yanlışlıkla önemli dosya silmeyi önleme rehberi.",
    "categorySlug": "teknoloji-mobil",
    "authorId": "author-1",
    "publishedAt": "2026-10-22",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "featured": false,
    "trending": false,
    "coverImage": "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Windows",
      "Depolama",
      "Storage Sense",
      "Disk Alanı",
      "Windows 11",
      "Windows.old",
      "DISM"
    ],
    "sources": [
      {
        "title": "Microsoft Support: Windows’ta depolama alanı açma",
        "url": "https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/free-up-drive-space-in-windows"
      },
      {
        "title": "Microsoft Support: Storage Sense ayarları",
        "url": "https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/manage-drive-space-with-storage-sense"
      },
      {
        "title": "Microsoft Learn: WinSxS bileşen deposunu temizleme (DISM)",
        "url": "https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/clean-up-the-winsxs-folder"
      }
    ],
    "content": {
      "lead": "Sistem sürücüsü (C:) dolmaya yaklaştığında Windows güncellemeleri başarısız olur, SSD yazma performansı düşer ve uygulamalar geçici dosya oluşturamadığı için hata vermeye başlar. Ancak yer açma telaşıyla sistem klasörlerini elle silmek işletim sistemini bozabilir. Hangi klasörlerin güvenle temizlenebileceğini, Storage Sense’in doğru yapılandırılmasını ve Windows.old ile WinSxS temizliğinin güvenli yollarını tek rehberde topladık.",
      "sections": [
        {
          "id": "silinebilir-klasorler-tablosu",
          "heading": "1. Windows’ta Güvenle Silinebilir ve Dokunulmaması Gereken Klasörler",
          "paragraphs": [
            "Disk temizliğinde en kritik nokta, geçici önbellek dosyaları ile sistemin veya uygulamaların çalışması için zorunlu çekirdek klasörleri birbirinden ayırmaktır. Aşağıdaki referans tablosu C: sürücüsünde en çok yer kaplayan öğeler için güvenli sınırı net biçimde çizer."
          ],
          "table": {
            "caption": "Windows Sisteminde Silinebilir ve Korunması Gereken Klasörler Tablosu",
            "headers": [
              "Klasör / Dosya",
              "Konum veya Yönetim Aracı",
              "Güvenle Silinir mi?",
              "Açıklama ve Dikkat Edilecek Nokta"
            ],
            "rows": [
              [
                "Kullanıcı ve Sistem Geçici Dosyaları",
                "%TEMP% ve C:\\Windows\\Temp (veya Geçici Dosyalar ekranı)",
                "Evet",
                "Aktif kullanımda olmayan artık kurulum ve önbellek dosyalarıdır; kullanımdakiler atlanır"
              ],
              [
                "Windows Update Temizliği",
                "Ayarlar > Depolama > Geçici Dosyalar",
                "Evet (araç üzerinden)",
                "Kurulumu tamamlanmış eski güncelleme paketlerini güvenle kaldırır"
              ],
              [
                "C:\\Windows.old",
                "Ayarlar > Depolama > Geçici Dosyalar (Önceki Windows yüklemeleri)",
                "Koşullu Evet",
                "Büyük güncelleme sonrası 10 gün saklanır; eski sürüme dönmeyecekseniz 15–30 GB alan açar"
              ],
              [
                "Geri Dönüşüm Kutusu",
                "Masaüstü / Storage Sense",
                "Koşullu Evet",
                "Boşaltmadan önce yanlışlıkla silinmiş önemli belge olmadığını kontrol edin"
              ],
              [
                "C:\\Windows\\WinSxS",
                "Yalnızca DISM komutu ile yönetilir",
                "Elle Asla Silinmez",
                "Windows bileşen deposudur; elle silmek sistemi çökertebilir, yalnızca DISM ile küçültülür"
              ],
              [
                "C:\\ProgramData ve %APPDATA%",
                "Uygulama veri dizinleri",
                "Hayır",
                "Program ayarları, lisans anahtarları, tarayıcı profilleri ve oyun kayıtları burada bulunur"
              ],
              [
                "C:\\Windows\\System32",
                "Çekirdek işletim sistemi dizini",
                "Kesinlikle Hayır",
                "Windows çekirdeği ve sürücü dosyalarını içerir; tek bir dosyanın silinmesi açılışı bozabilir"
              ],
              [
                "hiberfil.sys ve pagefile.sys",
                "C:\\ kök dizini (gizli sistem dosyaları)",
                "Elle Silinmez",
                "Hazırda bekletme ve sanal bellek dosyalarıdır; hazırda bekletme kullanılmıyorsa powercfg /h off ile kapatılır"
              ]
            ]
          }
        },
        {
          "id": "storage-sense-ayari",
          "heading": "2. Storage Sense (Akıllı Depolama) Nasıl Güvenle Yapılandırılır?",
          "paragraphs": [
            "Windows 10 ve Windows 11’deki yerleşik Akıllı Depolama (Storage Sense) özelliği, disk alanı azaldığında veya belirlediğiniz takvimde geçici dosyaları, Geri Dönüşüm Kutusu’ndaki eski öğeleri ve isteğe bağlı olarak OneDrive yerel kopyalarını otomatik temizler. Varsayılan ayarlarda İndirilenler klasörüne dokunmaz; ancak süre seçimi açılırsa belirtilen gün boyunca açılmayan belgeler otomatik silinebileceği için bu ayarı bilinçli kontrol etmeniz gerekir."
          ],
          "steps": [
            {
              "title": "Ayarlar > Sistem > Depolama Ekranından Dağılımı İnceleyin",
              "description": "Önce Yüklü uygulamalar, Geçici dosyalar ve Diğer kategorilerinin kaç GB yer tuttuğunu görün. Windows 11’de Temizleme önerileri sekmesi büyük/kullanılmayan dosya ve uygulamaları tek ekranda toplar."
            },
            {
              "title": "Akıllı Depolama (Storage Sense) Kurallarını Özelleştirin",
              "description": "Akıllı Depolama’ya tıklayın. Otomatik kullanıcı içeriği temizleme sıklığını Disk alanı azaldığında veya Her ay olarak seçin; Geri Dönüşüm Kutusu için 30 gün ayarını belirleyin ve İndirilenler klasörü için Asla seçeneğinin seçili kaldığını doğrulayın."
            },
            {
              "title": "OneDrive Çevrimiçi Dosyalarını Akıllıca Yönetin",
              "description": "OneDrive kullanıyorsanız yalnızca bulutta tutulabilecek eski proje ve arşiv klasörlerinde Yalnızca çevrimiçi seçeneğini etkinleştirerek yerel SSD’de onlarca GB yer açabilirsiniz."
            },
            {
              "title": "İlk Temizliği Elle Tetikleyip Sonucu Doğrulayın",
              "description": "Sayfanın altındaki Akıllı Depolamayı şimdi çalıştır düğmesine basarak açılan alanı kontrol edin; yeterli boşluk sağlandıysa ek müdahaleye gerek kalmaz."
            }
          ]
        },
        {
          "id": "windows-old-ve-winsxs-dism",
          "heading": "3. Windows.old Kaldırma ve WinSxS Klasörünü DISM ile Güvenle Küçültme",
          "paragraphs": [
            "Büyük bir Windows sürüm yükseltmesi (örneğin yıllık özellik güncellemesi) sonrasında C:\\Windows.old klasörü 15 ila 30 GB yer kaplayabilir. Windows bu klasörü önceki sürüme geri dönebilmeniz için 10 gün boyunca tutar ve süre dolduğunda otomatik kaldırır. Yeni sürüm sorunsuz çalışıyorsa 10 günü beklemeden Ayarlar > Sistem > Depolama > Geçici dosyalar > Önceki Windows yüklemeleri kutusunu işaretleyerek güvenle silebilirsiniz; klasörü Dosya Gezgini’nden elle silmeye çalışmak izin hatalarına yol açar.",
            "Uzun süredir kullanılan Windows sistemlerinde bir diğer büyük alan tüketimi C:\\Windows\\WinSxS bileşen deposudur. Bu klasörün gerçek boyutu dosya bağlantıları (hard links) nedeniyle Dosya Gezgini’nde olduğundan daha büyük görünür ve elle silinmesi kesinlikle yasaktır. WinSxS içinde gerçekten temizlenebilir alan olup olmadığını görmek ve güvenle küçültmek için Yönetici olarak açılmış Komut İstemi’nde Microsoft’un resmi DISM komutlarını kullanabilirsiniz:"
          ],
          "bullets": [
            "Bileşen Deposu Analizi: DISM /Online /Cleanup-Image /AnalyzeComponentStore komutunu çalıştırın. Çıktıda Component Store Cleanup Recommended satırı Yes gösteriyorsa temizlik anlamlı yer açacaktır.",
            "Güvenli Bileşen Temizliği: DISM /Online /Cleanup-Image /StartComponentCleanup komutu, yerini yeni sürümlere bırakmış eski güncelleme bileşenlerini işletim sistemine zarar vermeden temizler.",
            "İleri Düzey /ResetBase Notu: Aynı komutun sonuna /ResetBase eklemek daha fazla alan açar ancak mevcut yüklü Windows güncellemelerinin artık kaldırılamamasına neden olur; sistemin tamamen kararlı olduğundan emin değilseniz standart temizlikle yetinin."
          ],
          "callout": {
            "type": "warning",
            "title": "Üçüncü Taraf Kayıt Defteri Temizleyicilerinden Uzak Durun",
            "message": "Windows 10 ve 11’de disk alanı açmak için agresif kayıt defteri temizleyici veya tek tık hızlandırıcı yazılımlara ihtiyaç yoktur. Bu araçlar birkaç megabayt için sistem kararlılığını bozabilir; yerleşik Depolama Ayarları, Disk Temizleme ve DISM en güvenli yöntemlerdir."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "Storage Sense (Akıllı Depolama) İndirilenler klasöründeki dosyalarımı otomatik siler mi?",
        "answer": "Hayır, Microsoft’un varsayılan ayarında İndirilenler klasörü için Asla seçeneği aktiftir. Ancak ayar sayfasında bu klasör için 14, 30 veya 60 gün gibi bir süre seçerseniz belirtilen sürede açılmayan dosyalar otomatik silinir; mutlaka kontrol edin."
      },
      {
        "question": "C:\\Windows.old klasörünü Dosya Gezgini’nden Shift+Delete ile silebilir miyim?",
        "answer": "Önerilmez. Windows.old sistem izinleriyle korunduğu için elle silmeye çalışmak eksik silinmeye ve izin hatalarına yol açar. Bunun yerine Ayarlar > Sistem > Depolama > Geçici dosyalar üzerinden Önceki Windows yüklemeleri seçeneğiyle kaldırın."
      },
      {
        "question": "C:\\Windows\\WinSxS klasörü 15 GB görünüyor, doğrudan silebilir miyim?",
        "answer": "Kesinlikle hayır. WinSxS içindeki dosyaların büyük kısmı System32’ye sabit bağlantılarla (hard link) bağlıdır; elle silmek Windows’un açılmamasına yol açar. Yalnızca Yönetici CMD’de DISM /Online /Cleanup-Image /StartComponentCleanup komutuyla güvenle temizlenebilir."
      },
      {
        "question": "DISM /StartComponentCleanup komutu kişisel dosyalarıma veya programlarıma zarar verir mi?",
        "answer": "Hayır. DISM yalnızca Windows güncellemelerinden kalan ve artık yerini yeni sürümlere bırakmış eski sistem bileşenlerini kaldırır; belgelerinize, fotoğraflarınıza ve kurulu uygulamalarınıza dokunmaz."
      },
      {
        "question": "SSD sürücüde performans için en az ne kadar boş alan bırakılmalıdır?",
        "answer": "Modern NVMe ve SATA SSD’lerin önbellekleme (SLC cache) ve aşınma dengeleme (wear leveling) mekanizmalarının sağlıklı çalışması ile Windows güncellemelerinin sorunsuz inmesi için toplam kapasitenin en az yüzde 15–20’sinin (en az 25–30 GB) boş tutulması önerilir."
      }
    ]
  },
  {
    "id": "post-new-21",
    "slug": "android-telefon-depolama-alani-acma-dosya-temizligi",
    "title": "Android Telefonda Depolama Alanı Açma: Dosyaları Güvenle Temizleme",
    "description": "Android’de yer kaplayan uygulama ve dosyaları bulma, Files by Google önerilerini inceleme ve fotoğraf silmeden önce yedek kontrolü.",
    "categorySlug": "teknoloji-mobil",
    "authorId": "author-3",
    "publishedAt": "2026-10-22",
    "updatedAt": "2026-12-06",
    "readTime": "6 dk",
    "featured": false,
    "trending": false,
    "coverImage": "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Android",
      "Telefon Hafızası",
      "Dosyalar",
      "Files by Google",
      "Depolama",
      "WhatsApp Medya"
    ],
    "sources": [
      {
        "title": "Google Files Yardım: Files by Google ile alan açma",
        "url": "https://support.google.com/files/answer/9848742?hl=tr"
      },
      {
        "title": "Android Yardım: cihazda yer açma",
        "url": "https://support.google.com/android/answer/7431795?hl=tr"
      },
      {
        "title": "Google Fotoğraflar Yardım: Cihazınızda yer açma",
        "url": "https://support.google.com/photos/answer/6128843?hl=tr"
      }
    ],
    "content": {
      "lead": "Android telefonunuzda Depolama Alanı Doluyor uyarısı çıktığında kamera kaydı durabilir, uygulamalar güncellenemez ve sistem belirgin biçimde yavaşlayabilir. Rastgele dosya silip anılarınızı veya sohbet geçmişinizi kaybetmek yerine önbellek ile uygulama verisi arasındaki farkı bilerek, mesajlaşma medyalarını ayıklayarak ve Google Fotoğraflar yedeğini doğrulayarak onlarca gigabayt güvenle açabilirsiniz.",
      "sections": [
        {
          "id": "onbellek-vs-veri-tablosu",
          "heading": "1. Önbellek (Cache) ile Uygulama Verisi (App Data) Arasındaki Fark",
          "paragraphs": [
            "Android Ayarlar > Uygulamalar > [Uygulama Adı] > Depolama ekranında yan yana duran iki seçenek sıkça karıştırılır: Önbelleği temizle ve Verileri / Depolamayı sil. Yanlış düğmeye dokunmak oturumlarınızı, yerel notlarınızı, doğrulayıcı (Authenticator) kodlarınızı veya yedeklenmemiş sohbetlerinizi silebilir. Temizlik yapmadan önce iki seçeneğin etkisini aşağıdaki tablodan netleştirin."
          ],
          "table": {
            "caption": "Android Uygulama Ayarlarında Önbellek Temizle ve Veriyi Sil Karşılaştırması",
            "headers": [
              "Kriter",
              "Önbelleği Temizle (Clear Cache)",
              "Veriyi / Depolamayı Sil (Clear Storage / Data)"
            ],
            "rows": [
              [
                "Neleri Siler?",
                "Küçük resimler, video/akış parçaları ve uygulamanın yeniden üretebileceği geçici dosyalar",
                "Uygulamaya ait tüm yerel veritabanı, ayarlar, indirilen çevrimdışı içerikler ve oturum bilgileri"
              ],
              [
                "Hesap ve Oturum Durumu",
                "Oturumunuz açık kalır, şifre yeniden istenmez",
                "Uygulama ilk kurulduğu ana sıfırlanır; yeniden giriş yapmanız gerekir"
              ],
              [
                "Sohbet, Not ve Oyun Kayıtları",
                "Dokunmaz, tamamen güvende kalır",
                "Buluta yedeklenmemiş tüm yerel sohbet, not ve oyun ilerlemesi kalıcı olarak silinir"
              ],
              [
                "Risk Düzeyi",
                "Çok Düşük (Sosyal medya ve tarayıcılarda güvenle uygulanabilir)",
                "Yüksek (Bankacılık, 2FA/Authenticator, WhatsApp ve not uygulamalarında yedeksiz basmayın)"
              ],
              [
                "Ne Zaman Kullanılmalı?",
                "Instagram, TikTok, YouTube, Chrome gibi uygulamaların önbelleği 500 MB–2 GB’ı aştığında",
                "Uygulama ciddi hata veriyorsa veya bulut yedeği kesinleşmiş bir uygulamayı sıfırlamak istiyorsanız"
              ]
            ]
          }
        },
        {
          "id": "whatsapp-telegram-medya",
          "heading": "2. WhatsApp ve Telegram Medya Şişkinliğini Güvenle Yönetme",
          "paragraphs": [
            "Çoğu Android telefonda depolamayı sessizce dolduran asıl kaynak, yüzlerce grup sohbetinden otomatik indirilen videolar, ses kayıtları ve defalarca iletilmiş görsellerdir. Bu iki uygulamayı kendi yerleşik depolama araçlarından yönetmek hem hızlı hem güvenlidir."
          ],
          "bullets": [
            "WhatsApp Depolamayı Yönet: WhatsApp > Ayarlar > Depolama ve Veriler > Depolamayı Yönet menüsünü açın. Burada 5 MB’tan büyük dosyalar ve Çok kez iletilmiş öğeler ayrı gruplanır; büyük videoları önizleyip topluca silebilir, ayrıca en çok yer kaplayan grup sohbetlerini sırayla temizleyebilirsiniz. Aynı ekranda Medyayı otomatik indir ayarını mobil veri ve Wi-Fi için yalnızca fotoğraflarla sınırlandırmak yeniden şişmeyi önler.",
            "Telegram Önbellek Sınırı: Telegram tüm sohbet ve medyalarını bulut sunucularında saklar; telefonunuzda biriken gigabaytlar yalnızca yerel önbellektir. Telegram > Ayarlar > Veri ve Depolama > Depolama Kullanımı ekranından Telegram Önbelleğini Temizle seçeneğine dokunmak mesajlarınızı silmeden 5–20 GB arası alan açabilir. Aynı menüde Maksimum Önbellek Boyutu değerini 2 GB veya 5 GB olarak sınırlayın ve kullanılmayan medyaları 1 hafta/1 ay sonra otomatik kaldır kuralını açın.",
            "Çevrimdışı Medya ve İndirilenler: Spotify/YouTube Music çevrimdışı listeleri, Netflix/YouTube indirilen videolar ve Google Haritalar çevrimdışı bölgeleri de gigabaytlarca yer tutar; kullanmadığınız indirmeleri ilgili uygulamanın içinden kaldırın."
          ]
        },
        {
          "id": "google-fotograflar-ve-files",
          "heading": "3. Google Fotoğraflar ile Yer Açma ve Files by Google Temizlik Adımları",
          "paragraphs": [
            "Yüksek çözünürlüklü 4K videolar ve seri çekim fotoğraflar telefon hafızasının yarısından fazlasını doldurabilir. Google Fotoğraflar’ın Bu cihazda yer aç özelliği, yalnızca Google hesabınıza tam olarak yedeklenmiş fotoğraf ve videoların cihazdaki yerel kopyasını siler; öğeler Google Fotoğraflar uygulamasında ve photos.google.com adresinde buluttan görüntülenmeye devam eder. Ancak yedekleme kotası doluysa veya bazı klasörler (örneğin WhatsApp Images) yedekleme dışı bırakıldıysa yerel silme öncesi dikkatli olunmalıdır."
          ],
          "steps": [
            {
              "title": "Ayarlar > Depolama’dan En Dolu Kategoriyi Belirleyin",
              "description": "Telefonun Depolama özetinde Videolar, Uygulamalar, Belgeler ve Çöp Kutusu dağılımını kontrol edin. Silinmiş fotoğraf ve videolar galerinin Çöp Kutusu’nda 30 gün boyunca yer kaplamaya devam eder; kesin silmek istedikleriniz için Çöp Kutusu’nu boşaltın."
            },
            {
              "title": "Google Fotoğraflar Yedeğini Doğrulayıp Cihazda Yer Aç’ı Kullanın",
              "description": "Google Fotoğraflar’da sağ üstteki profil simgesine dokunup Yedekleme tamamlandı yazısını gördükten sonra (tercihen tarayıcıdan photos.google.com’a da bakarak) Bu cihazda yer aç seçeneğini çalıştırın."
            },
            {
              "title": "Files by Google Temizle Sekmesini İnceleyin",
              "description": "Files by Google uygulamasında Temizle sekmesine geçerek gereksiz önbellekleri, yinelenen (kopya) dosyaları, bulanık fotoğrafları ve büyük indirilenleri tek tek gözden geçirin; her öneri kartında seçili dosya adlarını kontrol etmeden onaylamayın."
            },
            {
              "title": "Kullanılmayan Uygulamaları Kaldırın veya Arşivleyin",
              "description": "Play Store > Profil > Uygulamaları ve cihazı yönet > Yönet ekranında uygulamaları Boyuta göre veya En az kullanılanlara göre sıralayın; Android’in otomatik uygulama arşivleme özelliği kişisel verilerinizi koruyarak uygulamanın kurulum boyutunu büyük ölçüde azaltır."
            }
          ],
          "callout": {
            "type": "warning",
            "title": "Fotoğraf Silmeden Önce Bulut Yedeğini İkinci Bir Ekrandan Doğrulayın",
            "message": "Yedekleme beklemede olan veya internet kesintisi nedeniyle yüklenmesi yarım kalmış videolar telefondan silindiğinde geri getirilemez. Önemli anılarınızı cihazdan kaldırmadan önce photos.google.com üzerinden yüklendiklerini gözünüzle kontrol edin veya bilgisayara ikinci bir yerel kopya alın."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "Android’de uygulama önbelleğini temizlemek fotoğraflarımı veya mesajlarımı siler mi?",
        "answer": "Hayır. Önbelleği temizle seçeneği yalnızca geçici küçük resimleri ve akış dosyalarını siler; galeri fotoğraflarınıza, hesap oturumlarınıza ve kayıtlı mesajlarınıza dokunmaz. Yalnızca yanındaki Veriyi/Depolamayı sil düğmesine basmamaya dikkat edin."
      },
      {
        "question": "WhatsApp’ta Depolamayı Yönet ekranından sildiğim videolar karşı taraftan da silinir mi?",
        "answer": "Hayır. Bu işlem yalnızca kendi telefonunuzdaki medya kopyasını kaldırarak yerel depolama alanı açar; sohbetin diğer katılımcılarındaki dosyalara veya sizin yazılı mesaj metinlerinize dokunmaz."
      },
      {
        "question": "Telegram önbelleğini temizlersem sohbetlerim ve gönderilen belgeler kaybolur mu?",
        "answer": "Hayır. Telegram normal sohbetleri ve paylaşılan dosyaları bulut sunucularında saklar. Önbelleği temizlediğinizde telefon hafızası anında boşalır; eski bir belge veya videoya yeniden ihtiyaç duyduğunuzda sohbetten tekrar dokunup indirebilirsiniz."
      },
      {
        "question": "Google Fotoğraflar’da Bu cihazda yer aç dediğimde fotoğraflarım tamamen silinir mi?",
        "answer": "Hayır. Yalnızca Google hesabınıza başarıyla yedeklenmiş öğelerin telefon hafızasındaki yerel kopyası kaldırılır; buluttaki kopyalar Google Fotoğraflar içinde kalır. Ancak internet bağlantısı yokken yüksek çözünürlüklü görüntüleme ve video oynatma yapılamaz."
      },
      {
        "question": "Galeriden yüzlerce fotoğraf ve video sildim ama boş alan neden hemen artmadı?",
        "answer": "Android galeri uygulamaları ve Google Fotoğraflar silinen öğeleri yanlışlıkla silme ihtimaline karşı 30 gün (bazı cihazlarda 60 gün) Çöp Kutusu’nda tutar. Alanın hemen açılması için galeri uygulamasının ve Dosyalar uygulamasının Çöp Kutusu bölümünü ayrıca boşaltmanız gerekir."
      }
    ]
  }
];
