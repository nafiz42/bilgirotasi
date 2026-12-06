import { Post } from "@/types";

export const originalPostsA: Post[] = [
  {
    "id": "post-new-1",
    "slug": "kyk-burs-kredi-taahhutname-onayi-nasil-yapilir",
    "title": "KYK Burs ve Kredi Taahhütname Onayı Nasıl Yapılır? (Adım Adım)",
    "description": "KYK burs veya öğrenim kredisi kazanan öğrencilerin e-Devlet üzerinden yapması gereken taahhütname onayı adımları ve dikkat edilmesi gerekenler.",
    "categorySlug": "e-devlet-basvurular",
    "authorId": "author-2",
    "publishedAt": "2026-10-30",
    "updatedAt": "2026-12-06",
    "readTime": "6 dk",
    "featured": true,
    "trending": true,
    "coverImage": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "KYK",
      "Burs",
      "Öğrenim Kredisi",
      "Taahhütname Onayı",
      "e-Devlet",
      "GSB"
    ],
    "sources": [
      {
        "title": "GSB: Burs ve kredi genel bilgileri",
        "url": "https://kygm.gsb.gov.tr/sayfalar/2441/2390/genel-bilgiler.aspx"
      },
      {
        "title": "GSB: Burs ve kredi sıkça sorulan sorular",
        "url": "https://kygm.gsb.gov.tr/Sayfalar/2446/3200/sikca-sorulan-sorular-kredi-burs.aspx"
      }
    ],
    "content": {
      "lead": "Gençlik ve Spor Bakanlığı (GSB) tarafından açıklanan KYK burs ve öğrenim kredisi sonuçlarının ardından, hak kazanan öğrencilerin ödemelerini alabilmeleri için belirtilen süre içinde e-Devlet üzerinden taahhütname onayı vermesi zorunludur. Yaş grubunuza göre onay sürecini, Ziraat Bankası Genç Kart adımlarını ve sık yapılan hataları bu rehberde bulabilirsiniz.",
      "sections": [
        {
          "id": "taahhutname-nedir",
          "heading": "KYK Taahhütname Onayı Nedir ve Neden Zorunludur?",
          "paragraphs": [
            "KYK taahhütnamesi, burs veya öğrenim kredisi almaya hak kazanan öğrencinin Gençlik ve Spor Bakanlığı ile kurduğu resmi yükümlülük sözleşmesidir. Burs kazanan öğrenciler için bu metin; normal öğrenim süresi boyunca başarı kriterlerini koruma, disiplin cezası almama ve başka bir kamu kurumundan burs almama şartlarını içerir. Öğrenim kredisi kazanan öğrenciler içinse mezuniyetten iki yıl sonra başlayacak geri ödeme planını ve yasal koşulları kabul ettiklerini belgeler.",
            "Başvuru sonucunuz olumlu çıksa dahi taahhütnameyi e-Devlet üzerinden onaylamadığınız sürece adınıza banka hesabı tanımlanmaz ve hiçbir ödeme yapılmaz. GSB her dönem onay için kesin bir son gün ve saat (genellikle 23.59) duyurur; bu süre dolduğunda onaylanmayan haklar doğrudan iptal edilir ve sonradan telafi başvurusu yapılmaz."
          ],
          "callout": {
            "type": "warning",
            "title": "Son Saat Yoğunluğuna Dikkat",
            "message": "Taahhütname onayını son günün akşam saatlerine bırakmayın. e-Devlet yoğunluğu veya anne-baba şifre sorunları nedeniyle saat 23.59'u kaçıran öğrencilerin burs veya kredi hakkı o dönem için tamamen yanar."
          }
        },
        {
          "id": "yas-durum-onay-tablosu",
          "heading": "Yaş ve Eğitim Durumuna Göre Taahhütname Onay Süreci",
          "paragraphs": [
            "Taahhütname onayı her öğrenci için tek adımda tamamlanmaz. Özellikle 18 yaşını doldurmamış öğrenciler ile yurt dışında öğrenim gören öğrencilerin izlemesi gereken prosedürler farklılık gösterir. Kendi durumunuza uygun yolu aşağıdaki tablodan kontrol edebilirsiniz:"
          ],
          "table": {
            "caption": "Öğrenci gruplarına göre KYK taahhütname onay yöntemleri",
            "headers": [
              "Öğrenci Grubu",
              "Onay Kanalı",
              "Kimler Onay Vermeli?",
              "Dikkat Edilmesi Gereken Ek Şart"
            ],
            "rows": [
              [
                "18 yaş ve üzeri (reşit) öğrenciler",
                "e-Devlet Kapısı",
                "Yalnızca öğrencinin kendisi",
                "Ziraat Bankası hesap ve Genç Kart teslimat adresi aynı ekranda teyit edilir."
              ],
              [
                "15–18 yaş arası (anne veya babası sağ)",
                "e-Devlet Kapısı (iki aşamalı)",
                "Önce anne veya baba, ardından öğrenci",
                "Veli onayı tamamlanmadan öğrencinin ekranında onay butonu aktif olmaz."
              ],
              [
                "15 yaş altı veya anne-babası bulunmayanlar",
                "Gençlik ve Spor İl Müdürlüğü",
                "Kanuni vasi ve öğrenci birlikte",
                "Vasi kararı, kimlik belgeleri ve GSB duyurusunda istenen evraklarla şahsen başvuru yapılır."
              ],
              [
                "Yurt dışında yükseköğrenim görenler",
                "e-Devlet + Kefaletname (GSB duyurusuna göre)",
                "Öğrenci ve Türkiye'de ikamet eden kefil",
                "Yurt dışı öğrencileri için noter kefaletnamesi ve GSB'ye teslim takvimi ayrıca duyurulur."
              ]
            ]
          }
        },
        {
          "id": "18-yas-ustu-onay",
          "heading": "e-Devlet Üzerinden Adım Adım Taahhütname Onayı",
          "paragraphs": [
            "18 yaşından büyük öğrenciler tek seferde, 15–18 yaş aralığındaki öğrenciler ise veli onayı tamamlandıktan hemen sonra aşağıdaki adımları uygulayarak işlemini bitirebilir:"
          ],
          "steps": [
            {
              "title": "1. Adım: e-Devlet Sistemine Giriş Yapın",
              "description": "turkiye.gov.tr adresine veya e-Devlet Mobil uygulamasına T.C. kimlik numaranız ve şifrenizle giriş yapın. Mobil bankacılık uygulaması üzerinden de e-Devlet'e geçiş yapabilirsiniz."
            },
            {
              "title": "2. Adım: Taahhütname Onay Hizmetini Açın",
              "description": "Arama çubuğuna \"Burs/Öğrenim Kredisi Taahhütname Onayı\" yazın ve Gençlik ve Spor Bakanlığı altındaki resmi hizmete tıklayın."
            },
            {
              "title": "3. Adım: Burs veya Kredi Türünü ve Kişisel Bilgileri Doğrulayın",
              "description": "Ekranda tarafınıza çıkan desteğin \"Burs\" mu yoksa \"Öğrenim Kredisi\" mi olduğunu net biçimde kontrol edin. Okul, bölüm, iletişim ve banka kartı teslimat adresi bilgilerinizi inceleyin."
            },
            {
              "title": "4. Adım: Taahhütname Metnini Okuyup Onaylayın",
              "description": "Metnin tamamını aşağı kaydırarak inceleyin, onay kutucuğunu işaretleyin ve \"Onayla\" butonuna tıklayarak cep telefonunuza gelen doğrulama adımını tamamlayın."
            },
            {
              "title": "5. Adım: Barkodlu Onay Belgesini Arşivleyin",
              "description": "Ekranda \"Taahhütnameniz onaylanmıştır\" ifadesini gördüğünüzde barkodlu PDF belgesini indirip saklayın. Bu belge olası banka veya sistem aksaklıklarında kesin kanıttır."
            }
          ]
        },
        {
          "id": "18-yas-alti-ve-sonrasi",
          "heading": "Onay Sonrası Ziraat Bankası Genç Kart ve İlk Ödeme Süreci",
          "paragraphs": [
            "Taahhütnamenizi onayladığınızda GSB tarafından Ziraat Bankası'na bildirim yapılır ve adınıza otomatik olarak vadesiz hesap ile Bankkart Genç tanımlanır. Halihazırda Ziraat Bankası hesabınız olsa dahi burs/kredi ödemesi KYK için açılan özel hesaba yatırılır; kartınızın dağıtım durumunu Ziraat Bankası SMS bilgilendirmeleri veya Bankkart Genç takip ekranından izleyebilirsiniz.",
            "Ödemeler her ay öğrencinin T.C. kimlik numarasının son hanesine göre belirlenen günlerde (son hanesi 0 olanlar ayın 6'sında, 2 olanlar 7'sinde, 4 olanlar 8'inde, 6 olanlar 9'unda, 8 olanlar 10'unda) hesaba aktarılır. İlk kez burs veya kredi almaya başlayan öğrencilere, onay dönemine bağlı olarak eğitim yılının başından itibaren birikmiş ayların ödemesi ilk ödeme tarihinde toplu olarak yatırılabilir; kesin ödeme günü ve güncel aylık tutar için her dönem GSB'nin resmi duyurularını esas alın."
          ],
          "bullets": [
            "15–18 Yaş Veli Onayı Sırası: Anne veya baba kendi e-Devlet hesabından \"Burs/Öğrenim Kredisi Veli Onayı\" ekranına girip izin verdikten sonra öğrenci kendi hesabından taahhütnameyi onaylamalıdır.",
            "Kredi Çıktıysa Onaylamak Zorunlu Değildir: Yalnızca burs bekleyen ve geri ödemeli öğrenim kredisi kullanmak istemeyen öğrenciler taahhütnameyi onaylamayarak herhangi bir borç yükümlülüğü altına girmeden süreci sonlandırabilir.",
            "Öğrenim Durumu Değişikliği: Yatay geçiş, kayıt dondurma veya mezuniyet gibi durumlarda bilgi akışının aksamaması için YÖKSİS kaydınızın ve iletişim bilgilerinizin güncel olduğundan emin olun."
          ],
          "callout": {
            "type": "tip",
            "title": "Genç Kart Gelmeden Para Çekilebilir mi?",
            "message": "Fiziksel Bankkart Genç kartınız henüz elinize ulaşmasa bile Ziraat Mobil uygulaması üzerinden karekod (QR) ile ATM'den para çekebilir veya Ziraat Bankası şubesinden kimliğinizle işlem yapabilirsiniz."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "Taahhütname onayını kaçırırsam ek süre verilir mi?",
        "answer": "GSB tarafından ilan edilen son gün ve saate kadar onay verilmeyen burs veya kredi hakları iptal edilir. Bakanlık olağanüstü bir durum nedeniyle genel bir ek süre duyurusu yapmadıkça bireysel dilekçeyle yeniden onay hakkı tanınmaz."
      },
      {
        "question": "18 yaşından küçükler kendi e-Devlet hesabından tek başına onay verebilir mi?",
        "answer": "Hayır. 15–18 yaş aralığındaki öğrenciler için önce anne veya babanın kendi e-Devlet hesabından veli onayı vermesi, ardından öğrencinin kendi hesabından taahhütnameyi onaylaması gerekir. 15 yaş altı veya velisi bulunmayan öğrenciler için kanuni vasiyle Gençlik ve Spor İl Müdürlüğüne başvurulur."
      },
      {
        "question": "Öğrenim kredisi taahhütnamesini yanlışlıkla onayladım, iptal edebilir miyim?",
        "answer": "Evet. Ödemeler başlamadan veya aldıktan sonra krediyi devam ettirmek istemezseniz e-Devlet üzerinden \"Burs/Öğrenim Kredisi İptal Başvurusu\" hizmetini kullanarak kredinizi durdurabilirsiniz. Ancak o tarihe kadar hesabınıza yatmış ve çekilmiş tutarlar geri ödeme borcuna dahil edilir."
      },
      {
        "question": "Taahhütname onay ekranında \"Kayıt bulunamadı\" uyarısı alıyorum, neden?",
        "answer": "Bu uyarı genellikle başvuru sonucunuzun olumsuz olması, veli onayının henüz tamamlanmamış olması (18 yaş altı için) veya onay takviminin henüz açılmamış/kapanmış olması nedeniyle çıkar. Önce GSB sonuç ekranından hak sahipliğinizi teyit edin."
      },
      {
        "question": "Burs kazandım ancak ileride derslerimden kalırsam taahhütname kapsamında ne olur?",
        "answer": "GSB yönetmeliğine göre yıllık başarı değerlendirmesinde başarısız sayılan öğrencilerin karşılıksız bursu kesilir ve öğrenim kredisine dönüştürülmez; ancak kayıt dondurma veya sağlık raporu gibi mazeretlerde mevzuat çerçevesinde geçici durdurma işlemleri uygulanabilir."
      }
    ]
  },
  {
    "id": "post-new-2",
    "slug": "instagram-hesap-dondurma-gecici-kapatma-linki",
    "title": "Instagram Hesap Dondurma ve Geçici Kapatma Rehberi (2026)",
    "description": "Instagram hesabınızı silmeden geçici olarak kapatma (dondurma) işlemi nasıl yapılır? Mobil ve masaüstü doğrudan dondurma adımları.",
    "categorySlug": "teknoloji-mobil",
    "authorId": "author-3",
    "publishedAt": "2026-10-29",
    "updatedAt": "2026-12-06",
    "readTime": "6 dk",
    "featured": true,
    "trending": true,
    "coverImage": "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Instagram",
      "Hesap Dondurma",
      "Sosyal Medya",
      "Hesap Kapatma",
      "Mobil"
    ],
    "sources": [
      {
        "title": "Instagram Yardım Merkezi: Hesabı geçici olarak dondurma",
        "url": "https://help.instagram.com/728869160569983"
      },
      {
        "title": "Instagram Yardım Merkezi",
        "url": "https://help.instagram.com/"
      }
    ],
    "content": {
      "lead": "Sınav dönemleri, dijital detoks veya gizlilik ihtiyacı nedeniyle Instagram'a ara vermek istediğinizde hesabınızı tamamen silmek zorunda değilsiniz. Meta Hesaplar Merkezi üzerinden profilinizi, fotoğraflarınızı ve takipçilerinizi koruyarak hesabınızı telefondan veya bilgisayardan dakikalar içinde geçici olarak dondurabilirsiniz.",
      "sections": [
        {
          "id": "dondurma-vs-silme-farki",
          "heading": "Instagram Hesabını Dondurmak ile Kalıcı Silmek Arasındaki Fark",
          "paragraphs": [
            "Kullanıcıların en sık yaptığı hata, yalnızca kısa bir ara vermek isterken yanlışlıkla \"Hesabı Sil\" seçeneğini onaylamaktır. Meta Hesaplar Merkezi her iki işlemi aynı ekranda sunduğu için seçim yapmadan önce ikisi arasındaki temel farkları netleştirmek büyük önem taşır.",
            "Hesabı dondurduğunuzda profiliniz, gönderileriniz, beğenileriniz ve yorumlarınız diğer kullanıcılar için tamamen görünmez olur; ancak verileriniz Instagram sunucularında saklanmaya devam eder. Aşağıdaki tabloda dondurma ve silme arasındaki kritik farkları karşılaştırabilirsiniz:"
          ],
          "table": {
            "caption": "Instagram hesap dondurma ve kalıcı silme karşılaştırması",
            "headers": [
              "Özellik / Etki Alanı",
              "Hesabı Dondurma (Geçici)",
              "Hesabı Silme (Kalıcı)"
            ],
            "rows": [
              [
                "Profil, fotoğraf ve Reels paylaşımları",
                "Gizlenir; yeniden giriş yapıldığında eksiksiz geri gelir",
                "Bekleme süresi dolunca kalıcı olarak silinir"
              ],
              [
                "Takipçi ve takip edilen listesi",
                "Korunur; geri döndüğünüzde kayıp yaşanmaz",
                "Tamamen kaldırılır, geri yüklenemez"
              ],
              [
                "Direkt Mesajlar (DM)",
                "Karşı tarafın gelen kutusunda \"Instagram Kullanıcısı\" adıyla görünmeye devam eder",
                "Sizin tarafınızdan erişilemez; alıcı kopyaları anonimleşir"
              ],
              [
                "Kullanıcı adı hakkı",
                "Hesabınız donduruluyken kullanıcı adınız size özel saklanır",
                "Silme tamamlandığında kullanıcı adı tekrar kullanılamayabilir"
              ],
              [
                "Geri dönüş imkanı",
                "İstediğiniz zaman şifrenizle giriş yaparak anında açabilirsiniz",
                "Yalnızca onay ekranında belirtilen iptal süresi içinde vazgeçilebilir"
              ]
            ]
          }
        },
        {
          "id": "telefondan-dondurma",
          "heading": "Telefondan (iOS ve Android Uygulaması) Instagram Dondurma Adımları",
          "paragraphs": [
            "Eskiden yalnızca mobil tarayıcıdan yapılabilen dondurma işlemi, Meta Hesaplar Merkezi entegrasyonuyla doğrudan Instagram mobil uygulaması içine taşındı. iPhone ve Android cihazlarda şu adımları izleyin:"
          ],
          "steps": [
            {
              "title": "1. Adım: Profil ve Ayarlar Menüsünü Açın",
              "description": "Instagram uygulamasını açıp sağ alttaki profil fotoğrafınıza dokunun, ardından sağ üst köşedeki üç çizgi (Menü) simgesine basın."
            },
            {
              "title": "2. Adım: Meta Hesaplar Merkezi'ne Girin",
              "description": "Ayarlar ve Hareketler sayfasının en üstünde yer alan \"Hesaplar Merkezi\" (Accounts Center) kutusuna dokunun."
            },
            {
              "title": "3. Adım: Kişisel Detaylar Bölümüne Geçin",
              "description": "Hesap Ayarları başlığı altında bulunan \"Kişisel Detaylar\" seçeneğine, ardından \"Hesap Sahipliği ve Kontrolü\" sekmesine dokunun."
            },
            {
              "title": "4. Adım: Dondurma veya Silme Ekranını Seçin",
              "description": "\"Dondurma veya Silme\" menüsüne girip bağlı profiller arasından kapatmak istediğiniz Instagram hesabını seçin."
            },
            {
              "title": "5. Adım: \"Hesabı Dondur\" Seçeneğini İşaretleyin",
              "description": "Varsayılan olarak işaretli olan \"Hesabı Dondur\" seçeneğinin seçili olduğundan emin olun (Silme seçeneğine geçmeyin) ve \"Devam\" butonuna basın."
            },
            {
              "title": "6. Adım: Şifre ve Neden Onayını Tamamlayın",
              "description": "Güvenlik için hesap şifrenizi girin, kısa bir ara verme nedeni seçin ve \"Hesabı Dondur\" onayına dokunun. İşlem tamamlandığında oturumunuz otomatik kapanır."
            }
          ]
        },
        {
          "id": "bilgisayardan-dondurma",
          "heading": "Bilgisayardan (Web Tarayıcısı ile) Hesap Dondurma",
          "paragraphs": [
            "Telefonunuzda uygulamayı sildiyseniz veya uygulama içi menülerde hata alıyorsanız masaüstü tarayıcı üzerinden doğrudan Hesaplar Merkezi'ne ulaşarak işlemi tamamlayabilirsiniz. Bilgisayarda instagram.com adresinden giriş yaptıktan sonra sol alttaki \"Daha Fazla\" > \"Ayarlar\" > \"Hesaplar Merkezi\" yolunu izleyin ve aynı \"Kişisel Detaylar > Hesap Sahipliği ve Kontrolü > Dondurma veya Silme\" ekranından dondurma onayını verin.",
            "Hesabınızı Facebook üzerinden oluşturduysanız veya ayrı bir Instagram şifresi belirlemediyseniz sistem şifre ekranında hata verebilir. Bu durumda önce \"Şifre ve Güvenlik > Şifreyi Değiştir\" adımından e-posta adresinize sıfırlama bağlantısı göndererek Instagram hesabınıza bağımsız bir parola tanımlayın."
          ],
          "callout": {
            "type": "tip",
            "title": "Haftalık Dondurma Sınırı ve Yeniden Açma",
            "message": "Instagram güvenlik politikası gereği hesaplar genellikle haftada yalnızca bir kez dondurulabilir; güncel kısıtlama ekranda belirtilir. Dondurma sonrası tekrar giriş yaparsanız hesabınız anında açılır ancak birkaç saat içinde yeniden dondurmak istediğinizde sistem bekleme süresi uygulayabilir."
          }
        },
        {
          "id": "dondurma-oncesi-ve-silme",
          "heading": "Dondurma veya Kalıcı Silme Öncesinde Dikkat Edilmesi Gerekenler",
          "paragraphs": [
            "Hesabınızı uzun süre dondurmayı planlıyorsanız ya da kalıcı silme kararı verdiyseniz işlem öncesinde güvenlik ve veri yedeği önlemlerini almanız gerekir. İki faktörlü kimlik doğrulama (2FA) kullanıyorsanız kurtarma kodlarınızı not edin ve hesabınıza bağlı e-posta ile telefon numarasının güncel olduğundan emin olun; aksi halde geri dönmek istediğinizde giriş doğrulamasını geçmekte zorlanabilirsiniz.",
            "Kalıcı silme işleminden önce fotoğraf, hikaye arşivi ve mesajlarınızı saklamak için Hesaplar Merkezi içindeki \"Bilgilerin ve İzinlerin > Bilgilerini İndir veya Aktar\" aracını kullanarak verilerinizin bir kopyasını alın. Silme talebi oluşturduğunuzda Instagram ekranda belirli bir bekleme süresi (genellikle 30 gün) gösterir; bu süre dolmadan tekrar giriş yapıp silme talebini iptal etmezseniz veriler geri döndürülemez biçimde silinir."
          ],
          "bullets": [
            "Bağlı Meta Profilleri: Instagram hesabınızı dondurmanız aynı Hesaplar Merkezi'ne bağlı Facebook hesabınızı etkilemez; yalnızca seçtiğiniz profil kapanır.",
            "Threads Profili: Instagram'a bağlı bir Threads hesabınız varsa Instagram dondurulduğunda Threads profiliniz de geçici olarak erişime kapanır.",
            "Mesaj Gizliliği: Dondurma işlemi daha önce başkalarına gönderdiğiniz DM mesajlarını onların telefonundan silmez; kaldırmak istediğiniz hassas mesajlar varsa dondurmadan önce \"Gönderimi Geri Al\" işlemini yapın."
          ],
          "callout": {
            "type": "warning",
            "title": "Kalıcı Silme Geri Alınamaz",
            "message": "Onay ekranında \"Hesabı Sil\" yerine \"Hesabı Dondur\" seçeneğinin işaretli olduğunu iki kez kontrol edin. Silme süresi tamamlandıktan sonra Instagram destek ekibi dahi hesabı geri getiremez."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "Dondurulan Instagram hesabı ne zaman ve nasıl açılır?",
        "answer": "Hesabınızı dondurduktan sonra belirli bir süre beklemek zorunda değilsiniz (sistemin işlemi tamamlaması için birkaç saat beklenmesi önerilir). Kullanıcı adınız ve şifrenizle tekrar giriş yaptığınız anda dondurma iptal olur ve profiliniz kaldığı yerden aktifleşir."
      },
      {
        "question": "Instagram hesabını dondurunca takipçilerim veya beğenilerim gider mi?",
        "answer": "Hayır. Hesabınız donduruluyken profiliniz ve geçmiş beğenileriniz diğer kullanıcılara görünmez; ancak tekrar giriş yaptığınızda takipçileriniz, gönderileriniz, öne çıkan hikayeleriniz ve arşiviniz eksiksiz şekilde geri yüklenir."
      },
      {
        "question": "Instagram hesabını üst üste kaç kez dondurabilirim?",
        "answer": "Instagram kurallarına göre bir hesabı genellikle haftada en fazla bir kez dondurabilirsiniz. Hesabı yeni açtıysanız yeniden dondurmak için ekranda belirtilen bekleme süresinin (çoğunlukla 7 gün) dolması gerekir."
      },
      {
        "question": "Hesabım donduruluyken kullanıcı adımı başkası alabilir mi?",
        "answer": "Hayır. Geçici dondurma süresince kullanıcı adınız hesabınıza bağlı kalır ve başka kullanıcılar tarafından tescil edilemez. Bu risk yalnızca hesabın kalıcı olarak silinmesi durumunda ortaya çıkar."
      },
      {
        "question": "Hesabımı dondurduğumda başkaları bana DM gönderebilir mi?",
        "answer": "Profiliniz gizlendiği için yeni mesaj veya etiketleme yapılamaz. Daha önce yazıştığınız kişilerin sohbet ekranında profil adınız \"Instagram Kullanıcısı\" olarak görünür ve mesaj gönderme alanı devre dışı kalır."
      }
    ]
  },
  {
    "id": "post-new-3",
    "slug": "valorant-van-1067-ve-tpm-2-0-hatasi-kesin-cozumu",
    "title": "Valorant VAN 1067 Hatası Kesin Çözümü (Windows 11 TPM 2.0 ve Secure Boot - 2026)",
    "description": "Valorant açılırken ortaya çıkan VAN 1067 hatası nasıl çözülür? BIOS üzerinden TPM 2.0 ve Secure Boot ayarlarını açma, vgc servisi ve kesin çözüm adımları.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-27",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "featured": true,
    "trending": true,
    "coverImage": "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Valorant",
      "van 1067 hatası",
      "van 1067",
      "TPM 2.0",
      "Secure Boot",
      "Vanguard",
      "Hata Çözümü"
    ],
    "sources": [
      {
        "title": "Riot Games VALORANT Destek",
        "url": "https://support-valorant.riotgames.com/hc/tr"
      },
      {
        "title": "Microsoft: Windows sürücü güncellemeleri",
        "url": "https://support.microsoft.com/en-us/windows/hardware/drivers/automatically-get-recommended-and-updated-hardware-drivers"
      }
    ],
    "content": {
      "lead": "Valorant açılışında veya maç ortasında karşılaşılan VAN 1067 hatası, Riot Vanguard'ın sistem bütünlüğü doğrulamasını geçemediğini gösterir. Sorun çoğunlukla BIOS'ta kapalı olan TPM 2.0 ve Secure Boot ayarlarından, durmuş vgc hizmetinden ya da çakışan sürücülerden kaynaklanır. BIOS'a girmeden önce yapmanız gereken teşhislerden anakart bazlı tam ayar tablosuna kadar tüm çözüm adımlarını aşağıda bulabilirsiniz.",
      "sections": [
        {
          "id": "van-1067-neden-olur",
          "heading": "1. VAN 1067 Hatası Neden Olur? BIOS Öncesi msinfo32 ve tpm.msc Teşhisi",
          "paragraphs": [
            "Riot Vanguard, çekirdek düzeyinde çalışan bir hile önleme sistemidir (vgk.sys çekirdek sürücüsü ve vgc arka plan servisi). Özellikle Windows 11 sistemlerde (ve son dönemde sıkılaştırılan Windows 10 kurulumlarında) Vanguard, işletim sisteminin güvenilir bir önyükleme zinciriyle başladığını kanıtlamak için donanım/yazılım tabanlı TPM 2.0 (Trusted Platform Module) ve UEFI Secure Boot (Güvenli Önyükleme) özelliklerinin aktif olmasını şart koşar.",
            "BIOS ayarlarına dokunmadan önce bilgisayarınızda tam olarak hangi bileşenin eksik olduğunu 30 saniyede tespit edebilirsiniz. Bu ön kontrol, yanlış ayarı kurcalamanızı ve önyükleme sorunları yaşamanızı önler:"
          ],
          "steps": [
            {
              "title": "1. Adım: msinfo32 ile UEFI ve Secure Boot Durumunu Kontrol Edin",
              "description": "Windows + R tuşlarına basın, msinfo32 yazıp Enter'a basın. Sağ listede \"BIOS Modu\" satırının \"UEFI\" ve \"Güvenli Önyükleme Durumu\" satırının \"Açık\" olması gerekir. Eğer \"Eski\" (Legacy) veya \"Kapalı / Desteklenmiyor\" yazıyorsa BIOS değişikliği gereklidir."
            },
            {
              "title": "2. Adım: tpm.msc ile TPM 2.0 Sürümünü Doğrulayın",
              "description": "Tekrar Windows + R tuşlarına basıp tpm.msc yazın. Açılan pencerede Durum kısmında \"TPM kullanılmaya hazır\" ve sağ alttaki \"Belirtim Sürümü\" alanında \"2.0\" yazmalıdır. \"Uyumlu TPM bulunamıyor\" uyarısı alıyorsanız BIOS'tan Intel PTT veya AMD fTPM etkinleştirilmelidir."
            },
            {
              "title": "3. Adım: Çekirdek Yalıtım (Bellek Bütünlüğü) Kontrolü Yapın",
              "description": "Windows Güvenliği > Cihaz Güvenliği > Çekirdek Yalıtım Ayrıntıları bölümüne bakın. Vanguard bazı sistemlerde HVCI (Bellek Bütünlüğü) doğrulaması da isteyebilir; uyumsuz eski bir sürücü nedeniyle kapalıysa ilgili sürücüyü güncellemeniz gerekir."
            }
          ],
          "callout": {
            "type": "warning",
            "title": "MBR vs GPT Disk Uyarısı: CSM Kapatmadan Önce Mutlaka Kontrol Edin!",
            "message": "msinfo32 ekranında \"BIOS Modu: Eski (Legacy)\" görünüyorsa işletim sisteminiz büyük ihtimalle MBR bölümleme stiline kuruludur. Bu durumda doğrudan CSM'i kapatıp Secure Boot açarsanız Windows önyüklenemez ve bilgisayar sürekli BIOS'a döner. Önce önemli dosyalarınızı yedekleyin, Yönetici Komut İstemi'nde \"mbr2gpt /validate /allowFullOS\" komutuyla uygunluğu doğrulayıp \"mbr2gpt /convert /allowFullOS\" ile diski GPT'ye dönüştürün; ancak bundan sonra BIOS'ta UEFI ve Secure Boot'u açın."
          }
        },
        {
          "id": "bios-tpm-secureboot",
          "heading": "2. Anakart ve Laptop Markasına Göre BIOS TPM 2.0 ve Secure Boot Tablosu",
          "paragraphs": [
            "BIOS menü isimleri anakart ve dizüstü bilgisayar üreticisine göre değişir. Hızlı başlatma (Fast Boot) nedeniyle açılışta tuş yakalayamıyorsanız, Windows'ta Shift tuşuna basılı tutarak Başlat > Yeniden Başlat'a tıklayın ve Sorun Gider > Gelişmiş Seçenekler > UEFI Donanım Yazılımı Ayarları > Yeniden Başlat yolunu kullanarak doğrudan BIOS'a geçin.",
            "BIOS içine girdikten sonra aşağıdaki markaya özel yolları izleyerek hem TPM 2.0 (Intel için PTT, AMD için fTPM) hem de Secure Boot ayarlarını aktif hale getirin:"
          ],
          "table": {
            "caption": "Anakart ve laptop markalarına göre BIOS giriş tuşu, TPM 2.0 ve Secure Boot ayar yolları",
            "headers": [
              "Marka",
              "BIOS Tuşu",
              "TPM 2.0 Ayarı (Intel / AMD)",
              "Secure Boot Ayarı"
            ],
            "rows": [
              [
                "ASUS",
                "F2 veya DEL",
                "Advanced > PCH-FW Configuration (Intel PTT: Enabled) / AMD fTPM Configuration (Firmware TPM)",
                "Boot > Secure Boot > OS Type: Windows UEFI Mode (gerekirse Key Management > Install Default Secure Boot Keys)"
              ],
              [
                "MSI",
                "DEL (Laptop: DEL / F2)",
                "Settings > Security > Trusted Computing > Security Device Support: Enabled (PTT veya AMD fTPM)",
                "Settings > Advanced > Windows OS Configuration > BIOS UEFI/CSM Mode: UEFI > Secure Boot: Enabled (Mode: Standard)"
              ],
              [
                "Gigabyte",
                "DEL (Laptop: F2)",
                "Settings > Miscellaneous / Peripherals > Intel Platform Trust Technology (PTT) / AMD CPU fTPM: Enabled",
                "Boot > CSM Support: Disabled > Secure Boot: Enabled (Aktif olmazsa Mode: Custom > Restore Factory Keys > Standard)"
              ],
              [
                "ASRock",
                "F2 veya DEL",
                "Security > Intel Platform Trust Technology / Advanced > CPU Configuration > AMD fTPM Switch: Enabled",
                "Security > Secure Boot: Enabled (CSM: Disabled; gerekirse Install Default Secure Boot Keys)"
              ],
              [
                "Lenovo",
                "F2 / Fn+F2 (ThinkPad: F1)",
                "Security > Security Chip (Intel PTT) veya AMD Platform Security Processor (PSP): Enabled",
                "Security > Secure Boot: Enabled (Reset to Setup Mode kapalı, gerekirse Restore Factory Keys)"
              ],
              [
                "HP",
                "F10 (veya ESC > F10)",
                "Security > TPM Device: Available ve TPM State: Enabled",
                "Boot Options / Security > Legacy Support: Disabled ve Secure Boot: Enabled"
              ],
              [
                "Acer",
                "F2",
                "Security > TPM / PTT / fTPM: Enabled (bazı modellerde ayarın açılması için önce Supervisor Password tanımlanır)",
                "Boot > Boot Mode: UEFI ve Secure Boot: Enabled (gerekirse Erase/Restore Secure Boot to Factory Default)"
              ]
            ]
          },
          "callout": {
            "type": "tip",
            "title": "Secure Boot BIOS'ta Açık Ama Windows'ta Kapalı Görünüyorsa",
            "message": "Özellikle Gigabyte ve MSI anakartlarda Secure Boot \"Enabled\" görünse de hemen altında \"Not Active\" yazabilir. Bu durumda Secure Boot Mode'u Custom yapıp \"Restore Factory Keys\" (veya Install Default Secure Boot Keys) seçeneğini çalıştırın, ardından tekrar Standard yapıp F10 ile kaydederek çıkın."
          }
        },
        {
          "id": "vgc-hizmeti-ayari",
          "heading": "3. VGC Hizmetini Otomatik Yapma ve Çakışan Yazılımları Eleme",
          "paragraphs": [
            "msinfo32 ve tpm.msc kontrolleri eksiksiz olmasına rağmen VAN 1067 hatası sürüyorsa sorun neredeyse kesin olarak durdurulmuş vgc servisinden veya arka planda Vanguard sürücüsüyle çakışan bir yazılımdan kaynaklanır.",
            "Önce Windows Hizmetler ekranından vgc servisinin başlangıç türünü düzeltin ve olası üçüncü taraf yazılım çakışmalarını eleyin:"
          ],
          "steps": [
            {
              "title": "1. Adım: vgc Hizmetini Otomatik Yapın ve Başlatın",
              "description": "Windows + R > services.msc yazın. Listeden \"vgc\" hizmetini bulup sağ tıklayın > Özellikler. Başlangıç türünü \"Otomatik\" seçin, Uygula'ya basın, ardından \"Başlat\" butonuna tıklayıp Tamam diyerek kapatın."
            },
            {
              "title": "2. Adım: Çakışan Arka Plan Yazılımlarını Geçici Kapatın",
              "description": "Eski sürüm RGB kontrol yazılımları (RGB Fusion, MSI Dragon Center, eski Armoury Crate modülleri), bazı sanal ağ/VPN sürücüleri veya üçüncü taraf antivirüs korumaları Vanguard ile çakışarak VAN 1067 tetikleyebilir. Test amacıyla bunları kapatıp Riot klasörünü güvenlik istisnasına ekleyin."
            }
          ]
        },
        {
          "id": "temiz-vanguard-kurulumu",
          "heading": "4. Riot Vanguard Temiz Kaldırma ve Sıfırdan Kurulum Adımları",
          "paragraphs": [
            "vgc hizmetini başlatırken \"Hata 1: Yanlış işlev\" uyarısı alıyorsanız veya servis oyun açılır açılmaz tekrar duruyorsa mevcut Vanguard dosyaları bozulmuştur. Standart kaldırma yerine kayıtlarıyla birlikte sıfırdan temiz kurulum yapın:"
          ],
          "steps": [
            {
              "title": "1. Adım: Vanguard'ı Kayıtlarıyla Birlikte Kaldırın",
              "description": "Sistem tepsisindeki Vanguard simgesine sağ tıklayıp \"Exit Vanguard\" deyin. Ayarlar > Uygulamalar > Yüklü Uygulamalar bölümünden Riot Vanguard'ı kaldırın. Ardından Yönetici Komut İstemi'ni açıp sırasıyla \"sc delete vgc\" ve \"sc delete vgk\" komutlarını çalıştırın ve C:\\Program Files\\Riot Vanguard klasörü duruyorsa silin."
            },
            {
              "title": "2. Adım: Bilgisayarı Yeniden Başlatıp Sıfırdan Kurun",
              "description": "Bilgisayarı mutlaka yeniden başlatın (kapatıp açmak yerine Yeniden Başlat). Riot İstemcisi'ni yönetici olarak açın; Vanguard'ı temiz biçimde kurduktan sonra istenecek ikinci yeniden başlatmayı tamamlayıp Valorant'a girin."
            }
          ],
          "callout": {
            "type": "info",
            "title": "USB Ses Aygıtı ve Bluetooth Çakışması",
            "message": "Nadir durumlarda Bluetooth adaptörleri veya bozuk sürücülü harici USB ses kartları da Vanguard başlatma sırasında VAN 1067 oluşturabilir. Tüm BIOS ve servis adımlarına rağmen hata sürüyorsa gereksiz USB aygıtlarını çıkarıp ve anakart BIOS'unu son kararlı sürüme güncelleyerek tekrar test edin."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "Windows 10 kullanırken de TPM 2.0 ve Secure Boot şart mı?",
        "answer": "Riot Vanguard başlangıçta bu zorunluluğu yalnızca Windows 11 için uygulasa da güncel güvenlik yamalarıyla birlikte bazı Windows 10 hesaplarında ve sistem yapılandırmalarında da TPM 2.0, Secure Boot veya HVCI (Bellek Bütünlüğü) denetimi talep edebilmektedir. Sorunsuz erişim için destekleyen tüm sistemlerde açık tutulması önerilir."
      },
      {
        "question": "BIOS'ta Secure Boot Enabled yaptım ama msinfo32 ekranında hâlâ Kapalı görünüyor, neden?",
        "answer": "Secure Boot etkinleştirildiğinde platform anahtarları (PK) yüklenmemişse özellik \"Not Active\" modunda kalır. BIOS'ta CSM Support'un kapalı (Disabled) olduğundan emin olun, Secure Boot bölümünde \"Restore Factory Keys\" veya \"Install Default Secure Boot Keys\" işlemini yapıp ayarları F10 ile kaydedin."
      },
      {
        "question": "CSM kapatıp Secure Boot açınca bilgisayar Windows'a girmiyor, ne yapmalıyım?",
        "answer": "Windows kurulu diskiniz MBR formatında olduğu için UEFI modunda önyüklenememiştir. BIOS'a geri dönüp Secure Boot'u geçici kapatıp CSM'i yeniden açarak Windows'a ulaşın. Ardından verilerinizi yedekleyip \"mbr2gpt /convert /allowFullOS\" komutuyla diski GPT'ye dönüştürdükten sonra tekrar UEFI + Secure Boot açabilirsiniz."
      },
      {
        "question": "vgc servisini başlatırken \"Hata 1: Yanlış işlev\" uyarısı alıyorum, çözümü nedir?",
        "answer": "Bu hata genellikle çekirdek sürücüsü vgk'nin önyüklemede yüklenemediğini (TPM/Secure Boot eksikliği veya bozuk Vanguard kurulumu) gösterir. BIOS ayarlarını msinfo32/tpm.msc ile doğrulayın, ardından Vanguard'ı tamamen kaldırıp bilgisayarınızı yeniden başlatarak temiz kurulum yapın."
      },
      {
        "question": "Anakartım çok eski ve TPM 2.0 desteği yoksa VAN 1067 hatasını aşabilir miyim?",
        "answer": "TPM 2.0 donanım/firmware desteği bulunmayan eski anakartlarda Windows 11 kurulumu yapılsa dahi Vanguard güvenlik doğrulamasından geçemez. Anakart üreticinizin harici TPM 2.0 modül başlığı (header) veya BIOS fTPM güncellemesi sunup sunmadığını kontrol edin; destek yoksa Windows 11 üzerinde VAN 1067 hatası kalıcı olarak çözülemez."
      }
    ]
  },
  {
    "id": "post-new-4",
    "slug": "e-devlet-ikametgah-belgesi-nasil-alinir",
    "title": "e-Devlet İkametgah (Yerleşim Yeri) Belgesi Alma ve Barkodlu PDF İndirme (2026)",
    "description": "e-Devlet üzerinden yerleşim yeri (ikametgah) belgesi nasıl alınır? Barkodlu belge çıkarma, kurum tipi seçimi ve ikametgah barkod numarası doğrulama adımları.",
    "categorySlug": "e-devlet-basvurular",
    "authorId": "author-2",
    "publishedAt": "2026-10-25",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "featured": true,
    "trending": true,
    "coverImage": "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "e-Devlet",
      "e devlet ikametgah",
      "yerleşim yeri belgesi e devlet",
      "ikametgah barkod numarası nedir",
      "İkametgah Belgesi",
      "Barkodlu Belge",
      "NVİ"
    ],
    "sources": [
      {
        "title": "NVİ: Nüfus kayıt örneği ve yerleşim yeri belgeleri",
        "url": "https://www.nvi.gov.tr/nufus-kayit-ornegi-verilmesi"
      },
      {
        "title": "NVİ: e-Doğrulamalar",
        "url": "https://nvi.gov.tr/e-dogrulamalar"
      },
      {
        "title": "e-Devlet Kapısı: Belge Doğrulama",
        "url": "https://www.turkiye.gov.tr/belge-dogrulama"
      }
    ],
    "content": {
      "lead": "İşe giriş, okul kaydı, banka işlemleri veya resmi başvurular için gerekli olan ikametgah (yerleşim yeri) belgesini muhtarlığa ya da nüfus müdürlüğüne gitmeden e-Devlet Kapısı üzerinden saniyeler içinde ve tamamen ücretsiz olarak alabilirsiniz. Bu rehberde kurum tipi seçimini, barkod numarası doğrulama yöntemini, eş/çocuk için belge çıkarmayı ve muhtarlık farkını adım adım açıklıyoruz.",
      "sections": [
        {
          "id": "adim-adim-ikametgah-alma",
          "heading": "1. Adım Adım e-Devlet Yerleşim Yeri (İkametgah) Belgesi Alma",
          "paragraphs": [
            "Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü (NVİ) veritabanına bağlı olan e-Devlet Kapısı, adres kayıt sistemindeki (AKS) güncel kaydınız üzerinden karekodlu ve barkodlu resmi PDF üretir. Belgeyi oluşturmak için aşağıdaki adımları takip edin:"
          ],
          "steps": [
            {
              "title": "1. Adım: e-Devlet Kapısına Giriş Yapın",
              "description": "turkiye.gov.tr adresine veya e-Devlet Mobil uygulamasına T.C. kimlik numaranız ve şifrenizle (ya da internet bankacılığı üzerinden) giriş yapın."
            },
            {
              "title": "2. Adım: NVİ Hizmetini Açın",
              "description": "Arama çubuğuna \"Yerleşim Yeri (İkametgah) ve Diğer Adres Belgesi Sorgulama\" yazın ve Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü altındaki hizmete tıklayın."
            },
            {
              "title": "3. Adım: Bilgilendirme Metnini Onaylayın",
              "description": "Belgenin kullanım koşulları ve günlük oluşturma limitine dair bilgilendirme yazısını okuyup \"Yukarıdaki bilgilendirme yazısını okudum ve kabul ediyorum\" kutucuğunu işaretleyin, ardından \"Devam Et\" deyin."
            },
            {
              "title": "4. Adım: Belgenin Kimin İçin Alınacağını Seçin",
              "description": "Kendi belgeniz için \"Kendisi\", aynı nüfus kaydındaki eşiniz veya 18 yaşından küçük çocuğunuz için \"Eşi / Çocuğu\" seçeneğini işaretleyip ilgili kişiyi seçin."
            },
            {
              "title": "5. Adım: Belgenin Neden Verileceğini Belirleyin",
              "description": "\"Kurum Talebi\", \"Kişi Talebi\" veya \"Kuruma İbraz\" seçeneklerinden başvuru amacınıza uygun olanı seçin. \"Kuruma İbraz\" seçtiğinizde açılan kutuya belgeyi vereceğiniz kurumun adını eksiksiz yazın."
            },
            {
              "title": "6. Adım: Barkodlu PDF Dosyasını İndirin",
              "description": "\"Sorgula\" butonuna bastığınızda ekranda barkodlu belge önizlemesi açılır. Sağ üstteki \"Dosyayı İndir\" düğmesiyle PDF olarak kaydedin veya doğrudan e-posta/yazıcı üzerinden paylaşın."
            }
          ]
        },
        {
          "id": "kurum-tipi-secimi-tablosu",
          "heading": "2. \"Belgenin Neden Verileceği\" Kurum Tipi Seçim Tablosu",
          "paragraphs": [
            "Kullanıcıların ikametgah belgesi alırken en çok tereddüt ettiği aşama, \"Belgenin Neden Verileceği\" menüsünde hangi seçeneğin işaretleneceğidir. Seçiminiz belgenin üzerine doğrudan yazıldığı için, belgeyi teslim edeceğiniz kurumun beklentisine uygun seçimi aşağıdaki tablodan belirleyebilirsiniz:"
          ],
          "table": {
            "caption": "e-Devlet ikametgah belgesinde 'Belgenin Neden Verileceği' seçenekleri",
            "headers": [
              "Seçenek",
              "Kurum Adı Yazılır mı?",
              "Ne Zaman Tercih Edilmeli?",
              "Yaygın Kullanım Örnekleri"
            ],
            "rows": [
              [
                "Kuruma İbraz",
                "Evet (serbest metin alanına yazılır)",
                "Belgeyi belirli bir özel şirkete, bankaya, okula veya kuruluşa teslim edeceğinizde",
                "İşe giriş özlük dosyası, banka kredi/hesap başvurusu, GSM/internet aboneliği, özel kurs veya yurt kaydı"
              ],
              [
                "Kurum Talebi",
                "Seçilen/talep eden resmi merci belirtilir",
                "Bir kamu kurumu, belediye, noter veya adli merci tarafından resmen istendiğinde",
                "Devlet okulu nakil/kayıt işlemleri, belediye destek başvuruları, askerlik veya resmi kurum dosyaları"
              ],
              [
                "Kişi Talebi",
                "Hayır",
                "Belgeyi yalnızca kendi kaydınızı kontrol etmek veya henüz teslim edilecek yer netleşmeden arşivlemek için",
                "Kişisel adres teyidi, ön hazırlık, dijital arşivde bulundurma"
              ]
            ]
          },
          "callout": {
            "type": "tip",
            "title": "Kurum Adını Yazarken Dikkat",
            "message": "Aynı gün içinde oluşturulabilecek barkodlu ikametgah belgesi sayısı sistem tarafından sınırlandırılabilir. \"Kuruma İbraz\" alanına şirket veya okul adını yazmadan önce yazım hatası olmadığından emin olun; belgeyi sonradan düzenlemek yerine yeni belge üretmeniz gerekir."
          }
        },
        {
          "id": "ikametgah-barkod-numarasi-dogrulama",
          "heading": "3. İkametgah Barkod Numarası Nedir ve Nasıl Doğrulanır?",
          "paragraphs": [
            "İkametgah barkod numarası, e-Devlet üzerinden üretilen PDF belgenin sağ üst veya barkod alt kısmında yer alan, harf ve rakamlardan oluşan benzersiz NVİ doğrulama kodudur (örneğin NVİ ile başlayan alfasayısal dizi). Bu kod ve belgedeki karekod (QR), belgenin üzerinde herhangi bir tahrifat yapılmadığını ve belgenin gerçekten Nüfus ve Vatandaşlık İşleri kayıtlarından üretildiğini kanıtlar.",
            "Belgeyi teslim ettiğiniz işveren, okul veya kamu kurumu, belgenin gerçekliğini ıslak imzaya ihtiyaç duymadan saniyeler içinde denetleyebilir. Doğrulama işlemi iki resmi kanaldan yapılır: Web tarayıcısında turkiye.gov.tr/belge-dogrulama (\"e-Devlet Kapısı Belge Doğrulama\") ya da nvi.gov.tr/e-dogrulamalar sayfasına girilerek \"Barkod Numarası\" ve belge sahibinin \"T.C. Kimlik Numarası\" yazılır; mobil cihazlarda ise e-Devlet uygulamasının \"Karekod Doğrulama\" kamerasıyla belgedeki QR kod okutulur."
          ],
          "bullets": [
            "Orijinal PDF Paylaşın: Dijital başvuru portallarına belge yüklerken telefon ekran görüntüsü yerine doğrudan indirdiğiniz orijinal PDF dosyasını yükleyin; düşük çözünürlüklü görüntülerde barkod okunamayabilir.",
            "Barkod ve Karekodu Kırpmayın: Kağıt çıktı alırken yazıcı kenar boşluklarının sağ üstteki barkodu veya alt doğrulama metnini kesmediğini kontrol edin.",
            "İkametgah Geçerlilik Süresi: Belgenin üzerinde düzenlenme tarihi yer alır. Mevzuatta tüm kurumlar için tek bir sabit süre yoktur; ancak çoğu işveren, banka ve kamu kurumu son 15 veya 30 gün içinde alınmış güncel tarihli belge talep eder."
          ]
        },
        {
          "id": "es-cocuk-ve-muhtarlik-farki",
          "heading": "4. Eş ve Çocuk İçin İkametgah Alma ile Muhtarlık – e-Devlet Farkı",
          "paragraphs": [
            "e-Devlet üzerinden yalnızca kendiniz için değil, aynı aile kütüğüne bağlı eşiniz ve 18 yaşından küçük (ergin olmayan) çocuklarınız için de \"Eşi / Çocuğu\" seçeneğiyle yerleşim yeri belgesi oluşturabilirsiniz. Okul kayıt dönemlerinde velilerin sıkça aradığı çocuk ikametgahı bu yolla saniyeler içinde çıkarılır. Ancak 18 yaşını doldurmuş çocuklar, anne-baba veya kardeşler için başkasının hesabından belge alınamaz; her ergin birey kendi e-Devlet hesabından işlem yapmalıdır.",
            "Geçmişte mahalle muhtarlıklarından belirli bir ücret karşılığında ve ıslak mühürle alınan ikametgah belgesi, günümüzde e-Devlet Kapısı sayesinde tamamen ücretsiz ve 7/24 erişilebilir hale gelmiştir. Hukuki geçerlilik açısından e-Devlet'ten alınan barkodlu belge ile muhtarlık ya da Nüfus Müdürlüğünden alınan belge arasında hiçbir fark yoktur. Yalnızca yurt dışı konsolosluk/apostil işlemleri için ıslak imzalı onay istendiğinde veya adres kaydınız sistemde görünmediğinde (\"Yerleşim Yeri Adresiniz Bulunmamaktadır\" uyarısı) İlçe Nüfus Müdürlüğüne başvurmanız gerekir."
          ],
          "callout": {
            "type": "info",
            "title": "Diğer Adres (İkinci Adres) Ne Anlama Gelir?",
            "message": "Yazlık, yurt veya geçici görev adresi gibi ikinci bir adresiniz NVİ'de kayıtlıysa aynı ekranda \"Diğer Adres\" bölümünde de görüntülenir. Resmi tebligat ve genel işlemler için esas alınan adres her zaman \"Yerleşim Yeri Adresi\"dir."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "e-Devlet ikametgah belgesi ücretli mi ve günde kaç kez alınabilir?",
        "answer": "e-Devlet Kapısı üzerinden yerleşim yeri (ikametgah) belgesi oluşturmak tamamen ücretsizdir. Sistem kötüye kullanımı önlemek amacıyla aynı gün içerisinde üretebileceğiniz belge sayısını belirli bir limit dahilinde tutar; güncel limit ekranın bilgilendirme metninde gösterilir."
      },
      {
        "question": "İkametgah barkod numarası belgenin neresinde yazar?",
        "answer": "Barkod numarası, e-Devlet'ten indirdiğiniz PDF dosyasının üst bölümündeki barkod çizgilerinin hemen altında harf ve rakamlardan oluşan kod olarak yer alır. Aynı kod, belgenin alt kısmındaki doğrulama bilgilendirme satırında ve karekod (QR) içeriğinde de bulunur."
      },
      {
        "question": "18 yaşından büyük çocuğum veya anne-babam için kendi e-Devlet hesabımdan ikametgah alabilir miyim?",
        "answer": "Hayır. Kişisel verilerin korunması gereği kendi hesabınızdan yalnızca kendiniz, eşiniz ve 18 yaşından küçük çocuklarınız için belge üretebilirsiniz. 18 yaşını dolduran her birey belgeyi kendi e-Devlet hesabı üzerinden almak zorundadır."
      },
      {
        "question": "e-Devlet'ten alınan ikametgah belgesini muhtara veya notere onaylatmak gerekir mi?",
        "answer": "Hayır. Üzerinde barkod ve karekod bulunan e-Devlet yerleşim yeri belgesi, 5490 sayılı Kanun kapsamında doğrudan resmi geçerliliğe sahiptir; muhtarlık mührü veya nüfus müdürlüğü imzası gerekmez. Yalnızca yurt dışı resmi mercileri apostil talep ederse yetkili makamdan ıslak imzalı işlem yapılır."
      },
      {
        "question": "e-Devlet'te \"Yerleşim Yeri Adresiniz Bulunmamaktadır\" uyarısı alıyorum, ne yapmalıyım?",
        "answer": "Önceki adresinizdeki kaydınız düşürülmüş veya taşındıktan sonra yeni adres bildirimi yapılmamış olabilir. Boş bir konutta ikamet ediyorsanız e-Devlet'teki \"Adres Değişikliği Bildirimi\" hizmetiyle, aksi durumda kira sözleşmesi veya adınıza kayıtlı fatura ile İlçe Nüfus Müdürlüğünden randevu alarak adres kaydınızı güncelleyebilirsiniz."
      }
    ]
  },
  {
    "id": "post-1",
    "slug": "kyk-burs-ve-ogrenim-kredisi-basvurusu-nasil-yapilir",
    "title": "KYK Burs ve Öğrenim Kredisi Başvurusu Nasıl Yapılır? (Adım Adım 2026)",
    "description": "Gençlik ve Spor Bakanlığı (GSB) KYK burs ve öğrenim kredisi başvuru şartları, e-Devlet başvuru ekranı ve onay taahhütname adımları.",
    "categorySlug": "e-devlet-basvurular",
    "authorId": "author-2",
    "publishedAt": "2026-10-23",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "featured": true,
    "trending": true,
    "coverImage": "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "KYK Bursu",
      "e-Devlet",
      "Öğrenim Kredisi",
      "GSB",
      "Üniversite"
    ],
    "sources": [
      {
        "title": "GSB: Burs ve kredi genel bilgileri",
        "url": "https://kygm.gsb.gov.tr/sayfalar/2441/2390/genel-bilgiler.aspx"
      },
      {
        "title": "GSB: Burs ve kredi sıkça sorulan sorular",
        "url": "https://kygm.gsb.gov.tr/Sayfalar/2446/3200/sikca-sorulan-sorular-kredi-burs.aspx"
      }
    ],
    "content": {
      "lead": "Üniversiteye yeni yerleşen veya ara sınıfta eğitimine devam eden öğrenciler için Gençlik ve Spor Bakanlığı (GSB) tarafından verilen KYK burs ve öğrenim kredisi başvuruları yalnızca e-Devlet Kapısı üzerinden alınır. Kimlerin başvurabileceğini, burs ile kredi arasındaki kritik farkları, YÖKSİS kontrolünü ve hatasız başvuru adımlarını bu rehberde topladık.",
      "sections": [
        {
          "id": "basvuru-oncesi-hazirlik",
          "heading": "1. KYK Burs ve Kredisine Kimler Başvurabilir? Öncelikli Gruplar ve Hazırlık",
          "paragraphs": [
            "KYK burs ve öğrenim kredisi başvurularına yurt içindeki yükseköğretim kurumlarında ön lisans, lisans, iki yıllık okullardan mezun olup dört yıllık okullara DGS ile geçiş yapanlar, yüksek lisans ve doktora (hazırlık sınıfı hariç) düzeyinde öğrenim gören T.C. vatandaşı öğrenciler başvurabilir. Ayrıca yurt dışında yükseköğrenim gören Türk vatandaşları da GSB'nin ilgili duyurusu kapsamında başvuru hakkına sahiptir.",
            "Başvuru yapmadan önce mutlaka e-Devlet'teki \"Yükseköğretim Öğrenci Belgesi Sorgulama\" (YÖKSİS) ekranından okul, fakülte, bölüm ve sınıf bilgilerinizin doğru işlendiğini doğrulayın. KYK başvuru ekranı eğitim bilgilerinizi doğrudan YÖKSİS'ten çeker; burada hata varsa başvuruyu tamamlamadan önce üniversitenizin öğrenci işleri birimine başvurup kaydı düzelttirmeniz gerekir."
          ],
          "bullets": [
            "Burs İçin Öncelikli Değerlendirilen Gruplar: Şehit veya gazi çocukları, sağlık kurulu raporuyla %40 ve üzeri engeli belgelenenler, anne ve babasının her ikisi de vefat edenler, Aile ve Sosyal Hizmetler Bakanlığı yurtlarında yetiştirilerek lise öğrenimini tamamlayanlar, Darüşşafaka Lisesi mezunları, milli sporcular ve YKS'de ham puanda alanlarında ilk 100'e giren öğrenciler.",
            "Açıköğretim ve Uzaktan Eğitim Öğrencileri: Kural olarak normal açıköğretim öğrencileri bursa/krediye hak kazanamaz; ancak yukarıdaki öncelikli gruplarda yer alan açıköğretim öğrencileri başvuru yapabilir.",
            "Gelir ve Varlık Kriteri: Başvuru formunda beyan ettiğiniz hane geliri, SGK kayıtları, tapu ve araç bilgileri 12 farklı kamu kurumu verisiyle otomatik çapraz kontrolden geçirilir."
          ],
          "callout": {
            "type": "warning",
            "title": "Yanıltıcı Beyan Riski",
            "message": "Anne-baba çalışma durumu, hane geliri veya özel durum alanlarında gerçeğe aykırı beyanda bulunulması; başvurunun reddedilmesine, burs bağlandıysa geriye dönük kesilmesine ve yasal işlem başlatılmasına yol açabilir."
          }
        },
        {
          "id": "burs-vs-kredi-tablosu",
          "heading": "2. KYK Bursu ile Öğrenim Kredisi Arasındaki Temel Farklar",
          "paragraphs": [
            "Öğrencilerin en sık karıştırdığı nokta başvuru sırasında \"burs\" veya \"kredi\" arasında ayrı seçim yapıldığını düşünmektir. Oysa e-Devlet'te tek bir başvuru formu doldurulur; GSB, bütçe ve sosyo-ekonomik puanlama sonucuna göre öğrenciye karşılıksız burs veya geri ödemeli öğrenim kredisi tahsis eder. İki destek arasındaki farkları aşağıdaki tablodan inceleyebilirsiniz:"
          ],
          "table": {
            "caption": "KYK bursu ve KYK öğrenim kredisi karşılaştırma tablosu",
            "headers": [
              "Karşılaştırma Kriteri",
              "KYK Bursu",
              "KYK Öğrenim Kredisi"
            ],
            "rows": [
              [
                "Geri ödeme yükümlülüğü",
                "Yoktur (karşılıksız destektir)",
                "Vardır; normal öğrenim bitiminden 2 yıl sonra başlar"
              ],
              [
                "Başarı / sınıf geçme şartı",
                "Her yıl başarı kontrolü yapılır; başarısız öğrencinin bursu kesilir",
                "Sınıf tekrarı veya ders başarısızlığı nedeniyle kesilmez (normal süre boyunca devam eder)"
              ],
              [
                "Başka kamu bursuyla birlikte alma",
                "Başka kamu kurumundan burs alınamaz (vakıf/özel dernek bursu engel değildir)",
                "Diğer kurumlardan alınan burslar öğrenim kredisine engel değildir"
              ],
              [
                "Bursun krediye dönüşmesi",
                "Yönetmelik gereği başarısızlık nedeniyle kesilen burs krediye dönüştürülmez",
                "Kredi hakkı sonradan kendiliğinden bursa dönüşmez"
              ],
              [
                "Başvuru sonrası vazgeçme",
                "Taahhütname onaylanmazsa hak iptal olur",
                "Kredi istemeyen öğrenci taahhütnameyi onaylamayarak borçlanmadan vazgeçebilir"
              ]
            ]
          }
        },
        {
          "id": "adim-adim-basvuru",
          "heading": "3. e-Devlet Üzerinden Adım Adım KYK Başvurusu",
          "paragraphs": [
            "GSB başvuru takvimini duyurduğu tarihler arasında e-Devlet üzerinden başvurunuzu şu sırayla tamamlayabilirsiniz:"
          ],
          "steps": [
            {
              "title": "1. Adım: e-Devlet Sistemine Giriş Yapın",
              "description": "turkiye.gov.tr adresine veya e-Devlet Mobil uygulamasına T.C. kimlik numaranız ve şifrenizle giriş yapın. Şifreniz yoksa PTT şubelerinden veya mobil bankacılık girişiyle erişim sağlayın."
            },
            {
              "title": "2. Adım: GSB Burs/Kredi Başvuru Ekranını Açın",
              "description": "Arama çubuğuna \"Burs / Öğrenim Kredisi Başvurusu\" yazarak Gençlik ve Spor Bakanlığı hizmetini açın."
            },
            {
              "title": "3. Adım: YÖKSİS Öğrenim Bilgilerini Teyit Edin",
              "description": "Otomatik gelen üniversite, fakülte, bölüm, öğretim türü ve sınıf bilgilerini kontrol edin. Hata görürseniz başvuruyu onaylamadan öğrenci işleriyle düzeltme sağlayın."
            },
            {
              "title": "4. Adım: Özel Durum ve Sosyo-Ekonomik Formu Doldurun",
              "description": "Öncelikli gruba giriyorsanız ilgili alanı işaretleyin (çoğu belge sistemden otomatik çekilir; sistemde görünmeyen evraklar için GSB'nin belirttiği yükleme/teslim yolunu izleyin). Aile gelir, ikamet ve kardeş bilgilerini eksiksiz girin."
            },
            {
              "title": "5. Adım: Başvuruyu Onaylayın ve Çıktı Alın",
              "description": "Önizleme ekranında tüm satırları son kez inceleyip \"Başvuruyu Onayla\" butonuna basın. Başvuru takvimi kapanmadan önce hata fark ederseniz aynı ekrandan bilgilerinizi güncelleyebilirsiniz."
            }
          ]
        },
        {
          "id": "sonuclar-ve-taahhutname",
          "heading": "4. Değerlendirme, Sonuçların İlanı ve Ödeme Başlangıcı",
          "paragraphs": [
            "Başvurular kapandıktan sonra öğrencilerin beyanları SGK, Gelir İdaresi Başkanlığı, Tapu ve Kadastro, Nüfus ve Vatandaşlık İşleri, ÖSYM ve YÖK sistemleriyle otomatik olarak doğrulanır. Aylık burs ve kredi tutarları her yıl GSB tarafından eğitim düzeyine (ön lisans/lisans, yüksek lisans, doktora) göre ayrıca ilan edildiğinden güncel miktarı yalnızca resmi GSB duyurularından takip edin.",
            "Sonuçlar açıklandığında burs veya kredi hakkı kazanan öğrencilerin mutlaka belirlenen süre içinde e-Devlet üzerinden Taahhütname Onayı vermesi gerekir (15–18 yaş arası öğrencilerde önce veli onayı, sonra öğrenci onayı). Onay sonrasında Ziraat Bankası Bankkart Genç tanımlanır ve ödemeler T.C. kimlik numarasının son hanesine göre her ayın 6'sı ile 10'u arasında hesaba yatırılır."
          ],
          "callout": {
            "type": "tip",
            "title": "Başvuru Sonrası Bilgi Güncelleme İmkanı",
            "message": "Başvuruyu onayladıktan sonra bir satırı yanlış işaretlediğinizi fark ederseniz panik yapmayın; GSB'nin ilan ettiği son başvuru saatine (genellikle 23.59) kadar e-Devlet ekranına tekrar girip bilgilerinizi güncelleyebilirsiniz."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "KYK başvurusu yaparken sadece burs seçebilir miyim?",
        "answer": "Hayır. e-Devlet başvuru ekranında burs ve kredi için ayrı bir kutucuk bulunmaz; tüm adaylar tek başvuru yapar. Sonuç ekranında size öğrenim kredisi çıkarsa ve borçlanmak istemiyorsanız taahhütnameyi onaylamayarak kredi hakkından vazgeçebilirsiniz."
      },
      {
        "question": "Vakıf veya dernekten özel burs alan öğrenci KYK bursu alabilir mi?",
        "answer": "Evet. Özel vakıflar, dernekler veya şirketlerden alınan karşılıksız burslar KYK bursu almanıza engel değildir. Ancak başka bir kamu kurum veya kuruluşundan burs alıyorsanız KYK bursu bağlanmaz veya sonradan tespit edildiğinde kesilir."
      },
      {
        "question": "Hazırlık sınıfı okuyan veya ara sınıftaki öğrenciler KYK'ya başvurabilir mi?",
        "answer": "Ön lisans ve lisans hazırlık sınıfları ile ara sınıf öğrencileri (daha önce KYK bursu/kredisi almamış olmak şartıyla) normal başvuru döneminde başvuru yapabilir. Yüksek lisans ve doktora düzeyinde ise hazırlık sınıfındaki öğrenciler başvuramaz."
      },
      {
        "question": "KYK öğrenim kredisi geri ödemesi ne zaman başlar ve faiz uygulanır mı?",
        "answer": "Öğrenim kredisi geri ödemesi, öğrencinin normal öğrenim süresinin bitiminden iki yıl sonra başlar ve alınan süre kadar ayda taksitlendirilir. Mevzuattaki güncel düzenleme uyarınca borç yalnızca alınan anapara tutarı üzerinden hesaplanır; ödeme planı ve olası yasal değişiklikler GİB İnteraktif Vergi Dairesi üzerinden takip edilir."
      },
      {
        "question": "Sigortalı bir işte çalışan üniversite öğrencisi KYK bursu alabilir mi?",
        "answer": "Güncel GSB mevzuatına göre asgari ücret düzeyinde veya altında gelir elde eden bir işte çalışmak tek başına KYK bursunun kesilme sebebi değildir; ancak sigortalı çalışma geliriniz hane sosyo-ekonomik puanlamasında dikkate alınır. Mevzuat detayları için GSB'nin güncel sıkça sorulan sorular sayfasını inceleyin."
      }
    ]
  },
  {
    "id": "post-2",
    "slug": "e-devlet-uzerinden-ikametgah-adresi-degistirme-rehberi",
    "title": "e-Devlet Üzerinden İkametgah (Adres) Değişikliği Nasıl Yapılır?",
    "description": "Nüfus müdürlüğüne gitmeden e-Devlet ve mobil imza/SMS doğrulaması ile yerleşim yeri adresi bildirimi yapma rehberi.",
    "categorySlug": "e-devlet-basvurular",
    "authorId": "author-2",
    "publishedAt": "2026-10-21",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "featured": false,
    "trending": true,
    "coverImage": "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "İkametgah",
      "Adres Değişikliği",
      "Nüfus Müdürlüğü",
      "NVİ",
      "e-Devlet"
    ],
    "sources": [
      {
        "title": "NVİ: e-Doğrulamalar ve e-Devlet işlemleri",
        "url": "https://nvi.gov.tr/e-dogrulamalar"
      },
      {
        "title": "e-Devlet: Adres değişikliği bildirimi",
        "url": "https://www.turkiye.gov.tr/nvi-adres-degisikligi-bildirimi"
      },
      {
        "title": "NVİ: Nüfus Müdürlüğü Randevu Sistemi",
        "url": "https://randevu.nvi.gov.tr/"
      }
    ],
    "content": {
      "lead": "Yeni bir eve taşındığınızda yerleşim yeri adresinizi Nüfus ve Vatandaşlık İşleri Genel Müdürlüğüne (NVİ) bildirmeniz yasal bir zorunluluktur. Boş konutlarda veya evde kayıtlı kişinin onayıyla işlemi e-Devlet'ten dakikalar içinde tamamlayabilir; eski kiracı kaydı gibi istisnalarda ise Nüfus Müdürlüğünden randevuyla çözebilirsiniz.",
      "sections": [
        {
          "id": "yasal-sure-ve-ceza",
          "heading": "1. 20 İş Günü Yasal Bildirim Süresi ve İdari Para Cezası Uyarısı",
          "paragraphs": [
            "5490 sayılı Nüfus Hizmetleri Kanunu'nun 50. maddesi uyarınca, yeni bir yerleşim yerine taşınan her vatandaş adres değişikliğini taşınma tarihinden itibaren en geç 20 iş günü içinde bildirmekle yükümlüdür. Bu süre hem ev sahipleri hem de kiracılar için geçerlidir; okul kayıt bölgesi, resmi tebligatlar, seçmen kütüğü ve aile hekimliği kayıtları doğrudan bu bildirim üzerinden güncellenir.",
            "20 iş günlük yasal süre içinde adres beyanında bulunmayanlara \"süresi içinde bildirim yapmama\", ikamet etmediği bir adresi yerleşim yeri olarak gösterenlere ise \"gerçeğe aykırı adres beyanı\" kapsamında ayrı ayrı idari para cezası uygulanır. Ceza tutarları her takvim yılı başında yeniden değerleme oranına göre güncellendiğinden güncel tutarları NVİ duyurularından veya Resmî Gazete'den kontrol etmelisiniz."
          ],
          "callout": {
            "type": "warning",
            "title": "Gerçeğe Aykırı Adres Beyanına Yüksek Yaptırım",
            "message": "Yalnızca belirli bir okul bölgesine kayıt yaptırmak veya başka avantajlar sağlamak amacıyla fiilen oturmadığınız bir adresi göstermek ciddi idari para cezasına ve kolluk/nüfus tahkikatıyla kaydın re'sen silinmesine neden olur."
          }
        },
        {
          "id": "dogrulama-yontemleri-tablosu",
          "heading": "2. Mobil İmza, e-İmza ve SMS Doğrulama Gereksinimleri Tablosu",
          "paragraphs": [
            "e-Devlet Kapısı, adres değişikliği işlemini yüksek güvenlikli nüfus işlemleri kategorisinde değerlendirir. Bu nedenle standart e-Devlet şifresiyle giriş yaptıktan sonra ek kimlik doğrulaması istenir. Hangi senaryoda hangi doğrulama kanalını kullanabileceğinizi aşağıdaki tabloda görebilirsiniz:"
          ],
          "table": {
            "caption": "Adres değişikliği bildiriminde geçerli doğrulama yöntemleri ve ön koşullar",
            "headers": [
              "Doğrulama / Başvuru Kanalı",
              "Hangi Durumda Kullanılır?",
              "Gerekli Ön Koşul",
              "Ek Evrak Gerekir mi?"
            ],
            "rows": [
              [
                "e-Devlet + SMS Doğrulama",
                "Taşınılan konut boşsa veya evde kayıtlı kişi e-Devlet muvafakati veriyorsa",
                "e-Devlet Profil > İletişim Seçenekleri'nde doğrulanmış cep telefonu numarası",
                "Hayır (UAVT adresi sistemden seçilir)"
              ],
              [
                "Mobil İmza (GSM Operatörü)",
                "Yüksek güvenlikli e-Devlet adres bildirimi ve aile fertleri toplu nakli",
                "GSM operatöründen aktif edilmiş 128K SIM kartlı Mobil İmza aboneliği",
                "Hayır"
              ],
              [
                "Elektronik İmza (e-İmza)",
                "Bilgisayardan yüksek güvenlikli e-Devlet adres değişikliği bildirimi",
                "BTK onaylı e-İmza USB token ve kurulu e-Devlet İmzalama Aracı",
                "Hayır"
              ],
              [
                "İlçe Nüfus Müdürlüğü (Yüz Yüze)",
                "Konutta eski kiracı kayıtlıysa, yeni binada adres kodu boşsa veya SMS/imza yoksa",
                "randevu.nvi.gov.tr veya ALO 199 üzerinden alınmış randevu",
                "Evet (T.C. Kimlik Kartı + kira sözleşmesi veya adınıza kayıtlı fatura/tapu)"
              ]
            ]
          }
        },
        {
          "id": "online-adres-adimlari",
          "heading": "3. e-Devlet Üzerinden Adım Adım Yerleşim Yeri Değişikliği",
          "paragraphs": [
            "e-Devlet profilinizde doğrulanmış cep telefonunuz, mobil imzanız veya e-imzanız hazırsa ve taşınacağınız dairede başkası kayıtlı görünmüyorsa işlemi 3 dakikada tamamlayabilirsiniz:"
          ],
          "steps": [
            {
              "title": "1. Adım: İletişim Numaranızı Doğrulayın",
              "description": "e-Devlet'te sağ üstteki adınıza tıklayıp \"İletişim Seçenekleri\" sayfasına girin. Cep telefonu numaranızın yanında \"Doğrulanmış\" ibaresi yoksa önce SMS ile numaranızı doğrulayın."
            },
            {
              "title": "2. Adım: Adres Değişikliği Hizmetini Açın",
              "description": "Arama kutusuna \"Adres Değişikliği Bildirimi\" yazın ve Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü (NVİ) hizmetine girin."
            },
            {
              "title": "3. Adım: Bildirim Kapsamını ve Taşınma Tarihini Seçin",
              "description": "\"Sadece kendim için\" veya \"Kendim ve aynı konutu paylaştığım aile fertleri için\" seçeneğini işaretleyin; fiili taşınma tarihinizi girin."
            },
            {
              "title": "4. Adım: Yeni Adresi UAVT Listesinden Seçin",
              "description": "İl, ilçe, mahalle, cadde/sokak, dış kapı ve iç kapı (daire) numarasını Ulusal Adres Veritabanı (UAVT) açılır menülerinden seçin. Dilerseniz 10 haneli UAVT Adres Kodu ile doğrudan sorgulayabilirsiniz."
            },
            {
              "title": "5. Adım: SMS, Mobil İmza veya e-İmza ile Onaylayın",
              "description": "Tercih ettiğiniz doğrulama yöntemini seçin. Cep telefonunuza gelen tek kullanımlık SMS kodunu (veya mobil/e-imza PIN kodunu) girerek bildirimi tamamlayın. İşlem anında NVİ kayıtlarına işlenir."
            }
          ]
        },
        {
          "id": "muvafakatname-ve-nufus-randevusu",
          "heading": "4. Aynı Adreste Başkası Oturuyorsa Muvafakatname ve Nüfus Müdürlüğü Randevusu",
          "paragraphs": [
            "Taşındığınız dairede sistemde başka bir kişi kayıtlı görünüyorsa e-Devlet ekranı güvenlik nedeniyle doğrudan nakil izni vermez. Bu durum iki farklı senaryoda ve iki ayrı yolla çözülür: Evde yaşayan kişi tanıdığınızsa (ev arkadaşı, eş, akraba, ev sahibi) muvafakatname yöntemi; evde hiç tanımadığınız eski kiracı kayıtlı kalmışsa Nüfus Müdürlüğü belge ibrazı yöntemi uygulanır.",
            "Aynı konuta birlikte oturma (muvafakatname) senaryosunda, yeni taşınan kişi e-Devlet'te ilgili adresi seçtiğinde sistem konutta halihazırda kayıtlı olan yetişkin kişiden onay ister. Konutta kayıtlı kişi kendi e-Devlet hesabından \"Adres Değişikliği Bildirimi\" / muvafakat ekranına girip SMS doğrulamasıyla onay verdiğinde (veya iki kişi birlikte Nüfus Müdürlüğüne gittiğinde) kayıt tamamlanır."
          ],
          "bullets": [
            "Eski Kiracı Adresini Aldırmamışsa Ne Yapılmalı?: Konutta tanımadığınız eski bir kiracı kayıtlı görünüyorsa online muvafakat alamazsınız. randevu.nvi.gov.tr veya ALO 199 üzerinden İlçe Nüfus Müdürlüğüne \"Adres Kayıt\" randevusu alın.",
            "Nüfus Müdürlüğüne Giderken Gerekli Belgeler: T.C. Kimlik Kartı ile birlikte o adreste oturduğunuzu kanıtlayan ıslak imzalı/noter tasdikli kira sözleşmesi veya adınıza düzenlenmiş güncel elektrik, su, doğal gaz, sabit telefon/internet aboneliği faturası (ev sahibiyseniz tapu veya DASK poliçesi).",
            "Eski Kiracının Kaydının Düşürülmesi: Nüfus Müdürlüğü, ibraz ettiğiniz kira kontratı veya fatura ile sizin kaydınızı adrese işler ve eski sakinin adresten ayrıldığına dair resmi bildirim/kolluk incelemesi sürecini başlatır."
          ],
          "callout": {
            "type": "tip",
            "title": "Öğrenciler ve Mevsimlik Çalışanlar İçin \"Diğer Adres\"",
            "message": "Ailesinin evindeki asıl ikametgahını değiştirmek istemeyen üniversite öğrencileri veya geçici görevle başka ilde bulunanlar, yurt ya da kiralık ev adreslerini aynı ekrandan \"Diğer Adres\" olarak bildirebilir."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "e-Devlet'ten adres değişikliği yaptığımda yeni ikametgah hemen güncellenir mi?",
        "answer": "Evet. SMS doğrulaması, Mobil İmza veya e-İmza ile onay verdiğiniz anda yeni adresiniz Ulusal Adres Veritabanı'na (MERNİS) anında işlenir ve birkaç dakika içinde yeni adresinizle barkodlu ikametgah belgesi indirebilirsiniz."
      },
      {
        "question": "Boş konuta taşınırken e-Devlet'te kira kontratı veya fatura yüklemem gerekir mi?",
        "answer": "Hayır. Taşınacağınız dairede halihazırda başka kimse kayıtlı değilse e-Devlet üzerinden yapılan bildirimde kira sözleşmesi veya fatura yüklenmesi istenmez. Belge yalnızca konut dolu görünüyorsa ve Nüfus Müdürlüğüne gidiliyorsa talep edilir."
      },
      {
        "question": "Aynı evde yaşayan eşim ve çocuklarımın adresini tek seferde taşıyabilir miyim?",
        "answer": "Evet. Bildirim ekranında \"Kendim ve aynı konutu paylaştığım aile fertleri için\" seçeneğini işaretleyerek aynı yerleşim yerinde kayıtlı eşiniz ve 18 yaşından küçük çocuklarınızın adresini tek işlemle yeni konuta taşıyabilirsiniz."
      },
      {
        "question": "Yeni taşındığım binanın adresi veya daire numarası UAVT listesinde çıkmıyor, ne yapmalıyım?",
        "answer": "Yeni inşa edilen binalarda numarataj kaydı henüz Ulusal Adres Veritabanı'na aktarılmamış olabilir. Önce ilgili ilçe belediyesinin İmar / Numarataj biriminden 10 haneli UAVT adres kodunun sisteme işlenmesini talep etmeniz, ardından adres bildirimi yapmanız gerekir."
      },
      {
        "question": "20 iş günü geçtikten sonra adres değişikliği yaparsam e-Devlet üzerinden ceza kesilir mi?",
        "answer": "Yasal 20 iş günü süresini aşan bildirimlerde idari para cezası mevzuat gereği tahakkuk ettirilebilir; özellikle Nüfus Müdürlüğü incelemesinde taşınma tarihi fatura veya kira sözleşmesiyle teyit edilir. Bu nedenle taşındıktan sonra vakit kaybetmeden bildirim yapmanız önemlidir."
      }
    ]
  },
  {
    "id": "post-3",
    "slug": "sosyal-yardim-basvurusu-e-devlet-sorgulama-adimlari",
    "title": "Sosyal Yardım Başvurusu ve Sorgulama e-Devlet Adımları (Aile Bakanlığı)",
    "description": "Aile ve Sosyal Hizmetler Bakanlığı sosyal yardım başvurusu nasıl yapılır? e-Devlet başvuru formu doldurma, SYDV değerlendirme süreci ve PTT ödeme sorgulama rehberi.",
    "categorySlug": "e-devlet-basvurular",
    "authorId": "author-2",
    "publishedAt": "2026-10-19",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "featured": false,
    "trending": false,
    "coverImage": "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Sosyal Yardım",
      "Aile Destek",
      "e-Devlet",
      "SYDV",
      "PTT Ödeme Sorgulama"
    ],
    "sources": [
      {
        "title": "e-Devlet: Sosyal yardım başvuru hizmeti",
        "url": "https://www.turkiye.gov.tr/ashb-sosyal-yardim-basvuru-hizmeti"
      },
      {
        "title": "Aile ve Sosyal Hizmetler Bakanlığı SYGM",
        "url": "https://www.aile.gov.tr/sygm/"
      }
    ],
    "content": {
      "lead": "Aile ve Sosyal Hizmetler Bakanlığı (ASHB) tarafından dar gelirli ve ihtiyaç sahibi hanelere sağlanan nakdi ve ayni sosyal yardımlar için başvurular, il veya ilçe vakıflarına gitmeden e-Devlet Kapısı üzerinden alınmaktadır. Başvuru formunun eksiksiz doldurulmasını, hane gelir kriterini, SYDV değerlendirme aşamalarını ve PTT ödeme sorgulama adımlarını aşağıda bulabilirsiniz.",
      "sections": [
        {
          "id": "yardim-turleri",
          "heading": "1. e-Devlet Üzerinden Başvurulabilecek Sosyal Yardım Türleri ve Kriterleri",
          "paragraphs": [
            "Sosyal Yardımlar Genel Müdürlüğü (SYGM) çatısı altında yürütülen destekler; hanedeki kişi başı gelire, sosyal güvence durumuna, eğitim gören çocuk varlığına veya yaşlı/engelli birey bulunmasına göre farklı programlara ayrılır. e-Devlet ekranında doldurduğunuz tek bir \"Sosyal Yardım Başvuru Formu\", ikamet ettiğiniz ilçedeki Sosyal Yardımlaşma ve Dayanışma Vakfı (SYDV) tarafından hanenizin koşullarına uyan tüm programlar açısından değerlendirilir.",
            "Başlıca sosyal yardım başlıklarını, hedef gruplarını ve ödeme kanallarını aşağıdaki tablodan inceleyebilirsiniz:"
          ],
          "table": {
            "caption": "Aile ve Sosyal Hizmetler Bakanlığı başlıca sosyal yardım programları ve değerlendirme çerçevesi",
            "headers": [
              "Yardım Programı",
              "Hedef Grup",
              "Temel Değerlendirme Kriteri",
              "Ödeme / Uygulama Kanalı"
            ],
            "rows": [
              [
                "Temel İhtiyaç (Gıda, Yakacak, Barınma)",
                "Dar gelirli ve muhtaç haneler",
                "Hane içi kişi başı aylık gelirin net asgari ücretin 1/3'ünün altında olması",
                "SYDV nakdi ödeme / ayni teslimat"
              ],
              [
                "Şartlı Eğitim ve Sağlık Yardımı (ŞEY / ŞSY)",
                "Sosyal güvencesi bulunmayan ailelerin okul/aşı çağındaki çocukları",
                "Çocuğun düzenli okula devamı veya sağlık kontrollerinin yapılması",
                "PTT hesabı (öncelikle anne adına)"
              ],
              [
                "Elektrik ve Doğal Gaz Tüketim Desteği",
                "Düzenli sosyal yardım hak sahibi haneler",
                "Mesken abonesi olunması ve hane gelir/hak sahipliği onayı",
                "PTT şubesi veya PTT Mobil üzerinden fatura indirimi"
              ],
              [
                "65 Yaş ve Engelli Aylığı (2022 s. Kanun)",
                "Sosyal güvencesi olmayan 65+ yaş veya %40+ engelli vatandaşlar",
                "Sağlık kurulu raporu ve mevzuattaki kişi başı gelir sınırı",
                "PTT veya tanımlı banka hesabı (aylık düzenli)"
              ],
              [
                "Sosyal ve Ekonomik Destek (SED)",
                "Ekonomik yetersizlik nedeniyle çocuklarının bakımında zorlanan aileler",
                "Sosyal inceleme raporu ile çocuğun aile yanında desteklenmesi gereği",
                "İl/İlçe Sosyal Hizmet Merkezi üzerinden banka/PTT"
              ]
            ]
          }
        },
        {
          "id": "basvuru-yapma",
          "heading": "2. Adım Adım e-Devlet Sosyal Yardım Başvurusu Nasıl Yapılır?",
          "paragraphs": [
            "Sosyal yardımlar kişi bazlı değil hane bazlı incelenir. Aynı ikametgah adresinde yaşayan yetişkinlerden yalnızca birinin (tercihen hane reisinin veya faturaların kayıtlı olduğu kişinin) başvuru yapması yeterlidir; aynı adresten art arda yapılan çoklu başvurular süreci hızlandırmaz ve mükerrer kayıt olarak birleştirilir."
          ],
          "steps": [
            {
              "title": "1. Adım: e-Devlet Sosyal Yardım Ekranını Açın",
              "description": "turkiye.gov.tr adresine giriş yapın ve arama kutusuna \"Sosyal Yardım Başvuru Hizmeti\" (Aile ve Sosyal Hizmetler Bakanlığı) yazarak ilgili hizmete tıklayın."
            },
            {
              "title": "2. Adım: Yeni Başvuru Başlatın ve Metinleri Onaylayın",
              "description": "Sağ üst köşedeki \"Yeni Başvuru\" butonuna tıklayın. Aydınlatma metni ile BSYBS veri paylaşım onayını okuyup kabul edin."
            },
            {
              "title": "3. Adım: MERNİS İkamet ve İletişim Bilgilerini Kontrol Edin",
              "description": "Kayıtlı açık adresinizin doğru olduğundan emin olun; başvurunuz otomatik olarak o adresteki ilçe SYDV'ye düşer. Aktif kullandığınız cep telefonunu girin çünkü sonuç SMS ile bildirilir."
            },
            {
              "title": "4. Adım: Gelir, Gider ve İhtiyaç Açıklamasını Doldurun",
              "description": "Hanede yaşayan kişi sayısı, kira gideri, çalışma durumu, varsa kronik hastalık veya öğrenci bilgilerini gerçeğe uygun doldurun. Açıklama alanına kısa ama somut biçimde hangi destek türüne (örneğin yakacak, elektrik/doğal gaz, eğitim veya düzenli gıda desteği) ihtiyaç duyduğunuzu yazın."
            }
          ],
          "callout": {
            "type": "warning",
            "title": "Bütünleşik Sosyal Yardım Bilgi Sistemi (BSYBS) Çapraz Kontrolü",
            "message": "Formda yazdığınız tüm bilgiler SGK, Gelir İdaresi Başkanlığı, Tapu ve Kadastro, EGM (araç tescili) ve banka kayıtları üzerinden otomatik olarak denetlenir. Eksik veya gerçeğe aykırı gelir beyanı başvurunun doğrudan reddedilmesine neden olur."
          }
        },
        {
          "id": "hane-gelir-ve-sydv",
          "heading": "3. Hane Gelir Kriteri Hesabı ve SYDV Değerlendirme Süreci",
          "paragraphs": [
            "Başvuru sonrası değerlendirmede en belirleyici ölçüt \"hane içi kişi başına düşen aylık gelir\"dir. Hesaplama yapılırken MERNİS'te aynı adreste ikamet eden tüm bireylerin resmi aylık gelirleri (maaş, emekli aylığı, nafaka, kira geliri vb.) toplanır ve hanedeki toplam kişi sayısına bölünür. Çoğu temel yardım programında bu tutarın, ilgili yılın resmi net asgari ücretinin 1/3'ünün altında kalması şartı aranır; bazı programlarda üst sınırlar Bakanlık duyurularına göre değişebilir.",
            "Dosyanız ilçenizdeki SYDV'ye ulaştığında sosyal inceleme görevlileri gerekli gördükleri hallerde ikamet adresinize saha ziyareti düzenleyerek kira, ısınma ve yaşam koşullarını raporlar. Nihai karar, kaymakamlık bünyesindeki SYDV Mütevelli Heyeti toplantısında oy çokluğuyla verilir. Ayrıca üzerinde aktif tapu, ticari araç veya yüksek tutarlı banka mevduatı görünen başvurularda hanenin fiili muhtaçlık durumu heyet tarafından ayrıca incelenir; bu nedenle adresinizde artık yaşamayan ancak nüfus kaydı hâlâ aynı hanede görünen kişiler varsa başvurudan önce ikametgah kayıtlarını güncellemeniz değerlendirme hatasını önler."
          ]
        },
        {
          "id": "basvuru-ve-odeme-sorgulama",
          "heading": "4. Başvuru Durumu Kodları ve PTT Ödeme Sorgulama",
          "paragraphs": [
            "Başvurunuzun hangi aşamada olduğunu e-Devlet'teki \"Sosyal Yardım Bilgileri Sorgulama\" hizmetinden izleyebilirsiniz. Onaylanan nakdi yardımların çekilebilir duruma gelip gelmediğini ise \"PTT Üzerinden Yapılan Kurum Ödemeleri Sorgulama\" ekranından T.C. kimlik numaranızla kontrol edebilirsiniz."
          ],
          "bullets": [
            "Başvuru Alındı / İncelemede: Dosyanız ilçe SYDV sistemine düşmüştür; BSYBS sorgusu veya Mütevelli Heyeti gündemi beklenmektedir.",
            "Kabul Edildi / Devam Ediyor: Yardım talebiniz onaylanmıştır. Ödeme dönemi geldiğinde PTT şubesinden kimliğinizle, PTT Kartınızla veya e-Devlet PTT Kurum Ödemeleri ekranında \"Hesaba Aktar\" seçeneğiyle kendi IBAN'ınıza çekebilirsiniz.",
            "Reddedildi / Kapsam Dışı: Hane gelir sınırı aşılmış, adreste çalışan/sigortalı kayıt tespit edilmiş veya ikametgah bilginiz hatalı çıkmış olabilir. Durumunuz değiştiğinde (işten ayrılma, yeni rapor vb.) resmi belgelerle ilçe SYDV'ye şahsen başvurarak yeniden inceleme talep edebilirsiniz."
          ],
          "callout": {
            "type": "tip",
            "title": "PTT Şubesine Gitmeden IBAN'a Aktarım",
            "message": "e-Devlet'te \"PTT Üzerinden Yapılan Kurum Ödemeleri Sorgulama\" ekranında adınıza hazır ödeme görünüyorsa, şubede sıra beklemeden aynı sayfadan kendi adınıza kayıtlı banka IBAN hesabına aktarım talimatı verebilirsiniz."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "e-Devlet sosyal yardım başvurusu kaç günde sonuçlanır?",
        "answer": "İlçedeki başvuru yoğunluğuna, hane ziyareti gerekip gerekmediğine ve SYDV Mütevelli Heyeti'nin toplantı takvimine bağlı olarak başvurular genellikle 15 ile 30 iş günü içerisinde karara bağlanır."
      },
      {
        "question": "Aynı evden birden fazla kişi sosyal yardım başvurusu yapabilir mi?",
        "answer": "Hayır, sosyal yardımlar kişi bazlı değil hane bazlı değerlendirilir. Aynı adreste yaşayan bireylerden tek bir yetişkinin başvuru yapması yeterlidir; ikinci başvuru ek hak kazandırmaz."
      },
      {
        "question": "Evde sigortalı çalışan biri varken sosyal yardım alınabilir mi?",
        "answer": "Hanede sigortalı çalışanın bulunması tek başına tüm yardımlara engel değildir; ancak o kişinin geliri dahil edildiğinde hanedeki kişi başı aylık gelir net asgari ücretin 1/3'ünü (veya ilgili programın üst sınırını) aşarsa başvuru kapsam dışı kalır. Ayrıca ŞEY/ŞSY gibi bazı yardımlarda sosyal güvence bulunmaması özel şarttır."
      },
      {
        "question": "Başvurum reddedildi, tekrar ne zaman ve nasıl başvuru yapabilirim?",
        "answer": "Gelir veya hane koşullarınızda gerçek bir değişiklik yoksa aynı verilerle hemen tekrar başvurmak genellikle aynı sonucu verir. İş kaybı, yeni sağlık kurulu raporu veya hanedeki kişi sayısının değişmesi gibi yeni bir durum oluştuğunda e-Devlet'ten veya belgelerinizle doğrudan ilçe SYDV'den yeniden başvuru yapabilirsiniz."
      },
      {
        "question": "Elektrik ve doğal gaz faturası desteği nasıl kullanılır?",
        "answer": "Hak sahipliğiniz onaylandıktan sonra kimliğiniz ve mesken aboneliğinize ait güncel faturanızla PTT şubesine giderek ya da e-Devlet / PTT Mobil fatura ödeme adımından destek tutarının faturanızdan otomatik düşülmesini sağlayabilirsiniz."
      }
    ]
  },
  {
    "id": "post-4",
    "slug": "whatsapp-kaybolan-mesajlar-ve-medya-gizliligi-ayarlari",
    "title": "WhatsApp Kaybolan Mesajlar, Sohbet Kilidi ve Medya Gizliliği Rehberi",
    "description": "WhatsApp üzerinde gönderdiğiniz fotoğrafların kaydedilmesini önleme, mesajların 24 saatte silinmesi, sohbet kilidi ve IP adresi gizleme ayarları.",
    "categorySlug": "teknoloji-mobil",
    "authorId": "author-3",
    "publishedAt": "2026-10-18",
    "updatedAt": "2026-12-06",
    "readTime": "6 dk",
    "featured": true,
    "trending": false,
    "coverImage": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "WhatsApp",
      "Gizlilik",
      "Sohbet Kilidi",
      "Android",
      "iOS"
    ],
    "sources": [
      {
        "title": "WhatsApp Yardım Merkezi: Kaybolan mesajlar",
        "url": "https://faq.whatsapp.com/673193694148537/"
      },
      {
        "title": "WhatsApp Yardım Merkezi",
        "url": "https://faq.whatsapp.com/"
      }
    ],
    "content": {
      "lead": "Özel yazışmalarınızın telefonunuzda iz bırakmasını önlemek, gönderdiğiniz kimlik veya belge fotoğraflarının karşı tarafın galerisine inmesini engellemek ve hassas sohbetleri gizli bir kodla korumak için WhatsApp'ın yerleşik güvenlik katmanlarını birlikte yapılandırmanız gerekir. İşte Android ve iPhone için uçtan uca gizlilik rehberi.",
      "sections": [
        {
          "id": "kaybolan-mesajlar-nasil-acilir",
          "heading": "1. Süreli (Kaybolan) Mesajlar Özelliğini Tekil ve Genel Olarak Açma",
          "paragraphs": [
            "Süreli mesajlar (Disappearing Messages) özelliği etkinleştirildiğinde, bu andan sonra gönderilen tüm metinler ve medyalar seçtiğiniz sürenin (24 saat, 7 gün veya 90 gün) sonunda hem sizin hem de alıcının cihazından otomatik olarak silinir. Önceden gönderilmiş eski mesajlar bu ayardan etkilenmez.",
            "Özelliği yalnızca belirli sohbetlerde açabileceğiniz gibi, Ayarlar > Gizlilik > Varsayılan Mesaj Süresi yolundan bundan sonra başlayacak tüm yeni bireysel sohbetler için otomatik hale de getirebilirsiniz. Grup sohbetlerinde zamanlayıcıyı yalnızca yöneticilerin mi yoksa tüm üyelerin mi değiştirebileceği Grup Ayarları üzerinden belirlenir."
          ],
          "steps": [
            {
              "title": "1. Adım: Sohbet veya Grup Profilini Açın",
              "description": "Mesajlaştığınız kişinin veya grubun ekranın üst kısmındaki adına dokunarak sohbet bilgisi sayfasına girin."
            },
            {
              "title": "2. Adım: \"Süreli Mesajlar\" Menüsüne Girin",
              "description": "Aşağı kaydırarak \"Süreli Mesajlar\" seçeneğine dokunun ve bilgilendirme ekranını onaylayın."
            },
            {
              "title": "3. Adım: Silinme Süresini Seçin",
              "description": "24 saat, 7 gün veya 90 gün seçeneklerinden birini belirleyin. Aktif olduğunda sohbet fotoğrafının köşesinde küçük bir zamanlayıcı simgesi görünür."
            }
          ]
        },
        {
          "id": "tek-seferlik-goruntuleme",
          "heading": "2. Bir Kez Görüntülenen Medya ve Galeriye Kaydetmeyi Kapatma",
          "paragraphs": [
            "Kimlik fotokopisi, kart bilgisi, dekont veya özel bir fotoğraf/video gönderirken dosyanın karşı tarafın galerisine kaydedilmesini ve iletilmesini önlemek için \"Bir Kez Görüntüle\" (View Once) modunu kullanın. Medyayı seçtikten sonra açıklama çubuğunun sağındaki daire içindeki \"1\" simgesine dokunup gönderdiğinizde dosya yalnızca bir kez açılır; aynı koruma sesli mesajlar için de yukarı kaydırıp \"1\" simgesine basarak kullanılabilir.",
            "Kendi cihazınıza gelen WhatsApp fotoğraflarının telefon galerinizde görünmesini istemiyorsanız galeri kaydını kapatmalısınız: Android'de Ayarlar > Sohbetler > \"Medya görünürlüğü\" seçeneğini kapatabilir (veya kişi profilinden sohbet bazlı \"Hayır\" yapabilirsiniz); iPhone'da ise Ayarlar > Sohbetler > \"Fotoğraflara kaydet\" anahtarını kapatabilir ya da kişi profilinden \"Fotoğraflara Kaydet > Asla\" seçebilirsiniz."
          ],
          "callout": {
            "type": "warning",
            "title": "Süreli Mesaj ve Ekran Görüntüsü İstisnaları",
            "message": "Bir Kez Görüntüle medyalarında WhatsApp uygulama içi ekran görüntüsü ve ekran kaydını siyah ekranla engeller; ancak alıcının başka bir telefon kamerasıyla ekranı çekmesini önleyemez. Ayrıca süreli mesajlarda bir mesaj alıntılanırsa (yanıtlanırsa) alıntı metni sohbet içinde kalmaya devam edebilir; karşı taraf bir mesajı \"Sakla\" (Keep) ile işaretlerse size bildirim gelir ve 30 gün içinde bu saklamayı geri alma hakkınız vardır."
          }
        },
        {
          "id": "gizlilik-ozellikleri-tablosu",
          "heading": "3. WhatsApp Gizlilik Araçları Karşılaştırma Tablosu",
          "paragraphs": [
            "WhatsApp'ın sunduğu güvenlik ayarlarının her biri farklı bir riski kapatır. Hangi ayarın neyi koruduğunu ve sınırlamasını aşağıdaki özet tablodan görebilirsiniz:"
          ],
          "table": {
            "caption": "WhatsApp gizlilik ve güvenlik özelliklerinin koruma kapsamı",
            "headers": [
              "Gizlilik Özelliği",
              "Neyi Korur?",
              "Ayar Menü Yolu (iOS / Android)",
              "Bilmeniz Gereken Sınırlama"
            ],
            "rows": [
              [
                "Süreli (Kaybolan) Mesajlar",
                "Yeni mesajları 24 saat, 7 gün veya 90 gün sonunda otomatik siler",
                "Kişi Profili > Süreli Mesajlar (veya Ayarlar > Gizlilik)",
                "Süre dolmadan alınan ekran görüntüsünü veya metin kopyalamayı engellemez"
              ],
              [
                "Bir Kez Görüntüle (Fotoğraf/Video/Ses)",
                "Galeriye indirmeyi, iletmeyi ve uygulama içi ekran görüntüsünü engeller",
                "Medya gönderim çubuğundaki daire içinde \"1\" simgesi",
                "14 gün açılmazsa silinir; harici kamera ile çekime karşı koruma sağlamaz"
              ],
              [
                "Sohbet Kilidi ve Gizli Kod",
                "Seçili sohbetleri ana listeden gizler; Face ID/parmak izi veya özel kodla açar",
                "Kişi Profili > Sohbet Kilidi > Kilitli Sohbetler Ayarları",
                "Bağlı masaüstü/web cihazlarında gizli kod senkronizasyonunu açmanız gerekir"
              ],
              [
                "Medya Görünürlüğü / Fotoğraflara Kaydet",
                "Gelen medyaların telefon galerisinde görünmesini engeller",
                "Ayarlar > Sohbetler (veya sohbet profili içi ayar)",
                "Dosya yine WhatsApp sohbeti içinde kalır; sadece sistem galerisinden gizlenir"
              ],
              [
                "Aramalarda IP Adresini Koru",
                "Sesli/görüntülü aramalarda konum tahminine yol açabilen doğrudan IP paylaşımını gizler",
                "Ayarlar > Gizlilik > Gelişmiş > Aramalarda IP adresini koru",
                "Arama WhatsApp sunucularından aktarıldığı için ses/görüntü kalitesi hafif düşebilir"
              ]
            ]
          }
        },
        {
          "id": "sohbet-kilidi-ve-gelismis-gizlilik",
          "heading": "4. Sohbet Kilidi (Gizli Kod), IP Koruması ve Şifreli Yedekleme",
          "paragraphs": [
            "Telefonunuzu geçici olarak başkasına vermeniz gerektiğinde belirli sohbetleri ana ekrandan tamamen kaldırmak için \"Sohbet Kilidi\"ni etkinleştirebilirsiniz. Kilitli Sohbetler klasörünü bile listeden gizlemek için Kilitli Sohbetler > Ayarlar > \"Kilitli sohbetleri gizle\" seçeneğini açıp bir Gizli Kod (kelime veya emoji) belirleyin; artık o sohbetlere yalnızca arama çubuğuna gizli kodunuzu yazarak ulaşabilirsiniz.",
            "Ek olarak Ayarlar > Gizlilik > Gelişmiş menüsünden \"Aramalarda IP adresini koru\" ve \"Bağlantı önizlemelerini devre dışı bırak\" seçeneklerini açmak üçüncü taraf sunucuların IP adresinizi görmesini engeller. Mesajlarınız bulutta da güvende kalsın istiyorsanız Ayarlar > Sohbetler > Sohbet Yedeği > \"Uçtan uca şifreli yedekleme\" seçeneğini aktif hale getirin.",
            "Son olarak gizliliğin yalnızca uygulama içi mesajlarla sınırlı kalmaması için iki temel hesap denetimini düzenli yapın: Ayarlar > Bağlı Cihazlar ekranından iş veya okul bilgisayarlarında açık unuttuğunuz WhatsApp Web oturumlarını kapatın ve Ayarlar > Hesap > İki Adımlı Doğrulama menüsünden 6 haneli bir güvenlik PIN'i tanımlayarak SIM kart kopyalama veya yetkisiz cihaz aktarımına karşı hesabınızı kilitleyin."
          ],
          "callout": {
            "type": "tip",
            "title": "Bilinmeyen Arayanları Sessize Alın",
            "message": "Yurt dışı kaynaklı spam ve dolandırıcılık aramalarını engellemek için Ayarlar > Gizlilik > Aramalar menüsünden \"Bilinmeyen kullanıcıları sessize al\" seçeneğini açık konuma getirin; çağrı yine Aramalar sekmesinde görünür ama telefonunuz çalmaz."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "Kaybolan mesajlar silinmeden önce Google Drive veya iCloud'a yedeklenirse ne olur?",
        "answer": "Mesajın belirlenen süresi dolmadan yedek alınırsa mesaj geçici olarak yedeğe dahil olur; ancak yedek yeni bir cihaza geri yüklendiğinde mesajın süresi dolmuşsa WhatsApp bu mesajı otomatik olarak siler."
      },
      {
        "question": "Bir kez görüntülenen fotoğraf veya video alıcı tarafından açılmazsa ne kadar süre kalır?",
        "answer": "Gönderilen tek seferlik medya alıcı tarafından 14 gün boyunca açılmazsa süresi dolar ve sohbet ekranından otomatik olarak kaldırılır."
      },
      {
        "question": "Karşı taraf bir kez görüntülenen fotoğrafın ekran görüntüsünü almaya çalışırsa bana bildirim gelir mi?",
        "answer": "Hayır, karşı tarafa veya size ayrı bir bildirim gönderilmez; ancak güncel iOS ve Android sürümlerinde WhatsApp ekran görüntüsü ve ekran kaydını doğrudan engelleyerek alıcıya yalnızca siyah ekran/uyarı gösterir."
      },
      {
        "question": "Sohbet Kilidi için belirlediğim Gizli Kodu unutursam sohbetlerime nasıl ulaşırım?",
        "answer": "Ayarlar > Gizlilik > Sohbet Kilidi > \"Kilitli sohbetlerin kilidini aç ve temizle\" yolunu kullanabilirsiniz; ancak dikkat edin, bu güvenlik işlemi kilitli tüm sohbetlerin içeriğini ve medyalarını cihazdan silerek kilidi sıfırlar."
      },
      {
        "question": "Süreli mesajları açtığımda karşı tarafa bildirim gider mi?",
        "answer": "Evet. Bir sohbette süreli mesajları etkinleştirdiğinizde, süreyi değiştirdiğinizde veya kapattığınızda sohbet penceresinin ortasında her iki tarafın da görebileceği bir sistem bilgilendirme satırı görünür."
      }
    ]
  },
  {
    "id": "post-5",
    "slug": "iphone-ve-android-pil-omrunu-uzatma-yontemleri",
    "title": "iPhone ve Android’de Pil Ömrünü Uzatma ve Batarya Sağlığını Koruma Rehberi",
    "description": "Telefon şarjınızın çabuk bitmesini önleyin: Arka plan uygulama yenilemeleri, 120Hz ekran ayarları, 20-80 şarj kuralı ve pil sağlığı koruma yöntemleri.",
    "categorySlug": "teknoloji-mobil",
    "authorId": "author-3",
    "publishedAt": "2026-10-16",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "featured": false,
    "trending": true,
    "coverImage": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Pil Sağlığı",
      "Batarya",
      "iPhone",
      "Android",
      "Şarj Ömrü"
    ],
    "sources": [
      {
        "title": "Apple: iPhone pilini ve performansını anlama",
        "url": "https://support.apple.com/tr-tr/101575"
      },
      {
        "title": "Google Android Yardım: Pil ömrünü uzatma",
        "url": "https://support.google.com/android/answer/7664692?hl=tr"
      }
    ],
    "content": {
      "lead": "Akıllı telefonlarda \"günlük ekran süresi\" (pil ömrü) ile bataryanın yıllar içindeki \"maksimum kapasitesi\" (pil sağlığı) birbiriyle bağlantılı ama farklı iki kavramdır. Ekran, ağ ve arka plan ayarlarıyla tek şarjla günü rahatça çıkarabilir; doğru şarj ve ısı alışkanlıklarıyla lityum-iyon pilinizin kimyasal yıpranmasını yıllarca yavaşlatabilirsiniz.",
      "sections": [
        {
          "id": "temel-ayarlar",
          "heading": "1. Günlük Şarj Tüketimini Belirgin Biçimde Azaltan Sistem Ayarları",
          "paragraphs": [
            "Modern telefonlarda toplam enerji tüketiminin en büyük dilimini yüksek parlaklıklı ekran, sürekli baz istasyonu arayan hücresel modem (özellikle zayıf 5G kapsama alanlarında) ve arka planda konum/veri güncelleyen uygulamalar oluşturur. Kullanım konforunu bozmadan şu üç temel adımı uygulayarak günlük pil sürenizi ilk günden fark edilir ölçüde artırabilirsiniz:"
          ],
          "steps": [
            {
              "title": "1. Adım: Arka Plan Uygulama Yenilemeyi Seçici Olarak Kısıtlayın",
              "description": "Mesajlaşma, harita ve bankacılık uygulamaları dışındaki sosyal medya, alışveriş ve oyun uygulamalarının arka planda veri çekmesini kapatın. Bu işlem anlık bildirim almanızı engellemez; yalnızca uygulama kapalıyken akış yenileme tüketimini keser."
            },
            {
              "title": "2. Adım: Konum ve Hassas Konum İzinlerini Gözden Geçirin",
              "description": "Konum servislerinde \"Her Zaman\" iznine sahip tüm uygulamaları kontrol edin. Hava durumu widget'ı ve acil güvenlik uygulamaları haricindekileri \"Uygulamayı Kullanırken\" yapın; alışveriş ve sosyal medya uygulamalarında \"Tam Konum / Hassas Konum\" seçeneğini kapatın."
            },
            {
              "title": "3. Adım: OLED Koyu Mod, Otomatik Parlaklık ve Ekran Zaman Aşımı",
              "description": "OLED/AMOLED panel kullanan telefonlarda siyah pikseller tamamen kapalı kaldığından Koyu Mod (Dark Mode) yüksek parlaklıkta %15–%25'e varan enerji tasarrufu sağlar. Otomatik parlaklığı açık bırakın ve otomatik kilit süresini 30 saniye – 1 dakika olarak ayarlayın."
            }
          ]
        },
        {
          "id": "ios-android-ayar-tablosu",
          "heading": "2. iPhone (iOS) ve Android Pil Optimizasyon Ayarları Karşılaştırma Tablosu",
          "paragraphs": [
            "Aynı enerji tasarrufu özelliği iOS ve Android arayüzlerinde farklı menüler altında yer alır. Telefonunuzda hangi ayara nereden ulaşacağınızı aşağıdaki hızlı başvuru tablosundan takip edebilirsiniz:"
          ],
          "table": {
            "caption": "iPhone (iOS) ve Android cihazlarda temel pil ömrü ve batarya sağlığı ayar yolları",
            "headers": [
              "Optimizasyon Ayarı",
              "iPhone (iOS) Menü Yolu",
              "Android (Samsung / Pixel / Xiaomi) Yolu",
              "Ömrüne / Sağlığına Etkisi"
            ],
            "rows": [
              [
                "%80 Şarj Sınırı / Pili Koru",
                "Ayarlar > Pil > Şarj Etme (İyileştirilmiş Pil Şarjı veya %80–%95 Sınırı)",
                "Ayarlar > Pil > Pili Koru (Temel / Uyarlanabilir / Maksimum %80)",
                "Yüksek voltaj stresini keserek yıllık pil sağlığı kaybını ciddi oranda azaltır"
              ],
              [
                "Arka Plan Kısıtlaması",
                "Ayarlar > Genel > Arka Planda Uygulama Yenile",
                "Ayarlar > Pil > Arka Plan Kullanım Sınırları (Uyku / Derin Uyku)",
                "Bekleme (standby) modundaki sessiz şarj düşüşlerini önler"
              ],
              [
                "Ekran Yenileme Hızı (120Hz)",
                "Ayarlar > Erişilebilirlik > Hareket > Kare Hızını Sınırla (60Hz)",
                "Ayarlar > Ekran > Hareket Pürüzsüzlüğü (Uyarlanabilir veya Standart 60Hz)",
                "Gerektiğinde 60Hz'e çekmek yoğun okumada ekran tüketimini düşürür"
              ],
              [
                "Hep Açık Ekran (AOD)",
                "Ayarlar > Ekran ve Parlaklık > Hep Açık Ekran (Duvar Kağıdını Kapat)",
                "Ayarlar > Kilit Ekranı ve AOD > Gösterim: Dokunulduğunda Göster",
                "Özellikle masada uzun süre kalan telefonlarda günlük %5–%10 tasarruf sağlar"
              ],
              [
                "5G / 4.5G Ağ Seçimi",
                "Ayarlar > Hücresel > Ses ve Veri > 5G Otomatik veya LTE",
                "Ayarlar > Bağlantılar > Mobil Ağlar > Şebeke Modu (4.5G/LTE)",
                "Zayıf 5G sinyalli bölgelerde modem ısınmasını ve aşırı pil tüketimini önler"
              ],
              [
                "Pil Tüketim Analizi",
                "Ayarlar > Pil > Son 24 Saat / 10 Gün (Aktiviteye Göre Göster)",
                "Ayarlar > Pil > Pil Kullanımı (Ekran açık / arka plan detayı)",
                "Hatalı çalışan veya arka planda takılı kalan uygulamaları tespit eder"
              ]
            ]
          }
        },
        {
          "id": "sarj-ve-isi",
          "heading": "3. Lityum-İyon Batarya Sağlığını Koruyan Şarj ve Isı Kuralları",
          "paragraphs": [
            "Lityum-iyon bataryaların kimyasal yaşlanmasını hızlandıran iki ana düşman vardır: yüksek sıcaklık (35°C üzeri) ve bataryanın uzun süre aşırı düşük (%0–%10) ya da tam dolu (%100) yüksek voltaj uçlarında bekletilmesi. Şarj döngüsü (cycle count), telefonu şarja kaç kez taktığınızla değil toplamda %100'lük kapasiteyi ne kadar tükettiğinizle hesaplanır; örneğin bir gün %50 harcayıp şarj etmek ve ertesi gün yine %50 harcamak toplamda yalnızca 1 tam döngü sayılır.",
            "Bu nedenle telefonun şarjının tamamen bitmesini beklemek eski nikel pillerden kalma yanlış bir alışkanlıktır. Günlük kullanımda şarjı %20 ile %80–%85 aralığında tutmak ve yeni iPhone/Android modellerindeki yerleşik %80 şarj sınırını açmak, 2–3 yıl sonunda maksimum kapasitenin çok daha yüksek kalmasını sağlar."
          ],
          "bullets": [
            "Şarjdayken Ağır Oyun ve Video İşlemden Kaçının: Hızlı şarjın oluşturduğu kimyasal ısı ile işlemci/GPU ısısı birleştiğinde batarya 40°C'nin üzerine çıkar; bu sıcaklık hücre yapısında geri dönülmez kapasite kaybı yaratır.",
            "Kalın Kılıf ve Kablosuz Şarj Isısı: Hızlı kablosuz şarj (Qi/MagSafe) kablolu şarja göre daha fazla enerji ısıya dönüştürür. Telefon belirgin biçimde ısınıyorsa kalın kılıfı çıkarın veya günlük şarjda USB-PD/PPS sertifikalı kablolu adaptör kullanın.",
            "Gece Şarjı ve Yastık Altı Riski: Telefonu gece şarja takıyorsanız mutlaka \"İyileştirilmiş Pil Şarjı\" / \"Uyarlanabilir Şarj\" özelliğini açın ve cihazı ısıyı hapseden yatak/yastık üzerine değil sert ve serin bir yüzeye koyun."
          ]
        },
        {
          "id": "hayalet-tuketim-tespiti",
          "heading": "4. Pil Grafiğini Okuyarak Hayalet Tüketimi Yakalama",
          "paragraphs": [
            "Telefonunuzu hiç kullanmadığınız gece saatlerinde şarjınız %10–%15 oranında düşüyorsa sorun batarya sağlığınız değil, arka planda uykuya geçmeyen bir uygulama veya zayıf hücresel sinyal olabilir. Ayarlar > Pil ekranında grafikteki dik iniş saatlerine dokunarak o saat diliminde \"Ekran Kapalı\" (arka plan) süresi yüksek olan uygulamaları inceleyin.",
            "Son zamanlarda güncellenen bir sosyal medya veya mesajlaşma uygulaması arka planda takılı kalıyorsa uygulamanın önbelleğini temizleyin (Android) veya kaldırıp yeniden kurun. Ayrıca açık olan gereksiz widget'lar, canlı duvar kağıtları ve yüksek klavye titreşim (haptic) geri bildirimi de gün boyu birikimli tüketim oluşturur."
          ],
          "callout": {
            "type": "tip",
            "title": "Düşük Güç Modunu Akıllı Kullanın",
            "message": "Uzun bir yolculukta veya prizden uzak kaldığınızda iOS'ta \"Düşük Güç Modu\", Android'de \"Güç Tasarrufu\" açmak; 120Hz ekranı 60Hz'e sabitler, arka plan e-posta eşitlemesini durdurur ve işlemci tepe frekansını sınırlandırarak pil ömrünü acil durumlarda saatlerce uzatır."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "Hızlı şarj adaptörü kullanmak telefonun pil sağlığını bozar mı?",
        "answer": "USB-PD veya PPS sertifikalı orijinal/lisanslı hızlı şarj adaptörleri, batarya %80'e yaklaştıkça akımı otomatik olarak düşürdüğü için tek başına zararlı değildir. Bataryayı yıpratan asıl etken hızlı şarjın kendisi değil, şarj sırasında oluşan yüksek ısıdır (örneğin sıcak ortamda veya şarjdayken oyun oynarken)."
      },
      {
        "question": "Telefonu gece boyunca şarjda bırakmak zararlı mı?",
        "answer": "Modern iPhone ve Android cihazlar pil %100'e ulaştığında akımı keser; ancak pilin saatlerce %100 voltajda beklemesi kimyasal yaşlanmayı bir miktar hızlandırır. Gece şarj alışkanlığınız varsa iOS'taki \"İyileştirilmiş Pil Şarjı\" veya Android'deki \"Uyarlanabilir Pil Koruması\"nı açarak cihazın uyanma saatinize kadar %80'de beklemesini sağlayabilirsiniz."
      },
      {
        "question": "Pil sağlığı yüzde kaçın altına düştüğünde batarya değişimi gerekir?",
        "answer": "Apple ve büyük Android üreticileri, maksimum pil kapasitesi %80'in altına indiğinde bataryayı servis sınırına ulaşmış kabul eder. Bu seviyenin altında hem günlük ekran süresi belirgin biçimde kısalır hem de soğuk havalarda veya ağır yükte ani kapanmalar yaşanabilir."
      },
      {
        "question": "Arka plandaki uygulamaları sürekli kaydırıp kapatmak pil tasarrufu sağlar mı?",
        "answer": "Hayır, aksine pil tüketimini artırabilir. Hem iOS hem Android, son kullanılanlar listesindeki uygulamaları RAM'de dondurarak neredeyse sıfır güçle bekletir. Sık kullandığınız uygulamaları sürekli zorla kapatıp yeniden açmak işlemcinin uygulamayı baştan yüklemesine ve daha fazla enerji harcamasına yol açar."
      },
      {
        "question": "Yeni bir yazılım güncellemesinden sonra pilin 1–2 gün hızlı bitmesi normal mi?",
        "answer": "Evet. Büyük iOS veya Android güncellemelerinden sonraki ilk 24–48 saat içinde işletim sistemi fotoğraf arşivini yeniden indeksler, uygulama kodlarını derler ve pil kullanım modelini kalibre eder. Bu geçici süreç tamamlandığında tüketim normale döner."
      }
    ]
  },
  {
    "id": "post-7",
    "slug": "oyunlarda-fps-artirma-ve-gecikme-azaltma-rehberi",
    "title": "PC Oyunlarında FPS Artırma ve Giriş Gecikmesini (Input Lag) Azaltma Rehberi",
    "description": "Windows 11/10 oyun modu, ekran kartı denetim masası ayarları, RAM optimizasyonu ve FPS artırma tüyoları.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-14",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "featured": true,
    "trending": true,
    "coverImage": "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "FPS Artırma",
      "NVIDIA",
      "AMD",
      "Oyun",
      "Windows 11",
      "Donanım"
    ],
    "sources": [
      {
        "title": "Microsoft: Windows 11 pencere modunda oyun iyileştirmeleri",
        "url": "https://support.microsoft.com/en-us/windows/hardware/display-graphics/optimizations-for-windowed-games-in-windows-11"
      },
      {
        "title": "NVIDIA Resmi Sürücü ve Reflex Kaynakları",
        "url": "https://www.nvidia.com/Download/index.aspx"
      },
      {
        "title": "AMD Software: Adrenalin Edition",
        "url": "https://www.amd.com/en/support/download/drivers.html"
      }
    ],
    "content": {
      "lead": "Valorant, Counter-Strike 2, Warzone veya Apex Legends gibi rekabetçi oyunlarda akıcı bir deneyim yalnızca ekranda görünen ortalama FPS sayısıyla belirlenmez; karelerin eşit aralıklarla üretilmesi (frametime) ve fare hareketinin ekrana yansıma süresi (input lag) en az FPS kadar kritiktir. Donanım değiştirmeden Windows 11, NVIDIA/AMD sürücüleri ve BIOS ayarlarıyla gerçek performans kazanmanın yollarını derledik.",
      "sections": [
        {
          "id": "frametime-ve-1-low",
          "heading": "1. Ortalama FPS Yetmez: Frametime ve %1 Low (1% Low) FPS Kavramı",
          "paragraphs": [
            "Bir oyunda ortalama 200 FPS aldığınız halde ekranda anlık takılmalar (stutter) hissediyorsanız sorun ortalama FPS değil, \"frametime\" tutarsızlığıdır. Frametime, iki kare arasında geçen milisaniye cinsinden süredir: sabit 200 FPS her karenin tam 5 ms'de bir üretildiği anlamına gelir; ancak bir sahnede kare süresi aniden 35 ms'ye sıçradığında gözünüz bunu bariz bir donma olarak algılar.",
            "Bu nedenle gerçek akıcılığı ölçen metrik \"%1 Low FPS\" (en yavaş %1'lik kare diliminin ortalaması) değeridir. Örneğin ortalama 240 FPS ama %1 Low 55 FPS veren bir sistem, sabit 160 FPS ve %1 Low 140 FPS veren bir sistemden çok daha kasıyor gibi hissettirir. %1 Low düşüşlerinin başlıca nedenleri kapalı RAM XMP/EXPO profili, tek kanal RAM kullanımı, işlemci darboğazı, termal hız düşümü veya arka planda disk/CPU tüketen uygulamalardır."
          ],
          "callout": {
            "type": "info",
            "title": "Monitör Yenileme Hızını (Hz) Kontrol Edin",
            "message": "Yeni 144Hz, 165Hz veya 240Hz monitör alan kullanıcıların önemli bir kısmı Windows varsayılanı olan 60Hz'de oyun oynar. Ayarlar > Sistem > Ekran > Gelişmiş Ekran menüsünden yenileme hızınızın monitörün en yüksek değerinde olduğunu doğrulayın."
          }
        },
        {
          "id": "windows-nvidia-amd-tablosu",
          "heading": "2. Windows 11, NVIDIA Denetim Masası ve AMD Adrenalin Ayarları Etki Tablosu",
          "paragraphs": [
            "İnternetteki kayıt defteri (regedit) komutları veya üçüncü taraf \"FPS Booster\" yazılımları çoğunlukla ölçülebilir fayda sağlamadığı gibi sistem kararlılığını bozar. Bunun yerine doğrudan ölçülebilir FPS ve gecikme kazanımı sunan resmi sistem ve sürücü ayarlarını aşağıdaki tabloya göre yapılandırın:"
          ],
          "table": {
            "caption": "Windows 11, NVIDIA, AMD ve BIOS ayarlarının FPS ve giriş gecikmesine gerçek etkisi",
            "headers": [
              "Platform ve Ayar Adı",
              "Önerilen Ayar",
              "FPS / Gecikme Etkisi",
              "Not ve Kullanım Koşulu"
            ],
            "rows": [
              [
                "Windows 11: Oyun Modu (Game Mode)",
                "Açık",
                "Arka plan Windows Update ve bildirim kesintilerini azaltarak %1 Low'u korur",
                "Tüm sistemlerde açık bırakılması önerilir"
              ],
              [
                "Windows 11: Donanım Hızlandırmalı GPU Zamanlaması (HAGS)",
                "Açık",
                "Güncel GPU'larda CPU yükünü hafifletir; DLSS Frame Generation için şarttır",
                "Çok eski ekran kartlarında takılma yaparsa kapatıp karşılaştırın"
              ],
              [
                "Windows 11: Pencere Modunda Oyun İyileştirmeleri",
                "Açık",
                "Kenarlıksız tam ekran (Borderless) modunda flip-model ile gecikmeyi düşürür",
                "DirectX 10/11 oyunlarında alt-tab hızını ve gecikmeyi iyileştirir"
              ],
              [
                "NVIDIA Denetim Masası: Güç Yönetimi Modu",
                "Oyun profilinde Maksimum Performansı Tercih Et",
                "GPU saat hızının oyun içinde anlık düşmesini engeller",
                "Genel ayarlarda \"Normal\" bırakın; aksi halde masaüstünde güç tüketimi ve sıcaklık artar"
              ],
              [
                "NVIDIA: Düşük Gecikme Oranı / Oyun İçi Reflex",
                "Oyun içi Reflex: Açık (+ Takviye); yoksa sürücüde Açık",
                "GPU %99 yükteyken render kuyruğunu boşaltarak input lag'ı ciddi oranda azaltır",
                "Oyun NVIDIA Reflex destekliyorsa sürücüdeki Low Latency ayarını geçersiz kılar"
              ],
              [
                "NVIDIA: Doku Süzme – Kalite & Gölgelendirici Önbelleği",
                "Yüksek Performans / Sınırsız veya 10 GB",
                "Küçük GPU yükü kazancı ve shader derlenme takılmalarında azalma",
                "SSD boş alanınız yeterliyse önbellek boyutunu artırmak %1 Low'u iyileştirir"
              ],
              [
                "AMD Adrenalin: Radeon Anti-Lag / Anti-Lag 2",
                "Açık",
                "CPU-GPU senkronizasyonunu sıkılaştırarak GPU darboğazında gecikmeyi kısaltır",
                "Anti-Lag 2 destekli oyunlarda (örn. CS2) oyun içi menüden etkinleştirin"
              ],
              [
                "BIOS: RAM XMP / EXPO ve Resizable BAR (SAM)",
                "Etkin (Enabled)",
                "CPU odaklı rekabetçi oyunlarda ortalama FPS ve %1 Low'da %10–%20'ye varan artış",
                "RAM'lerin anakartta çift kanal (genellikle 2. ve 4. slot) takılı olduğundan emin olun"
              ]
            ]
          }
        },
        {
          "id": "vsync-gsync-freesync-reflex",
          "heading": "3. V-Sync, G-Sync / FreeSync, NVIDIA Reflex ve AMD Anti-Lag İlişkisi",
          "paragraphs": [
            "Giriş gecikmesi (input lag) konusunda en büyük kafa karışıklığı V-Sync, değişken yenileme hızı (VRR: G-Sync / FreeSync) ve düşük gecikme teknolojilerinin nasıl birlikte çalışacağıdır. Geleneksel V-Sync tek başına açıldığında ekran kartı monitörün yenileme döngüsünü beklediği için kare tamponu dolar ve belirgin bir fare gecikmesi oluşur; bu yüzden VRR kapalıyken rekabetçi oyunlarda V-Sync kapatılır.",
            "Ancak G-Sync veya FreeSync destekli bir monitörünüz varsa senaryo tamamen değişir. Modern düşük gecikmeli ve sıfır yırtılmalı (tearing) altın standart kurulum şu şekilde çalışır: Monitörde ve sürücüde G-Sync/FreeSync açık, sürücü denetim masasında V-Sync açık (oyun içi V-Sync kapalı) ve kare hızı monitör tazeleme hızının 3–4 FPS altında sınırlandırılmış (örneğin 144Hz monitörde 140 FPS, 240Hz monitörde 235 FPS). Oyunda NVIDIA Reflex açıksa, V-Sync + G-Sync kombinasyonunda Reflex bu kare sınırını otomatik olarak sizin yerinize koyar."
          ],
          "steps": [
            {
              "title": "Senaryo A: Akıcı ve Yırtılmasız Oyun (G-Sync / FreeSync Monitör)",
              "description": "G-Sync/FreeSync Açık + Sürücüden V-Sync Açık (oyun içi kapalı) + NVIDIA Reflex Açık (veya oyun içi/RTSS FPS limiti = Monitör Hz - 3). Kare hızı VRR aralığında kaldığı için V-Sync gecikmesi devreye girmez ve yırtılma tamamen yok olur."
            },
            {
              "title": "Senaryo B: Saf Rekabetçi E-Spor (En Düşük Gecikme Odaklı)",
              "description": "Sisteminiz monitör yenileme hızının çok üzerinde (örneğin 144Hz ekranda 350+ FPS) kare üretebiliyorsa G-Sync/FreeSync ve V-Sync kapalı bırakılabilir. Bu durumda mutlaka oyun içi NVIDIA Reflex (Açık + Takviye) veya AMD Anti-Lag 2 açın."
            },
            {
              "title": "GPU %99 Yük Kuralını Unutmayın",
              "description": "Ekran kartı kullanımı sürekli %99–100'e vuruyorsa render kuyruğu dolar ve gecikme sıçrar. Reflex/Anti-Lag desteklemeyen oyunlarda FPS'i kararlı olarak tutabildiğiniz bir değere sabitleyerek GPU kullanımını %90–95 bandında tutmak hem frametime grafiğini düzleştirir hem giriş gecikmesini azaltır."
            }
          ]
        },
        {
          "id": "sicaklik-ve-termal-darbogaz",
          "heading": "4. Sıcaklık, Termal Darboğaz (Throttling) ve Arka Plan Temizliği",
          "paragraphs": [
            "Yazılım ayarları ne kadar kusursuz olursa olsun işlemci (CPU) veya ekran kartı (GPU) güvenli sıcaklık eşiğini (çoğu masaüstü/laptop bileşeninde 85–95°C bandı) aştığında donanım kendini korumak için saat hızını sert biçimde düşürür (Thermal Throttling). Oyun ilk 10 dakikada akıcıyken sonradan ani FPS düşüşleri başlıyorsa sorunun kaynağı büyük olasılıkla termal darboğazdır.",
            "MSI Afterburner, NVIDIA/AMD yerleşik performans katmanı veya HWiNFO ile oyun içi CPU/GPU sıcaklıklarını ve saat hızlarını izleyin. Tozlanmış fan ızgaralarının temizlenmesi, kurumuş termal macunun yenilenmesi ve laptoplarda alt hava girişini açan bir soğutucu/stant kullanımı, yazılımsal ayarlarla elde edilemeyecek kadar büyük kararlılık artışı sağlar. Ayrıca oyun sırasında tarayıcı sekmelerini (donanım hızlandırma kullanan video oynatıcıları) ve gereksiz ekran kayıt/overlay araçlarını kapatın."
          ],
          "callout": {
            "type": "tip",
            "title": "Pencere ve Tam Ekran İpucu",
            "message": "Windows 11'de \"Pencere Modunda Oyun İyileştirmeleri\" açıkken modern DX12 ve Vulkan oyunları Kenarlıksız Tam Ekran (Borderless Windowed) modunda özel tam ekranla neredeyse aynı gecikme ve FPS'i verir; eski DX9/DX11 oyunlarında ise Özel Tam Ekran (Exclusive Fullscreen) hâlâ daha kararlı olabilir."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "BIOS'tan XMP veya EXPO açmak FPS'i gerçekten artırır mı?",
        "answer": "Evet. DDR4/DDR5 bellekler XMP/EXPO açılmadığında düşük temel JEDEC frekansında çalışır. Profili etkinleştirmek özellikle işlemciye yüklenen rekabetçi oyunlarda (Valorant, CS2, Fortnite) hem ortalama FPS'i hem de %1 Low akıcılığını %10 ila %20 oranında iyileştirebilir."
      },
      {
        "question": "V-Sync, G-Sync ve NVIDIA Reflex aynı anda nasıl ayarlanmalı?",
        "answer": "Yırtılmasız ve düşük gecikmeli bir deneyim için monitörde G-Sync/FreeSync'i açın, NVIDIA Denetim Masası'ndan V-Sync'i Açık yapın (oyun içi V-Sync'i kapalı tutun) ve oyunda NVIDIA Reflex'i Açık konuma getirin. Reflex yoksa kare hızını monitör Hz değerinizin 3–4 FPS altına sabitleyin."
      },
      {
        "question": "FPS sayacım yüksek görünüyor ama oyun akıcı değil ve takılıyor, neden?",
        "answer": "Yüksek ortalama FPS'e rağmen takılma hissi, frametime dalgalanması ve düşük %1 Low FPS'ten kaynaklanır. Tek kanal RAM, kapalı XMP, arka planda yüksek CPU kullanan uygulamalar, bozuk ekran kartı sürücüsü veya dolmak üzere olan SSD bu takılmaların en yaygın sebepleridir."
      },
      {
        "question": "Üçüncü taraf \"FPS Booster\" veya RAM temizleme programları işe yarar mı?",
        "answer": "Çoğunlukla hayır. Bu araçlar Windows'un bellekte tuttuğu önbelleği silerek oyunların verileri diskten tekrar okumasına ve mikro takılmaların artmasına neden olabilir. En güvenli ve ölçülebilir sonuç, Windows Oyun Modu, temiz sürücü kurulumu ve gereksiz başlangıç uygulamalarının Görev Yöneticisi'nden kapatılmasıyla alınır."
      },
      {
        "question": "Oyunlarda FPS sınırı (FPS Cap) koymak gecikmeyi artırır mı yoksa azaltır mı?",
        "answer": "Doğru kullanıldığında azaltır. Sınırsız FPS ekran kartını sürekli %99–100 yükte çalıştırıyorsa render kuyruğu şişer ve giriş gecikmesi artar; ayrıca sistem ısınır. FPS'i sisteminizin rahatça koruduğu kararlı bir limite (veya VRR aralığına) sabitlemek daha tutarlı frametime ve daha düşük gecikme sağlar."
      }
    ]
  },
  {
    "id": "post-8",
    "slug": "ekran-karti-surucu-guncelleme-ve-temiz-kurulum-rehberi",
    "title": "Ekran Kartı Sürücü Güncelleme ve DDU ile Temiz Kurulum Rehberi (NVIDIA & AMD)",
    "description": "NVIDIA GeForce, AMD Radeon ve Intel Arc ekran kartı sürücüsü nasıl güncellenir? Güvenli Modda DDU ile eski sürücü kalıntılarını silme ve temiz kurulum adımları.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-12",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "featured": false,
    "trending": false,
    "coverImage": "https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Ekran Kartı",
      "DDU",
      "Sürücü Güncelleme",
      "NVIDIA",
      "AMD"
    ],
    "sources": [
      {
        "title": "Microsoft: Windows sürücü güncellemeleri",
        "url": "https://support.microsoft.com/en-us/windows/hardware/drivers/automatically-get-recommended-and-updated-hardware-drivers"
      },
      {
        "title": "NVIDIA Resmi Sürücü İndirme Sayfası",
        "url": "https://www.nvidia.com/Download/index.aspx"
      },
      {
        "title": "AMD Radeon Sürücü ve Destek",
        "url": "https://www.amd.com/en/support/download/drivers.html"
      }
    ],
    "content": {
      "lead": "Oyunlarda ani takılmalar (stuttering), siyah ekran, DXGI_ERROR_DEVICE_HUNG çökmeleri, bozuk gölgelendiriciler veya yeni bir ekran kartına geçiş sonrası mavi ekran (BSOD) hatalarının en sık nedeni sistemde biriken bozuk grafik sürücüsü kalıntılarıdır. Bu rehberde hangi durumda standart güncellemenin yeterli olduğunu ve Güvenli Modda DDU (Display Driver Uninstaller) ile sıfırdan temiz kurulumun nasıl yapılacağını adım adım anlatıyoruz.",
      "sections": [
        {
          "id": "guncelleme-yontemleri-tablosu",
          "heading": "1. Hangi Yöntemi Seçmelisiniz? Sürücü Güncelleme Karşılaştırma Tablosu",
          "paragraphs": [
            "Her yeni oyun yaması çıktığında DDU ile sürücü kazımanıza gerek yoktur; gereksiz yere DDU kullanmak tüm oyun profillerinizi ve gölgelendirici önbelleğinizi sıfırlar. İhtiyacınıza en uygun güncelleme yöntemini aşağıdaki tablodan seçebilirsiniz:"
          ],
          "table": {
            "caption": "Ekran kartı sürücü güncelleme ve temiz kurulum yöntemlerinin karşılaştırması",
            "headers": [
              "Güncelleme Yöntemi",
              "Ne Zaman Tercih Edilmeli?",
              "Neleri Temizler?",
              "Tahmini Süre"
            ],
            "rows": [
              [
                "Standart Güncelleme (NVIDIA App / AMD Adrenalin)",
                "Sorunsuz çalışan sistemde rutin aylık güncelleme ve yeni oyun desteği",
                "Mevcut sürücünün üzerine yazar; denetim masası profillerini korur",
                "3–5 dakika"
              ],
              [
                "Sihirbaz İçi Temiz Kurulum / Fabrika Sıfırlama",
                "Güncelleme sonrası hafif FPS düşüşü veya ayar çakışması yaşandığında",
                "Kullanıcı profillerini sıfırlar, temel sürücü dosyalarını yeniler",
                "5–8 dakika"
              ],
              [
                "Güvenli Modda DDU ile Tam Temiz Kurulum",
                "Marka değişimi (AMD ↔ NVIDIA ↔ Intel), siyah ekran, BSOD, DXGI/TDR çökmesi veya eski sürüme dönüş",
                "Tüm kayıt defteri (registry), sürücü deposu (DriverStore) ve shader kalıntılarını siler",
                "15–20 dakika"
              ]
            ]
          }
        },
        {
          "id": "standart-surucu-guncelleme",
          "heading": "2. NVIDIA App, AMD Adrenalin ve Intel Arc Üzerinden Standart Güncelleme",
          "paragraphs": [
            "Sisteminizde çökme veya görüntü bozulması yoksa doğrudan üreticinin resmi indirme sayfasından (nvidia.com, amd.com veya intel.com) modelinize uygun WHQL onaylı kararlı sürücüyü indirip kurmanız yeterlidir. NVIDIA kullanıcıları kurulum ekranında \"Özel (Gelişmiş)\" > \"Temiz kurulum yap\" kutusunu, AMD kullanıcıları ise Adrenalin kurulum sihirbazında \"Ek Seçenekler > Fabrika Ayarlarına Sıfırla\" seçeneğini işaretleyerek ayar çakışmalarını en aza indirebilir.",
            "Dizüstü bilgisayar (laptop) kullanıcıları için önemli bir ayrıntı: Çoğu oyun laptopu hem dahili GPU (Intel Iris/UHD veya AMD Radeon Graphics) hem de harici GPU (RTX/RX) barındıran hibrit (Optimus/MUX) mimari kullanır. Önce dahili işlemci grafik sürücüsünü, ardından harici ekran kartı sürücüsünü güncellemek siyah ekran ve parlaklık kilidi sorunlarını önler."
          ]
        },
        {
          "id": "temiz-kurulum-adimlari",
          "heading": "3. Güvenli Modda DDU ile Tamamen Temiz Sürücü Kurulumu (Adım Adım)",
          "paragraphs": [
            "Ekran kartı markanızı değiştirdiyseniz, yeni sürücü sürümü sorun çıkardığı için eski bir sürüme (rollback) dönüyorsanız veya normal kurulum oyun çökmelerini gidermediyse Güvenli Modda DDU yöntemini sırasıyla uygulayın:"
          ],
          "steps": [
            {
              "title": "1. Adım: Güncel Sürücüyü ve DDU'yu Önceden Masaüstüne İndirin",
              "description": "İşleme başlamadan önce NVIDIA, AMD veya Intel'in resmi sitesinden kurmak istediğiniz WHQL sürücü dosyasını (.exe) ve Wagnardsoft'un resmi DDU arşivini indirip masaüstüne çıkartın."
            },
            {
              "title": "2. Adım: İnternet Bağlantısını Kesin",
              "description": "DDU mevcut sürücüyü kaldırdığı anda Windows Update'in arka planda eski bir sürücüyü otomatik kurup çakışma yaratmasını önlemek için Ethernet kablosunu çıkarın veya Wi-Fi'yi kapatın."
            },
            {
              "title": "3. Adım: Windows'u Güvenli Modda (Safe Mode) Başlatın",
              "description": "Klavyede Shift tuşuna basılı tutarak Başlat > Aç/Kapa > Yeniden Başlat'a tıklayın. Kurtarma ekranında Sorun Gider > Gelişmiş Seçenekler > Başlangıç Ayarları > Yeniden Başlat yolunu izleyin ve açılan listede 4 (Güvenli Mod) tuşuna basın."
            },
            {
              "title": "4. Adım: DDU Ayarlarını Kontrol Edip Sürücüyü Kaldırın",
              "description": "DDU'yu yönetici olarak açın. Seçenekler menüsünde en alttaki \"Windows Update'in sürücü indirmesini önle\" kutusunu işaretleyin. Sağ üstten Cihaz Türü: GPU ve mevcut ekran kartı markanızı seçip \"Temizle ve Yeniden Başlat\" butonuna basın (yeni ekran kartı takacaksanız \"Temizle ve Kapat\" seçin)."
            },
            {
              "title": "5. Adım: Çevrimdışı Kurulumu Tamamlayıp İnterneti Açın",
              "description": "Bilgisayar normal modda düşük çözünürlükle açıldığında internet hâlâ kapalıyken masaüstündeki güncel sürücü (.exe) dosyasını kurun. Kurulum bittiğinde bilgisayarı bir kez daha yeniden başlatın, ardından interneti bağlayın ve isterseniz DDU ayarındaki Windows Update kutusunu eski haline alın."
            }
          ],
          "callout": {
            "type": "warning",
            "title": "Güvenli Moda Girerken BitLocker ve PIN Uyarısı",
            "message": "Güvenli Modda Windows Hello PIN çalışmayabilir; oturum açmak için Microsoft hesabınızın gerçek parolasını (veya yerel hesap şifresini) bildiğinizden emin olun. Ayrıca diskinizde BitLocker şifrelemesi açıksa kurtarma anahtarınızı account.microsoft.com üzerinden not etmeden Güvenli Moda geçmeyin."
          }
        },
        {
          "id": "kurulum-sonrasi-kontroller",
          "heading": "4. Temiz Kurulum Sonrası Mutlaka Yapılması Gereken Kontroller",
          "paragraphs": [
            "DDU işlemi ekran kartına ait tüm ayar profillerini ve gölgelendirici (shader) önbelleğini sıfırladığı için, kurulumdan sonra açtığınız oyunların ilk 5–15 dakikasında kısa süreli takılmalar yaşanması tamamen normaldir; ekran kartınız gölgelendiricileri yeni sürücüyle baştan derlediğinde akıcılık normale döner.",
            "Kurulum bittikten sonra şu ayarları mutlaka yeniden doğrulayın:"
          ],
          "bullets": [
            "Monitör Yenileme Hızı (Hz): Windows Gelişmiş Ekran Ayarları'nda 144Hz/240Hz monitörünüz 60Hz'e dönmüş olabilir; hemen eski değerine alın.",
            "G-Sync / FreeSync ve Renk Aralığı: NVIDIA Denetim Masası veya AMD Adrenalin üzerinden G-Sync/FreeSync'i tekrar etkinleştirin ve çıkış dinamik aralığının \"Tam (0–255)\" olduğunu kontrol edin.",
            "Aygıt Yöneticisi Doğrulaması: Başlat'a sağ tıklayıp Aygıt Yöneticisi > Görüntü Bağdaştırıcıları altında ekran kartınızın adında sarı ünlem olmadığını ve sürücü sürümünün indirdiğiniz numarayla eşleştiğini teyit edin."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Her yeni ekran kartı sürücüsü çıktığında DDU kullanmak gerekir mi?",
        "answer": "Hayır. Rutin sürücü güncellemelerinde doğrudan NVIDIA App, AMD Adrenalin veya Intel Grafik Yazılımı üzerinden güncelleme yapmak yeterlidir. DDU yalnızca sürücü çökmesi, siyah ekran, eski sürüme dönme veya farklı marka ekran kartı takma durumlarında kullanılmalıdır."
      },
      {
        "question": "NVIDIA Game Ready Sürücüsü mü yoksa Studio Sürücüsü mü kurulmalı?",
        "answer": "Yeni çıkan oyunlar için en güncel optimizasyonlara ve DLSS yamalarına hemen erişmek istiyorsanız Game Ready sürücüsünü seçin. Premiere Pro, After Effects, Blender veya DaVinci Resolve gibi içerik üretim uygulamalarında maksimum kararlılık önceliğinizse Studio sürücüsünü tercih edin; Studio sürücüleri de oyunları sorunsuz çalıştırır."
      },
      {
        "question": "DDU ile sürücüyü sildikten sonra ekran çözünürlüğü çok büyüdü, normal mi?",
        "answer": "Evet, tamamen normaldir. Ekran kartı sürücüsü kaldırıldığında Windows geçici olarak \"Microsoft Temel Görüntü Bağdaştırıcısı\" sürücüsüyle açılır. Masaüstündeki güncel ekran kartı sürücüsünü kurup yeniden başlattığınızda çözünürlük ve yenileme hızı normale döner."
      },
      {
        "question": "Laptopumda hem Intel hem NVIDIA ekran kartı var, ikisini de DDU ile silmeli miyim?",
        "answer": "Sorun yalnızca harici oyun kartındaysa sadece NVIDIA (veya AMD) sürücüsünü DDU ile kaldırmanız yeterlidir. Ancak parlaklık ayarının kilitlenmesi veya harici monitör/MUX geçiş hataları yaşıyorsanız önce harici GPU'yu, ardından dahili GPU'yu temizleyip yeniden kurabilirsiniz."
      },
      {
        "question": "Yeni ekran kartı sürücüsü oyunlarımda FPS düşürdüyse eski sürüme nasıl dönerim?",
        "answer": "Üreticinin resmi sürücü arşivinden sorunsuz çalışan bir önceki WHQL sürümü indirin, interneti kesip Güvenli Modda DDU ile güncel sorunlu sürücüyü tamamen temizleyin ve çevrimdışı olarak indirdiğiniz kararlı eski sürümü kurun."
      }
    ]
  },
  {
    "id": "post-9",
    "slug": "steam-oyun-acilmiyor-hatasi-kesin-cozum-yollari",
    "title": "Steam Oyunu Açılmıyor Hatası: \"Çalışıyor\" Deyip Kapanma Sorunu Çözümü",
    "description": "Steam’de Oyna butonuna basınca \"Çalışıyor\" yazıp oyunun hiç açılmadan kapanması sorununa karşı dosya doğrulama, Visual C++ ve DirectX onarım adımları.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-10",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "featured": false,
    "trending": false,
    "coverImage": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Steam",
      "Oyun Hatası",
      "Visual C++",
      "DirectX",
      "Windows"
    ],
    "sources": [
      {
        "title": "Steam: Oyun dosyalarının bütünlüğünü doğrulama",
        "url": "https://help.steampowered.com/en/faqs/view/0C48-FCBD-DA71-93EB"
      },
      {
        "title": "Steam: Oyun başlatılamıyor sorun giderme",
        "url": "https://help.steampowered.com/en/faqs/view/5814-D9A3-BE42-62DF"
      }
    ],
    "content": {
      "lead": "Steam kütüphanenizde \"Oyna\" butonuna bastığınızda durum birkaç saniyeliğine \"Başlatılıyor / Çalışıyor\" olarak görünüp ekrana hiçbir pencere gelmeden tekrar \"Oyna\" butonuna dönüyorsa, oyun arka planda sessiz bir çökme yaşıyordur. Rastgele denemeler yapmak yerine belirtiye göre doğru onarım adımını uygulayarak sorunu dakikalar içinde çözebilirsiniz.",
      "sections": [
        {
          "id": "belirti-cozum-tablosu",
          "heading": "1. Hızlı Teşhis: Belirtiye Göre Sorun ve İlk Çözüm Tablosu",
          "paragraphs": [
            "Steam oyunlarının açılmamasının arkasında beş temel teknik sebep yatar. Ekranda gördüğünüz davranışa göre doğrudan ilgili çözümden başlamak size ciddi zaman kazandırır:"
          ],
          "table": {
            "caption": "Steam oyun açılmama belirtilerine göre neden ve öncelikli çözüm matrisi",
            "headers": [
              "Görülen Belirti",
              "En Yaygın Neden",
              "İlk Uygulanacak Çözüm",
              "İkinci Kontrol"
            ],
            "rows": [
              [
                "\"Çalışıyor\" deyip 2–5 sn sonra sessizce \"Oyna\"ya dönüyor",
                "Eksik Visual C++ / DirectX DLL'i veya bozuk oyun paketi",
                "Steam dosya bütünlüğü doğrulama + Visual C++ x86 & x64 kurulumu",
                "Olay Görüntüleyicisi'nden hatalı .dll adını kontrol et"
              ],
              [
                "\"VCRUNTIME140.dll\" veya \"MSVCP140.dll bulunamadı\"",
                "Microsoft Visual C++ 2015–2022 paketi eksik veya bozuk",
                "Microsoft resmi sitesinden hem x86 hem x64 sürümünü kur/onar",
                "Oyunun _CommonRedist klasöründeki kurulumları çalıştır"
              ],
              [
                "Easy Anti-Cheat / BattlEye logosu gelip oyun kapanıyor",
                "Bozuk anti-hile servisi, yönetici izni eksikliği veya RGB/VPN çakışması",
                "Oyun klasöründeki EasyAntiCheat_Setup / BattlEye onarımını çalıştır",
                "Antivirüs karantinasını ve RGB kontrol yazılımlarını kontrol et"
              ],
              [
                "\"Disk Yazma Hatası\" veya doğrulama sürekli %99'da takılıyor",
                "Kilitli kütüphane izinleri, bozuk indirme önbelleği veya disk hatası",
                "Steam > Ayarlar > Depolama > Klasörü Onar ve İndirme Önbelleğini Temizle",
                "Windows Defender \"Denetimli Klasör Erişimi\"ni kontrol et"
              ],
              [
                "Sadece tek bir oyunda kayıt/ayar klasörü oluşturulamadan kapanıyor",
                "Windows kullanıcı adında Türkçe karakter (ç, ğ, ş, ü, İ) veya OneDrive Belgelerim engeli",
                "Oyunu ve Steam'i İngilizce karakterli klasöre kur; OneDrive eşitlemesini duraklat",
                "Oyunun .exe dosyasını doğrudan yönetici olarak test et"
              ]
            ]
          }
        },
        {
          "id": "dosya-dogrulama",
          "heading": "2. Adım: Oyun Dosyalarını Doğrulama ve Steam Kütüphanesini Onarma",
          "paragraphs": [
            "İndirme sırasındaki kısa süreli internet kopmaları veya elektrik kesintileri oyunun kritik .exe ve .dll dosyalarının eksik yazılmasına yol açabilir. İlk olarak Steam'in yerleşik doğrulama ve kütüphane onarım araçlarını kullanın:"
          ],
          "steps": [
            {
              "title": "1. Adım: Oyun Dosyalarının Bütünlüğünü Doğrulayın",
              "description": "Steam kütüphanesinde açılmayan oyuna sağ tıklayın > Özellikler > Yüklü Dosyalar sekmesine girip \"Oyun dosyalarının bütünlüğünü doğrula\" butonuna basın. Eksik dosyalar tespit edilirse Steam otomatik olarak yeniden indirir."
            },
            {
              "title": "2. Adım: Steam Kütüphane Klasörünü Onarın",
              "description": "Doğrulama sonrası sorun sürüyorsa Steam > Ayarlar > Depolama bölümüne gidin, oyunun kurulu olduğu diskin yanındaki üç nokta (...) simgesine tıklayıp \"Klasörü onar\" (Repair Folder) seçeneğini çalıştırın."
            },
            {
              "title": "3. Adım: İndirme Önbelleğini Temizleyin",
              "description": "Oyun açılışta sürekli güncelleme veya bulut eşitleme döngüsünde takılı kalıyorsa Steam > Ayarlar > İndirmeler > \"İndirme Önbelleğini Temizle\" adımını uygulayıp Steam hesabınıza yeniden giriş yapın."
            }
          ]
        },
        {
          "id": "visual-cpp-ve-directx",
          "heading": "3. Adım: Visual C++ (x86 + x64), DirectX ve .NET Paketlerini Onarma",
          "paragraphs": [
            "Yeni format atılmış bilgisayarlarda veya Windows güncellemesi sonrasında oyunların bağlı olduğu çalışma zamanı (runtime) kütüphaneleri eksik kalabilir. Burada kullanıcıların en sık düştüğü tuzak, 64-bit Windows kullandıkları için yalnızca x64 Visual C++ paketini kurmaktır; oysa Steam istemcisi ve birçok oyun başlatıcısı 32-bit bileşenler içerdiğinden hem x86 hem x64 Microsoft Visual C++ 2015–2022 Redistributable paketlerinin birlikte kurulu olması şarttır.",
            "Önce Dosya Gezgini'nde C:\\Program Files (x86)\\Steam\\steamapps\\common\\Steamworks Shared\\_CommonRedist klasörüne girin. İçindeki vcredist, DirectX ve DotNet alt klasörlerinde bulunan kurulum dosyalarını sağ tıklayıp \"Yönetici olarak çalıştır\" diyerek kurun veya \"Onar\" (Repair) seçeneğiyle yenileyin. Hata verirse Microsoft'un resmi sayfasından güncel Visual C++ x86/x64 ve DirectX End-User Runtime paketlerini indirip kurun ve bilgisayarı yeniden başlatın."
          ],
          "callout": {
            "type": "warning",
            "title": "Rastgele Sitelerden Tekil .DLL Dosyası İndirmeyin",
            "message": "Eksik DLL hatası aldığınızda üçüncü taraf DLL sitelerinden tek dosya indirip System32 içine atmak sorunu genellikle 0xc000007b (mimari uyumsuzluğu) hatasına çevirir ve güvenlik riski taşır. Her zaman resmi Microsoft Visual C++ veya DirectX paketlerini kurun."
          }
        },
        {
          "id": "olay-goruntuleyicisi-ve-cakismalar",
          "heading": "4. Adım: Olay Görüntüleyicisi ile Kesin Teşhis, Başlatma Seçenekleri ve Çakışmalar",
          "paragraphs": [
            "Oyun hiçbir hata penceresi göstermeden kapanıyorsa, Windows arka planda çökmenin kesin sebebini kaydeder. Başlat menüsüne \"Olay Görüntüleyicisi\" (veya Win + R > eventvwr.msc) yazıp açın; Windows Günlükleri > Uygulama listesinde oyunun kapandığı saniyedeki kırmızı \"Hata\" kaydına tıklayın. Alt paneldeki \"Hatalı modül adı\" satırı size sorunun kaynağını doğrudan söyler (örneğin nvwgf2umx.dll veya amdxc64.dll ekran kartı sürücüsüne, ucrtbase.dll Windows/C++ paketine, rtsshooks.dll ise RivaTuner bindirmesine işaret eder).",
            "Ayrıca şu yaygın yazılım çakışmalarını tek tek eleyerek oyunu yeniden test edin:"
          ],
          "bullets": [
            "Bozuk Başlatma Seçeneklerini Temizleyin: Oyun Özellikler > Genel altındaki \"Başlatma Seçenekleri\" kutusunda önceden yazılmış komutlar (-dx11, -dx12, -vulkan, -high vb.) varsa tamamını silip deneyin.",
            "Bindirme (Overlay) Yazılımlarını Kapatın: Discord Arayüzü, MSI Afterburner / RivaTuner (RTSS), NVIDIA App veya Steam Arayüzü bazı oyunlarda (özellikle eski DX9/DX11 ve yeni anti-hile motorlarında) açılış çökmesine yol açabilir.",
            "Antivirüs ve Denetimli Klasör Erişimi: Windows Güvenliği > Virüs ve Tehdit Koruması > Koruma Geçmişi bölümünde oyunun .exe dosyasının karantinaya alınıp alınmadığını kontrol edin; \"Fidye Yazılımı Koruması > Denetimli Klasör Erişimi\" açıksa oyuna izin verin.",
            "Doğrudan .exe Testi: Yüklü Dosyalar > \"Göz at\" diyerek oyunun klasörünü açıp ana .exe dosyasına doğrudan çift tıklayın. Steam'in gizlediği gerçek Windows hata kutusu (eksik DLL veya izin hatası) bu şekilde ekranda görünür."
          ],
          "callout": {
            "type": "tip",
            "title": "Steam'i Yönetici Olarak Çalıştırma Kontrolü",
            "message": "Bir oyunu yönetici olarak çalıştırmayı denediğinizde Steam normal izinle çalışıyorsa ikisi iletişim kuramaz ve oyun açılmaz. Test sırasında Steam'den tamamen çıkıp (Sol üst Steam > Çıkış) Steam'i yönetici olarak başlatmayı deneyin."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "Steam'de dosya bütünlüğünü doğrulamak oyun içi kayıt (save) dosyalarımı siler mi?",
        "answer": "Hayır. Doğrulama işlemi yalnızca bozuk veya eksik oyun kurulum dosyalarını yeniler; Steam Cloud yedeklerinize ve Belgelerim/AppData klasöründeki yerel kayıt dosyalarınıza dokunmaz. Yalnızca kurulu oyun modlarınız varsa orijinal dosyalarla değiştirilebilir."
      },
      {
        "question": "64-bit Windows kullanıyorum, yine de Visual C++ x86 sürümünü kurmam gerekir mi?",
        "answer": "Evet. 64-bit Windows sistemlerde bile Steam istemcisinin kendisi ve pek çok oyunun yardımcı modülleri 32-bit kütüphanelere ihtiyaç duyar. Bu nedenle Microsoft'un resmi sayfasından hem x86 hem de x64 Visual C++ 2015–2022 paketlerini kurmalısınız."
      },
      {
        "question": "İndirme önbelleğini temizlemek bilgisayarımdaki yüklü oyunları siler mi?",
        "answer": "Hayır. İndirme önbelleği temizlendiğinde yüklü oyunlarınız ve kayıtlarınız tamamen korunur; yalnızca geçici önbellek sıfırlanır ve güvenlik gereği Steam hesabınıza tekrar giriş yapmanız istenir."
      },
      {
        "question": "Oyun Görev Yöneticisi'nde açık görünüyor ama ekrana görüntü gelmiyor, ne yapmalıyım?",
        "answer": "Oyun çözünürlük veya tam ekran yapılandırma dosyası bozulduğu için ekran dışında başlatılıyor olabilir. Görev Yöneticisi'nden işlemi sonlandırın, oyunun Özellikler > Başlatma Seçenekleri kutusuna geçici olarak \"-windowed\" yazarak pencere modunda açmayı deneyin ve ekran kartı sürücünüzü güncelleyin."
      },
      {
        "question": "Oyun yalnızca başka bir diske (D: veya harici SSD) taşıyınca açılmamaya başladı, neden?",
        "answer": "Harici diskler exFAT dosya sistemiyle biçimlendirildiyse bazı modern oyunlar ve anti-hile sistemleri dosya izinleri nedeniyle çalışmaz. Steam kütüphanesi kurulu sürücünün NTFS formatında olduğunu ve Steam > Ayarlar > Depolama üzerinden klasör onarımının yapıldığını kontrol edin."
      }
    ]
  }
];
