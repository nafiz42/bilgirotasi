import { Post } from "@/types";

export const bilgirotasiOyunAPosts: Post[] = [
  {
    "id": "bilgirotasi-cs2-fps",
    "slug": "cs2-fps-gosterme-ve-performans-ipuclari",
    "title": "CS2 FPS Gösterme Komutu ve Telemetri Ayarları (cl_showfps & Steam Sayacı - 2026)",
    "description": "Counter-Strike 2’de (CS2) FPS, ping ve ms göstergesi nasıl açılır? cl_showfps konsol komutu, yeni oyun içi telemetri ayarları ve Steam FPS sayacı rehberi.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2027-01-01",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1614294148960-9aa740632a87?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "CS2",
      "cs2 fps gösterme",
      "cl_showfps",
      "Counter-Strike 2",
      "FPS Gösterme",
      "Konsol Komutları",
      "Oyun Performansı"
    ],
    "sources": [
      {
        "title": "Dexerto: CS2’de FPS gösterme yöntemleri (İngilizce)",
        "url": "https://dexerto.com/counter-strike-2/how-to-show-fps-in-cs2-counter-strike-2-fps-command-2274924"
      },
      {
        "title": "Total CS: cl_hud_telemetry_frametime_show komutu (İngilizce)",
        "url": "https://totalcsgo.com/commands/clhudtelemetryframetimeshow"
      },
      {
        "title": "Total CS: cl_showfps komutu (İngilizce)",
        "url": "https://totalcsgo.com/commands/clshowfps"
      }
    ],
    "content": {
      "lead": "Counter-Strike 2 (CS2) oynarken anlık kare hızını (FPS), ağ gecikmesini (ms/ping) ve kare süresi dalgalanmalarını takip etmek, takılma veya gecikme sorunlarının kaynağını bulmanın en hızlı yoludur. CS:GO dönemindeki net_graph 1 komutu CS2’de yerini oyun içi \"Telemetri\" menüsüne ve cl_showfps komutuna bırakmıştır. Bu rehberde konsol açmadan menüden, geliştirici konsoluyla ve Steam arayüzüyle FPS sayacını nasıl etkinleştireceğinizi, komut farklarını ve ani FPS düşüşlerini giderme yollarını adım adım bulabilirsiniz.",
      "sections": [
        {
          "id": "cs2-telemetri-ile-fps-gosterme",
          "heading": "1. Yöntem: CS2 Oyun İçi Telemetri Ayarları ile FPS ve Ping Gösterme",
          "paragraphs": [
            "CS2’de herhangi bir konsol komutu yazmadan, doğrudan oyun ayarları içindeki Telemetri bölümü üzerinden hem FPS hem de ağ gecikmesi (ping, paket kaybı ve paket düzensizliği/jitter) verilerini ekranın sağ üst köşesinde gösterebilirsiniz.",
            "Bu yöntem ekranı gereksiz teknik satırlarla doldurmadan okunaklı bir görünüm sunar. Üstelik \"Koşullar Kötüyse\" seçeneğini işaretlerseniz sayaç normalde gizli kalır ve yalnızca kare süresi yükseldiğinde veya bağlantı bozulduğunda ekranda belirir."
          ],
          "steps": [
            {
              "title": "1. Adım: Oyun Ayarlarını Açın",
              "description": "CS2 ana ekranında sol üst köşedeki çark (Ayarlar) simgesine tıklayın ve üst sekmeden \"Oyun\" (Game) bölümüne geçin."
            },
            {
              "title": "2. Adım: Telemetri Bölümü’ne İnin",
              "description": "Oyun sekmesinin alt kısmında yer alan \"Telemetri\" (Telemetry) başlığını bulun."
            },
            {
              "title": "3. Adım: Kare Süresi ve FPS Gösterimini Etkinleştirin",
              "description": "\"Kare süresini ve FPS’yi göster\" (Show Frame Time and FPS) seçeneğini \"Her Zaman\" (Always) veya \"Koşullar Kötüyse\" olarak ayarlayın."
            },
            {
              "title": "4. Adım: Ping ve Paket Kaybını Ekleyin",
              "description": "Aynı menüden \"Ping’i göster\" ve \"Ağ sorunlarını göster\" seçeneklerini de \"Her Zaman\" yaparak tam bir performans ve ağ takip ekranı elde edin."
            }
          ],
          "callout": {
            "type": "tip",
            "title": "Neden Telemetri Menüsü Tercih Edilmeli?",
            "message": "cl_showfps 1 yalnızca FPS sayısını gösterirken, Telemetri menüsü kare oluşturma süresini (ms) ve ağ jitter değerini de gösterir. Böylece takılmanın ekran kartından mı yoksa internet bağlantısından mı kaynaklandığını kolayca ayırt edebilirsiniz."
          }
        },
        {
          "id": "cs2-konsol-komutu-cl-showfps",
          "heading": "2. Yöntem: Geliştirici Konsolu ile FPS Gösterme Kodu (cl_showfps) ve Komut Tablosu",
          "paragraphs": [
            "Hızlıca geliştirici konsolundan FPS sayacını açıp kapatmak istiyorsanız CS2’de yerleşik olarak bulunan cl_showfps ve telemetri konsol komutlarını kullanabilirsiniz. Bunun için öncelikle geliştirici konsolunun oyun ayarlarından açık olması gerekir."
          ],
          "steps": [
            {
              "title": "1. Adım: Geliştirici Konsolunu Etkinleştirin",
              "description": "Ayarlar > Oyun sekmesinde \"Geliştirici Konsolunu Etkinleştir (~)\" seçeneğini \"Evet\" konumuna getirin."
            },
            {
              "title": "2. Adım: Konsolu Açın ve Kodu Yazın",
              "description": "Klavyede ESC tuşunun altındaki \"~\" veya \"é\" tuşuna basarak konsolu açın, satıra cl_showfps 1 yazıp Enter tuşuna basın."
            },
            {
              "title": "3. Adım: Sayacı Kapatmak İçin",
              "description": "FPS göstergesini gizlemek istediğinizde konsolu tekrar açıp cl_showfps 0 komutunu girmeniz yeterlidir."
            }
          ],
          "table": {
            "caption": "CS2 Telemetri ve Konsol Komutları Özet Karşılaştırma Tablosu",
            "headers": [
              "Yöntem / Komut",
              "Ekranda Gösterdiği Veri",
              "Önerilen Kullanım"
            ],
            "rows": [
              [
                "Ayarlar > Oyun > Telemetri",
                "FPS, kare süresi (ms), ping, paket kaybı ve jitter",
                "Günlük ve rekabetçi maçlarda en okunaklı ana takip paneli"
              ],
              [
                "cl_showfps 1",
                "Anlık FPS sayısı",
                "Hızlı tek maçlık FPS kontrolü"
              ],
              [
                "cl_showfps 2",
                "Anlık, en düşük ve en yüksek FPS ile kare süresi",
                "Grafik ayarı değiştirirken takılma (stutter) testi"
              ],
              [
                "cl_hud_telemetry_frametime_show 2",
                "Telemetri HUD üzerinde her zaman FPS + ms göstergesi",
                "Menüye girmeden konsoldan Telemetri panelini açmak"
              ],
              [
                "cl_hud_telemetry_ping_show 2",
                "Telemetri HUD üzerinde sabit ping (ms) bilgisi",
                "Sunucu gecikmesini maç boyunca gözlemlemek"
              ],
              [
                "fps_max 0 / fps_max 240",
                "Kare hızı üst sınırını kaldırır veya belirli değere sabitler",
                "Isınmayı kontrol etmek veya tutarlı kare süresi sağlamak"
              ],
              [
                "Steam Oyun İçi FPS Sayacı",
                "Yalnızca küçük, sade FPS rakamı",
                "Ekran köşesinde minimum yer kaplayan sade gösterge"
              ]
            ]
          },
          "bullets": [
            "cl_showfps 1: Ekranın sol üst köşesinde anlık FPS değerini açar; cl_showfps 0 ile kapanır.",
            "cl_showfps 2: FPS’in yanında en düşük ve en yüksek FPS ile kare süresini gösterir.",
            "cl_hud_telemetry_net_misdelivery_show 2: Yukarı/aşağı yönlü paket kaybı ve ağ sapmalarını sürekli izlemenizi sağlar.",
            "fps_max 0: Oyun içi kare hızı sınırını kaldırır (örneğin fps_max 160 veya fps_max 240 ile monitörünüze uyumlu sabitleme yapabilirsiniz)."
          ]
        },
        {
          "id": "steam-arayuzu-ile-fps-sayaci",
          "heading": "3. Yöntem: Steam Oyun İçi Arayüzü ile FPS Gösterme",
          "paragraphs": [
            "Oyun içi yazı tipi yerine küçük ve sade bir sayaç tercih ediyorsanız Steam’in kendi FPS göstergesini açabilirsiniz. Bu ayar yalnızca CS2’de değil, kütüphanenizdeki tüm Steam oyunlarında otomatik olarak çalışır.",
            "Eğer aynı anda NVIDIA App (GeForce Experience) veya AMD Adrenalin katmanlarını da açık tutuyorsanız ekran köşesinde üst üste binme olmaması için tek bir performans göstergesi kullanmanız daha temiz bir görünüm sağlar."
          ],
          "bullets": [
            "Oyun içindeyken Shift + Tab tuşlarına basarak Steam arayüzünü açın (veya masaüstünde Steam > Ayarlar > Oyun İçi menüsüne girin).",
            "\"Oyun İçi FPS Sayacı\" seçeneğini ekranın istediğiniz köşesine (Sol Üst, Sağ Üst, Sağ Alt veya Sol Alt) ayarlayın.",
            "Sayacın Dust2 veya Mirage gibi açık renkli haritalarda daha rahat okunması için \"Yüksek kontrastlı renk\" kutucuğunu işaretleyin."
          ]
        },
        {
          "id": "cs2-fps-ve-ms-degerleri-nasil-yorumlanir",
          "heading": "4. CS2’de FPS, Kare Süresi (ms) ve Ağ Gecikmesi Nasıl Yorumlanmalı?",
          "paragraphs": [
            "Yalnızca ortalama FPS değerinin yüksek olması oyunun her an akıcı hissettireceği anlamına gelmez. Özellikle duman bombası (smoke), molotof ve çoklu çatışma anlarında \"kare süresi\" (frame time - ms) değerinin sabit kalması rekabetçi oyunlarda çok daha belirleyicidir. Matematiksel olarak 1000 / FPS formülü kare süresini verir; yani 200 FPS’te her kare 5 ms’de bir üretilir.",
            "Örneğin 144 Hz bir monitör kullanıyorsanız FPS değerinizin 144’ün altına düşmemesi ve kare süresinin 6–8 ms bandında düzenli seyretmesi idealdir. FPS yüksek olduğu halde ekranda anlık takılma (stutter) görüyorsanız kare süresi 25–40 ms seviyelerine sıçrıyor olabilir. Öte yandan kare süresi sabitken rakibe mermiler geç gidiyorsa sorun donanımda değil, Telemetri’de kırmızıya dönen ağ paket kaybı veya yüksek ping dalgalanmasındadır."
          ],
          "callout": {
            "type": "warning",
            "title": "CS:GO’daki net_graph 1 Komutu Neden Çalışmıyor?",
            "message": "Source 2 motoruna geçişle birlikte eski net_graph 1 komutu kaldırılmıştır. Aynı verileri daha okunaklı görmek için Ayarlar > Oyun > Telemetri menüsünü veya cl_hud_telemetry_* konsol komutlarını kullanmalısınız."
          }
        },
        {
          "id": "cs2-fps-dususu-ve-konsol-sorun-giderme",
          "heading": "5. Konsol Açılmama Sorunu ve Anlık FPS Düşüşü (Stutter) Çözümleri",
          "paragraphs": [
            "Türkiye’deki oyuncuların en sık yaşadığı iki teknik sorun; Türkçe Q klavyede \"~\" tuşunun geliştirici konsolunu açmaması ve duman/çatışma anlarında FPS’in aniden yarıya düşmesidir. Her iki problem de oyun içi birkaç temel düzenlemeyle çözülebilir."
          ],
          "bullets": [
            "Türkçe Klavyede Konsol Açılmıyorsa: Ayarlar > Klavye / Fare > Arayüz Tuşları bölümünden \"Konsolu Aç/Kapa\" atamasını F8, F9 veya \" tuşuna yeniden atayın. Böylece dil değiştirmeye gerek kalmadan konsola anında ulaşabilirsiniz.",
            "NVIDIA Reflex Düşük Gecikme: Görüntü > Gelişmiş Görüntü sekmesinde \"Açık\" (GPU kullanımı %95 altındaysa \"Açık + Takviye\") konumuna getirmek giriş gecikmesini ve kare kuyruğunu düşürür.",
            "Yüksek Dinamik Aralık (HDR) ve Gölgeler: HDR ayarını \"Performans\", Parçacık Detayı ve Model/Doku Detayını \"Düşük\" veya \"Orta\" seçmek duman içi FPS düşüşlerini belirgin biçimde azaltır; ancak rakip gölgelerini görmek için \"Dinamik Gölgeler\" ayarını \"Tümü\" bırakmanız taktiksel avantaj sağlar.",
            "Gölgelendirici Önbelleği ve Sürücüler: Yeni sürücü güncellemesinden sonraki ilk birkaç haritada gölgelendiriciler (shader) derlendiği için kısa süreli takılma yaşanabilir. Sorun sürüyorsa ekran kartı sürücüsünü temiz kurulumla güncelleyin ve arka plandaki tarayıcı/kayıt uygulamalarını kapatın."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "CS2’de FPS gösterme kodu nedir?",
        "answer": "Geliştirici konsoluna cl_showfps 1 yazarak FPS sayacını açabilir, cl_showfps 0 yazarak kapatabilirsiniz. Daha okunaklı gösterim için Ayarlar > Oyun > Telemetri menüsünü veya cl_hud_telemetry_frametime_show 2 komutunu kullanabilirsiniz."
      },
      {
        "question": "CS2’de net_graph 1 komutu neden çalışmıyor?",
        "answer": "Counter-Strike 2 (Source 2 motoru) ile birlikte net_graph komutu kaldırılmış ve yerine oyun içi Ayarlar > Oyun > Telemetri (Telemetry) paneli getirilmiştir."
      },
      {
        "question": "FPS sayacını açmak oyun performansını düşürür mü?",
        "answer": "Oyun içi Telemetri veya Steam FPS sayacı sistem kaynaklarını ihmal edilebilecek düzeyde kullanır ve performans üzerinde hissedilir bir düşüş yaratmaz."
      },
      {
        "question": "Türkçe klavyede CS2 geliştirici konsolu açılmıyorsa ne yapılmalı?",
        "answer": "Önce Ayarlar > Oyun sekmesinden Geliştirici Konsolunu \"Evet\" yapın, ardından Ayarlar > Klavye / Fare > Arayüz Tuşları altından \"Konsolu Aç/Kapa\" tuşunu F8 gibi tek basımlık bir tuşa atayın."
      },
      {
        "question": "CS2’de fps_max 0 mı yoksa monitör Hz değerine sabitlemek mi daha iyidir?",
        "answer": "Sisteminiz kararlı soğutma sunuyorsa fps_max 0 en düşük giriş gecikmesini verir. Ancak dizüstü bilgisayarlarda ısınma veya FPS dalgalanması yaşanıyorsa monitör yenileme hızınızın biraz üzerine (örneğin 144 Hz için fps_max 200 veya 240) sabitlemek daha tutarlı kare süresi sağlar."
      }
    ]
  },
  {
    "id": "bilgirotasi-telefon-secimi",
    "slug": "telefon-alirken-kontrol-edilecek-ozellikler",
    "title": "Telefon Alırken Hangi Özelliklere Bakılmalı? Adım Adım Akıllı Telefon Seçim Rehberi",
    "description": "Yeni bir akıllı telefon satın almadan önce ekran paneli, işlemci, RAM, kamera sensörü, batarya sağlığı ve güncelleme desteğini değerlendirme rehberi.",
    "categorySlug": "teknoloji-mobil",
    "authorId": "author-3",
    "publishedAt": "2026-10-31",
    "updatedAt": "2027-01-01",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Akıllı Telefon",
      "Telefon Seçimi",
      "Donanım Rehberi",
      "Mobil Teknoloji",
      "Satın Alma Rehberi"
    ],
    "sources": [
      {
        "title": "Avrupa Komisyonu: Akıllı telefon ekotasarım ve enerji etiketi kuralları (İngilizce)",
        "url": "https://energy-efficient-products.ec.europa.eu/product-list/smartphones-and-tablets_en"
      },
      {
        "title": "e-Devlet Kapısı: BTK IMEI Sorgulama",
        "url": "https://www.turkiye.gov.tr/imei-sorgulama"
      },
      {
        "title": "BTK Mobil Cihaz Kayıt Sistemi (MCKS)",
        "url": "https://www.mcks.gov.tr"
      }
    ],
    "content": {
      "lead": "Yeni bir akıllı telefon satın alırken yalnızca kamera megapiksel sayısına veya reklamlarda öne çıkarılan tek bir özelliğe odaklanmak, birkaç ay sonra depolama doluluğu, pil çabuk bitmesi veya ekran parlaklığı yetersizliği gibi sorunlarla karşılaşmanıza yol açabilir. Uzun yıllar sorunsuz kullanacağınız bir modeli seçmek için ekran, işlemci, bellek standardı, kamera optiği, garanti türü ve yazılım güncelleme ömrünü bir bütün olarak değerlendirmelisiniz.",
      "sections": [
        {
          "id": "telefon-ekran-ve-panel-kalitesi",
          "heading": "1. Ekran Teknolojisi: Panel Türü, Yenileme Hızı ve Parlaklık (Nit)",
          "paragraphs": [
            "Telefonla geçirdiğiniz sürenin tamamında doğrudan ekrana baktığınız için panel kalitesi günlük deneyimi en çok etkileyen unsurdur. AMOLED / OLED paneller pikselleri tek tek kapatabildiği için gerçek siyahlar, yüksek kontrast ve koyu temada pil tasarrufu sunar. IPS LCD paneller ise yalnızca bütçe odaklı giriş modellerinde mantıklıdır.",
            "Açık havada ve güneş ışığı altında ekranı rahat okuyabilmek için tepe (peak) parlaklıktan çok sürekli yüksek parlaklık (HBM) değerine dikkat edin. Günümüzde dış mekânda konforlu kullanım için en az 1000 nit ve üzeri HBM sunan, piksel yoğunluğu 390+ PPI olan FHD+ ekranlar tercih edilmelidir."
          ],
          "bullets": [
            "Yenileme Hızı (Hz): 120 Hz ekranlar arayüz kaydırma ve desteklenen oyunlarda 60 Hz ekranlara göre çok daha akıcı bir görüntü sağlar.",
            "LTPO Teknolojisi: Ekran yenileme hızını içeriğe göre 1 Hz ile 120 Hz arasında dinamik ayarlayarak pil tüketimini önemli ölçüde düşürür.",
            "Göz Konforu (PWM Karartma): Düşük ışıkta göz hassasiyeti yaşıyorsanız yüksek frekanslı PWM (örneğin 1920 Hz+) veya DC karartma destekli panelleri kontrol edin.",
            "Koruma Camı ve Ergonomi: Cihazın genişliği, ağırlığı (örneğin 200 gram altı veya üstü), Gorilla Glass / Ceramic Shield seviyesi ve tek elle tutuş dengesi mutlaka incelenmelidir."
          ]
        },
        {
          "id": "islemci-ram-ve-depolama-secimi",
          "heading": "2. İşlemci (SoC), RAM ve Depolama Standardı Kontrol Tablosu",
          "paragraphs": [
            "İşlemci yalnızca oyun performansını değil; kameranın fotoğraf işleme hızını (ISP), 5G/Wi-Fi çekim kalitesini ve pil verimliliğini de belirler. Üretim teknolojisi (örneğin 3 nm veya 4 nm mimari) ne kadar güncelse, işlemci aynı işi daha az ısınarak ve daha az pil harcayarak yapar.",
            "Depolama tarafında ise yalnızca kapasiteye (128 GB / 256 GB) değil, depolama biriminin hız standardına (UFS 2.2, UFS 3.1, UFS 4.0 veya NVMe) bakılmalıdır. Hızlı depolama birimi, uygulamaların açılış süresini, sistem güncellemelerinin yüklenme hızını ve 4K video kaydı kararlılığını doğrudan etkiler."
          ],
          "table": {
            "caption": "Kullanım Profiline Göre Ekran, İşlemci, RAM ve Depolama Kontrol Tablosu",
            "headers": [
              "Kullanım Profili",
              "Ekran & Parlaklık",
              "İşlemci & Soğutma",
              "RAM & Depolama Standardı"
            ],
            "rows": [
              [
                "Günlük / Sosyal Medya",
                "FHD+ AMOLED, 90–120 Hz, 800–1000 nit HBM",
                "4–6 nm güncel verimli orta segment SoC",
                "8 GB RAM + 128/256 GB UFS 2.2 veya UFS 3.1"
              ],
              [
                "Dengeli Orta-Üst Segment",
                "FHD+ / 1.5K AMOLED, 120 Hz, 1200+ nit HBM",
                "4 nm üst-orta veya önceki nesil amiral SoC",
                "8–12 GB LPDDR5 + 256 GB UFS 3.1 / UFS 4.0"
              ],
              [
                "Yoğun Oyun & İçerik Üretimi",
                "LTPO OLED 1–120 Hz, 1600+ nit HBM, yüksek dokunma örnekleme",
                "3–4 nm güncel amiral SoC + buhar odalı soğutma",
                "12–16 GB LPDDR5X + 256/512 GB UFS 4.0 veya NVMe"
              ],
              [
                "Uzun Ömürlü (4–5 Yıl) Kullanım",
                "Sağlam koruma camı + düşük yanma riskli OLED",
                "Termal kısma (throttling) düşük güncel mimari",
                "En az 8 GB (Android’de 12 GB önerilir) + 256 GB+"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "128 GB Depolama Yeterli mi?",
            "message": "Çoğu yeni telefonda hafıza kartı (microSD) yuvası bulunmamaktadır. İşletim sistemi ve hazır gelen uygulamalar bu alanın bir bölümünü baştan doldurur; yüksek çözünürlüklü fotoğraf/video çekiyorsanız ve telefonu 3 yıldan uzun kullanmayı planlıyorsanız en az 256 GB depolama seçmeniz önerilir."
          }
        },
        {
          "id": "kamera-megapiksel-yanilgisi",
          "heading": "3. Kamera Seçiminde Megapiksel Yanılgısı, Sensör Boyutu ve OIS Önemi",
          "paragraphs": [
            "108 MP veya 200 MP yazılı bir kamera, her zaman 50 MP veya 48 MP bir kameradan daha iyi fotoğraf çekmez. Fotoğraf kalitesini belirleyen asıl faktörler sensörün fiziksel boyutu (örneğin 1/1.3 inç sensör, 1/2.0 inç sensörden çok daha fazla ışık toplar), diyafram açıklığı (f/1.6–f/1.8 gibi düşük değerler), işlemcinin renk/HDR algoritması ve Optik Görüntü Sabitleme (OIS) desteğidir.",
            "OIS (Optik Görüntü Sabitleme) özelliği bulunan kameralar, el titremesini mekanik olarak telafi ederek hem gece çekimlerinde net fotoğraflar verir hem de yürürken çekilen videolarda elektronik sabitlemeyle (EIS) birlikte pürüzsüz sonuç sunar."
          ],
          "steps": [
            {
              "title": "1. Adım: OIS ve Sensör Boyutunu Kontrol Edin",
              "description": "Ana kamerada donanımsal Optik Görüntü Sabitleme (OIS) olup olmadığını ve sensör boyutunu teknik özellik tablosundan doğrulayın."
            },
            {
              "title": "2. Adım: Yardımcı Kameralara Bakın",
              "description": "Cihazdaki 2 MP makro/derinlik kameraları yerine gerçek geniş açı (en az 12 MP) ve optik yakınlaştırma (2x–5x telefoto) lensi bulunup bulunmadığını inceleyin."
            },
            {
              "title": "3. Adım: Video Kayıt Çözünürlüğü ve Lens Geçişini İnceleyin",
              "description": "Hem arka hem de ön kameranın 4K 30/60 FPS video kaydı destekleyip desteklemediğini ve kayıt sırasında lensler arası geçiş yapılıp yapılamadığını kontrol edin."
            }
          ]
        },
        {
          "id": "batarya-sarj-ve-yazilim-destegi",
          "heading": "4. Batarya, Şarj Protokolü, Yazılım Desteği ve Türkiye Garanti Kontrolü",
          "paragraphs": [
            "5000 mAh batarya kapasitesi günümüz Android telefonlarında tam gün kullanım için standart kabul edilirken, yeni nesil silikon-karbon (Si/C) bataryalı modellerde 5500–6000 mAh kapasitelere ince gövdede ulaşılabilmektedir. Kutu içeriğinden şarj adaptörünün çıkıp çıkmadığını ve cihazın evrensel USB-PD / PPS hızlı şarj standartlarını destekleyip desteklemediğini kontrol etmek ek adaptör masrafını önler.",
            "Üreticinin verdiği güncelleme sözü, telefonun güvenliğini ve uygulama uyumluluğunu doğrudan etkiler. Karşılaştırma için AB kuralları iyi bir ölçüttür: 20 Haziran 2025’ten sonra AB’de piyasaya çıkan telefonlarda, modelin satışı bittikten sonra en az 5 yıl işletim sistemi güncellemesi ve 800 şarj döngüsünden sonra kapasitesinin en az %80’ini koruyan batarya şartı aranıyor. Bu kurallar Türkiye’deki satışlar için bir garanti değildir, ancak aynı modelin AB enerji etiketinden dayanıklılık ve onarılabilirlik notunu görebilirsiniz. Ayrıca IP67/IP68 dayanıklılığına, eSIM/NFC desteğine ve cihazın IMEI kaydına bakın. IMEI numarasını *#06# tuşlayarak öğrenip e-Devlet’teki BTK IMEI Sorgulama hizmetinden cihazın yasal yolla ithal edilip edilmediğini ve kayıp/çalıntı kaydını kontrol edebilirsiniz."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Telefon alırken RAM en az kaç GB olmalı?",
        "answer": "Android cihazlarda güncel işletim sistemi, yapay zekâ özellikleri ve arka plan uygulamalarının takılmadan çalışması için en az 8 GB RAM tercih edilmelidir. Uzun vadeli ve yoğun oyun/çoklu görev kullanımında 12 GB RAM avantaj sağlar."
      },
      {
        "question": "Kamera seçerken MP (Megapiksel) mi yoksa OIS mi daha önemlidir?",
        "answer": "Sensör boyutu ve OIS (Optik Görüntü Sabitleme) megapiksel sayısından çok daha önemlidir. Büyük sensörlü ve OIS destekli 50 MP bir kamera, OIS olmayan yüksek megapikselli kameralardan özellikle akşam ve video çekimlerinde çok daha başarılı sonuç verir."
      },
      {
        "question": "Telefonun kaç yıl güncelleme alacağı neden önemlidir?",
        "answer": "Güvenlik yamaları ve işletim sistemi güncellemeleri kesilen cihazlarda bir süre sonra mobil bankacılık ve güncel uygulamalar çalışmayabilir. Bu nedenle üreticinin resmi güncelleme takvimini kontrol etmek gerekir."
      },
      {
        "question": "UFS 2.2 ile UFS 3.1 / 4.0 depolama arasında günlük kullanımda fark hissedilir mi?",
        "answer": "Evet. UFS 3.1 ve UFS 4.0, UFS 2.2’ye kıyasla çok daha yüksek okuma/yazma hızı sunduğu için büyük oyunların açılışı, toplu fotoğraf aktarımı, 4K video kaydı ve uygulama güncellemeleri belirgin şekilde daha hızlı gerçekleşir."
      },
      {
        "question": "Distribütör garantili telefon ile ithalatçı garantili cihaz arasındaki fark nedir?",
        "answer": "Distribütör garantisinde garanti belgesini markanın Türkiye’deki yetkili distribütörü, ithalatçı garantisinde ise cihazı getiren firma verir. Bu yüzden ithalatçı garantili bir telefonda hangi servisin hizmet vereceğini satın almadan önce sorun ve garanti belgesindeki unvanı kontrol edin. Her iki durumda da IMEI numarasını e-Devlet üzerinden doğrulayın."
      }
    ]
  },
  {
    "id": "bilgirotasi-cs2-nedir",
    "slug": "counter-strike-2-nedir-yeni-baslayan-rehberi",
    "title": "Counter-Strike 2 (CS2) Nedir? Yeni Başlayanlar İçin Oyun Modları, Ekonomi ve Temel Rehber",
    "description": "Source 2 motoruyla yenilenen Counter-Strike 2’nin oyun kuralları, tur ekonomisi, duman fiziği, Premier modu ve yeni başlayanlar için temel ipuçları.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2027-01-01",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1625805866449-3589fe3f71a3?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "CS2",
      "Counter-Strike 2",
      "Başlangıç Rehberi",
      "FPS Oyunları",
      "Source 2"
    ],
    "sources": [
      {
        "title": "Steam: Counter-Strike 2 mağaza sayfası",
        "url": "https://store.steampowered.com/app/730/CounterStrike_2/"
      },
      {
        "title": "NeuralBoost: Oyun dosyalarından CS2 ekonomi değerleri (İngilizce, 28 Aralık 2026)",
        "url": "https://neuralboost.gg/blog/cs2-economy-what-valve-publishes-about-round-money"
      },
      {
        "title": "CS2Central: Premier açma şartları, sezonlar ve harita seçimi (İngilizce, 27 Aralık 2026)",
        "url": "https://cs2central.gg/blog/cs2-premier-rank-up-guide/"
      }
    ],
    "content": {
      "lead": "Counter-Strike 2 (CS2), Valve tarafından Source 2 oyun motoruyla geliştirilen ve CS:GO’nun yerini alan ücretsiz, taktiksel birinci şahıs nişancı (FPS) oyunudur. Beşer kişilik iki takımın (Terörist ve Anti-Terörist) tur bazlı hedefler için mücadele ettiği oyunda yalnızca hızlı nişan almak değil; takım ekonomisini yönetmek, harita kontrolü kurmak, alt-tick (sub-tick) zamanlamasına uyum sağlamak ve duman fiziğini doğru kullanmak da galibiyeti belirler.",
      "sections": [
        {
          "id": "cs2-temel-oyun-yapisi-ve-kurallar",
          "heading": "1. CS2’nin Temel Mantığı: MR12 Tur Sistemi ve Görevler",
          "paragraphs": [
            "CS2’de standart rekabetçi maçlar MR12 (devre başına 12 tur) formatında oynanır. Her yarıya 800 dolar bütçeyle tabanca turunda (pistol round) başlanır; 12 tur tamamlandığında takımlar taraf değiştirir ve toplamda 13 tura ilk ulaşan takım maçı kazanır. Premier modunda maç 12–12 berabere biterse uzatma turlarına geçilir.",
            "Bomba imha haritalarında hücum tarafının (T) amacı A veya B bomba alanlarından birine C4 kurup patlamasını sağlamak, savunma tarafının (CT) amacı ise süreyi eritmek, rakibi etkisiz hâle getirmek veya kurulan bombayı imha etmektir (defuse). Bombayı kuran oyuncu 300 dolar alır. Bomba kurulduğu halde tur kaybedilirse T takımındaki her oyuncuya kayıp bonusuna ek 600 dolar verilir; bu tutar Mayıs 2024’e kadar 800 dolardı."
          ],
          "bullets": [
            "İmha Kiti (Defuse Kit): Bomba imha süresini 10 saniyeden 5 saniyeye düşürür; savunma tarafında en az 2–3 oyuncuda bulunması kritik önem taşır.",
            "Zırh ve Kask (Kevlar + Helmet): Gövde ve kafa hasarını azaltır, ayrıca vurulduğunda nişangâh sarsılmasını (aim punch) önler; silah alımından önce zırh bütçesini korumak temel kuraldır.",
            "Ses Disiplini: Koşmak, zıplamak, dürbün açmak ve şarjör değiştirmek rakibe konumunuzu belli eder; Shift tuşuyla yürümek ayak sesini tamamen gizler."
          ]
        },
        {
          "id": "cs2-source2-yenilikleri",
          "heading": "2. Source 2 Yenilikleri: Sub-Tick Mimarisi, Hacimsel Duman ve Teçhizat",
          "paragraphs": [
            "CS2’nin altyapısındaki en büyük teknik değişim alt-tick (sub-tick) sunucu mimarisidir. Eski CS:GO’da sunucu oyuncu hamlelerini yalnızca belirli tick aralıklarında işlerken, CS2’de ateş etme, zıplama ve bomba fırlatma eylemleri gerçekleştiği tam zaman damgasıyla hesaplanır; bu sayede duman atış çizgileri (lineup) tüm sunucularda tutarlı çalışır.",
            "Oynanışı en çok dönüştüren yenilik ise dinamik hacimsel duman bombalarıdır (volumetric smokes). Artık dumanlar kapalı koridorların ve kapı boşluklarının şeklini doğal biçimde doldurur. Mermiler dumanın içinde kısa süreli görüş delikleri açar; el bombası (HE grenade) patladığında ise duman bulutunu kısa süreliğine dağıtarak karşı tarafa sürpriz görüş hattı oluşturur.",
            "Ayrıca satın alma menüsü \"Teçhizat\" (Loadout) sistemine geçmiştir: Maça girmeden önce 5 tabanca, 5 orta seviye silah (SMG/pompalı) ve 5 tüfek seçerek kendi menünüzü kurarsınız; böylece M4A4 ve M4A1-S’i aynı maçta seçebilirsiniz."
          ],
          "callout": {
            "type": "tip",
            "title": "Yanlışlıkla Aldığınız Silahı Tam Fiyatına İade Edebilirsiniz",
            "message": "CS2’de satın alma süresi bitmeden ve ateş etmeden önce yanlışlıkla aldığınız bir silahı, zırhı veya bombayı satın alma menüsündeki geri al simgesine sağ tıklayarak kayıpsız iade edebilirsiniz."
          }
        },
        {
          "id": "cs2-oyun-modlari-ve-ekonomi-tablosu",
          "heading": "3. CS2 Oyun Modları ve Tur Ekonomisi Karşılaştırma Tablosu",
          "paragraphs": [
            "Yeni başlayanlar için doğrudan dereceli maçlara girmek yerine önce harita bilgisini ve geri tepme kontrolünü geliştiren modları seçmek büyük avantaj sağlar. Aynı şekilde takım ekonomisini tek bir tablo üzerinden kavramak, ilk 50 saatinizde en sık yapılan \"her tur rastgele harcama\" hatasını ortadan kaldırır."
          ],
          "table": {
            "caption": "CS2 Oyun Modları ve Tur Ekonomisi Karşılaştırma Tablosu",
            "headers": [
              "Mod / Ekonomi Türü",
              "Format / Ortalama Bütçe",
              "Temel Özellikler",
              "Kimler İçin Uygun?"
            ],
            "rows": [
              [
                "Premier Modu (5v5)",
                "MR12 + takımların harita seçimi (yasaklama yok)",
                "CS Derecesi verir; Prime hesap ve 10. profil seviyesi gerektirir",
                "Haritaları ve takım iletişimini bilen rekabetçi oyuncular"
              ],
              [
                "Rekabetçi (5v5)",
                "MR12, harita bazlı rütbe",
                "İstediğiniz tek bir haritayı seçip o haritada rütbe kasarsınız",
                "Belirli haritalarda (ör. Mirage, Inferno) uzmanlaşmak isteyenler"
              ],
              [
                "Yoldaş (Wingman 2v2)",
                "Tek bomba alanı, ilk 9 tur",
                "Kısa süreli, hızlı taktiksel 2’ye 2 maçlar",
                "Arkadaşıyla hızlı maç ve pozisyon pratiği yapmak isteyenler"
              ],
              [
                "Basit Eğlence / Ölüm Maçı",
                "10v10 veya herkese karşı serbest",
                "Ücretsiz zırh (Casual) veya anında doğma (DM) ile risksiz pratik",
                "Silah spreyi ve harita yollarını öğrenen yeni başlayanlar"
              ],
              [
                "Tam Alım (Full Buy)",
                "T: ~4.300–4.700 $ / CT: ~5.000 $",
                "Ana tüfek (AK-47 / M4), zırh+kask, tam bomba seti ve imha kiti",
                "Takımın tüm üyeleri aynı anda tam donanım alabildiğinde"
              ],
              [
                "Eko Turu (Eco / Save)",
                "0–800 $ harcama (en az 2.000 $ koru)",
                "Sonraki turda Full Buy yapabilmek için harcamayı minimumda tutma",
                "Kayıp serisinde takımın parası tüfeğe yetmediğinde"
              ],
              [
                "Zorlama Alımı (Force Buy)",
                "Mevcut tüm bütçe (~2.000–3.200 $)",
                "Hafif makineli (MP9/MAC-10), Deagle/Five-SeveN, zırh ve flaş",
                "Devre sonu, maç puanı veya rakibin ekonomisini kırma anlarında"
              ]
            ]
          }
        },
        {
          "id": "cs2-ekonomi-yonetimi",
          "heading": "4. İlk Hafta İçin Temel Oynanış, Nişan ve Ekonomi Alışkanlıkları",
          "paragraphs": [
            "CS2’de silah isabeti karakterinizin hareket hızına doğrudan bağlıdır; koşarken tüfekle ateş ettiğinizde mermiler nişangâhın tamamen dışına dağılır. Bu yüzden rakibi gördüğünüz anda durup ateş etmek (counter-strafing) oyunun en kritik mekaniğidir."
          ],
          "steps": [
            {
              "title": "1. Adım: Takımla Senkronize Alım Yapın",
              "description": "Satın alma ekranında takım arkadaşlarınızın parasını ve sonraki turda elinize geçecek en düşük tutarı okuyun; takım eko yapıyorsa tek başınıza tüfek almayın."
            },
            {
              "title": "2. Adım: Counter-Strafing ve Nişangâh Yerleştirme Çalışın",
              "description": "A tuşuyla sola yürürken anında durmak için D tuşuna kısaca dokunup ateş edin. Yürürken nişangâhınızı yere değil, rakibin çıkacağı köşenin kafa hizasına tutun."
            },
            {
              "title": "3. Adım: Fare Hassasiyetini (eDPI) ve Mini Haritayı Ayarlayın",
              "description": "Çok yüksek hassasiyet mikro nişanı zorlaştırır; çoğu oyuncu 600–1200 eDPI (DPI x oyun içi hassasiyet) aralığında daha isabetli oynar. Ayrıca radar ölçeğini küçülterek tüm haritayı tek bakışta görebilirsiniz."
            }
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Counter-Strike 2 ücretsiz mi, Seçkin (Prime) hesap nedir?",
        "answer": "CS2 Steam üzerinden ücretsiz indirilebilir ve oynanabilir. Ancak Premier dereceli moduna girmek, CS Derecesi puanı kazanmak ve haftalık eşya düşürme paketlerinden yararlanmak için Prime durum yükseltmesi gerekir. Premier için ayrıca 10. profil seviyesine ulaşmalısınız; Prime olmayan hesaplar profil seviyesi için XP kazanmaz."
      },
      {
        "question": "CS2’de bir rekabetçi maç kaç tur sürer?",
        "answer": "Standart rekabetçi ve Premier maçlar MR12 sistemiyle oynanır; her yarı 12 turdan oluşur ve 13 tura ulaşan ilk takım maçı kazanır."
      },
      {
        "question": "Yeni başlayanlar önce hangi oyun modunda pratik yapmalı?",
        "answer": "Haritaları, counter-strafing zamanlamasını ve silah geri tepmelerini öğrenmek için önce Ölüm Maçı (Deathmatch) ve Basit Eğlence (Casual) modlarında pratik yapılması, ardından Rekabetçi ve Premier moda geçilmesi önerilir."
      },
      {
        "question": "CS2’de sub-tick (alt-tick) sistemi nedir, oynanışı nasıl etkiler?",
        "answer": "Sub-tick mimarisi, ateş etme, zıplama ve bomba atma anlarını sabit tick aralığını beklemeden tam gerçekleştiği milisaniyeyle sunucuya iletir. Bu sayede vuruş zamanlaması ve bomba atış noktaları tüm sunucularda tutarlı kalır."
      },
      {
        "question": "CS2’de duman bombası (smoke) el bombasıyla nasıl dağıtılır?",
        "answer": "Aktif bir duman bulutunun içine veya kenarına el bombası (HE grenade) atıldığında patlama dumanı kısa süreliğine dağıtır. Mermiler de kısa süreli küçük görüş delikleri açabilir."
      }
    ]
  },
  {
    "id": "bilgirotasi-js-carpim",
    "slug": "javascript-iki-sayiyi-carpma-ornekleri",
    "title": "JavaScript ile İki Sayı Nasıl Çarpılır? Fonksiyon, Form Girdisi ve Ondalık Hesaplama Örnekleri",
    "description": "JavaScript’te * çarpma operatörü kullanımı, HTML input değerlerini sayıya dönüştürme (Number, parseFloat), NaN kontrolü ve ondalık yuvarlama örnekleri.",
    "categorySlug": "teknoloji-mobil",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "JavaScript",
      "Web Geliştirme",
      "Kodlama",
      "Programlama Rehberi",
      "Frontend"
    ],
    "content": {
      "lead": "JavaScript’te iki veya daha fazla sayıyı çarpmak için yıldız (*) aritmetik operatörü kullanılır. Temel düzeyde işlem tek satır gibi görünse de gerçek web projelerinde (örneğin sepet tutarı, KDV hesaplama veya birim dönüştürme formlarında) kullanıcıdan alınan metin (string) değerlerini güvenli şekilde sayıya çevirmek, geçersiz girdileri (NaN) yakalamak ve IEEE 754 ondalık kayma hatalarını önlemek gerekir.",
      "sections": [
        {
          "id": "js-temel-carpma-ve-fonksiyon",
          "heading": "1. Temel Çarpma Operatörü (*) ve Yeniden Kullanılabilir Fonksiyonlar",
          "paragraphs": [
            "İki sayısal değişkeni çarpmak için * operatörü doğrudan kullanılır. İşlemi birden fazla yerde tekrar kullanmak için varsayılan parametreli küçük bir yardımcı fonksiyon yazmak kodun okunabilirliğini ve güvenliğini artırır.",
            "Örneğin const sonuc = 12 * 5; ifadesi 60 üretir. Aynı işlemi ok fonksiyonuyla const carp = (a = 0, b = 0) => a * b; şeklinde tanımlayabilirsiniz. İki sayıdan biri eksik veya undefined geldiğinde varsayılan değer olmasaydı sonuç NaN (Not a Number) olurdu."
          ],
          "bullets": [
            "Tam Sayı Çarpımı: const alan = genislik * yukseklik;",
            "Bileşik Atama (*=): let toplam = 10; toplam *= 3; (toplam değişkenini 3 ile çarpıp 30 olarak günceller).",
            "Çoklu Çarpım (reduce): Bir dizideki tüm sayıları çarpmak için [2, 3, 4].reduce((acc, s) => acc * s, 1) yapısı kullanılır (sonuç: 24; başlangıç değeri 0 değil 1 olmalıdır).",
            "32-bit Hızlı Tam Sayı Çarpımı: Performans kritik algoritmalarda Math.imul(a, b) C tarzı 32-bit tam sayı çarpımı gerçekleştirir."
          ]
        },
        {
          "id": "js-form-input-ve-nan-kontrolu",
          "heading": "2. Güvenli HTML DOM Input Doğrulama ve Sayıya Dönüştürme",
          "paragraphs": [
            "HTML üzerindeki <input> alanlarından okunan değerler (input.value) tip olarak type=\"number\" kullanılsa bile her zaman metin (string) döner. Ayrıca Türkiye’de kullanıcılar ondalık ayırıcı olarak nokta yerine virgül (örneğin 12,5 veya 1.250,50) yazabilir; JavaScript ise ondalık hesaplamalarda nokta (12.5) bekler.",
            "Güvenli DOM doğrulamasında hem inputMode=\"decimal\" özniteliğiyle mobil klavyeyi doğru açmalı hem de çarpma öncesi metni temizleyip Number.isFinite() kontrolünden geçirmelisiniz. Böylece Infinity, -Infinity ve NaN gibi beklenmedik sonuçlar kullanıcı arayüzüne sızmaz."
          ],
          "steps": [
            {
              "title": "1. Adım: Boşluğu ve Türkçe Ayırıcıları Normalize Edin",
              "description": "Önce const raw = input.value.trim(); ile boş girdi kontrolü (if (!raw) return;) yapın. Virgül içeren metinlerde binlik noktalarını temizleyip virgülü noktaya çevirin: raw.includes(\",\") ? raw.replace(/\\./g, \"\").replace(\",\", \".\") : raw."
            },
            {
              "title": "2. Adım: Katı Dönüşüm İçin Number() Kullanın",
              "description": "const sayi1 = Number(temizGirdi1); ve const sayi2 = Number(temizGirdi2); ile metnin tamamının geçerli sayı olmasını zorunlu kılın."
            },
            {
              "title": "3. Adım: Number.isFinite() ile Son Güvenlik Kontrolünü Yapın",
              "description": "if (!Number.isFinite(sayi1) || !Number.isFinite(sayi2)) koşuluyla harf, çift nokta veya geçersiz karakter girildiyse hata mesajı gösterin."
            }
          ],
          "callout": {
            "type": "warning",
            "title": "Boş Input ve parseFloat() Tuzaklarına Dikkat!",
            "message": "Number(\"\") veya Number(\"   \") ifadeleri JavaScript’te hata vermez, 0 döndürür! parseFloat(\"12.5abc\") ise sondaki harfleri sessizce atlayıp 12.5 döner. Bu yüzden önce metnin boş olmadığını kontrol edip sonra Number() + Number.isFinite() kullanmak en güvenli yöntemdir."
          }
        },
        {
          "id": "js-donusum-ve-ondalik-karsilastirma-tablosu",
          "heading": "3. Number(), parseFloat(), Intl.NumberFormat ve IEEE 754 Karşılaştırma Tablosu",
          "paragraphs": [
            "Form girdilerini dönüştürürken ve ondalıklı çarpım sonuçlarını ekranda gösterirken hangi yöntemin nasıl davrandığını bilmek üretim ortamındaki hesaplama hatalarını önler. Aşağıdaki tablo en sık kullanılan yöntemlerin gerçek çıktılarını ve dikkat edilecek noktaları özetler."
          ],
          "table": {
            "caption": "JavaScript Sayı Dönüşümü, IEEE 754 Hassasiyet ve Biçimlendirme Karşılaştırması",
            "headers": [
              "Yöntem / İfade",
              "Örnek Girdi veya İşlem",
              "Üretilen Çıktı",
              "Ne Zaman Kullanılır / Tuzak"
            ],
            "rows": [
              [
                "Number()",
                "Number(\"12.5px\") / Number(\"\")",
                "NaN / 0",
                "Katı form doğrulamasında idealdir; boş string’i 0 yaptığı için önce trim() kontrolü gerekir."
              ],
              [
                "parseFloat()",
                "parseFloat(\"12.5px\") / parseFloat(\"\")",
                "12.5 / NaN",
                "CSS birimlerinden (\"24.5px\") sayı ayıklarken faydalıdır; form doğrulamada hatalı harfleri gizleyebilir."
              ],
              [
                "Ham Kayan Nokta (*)",
                "0.1 * 0.2 veya 0.14 * 100",
                "0.020000000000000004 / 14.000000000000002",
                "IEEE 754 ikili gösterim farkı oluşturur; fiyat ve KDV ekrana doğrudan basılmamalıdır."
              ],
              [
                "Number(x.toFixed(2))",
                "Number((0.1 * 0.2).toFixed(2))",
                "0.02 (number tipi)",
                "Genel ondalık yuvarlama için pratiktir; toFixed() tek başına string döndürdüğü için Number() ile sarılmalıdır."
              ],
              [
                "Kuruş (Tam Sayı) Hesabı",
                "(Math.round(19.99 * 100) * 3) / 100",
                "59.97",
                "E-ticaret, sepet ve fatura hesaplamalarında yuvarlama sapmasını önleyen en güvenilir yöntemdir."
              ],
              [
                "Intl.NumberFormat(\"tr-TR\")",
                "new Intl.NumberFormat(\"tr-TR\", { style: \"currency\", currency: \"TRY\" }).format(59.97)",
                "\"₺59,97\"",
                "Sonucu kullanıcıya Türkçe binlik nokta, ondalık virgül ve para birimiyle göstermek için kullanılır."
              ]
            ]
          }
        },
        {
          "id": "js-ondalik-sayi-hassasiyeti",
          "heading": "4. Ondalık Sayılarda IEEE 754 (0.1 * 0.2) Sorunu ve Para Hesabı Çözümü",
          "paragraphs": [
            "JavaScript tüm standart sayıları 64-bit IEEE 754 kayan nokta (floating-point) formatında sakladığı için onluk sistemde basit görünen 0.1 ve 0.2 ikili sistemde devirli kesir hâline gelir. Bu nedenle 0.1 * 0.2 işleminin sonucu tam 0.02 yerine 0.020000000000000004 çıkar.",
            "Önemli bir diğer tuzak da toFixed(2) metodunun sayı değil metin (string) döndürmesidir. Örneğin (0.1 * 0.2).toFixed(2) + 5 işlemi 5.02 değil, metin birleştirme yaparak \"0.025\" üretir. Bu yüzden finansal ve e-ticaret projelerinde hesaplamaları kuruş (tam sayı) üzerinden yapıp yalnızca kullanıcıya gösterim aşamasında Intl.NumberFormat(\"tr-TR\") ile biçimlendirmek en temiz mühendislik yaklaşımıdır."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "JavaScript’te metin içindeki sayı ile normal sayı çarpılırsa ne olur?",
        "answer": "JavaScript * operatöründe otomatik tip dönüşümü (type coercion) yapar; örneğin \"5\" * 4 işlemi 20 verir. Ancak \"5tl\" * 4 işlemi NaN döndürür; bu yüzden örtük dönüşüme güvenmek yerine açıkça Number() dönüşümü ve Number.isFinite() doğrulaması yapılmalıdır."
      },
      {
        "question": "0.1 * 0.2 neden tam 0.02 çıkmıyor?",
        "answer": "IEEE 754 ikili (binary) kayan nokta sisteminde 0.1 ve 0.2 sonlu basamakla tam temsil edilemediği için çok küçük bir hassasiyet artığı oluşur. Gösterimde Number((a * b).toFixed(2)) veya parasal işlemlerde kuruş tabanlı tam sayı aritmetiği kullanabilirsiniz."
      },
      {
        "question": "Number() ile parseFloat() arasındaki en önemli fark nedir?",
        "answer": "Number() metnin tamamının geçerli sayı olmasını bekler (\"12.5px\" için NaN döner) ama boş metni 0 yapar. parseFloat() baştaki geçerli sayıyı okuyup sonrasını yok sayar (\"12.5px\" için 12.5 döner) ve boş metinde NaN verir."
      },
      {
        "question": "toFixed(2) kullandıktan sonra tekrar toplama yapınca neden yanlış sonuç çıkıyor?",
        "answer": "toFixed() metodu her zaman string (metin) döndürür. Üzerine + ile sayı eklendiğinde toplama yerine metin birleştirme yapılır; tekrar matematiksel işlem yapacaksanız sonucu Number() ile sayıya çevirmelisiniz."
      },
      {
        "question": "Çok büyük tam sayıları çarpmak için ne kullanılmalı?",
        "answer": "Number.MAX_SAFE_INTEGER (2^53 - 1) sınırını aşan çok büyük tam sayıların çarpımında hassasiyet kaybı olmaması için sayıların sonuna n ekleyerek BigInt (örneğin 9007199254740993n * 2n) veri tipini kullanabilirsiniz."
      }
    ]
  },
  {
    "id": "bilgirotasi-brawl-taktik",
    "slug": "brawl-stars-oyun-ici-ilerleme-ve-taktik-onerileri",
    "title": "Brawl Stars’ta Hızlı İlerleme, Kaynak Yönetimi ve Hesap Güvenliği Rehberi",
    "description": "Brawl Stars’ta altın, güç puanı ve mücevherleri verimli kullanma, karakter geliştirme sırası, oyun modlarına göre seçim ve Supercell ID güvenliği.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1592155931584-901ac15763e3?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Brawl Stars",
      "Mobil Oyun",
      "Oyun Rehberi",
      "Kaynak Yönetimi",
      "Hesap Güvenliği"
    ],
    "content": {
      "lead": "Brawl Stars’ta karakterlerinizi (Savaşçıları) üst seviyelere taşımak, Dereceli (Ranked) liglerde yükselmek ve kupa yolunda düzenli ilerlemek, oyun içi kaynakları (Altın, Güç Puanı, Mücevher, Bling ve Kredi) doğru planlamaya dayanır. Tüm karakterleri aynı anda 5–6. seviyeye yükseltmek yerine, farklı oyun modlarını kapsayan çekirdek bir kadroyu tam donanımlı hâle getirmek hem maç kazanma oranınızı hem de kaynak veriminizi katlar.",
      "sections": [
        {
          "id": "brawl-stars-kaynak-ve-altin-yonetimi",
          "heading": "1. Altın Darboğazını Aşma ve Karakter Yükseltme Stratejisi",
          "paragraphs": [
            "Oyunda en sık darboğaz yaşanan kaynak Altındır. Bir savaşçıyı 1. seviyeden 11. seviyeye çıkarmak, üzerine Aksesuar (Gadget), iki adet Eşya (Gear), Yıldız Gücü (Star Power) ve Hiperşarj (Hypercharge) eklemek yüksek miktarda altın gerektirir. Güç Puanı zamanla birikirken altın hızla tükenir.",
            "Bu nedenle elinizdeki altını her yeni açılan karaktere eşit dağıtmak yerine, önce farklı harita tiplerini kapsayan 4–6 çok yönlü ana karakteri 9. veya 11. seviyeye ulaştırıp yetenek setini tamamlamaya odaklanın. Gerekli olmayan ikinci Aksesuar veya alternatif Yıldız Güçlerini altınınız bollaşana kadar satın almamak büyük tasarruf sağlar."
          ],
          "bullets": [
            "Ücretsiz Brawl Pass Yolu: Günlük ve sezonluk görevleri düzenli tamamlayarak her sezon sabit yüksek Altın, Güç Puanı, Mücevher ve Starr Hediyesi kazanın.",
            "Ustalık (Mastery) Yolu: Sık oynadığınız karakterlerin Bronz I ve Gümüş II Ustalık basamakları oyundaki en erişilebilir toplu altın ve kredi kaynaklarıdır.",
            "Kulüp Etkinlikleri ve Mega Kumbara: Düzenli katılım gösteren aktif bir kulüpte yer almak her ay ek ilerleme kaynakları ve Starr Hediyeleri sağlar.",
            "Gümüş/Altın Kostüm Tuzağı: Hesabınızdaki temel savaşçılar 11. seviyeye ulaşmadan 10.000 veya 25.000 altınlık saf kozmetik kostümlere altın harcamaktan kaçının."
          ]
        },
        {
          "id": "brawl-stars-kaynak-oncelik-tablosu",
          "heading": "2. Brawl Stars Kaynak Öncelik Tablosu: Altın, Güç Puanı, Mücevher ve Bling",
          "paragraphs": [
            "Her para birimini kendi en verimli alanında kullanmak hesabınızın gelişim hızını belirler. Özellikle kozmetik para birimi olan Bling ile ilerleme sağlayan Mücevher ve Altın arasındaki sınırı korumak kritiktir."
          ],
          "table": {
            "caption": "Brawl Stars Oyun İçi Kaynakları ve En Verimli Harcama Öncelikleri",
            "headers": [
              "Kaynak Türü",
              "Başlıca Kazanım Yolu",
              "En Verimli Harcama Alanı",
              "Kaçınılması Gereken Hata"
            ],
            "rows": [
              [
                "Altın (Coins)",
                "Brawl Pass, Ustalık yolu, Starr Hediyeleri, Kulüp etkinlikleri",
                "Çekirdek 4–6 savaşçıyı 9–11. seviyeye çıkarma, 1 Aksesuar + 1 Yıldız Gücü + 2 Eşya",
                "Tüm karakterleri 6–7. seviyeye dağıtmak veya kozmetik altın kostüm almak"
              ],
              [
                "Güç Puanı (Power Points)",
                "Brawl Pass, Kupa Yolu, Starr Hediyeleri, Ustalık",
                "Yalnızca gerçekten oynayacağınız ve altının yettiği ana savaşçıları yükseltmek",
                "Hiç kullanmadığınız karakterleri sırf bildirim gitsin diye yükseltmek"
              ],
              [
                "Mücevher (Gems)",
                "Ücretsiz Brawl Pass kademeleri (sezon başı sabit), özel etkinlikler",
                "Yeni çıkan Hiperşarj (79 Mücevher) paketleri ve yüksek indirimli ilerleme teklifleri",
                "Bling ile alınabilen standart kostümlere veya düşük değerli altın paketlerine harcamak"
              ],
              [
                "Bling",
                "Dereceli (Ranked) ödülleri, Kupa sezonu sıfırlaması, Brawl Pass, etkinlikler",
                "Süper Nadir ve Destansı kostümler, rozetler (pin) ve oyuncu simgeleri",
                "Yalnızca kozmetiktir; Bling varken aynı kostüm için Mücevher harcamayın"
              ],
              [
                "Kredi (Credits)",
                "Brawl Pass, Ustalık yolu, Kupa Yolu, Günlük ödüller",
                "Starr Yolu’nda meta ve rol çeşitliliği sunan yeni savaşçıları açmak",
                "Kadroda eksik rol varken (ör. keskin nişancı) yalnızca tek sınıfa yığılmak"
              ]
            ]
          }
        },
        {
          "id": "harita-ve-mod-secimi-taktikleri",
          "heading": "3. Harita Yapısına Göre Karakter Seçimi, Koridor Kontrolü ve Süper Yönetimi",
          "paragraphs": [
            "Her savaşçı her haritada aynı verimi göstermez. Çalıların ve duvarların yoğun olduğu kapalı haritalarda yakın mesafe, tank ve duvar arkası atıcılar (thrower) avantajlıyken; açık alanlı Ödül Avı, Nakavt ve Temizlik haritalarında uzun menzilli keskin nişancılar öne çıkar.",
            "3v3 takım modlarında (Elmas Kapmaca, Savaş Topu, Soygun, Sıcak Bölge) üç oyuncunun da orta koridora yığılması rakibin yanlardan çapraz ateşe almasına ve alan hasarıyla tüm takımı tek seferde eritmesine yol açar. Maç başında sol, orta ve sağ koridorları paylaşmak temel kazanma disiplinidir."
          ],
          "steps": [
            {
              "title": "1. Adım: Maç Öncesi Harita ve Rol Dengesini Kontrol Edin",
              "description": "Dereceli modda yasaklama/seçme yaparken kadronuzda en az bir uzun menzil, bir duvar arkası/alan kontrol ve bir yakın dövüşçü-tank alternatifi bulundurun."
            },
            {
              "title": "2. Adım: Rakibe Bedava Süper Şarj Etmeyin",
              "description": "Menziliniz yetmiyorken gereksiz yere hasar alıp geri çekilmek rakibin Süper ve Hiperşarj göstergesini doldurur; yalnızca baskı kurabileceğiniz pozisyonlarda takasa girin."
            },
            {
              "title": "3. Adım: 3 Saniyelik Can Yenileme Kuralını Kullanın",
              "description": "Çatışmada canınız azaldığında rastgele ateş etmeye devam etmek yerine 3 saniye boyunca saldırıyı kesin ve siper arkasında canınızın hızla dolmasını bekleyin."
            }
          ]
        },
        {
          "id": "brawl-stars-hesap-guvenligi",
          "heading": "4. Supercell ID ve Hesap Güvenliği: Sahte Vaatlerden Korunma",
          "paragraphs": [
            "İnternette, TikTok veya YouTube yorumlarında \"ücretsiz elmas hilesi\", \"bedava Brawl Pass kodu\" ya da \"özel sunucuyla elmas aktarımı\" gibi başlıklarla kullanıcı adı, e-posta veya 6 haneli doğrulama kodu isteyen sayfaların tamamı oltalama (phishing) amaçlıdır. Brawl Stars’ta oyun dışı hiçbir site hesabınıza mücevher yükleyemez.",
            "Ayrıca hesabınızı bir arkadaşınızla paylaşmak, kupa kastırmak için giriş kodunu vermek veya hesap alım-satımı yapmak Supercell Hizmet Şartları’na aykırıdır ve hesabın kalıcı olarak kilitlenmesine neden olabilir."
          ],
          "callout": {
            "type": "warning",
            "title": "Supercell ID Hesap Korumasını Mutlaka Etkinleştirin",
            "message": "Oyun içi Ayarlar > Supercell ID > Ayarlar menüsünden hesabınızı kendi e-postanıza bağlayın ve \"Hesap Koruması\" (Account Protection) özelliğini telefon numaranızla açın. Verilen 3 adet kurtarma kodunu ekran görüntüsü yerine çevrimdışı güvenli bir yere not alın."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "Brawl Stars’ta en hızlı altın nasıl kazanılır?",
        "answer": "Ücretsiz Brawl Pass kademelerini tamamlamak, farklı karakterlerin Ustalık (Mastery) yolundaki Bronz I ve Gümüş II altın ödüllerini açmak ve aktif bir kulüple etkinliklere katılmak en düzenli ve yüksek altın kaynaklarıdır."
      },
      {
        "question": "Karakterleri hangi sırayla yükseltmek daha mantıklıdır?",
        "answer": "Tüm karakterleri düşük seviyede bırakmak yerine, Dereceli maçlarda ve farklı haritalarda kullanabileceğiniz 4–6 çok yönlü karakteri 9–11. seviyeye çıkarıp Aksesuar, Yıldız Gücü ve iki Eşya ile tamamlamak çok daha verimlidir."
      },
      {
        "question": "Brawl Stars’ta Mücevher (Elmas) en mantıklı nereye harcanır?",
        "answer": "İlerleme odaklı oyuncular için Mücevherin en yüksek getiri sağladığı harcama yeni çıkan 79 Mücevherlik Hiperşarj teklifleri ve mağazadaki yüksek indirimli ilerleme paketleridir. Bling ile alınabilen kostümler için Mücevher harcanmamalıdır."
      },
      {
        "question": "Bling ile Mücevher arasındaki fark nedir ve Bling güç artışı sağlar mı?",
        "answer": "Hayır, Bling yalnızca kostüm, rozet ve profil simgesi gibi kozmetik ürünler için kullanılır ve oynanış gücü vermez. Mücevher ise hem kozmetik hem de Hiperşarj ve ilerleme tekliflerinde harcanabilir."
      },
      {
        "question": "Ücretsiz elmas veren siteler gerçek mi, Supercell ID kodumu paylaşmalı mıyım?",
        "answer": "Hayır. Oyun dışı hiçbir site veya uygulama ücretsiz elmas veremez; e-postanıza gelen 6 haneli Supercell ID giriş kodunu isteyen sayfalar veya kişiler hesabınızı kalıcı olarak ele geçirmeye çalışır."
      }
    ]
  },
  {
    "id": "bilgirotasi-fortnite-gereksinim",
    "slug": "fortnite-bilgisayar-uyumlulugu-nasil-kontrol-edilir",
    "title": "Fortnite Sistem Gereksinimleri ve PC Performans Modu Ayarları (Kontrol Rehberi)",
    "description": "Fortnite için minimum, önerilen ve rekabetçi PC sistem gereksinimleri, DirectX 12 vs Performans Modu seçimi ve depolama alanı kontrolü.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1586182987320-4f376d39d787?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Fortnite",
      "Sistem Gereksinimleri",
      "PC Performans",
      "Epic Games",
      "FPS Artırma"
    ],
    "content": {
      "lead": "Fortnite, Unreal Engine 5 motoruna ve Nanite/Lumen gibi gelişmiş aydınlatma teknolojilerine geçtikten sonra ilk çıktığı yıllara kıyasla çok daha yüksek işlemci, bellek ve ekran kartı gücüne ihtiyaç duymaya başlamıştır. Bilgisayarınızın oyunu akıcı çalıştırıp çalıştırmayacağını anlamak için mevcut donanımınızı tablodaki hedeflerle karşılaştırmalı ve sisteminize en uygun görüntü oluşturma modunu (DirectX 11, DirectX 12 veya Performans Modu) doğru seçmelisiniz.",
      "sections": [
        {
          "id": "fortnite-minimum-ve-onerilen-donanim",
          "heading": "1. Fortnite Donanım Karşılaştırması: Minimum, Önerilen ve 144+ FPS Performans Modu",
          "paragraphs": [
            "Fortnite’ın yalnızca menüye girip açılması için gereken resmi minimum donanım ile kalabalık son çember çatışmalarında (endgame) takılmadan 144+ FPS alacağınız rekabetçi donanım arasında büyük fark vardır. Özellikle harita kaplamalarının geç yüklenmemesi ve uçaktan atlarken anlık takılmaların (stutter) önlenmesi için oyunun mekanik HDD yerine mutlaka SSD üzerine kurulması gerekir."
          ],
          "table": {
            "caption": "Fortnite PC Donanım Seviyeleri (Minimum / Önerilen / 144+ FPS Performans Modu)",
            "headers": [
              "Donanım Bileşeni",
              "Minimum (720p)",
              "Önerilen (1080p 60+ FPS)",
              "144+ FPS Performans Modu"
            ],
            "rows": [
              [
                "İşlemci (CPU)",
                "Intel Core i3-3225 3.3 GHz veya eşdeğeri",
                "Intel Core i5-7300U / AMD Ryzen 3 3300U+",
                "Intel Core i5-12400F / AMD Ryzen 5 5600+"
              ],
              [
                "Ekran Kartı (GPU)",
                "Intel HD 4000 / Radeon Vega 8 (DX11)",
                "NVIDIA GTX 960 / AMD R9 280 (4 GB+ VRAM)",
                "NVIDIA RTX 3060 / AMD RX 6600 (8 GB+ VRAM)"
              ],
              [
                "Bellek (RAM)",
                "8 GB RAM (arka plan kapalı)",
                "16 GB Çift Kanal (2x8 GB) DDR4",
                "16–32 GB Çift Kanal DDR4/DDR5"
              ],
              [
                "Depolama",
                "En az 70 GB boş alan (SSD önerilir)",
                "NVMe / SATA SSD (90+ GB boş alan)",
                "PCIe NVMe SSD (güncellemeler için 100+ GB)"
              ],
              [
                "İşletim Sistemi",
                "Windows 10 / 11 64-bit",
                "Windows 10 / 11 64-bit güncel sürücü",
                "Windows 10 / 11 64-bit + Oyun Modu açık"
              ]
            ]
          }
        },
        {
          "id": "fortnite-dx11-dx12-performans-modu-farki",
          "heading": "2. DirectX 11, DirectX 12 ve Performans Modu Arasındaki Farklar",
          "paragraphs": [
            "Fortnite’ta doğru Görüntü Oluşturma Modu (Rendering Mode) seçimi, ekran kartı yükseltmeden FPS’i %30 ila %60 oranında değiştirebilir. Sisteminizin ekran kartı nesline ve oynama amacınıza göre üç seçenekten birini tercih etmelisiniz."
          ],
          "bullets": [
            "Performans Modu (Performance - Lower Graphical Fidelity): DirectX 11 tabanlı bu mod gölgeleri, yaprak yoğunluğunu ve karmaşık yapı efektlerini kapatarak RAM ve GPU yükünü sert biçimde düşürür. Hem eski/dahili grafikli sistemlerde oyunu oynanabilir kılar hem de 144–240 Hz rekabetçi oyuncularda en düşük giriş gecikmesini (input lag) ve en temiz görüşü sunar.",
            "DirectX 12 (DX12): Güncel NVIDIA RTX (2000/3000/4000/5000) ve AMD RX (6000/7000) ekran kartlarında çok çekirdekli işlemci verimliliğini en iyi kullanan moddur. Nanite ve Lumen yüksek görsel efektleri yalnızca DX12’de açılır. İlk 2–3 maçta gölgelendiriciler (shader) diske önbelleklendiği için kısa süreli takılma görülebilir; önbellek dolduktan sonra en tutarlı kare süresini verir.",
            "DirectX 11 (DX11): Eski nesil GTX 900/1000 serisi kartlarda veya DX12’de sürücü çökmesi yaşanan bilgisayarlarda güvenli yedek seçenek olarak kullanılmalıdır.",
            "Ölçekleme ve Gecikme Ayarları: RTX kartlarda NVIDIA Reflex Düşük Gecikme’yi \"Açık + Takviye\" yapın; görsel kalite koruyarak FPS kazanmak için DX12’de DLSS (NVIDIA) veya TSR Performans seçeneğini değerlendirin."
          ]
        },
        {
          "id": "bilgisayar-ozellikleri-nasil-kontrol-edilir",
          "heading": "3. Bilgisayarınızın Özelliklerini Kontrol Etme ve Epic Games Kurulum İpuçları",
          "paragraphs": [
            "Oyunu Epic Games Başlatıcısı üzerinden indirmeden önce bilgisayarınızdaki işlemci, RAM, ekran kartı belleği (VRAM) ve boş SSD alanını doğrulayıp kurulum paketini sisteminize göre sadeleştirebilirsiniz."
          ],
          "steps": [
            {
              "title": "1. Adım: Görev Yöneticisi ve dxdiag ile Donanımı Doğrulayın",
              "description": "Ctrl + Shift + Esc ile Görev Yöneticisi > Performans sekmesinden CPU, RAM ve GPU modelinizi görün. Windows + R > dxdiag yazıp Ekran sekmesinden toplam VRAM miktarını ve DirectX sürümünü kontrol edin."
            },
            {
              "title": "2. Adım: Yüksek Çözünürlüklü Dokuları Devre Dışı Bırakın",
              "description": "Epic Games Kütüphanesi’nde Fortnite’ın yanındaki üç noktaya tıklayıp \"Seçenekler\" menüsünü açın. 1080p veya Performans Modu oynuyorsanız \"Yüksek Çözünürlüklü Dokular\" işaretini kaldırarak 25–30 GB SSD alanı ve VRAM tasarrufu sağlayın."
            },
            {
              "title": "3. Adım: Akış Varlıklarını Önceden İndirin (Stutter Azaltma)",
              "description": "Yeterli SSD alanınız varsa aynı Seçenekler menüsünden \"Doğrudan Akış Varlıklarını Önceden İndir\" (Pre-download Streamed Assets) kutucuğunu işaretleyin; böylece oyun maç ortasında kozmetik dokuları internetten çekmeye çalışırken takılma yapmaz."
            }
          ],
          "callout": {
            "type": "tip",
            "title": "Performans Modunu Etkinleştirme ve Tekrar Kayıtlarını Kapatma",
            "message": "Fortnite Görüntü Ayarları > Görüntü Oluşturma Modu bölümünden \"Performans - Düşük Grafik Doğruluğu\" seçip oyunu yeniden başlatın. Ayrıca Ayarlar > Oyun > Tekrarlar (Replays) altındaki tüm kayıt seçeneklerini kapatmak disk yazma yükünü ve ani FPS düşüşlerini azaltır."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "Fortnite 8 GB RAM ile oynanır mı?",
        "answer": "Evet, 8 GB RAM ile özellikle Performans Modu açıkken oynanabilir; ancak arka plandaki tarayıcı/Discord sekmelerini kapatmak, Yüksek Çözünürlüklü Dokuları devre dışı bırakmak ve oyunu SSD’ye kurmak takılmaları belirgin şekilde azaltır."
      },
      {
        "question": "Fortnite kaç GB boş alan ister?",
        "answer": "Temel kurulum ve büyük sezon güncellemelerinin rahatça işlenebilmesi için SSD üzerinde en az 70–100 GB boş alan bulundurulması önerilir. Yüksek Çözünürlüklü Dokular kaldırılarak kurulum boyutu küçültülebilir."
      },
      {
        "question": "DirectX 11 mi, DirectX 12 mi yoksa Performans Modu mu seçilmeli?",
        "answer": "Eski/giriş seviyesi bilgisayarlarda ve saf rekabetçi 144+ FPS hedefinde Performans Modu; güncel RTX veya Radeon RX 6000/7000 ekran kartlarında daha kararlı çerçeve süresi ve görsel kalite için DirectX 12 tercih edilmelidir."
      },
      {
        "question": "Fortnite’ta DirectX 12 seçtiğimde ilk maçlarda neden anlık takılma (stutter) oluyor?",
        "answer": "DirectX 12 yeni harita ve sürücü güncellemelerinden sonra gölgelendiricileri (shader) ilk karşılaştığı anda derleyip diske önbellekler. 2–3 maç oynayıp haritanın farklı bölgelerini gezdikten sonra bu takılmalar büyük ölçüde kaybolur."
      },
      {
        "question": "Epic Games’te \"Doğrudan Akış Varlıklarını Önceden İndir\" seçeneği FPS’i artırır mı?",
        "answer": "Ortalama maksimum FPS’i artırmasa da, maç sırasında diğer oyuncuların kostümlerini internetten anlık indirirken oluşan ani takılmaları (micro-stutter) ve ping sıçramalarını belirgin ölçüde azaltır."
      }
    ]
  },
  {
    "id": "bilgirotasi-valorant-gereksinim",
    "slug": "valorant-sistem-gereksinimleri-kontrol-rehberi",
    "title": "VALORANT Sistem Gereksinimleri: 60 FPS, 144+ FPS Donanım Tablosu ve Windows 11 TPM 2.0 Kontrolü",
    "description": "VALORANT için minimum ve rekabetçi PC sistem gereksinimleri, işlemci önbelleğinin FPS’e etkisi ve Windows 11 Vanguard TPM 2.0 / Secure Boot uyumluluğu.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "VALORANT",
      "Sistem Gereksinimleri",
      "Riot Games",
      "TPM 2.0",
      "FPS Oyunları"
    ],
    "content": {
      "lead": "VALORANT, geniş bir donanım yelpazesinde yüksek kare hızı (FPS) verecek şekilde optimize edilmiş işlemci ağırlıklı (CPU-bound) bir rekabetçi FPS oyunudur. Ancak oyunu sorunsuz çalıştırmak için yalnızca işlemci ve ekran kartı yeterli değildir; Riot Vanguard hile önleme sistemi nedeniyle Windows 10/11 64-bit güncelliği, TPM 2.0, UEFI Secure Boot (Güvenli Önyükleme) ve gerektiğinde HVCI bellek bütünlüğü desteğinin de eksiksiz yapılandırılması gerekir.",
      "sections": [
        {
          "id": "valorant-donanim-tablosu-30-60-144-fps",
          "heading": "1. Hedef FPS Değerine Göre VALORANT Donanım Tablosu (60 / 144 / 240+ FPS)",
          "paragraphs": [
            "Riot Games’in oyunu yalnızca açabilen en alt sınırı (30+ FPS) Intel Core 2 Duo E8400 / Athlon 200GE ve 4 GB RAM olsa da rekabetçi maçlarda akıcı nişan alabilmek için en az 60+ FPS, yüksek yenileme hızlı monitörlerde ise 144+ veya 240+ sabit FPS hedeflenmelidir. Aşağıdaki tablo ajan yeteneklerinin yoğunlaştığı çatışma anlarında bile hedef kare hızını koruyan pratik donanım eşiklerini gösterir."
          ],
          "table": {
            "caption": "VALORANT 60 FPS, 144+ FPS ve 240+ FPS PC Donanım Karşılaştırma Tablosu",
            "headers": [
              "Donanım Bileşeni",
              "60+ FPS (Önerilen Giriş)",
              "144+ FPS (Rekabetçi)",
              "240+ FPS (Yüksek Hz / Espor)"
            ],
            "rows": [
              [
                "İşlemci (CPU)",
                "Intel Core i3-4150 / AMD Ryzen 3 1200",
                "Intel Core i5-9400F / AMD Ryzen 5 3600",
                "Intel Core i5-12400F+ / AMD Ryzen 5 5600 / 5700X3D+"
              ],
              [
                "Ekran Kartı (GPU)",
                "GeForce GT 730 / Radeon R7 240 (1–2 GB)",
                "GTX 1050 Ti / RX 570 (4 GB VRAM)",
                "GTX 1660 Super / RTX 3060 / RX 6600 (6–8 GB VRAM)"
              ],
              [
                "Bellek (RAM)",
                "8 GB RAM (Çift kanal önerilir)",
                "16 GB Çift Kanal (2x8 GB) DDR4",
                "16–32 GB Çift Kanal DDR4/DDR5 (XMP/EXPO açık)"
              ],
              [
                "Depolama & İS",
                "50+ GB boş alan (SSD), Win 10/11 64-bit",
                "NVMe/SATA SSD, Win 10/11 64-bit",
                "NVMe SSD, Win 10/11 64-bit + TPM 2.0 & Secure Boot"
              ]
            ]
          }
        },
        {
          "id": "valorant-neden-islemci-agirlikli",
          "heading": "2. VALORANT Neden İşlemci (CPU) Ağırlıklıdır? Önbellek ve Çift Kanal RAM Etkisi",
          "paragraphs": [
            "VALORANT’ta rekabetçi oyuncuların neredeyse tamamı 1080p çözünürlükte düşük grafik ayarlarını kullanır. Bu ayarlarda orta seviye bir ekran kartı dahi %30–40 kullanım oranında rahatça çalışırken, her karede mermi yörüngeleri, 10 oyuncunun pozisyon verisi ve yetenek parçacıkları işlemci üzerinden hesaplanır.",
            "Bu yüzden ekran kartını yükseltmek yerine tek çekirdek performansı (IPC) ve L3 önbellek boyutu yüksek bir işlemciye (örneğin AMD Ryzen 5 5600, X3D serisi veya 12/13/14. nesil Intel Core i5/i7) geçmek VALORANT’ta FPS’i katlayarak artırır. Tek modül (1x16 GB) yerine çift kanal (2x8 GB) RAM kullanmak ve BIOS’tan XMP/EXPO bellek profilini açmak ise özellikle çatışma anlarındaki %1 en düşük FPS (1% low) değerini ciddi şekilde dengeler."
          ],
          "bullets": [
            "Çoklu İzlekli Görselleştirme (Multithreaded Rendering): Görüntü > Grafik Kalitesi menüsünde bu ayar mutlaka \"Açık\" olmalıdır; çok çekirdekli işlemcilerde FPS’i doğrudan yükseltir.",
            "NVIDIA Reflex Düşük Gecikme: \"Açık + Takviye\" seçeneği CPU ağırlıklı sahnelerde sistem gecikmesini azaltır.",
            "Saf Girdi Süresi (Raw Input Buffer): Genel ayarlarda açıldığında yüksek yoklama hızına (1000–8000 Hz) sahip farelerde takılmayı önler.",
            "V-Sync ve Gereksiz Efektler: Giriş gecikmesi oluşturmaması için V-Sync, Çiçeklenme (Bloom), Bozulma (Distortion) ve Gölgeler kapatılmalıdır."
          ]
        },
        {
          "id": "windows-11-tpm-20-ve-secure-boot-kontrolu",
          "heading": "3. Windows 11’de TPM 2.0, Secure Boot ve HVCI (VAN9001 / VAN9003) Kontrolü",
          "paragraphs": [
            "Windows 11 kurulu bilgisayarlarda VALORANT açılırken VAN9001, VAN9003 veya VAN9005 hatası alıyorsanız bunun nedeni donanım yetersizliği değil, Riot Vanguard’ın zorunlu kıldığı anakart/Windows güvenlik katmanlarının kapalı olmasıdır."
          ],
          "steps": [
            {
              "title": "1. Adım: TPM 2.0 Durumunu Doğrulayın",
              "description": "Klavyeden Windows + R tuşlarına basın, tpm.msc yazıp Enter’a basın. Açılan pencerede \"TPM kullanılmaya hazır\" ve Belirtim Sürümü: 2.0 yazdığını kontrol edin."
            },
            {
              "title": "2. Adım: UEFI ve Secure Boot Durumuna Bakın",
              "description": "Windows arama çubuğuna msinfo32 (Sistem Bilgisi) yazın. \"BIOS Modu\" satırının UEFI ve \"Güvenli Önyükleme Durumu\" satırının Açık olduğunu doğrulayın."
            },
            {
              "title": "3. Adım: BIOS’ta Intel PTT / AMD fTPM ve Secure Boot Açın",
              "description": "Kapalı görünüyorsa bilgisayar açılırken BIOS’a girip Security/Boot sekmesinden Intel PTT (Intel) veya AMD fTPM (AMD) ile Secure Boot ayarlarını etkinleştirin; CSM (Legacy) modu kapalı olmalıdır."
            },
            {
              "title": "4. Adım: HVCI (Bellek Bütünlüğü) Uyarısı İçin Çekirdek Yalıtımı Kontrol Edin",
              "description": "Vanguard HVCI uyarısı veriyorsa Windows Güvenliği > Cihaz Güvenliği > Çekirdek Yalıtım Ayrıntıları bölümünden \"Bellek Bütünlüğü\" anahtarını açıp bilgisayarı yeniden başlatın."
            }
          ],
          "callout": {
            "type": "info",
            "title": "Dizüstü Bilgisayarlarda Harici GPU Seçimi",
            "message": "Hem dahili hem harici ekran kartı bulunan dizüstü bilgisayarlarda Windows Ayarlar > Sistem > Ekran > Grafikler menüsünden VALORANT (VALORANT-Win64-Shipping.exe) için \"Yüksek Performans\" (NVIDIA/AMD GPU) seçmek ani FPS düşüşlerini engeller."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "VALORANT Windows 7 veya Windows 8’de çalışır mı?",
        "answer": "Hayır. Riot Vanguard güvenlik gereksinimleri nedeniyle VALORANT yalnızca güncel 64-bit Windows 10 ve Windows 11 sürümlerini desteklemektedir."
      },
      {
        "question": "VALORANT’ta FPS’i ekran kartı mı yoksa işlemci mi daha çok etkiler?",
        "answer": "Düşük ve orta rekabetçi grafik ayarlarında VALORANT güçlü biçimde işlemci (CPU) ve L3 önbellek odaklıdır; hızlı bir işlemci ile çift kanal RAM FPS değerini ekran kartından çok daha fazla yükseltir."
      },
      {
        "question": "VAN9001 ile VAN9003 hatası arasındaki fark nedir?",
        "answer": "VAN9001 genellikle Windows 11’de hem TPM 2.0 hem de Secure Boot koşullarının eksikliğinde, VAN9003 ise özellikle UEFI Secure Boot (Güvenli Önyükleme) kapalı olduğunda çıkar. Her ikisi de BIOS üzerinden ilgili güvenlik ayarları açılarak çözülür."
      },
      {
        "question": "240 Hz monitörde sabit 240+ FPS için nasıl bir yükseltme öncelikli olmalıdır?",
        "answer": "Öncelikle tek çekirdek ve L3 önbelleği güçlü bir işlemci (örneğin Ryzen 5 5600 / 5700X3D veya Intel Core i5-12400F ve üstü) ile 16 GB çift kanal RAM tercih edilmeli, oyun içinden Çoklu İzlekli Görselleştirme açık tutulmalıdır."
      },
      {
        "question": "BIOS’ta Secure Boot açtığımda Windows açılmazsa nedeni nedir?",
        "answer": "Diskinizin bölümleme düzeni GPT yerine eski MBR formatındaysa CSM kapatılıp UEFI Secure Boot açıldığında sistem başlamaz. Önce msinfo32’den BIOS Modunun UEFI olduğundan emin olun; Legacy ise MBR2GPT dönüşümü gerekir."
      }
    ]
  },
  {
    "id": "bilgirotasi-gta6-gereksinim",
    "slug": "gta-6-pc-gereksinimleri-hakkinda-dogrulama-rehberi",
    "title": "GTA 6 Sistem Gereksinimleri Açıklandı mı? PC Donanım Hazırlığı ve Resmi Bilgi Doğrulama Rehberi",
    "description": "Grand Theft Auto VI (GTA 6) için resmi çıkış planı, tahmini PC donanım beklentileri, söylenti listelerden kaçınma ve bilgisayar toplama tavsiyeleri.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "GTA 6",
      "Rockstar Games",
      "Sistem Gereksinimleri",
      "PC Donanım",
      "Oyun Dünyası"
    ],
    "content": {
      "lead": "Grand Theft Auto VI (GTA 6) için internette dolaşan \"resmi PC sistem gereksinimleri kesinleşti\" başlıklı listelerin büyük bölümü tahmine veya tıklama avına dayanır. Rockstar Games, GTA V ve Red Dead Redemption 2 örneklerinde olduğu gibi oyunlarını önce güncel konsollar (PlayStation 5 ve Xbox Series X|S) için yayımlamakta, PC sürümünün teknik şartlarını ise PC çıkışı yaklaşırken resmi kanallardan duyurmaktadır. Bu rehberde resmi bilgiyi nereden doğrulayacağınızı, modern AAA PC hazırlık ölçütlerini ve sahte indirme tuzaklarını bulabilirsiniz.",
      "sections": [
        {
          "id": "gta6-resmi-durum-ve-konsol-temeli",
          "heading": "1. Yeni Nesil Konsol Mimarisi Modern AAA PC Beklentileri İçin Ne Gösteriyor?",
          "paragraphs": [
            "GTA 6’nın temel aldığı PlayStation 5 ve Xbox Series X konsolları; 8 çekirdekli Zen 2 işlemci, 16 GB GDDR6 birleşik bellek, donanımsal ışın izleme (Ray Tracing) destekli RDNA 2 grafik mimarisi ve saniyede birkaç gigabayt okuma hızına ulaşan NVMe SSD donanımı üzerine kuruludur.",
            "Bu mimari temel, ileride yayımlanacak PC sürümünün mekanik sabit diskleri (HDD) artık desteklemeyeceğini, DirectStorage benzeri hızlı NVMe veri akışına, ışın izleme uyumlu modern GPU’lara ve geniş VRAM kapasitesine yaslanacağını göstermektedir. Özellikle Vice City ve Leonida haritasındaki yoğun kalabalık, yansıma ve trafik simülasyonu hem işlemciyi hem de belleği zorlayacaktır."
          ]
        },
        {
          "id": "gta6-modern-aaa-pc-hazirlik-tablosu",
          "heading": "2. Modern AAA Açık Dünya PC Hazırlık Kıyaslama Tablosu (Resmi Olmayan Referans)",
          "paragraphs": [
            "Aşağıdaki tablo Rockstar Games’in resmi açıklaması değildir; güncel yüksek bütçeli (AAA) ışın izlemeli açık dünya oyunları ve PS5/Xbox Series X donanım eşikleri temel alınarak hazırlanmış bir PC yükseltme referansıdır."
          ],
          "table": {
            "caption": "Modern AAA Açık Dünya Oyunlarına Göre Tahmini PC Hazırlık Referansı (Resmi Değildir)",
            "headers": [
              "Donanım Bileşeni",
              "Giriş / 1080p Referansı",
              "Dengeli / 1440p Referansı",
              "Üst Düzey / 4K & RT Referansı"
            ],
            "rows": [
              [
                "İşlemci (CPU)",
                "6–8 çekirdek güncel CPU (Ryzen 5 5600 / i5-12400F)",
                "8 çekirdek hızlı CPU (Ryzen 7 7700 / i5-13600K+)",
                "Ryzen 7 7800X3D / 9800X3D veya Intel Core Ultra 7/i7+"
              ],
              [
                "Ekran Kartı & VRAM",
                "RT destekli min. 8–12 GB VRAM (RTX 3060 / RX 6700 XT)",
                "12–16 GB VRAM (RTX 4070 Super / RX 7800 XT+)",
                "16–24 GB VRAM (RTX 4080/5080 sınıfı ve üstü)"
              ],
              [
                "Bellek (RAM)",
                "16 GB Çift Kanal (alt sınır)",
                "32 GB Çift Kanal DDR5 (ideal)",
                "32 GB+ yüksek hızlı DDR5"
              ],
              [
                "Depolama",
                "PCIe 3.0/4.0 NVMe SSD (150–200 GB boş alan)",
                "PCIe 4.0 NVMe SSD (1 TB+ toplam kapasite)",
                "PCIe 4.0/5.0 NVMe SSD (DirectStorage hazır)"
              ],
              [
                "Ölçekleme Desteği",
                "DLSS / FSR / XeSS Kalite modu",
                "DLSS / FSR + Kare Oluşturma (Frame Gen)",
                "DLSS / FSR + Ray Reconstruction & Frame Gen"
              ]
            ]
          }
        },
        {
          "id": "gta6-resmi-bilgi-dogrulama-kaynaklari",
          "heading": "3. GTA 6 PC Gereksinimleri Resmi Olarak Nereden Doğrulanır?",
          "paragraphs": [
            "Sosyal medya paylaşımları ve tahmini \"Can You Run It\" sayfaları yerine yalnızca birincil resmi kaynaklara bakarak bilgi kirliliğini eleyebilirsiniz."
          ],
          "steps": [
            {
              "title": "1. Adım: Rockstar Games Newswire Duyurularını Takip Edin",
              "description": "Rockstar Games tüm büyük çıkış tarihlerini, PC sürüm detaylarını ve resmi donanım tablolarını ilk olarak kendi resmi Newswire (rockstargames.com/newswire) sayfasında yayımlar."
            },
            {
              "title": "2. Adım: Resmi Steam ve Rockstar Games Launcher Mağaza Sayfasını Kontrol Edin",
              "description": "PC ön siparişi açıldığında kesin Minimum ve Önerilen donanım listesi doğrudan Steam ve Rockstar Games Launcher ürün sayfalarının altındaki Sistem Gereksinimleri bölümünde yer alır."
            },
            {
              "title": "3. Adım: Take-Two Interactive Çeyreklik Raporlarını Referans Alın",
              "description": "Ana yayıncı Take-Two Interactive’in yatırımcı sunumları, olası erteleme veya platform takvimi değişikliklerinin tek resmi kurumsal kaynağıdır."
            }
          ]
        },
        {
          "id": "gta6-icin-simdiden-pc-toplanir-mi",
          "heading": "4. Sadece GTA 6 İçin Şimdiden PC Toplanır mı? Sahte İndirme Dolandırıcılığı Uyarısı",
          "paragraphs": [
            "Donanım piyasasında her yeni ekran kartı ve işlemci nesli aynı bütçede daha fazla VRAM, daha yüksek ışın izleme performansı ve daha güncel ölçekleme özellikleri sunar. Mevcut bilgisayarınız bugün oynadığınız oyunlarda size yetiyorsa yalnızca GTA 6 için erkenden parça almak yerine resmi PC duyurusunu beklemek aynı bütçeyle daha uzun ömürlü bir sistem kurmanızı sağlar.",
            "Eğer zaten bugün yeni bir PC topluyorsanız yükseltmeye açık bir anakart (AM5 gibi), kaliteli 750W–850W güç kaynağı, 32 GB DDR5 RAM, en az 1 TB NVMe SSD ve 8 GB yerine 12–16 GB VRAM’li bir ekran kartı seçmek gelecekteki tüm AAA oyunlara karşı en akılcı sigorta olur."
          ],
          "callout": {
            "type": "warning",
            "title": "Sahte \"GTA 6 PC Benchmark / Beta / Erken İndirme\" Dosyalarına Dikkat!",
            "message": "YouTube reklamları, Discord sunucuları veya torrent sitelerinde paylaşılan \"GTA 6 PC Beta\", \"GTA 6 Benchmark Test Aracı\" veya \"Erken Erişim Kurulumu\" bağlantılarının tamamı dolandırıcılıktır. Bu sahte EXE/ZIP dosyaları tarayıcı şifrelerinizi, Steam ve kripto hesaplarınızı çalan zararlı yazılımlar (infostealer) barındırır; kesinlikle indirmeyin."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "GTA 6 resmi PC sistem gereksinimleri açıklandı mı?",
        "answer": "Resmi PC sistem gereksinimleri yalnızca Rockstar Games tarafından PC sürümü resmi olarak duyurulup mağaza sayfası açıldığında kesinleşir; sosyal medyada ve forumlarda dolaşan listeler tahmine dayalıdır."
      },
      {
        "question": "GTA 6 resmi PC gereksinimleri ilk olarak nerede yayımlanır?",
        "answer": "İlk birincil kaynak Rockstar Games’in resmi Newswire sayfası ile oyunun resmi Rockstar Games Launcher ve Steam mağaza sayfalarıdır."
      },
      {
        "question": "GTA 6 HDD (Mekanik Disk) üzerinde çalışır mı?",
        "answer": "Yeni nesil açık dünya oyun motorları yüksek çözünürlüklü kaplama ve şehir verilerini anlık aktarmak için NVMe SSD gerektirdiğinden mekanik sabit disklerin (HDD) desteklenmesi beklenmemektedir."
      },
      {
        "question": "İnternetteki \"GTA 6 PC Benchmark\" veya \"PC Beta İndir\" araçları güvenli midir?",
        "answer": "Kesinlikle hayır. Rockstar Games’in halka açık bir GTA 6 PC beta veya bağımsız benchmark aracı yoktur; bu isimle dağıtılan dosyalar hesap ve şifre çalan zararlı yazılımlar içerir."
      },
      {
        "question": "8 GB VRAM ekran kartı yeni nesil açık dünya oyunlarında yeterli olur mu?",
        "answer": "1080p orta ayarlarda ve DLSS/FSR yardımıyla kısa vadede idare etse de, yeni AAA açık dünya oyunlarında yüksek dokular ve ışın izleme nedeniyle uzun vadeli PC kurulumlarında en az 12–16 GB VRAM hedeflenmesi önerilir."
      }
    ]
  },
  {
    "id": "bilgirotasi-autocad-gereksinim",
    "slug": "autocad-bilgisayar-gereksinimleri-nasil-kontrol-edilir",
    "title": "AutoCAD Sistem Gereksinimleri: 2D Çizim ve 3D Modelleme İçin PC / Laptop Seçim Rehberi",
    "description": "AutoCAD kurulumu ve akıcı mühendislik/mimarlık çizimleri için gereken işlemci tek çekirdek hızı, RAM kapasitesi, ekran kartı (VRAM) ve SSD gereksinimleri.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "AutoCAD",
      "Autodesk",
      "Sistem Gereksinimleri",
      "Mühendislik",
      "Bilgisayar Seçimi"
    ],
    "content": {
      "lead": "Mimarlık, inşaat, makine ve elektrik mühendisliğinde standart olarak kullanılan AutoCAD’de bilgisayar seçimi yaparken en sık düşülen hata, çok çekirdekli ancak düşük saat hızlı işlemcilere öncelik vermektir. AutoCAD’de 2D teknik çizim, DWG açma ve dosya yenileme (REGEN) işlemleri büyük ölçüde işlemcinin tek çekirdek performansına bağlıyken; 3D katı modelleme, nokta bulutu (point cloud) ve görselleştirme projeleri yüksek RAM kapasitesi, hızlı NVMe SSD ve DirectX 12 uyumlu harici ekran kartı gerektirir.",
      "sections": [
        {
          "id": "autocad-2d-ve-3d-donanim-tablosu",
          "heading": "1. AutoCAD 2D Çizim ve 3D Modelleme Donanım Karşılaştırma Tablosu",
          "paragraphs": [
            "Autodesk’in güncel 64-bit AutoCAD sürümlerinde öğrencilik ve standart 2D kat planı çizimleri için dengeli bir ultrabook veya orta sınıf dizüstü yeterli olabilirken, onlarca XREF katmanı içeren mimari paftalar ve 3D katı modelleme işleri için en az 16–32 GB RAM ve harici GPU tercih edilmelidir."
          ],
          "table": {
            "caption": "AutoCAD 2D Çizim, Yoğun Pafta ve 3D Modelleme / Render Donanım Gereksinimleri",
            "headers": [
              "Donanım Bileşeni",
              "2D Çizim / Öğrenci",
              "Yoğun 2D & Çoklu XREF",
              "3D Modelleme & Render"
            ],
            "rows": [
              [
                "İşlemci (CPU)",
                "3.0+ GHz Turbo (Intel i5 / Ryzen 5 güncel nesil)",
                "4.5+ GHz tek çekirdek Turbo (Intel i5/i7, Ryzen 5/7)",
                "5.0+ GHz Turbo + 8–16 çekirdek (i7/i9, Ryzen 7/9)"
              ],
              [
                "Bellek (RAM)",
                "16 GB (8 GB yalnızca hafif çizim alt sınırı)",
                "16–32 GB Çift Kanal DDR4/DDR5",
                "32–64 GB RAM (nokta bulutu & render için)"
              ],
              [
                "Ekran Kartı (GPU)",
                "2–4 GB VRAM, DirectX 12 destekli (dahili/giriş)",
                "4–6 GB VRAM harici GPU (RTX 3050/4050 veya eşdeğeri)",
                "8–12+ GB VRAM, 106 GB/sn+ bant genişliği (RTX 4060+ / RTX Pro)"
              ],
              [
                "Depolama",
                "NVMe SSD (program + önbellek için 20+ GB boş)",
                "512 GB–1 TB PCIe NVMe SSD",
                "1–2 TB yüksek hızlı PCIe 4.0 NVMe SSD"
              ],
              [
                "Ekran & Çözünürlük",
                "1920x1080 (Full HD) IPS mat panel",
                "1920x1080 veya 2560x1440 (2K), çift monitör destekli",
                "2K / 4K renk doğruluğu yüksek IPS ekran"
              ]
            ]
          }
        },
        {
          "id": "autocad-tek-cekirdek-cpu-ve-sertifikali-gpu",
          "heading": "2. Tek Çekirdek CPU Önemi ve DirectX / OpenGL Sertifikalı GPU Farkı",
          "paragraphs": [
            "AutoCAD’in çizim çekirdeği; katman gizleme, tarama (Hatch), ölçülendirme, 2D zoom/pan ve DWG yenileme (REGEN) komutlarını sıralı adımlar hâlinde yürüttüğü için ağırlıklı olarak tek işlemci çekirdeğini (single-threaded) kullanır. Bu nedenle düşük frekanslı eski 16 çekirdekli bir sunucu işlemcisi yerine yüksek Turbo saat hızına (4.5–5.5 GHz) sahip güncel bir Intel Core i5/i7 veya AMD Ryzen 5/7 işlemci AutoCAD’de belirgin biçimde daha seri tepki verir. Çoklu çekirdek avantajı esas olarak 3D görselleştirme (render), arka planda toplu PDF basımı (background plotting) ve eşzamanlı Revit/Photoshop kullanımında ortaya çıkar.",
            "Grafik API tarafında güncel Windows AutoCAD sürümleri DirectX 11 ve DirectX 12 (Direct3D) altyapısını kullanırken, eski CAD yazılımları ve macOS/bazı 3D mühendislik uygulamaları OpenGL veya Metal tabanlıdır. Günlük 2D ve orta ölçekli 3D AutoCAD projelerinde oyuncu ekran kartları (NVIDIA GeForce RTX / AMD Radeon RX) yüksek fiyat-performans sunar. NVIDIA RTX Ada / Quadro veya AMD Radeon PRO gibi Autodesk Sertifikalı (Certified) iş istasyonu kartları ise hata düzeltmeli bellek (ECC) ve Autodesk onaylı kararlı sürücü doğrulamasıyla özellikle büyük kurumsal ofislerde, dev 3D montajlarda ve kesintisiz çizim oturumlarında çökme riskini minimize eder."
          ],
          "bullets": [
            "Tek Çekirdek Hızı: İşlemci karşılaştırırken yalnızca çekirdek sayısına değil, tek çekirdek (Single-Core) kıyaslama puanına ve Turbo frekansına bakın.",
            "Sertifikalı Sürücü Avantajı: Büyük projelerde ekran kartı kaynaklı çizgi kırılması veya ani kapanma yaşanmaması için NVIDIA Studio veya Autodesk onaylı sürücüleri tercih edin.",
            "Harici Monitör ve Soğutma: Uzun çizim seanslarında ince dizüstü bilgisayarlar ısınarak işlemci frekansını kısabilir (thermal throttling); iyi soğutmalı gövde ve 24–27 inç harici monitör verimliliği artırır."
          ]
        },
        {
          "id": "autocad-donanim-ivmesi-ve-performans-ayari",
          "heading": "3. AutoCAD’de Takılmaları Azaltan Donanım İvmesi (GRAPHICSCONFIG) ve DWG Temizliği",
          "paragraphs": [
            "Güçlü bir harici ekran kartınız olduğu hâlde AutoCAD’de yakınlaştırma (zoom/pan) yaparken imleç takılıyorsa, program harici GPU yerine işlemcinin dahili grafik birimini kullanıyor veya DWG dosyası kullanılmayan blok/katman artıklarıyla şişmiş olabilir."
          ],
          "steps": [
            {
              "title": "1. Adım: GRAPHICSCONFIG ile Donanım İvmesini Doğrulayın",
              "description": "AutoCAD komut satırına GRAPHICSCONFIG yazıp Enter’a basın. Açılan pencerede \"Hardware Acceleration\" (Donanım İvmesi) anahtarının açık olduğunu ve \"Video Card\" satırında harici ekran kartınızın adını gördüğünüzü doğrulayın."
            },
            {
              "title": "2. Adım: Dizüstünde acad.exe İçin Yüksek Performans GPU Atayın",
              "description": "Dahili grafik görünüyorsa Windows Ayarlar > Sistem > Ekran > Grafikler menüsünden AutoCAD uygulamasını (acad.exe) ekleyip \"Yüksek Performans\" (NVIDIA/AMD GPU) seçeneğini işaretleyin."
            },
            {
              "title": "3. Adım: PURGE, AUDIT ve OVERKILL ile Şişmiş DWG Dosyasını Temizleyin",
              "description": "Komut satırından PURGE ile kullanılmayan blok ve stilleri silin, OVERKILL ile üst üste binmiş binlerce gereksiz çizgiyi birleştirin ve AUDIT komutuyla dosya hatalarını onarın."
            }
          ],
          "callout": {
            "type": "tip",
            "title": "2D Görünümde Çizgi Yumuşatma ve Şeffaflık Dengesi",
            "message": "Çok yoğun harita veya imar planı DWG dosyalarında GRAPHICSCONFIG > Details altından \"Smooth line display\" seçeneğini kapatmak ve durum çubuğundan Şeffaflık (Transparency) önizlemesini yalnızca gerektiğinde açmak akıcılığı anında artırır."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "AutoCAD için harici ekran kartı şart mı?",
        "answer": "Yalnızca hafif 2D teknik çizim ve öğrenci ödevleri yapıyorsanız güncel işlemcilerin dahili grafik birimleri işi görebilir; ancak yoğun 2D paftalarda, çoklu XREF dosyalarında ve 3D modellemede en az 4–8 GB VRAM’li harici ekran kartı büyük akıcılık farkı yaratır."
      },
      {
        "question": "AutoCAD’de işlemci çekirdek sayısı mı yoksa tek çekirdek GHz hızı mı daha önemlidir?",
        "answer": "AutoCAD’de görselleştirme (render) dışındaki çizim, REGEN, tarama ve hesaplama işlemlerinin büyük bölümü tek çekirdek üzerinden yürütülür; bu yüzden tek çekirdek performansı yüksek güncel işlemciler çok çekirdekli ama yavaş işlemcilerden daha akıcı çalışır."
      },
      {
        "question": "AutoCAD için oyuncu ekran kartı (GeForce RTX) mı yoksa sertifikalı iş istasyonu kartı (RTX Pro / Quadro) mı alınmalı?",
        "answer": "Öğrenciler, serbest çalışan mimarlar ve çoğu 2D/3D ofis kullanımı için GeForce RTX kartlar (Studio sürücüsüyle) çok daha iyi fiyat-performans sunar. Autodesk sertifikalı iş istasyonu kartları ise yüksek bütçeli kurumsal 3D montaj ve 7/24 sürücü kararlılığı aranan projelerde tercih edilir."
      },
      {
        "question": "Apple Silicon (M1 / M2 / M3 / M4) MacBook’larda AutoCAD sorunsuz çalışır mı?",
        "answer": "AutoCAD for Mac Apple Silicon işlemcilerde yerel olarak hızlı çalışır; ancak Windows sürümüne kıyasla arayüz yerleşimi farklıdır ve Civil 3D, Electrical veya bazı Türkiye’ye özgü LISP/eklenti araçları yalnızca Windows sürümünde desteklenir."
      },
      {
        "question": "Büyük DWG dosyalarında yakınlaştırma (zoom/pan) yaparken kasma nasıl azaltılır?",
        "answer": "GRAPHICSCONFIG ile harici GPU’nun aktif olduğunu doğrulayın, gereksiz tarama (Hatch) katmanlarını dondurun (Freeze) ve PURGE + OVERKILL komutlarıyla dosya içindeki kopya çizgileri temizleyin."
      }
    ]
  },
  {
    "id": "bilgirotasi-gwen-hikaye",
    "slug": "lol-gwen-karakteri-hikayesi-ve-oyun-rolu",
    "title": "League of Legends Gwen Rehberi: Hikâyesi, Yetenekleri ve Üst Koridor Oynanış İpuçları",
    "description": "LoL şampiyonu Kutsal Terzi Gwen’in Runeterra evrenindeki kökeni, pasif ve yetenek komboları, Kutsal Sis (W) kullanımı ve koridor eşleşmeleri.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "League of Legends",
      "Gwen",
      "LoL Rehberi",
      "Şampiyon Rehberi",
      "Oyun"
    ],
    "content": {
      "lead": "League of Legends evreninde \"Kutsal Terzi\" unvanıyla yer alan Gwen, yetenek gücü (AP) ile güçlenen, özellikle yüksek canlı tank şampiyonlara karşı yüzdelik can hasarı ve gerçek hasar (true damage) çıkarabilen yakın dövüşçü bir üst koridor/orman şampiyonudur. Hem Runeterra hikâyesindeki yeri hem de Kutsal Sis (W) yeteneğinin sunduğu benzersiz hedef alınamazlık mekaniği onu orta ve geç oyunun en tehlikeli düellocularından biri yapar.",
      "sections": [
        {
          "id": "gwen-runeterra-hikayesi",
          "heading": "1. Gwen’in Runeterra Evrenindeki Hikâyesi ve Kökeni",
          "paragraphs": [
            "Gwen, çok eski zamanlarda Camavor’lu terzi Isolde tarafından sevgiyle dikilmiş oyuncak bir bebektir. Isolde’nin eşi Kral Viego’nun kraliçesini diriltmeye çalışırken tetiklediği Afet (Ruination) felaketi Kutsal Adalar’ı Gölge Adalar’a dönüştürdüğünde, Isolde’nin parçalanan ruhundan bir kıvılcım bu bebeğe hayat vermiştir.",
            "Sahibinin büyük terzi makasını, iğnelerini ve koruyucu Kutsal Sis büyüsünü miras alan Gwen, Kara Sis’in yaydığı umutsuzluğun karşısında neşeli ama kararlı bir tavırla durur. Runeterra boyunca dolaşarak Afet’in bıraktığı yaraları onarmaya ve Viego’nun karanlığına karşı direnenleri korumaya çalışır."
          ]
        },
        {
          "id": "gwen-yetenekleri-ve-kombolari",
          "heading": "2. Gwen’in Yetenek Seti ve Temel Koridor Komboları",
          "paragraphs": [
            "Gwen’in hasar ve iyileşme motorunun merkezinde Pasif yeteneği (Bin Kesik) ve Q yeteneği (Kırt Kırt!) bulunur. Normal saldırıları rakibin azami canına oranla ilave büyü hasarı verir, Gwen’i iyileştirir ve Q yeteneği için 4 yüke kadar birikim oluşturur."
          ],
          "bullets": [
            "Pasif (Bin Kesik): Saldırıları, Q’nun merkez kesikleri ve R iğneleri hedefe azami canına göre büyü hasarı vurur ve şampiyonlara karşı Gwen’i iyileştirir.",
            "Q (Kırt Kırt!): Normal saldırılarla 4 yük biriktirip Q kullandığınızda makas 6 kez keser; koninin tam orta çizgisindeki rakipler gerçek hasar alır.",
            "W (Kutsal Sis): Gwen’in etrafında zırh ve büyü direnci veren 4 saniyelik bir alan açar; çemberin dışındaki rakipler Gwen’i hedef alamaz ve yetenekleri isabet etmez. Gwen alandan ilk çıktığında çember otomatik olarak onunla birlikte bir kez yer değiştirir.",
            "E (Atıl ve Doğra): Kısa mesafe atılarak saldırı hızı, isabet hasarı ve ekstra saldırı menzili kazandırır; ilk normal saldırıda bekleme süresinin büyük bölümü iade edilir ve ince duvarlardan geçebilir.",
            "R (İğne İplik): Sırasıyla 1, 3 ve 5 iğne fırlatan üç aşamalı ulti yeteneğidir; yavaşlatma ve yüksek Pasif hasarıyla hem 1v1 düellolarda hem takım savaşlarında belirleyicidir."
          ],
          "steps": [
            {
              "title": "Kısa Takas Kombosu: 4 Yük → E + Q",
              "description": "Minyonlara 4 normal saldırı yapıp yükleri doldurun. E ile ileri atılırken Q’ya basın (Q animasyonu atılma sırasında başlar), rakibi merkez çizgide yakalayıp hemen geri çekilin."
            },
            {
              "title": "Hasarsız Menzil Kombosu: W Kenarı + E + Q",
              "description": "Menzilli rakiplere karşı W açıp çemberin en dış kenarına yürüyün; E’nin ekstra saldırı menziliyle çemberin dışındaki rakibe vururken onun yetenek ve saldırılarına tamamen dokunulmaz kalın."
            },
            {
              "title": "Tam Saldırı (All-in) Kombosu: R1 → E → Normal Saldırı → R2 → 4 Yüklü Q → R3",
              "description": "İlk iğne (R1) ile rakibi yavaşlatıp E ile yaklaşın; aradaki normal saldırılar hem sonraki R atışlarını açar hem de 4 yüklü Q ile bitirici gerçek hasarı hazırlar."
            }
          ],
          "callout": {
            "type": "tip",
            "title": "Altın Kural: Q Yeteneğini Orta Çizgide Tutturun",
            "message": "Q yeteneğinin gerçek hasarı ve Pasif tetiklemesi yalnızca koninin tam orta çizgisinde geçerlidir. Rakip yana kaçmaya çalıştığında E veya Sıçra (Flash) ile Q’nun yönünü anlık hizalamak takası tamamen lehinize çevirir."
          }
        },
        {
          "id": "gwen-eslesmeler-ve-run-esya-mantigi",
          "heading": "3. Gwen Eşleşme Tablosu: Güçlü ve Zayıf Olduğu Şampiyonlar",
          "paragraphs": [
            "Gwen yüksek canlı ve hareketsiz ön saf şampiyonlarını adeta eritirken, ilk seviyelerde yüksek anlık hasara ve hareketliliğe sahip yakın dövüşçülere karşı sabırlı oynanmalıdır."
          ],
          "table": {
            "caption": "Gwen Üst Koridor Eşleşmeleri ve Oynanış Stratejisi Tablosu",
            "headers": [
              "Eşleşme Grubu",
              "Örnek Şampiyonlar",
              "Avantaj Durumu",
              "Koridor ve Oyun Stratejisi"
            ],
            "rows": [
              [
                "Yüksek Canlı Tanklar",
                "Ornn, Sion, Dr. Mundo, K’Sante, Cho’Gath",
                "Gwen Çok Avantajlı",
                "Pasif yüzdelik hasar ve Q gerçek hasarıyla uzun takasları rahat kazanırsınız; erken minyon baskısı kurup kule plakaları alın."
              ],
              [
                "Ağır Dövüşçüler (Juggernaut)",
                "Mordekaiser, Sett, Darius, Aatrox",
                "Beceri / Zamanlama Odaklı",
                "Sett W veya Aatrox Q gibi kritik yetenekleri E ile yana sıyrılıp boşa çıkarın; 6. seviye ve ilk eşya sonrası düelloda öne geçersiniz."
              ],
              [
                "Erken Baskın Düellocular",
                "Jax, Fiora, Riven, Tryndamere, Akali",
                "Gwen Erken Oyunda Zayıf",
                "1–5. seviyelerde uzun 1v1’den kaçının; dalgayı kulenize yakın dondurup 2 çekirdek eşyaya kadar güvenle güçlenin."
              ],
              [
                "Menzilli Üst Koridorlar",
                "Kennen, Gnar, Teemo, Kayle, Quinn",
                "Erken Zor, 6+ Rahat",
                "İkinci Şans + Doran’ın Kalkanı ile canınızı koruyun; 6. seviyede Hayalet (Ghost) + R + W kombinasyonuyla tek hamlede yakalayın."
              ]
            ]
          }
        },
        {
          "id": "gwen-run-ve-esya-dizilimi-mantigi",
          "heading": "4. Rün, Eşya Dizilimi Mantığı ve Orta-Geç Oyun Planı",
          "paragraphs": [
            "Gwen’in ölçeklenmesi neredeyse tamamen Yetenek Gücü (AP) ve saldırı hızına bağlıdır; Pasif hasarı, W’nun verdiği ilave zırh/büyü direnci ve iyileşmesi AP arttıkça katlanır. Bu nedenle yamalardan bağımsız olarak çekirdek mantık daima yüksek AP, saldırı hızı ve uzun çatışma dayanıklılığı üzerine kurulur.",
            "Ana rün olarak Yenilmez (Conqueror) uzun takaslarda hızla yük biriktirip ek AP ve iyileşme verir (alt rünler: Pratik Zekâ veya Zafer, Efsane: Çeviklik, Son Direniş). İkincil rün ağacında Azim (Kemik Zırhı / İkinci Şans + Aşırı Büyüme) koridor güvenliği sağlar. Eşya diziliminde Nashor’un Dişi saldırı hızı ve isabet hasarıyla kule eritme ile Q yükleme hızını uçururken, Vadiyaran (Riftmaker) uzun savaşlarda dayanıklılık ve mutlak sömürü sunar; ardından Rabadon’un Şapkası, Zhonya’nın Kumsaati veya ağır büyü direncine karşı Hiçlik Değneği ile hasar tavanına ulaşılır."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Gwen hangi koridorda oynanır?",
        "answer": "Gwen ağırlıklı olarak Üst Koridor (Top Lane) düellocusu ve yan koridor (split push) şampiyonu olarak oynanır; ayrıca hızlı orman temizleme gücü sayesinde metaya bağlı olarak Orman (Jungle) rolünde de tercih edilebilir."
      },
      {
        "question": "Gwen’in W (Kutsal Sis) yeteneği kule vuruşlarını engeller mi?",
        "answer": "Hayır. Kutsal Sis yalnızca çemberin dışındaki rakip şampiyonların saldırı, kitle kontrolü ve yeteneklerine karşı hedef alınamazlık sağlar; kule atışlarını veya çemberin içine giren rakiplerin vuruşlarını engellemez."
      },
      {
        "question": "Gwen hangi şampiyonlara karşı güçlüdür, hangilerine karşı zorlanır?",
        "answer": "Ornn, Sion ve Dr. Mundo gibi yüksek canlı tanklara karşı yüzdelik can hasarı ve gerçek hasarı sayesinde çok güçlüdür. Jax, Fiora, Riven ve Tryndamere gibi erken oyunda sert takas yapan hareketli düelloculara karşı ise ilk eşyalara kadar dikkatli oynanmalıdır."
      },
      {
        "question": "Gwen’de ilk eşya olarak Nashor’un Dişi mi yoksa Vadiyaran mı tercih edilir?",
        "answer": "Çoğu eşleşmede saldırı hızı, yüksek AP ve hızlı kule yıkma gücü için ilk eşya olarak Nashor’un Dişi tercih edilir. Çok uzun yakın dövüş takasları ve ek can gereken eşleşmelerde ise Vadiyaran birinci veya ikinci çekirdek eşya olarak öne çıkar."
      },
      {
        "question": "Gwen’in W (Kutsal Sis) yeteneği nasıl hareket ettirilir?",
        "answer": "W aktifken Gwen çemberin sınırından dışarı doğru yürüdüğünde sis otomatik olarak bir defalığına Gwen’in yeni merkezine taşınır; ayrıca W tuşuna ikinci kez basarak da manuel olarak yanınıza çekebilirsiniz."
      }
    ]
  },
  {
    "id": "bilgirotasi-ek-minecraft-ors",
    "slug": "minecraft-ors",
    "title": "Minecraft’ta Örs (Anvil) Nasıl Yapılır? Malzeme Tarifi, Eşya Onarma ve Büyü Basma Rehberi",
    "description": "Minecraft’ta 31 demir külçesi ile örs yapımı tarifi, eşya onarma, büyülü kitap birleştirme, isim etiketi yazma ve \"Çok Pahalı!\" (Too Expensive) sınırını aşma.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1587573089734-09cb69c0f2b4?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Minecraft",
      "Örs Yapımı",
      "Minecraft Tarifleri",
      "Oyun Rehberi",
      "Büyü Basma"
    ],
    "content": {
      "lead": "Minecraft’ta Örs (Anvil), büyülerini kaybetmeden kazma, kılıç ve zırhlarınızı onarmanızı, büyülü kitapları eşyalarınıza aktarmanızı ve İsim Etiketi (Name Tag) hazırlamanızı sağlayan en kritik üretim bloklarından biridir. Standart Çalışma Masası’nda (Crafting Table) veya Bileme Taşı’nda yapılan birleştirmeler eşyanın üzerindeki tüm büyüleri silerken, Örs mevcut büyüleri korur ve uyumlu seviyeleri bir üst kademeye taşır.",
      "sections": [
        {
          "id": "minecraft-ors-yapimi-malzemeleri-ve-tarifi",
          "heading": "1. Minecraft Örs Yapımı İçin Gereken Malzemeler (Toplam 31 Demir Külçesi)",
          "paragraphs": [
            "Bir adet Örs üretmek için Çalışma Masası’nda (3x3 ızgara) 3 adet Demir Bloğu ve 4 adet Demir Külçesi kullanılır. Her bir Demir Bloğu 9 adet Demir Külçesinden üretildiği için toplamda tam 31 adet Demir Külçesine (3 x 9 + 4 = 31) ihtiyacınız vardır. Örsü yerleştirdikten sonra başka bir yere taşımak için mutlaka herhangi bir kazma ile kırmanız gerekir; elle kırılırsa blok düşmez."
          ],
          "steps": [
            {
              "title": "1. Adım: 3 Adet Demir Bloğu Üretin",
              "description": "Çalışma Masası’nın 9 gözünü de Demir Külçesi ile doldurarak toplam 27 külçeden 3 adet Demir Bloğu elde edin."
            },
            {
              "title": "2. Adım: Üst Sıraya 3 Demir Bloğu Yerleştirin",
              "description": "Çalışma Masası’nın en üst yatay sırasındaki 3 kutucuğa 3 adet Demir Bloğu dizin."
            },
            {
              "title": "3. Adım: Orta ve Alt Sıraya 4 Demir Külçesi Koyun",
              "description": "Orta sıranın tam merkezine 1 adet Demir Külçesi, en alt sıranın 3 kutucuğuna ise 3 adet Demir Külçesi koyarak ters \"T\" / \"I\" şeklini tamamlayın ve Örsü alın."
            }
          ],
          "callout": {
            "type": "tip",
            "title": "Örsün Kırılma Aşamaları ve Ortalama Ömrü",
            "message": "Örs her kullanımda %12 ihtimalle bir kademe hasar alır (Örs → Çatlak Örs → Çok Hasarlı Örs → Kırılma); yani ortalama 25 işlem dayanır. Ayrıca yüksekten düşen örs yer çekiminden etkilenir, altındaki canlılara yüksek hasar verir ve düşüş mesafesine göre kendisi de hasar alır."
          }
        },
        {
          "id": "ors-ile-esya-onarma-ve-buyu-birlestirme",
          "heading": "2. Örs ile Eşya Onarma, Büyü Birleştirme ve İsim Etiketi Kullanımı",
          "paragraphs": [
            "Örs arayüzünde sol kutucuğa ana eşyanızı (hedef), orta kutucuğa ise onarım malzemesini, aynı türden ikinci bir eşyayı veya Büyülü Kitabı (kurban) koyduğunuzda sağ tarafta harcanacak Deneyim Seviyesi (XP) maliyeti görünür.",
            "Hammaddeyle onarımda (örneğin Elmas Kazmaya Elmas koymak) her 1 malzeme eşyanın dayanıklılığının %25’ini yeniler; yani tamamen bitmek üzere olan bir eşya en fazla 4 malzemeyle tam onarılır. Aynı türden iki eşya birleştirildiğinde ise iki dayanıklılık toplanır ve üzerine %12 ek bonus dayanıklılık gelir. İstenmeyen büyüleri tamamen silip eşyanın önceki örs cezasını sıfırlamak isterseniz önce Bileme Taşı (Grindstone) kullanabilirsiniz."
          ],
          "bullets": [
            "Büyü Seviyesi Yükseltme: İki adet Verimlilik IV (Efficiency IV) kitabını veya kazmasını birleştirdiğinizde Verimlilik V elde edersiniz.",
            "Kutu Sırası Kuralı: Sol kutuya daha yüksek büyü değerine sahip ana eşyayı, sağ kutuya ise daha az büyülü eşya veya kitabı koymak toplam XP maliyetini belirgin biçimde düşürür.",
            "İsim Etiketi (Name Tag) Hazırlama: İsim Etiketini sol kutucuğa koyup üst metin çubuğundan adını yazın; 1 XP karşılığında hayvanlara, köylülere veya canavarlara (despawn olmamaları için) kalıcı isim verebilirsiniz."
          ]
        },
        {
          "id": "ors-maliyet-ve-too-expensive-stratejisi",
          "heading": "3. Örs Maliyeti ve \"Çok Pahalı!\" (Too Expensive! - 39 Seviye) Sınırını Aşma Tablosu",
          "paragraphs": [
            "Bir eşya veya kitap örste her işlem gördüğünde gizli \"Önceki Çalışma Cezası\" (Prior Work Penalty) katlanarak artar (2^n - 1 formülüyle: 0, 1, 3, 7, 15, 31, 63). Hayatta Kalma (Survival) modunda tek bir işlemin toplam XP maliyeti 40 seviyeye ulaştığında ekranda kırmızı \"Çok Pahalı!\" (Too Expensive!) uyarısı çıkar ve birleştirme kilitlenir.",
            "Bu sınıra hiç takılmadan 6–7 büyülü mükemmel bir Netherite Kılıç veya Zırh hazırlamanın yolu, kitapları kılıca tek tek basmak yerine \"İkili Ağaç (Binary Tree)\" yöntemiyle eşleştirip tüm parçaların işlem sayısını dengede tutmaktır."
          ],
          "table": {
            "caption": "Örs Önceki Çalışma Cezası (Prior Work Penalty) ve 39 Seviye Sınırını Aşma Stratejisi",
            "headers": [
              "İşlem Sayısı",
              "Eklenen Ceza",
              "Hayatta Kalma Durumu",
              "Önerilen Strateji"
            ],
            "rows": [
              [
                "0. İşlem (Yeni Eşya / Kitap)",
                "0 XP Seviyesi",
                "En ucuz başlangıç",
                "Eşyayı mümkünse önce Büyü Masası’nda (0 ceza ile) 2–3 iyi büyüyle başlatın."
              ],
              [
                "1. İşlem",
                "+1 XP Seviyesi",
                "Güvenli",
                "Ağaç yönteminde 1. tur: (Eşya + Kitap1), (Kitap2 + Kitap3), (Kitap4 + Kitap5)."
              ],
              [
                "2. İşlem",
                "+3 XP Seviyesi",
                "Güvenli",
                "Ağaç yönteminde 2. tur: 1. turdan çıkan çiftleri kendi aralarında birleştirin."
              ],
              [
                "3. İşlem",
                "+7 XP Seviyesi",
                "İdeal bitiş noktası",
                "7 kitaplı tam bir kılıç/zırh bu aşamada 20–32 seviye aralığında rahatça tamamlanır."
              ],
              [
                "4. İşlem",
                "+15 XP Seviyesi",
                "Maliyet hızla yükselir",
                "Mümkünse Tamir (Mending) büyüsünü mutlaka bu aşamadan önce ekleyin."
              ],
              [
                "5. İşlem",
                "+31 XP Seviyesi",
                "Kritik sınır (≤ 39 XP)",
                "Yalnızca çok düşük maliyetli tek bir büyü veya son onarım sığabilir."
              ],
              [
                "6+ İşlem",
                "+63 XP Seviyesi",
                "\"Çok Pahalı!\" (Kilitli)",
                "Hayatta Kalma’da yalnızca isim değiştirme değil onarım/büyü de yapılamaz; tek çözüm baştan ağaç yöntemi + Tamir’dir."
              ]
            ]
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "Minecraft’ta örs yapmak için kaç demir gerekir?",
        "answer": "3 adet Demir Bloğu (27 külçe) ve 4 adet Demir Külçesi olmak üzere toplam 31 adet Demir Külçesi gerekir."
      },
      {
        "question": "Hasar görmüş örs tamir edilir mi?",
        "answer": "Hayatta Kalma modunda çatlamış veya çok hasar görmüş bir örs demir külçesiyle tamir edilemez; tamamen kırılana kadar aynı özelliklerle kullanılmaya devam edilir."
      },
      {
        "question": "Örste \"Çok Pahalı\" (Too Expensive) hatası nasıl önlenir?",
        "answer": "Büyülü kitapları eşyaya tek tek basmak yerine önce ikişerli gruplar hâlinde (ikili ağaç yöntemiyle) birleştirip en son ana eşyaya aktarmak ve eşyaya mutlaka Tamir (Mending) büyüsü eklemek 39 seviye sınırına takılmayı önler."
      },
      {
        "question": "Örste bir eşyayı tek bir elmas veya demir külçesiyle onarınca ne kadar dayanıklılık gelir?",
        "answer": "Hammaddesiyle (Elmas, Demir, Netherite Külçesi, Hayalet Zarı vb.) onarım yapıldığında her 1 adet malzeme eşyanın maksimum dayanıklılığının %25’ini yeniler; 4 malzeme tam onarım sağlar."
      },
      {
        "question": "Örste eşyaya yalnızca isim vermek önceki çalışma cezasını (Prior Work Penalty) artırır mı?",
        "answer": "Hayır. Güncel Minecraft Java ve Bedrock sürümlerinde yalnızca eşyanın adını değiştirmek 1 XP seviyesi (+ varsa mevcut ceza) tutar ancak eşyanın gizli çalışma cezasını bir üst basamağa yükseltmez."
      }
    ]
  },
  {
    "id": "bilgirotasi-ek-minecraft-huni",
    "slug": "minecraft-huni",
    "title": "Minecraft’ta Huni (Hopper) Nasıl Yapılır? Otomatik Sandık ve Fırın Bağlama Rehberi",
    "description": "Minecraft’ta 5 demir külçesi ve 1 sandık ile huni (hopper) yapımı, sandığa bağlama (Shift + sağ tık), otomatik fırın sistemi ve redstone kilitleme.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Minecraft",
      "Huni Yapımı",
      "Otomasyon",
      "Redstone",
      "Oyun Rehberi"
    ],
    "content": {
      "lead": "Minecraft’ta Huni (Hopper), üzerindeki yere düşmüş eşyaları veya üstündeki depolama bloğunun içeriğini kendi 5 bölmeli envanterine çeken ve çıkış borusunun bağlı olduğu hedef bloğa (sandık, varil, fırın, iksir standı, shulker kutusu) otomatik aktaran temel otomasyon bloğudur. Otomatik tarlalar, süper eritme fırınları ve Redstone tabanlı eşya ayırıcı depoların tamamı huni mekaniği ve saniyede 2,5 eşyalık sabit aktarım hızı üzerine kurulur.",
      "sections": [
        {
          "id": "minecraft-huni-yapimi-tarifi",
          "heading": "1. Minecraft Huni (Hopper) Yapımı Tarifi (5 Demir Külçesi + 1 Sandık)",
          "paragraphs": [
            "Bir adet Huni üretmek için 5 adet Demir Külçesi ve 1 adet ahşap Sandık (8 kalastan yapılır) gerekir. Çalışma Masası’nda demir külçeleri \"V\" harfi oluşturacak şekilde dizilir ve tam ortasına sandık yerleştirilir. Yerleştirilen huniyi geri almak için en az tahta bir kazma kullanmalısınız."
          ],
          "steps": [
            {
              "title": "1. Adım: 1 Adet Sandık Hazırlayın",
              "description": "8 adet ahşap kalası Çalışma Masası’nın tam ortası boş kalacak şekilde dizerek 1 adet Sandık üretin."
            },
            {
              "title": "2. Adım: Sandığı Merkeze Yerleştirin",
              "description": "Ürettiğiniz sandığı 3x3 Çalışma Masası ızgarasının tam merkezindeki (5 numaralı) göze koyun."
            },
            {
              "title": "3. Adım: 5 Demir Külçesini \"V\" Şeklinde Dizin",
              "description": "Sol üst, sağ üst, orta sol, orta sağ ve en alt orta gözlere birer Demir Külçesi koyarak Huni’yi envanterinize alın."
            }
          ]
        },
        {
          "id": "huniyi-sandiga-ve-firina-baglama",
          "heading": "2. Huniyi Sandığa Bağlama (Shift + Sağ Tık) ve Vagonlu Huni Farkı",
          "paragraphs": [
            "Yeni başlayanların en sık yaptığı hata, huniyi sandığa veya fırına bağlamak isterken doğrudan bloğa sağ tıklamaktır; bu durumda huni yerleşmez, sandığın arayüzü açılır. Huninin altındaki ince çıkış borusunun (nozzle) hedef bloğa yönelmesi için mutlaka Eğilme (Shift) tuşuna basılı tutarak hedef bloğun yanına veya üstüne sağ tıklamalısınız.",
            "Standart bir huni yalnızca doğrudan üstündeki açık alanda (veya yarım blok/ruh kumu gibi tam yüksekliği olmayan blokların üstünde) duran eşyaları çekebilir. Eğer çimen, toprak veya taş gibi tam bir bloğun altından eşya toplamanız gerekiyorsa (örneğin şeker kamışı veya yün çiftliği) ray üzerinde hareket eden Vagonlu Huni (Hopper Minecart) kullanmalısınız; Vagonlu Huni hem tam blokların altından eşya çeker hem de normal huniden katbekat hızlı toplar."
          ],
          "callout": {
            "type": "tip",
            "title": "Çıkış Borusunun Yönünü Gözle Kontrol Edin",
            "message": "Huniyi yerleştirdikten sonra altındaki dar çıkış ucunun hangi bloğa temas ettiğine mutlaka bakın. Uç aşağı bakıyorsa eşyalar altındaki bloğa, yana bakıyorsa yanındaki sandığa veya fırına akar."
          }
        },
        {
          "id": "huni-aktarim-hizi-ve-redstone-tablosu",
          "heading": "3. Huni Aktarım Hızı (2,5 Eşya/sn), Otomatik Fırın ve Redstone Bağlantı Tablosu",
          "paragraphs": [
            "Otomasyon devrelerinde zamanlama ve kapasite hesabı yaparken huninin sabit aktarım hızını ve hangi yüzeye bağlandığında hangi gözü beslediğini bilmek kritik önem taşır. Aşağıdaki referans tablosu standart huni, otomatik fırın, Redstone kilitleme ve eşya ayırıcı bağlantılarını özetler."
          ],
          "table": {
            "caption": "Minecraft Huni Aktarım Hızı, Otomatik Fırın ve Eşya Ayırıcı Redstone Bağlantı Tablosu",
            "headers": [
              "Bağlantı / Devre Tipi",
              "Bağlantı Yüzeyi & Yönü",
              "Aktarım Hızı / Kapasite",
              "Görevi ve Pratik Detay"
            ],
            "rows": [
              [
                "Standart Huni Aktarımı",
                "Üstten çeker, çıkış borusuna (alt veya yan) iter",
                "2,5 eşya/sn (her 8 oyun tikinde 1 eşya, saatte 9.000 eşya)",
                "5 bölmeli envanter; tek hatlı depolama ve sandık zincirlerinin temeli"
              ],
              [
                "Otomatik Fırın — Üst",
                "Fırının tam üst yüzüne Shift + sağ tık",
                "2,5 eşya/sn (fırın pişirme hızı 10 sn/eşya)",
                "Eritilecek ham maden veya pişecek çiğ yiyeceği fırının üst gözüne doldurur"
              ],
              [
                "Otomatik Fırın — Yan",
                "Fırının sağ, sol veya arka yüzüne Shift + sağ tık",
                "2,5 eşya/sn (64 kömür / lav kovası)",
                "Yalnızca fırının alt yakıt gözünü (kömür, odun, lav kovası, kurutulmuş yosun) besler"
              ],
              [
                "Otomatik Fırın — Alt",
                "Fırının tam altına sandığa bakan huni",
                "2,5 eşya/sn",
                "Pişen külçe/yiyecekleri çıkış gözünden çekip toplama sandığına aktarır (XP fırında birikir)"
              ],
              [
                "Redstone Kilidi (Lock)",
                "Huniye bitişik aktif Redstone sinyali (Şalter / Meşale)",
                "0 eşya/sn (tamamen kilitli)",
                "Sinyal geldiği sürece huni ne eşya çeker ne de aktarır; eşya ayırıcıların temel kilididir"
              ],
              [
                "Redstone Eşya Ayırıcı",
                "Karşılaştırıcı + 3 Redstone Tozu + Yineleyici + Meşale",
                "2,5 eşya/sn (sinyal gücü 3 eşiğinde kilidi açar)",
                "Üstteki filtre hunisinin 1. gözüne 41 hedef eşya, diğer 4 göze 1’er yeniden adlandırılmış filtre bloğu konur"
              ]
            ]
          }
        },
        {
          "id": "minecraft-huni-esya-ayirici-ve-lag-onleme",
          "heading": "4. Otomatik Eşya Ayırıcı Mantığı ve Büyük Üslerde Lag (TPS) Önleme",
          "paragraphs": [
            "Klasik ImpulseSV tarzı otomatik eşya ayırıcıda filtre hunisinin içine 1. slota ayırmak istediğiniz eşyadan 41 adet, kalan 4 slota ise örste adı değiştirilmiş (örneğin \"Filtre\") 1’er adet dolgu bloğu yerleştirilir. Toplam 45 eşya, huniden çıkan Redstone Karşılaştırıcısında (Comparator) 2 gücünde sinyal üretir ve alttaki huniyi kilitleyen Redstone meşalesini açık tutar.",
            "Üst hattan 42. hedef eşya geldiğinde sinyal gücü 3’e çıkar, alttaki Redstone meşalesi anlık söner ve fazla gelen eşyalar aşağıdaki hedef sandığa akar; sayı tekrar 41’e indiğinde huni yeniden kilitlenir. Bu tasarım komşu bölmelere taşma (overflow) yapmadan yan yana onlarca sandığı tek hatla ayırmanızı sağlar."
          ],
          "bullets": [
            "Eşya Ayırıcıda İstiflenmeyen Eşya Uyarısı: 64’lük istiflenen eşyalar için 41 + 1 + 1 + 1 + 1 kuralı geçerlidir; inci veya tabela gibi 16’lık istiflenen eşyalarda 1. slota 10 adet bırakılır.",
            "Fırından XP Alma İpucu: Alt huni pişen külçeleri otomatik çektiğinde fırının içinde biriken deneyim puanı kaybolmaz; fırının altındaki huniye bir şalterle kilit atıp tek bir pişmiş eşyayı elle aldığınızda birikmiş tüm XP’yi toplarsınız.",
            "Gübre Varili (Composter) ile Lag Azaltma: Üstü açık kalan her huni her oyun tikinde yukarıdaki yere düşmüş eşyaları tarayarak sunucu TPS’ini düşürür. Sadece taşıma yapan hunilerin tam üstüne Gübre Varili (veya fırın/varil) koymak bu taramayı kapatıp ciddi performans kazandırır."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Huni sandığa nasıl bağlanır, neden sandık açılıyor?",
        "answer": "Sandığa veya fırına normal sağ tıkladığınızda bloğun arayüzü açılır. Huniyi hedef bloğa bağlamak için klavyeden Shift (Eğilme) tuşuna basılı tutarken sandığın yanına veya üstüne sağ tıklamanız gerekir."
      },
      {
        "question": "Huni saniyede kaç eşya aktarır?",
        "answer": "Standart bir huni her 8 oyun tikinde (0,4 saniyede) 1 eşya olmak üzere saniyede tam 2,5 eşya (dakikada 150, saatte 9.000 eşya) aktarır."
      },
      {
        "question": "Otomatik fırında huni neden kömür yerine maden koyuyor?",
        "answer": "Fırının üst yüzeyine bağlanan huni daima eritilecek eşya gözüne, sağ/sol/arka yan yüzeylere bağlanan huni ise yalnızca yakıt gözüne aktarır. Bağlantı yaptığınız yüzeyi kontrol ederek sorunu çözebilirsiniz."
      },
      {
        "question": "Otomatik eşya ayırıcıda huninin içine neden 41 eşya ve 4 adet yeniden adlandırılmış blok konur?",
        "answer": "Toplam 45 eşya (41 + 4) Redstone Karşılaştırıcısında 2 sinyal gücü tutar ve 42. hedef eşya geldiğinde sinyali 3’e çıkarıp alttaki kilidi açar. Örste adı değiştirilmiş 4 dolgu bloğu ise başka eşyaların boş slotlara girip devreyi bozmasını ve komşu filtreye taşmasını engeller."
      },
      {
        "question": "Çok sayıda huni kullanmak dünyada veya sunucuda kasma (lag) yapar mı?",
        "answer": "Evet, özellikle üstü açık yüzlerce huni sürekli yere düşmüş eşya aradığı için sunucu TPS’ini düşürebilir. Üstünden eşya çekmesi gerekmeyen taşıma hunilerinin üzerine Gübre Varili (Composter) yerleştirmek bu yükü büyük ölçüde azaltır."
      }
    ]
  },
  {
    "id": "bilgirotasi-ek-minecraft-keep-inventory",
    "slug": "minecraft-keep-inventory",
    "title": "Minecraft Eşya Gitmeme Kodu (keepInventory): Ölünce Envanteri Koruma Ayarı Nasıl Açılır?",
    "description": "Minecraft Java ve Bedrock sürümlerinde ölünce eşyaların ve deneyim puanlarının düşmesini engelleyen komut: 1.21.11 ve sonrasında keep_inventory, eski Java sürümlerinde keepInventory.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2027-01-01",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Minecraft",
      "minecraft eşya gitmeme kodu",
      "keepInventory",
      "Oyun Komutları",
      "Minecraft Rehberi"
    ],
    "sources": [
      {
        "title": "Nodecraft: Minecraft 1.21.11 oyun kuralı adı değişiklikleri (İngilizce)",
        "url": "https://nodecraft.com/support/games/minecraft/general/minecraft-update-1-21-11-gamerule-changes"
      }
    ],
    "content": {
      "lead": "Minecraft’ta lavlara düştüğünüzde, Nether’da veya derin madenlerde öldüğünüzde üzerinizdeki tüm zırhların, elmas/Netherite eşyaların ve biriktirdiğiniz deneyim seviyelerinin (XP) yere saçılmasını istemiyorsanız, oyunun yerleşik dünya kuralı olan keepInventory (eşya gitmeme kodu) ayarını açabilirsiniz. Bu kural etkinleştirildiğinde karakteriniz yeniden doğduğunda tüm envanteri, zırhı, kalkanı ve tecrübe puanları eksiksiz biçimde üzerinde kalır.",
      "sections": [
        {
          "id": "keepinventory-komutu-nasil-yazilir",
          "heading": "1. Minecraft Eşya Gitmeme Kodu: Komut Satırından keepInventory Açma",
          "paragraphs": [
            "Oyun içinde eşya gitmeme kodunu tek satırda etkinleştirmek için sohbet penceresini açıp sürümünüze uygun gamerule komutunu yazmanız yeterlidir. Java Edition 1.21.11 ile kural adları değişti: yeni sürümlerde komut /gamerule keep_inventory true, 1.21.10 ve öncesinde /gamerule keepInventory true şeklindedir. Eski adı yeni sürümde yazarsanız komut hata verebilir. Aşağıdaki adımlarda keepInventory geçen yerlerde sürümünüze uygun adı kullanın. Komutu bir kez onayladığınızda ayar o dünyanın kayıt dosyasına kalıcı olarak işlenir."
          ],
          "steps": [
            {
              "title": "1. Adım: Sohbet / Komut Satırını Açın",
              "description": "PC’de T veya / tuşuna basın; mobil ve konsol (Bedrock) sürümlerinde ekranın üstündeki sohbet balonuna dokunun."
            },
            {
              "title": "2. Adım: Sürümünüze Uygun Kodu Girin",
              "description": "Java Edition 1.21.11 ve sonrası için /gamerule keep_inventory true, daha eski Java sürümleri için /gamerule keepInventory true, Bedrock Edition için /gamerule keepinventory true yazıp Enter/Gönder’e basın."
            },
            {
              "title": "3. Adım: Kuralı Kapatmak İstediğinizde",
              "description": "Ölünce eşyaların tekrar yere düşmesini isterseniz sondaki değeri false yapmanız (örneğin /gamerule keep_inventory false) yeterlidir."
            }
          ]
        },
        {
          "id": "java-ve-bedrock-keepinventory-tablosu",
          "heading": "2. Java Edition ve Bedrock Edition keepInventory Karşılaştırma Tablosu",
          "paragraphs": [
            "Minecraft’ın iki ana sürümünde (PC Java ile Mobil/Konsol/Windows Bedrock) komut yazımı, menü yolu ve başarımlar üzerindeki etkiler birbirinden farklıdır. Yanlışlıkla başarımlarınızı kapatmamak veya komut hatası almamak için aşağıdaki karşılaştırma tablosunu kontrol edin."
          ],
          "table": {
            "caption": "Minecraft Java Edition vs Bedrock Edition Eşya Gitmeme (keepInventory) Karşılaştırması",
            "headers": [
              "Özellik / Kriter",
              "Java Edition (PC / Mac / Linux)",
              "Bedrock Edition (Mobil / Konsol / Win)"
            ],
            "rows": [
              [
                "Komut Yazımı",
                "1.21.11+: /gamerule keep_inventory true; eski sürüm: /gamerule keepInventory true",
                "/gamerule keepinventory true (Harf duyarlılığı esnek)"
              ],
              [
                "Menüden Açma Yolu",
                "Yeni Dünya > Daha Fazla > Oyun Kuralları > Öldükten sonra envanteri koru",
                "Dünya Ayarları > Hileler > Envanteri Koru (Keep Inventory)"
              ],
              [
                "Hileler Kapalı Dünyada Açma",
                "ESC > Yerel Ağda Paylaş (Open to LAN) > Hilelere İzin Ver: Açık",
                "Dünya Ayarları > Hileleri Etkinleştir anahtarı açılır"
              ],
              [
                "Başarımlara Etkisi",
                "Gelişimleri (Advancements) KAPATMAZ; normal kazanmaya devam edersiniz",
                "Hile sayıldığı için o dünyada Xbox/PS Başarımlarını KALICI kapatır"
              ],
              [
                "Boyut Geçerliliği",
                "Vanilla tek oyunculuda Overworld, Nether ve End’de ortak geçerlidir",
                "Dünyanın tüm boyutlarında (Overworld, Nether, End) ortak geçerlidir"
              ]
            ]
          }
        },
        {
          "id": "hileleri-kapali-dunyada-lan-ile-acma",
          "heading": "3. Hileleri Kapalı Mevcut Dünyada LAN ile Aktifleştirme ve Başarımlara Etkisi",
          "paragraphs": [
            "Java Edition’da dünyanızı ilk oluştururken \"Komutlara / Hilelere İzin Ver\" seçeneğini kapalı bıraktıysanız sohbete kod yazdığınızda yetki hatası alırsınız. Dünyanızı silmeden bu kuralı kalıcı olarak açmanın en pratik yolu geçici LAN (Yerel Ağ) paylaşımıdır."
          ],
          "steps": [
            {
              "title": "1. Adım: Yerel Ağda Paylaş Menüsünü Açın",
              "description": "Dünyanızın içindeyken ESC tuşuna basın ve \"Yerel Ağda Paylaş\" (Open to LAN) butonuna tıklayın."
            },
            {
              "title": "2. Adım: Hilelere İzin Ver Seçeneğini Açık Yapın",
              "description": "Açılan ekranda \"Hilelere İzin Ver\" (Allow Commands/Cheats) ayarını \"Açık\" konumuna getirip \"LAN Dünyasını Başlat\" deyin."
            },
            {
              "title": "3. Adım: Komutu Girip Dünyadan Çıkıp Tekrar Girin",
              "description": "/gamerule keepInventory true yazıp onay mesajını görün. Ardından ESC > Kaydet ve Ana Menüye Dön diyerek dünyaya tekrar girdiğinizde LAN ve hileler kapanır ama keepInventory ayarı kalıcı olarak aktif kalır."
            }
          ],
          "callout": {
            "type": "warning",
            "title": "Bedrock Edition Başarım (Achievement) Uyarısı ve Kaybolma Laneti",
            "message": "Java Edition’da LAN ile keepInventory açmak gelişimleri (Advancements) etkilemez. Ancak Bedrock Edition’da (Android, iOS, PlayStation, Xbox, Nintendo Switch) Envanteri Koru hile kategorisindedir ve bir kez açıldığında o dünyada başarımlar kalıcı olarak kapanır. Ayrıca her iki sürümde de üzerinde \"Kaybolma Laneti\" (Curse of Vanishing) bulunan eşyalar keepInventory açık olsa bile öldüğünüzde silinir."
          }
        },
        {
          "id": "sunucularda-keepinventory-ve-server-properties",
          "heading": "4. Çok Oyunculu Sunucularda (Aternos, Paper, Realms) keepInventory ve Operatör İzni",
          "paragraphs": [
            "Çok oyunculu bir sunucuda eşya gitmeme kodunu kullanabilmek için oyuncunun Operatör (OP) yetkisine sahip olması gerekir. Kendi sunucunuzda veya Aternos/panel konsolunda önce /op KullaniciAdi komutuyla yetki verebilir ya da doğrudan sunucu konsol satırına başındaki eğik çizgi (/) olmadan gamerule keepInventory true yazabilirsiniz.",
            "Sık karıştırılan teknik bir nokta server.properties dosyasıdır: keepInventory ayarı doğrudan server.properties içinde bir satır olarak bulunmaz; kural dünya klasöründeki level.dat dosyasına kaydedilir. Ancak server.properties dosyasındaki op-permission-level değerinin en az 2 (varsayılan 4) olması oyun içi operatörlerin /gamerule komutunu çalıştırabilmesi için şarttır. Spigot, Paper veya Multiverse-Core eklentisi kullanan sunucularda ise her boyut (world, world_nether, world_the_end) ayrı dünya sayıldığından komutu her boyuta geçerek veya /mv gamerule keepInventory true şeklinde uygulamanız gerekir."
          ]
        },
        {
          "id": "yeni-dunya-olustururken-menuden-acma",
          "heading": "5. Yeni Dünya Oluştururken Komut Yazmadan Menüden Etkinleştirme",
          "paragraphs": [
            "Yeni bir hayatta kalma dünyasına başlarken hiç komut satırı açmadan doğrudan dünya oluşturma ekranından da bu kuralı etkinleştirebilirsiniz. Java Edition’da Yeni Dünya Oluştur > Daha Fazla (More) > Oyun Kuralları (Game Rules) > Oyuncu bölümünden \"Öldükten sonra envanteri koru\" seçeneğini Açık yapmanız yeterlidir; bu yöntemle dünyada hileleri tamamen kapalı tutarken dahi envanterinizi koruyabilirsiniz.",
            "Bedrock Edition’da ise Yeni Dünya Oluştur > Hileler (Cheats) sekmesinden \"Envanteri Koru\" anahtarını açmanız yeterlidir; Aternos gibi ücretsiz sunucu panellerinde ise Dünyalar > Seçenekler menüsünden tek tıkla aktif edilebilir."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "/gamerule keepInventory true kodu neden çalışmıyor?",
        "answer": "En sık neden sürüm farkıdır: Java 1.21.11 ve sonrasında kuralın adı keep_inventory oldu. Daha eski Java sürümlerinde ise I harfi büyük olacak şekilde keepInventory yazılmalıdır. Ayrıca tek oyunculuda komut izni (veya geçici LAN paylaşımı), sunucularda ise Operatör (OP) yetkisi bulunmalıdır."
      },
      {
        "question": "keepInventory açıldığında XP (deneyim seviyesi) ve zırhlar da korunur mu?",
        "answer": "Evet. Envanterinizdeki tüm eşyalar, kuşanılmış zırhlar, sol eldeki kalkan/totem ve biriktirdiğiniz tüm deneyim seviyeleri (XP) öldüğünüzde üzerinizde kalır. Tek istisna üzerinde Kaybolma Laneti (Curse of Vanishing) bulunan eşyalardır."
      },
      {
        "question": "Hileleri kapalı mevcut dünyada eşya gitmeme kodu nasıl açılır?",
        "answer": "Java Edition’da dünyadayken ESC > Yerel Ağda Paylaş (Open to LAN) > Hilelere İzin Ver: Açık seçip paylaşımı başlatın, sohbete /gamerule keepInventory true yazın ve çıkıp tekrar girin. Ayar kalıcı olarak kaydedilir."
      },
      {
        "question": "keepInventory açmak Minecraft başarımlarını kapatır mı?",
        "answer": "Java Edition’da gelişimler (Advancements) kapanmaz, normal şekilde kazanılmaya devam eder. Bedrock Edition’da (Mobil/Konsol/Win) ise Envanteri Koru hile sayıldığı için açıldığı anda o dünyadaki başarımlar kalıcı olarak devre dışı kalır."
      },
      {
        "question": "Aternos veya çok oyunculu sunucularda eşya gitmeme ayarı neden Nether veya End’de çalışmıyor?",
        "answer": "Paper, Spigot ve Multiverse kullanan sunucularda Overworld, Nether ve End ayrı dünyalar olarak yönetilir. Kuralın tüm boyutlarda geçerli olması için her boyuta gidip /gamerule keepInventory true yazmalı veya sunucu panelinden her dünya için ayrı ayrı etkinleştirmelisiniz."
      }
    ]
  }
];
