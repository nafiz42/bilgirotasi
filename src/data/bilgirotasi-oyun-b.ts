import { Post } from "@/types";

export const bilgirotasiOyunBPosts: Post[] = [
  {
    "id": "bilgirotasi-ek-minecraft-iksir",
    "slug": "minecraft-iksir",
    "title": "Minecraft İksir Yapımı Rehberi: İksir Standı, Garip İksir ve Temel İksir Tarifleri Tablosu",
    "description": "Minecraft’ta Blaze Çubuğu ile İksir Standı (Brewing Stand) yapımı, Nether Yumrusu ile Garip İksir hazırlama ve Gece Görüşü, Ateş Direnci, Kuvvet iksiri tarifleri.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Minecraft",
      "İksir Yapımı",
      "Minecraft Tarifleri",
      "Oyun Rehberi"
    ],
    "content": {
      "lead": "Minecraft’ta Nether kalelerini yağmalamak, Okyanus Anıtı’na dalmak, Antik Şehir’den sağ çıkmak veya Ender Ejderhası ile savaşmak için İksir (Potion) sistemi oyunun en yüksek avantaj sağlayan mekaniklerinden biridir. Tüm iksir zinciri üç temel bileşen etrafında döner: İksir Standı (Brewing Stand), yakıt görevi gören Blaze Tozu ve neredeyse tüm olumlu iksirlerin tabanı olan Garip İksir (Awkward Potion).",
      "sections": [
        {
          "id": "iksir-standi-ve-garip-iksir-hazirlama",
          "heading": "1. İksir Standı Kurulumu ve Garip İksir (Temel Taban) Hazırlama",
          "paragraphs": [
            "İksir Standı üretmek için Çalışma Masası’nın alt sırasına 3 adet Kırıktaş, Karataş veya Derin Kayraktaşı Kırıktaşı, tam orta göze ise 1 adet Blaze Çubuğu (Blaze Rod) yerleştirmeniz gerekir. Nether’a henüz girmediyseniz köylerdeki kilise/tapınak yapılarında veya iglo bodrumlarında hazır İksir Standı bulup kazmayla alabilirsiniz; ancak yakıt olarak mutlaka Blaze Tozu gerekeceğinden bir Nether Kalesi ziyareti zorunludur.",
            "Sol üstteki yakıt yuvasına konulan tek bir Blaze Tozu, İksir Standı’na 20 tam demleme işlemi yetecek enerji sağlar. Her demleme işlemi 20 saniye sürer ve alt gözdeki 3 şişeyi aynı anda dönüştürür; bu nedenle malzeme tasarrufu için standı her zaman tek şişeyle değil, 3 şişe dolu hâlde çalıştırmak en verimli yöntemdir."
          ],
          "steps": [
            {
              "title": "Cam Şişeleri Üretin ve Suyla Doldurun",
              "description": "Çalışma Masası’nda V şeklinde 3 Cam yerleştirerek 3 adet Cam Şişe üretin. Ardından sonsuz bir su kaynağına veya dolu bir kazana sağ tıklayarak şişeleri Su Şişesi (Water Bottle) hâline getirin."
            },
            {
              "title": "Şişeleri ve Blaze Tozu Yakıtını Yerleştirin",
              "description": "İksir Standı’nı açıp alt taraftaki 3 şişe yuvasına Su Şişelerini koyun. Sol üstteki yakıt gözüne Blaze Tozu ekleyerek yakıt çubuğunun tamamen dolmasını sağlayın."
            },
            {
              "title": "Nether Yumrusu ile Garip İksir Demleyin",
              "description": "Üstteki ana malzeme gözüne 1 adet Nether Yumrusu (Nether Wart) bırakın. 20 saniye sonra 3 adet Garip İksir (Awkward Potion) elde edersiniz; tüm temel etkiler bu tabanın üzerine eklenir."
            },
            {
              "title": "Ana Malzeme ve Güçlendiriciyi Sırayla Ekleyin",
              "description": "Garip İksirlerin üzerine istediğiniz etkinin ana malzemesini (örneğin Ateş Direnci için Magma Kremi) ekleyin. İksir hazır olduktan sonra dilerseniz süre uzatmak için Kızıltaş, seviye yükseltmek için Işıktaşı Tozu veya fırlatılabilir yapmak için Barut ekleyebilirsiniz."
            }
          ]
        },
        {
          "id": "tam-minecraft-iksir-tarifleri-tablosu",
          "heading": "2. Tam Minecraft İksir Tarifleri Tablosu (Garip İksir + Modifikatörler)",
          "paragraphs": [
            "Aşağıdaki tabloda hayatta kalma ve PvP modlarında en çok kullanılan tüm Minecraft iksirlerinin ana malzemeleri, temel süreleri ile Kızıltaş Tozu (süre uzatma) ve Işıktaşı Tozu (seviye II güçlendirme) sonuçları bir arada verilmiştir. Zayıflık İksiri hariç tüm temel tarifler Garip İksir tabanı kullanır."
          ],
          "table": {
            "caption": "Minecraft İksir Tarifleri, Süreler ve Kızıltaş / Işıktaşı Tozu Etkileri",
            "headers": [
              "İksir Adı",
              "Taban + Ana Malzeme",
              "Temel Etki / Süre",
              "Kızıltaş (Süre+)",
              "Işıktaşı (Seviye II)"
            ],
            "rows": [
              [
                "Ateş Direnci",
                "Garip İksir + Magma Kremi",
                "Lav ve ateş hasarını sıfırlar (3:00)",
                "8:00",
                "Uygulanmaz"
              ],
              [
                "Gece Görüşü",
                "Garip İksir + Altın Havuç",
                "Karanlık ve su altında net görüş (3:00)",
                "8:00",
                "Uygulanmaz"
              ],
              [
                "Görünmezlik",
                "Gece Görüşü + Mayalı Örümcek Gözü",
                "Oyuncuyu görünmez yapar (3:00)",
                "8:00",
                "Uygulanmaz"
              ],
              [
                "Kuvvet",
                "Garip İksir + Blaze Tozu",
                "+3 yakın dövüş hasarı (3:00)",
                "8:00",
                "+6 hasar (1:30)"
              ],
              [
                "Çeviklik (Hız)",
                "Garip İksir + Şeker",
                "+%20 hareket hızı (3:00)",
                "8:00",
                "+%40 hız (1:30)"
              ],
              [
                "Su Altında Nefes",
                "Garip İksir + Kirpi Balığı",
                "Oksijen çubuğu tükenmez (3:00)",
                "8:00",
                "Uygulanmaz"
              ],
              [
                "İyileştirme (Can)",
                "Garip İksir + Parlayan Karpuz Dilimi",
                "Anında 4 can / 2 kalp doldurur",
                "Uygulanmaz",
                "Anında 8 can / 4 kalp"
              ],
              [
                "Yenilenme",
                "Garip İksir + Ghast Gözyaşı",
                "Zamanla sürekli can yeniler (0:45)",
                "1:30",
                "Çok hızlı yenileme (0:22)"
              ],
              [
                "Zıplama Desteği",
                "Garip İksir + Tavşan Ayağı",
                "Daha yüksek zıplama (3:00)",
                "8:00",
                "2,5 blok zıplama (1:30)"
              ],
              [
                "Yavaş Düşüş",
                "Garip İksir + Fantom Zarı",
                "Düşme hasarını tamamen önler (1:30)",
                "4:00",
                "Uygulanmaz"
              ],
              [
                "Zehir",
                "Garip İksir + Örümcek Gözü",
                "Canı 0,5 kalbe kadar düşürür (0:45)",
                "1:30",
                "Hızlı zehir hasarı (0:21)"
              ],
              [
                "Zayıflık (İstisna)",
                "Su Şişesi + Mayalı Örümcek Gözü",
                "Yakın dövüş hasarını -4 azaltır (1:30)",
                "4:00",
                "Uygulanmaz"
              ],
              [
                "Kaplumbağa Efendisi",
                "Garip İksir + Kaplumbağa Kabuğu",
                "Yavaşlık IV + Direnç III (0:20)",
                "0:40",
                "Yavaşlık VI + Direnç IV (0:20)"
              ]
            ]
          },
          "callout": {
            "type": "tip",
            "title": "1.21 Güncellemesi ile Eklenen Yeni İksirler",
            "message": "Güncel sürümlerde Garip İksir üzerine Breeze Çubuğu eklendiğinde Rüzgarla Yüklü (Wind Charged), Balçık Bloğu eklendiğinde Sızma (Oozing), Örümcek Ağı eklendiğinde Ağ Örme (Weaving) ve Taş eklendiğinde İstila (Infested) iksirleri üretilebilir; bunlar özellikle deneme odalarında (Trial Chambers) ve yaratık çiftliklerinde etkilidir."
          }
        },
        {
          "id": "modifikatorler-ve-tersine-cevirme-mantigi",
          "heading": "3. Kızıltaş, Işıktaşı, Barut, Ejderha Nefesi ve Mayalı Örümcek Gözü Etkileri",
          "paragraphs": [
            "Bir iksiri yalnızca temel hâliyle içmek yerine doğru modifikatörlerle dönüştürmek hem envanter yuvasından tasarruf sağlar hem de savaş senaryosuna tam uyum sunar. Modifikatörler sırayla eklenebilir ancak Kızıltaş ile Işıktaşı Tozu birbirini dışlar."
          ],
          "bullets": [
            "Kızıltaş Tozu (Redstone Dust): İksirin etki süresini uzatır (genellikle 3:00 iksirleri 8:00’e, 1:30 iksirleri 4:00’e çıkarır). Keşif ve uzun boss savaşları için Ateş Direnci, Gece Görüşü ve Su Altında Nefes iksirlerinde mutlaka kullanılmalıdır.",
            "Işıktaşı Tozu (Glowstone Dust): İksirin etkisini I. seviyeden II. seviyeye yükseltir ancak süresini yarıya düşürür. Kısa süreli yüksek hasar veya acil can kurtarma için Kuvvet II, İyileştirme II ve Çeviklik II en verimli hedeflerdir.",
            "Barut (Gunpowder): Herhangi bir içilebilir iksiri fırlatılabilir Patlayıcı İksir (Splash Potion) hâline getirir. Zombi Köylü iyileştirmede Patlayıcı Zayıflık İksiri, PvP savaşlarında ise Patlayıcı İyileştirme II anlık tepki için vazgeçilmezdir.",
            "Ejderha Nefesi (Dragon’s Breath): Patlayıcı İksirin üzerine eklendiğinde düştüğü yerde bulut oluşturan Kalıcı İksir (Lingering Potion) üretir. Kalıcı İksirler Çalışma Masası’nda 8 okla birleştirilerek Etkili Ok (Tipped Arrow) yapımında kullanılır.",
            "Mayalı Örümcek Gözü (Fermented Spider Eye): Mevcut iksirin etkisini tersine çevirir. Gece Görüşü’nü Görünmezlik’e, Çeviklik veya Zıplama’yı Yavaşlık’a, İyileştirme veya Zehir’i ise doğrudan can düşüren Anında Hasar (Harming) iksirine dönüştürür."
          ]
        },
        {
          "id": "bolgelere-gore-pratik-iksir-canta-onerileri",
          "heading": "4. Nether, Okyanus Anıtı ve Ender Ejderhası İçin En İdeal İksir Kombinasyonları",
          "paragraphs": [
            "Envanterde iksir şişeleri tek tek yer kapladığı için her macera öncesi yalnızca o biyomun risklerini sıfırlayan kombinasyonu yanınıza almalısınız. Örneğin Nether’da Blaze çiftliği kurarken veya Antik Kalıntı ararken 8 dakikalık iki adet Ateş Direnci İksiri, lav gölüne düşseniz bile ölme ihtimalinizi ortadan kaldırır.",
            "Okyanus Anıtı baskınında 8 dakikalık Su Altında Nefes Alma + Gece Görüşü ikilisi hem boğulma derdini bitirir hem de Gardiyanları çok uzaktan seçmenizi sağlar. Ender Ejderhası savaşında ise Yavaş Düşüş (4:00) İksiri ejderhanın sizi havaya fırlatıp düşme hasarıyla öldürmesini tamamen önler; yanına Kuvvet II ve Patlayıcı İyileştirme II eklemek savaşı rahatça bitirmenize yeter."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Zayıflık İksiri (Köylü İyileştirme) için Garip İksir gerekir mi?",
        "answer": "Hayır. Zayıflık İksiri oyundaki tek istisnadır; doğrudan normal Su Şişesi üzerine Mayalı Örümcek Gözü ekleyerek üretilir. Zombi Köylü iyileştirmek için üzerine Barut ekleyip Patlayıcı hâle getirin, köylüye fırlatın ve ardından normal bir Altın Elma verin."
      },
      {
        "question": "Bir iksire hem Kızıltaş hem Işıktaşı Tozu basılabilir mi?",
        "answer": "Hayır, ikisi aynı anda uygulanamaz. Bir iksirin ya Kızıltaş Tozu ile süresi uzatılır ya da Işıktaşı Tozu ile seviyesi II’ye çıkarılır. Sonradan diğer malzemeyi eklerseniz önceki geliştirme iptal olur ve yeni modifikatör geçerli olur."
      },
      {
        "question": "Tek bir Blaze Tozu ile kaç iksir yapılabilir?",
        "answer": "1 adet Blaze Tozu İksir Standı’na 20 demleme işlemi sağlar. Alt göze her seferinde 3 şişe koyduğunuzda tek bir Blaze Tozu ile toplam 60 aşamalık şişe işleyebilirsiniz; örneğin 3 aşamalı (Garip + Ana Malzeme + Kızıltaş) tam 18–20 şişe iksir rahatça üretilir."
      },
      {
        "question": "İksir etkisini anında temizlemek için ne içilir?",
        "answer": "Zehir, Wither, Yavaşlık veya Madenci Yorgunluğu gibi olumsuz iksir etkilerini anında kaldırmak için bir kova Süt içmeniz yeterlidir; ancak süt olumlu iksir etkilerinizi de siler."
      },
      {
        "question": "Altın Havuç ve Parlayan Karpuz Dilimi nasıl üretilir?",
        "answer": "Çalışma Masası’nın ortasına 1 Havuç veya 1 Karpuz Dilimi koyup etrafındaki 8 yuvayı Altın Parçası (Gold Nugget) ile çevreleyerek Altın Havuç veya Parlayan Karpuz Dilimi elde edebilirsiniz."
      }
    ]
  },
  {
    "id": "bilgirotasi-ek-minecraft-renk-kodlari",
    "slug": "minecraft-renk-kodlari",
    "title": "Minecraft Renk ve Biçimlendirme Kodları Tablosu (§ İşareti ile Tabela ve Sohbet Renklendirme)",
    "description": "Minecraft’ta tabela, kitap, sunucu adı (MOTD) ve sohbette renkli, kalın ve italik yazı yazmak için kullanılan §0–§f renk kodları tam listesi.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2027-01-01",
    "readTime": "6 dk",
    "coverImage": "https://images.unsplash.com/photo-1519669556878-63bdad8a1a49?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Minecraft",
      "Renk Kodları",
      "Biçimlendirme",
      "Oyun Rehberi"
    ],
    "sources": [
      {
        "title": "Minecraft Wiki: Formatting codes (İngilizce)",
        "url": "https://minecraft.wiki/w/Formatting_codes"
      },
      {
        "title": "Minecraft Wiki: Sign (İngilizce)",
        "url": "https://minecraft.wiki/w/Sign"
      }
    ],
    "content": {
      "lead": "Minecraft’ta tabelaları, kitap sayfalarını, eşya etiketlerini veya sunucu açıklamalarını (MOTD) özelleştirmek için bölüm işareti (§) ve ardından gelen tek karakterli renk/biçimlendirme kodları kullanılır. Ancak bu kodların kullanım biçimi Minecraft Java Edition ile Bedrock Edition arasında önemli teknik farklar içerir.",
      "sections": [
        {
          "id": "minecraft-renk-kodlari-tam-tablosu",
          "heading": "1. Minecraft Renk Kodları Tam Tablosu (§0 – §f ve MOTD Karşılıkları)",
          "paragraphs": [
            "Bölüm işareti (§) ile renk kodu arasına boşluk bırakmadan metninizi yazmalısınız. Örneğin §aHoş Geldiniz yazdığınızda metin parlak açık yeşil görünür. Aşağıdaki tabloda tüm 16 standart renk kodunu, sunucu yapılandırma dosyası (server.properties) için gereken Unicode MOTD karşılığını, Spigot/Paper eklenti (&) kısayolunu ve Hex renk değerini bulabilirsiniz. Hex değerleri Java Edition içindir; Bedrock’ta bazı renklerin tonu biraz farklıdır (örneğin §9 orada #447FFF)."
          ],
          "table": {
            "caption": "Minecraft §0–§f Standart Renk Kodları, MOTD ve Hex Karşılıkları",
            "headers": [
              "Kod (§)",
              "Renk Adı",
              "MOTD Kodu",
              "Eklenti (&)",
              "Hex Kodu"
            ],
            "rows": [
              [
                "§0",
                "Siyah",
                "\\u00A70",
                "&0",
                "#000000"
              ],
              [
                "§1",
                "Koyu Mavi",
                "\\u00A71",
                "&1",
                "#0000AA"
              ],
              [
                "§2",
                "Koyu Yeşil",
                "\\u00A72",
                "&2",
                "#00AA00"
              ],
              [
                "§3",
                "Koyu Turkuaz (Aqua)",
                "\\u00A73",
                "&3",
                "#00AAAA"
              ],
              [
                "§4",
                "Koyu Kırmızı",
                "\\u00A74",
                "&4",
                "#AA0000"
              ],
              [
                "§5",
                "Koyu Mor",
                "\\u00A75",
                "&5",
                "#AA00AA"
              ],
              [
                "§6",
                "Altın Sarısı / Turuncu",
                "\\u00A76",
                "&6",
                "#FFAA00"
              ],
              [
                "§7",
                "Açık Gri",
                "\\u00A77",
                "&7",
                "#AAAAAA"
              ],
              [
                "§8",
                "Koyu Gri",
                "\\u00A78",
                "&8",
                "#555555"
              ],
              [
                "§9",
                "Mavi",
                "\\u00A79",
                "&9",
                "#5555FF"
              ],
              [
                "§a",
                "Açık Yeşil",
                "\\u00A7a",
                "&a",
                "#55FF55"
              ],
              [
                "§b",
                "Açık Turkuaz (Aqua)",
                "\\u00A7b",
                "&b",
                "#55FFFF"
              ],
              [
                "§c",
                "Açık Kırmızı",
                "\\u00A7c",
                "&c",
                "#FF5555"
              ],
              [
                "§d",
                "Pembe / Açık Mor",
                "\\u00A7d",
                "&d",
                "#FF55FF"
              ],
              [
                "§e",
                "Sarı",
                "\\u00A7e",
                "&e",
                "#FFFF55"
              ],
              [
                "§f",
                "Beyaz",
                "\\u00A7f",
                "&f",
                "#FFFFFF"
              ]
            ]
          }
        },
        {
          "id": "yazi-bicimlendirme-kodlari-ve-siralama-kurali",
          "heading": "2. Yazı Biçimlendirme Kodları (§k – §r) ve Doğru Birleştirme Kuralı",
          "paragraphs": [
            "Renk kodlarına ek olarak metni kalınlaştırmak, eğik yazmak, üstünü/altını çizmek veya hareketli şifreli karakterlere dönüştürmek için 6 adet biçimlendirme kodu bulunur. Renk ve biçimlendirme kodunu aynı metinde kullanırken en kritik kural sıralamadır: Her zaman önce renk kodunu, hemen ardından biçimlendirme kodunu yazmalısınız."
          ],
          "table": {
            "caption": "Minecraft §k–§r Biçimlendirme Kodları ve Sürüm Desteği",
            "headers": [
              "Kod (§)",
              "Biçimlendirme Etkisi",
              "MOTD Kodu",
              "Java / Bedrock Desteği"
            ],
            "rows": [
              [
                "§k",
                "Karışık / Sürekli Değişen Yazı (Obfuscated)",
                "\\u00A7k",
                "Java ve Bedrock"
              ],
              [
                "§l",
                "Kalın Yazı (Bold)",
                "\\u00A7l",
                "Java ve Bedrock"
              ],
              [
                "§m",
                "Üstü Çizili (Strikethrough)",
                "\\u00A7m",
                "Yalnızca Java"
              ],
              [
                "§n",
                "Altı Çizili (Underline)",
                "\\u00A7n",
                "Yalnızca Java"
              ],
              [
                "§o",
                "İtalik / Eğik Yazı (Italic)",
                "\\u00A7o",
                "Java ve Bedrock"
              ],
              [
                "§r",
                "Tüm Renk ve Biçimleri Sıfırlar (Reset)",
                "\\u00A7r",
                "Java ve Bedrock"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "Önce Renk, Sonra Biçimlendirme Yazın!",
            "message": "Java Edition’da bir renk kodu, kendinden önceki kalın/italik biçimlendirmeyi sıfırlar. Bu yüzden kalın kırmızı metin için §l§cDikkat yerine §c§lDikkat yazın ve renk değiştirdiğinizde biçim kodunu tekrarlayın. Bedrock Edition’da ise biçimlendirme renk kodundan sonra da sürer; normal yazıya dönmek için §r kullanın."
          }
        },
        {
          "id": "java-ve-bedrock-surumu-kullanim-farklari",
          "heading": "3. Java Edition ile Bedrock Edition Arasındaki Tabela ve Sohbet Farkları",
          "paragraphs": [
            "Oyuncuların en sık karşılaştığı sorun, rehberdeki § kodunu Java sürümünde sohbete veya tabelaya yapıştırmaya çalışıp karakterin hiç çıkmadığını görmektir. İki sürümün metin işleme motoru birbirinden farklı çalışır:"
          ],
          "bullets": [
            "Bedrock Edition (Mobil, Konsol, Windows): Bölüm işareti (§) doğrudan oyun içinde desteklenir. Sohbette, tabelalarda, kitaplarda ve Örs (Anvil) ile eşya adlandırırken §a§lKılıç şeklinde yazabilirsiniz. Realm ve oyuncu adlarında kullanılamaz; dünya adlarında ise çoğu ekranda renk görünmez. Bedrock’a özel §g (Minecoin altını) ve §h–§w arasında malzeme renkleri de vardır.",
            "Java Edition — Tabelalar (Hayatta Kalma): Normal tabelaya § işareti yapıştırılamaz. Bunun yerine tabelayı yazıp yerleştirdikten sonra elinize 16 renkten herhangi bir Boya (Dye) alıp tabelaya sağ tıklayarak tüm satırları renklendirebilir, ardından Parlayan Mürekkep Kesesi (Glow Ink Sac) uygulayarak yazıyı karanlıkta okunur hâle getirebilirsiniz.",
            "Java Edition — Sohbet ve Komut Blokları: Sohbete § yazmak sunucudan atılmanıza yol açabilir. Tek oyunculuda hileler açıksa veya sunucu yöneticisiyseniz JSON tabanlı /tellraw @a {\"text\":\"Uyarı\",\"color\":\"red\",\"bold\":true} komutunu kullanmanız gerekir; ayrıca JSON formatında 1.16+ sürümlerde #FF6B00 gibi sınırsız Hex rengi tanımlayabilirsiniz.",
            "Java Edition — Çok Oyunculu Sunucular (Spigot / Paper / EssentialsX): Sunucularda yönetici veya VIP yetkiniz varsa § yerine & işareti (&c&lDuyuru) kullanılır. Sunucu listesinde görünen MOTD satırı ise server.properties dosyasında \\u00A76\\u00A7lSunucum şeklinde yazılır."
          ]
        },
        {
          "id": "bolum-isareti-klavyede-nasil-yazilir",
          "heading": "4. Bölüm İşareti (§) Windows, macOS ve Mobil Klavyede Nasıl Yazılır?",
          "paragraphs": [
            "Türkçe Q klavyede § tuşu ayrı bir tuş olarak yer almadığı için cihazınıza göre kısa yol kullanmanız veya bu rehberden kopyala-yapıştır yapmanız gerekir. Windows bilgisayarlarda NumLock açıkken sol Alt tuşuna basılı tutup sağdaki sayısal tuş takımından 0167 (veya Alt + 21) yazıp Alt tuşunu bıraktığınızda § işareti belirir.",
            "Sayısal tuş takımı olmayan dizüstü bilgisayarlarda Windows + . (nokta) tuş kombinasyonuyla Emoji/Sembol panelini açıp Semboller sekmesinden § karakterini seçebilirsiniz. iPhone’da sayı/sembol klavyesindeki & tuşuna, Samsung klavyede S harfine uzun basınca § çıkar. Gboard’da ise ?123 ve ardından =\\< tuşuyla açılan sembol sayfasındadır."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Hem renkli hem kalın ve italik yazı aynı anda nasıl yazılır?",
        "answer": "Önce renk kodunu, ardından biçimlendirme kodlarını boşluksuz yazmalısınız. Örneğin §e§l§oÖzel Etkinlik yazdığınızda metin sarı, kalın ve eğik görünür."
      },
      {
        "question": "Minecraft Java sürümünde tabelaya neden § işareti yazamıyorum?",
        "answer": "Java Edition’da § karakteri sohbet ve tabela gibi metin alanlarına doğrudan yazılamaz. Hayatta kalma modunda tabelayı renklendirmek için Boya (Dye) ile sağ tıklayın, parlaklık için Parlayan Mürekkep Kesesi uygulayın."
      },
      {
        "question": "Tabeladaki yazıyı karanlıkta parlayan neon görünümüne nasıl getiririm?",
        "answer": "Mağara göllerinde veya derin okyanuslarda bulunan Parlayan Mürekkepbalığı’ndan düşen Parlayan Mürekkep Kesesi’ni (Glow Ink Sac) elinize alıp yazılı tabelaya sağ tıkladığınızda harflerin çevresi parlar. Bal Peteği ile mumlarsanız kimse tabelayı yanlışlıkla değiştiremez."
      },
      {
        "question": "Sunucu açıklamasında (MOTD) § yerine neden \\u00A7 kullanılır?",
        "answer": "Dosya farklı bir karakter kodlamasıyla kaydedilir veya okunursa doğrudan yazılan § bozuk görünebilir. \\u00A7 yazımı yalnızca standart harf ve rakamlardan oluştuğu için bu sorunu önler."
      },
      {
        "question": "Bedrock Edition’da §m ve §n kodları neden çalışmıyor?",
        "answer": "Bu iki biçim yalnızca Java Edition’da vardır. Bedrock Edition’da aynı kodlar renk olarak kullanılır: §m kızıltaş kırmızısı, §n bakır rengi verir. Bedrock’taki biçimlendirme kodları §k, §l, §o ve §r’dir."
      }
    ]
  },
  {
    "id": "bilgirotasi-ek-valorant-karakterler",
    "slug": "valorant-karakterler",
    "title": "VALORANT Ajanları ve Rolleri Rehberi: Düellocu, Kontrol Uzmanı, Öncü ve Gözcü Seçimi",
    "description": "VALORANT’taki 4 ana ajan rolünün (Düellocu, Öncü, Kontrol Uzmanı, Gözcü) görevleri, ideal takım kompozisyonu ve oyun tarzınıza göre ajan seçimi.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1548484352-ea579e5233a8?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "VALORANT",
      "VALORANT Ajanları",
      "Oyun Taktikleri",
      "FPS Oyunları"
    ],
    "content": {
      "lead": "VALORANT’ta dereceli maçların kaderi çoğu zaman ilk mermi atılmadan önce, ajan seçim ekranında belirlenir. Beş oyuncunun da bireysel skor peşinde koşup Düellocu seçtiği bir takımda görüş kapatacak duman (smoke), köşe temizleyecek keşif yeteneği ve arka koridoru tutacak tuzak bulunmadığı için hem saldırıda bomba bölgesine girmek hem de savunmada alanı tutmak neredeyse imkânsız hâle gelir.",
      "sections": [
        {
          "id": "valorant-4-ajan-rolu-karsilastirma-tablosu",
          "heading": "1. VALORANT’taki 4 Ajan Rolü Karşılaştırma Tablosu",
          "paragraphs": [
            "Oyundaki tüm ajanlar takım içindeki temel işlevlerine göre dört sınıfa ayrılır. Her sınıfın saldırı ve savunma turlarında üstlendiği görev net şekilde farklılaşır; rolünüzü yalnızca nişan kalitenize göre değil, harita okuma ve yetenek koordinasyonu alışkanlığınıza göre seçmeniz gerekir."
          ],
          "table": {
            "caption": "VALORANT 4 Ajan Rolünün Görevleri, Öne Çıkan Ajanlar ve Oyun Tarzı",
            "headers": [
              "Rol",
              "Saldırı Görevi",
              "Savunma Görevi",
              "Öne Çıkan Ajanlar",
              "Uygun Oyun Tarzı"
            ],
            "rows": [
              [
                "Düellocu (Duelist)",
                "Bomba alanına ilk giriş (entry), alan açma ve savunma nişangâhını bozma",
                "Erken agresif pikler, ilk kan (first blood) alma ve güvenli geri çekilme",
                "Jett, Raze, Neon, Reyna, Phoenix, Yoru, Iso",
                "Agresif, yüksek refleksli ve çatışmayı başlatmayı seven oyuncular"
              ],
              [
                "Kontrol Uzmanı (Controller)",
                "Savunmacı ve Operator açılarını dumanla kapatma, güvenli giriş koridoru açma",
                "Dar boğazları (choke point) dumanlayarak rakip baskısını yavaşlatma ve bölme",
                "Brimstone, Omen, Viper, Clove, Astra, Harbor",
                "Harita takibi güçlü, sabırlı ve takım temposunu yöneten oyuncular"
              ],
              [
                "Öncü (Initiator)",
                "Keşif ve kör edici (flash) yeteneklerle saklanan rakipleri çıkarıp Düellocuyu destekleme",
                "Erken bilgi (info) toplama, rakip baskısını flash/sersemletme ile kırma ve retake açma",
                "Sova, Fade, Skye, KAY/O, Gekko, Breach",
                "Takım içi iletişim kuran, zamanlama ve yetenek paylaşımına yatkın oyuncular"
              ],
              [
                "Gözcü (Sentinel)",
                "Arka koridoru (flank/lurk) tuzakla kilitleme, Spike sonrası alan savunması",
                "Tek başına bir bomba bölgesini tuzak, duvar veya taretlerle kilitleyip zaman kazanma",
                "Cypher, Killjoy, Sage, Chamber, Deadlock, Vyse",
                "Stratejik düşünen, pozisyon disiplini yüksek ve soğukkanlı oyuncular"
              ]
            ]
          }
        },
        {
          "id": "haritaya-gore-ideal-takim-kompozisyonu-kurallari",
          "heading": "2. Takım Kompozisyonu Kuralları: 5 Kişilik Dengeli Dizilim Nasıl Kurulur?",
          "paragraphs": [
            "Profesyonel arenada ve yüksek dereceli (Yücelik/Ölümsüzlük) maçlarda en tutarlı kazanma oranını veren temel iskelet; her 4 rolden en az birer ajan alıp 5. yuvayı haritanın yapısına göre esnek (Flex) bırakmaktır. Bu 5. slot, haritanın koridor genişliğine ve uzun menzil yoğunluğuna göre ikinci bir Düellocu, ikinci bir Öncü veya ikinci bir Kontrol Uzmanı olarak doldurulur."
          ],
          "bullets": [
            "Standart Dengeli Dizilim (Ascent, Haven, Bind): 1 Kontrol Uzmanı + 1 Gözcü + 1 Öncü + 1 Düellocu + 1 Esnek (genellikle 2. Öncü veya 2. Düellocu). Örneğin Ascent’te Omen, Killjoy, Sova, KAY/O ve Jett uyumu yıllardır en güvenilir kombinasyondur.",
            "Çift Kontrol Uzmanı (Double Controller) Haritaları (Icebox, Breeze, Lotus, Bind): Geniş açık alanları tek küre dumanla kapatmak zordur; bu yüzden Viper’ın zehirli perdesi yanına Omen, Brimstone veya Harbor eklenerek harita ikiye bölünür.",
            "Çift Düellocu Dizilimi (Split, Sunset): Dar koridorların hızlı kırılması gereken haritalarda bir alan açıcı (Raze veya Jett) yanına ikinci bir temas oyuncusu (Neon, Iso veya Reyna) almak savunma hattını bunaltır; ancak bunun çalışması için en az 1 Flash Öncüsü şarttır.",
            "Flash ve Bilgi Dengesi Kuralı: Takımda yalnızca Sova veya Fade varsa kör edici (flash) eksik kalır; yalnızca Reyna veya Phoenix varsa bilgi toplama zayıflar. İdeal kompozisyonda en az bir bilgi toplayıcı (keşif oku, kurt, kamera) ve en az bir kör edici yetenek bulunmalıdır."
          ],
          "callout": {
            "type": "info",
            "title": "Duman (Smoke) Olmadan Dereceli Kazanmak Neden Çok Zordur?",
            "message": "Kontrol Uzmanı bulunmayan bir takımda savunma oyuncuları tek bir köşeden 3–4 oyuncuyu çapraz ateşe alabilir. Ajan seçim ekranında takımınızda hiç Kontrol Uzmanı yoksa ikinci bir Düellocu yerine Brimstone, Omen veya Clove almak kazanma ihtimalinizi en hızlı yükselten karardır."
          }
        },
        {
          "id": "dereceli-icin-ajan-havuzu-olusturma",
          "heading": "3. Derecelide Hızlı Rütbe Atlamak İçin Kişisel Ajan Havuzu Stratejisi",
          "paragraphs": [
            "Her maç farklı bir ajan denemek yetenek zamanlamalarınızı ve kas hafızanızı dağıtır; buna karşın yalnızca tek bir ajanı kilitlemek (one-trick) takımınızda o rol dolduğunda sorun yaratır. En sağlıklı yaklaşım, bir ana rol ve bir yedek rol belirleyip toplam 3–4 ajanda derinlemesine ustalaşmaktır.",
            "Örneğin ana rolünüz Düellocu ise Jett/Raze ikilisine hâkim olup, takımınızda iki Düellocu seçildiğinde Omen veya Clove gibi çatışmacı bir Kontrol Uzmanına geçebilmelisiniz. Destek ve strateji odaklı oynuyorsanız Killjoy/Cypher ikilisinin yanına Sova veya Gekko eklemek, her haritada takımın en kritik boşluğunu doldurmanızı sağlar."
          ],
          "steps": [
            {
              "title": "Yeni Başlayanlar İçin Öğrenmesi Net Ajanlarla Başlayın",
              "description": "Düellocuda Phoenix veya Reyna, Kontrol Uzmanında Brimstone, Öncüde Gekko veya KAY/O, Gözcüde ise Sage veya Killjoy; karmaşık mekanikler yerine temel harita bilgisini hızla geliştirir."
            },
            {
              "title": "Rolünüzün Ölüm Önceliğini Doğru Uygulayın",
              "description": "Düellocu alan açarken ölürse takım arkadaşının anında takas (trade) alabileceği mesafede girmelidir. Kontrol Uzmanı ve Gözcü ise dumanları ve tuzakları aktif kalabilsin diye turun ilk 15 saniyesinde gereksiz 1v1 düellolardan kaçınmalıdır."
            },
            {
              "title": "Yetenekleri Takımla Eş Zamanlı Kullanın",
              "description": "Öncü kör ediciyi attığı saniyede Düellocu ileri atılmalı, Kontrol Uzmanı dumanları tam bu temas anında indirmiş olmalıdır. Arada 5 saniye gecikme bırakmak tüm yetenekleri boşa harcar."
            }
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Yeni başlayanlar için en kolay öğrenilen VALORANT ajanları hangileridir?",
        "answer": "Yeteneklerinin işlevi doğrudan ve anlaşılır olduğu için Gözcü rolünde Sage veya Killjoy, Kontrol Uzmanı rolünde Brimstone, Düellocu rolünde Phoenix veya Reyna, Öncü rolünde ise Gekko veya KAY/O başlangıç aşaması için en verimli seçimlerdir."
      },
      {
        "question": "Bir VALORANT takımında hangi rol mutlaka bulunmalıdır?",
        "answer": "Her takımda mutlaka en az 1 Kontrol Uzmanı bulunmalıdır. Duman olmadan bomba bölgelerindeki savunma ve keskin nişancı açılarını kesmek mümkün olmadığı için Kontrol Uzmanı takımın temel omurgasıdır."
      },
      {
        "question": "Solo Queue (tek başına dereceli) oynarken hangi rol daha hızlı rank atlatır?",
        "answer": "İletişimin zayıf olduğu tekli maçlarda kendi oyununu kurabilen Omen ve Clove gibi agresif Kontrol Uzmanları ile kendi girişini açabilen Jett, Raze ve Reyna yüksek bireysel etki sağlar. Harita kontrolünü sevenler için Cypher ve Gekko da çok tutarlı sonuç verir."
      },
      {
        "question": "Takımda 3 Düellocu seçilirse maç kesin kaybedilir mi?",
        "answer": "Kesin kaybedilmez ancak saldırıda hızlı ve koordineli oynamak zorunlu hâle gelir. Kalan iki oyuncunun biri mutlaka Kontrol Uzmanı (Brimstone/Omen/Clove), diğeri ise bilgi veya kör edici sağlayan bir Öncü seçerse agresif tempo ile maç kazanılabilir."
      },
      {
        "question": "Clove hem Düellocu hem Kontrol Uzmanı gibi oynanabilir mi?",
        "answer": "Clove resmi olarak Kontrol Uzmanıdır ancak öldükten sonra da duman atabilmesi, can/hız emme yeteneği ve kendini dirilten ultisi sayesinde agresif çatışmaya girebilen hibrit bir yapıya sahiptir. Yine de takımın asıl giriş (entry) görevini tek başına üstlenmemelidir."
      }
    ]
  },
  {
    "id": "bilgirotasi-ek-valorant-sage",
    "slug": "valorant-sage",
    "title": "VALORANT Sage Rehberi: Bariyer Küresi (Duvar), Yavaşlatma ve Diriltme Taktikleri",
    "description": "VALORANT’ın Gözcü ajanı Sage’in yetenek kullanımı, duvar açıları, Can Küresi önceliği ve Diriltme (Ulti) zamanlaması üzerine kapsamlı rehber.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1577741314755-048d8525d31e?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "VALORANT",
      "Sage",
      "Ajan Rehberi",
      "Oyun İpuçları"
    ],
    "content": {
      "lead": "VALORANT’ın ilk günden bu yana en çok tercih edilen Gözcü (Sentinel) ajanlarından olan Sage, sadece can yenileyen pasif bir destek değildir. Bariyer Küresi’nin (C) dayanıklılık mekaniğini, Yavaşlatma Küresi’nin (Q) ses/zaman baskısını ve Diriltme’nin (X) ekonomik değerini doğru kullanan bir Sage, tek başına rakibin hızlı hücumlarını durdurup kaybedilmiş turları çevirebilir.",
      "sections": [
        {
          "id": "bariyer-kuresi-hp-ve-sure-mekanikleri",
          "heading": "1. Bariyer Küresi (C) HP, Sertleşme Süresi ve Kırılma Mekaniği",
          "paragraphs": [
            "Sage oynarken yapılan en yaygın hata, savunmada tur başlar başlamaz ilk saniyede ezbere duvar örmektir. Bariyer Küresi 400 kredilik pahalı bir yetenektir ve toplam ömrü 40 saniyedir. İlk saniyede atılan duvar, rakip başka bir bölgeye yöneldiğinde tamamen boşa gider ya da rakip duvarı birkaç saniyede kırıp arkanızdan rahatça ilerler.",
            "Duvar 4 ayrı buz segmentinden oluşur. Yerleştirildiği ilk 3,3 saniye boyunca her segment yalnızca 400 HP cana sahiptir ve bu sürede iki oyuncu ateş ettiğinde anında parçalanır. 3,3 saniyenin sonunda buz duvar sertleşir (fortify) ve her segment 800 HP dayanıklılığa ulaşır; bu da duvarı kırmanın hem çok fazla mermi harcamasını hem de rakibin yerini tüm haritaya duyurmasını sağlar. Dolayısıyla duvarı rakibin tam önünde değil, ses veya bilgi aldıktan hemen sonra — temas kurulmadan 3 saniye önce — örmelisiniz."
          ],
          "bullets": [
            "Döndürme Kontrolü: Bariyer Küresi (C) elinizdeyken C tuşuna tekrar basarak duvarı 90 derece çevirebilir, sağ fare tuşuna basılı tutup fareyi kaydırarak milimetrik açıyla (çapraz) konumlandırabilirsiniz.",
            "Çapraz (Dikey) Duvar Avantajı: Dar bir kapıyı yatay kapatmak yerine koridorun içine doğru çapraz/dikey örmek, rakibin geçebilmek için tek segment yerine 2 veya 3 segment kırmasını zorunlu kılar.",
            "Yükseltme (Boost / Grim Wall) Kullanımı: Duvarı ayağınızın altına koyarak kutuların üzerine çıkabilir ve rakibin hiç beklemediği yüksek açılardan sürpriz skor alabilirsiniz; ancak aynı noktayı her tur tekrarlamak tahmin edilmenize yol açar."
          ]
        },
        {
          "id": "savunma-ve-saldiri-duvar-noktalari-tablosu",
          "heading": "2. Haritalara Göre En Etkili Savunma ve Saldırı Duvar Noktaları",
          "paragraphs": [
            "Sage’in duvarı yalnızca savunmada yol kesmek için değil, saldırıda güvenli Spike kurulumu (safe plant) oluşturmak ve rakibin yeniden ele geçirme (retake) açılarını bölmek için de olağanüstü etkilidir. Aşağıdaki tabloda popüler haritalardaki en yüksek verimli duvar kullanımlarını inceleyebilirsiniz."
          ],
          "table": {
            "caption": "Sage Savunma ve Saldırı Bariyer Küresi (Duvar) Kullanım Tablosu",
            "headers": [
              "Harita",
              "Bölge",
              "Savunma Kullanımı",
              "Saldırı / Spike Kurulumu",
              "Kritik İpucu"
            ],
            "rows": [
              [
                "Split",
                "Orta (Mid) / B",
                "Orta merdiven-havalandırma geçişini çapraz kapatarak tüm orta kontrolünü kilitleme",
                "B Bölgesine girerken Cennet (Heaven) veya Arka Koridor görüşünü kesip güvenli Spike kurma",
                "Mid duvarını her tur aynı açıyla atmayın; bazen havalandırma içine çekilip ses bekleyin"
              ],
              [
                "Icebox",
                "B ve A Bölgeleri",
                "B Sarı kutu veya A Boru hattını kapatıp hızlı hücumu yavaşlatma",
                "B yeşil konteyner önüne çapraz duvar örerek ilk 20 saniyede güvenli Spike kurulumu sağlama",
                "B’ye kurulum yaparken duvarı tam kalkan gibi çapraz açıyla çevirip arkasından kurun"
              ],
              [
                "Bind",
                "A Banyo / B Pencere",
                "B Pencere’den atlayan rakipleri veya A Kısa geçişini keserek destek süresi kazanma",
                "A Kamyon arkasından Lambalar (Lamps) görüşünü kapatıp Spike kurulumunu güvenceye alma",
                "Işınlayıcı sesi duyulduğunda duvarı erken yakmak yerine Yavaşlatma Küresi kullanın"
              ],
              [
                "Haven",
                "Orta (Mid) / Garaj",
                "Garaj kapısını kapatarak C ve B arasındaki bağlantıyı tek başına tutma",
                "C Uzun girişinde arka koridoru keserek Spike sonrası imha rotasını uzatma",
                "3 bölgeli haritada duvar sesini duyan rakip hızla diğer bölgeye dönebilir, erken haber verin"
              ],
              [
                "Ascent",
                "Orta (Mid) / B Ana",
                "Pazar (Market) kapısını veya B Ana girişini kilitleyip hızlı baskını durdurma",
                "B Kayıkhane veya A Jeneratör önüne duvar örerek retake açılarını yarıya indirme",
                "Kapanabilen mekanik kapılar varken duvarı kapı kırıldıktan sonra ikinci kilit olarak saklayın"
              ]
            ]
          }
        },
        {
          "id": "yavaslatma-can-kuresi-ve-diriltme-zamanlamasi",
          "heading": "3. Yavaşlatma Küresi (Q), İyileştirme Önceliği (E) ve Diriltme (X) Zamanlaması",
          "paragraphs": [
            "Sage’in Yavaşlatma Küresi (Q) zemine düştüğünde 7 saniye boyunca buz alanı oluşturur; bu alandaki rakiplerin hareket hızı yarıya düşer, zıplamaları kısıtlanır ve Shift ile yürüseler dahi buz kırılma sesi çıkarırlar. İki yavaşlatma küresini aynı yere peş peşe atmak büyük israftır; ilki bitmeye yakın (yaklaşık 6. saniyede) ikinciyi atarak rakibi toplam 14 saniye boyunca dar boğazda hapsedebilirsiniz. Özellikle Raze’in patlayıcıları veya Brimstone’un Yakıcı yeteneğiyle eş zamanlı atıldığında garantili skor çıkarır.",
            "Can Küresi (E) 45 saniye bekleme süresine sahiptir ve takım arkadaşlarınızı 100 HP’ye kadar hızlı biçimde iyileştirirken, Sage’in kendi canını yalnızca 30 HP civarında ve çok daha yavaş yeniler. Bu dengeleme farkı nedeniyle 50 canınız varken 25 canlı Düellocu veya Kontrol Uzmanı arkadaşınızı iyileştirmek her zaman çok daha yüksek değer üretir. İyileştirmeyi çatışma ortasında değil, arkadaşınız siper arkasına çekildiğinde uygulayın; çünkü hasar alındığında iyileşme 2 saniye duraklar."
          ],
          "callout": {
            "type": "tip",
            "title": "Diriltme (X - 8 Ulti Puanı) Ne Zaman Kullanılmalı, Ne Zaman Saklanmalı?",
            "message": "Diriltme ultisini 1v4 gibi neredeyse imkânsız kayıp turlarda harcamayın; bunun yerine 3v3’ü 4v3’e veya 2v2’yi 3v2’ye çeviren belirleyici turlarda kullanın. Dirilttiğiniz oyuncu kısa süre hareketsiz kalacağı için ya önüne duvar örün ya da rakibin çıkış açısını kesen bir takım arkadaşınızdan koruma isteyin. Ayrıca tur sonunda ekonomisi bozuk takım arkadaşını diriltmek, sonraki tur için 3.900 kredilik silah ve kalkan kazancı demektir."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "Sage kendi canını mı yoksa takım arkadaşını mı daha fazla iyileştirir?",
        "answer": "Sage’in Can Küresi (E) takım arkadaşlarını 100 HP’ye kadar yüksek ve hızlı şekilde iyileştirirken, kendi üzerinde kullanıldığında yaklaşık 30 HP ile sınırlı ve daha yavaş çalışır. Bu yüzden öncelik her zaman ön hat takım arkadaşlarıdır."
      },
      {
        "question": "Sage duvarı nasıl döndürülür ve en iyi açı nasıl verilir?",
        "answer": "Bariyer Küresi (C) seçiliyken tekrar C tuşuna bastığınızda duvar 90 derece döner. İnce açılar için sağ fare tuşuna basılı tutup fareyi sağa sola hareket ettirerek duvarı tam istediğiniz açıyla yerleştirebilirsiniz."
      },
      {
        "question": "Sage duvarı yerleştirildiği anda neden çok çabuk kırılıyor?",
        "answer": "Duvar yerleştirildikten sonraki ilk 3,3 saniye boyunca yalnızca 400 HP dayanıklılığa sahiptir. 3,3 saniye sonunda sertleşerek 800 HP’ye ulaşır; bu nedenle duvarı rakibin tam görüşünde değil, temas kurulmadan hemen önce kurmalısınız."
      },
      {
        "question": "Yavaşlatma Küresi içindeyken Shift ile yürümek sesi gizler mi?",
        "answer": "Hayır. Yavaşlatma Küresi’nin buzlu yüzeyi üzerinde yürüyen oyuncular Shift tuşuna bassalar dahi belirgin buz kırılma sesi çıkarırlar; bu özelliği bilgi toplamak için de kullanabilirsiniz."
      },
      {
        "question": "Sage’in duvarı üzerinde dururken vurulmadan nasıl oynanır?",
        "answer": "Boost (yükseltme) duvarlarını her tur aynı noktada kullanmak yerine sürpriz turlarda (özellikle ekonomi turlarında) tercih edin, ilk skoru aldıktan sonra pozisyon değiştirin ve arkanızı kapatacak şekilde bir takım arkadaşınızla çapraz ateş kurun."
      }
    ]
  },
  {
    "id": "bilgirotasi-ek-valorant-brimstone",
    "slug": "valorant-brimstone",
    "title": "VALORANT Brimstone Rehberi: Doğru Duman (Smoke) Atma, Yakıcı ve Ulti Kullanımı",
    "description": "Brimstone ile harita kontrolü kurma, dumanları koridorla hizalama (flush smoke), Spike sonrası Yakıcı (Molly) ve Uydu Saldırısı zamanlaması.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2027-01-01",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "VALORANT",
      "Brimstone",
      "Kontrol Uzmanı",
      "Oyun Rehberi"
    ],
    "sources": [
      {
        "title": "VALORANT Wiki: Brimstone (İngilizce)",
        "url": "https://wiki.playvalorant.com/en-us/Brimstone"
      },
      {
        "title": "valorant.gs: Oyun dosyalarından Brimstone değerleri, sürüm 13.11 (İngilizce)",
        "url": "https://valorant.gs/agents/brimstone/"
      },
      {
        "title": "NeuralBoost: Brimstone rehberi, sürüm 13.11 (İngilizce)",
        "url": "https://neuralboost.gg/blog/valorant-brimstone-guide-abilities-sky-smoke-and-the-55-metre-range-problem"
      },
      {
        "title": "VALORANT Wiki: Spike (İngilizce)",
        "url": "https://wiki.playvalorant.com/en-us/Spike"
      }
    ],
    "content": {
      "lead": "Brimstone, VALORANT’ta aynı anda 3 adet uzun ömürlü dumanı (Dumanlı Hava Sahası) taktiksel bilek haritası üzerinden anında indirebilen en güvenilir Kontrol Uzmanı ajanlarından biridir. Doğru hizalanmış dumanlar, Kuvvet İşareti’nin tempo artışı ve Spike sonrası Yakıcı + Uydu Saldırısı kilidi birleştiğinde Brimstone özellikle dar girişli haritalarda turları tek başına kapatabilir.",
      "sections": [
        {
          "id": "gokyuzu-dumani-sure-ve-menzil-avantajlari",
          "heading": "1. Gökyüzü Dumanı (E) Süre, Opaklık ve Menzil Mekaniği",
          "paragraphs": [
            "Brimstone’un en belirgin üstünlüğü süredir: Her duman 19,25 saniye kalır. Bu, oyundaki en uzun duman sürelerinden biridir ve savunmayı bir bölgeden uzun süre uzak tutar. Dumanlar harita üzerinden seçilir, onaydan yaklaşık 1 saniye sonra iner ve bitmeden 1,5 saniye önce sesli ve görsel uyarı verir.",
            "Buna karşın Brimstone’un dikkat edilmesi gereken iki kısıtı bulunur: Toplam 3 duman hakkı (1 ücretsiz, 2’si 100’er kredi) tur içinde kesinlikle yenilenmez ve dumanlar en fazla 55 metre uzağa atılabilir. Bu nedenle Brimstone oynarken haritanın uzak ucunda tek başınıza pusmak (lurk) yerine takımınızla birlikte orta/ana hatta hareket etmeli ve sahte (fake) hamlelerde tüm dumanları harcamadan en az 1 dumanı Spike sonrası (post-plant) veya dönüş (rotate) aşaması için saklamalısınız."
          ]
        },
        {
          "id": "savunma-ve-saldiri-smoke-kullanim-tablosu",
          "heading": "2. Savunma ve Saldırıda Doğru Duman (Smoke) Kullanım Tablosu",
          "paragraphs": [
            "Kontrol Uzmanı oynarken yapılan en ölümcül hata, dumanın yarısını kendi takımınızın gireceği alana doğru taşırmaktır. Duman koridorun dışına taştığında rakip dumanın içinden sola, öne veya sağa geniş açıyla (3 yönlü açı avantajı) çıkarak takımınızı tek tek avlayabilir. Doğru duman, rakibin geçiş kapısıyla duvar hizasında sıfır (flush) olmalı ve kürenin şişkin kısmı rakip tarafında kalmalıdır."
          ],
          "table": {
            "caption": "Brimstone Saldırı ve Savunma Duman Yerleşim Rehberi",
            "headers": [
              "Duman Türü",
              "Ne Zaman Kullanılır?",
              "Doğru Yerleşim Prensibi",
              "Kaçınılması Gereken Hata"
            ],
            "rows": [
              [
                "Saldırı Hizalı (Flush) Duman",
                "Bomba bölgesine giriş (execute) anında",
                "Savunma kapısı veya Cennet (Heaven) kenarıyla tam düz hizada, şişkinlik rakip tarafında",
                "Dumanı bomba alanının içine taşırmak (rakibe ücretsiz saklanma cebi açar)"
              ],
              [
                "Savunma Dar Boğaz (Choke) Dumanı",
                "Rakip adım sesi veya erken yetenek duyulduğunda",
                "Saldırganın çıktığı ana koridorun ağız hizasına, görüşü kesip ilerleyişi durduracak şekilde",
                "Dumanı rakibin çok gerisine atmak (rakip dumanın önünden rahatça pozisyon alır)"
              ],
              [
                "Tek Yönlü (One-Way) Duman",
                "Savunmada yüksek kutu/çıkıntı olan dar girişlerde",
                "Dumanı yerden yüksek bir kenara oturtarak alttan rakibin ayaklarını görmek",
                "Her tur aynı one-way dumanı atıp rakibin ön nişanla (pre-fire) sizi vurmasına izin vermek"
              ],
              [
                "Spike İçi / Post-Plant Dumanı",
                "1v2 veya 2v2 imha (retake) baskısı altında",
                "Doğrudan Spike’ın üzerine veya rakibin geldiği tek giriş hattına indirip zaman kazanmak",
                "Kendi çapraz ateş açınızı kapatacak şekilde yanlış noktaya atmak"
              ],
              [
                "Yeniden Ele Geçirme (Retake) Dumanı",
                "Savunmada kaybedilen bölgeyi geri alırken",
                "Saldırganların post-plant beklediği ana koridoru keserek önce bölge içini temizlemek",
                "Dumanları atmadan açık alandan koşarak 3 farklı açıya aynı anda maruz kalmak"
              ]
            ]
          }
        },
        {
          "id": "yakici-post-plant-ve-uydu-saldirisi-taktikleri",
          "heading": "3. Yakıcı (Q) Post-Plant Taktikleri, Kuvvet İşareti (C) ve Uydu Saldırısı (X)",
          "paragraphs": [
            "Brimstone’un Yakıcı (Molly - 250 kredi) bombası duvarlardan ve sert yüzeylerden sekerek zemine değdiği anda patlar ve yaklaşık 7 saniye boyunca saniyede 60 hasar verir; takımınızı da yakar. VALORANT’ta Spike’ın tam imha süresi 7 saniye, yarım imha süresi ise 3,5 saniyedir. Yani tek bir Yakıcı bombasını doğru saniyede Spike üzerine düşürdüğünüzde rakibin imha işlemini tamamen kesebilirsiniz.",
            "Ancak post-plant lineup (uzaktan atış) oynarken düşülen en büyük tuzak, Spike kurulur kurulmaz bölgeyi terk edip geride saklanmak ve takımınızı 4v5 çatışmada yalnız bırakmaktır. Önce bomba bölgesinde takım arkadaşlarınızla birlikte çatışmaya destek verin; sayısal avantaj veya zaman darlığı oluştuğunda güvenli noktaya çekilip imha sesini (veya Spike’ın son 11–12 saniyesini) takip ederek Yakıcı ve Uydu Saldırısı zincirini devreye alın."
          ],
          "bullets": [
            "Kuvvet İşareti (C - 200 Kredi): Bomba alanına girerken takımın koşu hattının hemen önüne atın. Alan 12 saniye kalır ve takıma %10 hareket, atış, şarjör değiştirme ve silah çekme hızı verir. Eski rehberlerde geçen %15 değeri Ekim 2025’teki 11.08 yamasıyla %10’a düşürüldü.",
            "Yakıcı + Uydu Saldırısı 11 Saniyelik Kilit: Spike imhasına yaklaşık 11–12 saniye kala önce Yakıcı’yı Spike’a bırakıp 7 saniye kazanın; ateş sönerken rakip tekrar imhaya dokunduğu anda Uydu Saldırısı’nı (X) indirin. Ultinin 2 saniyelik uyarı süresini hesaba katın.",
            "Uydu Saldırısı’nı Sadece Spike İçin Saklamayın: Savunmada dar koridora sıkışmış 3–4 rakibi dağıtmak veya Killjoy’un Tecrit (Lockdown) ultisini kırmak da 8 ulti puanlık mükemmel bir değer üretir."
          ],
          "callout": {
            "type": "tip",
            "title": "Spike İmhada Yarım (Half) Kontrolü",
            "message": "Rakip Spike’ı yarıya kadar çözdüyse Yakıcı’yı geç atmak turun kaybedilmesine yol açar. İmhaya ilk dokunma sesi duyulduktan yaklaşık 1,5–2 saniye sonra (merminin havada kalış süresini hesaba katarak) Yakıcı’yı ateşlemeniz en güvenli zamanlamadır."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "Brimstone dumanları tur içinde Omen gibi tekrar dolar mı?",
        "answer": "Hayır. Brimstone her turda en fazla 3 duman hakkına sahiptir ve kullanılan dumanlar tur içinde yenilenmez. Buna karşılık her dumanı 19,25 saniye sürer ve aynı anda 3 dumanı birden indirebilir."
      },
      {
        "question": "Brimstone hangi haritalarda en güçlü Kontrol Uzmanıdır?",
        "answer": "En çok Bind’da öne çıkar: Bölgeler birbirine yakın, girişler dardır. Aralık 2026 verilerinde Brimstone ile oynanan dereceli maçların yarısından fazlası bu haritadaydı. Breeze gibi uzun koridorlu haritalarda 55 metrelik duman menzili yetersiz kalabilir."
      },
      {
        "question": "Brimstone’un Yakıcı (Q) yeteneği kaç saniye sürer ve imhayı tek başına durdurur mu?",
        "answer": "Yakıcı zeminde yaklaşık 7 saniye yanar. Spike’ın tam imha süresi de 7 saniye olduğu için, yarım imha alınmamışsa ve doğru saniyede atılırsa imhayı engelleyebilir."
      },
      {
        "question": "Brimstone’un Kuvvet İşareti (C) rakipleri de hızlandırır mı?",
        "answer": "Hayır, Kuvvet İşareti yalnızca Brimstone ve takım arkadaşlarına hareket hızı, atış hızı ve daha hızlı şarjör/silah çekme avantajı sağlar; rakipler bu alandan fayda görmez."
      },
      {
        "question": "Killjoy ultisini Brimstone ultisi ile kırmak mümkün mü?",
        "answer": "Evet. Killjoy’un Tecrit (Lockdown) cihazının tam üzerine Uydu Saldırısı (X) attığınızda ışın cihaza hasar verir ve süre dolmadan kırabilir. Ultinin 2 saniyelik gecikmesi olduğu için geç kalmayın."
      }
    ]
  },
  {
    "id": "bilgirotasi-ek-valorant-iade",
    "slug": "valorant-iade",
    "title": "VALORANT VP ve Kostüm (Skin) İadesi Nasıl Yapılır? İade Şartları ve 14 Gün Kuralı",
    "description": "VALORANT’ta yanlışlıkla alınan silah kaplamalarını (skin) ve ajan kontratlarını Riot Destek üzerinden iade etme koşulları, Radyanit Puanı uyarısı.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2026-12-06",
    "readTime": "6 dk",
    "coverImage": "https://images.unsplash.com/photo-1603481588273-2f908a9a7a1b?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "VALORANT",
      "Skin İadesi",
      "Riot Games",
      "VP İadesi"
    ],
    "content": {
      "lead": "VALORANT mağazasından satın aldığınız bir silah kaplamasını (skin) veya oyun içi içeriği, Riot Games’in belirlediği kesin koşullar karşılandığı sürece geri verip VALORANT Puanlarınızı (VP) saniyeler içinde hesabınıza iade alabilirsiniz. Ancak sistemin en katı sınırı olan 14 gün kuralı, kullanılmamış olma şartı ve Radyanit Puanı yasağı bilinmeden yapılan tek bir tıklama iade hakkınızı kalıcı olarak iptal eder.",
      "sections": [
        {
          "id": "valorant-14-gun-kurali-ve-kullanilmis-skin-istisnasi",
          "heading": "1. 14 Gün Kuralı, Kullanılmış İçerik ve Radyanit Puanı Yükseltme Kısıtı",
          "paragraphs": [
            "Riot Games’in güncel VALORANT iade politikasına göre bir silah kaplamasının VP karşılığında otomatik iade edilebilmesi için üç şartın aynı anda sağlanması gerekir: Satın alma tarihinden itibaren 14 günden fazla geçmemiş olması, içeriğin hiçbir oyun modunda kullanılmamış olması ve kaplamaya Radyanit Puanı (RP) ile hiçbir seviye yükseltmesi veya renk varyantı açılmamış olması.",
            "Oyuncuların en sık düştüğü yanılgı, geçmiş yıllarda uygulanan tek seferlik geliştirilmiş skin iadesi istisnasının hâlâ sürdüğünü sanmaktır. Riot Games bu istisnayı kaldırmıştır; bugün bir kaplamaya tek bir Radyanit yükseltmesi (Seviye 2 efekt/ses veya renk paketi) açtığınızda ya da kaplamayı kuşanıp Derecesiz, Dereceli, Tam Gaz, Ölüm Kalım Savaşı hatta Özel Oyun / Poligon benzeri bir oturuma soktuğunuzda içerik kullanılmış olarak işaretlenir ve iade listesinde pasif duruma düşer."
          ],
          "callout": {
            "type": "warning",
            "title": "Kuşanmadan ve Radyanit Basmadan Önce Kontrol Edin",
            "message": "Bir kaplamayı Koleksiyon menüsünde sadece önizlemek iade hakkını bozmaz; ancak Kuşan (Equip) deyip herhangi bir maça girmeniz veya Radyanit Puanı harcamanız iade hakkınızı anında siler. Kaplamanın atış sesini ve bitiriş animasyonunu satın almadan önce oyun içi video önizlemesinden izlemeniz önerilir."
          }
        },
        {
          "id": "valorant-iade-karar-tablosu",
          "heading": "2. Hangi VALORANT İçerikleri İade Edilebilir? (Paket ve Öğe Karar Tablosu)",
          "paragraphs": [
            "Mağazadan alınan her öğe aynı kurallara tabi değildir. Özellikle indirimli Kostüm Paketleri (Bundle), Savaş Bileti (Battle Pass) ve Gece Pazarı (Night Market) alımları farklı iade statülerine sahiptir. Aşağıdaki karar tablosundan elinizdeki içeriğin iade kapsamına girip girmediğini anında doğrulayabilirsiniz."
          ],
          "table": {
            "caption": "VALORANT Oyun İçi Öğe ve VP İade Uygunluk Karar Tablosu",
            "headers": [
              "Satın Alınan İçerik",
              "İade Edilebilir mi?",
              "Süre / Koşul",
              "Önemli Not"
            ],
            "rows": [
              [
                "Tekil Silah Kaplaması (Kullanılmamış & Seviye 1)",
                "Evet (VP İadesi)",
                "Son 14 gün içinde",
                "Maça sokulmamış ve Radyanit Puanı harcanmamış olmalıdır"
              ],
              [
                "Yükseltilmiş / Renk Açılmış Silah Kaplaması",
                "Hayır",
                "İstisna yok",
                "Seviye 2+ veya varyant açıldığı anda iade hakkı kalıcı olarak biter"
              ],
              [
                "Maçta Kullanılmış Silah Kaplaması",
                "Hayır",
                "Kullanım sonrası kapalı",
                "Kuşanılıp oyun moduna girilen kaplamalar iade listesinde görünmez"
              ],
              [
                "Kostüm Paketi (Bundle)",
                "Hayır",
                "Toplu alım kısıtı",
                "Paketin tamamı veya paketten çıkan tek bir silah/bıçak iade edilemez"
              ],
              [
                "Gece Pazarı (Night Market) Kaplaması",
                "Evet (Koşullu)",
                "Son 14 gün, kullanılmamış",
                "Kullanılmadıysa ve geliştirilmediyse ödediğiniz indirimli VP iade edilir"
              ],
              [
                "Savaş Bileti (Battle Pass) ve Kademeleri",
                "Hayır",
                "İade dışı",
                "Sezonluk ilerleme ürünleri ve açılan kademeler geri alınamaz"
              ],
              [
                "Radyanit Puanı (RP) ve Aksesuarlar",
                "Hayır",
                "İade dışı",
                "Radyanit Puanı alımları, silah uğurlukları ve oyuncu kartları iade edilmez"
              ],
              [
                "1.000 VP ile Ajan Açma",
                "Evet (Koşullu)",
                "Son 14 gün, oynanmamış",
                "Ajanla hiç maça girilmediyse Riot Destek üzerinden iade talep edilebilir"
              ],
              [
                "Kullanılmamış VP (Gerçek Para İadesi)",
                "Evet (Destek Bileti ile)",
                "Son 14 gün, hiç harcanmamış",
                "Doğrudan Riot Mağazasından alındıysa ve tek bir VP bile harcanmadıysa"
              ]
            ]
          }
        },
        {
          "id": "support-valorant-riotgames-iade-adimlari",
          "heading": "3. support-valorant.riotgames.com Üzerinden Adım Adım İade İşlemi",
          "paragraphs": [
            "Koşulları sağlayan tekil kaplamalar için destek bileti yazıp günlerce yanıt beklemenize gerek yoktur; Riot Games’in resmi self-servis Sipariş Geçmişi aracı iadeyi anında gerçekleştirir."
          ],
          "steps": [
            {
              "title": "Resmi Riot Destek İade Sayfasını Açın",
              "description": "Tarayıcınızdan support-valorant.riotgames.com adresine gidin ve VALORANT İçerik İadesi (Refund Policy / Order History) makalesini açıp Riot hesabınızla oturum açın."
            },
            {
              "title": "Sipariş Geçmişimi Al (Get My Order History) Butonuna Tıklayın",
              "description": "Hesabınıza bağlı son 90 günlük mağaza hareketleri listelenir. 14 gün kuralını ve kullanılmamış olma şartını karşılayan öğelerin sağ yanında aktif bir İade Et (Refund) düğmesi görünür."
            },
            {
              "title": "İade Et Onayını Verin ve Bakiyeyi Kontrol Edin",
              "description": "İade Et butonuna tıkladığınızda sistem kaplamayı envanterinizden kaldırır ve harcadığınız VP tutarını birkaç saniye içinde VALORANT hesabınıza geri yatırır. İstemci açıksa bakiyeyi görmek için oyunu yeniden başlatabilirsiniz."
            },
            {
              "title": "Kullanılmamış VP Nakit İadesi İçin Bilet Gönderin",
              "description": "Oyun içi öğe yerine satın aldığınız VP’nin kartınıza nakit iadesini istiyorsanız (hiç harcanmamış olması ve PIN/epin kodu olmaması şartıyla) aynı destek sitesinden Bilet Gönder menüsüyle satın alma faturanızı iletmelisiniz."
            }
          ],
          "callout": {
            "type": "info",
            "title": "Banka Üzerinden Ters İbraz (Chargeback) Yapmayın",
            "message": "İade hakkı dolmuş veya paket olarak alınmış bir içerik için bankanızdan harcama itirazı (chargeback) başlatmanız, Riot Games güvenlik sistemi tarafından hesabınızın borç tutarı ödenene kadar otomatik olarak kalıcı askıya alınmasına neden olur."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "Radyanit Puanı ile geliştirdiğim bir skini bir defaya mahsus iade edebilir miyim?",
        "answer": "Hayır. Geçmişte uygulanan tek seferlik istisna Riot Games tarafından kaldırılmıştır. Radyanit Puanı ile seviyesi yükseltilmiş veya renk varyantı açılmış kaplamalar hiçbir şekilde iade edilemez."
      },
      {
        "question": "Paket (Bundle) olarak alınan skinlerden beğenmediğim tek bir silahı iade edebilir miyim?",
        "answer": "Hayır. Kostüm paketleri toplu indirimle satıldığı için ne paketin tamamı ne de içindeki tek bir silah/bıçak parçası sonradan iade edilebilir."
      },
      {
        "question": "Kaplamayı Poligon’da (Antrenman Modu) denemek iade hakkını bozar mı?",
        "answer": "Evet, kaplamayı Koleksiyon’dan kuşanıp Poligon veya Özel Oyun dahil herhangi bir oyun oturumuna girmek sistemde kullanılmış kaydı oluşturabilir ve iade butonunu devre dışı bırakabilir."
      },
      {
        "question": "Yetkili satıcıdan (E-Pin) aldığım VP kodunu iade edebilir miyim?",
        "answer": "Hesabınıza tanımlanmış üçüncü taraf E-Pin / dijital hediye kartı kodları Riot Games üzerinden nakit olarak iade edilemez; ancak bu VP ile aldığınız kullanılmamış tekil skinleri 14 gün içinde tekrar VP’ye çevirebilirsiniz."
      },
      {
        "question": "Gece Pazarı’ndan aldığım kaplamayı iade edersem yerine yeni kart gelir mi?",
        "answer": "Hayır. Gece Pazarı’ndan alınan kullanılmamış bir kaplamayı iade ettiğinizde ödediğiniz indirimli VP geri döner, ancak Gece Pazarı kartınız yenilenmez veya başka bir kostümle değişmez."
      }
    ]
  },
  {
    "id": "bilgirotasi-ek-valorant-skin-fiyat",
    "slug": "valorant-skin-fiyat",
    "title": "VALORANT Kostüm (Skin) Aşamaları, VP Karşılıkları ve Gece Pazarı (Night Market) Rehberi",
    "description": "VALORANT mağazasındaki Seçkin, İhtişamlı, Üstün, Ultra ve Özel (Select, Deluxe, Premium, Exclusive, Ultra) kostüm kademeleri ve Gece Pazarı kuralları.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "VALORANT",
      "Gece Pazarı",
      "VP",
      "Oyun Rehberi"
    ],
    "content": {
      "lead": "VALORANT mağazasında satışa sunulan silah kaplamaları rastgele fiyatlandırılmaz; her koleksiyon sahip olduğu model değişikliği, ses tasarımı, bitiriş animasyonu (finisher) ve renk varyantlarına göre 5 standart kademeye (Edition) ayrılır. Bu kademelerin VP aralıklarını ve Gece Pazarı (Night Market) sınırlarını bilmek, hem bütçenizi doğru planlamanızı hem de istediğiniz kaplama için gereksiz beklememenizi sağlar.",
      "sections": [
        {
          "id": "valorant-5-kostum-kademesi-ve-vp-tablosu",
          "heading": "1. VALORANT 5 Kostüm Aşaması, VP Aralıkları ve Özellikleri Tablosu",
          "paragraphs": [
            "Yerel para birimi bazında VP paket fiyatları dönemsel olarak güncellense de kaplamaların oyun içi VP kademeleri Riot Games tarafından sabit bir çerçevede tutulur. Her kademenin sol alt köşesindeki renkli sembol, o kaplamanın hangi sınıfa girdiğini ve Gece Pazarı’nda çıkma şansı olup olmadığını doğrudan gösterir."
          ],
          "table": {
            "caption": "VALORANT Kostüm (Skin) Kademeleri, VP Değerleri ve Gece Pazarı Uygunluğu",
            "headers": [
              "Kostüm Aşaması (Sembol)",
              "Silah VP",
              "Bıçak VP",
              "Paket (Bundle) VP",
              "Efekt / Örnek Seriler",
              "Gece Pazarı?"
            ],
            "rows": [
              [
                "Seçkin / Select (Mavi Daire)",
                "875 VP",
                "1.750 VP",
                "2.930 – 3.500 VP",
                "Sadece yüzey deseni; özel ses, animasyon veya bitiriş yok (Smite, Convex, Reverie)",
                "Evet"
              ],
              [
                "İhtişamlı / Deluxe (Yeşil Eşkenar)",
                "1.275 VP",
                "2.550 VP",
                "~5.100 VP",
                "Hareketli doku veya özel gövde; çoğunlukla bitiriş animasyonu yok (Minima, Sakura, Wasteland)",
                "Evet"
              ],
              [
                "Üstün / Premium (Pembe Ters Üçgen)",
                "1.775 VP",
                "3.550 VP",
                "~7.100 VP",
                "Özel atış sesi, şarjör animasyonu, bitiriş ve varyantlar (Asil/Prime, Yağmacı/Reaver, Oni, Gaia, İyon)",
                "Evet (En yüksek değer)"
              ],
              [
                "Özel / Exclusive (Turuncu Beşgen)",
                "2.175 – 2.475 VP",
                "4.350 – 5.350 VP",
                "8.700 – 10.700 VP",
                "Üst düzey ses/VFX, çoklu inceleme animasyonu, özel bıçak iskeleti (Kuronami, Kaos’un Başlangıcı, RGX 11z Pro)",
                "Hayır"
              ],
              [
                "Ultra / Ultra (Sarı Elmas)",
                "2.475 – 2.975 VP",
                "4.950 – 5.950 VP",
                "9.900 – 11.900 VP",
                "Tam model dönüşümü, seslendirme veya özel tema mekaniği (Ejder Ateşi, Protokol 781-A, Radyant Eğlence Sistemi)",
                "Hayır"
              ]
            ]
          }
        },
        {
          "id": "gece-pazari-night-market-kurallari",
          "heading": "2. Gece Pazarı (Night Market) Kuralları: 1775 VP ve Bıçak 3550 VP Sınırı",
          "paragraphs": [
            "Gece Pazarı, her Kısım (Act) bitimine yaklaşık 2–3 hafta kala açılan ve her oyuncuya tamamen kişiye özel 6 gizli indirim kartı sunan etkinliktir. Kartlardaki indirim oranları %10 ile %49 arasında rastgele belirlenir. Ancak pek çok oyuncu, aslında Gece Pazarı havuzunda hiç bulunmayan Kuronami veya Kaos’un Başlangıcı gibi 2.175+ VP’lik serileri boşuna beklemektedir."
          ],
          "bullets": [
            "Silah 1.775 VP ve Bıçak 3.550 VP Kuralı: Gece Pazarı havuzuna yalnızca Seçkin (875 VP), İhtişamlı (1.275 VP) ve Üstün (1.775 VP) kademesindeki silahlar ile normal satış fiyatı en fazla 3.550 VP olan bıçaklar girebilir. Fiyatı 4.350 VP olan bazı Üstün kademe bıçaklar (örneğin RGX/Kuronami veya 4.350 VP’lik özel yakın dövüşler) Gece Pazarı’na gelmez.",
            "En Az 2 Üstün (Premium) Kart Garantisi: Kötü şans koruması (Bad Luck Protection) sayesinde, hesabınızda satın alınmamış yeterli sayıda Üstün kaplama varsa açtığınız 6 karttan en az 2 tanesinin Üstün (1.775 VP silah veya 3.550 VP bıçak) olması garanti edilir.",
            "2 Kısım (Act) Bekleme Şartı: Yeni çıkan bir koleksiyon hemen bir sonraki Gece Pazarı’na eklenmez; koleksiyonun mağazaya çıkışının üzerinden en az 2 tam Kısım (Act) geçmiş olması gerekir.",
            "Aynı Silah Sınırı ve Hariç Tutulanlar: 6 kart arasında aynı silah türünden en fazla 2 kaplama çıkabilir. Savaş Bileti (Battle Pass), Ajan Ekipmanı, Champions sınırlı serileri, Özel (Exclusive) ve Ultra kademeler Gece Pazarı’nda kesinlikle yer almaz."
          ],
          "callout": {
            "type": "tip",
            "title": "VP Bütçesinde En Akıllı Strateji: Gece Pazarı + Savaş Bileti",
            "message": "Asil (Prime), Yağmacı (Reaver), Oni, İyon (Ion), Gaia’nın İntikamı, Sihirpunk ve Fatih (Forsaken) gibi efsanevi 1.775 VP serileri Gece Pazarı havuzundadır. Bu seriler için %35–%49 indirim yakalandığında tek bir Vandal/Phantom yaklaşık 900–1.150 VP’ye alınabilir."
          }
        },
        {
          "id": "radyanit-puani-ve-gunluk-magaza-planlamasi",
          "heading": "3. Radyanit Puanı (RP) Maliyeti ve Günlük Mağaza Rotasyonu",
          "paragraphs": [
            "Bir Üstün (1.775 VP), Özel (2.175+ VP) veya Ultra (2.475+ VP) kaplama satın aldığınızda yalnızca Seviye 1 (efektsiz) sürümü açılır. Silahın özel atış sesini, şarjör animasyonunu ve bitiriş efektini açmak için her seviye başına 10 Radyanit Puanı (toplam 30 RP), ek bir renk varyantı açmak içinse 15 Radyanit Puanı (toplamda tek silah için 45 RP; tüm 3 renk açılırsa 75 RP) gerekir.",
            "Radyanit Puanını mağazadan doğrudan VP ile satın almak oldukça maliyetlidir (20 RP = 1.600 VP). Bunun yerine yalnızca 1.000 VP değerindeki Savaş Biletini (Battle Pass) tamamlayarak sezon boyunca yaklaşık 160 Radyanit Puanı kazanmak, kaplamalarınızı geliştirmenin en ekonomik yoludur. Ayrıca mağazanın alt kısmındaki 4 tekil kaplama her gece Türkiye saatiyle 03:00’te tamamen rastgele yenilenir; Özel ve Ultra kademe kaplamaları yalnızca bu günlük mağazadan veya ilk çıkış paketinden alabilirsiniz."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Gece Pazarı ne sıklıkla gelir ve kaç gün açık kalır?",
        "answer": "Gece Pazarı genellikle her Kısım (Act) sonuna doğru — ortalama 2 ayda bir — gelir ve yaklaşık 14 ila 20 gün boyunca mağazada aktif kalır."
      },
      {
        "question": "Kuronami, Kaos’un Başlangıcı veya Champions serisi Gece Pazarı’na gelir mi?",
        "answer": "Hayır. Kuronami ve Kaos’un Başlangıcı 2.175+ VP’lik Özel (Exclusive) kademede olduğu için Gece Pazarı’na gelmez. Champions serileri ise sınırlı üretimdir ve ne günlük mağazaya ne de Gece Pazarı’na bir daha geri döner."
      },
      {
        "question": "Bir silah kaplamasını tamamen geliştirmek kaç Radyanit Puanı ister?",
        "answer": "Standart bir Üstün/Özel silahı Seviye 4’e (ses, efekt ve bitiriş) çıkarmak 30 RP tutar. Buna ek olarak açacağınız her bir renk varyantı 15 RP ister; yani tüm efektler + 1 renk için 45 RP gerekir."
      },
      {
        "question": "Günlük mağazadaki 4 silah saat kaçta yenilenir?",
        "answer": "Günlük mağaza vitrini her 24 saatte bir UTC 00:00’da, yani Türkiye saatiyle (TRT) tam gece 03:00’te rastgele 4 kaplama ile yenilenir."
      },
      {
        "question": "Bıçak kaplamaları Gece Pazarı’nda hangi fiyata kadar çıkabilir?",
        "answer": "Gece Pazarı’na yalnızca normal mağaza fiyatı 3.550 VP ve altında olan yakın dövüş (bıçak) kaplamaları (örneğin Yağmacı Bıçak, Asil Karambit, Xenohunter Bıçak) girebilir. 4.350 VP ve üzeri bıçaklar Gece Pazarı havuzunun dışındadır."
      }
    ]
  },
  {
    "id": "bilgirotasi-ek-valorant-ajans-acma",
    "slug": "valorant-ajans-acma",
    "title": "VALORANT’ta Yeni Ajan Nasıl Açılır? Kingdom Kredisi (KC) ve Ajan Alım Etkinliği Rehberi",
    "description": "VALORANT’ta ücretsiz ajan açma yöntemleri, Kingdom Kredisi (KC) biriktirme sınırı (10.000 KC), yeni sezon Ajan Alım Etkinliği ve Xbox Game Pass avantajı.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2026-12-06",
    "readTime": "6 dk",
    "coverImage": "https://images.unsplash.com/photo-1527814050087-3793815479db?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "VALORANT",
      "Ajan Açma",
      "Kingdom Kredisi",
      "Oyun Rehberi"
    ],
    "content": {
      "lead": "VALORANT’a yeni başlayan her oyuncuya başlangıçta 5 temel ajan (Brimstone, Jett, Phoenix, Sage ve Sova) kalıcı olarak açık verilir. Geriye kalan tüm ajanları gerçek para harcamadan açmak mümkündür; oyundaki ajan açma ekonomisi Kingdom Kredisi (KC), yeni çıkan ajanlar için 28 günlük Ajan Alım Etkinliği, isteğe bağlı VP seçeneği ve Xbox Game Pass bağlantısı olmak üzere 4 farklı yoldan işler.",
      "sections": [
        {
          "id": "valorant-ajan-acma-yontemleri-tablosu",
          "heading": "1. VALORANT Ajan Açma Yöntemleri Karşılaştırma Tablosu",
          "paragraphs": [
            "Hangi ajanı açmak istediğinize (mevcut eski bir ajan mı yoksa yeni eklenen ajan mı?) ve ne kadar hızlı oynamak istediğinize göre en doğru yöntem değişir. Aşağıdaki tabloda dört yöntemin maliyet, süre ve kalıcılık farkları özetlenmiştir."
          ],
          "table": {
            "caption": "VALORANT Ajan Açma Yöntemleri: Kingdom Kredisi, 200.000 XP, 1.000 VP ve Game Pass",
            "headers": [
              "Yöntem",
              "Gereken Bedel",
              "Hangi Ajanlarda Geçerli?",
              "Tahmini Süre",
              "Kalıcılık"
            ],
            "rows": [
              [
                "Kingdom Kredisi (KC)",
                "8.000 KC (Ücretsiz)",
                "İlk 28 gününü tamamlamış tüm ajanlar",
                "Düzenli günlük görevlerle ~10–13 gün",
                "Kalıcı olarak açılır"
              ],
              [
                "Ajan Alım Etkinliği",
                "200.000 XP (Ücretsiz)",
                "Oyuna yeni eklenen ajanın ilk 28 günü",
                "Günlük + haftalık görevlerle ~2–3 hafta",
                "Kalıcı olarak açılır"
              ],
              [
                "VALORANT Puanı (VP)",
                "1.000 VP (Gerçek Para)",
                "Yeni çıkanlar dahil tüm kilitli ajanlar",
                "Anında",
                "Kalıcı olarak açılır"
              ],
              [
                "Xbox / PC Game Pass",
                "Aktif Game Pass Aboneliği",
                "Tüm mevcut ve yeni çıkan ajanlar",
                "Riot–Xbox bağlantısı kurulduğu anda",
                "Abonelik aktif olduğu sürece (+%20 XP)"
              ]
            ]
          }
        },
        {
          "id": "kingdom-kredisi-biriktirme-ve-10000-siniri",
          "heading": "2. Kingdom Kredisi (KC) En Hızlı Nasıl Kasılır ve 10.000 KC Sınırı Nedir?",
          "paragraphs": [
            "Kingdom Kredisi, gerçek parayla satın alınamayan ve yalnızca oyun oynayarak kazanılan para birimidir. Bir ajanı Ajanlar (Agents) sekmesinden kalıcı olarak açmak 8.000 Kingdom Kredisi tutar. Ancak hesabınızda biriktirebileceğiniz en yüksek miktar 10.000 KC ile sınırlandırılmıştır; bakiyeniz 10.000 KC’ye ulaştığında oynadığınız yeni maçlardan gelen krediler boşa gider.",
            "KC biriktirmenin en verimli kaynağı her gün sıfırlanan 4 aşamalı Günlük Görev Kontrol Noktalarıdır (Checkpoints). Her bir kontrol noktası 150 KC ve 1.000 XP verir; yani yalnızca günlük 4 çemberi doldurarak günde 600 KC kazanırsınız. Buna ek olarak Derecesiz, Rekabetçi ve Tam Gaz (Swiftplay) maçlarında oynanan her tur 2 KC, kazanılan her tur ise ek 4 KC kazandırır."
          ],
          "bullets": [
            "En Hızlı Mod Tercihi: Tam Gaz (Swiftplay) maçları 10–15 dakikada bittiği ve kazandığınız her tur günlük kontrol noktalarını hızla doldurduğu için KC kasmanın en pratik yoludur. Standart Ölüm Kalım Savaşı (Deathmatch) günlük görevleri doldurmaz.",
            "Temel Eğitim 2 Ücretsiz Ajan Bileti: Yeni oluşturulan hesaplar Temel Eğitim (Basic Training) görevlerini bitirdiğinde 2 adet Ücretsiz Ajan Açma Bileti kazanır. Bu biletleri hemen istediğiniz 2 kilitli ajan üzerinde kullanarak ilk haftada 7 ajana çıkabilirsiniz.",
            "Ajan Ekipmanı Farkı: Eski sistemdeki kontratların yerini alan 10 kademeli Ajan Ekipmanı (silah uğurluğu, oyuncu kartı, tabanca kaplaması) da Kingdom Kredisi ile açılır; ancak kilitli bir ajanı açmadan ekipman kademelerini ilerletemezsiniz."
          ]
        },
        {
          "id": "ajan-alim-etkinligi-ve-xbox-game-pass-ayrintilari",
          "heading": "3. Yeni Çıkan Ajan Alım Etkinliği (200.000 XP) ve Game Pass Bağlantısı",
          "paragraphs": [
            "VALORANT’a yeni bir ajan eklendiğinde ilk 28 gün boyunca bu ajan Kingdom Kredisi ile satın alınamaz; bunun yerine otomatik olarak Ajan Alım Etkinliği (Agent Recruitment Event) başlar. Bu 28 günlük pencerede tüm oyun modlarından, günlük kontrol noktalarından ve özellikle yüksek puanlı Haftalık Görevlerden toplam 200.000 XP topladığınızda yeni ajan kalıcı olarak hesabınıza eklenir.",
            "28 günlük etkinlik süresi içinde 200.000 XP’ye ulaşamazsanız endişelenmenize gerek yoktur; etkinlik sona erdiği gün ajan otomatik olarak standart 8.000 Kingdom Kredisi havuzuna düşer. Eğer aktif bir PC Game Pass veya Xbox Game Pass Ultimate aboneliğiniz varsa Riot hesabınızı Xbox profilinize bağlayarak 28 gün beklemeden hem yeni ajanı hem de tüm eski ajanları anında açabilir, ayrıca tüm maçlardan +%20 kalıcı XP bonusu elde edebilirsiniz."
          ],
          "callout": {
            "type": "tip",
            "title": "Yeni Ajan Çıkmadan Önce Haftalık Görevleri Planlayın",
            "message": "Yeni ajan yamasından hemen önce gelen haftalık görevleri bitirmeden yamayı beklemek veya ilk hafta günlük 4 kontrol noktasını aksatmamak, 200.000 XP hedefine yaklaşık 12–15 gün içinde rahatça ulaşmanızı sağlar."
          },
          "steps": [
            {
              "title": "Ajanlar Menüsünden Kilitli Ajanı Seçin",
              "description": "Oyun lobisindeki üst menüden Ajanlar (Agents) sekmesine girin, açmak istediğiniz kilitli ajana tıklayın ve sağ alttaki Aç (Unlock) butonuna basın."
            },
            {
              "title": "Ödeme Yöntemi Olarak 8.000 KC veya 1.000 VP Seçin",
              "description": "Hesabınızda en az 8.000 Kingdom Kredisi biriktiyse sol seçenekle ücretsiz ve kalıcı olarak ajanı açın; yeni eklenen bir ajansa 28 günlük etkinlik çubuğundan kalan XP’nizi takip edin."
            },
            {
              "title": "Xbox Game Pass İçin Riot Hesabını Bağlayın",
              "description": "PC Game Pass aboneliğiniz varsa Xbox uygulamasından VALORANT sayfasına girip Riot hesabınızı bağlayın; istemciyi yeniden başlattığınızda tüm ajanlar ve +%20 XP bonusu otomatik aktif olur."
            }
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Kingdom Kredisi (KC) parayla veya VP ile satın alınabilir mi?",
        "answer": "Hayır. Kingdom Kredisi mağazadan parayla veya VP ile alınamaz; yalnızca maç oynayarak ve günlük kontrol noktalarını tamamlayarak kazanılır. Beklemeden ajan açmak isterseniz doğrudan 1.000 VP kullanabilirsiniz."
      },
      {
        "question": "10.000 Kingdom Kredisi sınırına ulaşırsam fazla krediler saklanır mı?",
        "answer": "Hayır, 10.000 KC kesin üst sınırdır. Bakiyeniz doluyken oynadığınız maçlardan gelen KC’ler sonradan eklenmez ve kalıcı olarak kaybolur; 8.000 KC’ye ulaştığınızda yeni ajan veya aksesuar açmanız önerilir."
      },
      {
        "question": "Xbox Game Pass aboneliğim biterse açılan ajanlar silinir mi?",
        "answer": "Game Pass bağlantısı ajanları abonelik aktif olduğu sürece kullanıma açar. Aboneliğiniz sona erdiğinde daha önce KC/XP/VP ile kalıcı açmadığınız ajanlar tekrar kilitlenir; ancak kazandığınız maç XP’leri ve ajan ekipmanı ilerlemeniz korunur."
      },
      {
        "question": "Yeni başlayan biri ilk olarak hangi ajanları açmalı?",
        "answer": "Başlangıçta verilen 5 ajanın yanına takım eksiklerini kapatmak için Gözcü olarak Killjoy veya Cypher, Kontrol Uzmanı olarak Omen veya Clove, Öncü olarak Gekko ve Düellocu olarak Reyna/Raze açmak en dengeli başlangıcı sağlar."
      },
      {
        "question": "Yeni çıkan ajanı 8.000 Kingdom Kredisi ile neden hemen alamıyorum?",
        "answer": "Riot Games yeni eklenen ajanları ilk 28 gün boyunca yalnızca Ajan Alım Etkinliği (200.000 XP), 1.000 VP veya Xbox Game Pass ile erişilebilir kılar. 28. günün bitiminde 8.000 KC seçeneği otomatik olarak açılır."
      }
    ]
  },
  {
    "id": "bilgirotasi-ek-csgo-rutbeler",
    "slug": "csgo-rutbeler",
    "title": "CS2 ve CS:GO Rütbeleri (Rank Sıralaması): Seçkin (Premier) CS Derecesi ve Rekabetçi Ranklar",
    "description": "Counter-Strike 2’deki harita bazlı 18 rekabetçi rütbe (Gümüş’ten Dünyaca Seçkin’e) ve Premier modundaki renkli CS Derecesi (ELO) tablosu.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2027-01-01",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "CS2",
      "CS:GO Rütbeleri",
      "Rank Sıralaması",
      "Premier Modu",
      "FPS Oyunları"
    ],
    "sources": [
      {
        "title": "CS2Central: Premier açma şartları, sezonlar ve harita seçimi (İngilizce, 27 Aralık 2026)",
        "url": "https://cs2central.gg/blog/cs2-premier-rank-up-guide/"
      },
      {
        "title": "GamePro: CS Rating renkleri ve Premier kuralları (İngilizce, 25 Aralık 2026)",
        "url": "https://gamepro.gg/en/guides/premier-cs-rating/"
      },
      {
        "title": "DOR: Valve belgelerine göre Premier şartları (İngilizce, 8 Eylül 2026)",
        "url": "https://clip.dor.gg/en/blog/cs2-premier-requirements"
      }
    ],
    "content": {
      "lead": "Counter-Strike 2 (CS2) ile birlikte oyunun dereceli yapısı iki bağımsız sisteme ayrılmıştır: Birincisi aktif turnuva harita havuzunda oynanan ve doğrudan sayısal ELO puanı gösteren Seçkin (Premier) CS Derecesi; ikincisi ise Mirage, Dust II veya Inferno gibi her harita için ayrı ayrı hesaplanan 18 kademeli klasik Rekabetçi rütbe sistemidir.",
      "sections": [
        {
          "id": "cs2-premier-cs-derecesi-renk-kademeleri",
          "heading": "1. CS2 Seçkin (Premier) CS Derecesi Renk Kademeleri Tablosu (0 – 30.000+)",
          "paragraphs": [
            "Seçkin (Premier) modu, Counter-Strike 2’nin ana rekabetçi merdivenidir ve hem bölgesel hem de küresel liderlik tablolarına bağlıdır. İlk 10 galibiyetin ardından hesabınıza 1.000 ile 30.000+ arasında bir CS Derecesi (CS Rating) atanır. Her maçın başında kazanacağınız veya kaybedeceğiniz puan gösterilir. 22 Eylül 2026 güncellemesinden beri Premier’de harita yasaklama yok: takımlar toplam dört harita seçiyor, oyun bunlardan birini rastgele belirliyor. Ayrıca her 5.000 puan sınırında (4.999, 9.999, 14.999 gibi) bir üst renge geçmek veya alt renge düşmemek için tek maçlık Terfi/Düşme baraj maçı oynanır."
          ],
          "table": {
            "caption": "CS2 Premier CS Derecesi renk kademeleri",
            "headers": ["CS Derecesi (Puan)", "Kademe Rengi"],
            "rows": [["0 – 4.999", "Gri"], ["5.000 – 9.999", "Açık Mavi"], ["10.000 – 14.999", "Mavi"], ["15.000 – 19.999", "Mor"], ["20.000 – 24.999", "Pembe"], ["25.000 – 29.999", "Kırmızı"], ["30.000 ve üzeri", "Altın"]]
          }
        },
        {
          "id": "harita-bazli-18-rekabetci-rutbe-tablosu",
          "heading": "2. Harita Bazlı 18 Klasik Rekabetçi Rütbe Sıralaması (Düşükten Yükseğe)",
          "paragraphs": [
            "Klasik Rekabetçi (Competitive) modda seçtiğiniz her haritanın rütbesi birbirinden bağımsızdır. Örneğin Dust II’de Efsanevi Kartal olurken, az oynadığınız Nuke veya Ancient haritasında Altın Nova II rütbesinde kalabilirsiniz. Bu yapı, oyuncuların yeni haritaları ana rütbelerini kaybetme korkusu olmadan öğrenmesini amaçlar."
          ],
          "table": {
            "caption": "CS2 / CS:GO 18 Klasik Rekabetçi Rütbesi Tam Sıralaması",
            "headers": [
              "Sıra",
              "Ana Grup",
              "Türkçe Rütbe Adı",
              "İngilizce Adı / Kısaltma"
            ],
            "rows": [
              [
                "1 – 4",
                "Gümüş",
                "Gümüş I, Gümüş II, Gümüş III, Gümüş IV",
                "Silver I – Silver IV (S1–S4)"
              ],
              [
                "5 – 6",
                "Gümüş (Üst)",
                "Seçkin Gümüş, Usta Seçkin Gümüş",
                "Silver Elite (SE), Silver Elite Master (SEM)"
              ],
              [
                "7 – 10",
                "Altın Nova",
                "Altın Nova I, II, III ve Usta Altın Nova",
                "Gold Nova I–III (GN1–GN3), Gold Nova Master (GNM)"
              ],
              [
                "11 – 12",
                "Usta Muhafız",
                "Usta Muhafız I, Usta Muhafız II",
                "Master Guardian I (MG1), Master Guardian II (MG2)"
              ],
              [
                "13 – 14",
                "Muhafız (Üst)",
                "Seçkin Usta Muhafız (Çift Keleş), Güzide Usta Muhafız (Şerif)",
                "Master Guardian Elite (MGE), Distinguished Master Guardian (DMG)"
              ],
              [
                "15 – 16",
                "Kartal",
                "Efsanevi Kartal, Usta Efsanevi Kartal",
                "Legendary Eagle (LE), Legendary Eagle Master (LEM)"
              ],
              [
                "17 – 18",
                "Zirve",
                "Birinci Sınıf Üstün Usta, Dünyaca Seçkin",
                "Supreme Master First Class (SMFC), The Global Elite (GE)"
              ]
            ]
          }
        },
        {
          "id": "dereceli-acma-ve-rank-dusme-mantigi",
          "heading": "3. Dereceli Açma Şartları, Puan Değişimi ve Derecenin Gizlenmesi",
          "paragraphs": [
            "Hem Seçkin (Premier) hem de klasik Rekabetçi rütbelerini açabilmenin ilk zorunlu koşulu Prime (Seçkin) hesap statüsüne sahip olmaktır. Prime olmayan ücretsiz hesaplar rekabetçi maç oynayabilse de rütbe, CS Derecesi ve haftalık kasa/skin düşürme hakkı kazanamaz.",
            "Premier modunun kilidini açmak için ayrıca Profil Seviyesi 10’a ulaşmanız ve ardından 10 yerleştirme galibiyeti almanız gerekir. Klasik Rekabetçi modda ise harita başına rütbe açma eşiği CS2 güncellemeleriyle 2 galibiyete indirilmiştir; böylece her haritada kısa sürede yerleştirme tamamlanır."
          ],
          "bullets": [
            "Puan Değişimi: Kazanılacak ve kaybedilecek puan maçtan maça değişir. Valve hesaplama formülünü açıklamadığı için internetteki sabit “seri bonusu” rakamlarına güvenmeyin.",
            "Maç Terk Etme: Maçı bırakmak, AFK kalmak veya çok sayıda oyuncuyu atmak geçici bekleme cezasına yol açar. Ceza 30 dakikadan başlar ve tekrarlandıkça 2 saat, 24 saat ve 1 haftaya çıkar.",
            "İnaktiflik: Bir süre Premier oynamazsanız dereceniz gizlenir. Oyuncu kaynaklarına göre bu süre yüksek puanlarda yaklaşık 8 gün, daha düşük puanlarda 2 hafta civarındadır. Bir maç kazandığınızda dereceniz yeniden görünür; eskisinden farklı bir puanla dönebilir.",
            "Sezon Madalyası: Beşinci Premier sezonu 11 Ocak 2027’de bitiyor. Madalya için sezon içinde en az 25 galibiyet, iyi durumda bir hesap ve görünür bir derece gerekiyor. Madalyanın rengini sezonda ulaştığınız en yüksek derece belirler. Yeni sezonda dereceniz yeniden 10 galibiyetle açılır."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "CS2’de neden Mirage haritasındaki rütbem Dust II’de görünmüyor?",
        "answer": "CS2’de klasik Rekabetçi mod rütbeleri tamamen harita bazlıdır. Mirage, Dust II, Inferno ve diğer tüm haritaların rütbeleri birbirinden bağımsız hesaplanır. Tüm haritaları kapsayan tek bir sıralama için Seçkin (Premier) modu oynanır."
      },
      {
        "question": "Ücretsiz CS2 hesabıyla Premier veya rütbe açabilir miyim?",
        "answer": "Hayır. CS Derecesi (Premier), harita bazlı Rekabetçi rütbeler ve haftalık ödül düşürme sistemi yalnızca Steam üzerinden Prime (Seçkin) yükseltmesine sahip hesaplarda aktiftir."
      },
      {
        "question": "Premier modunda 9.999 veya 14.999 puanda neden puanım kilitleniyor?",
        "answer": "Her 5.000 puanlık renk geçişinde (4.999, 9.999, 14.999 vb.) puanınız tam sınırda durur ve bir sonraki maç resmi Terfi (Promotion) maçı olur. Bu maçı kazanırsanız yeni renk kademesine geçersiniz."
      },
      {
        "question": "Uzun süre CS2 oynamazsam rütbem tamamen sıfırlanır mı?",
        "answer": "Rütbeniz tamamen silinmez, yalnızca gizlenir. Tekrar görünür hâle getirmek için 1 maç kazanmanız yeterlidir; ancak puanınız eskisinden farklı görünebilir."
      },
      {
        "question": "Premier maçında bireysel skor (KDA) puan artışını etkiler mi?",
        "answer": "Hayır. Maç başında ekranda görünen kazanma/kaybetme puanı maç sonucuna göre işlenir; 30 skor da alsanız 10 skor da alsanız maçı kazandığınızda önceden gösterilen puanı alırsınız."
      }
    ]
  },
  {
    "id": "bilgirotasi-ek-csgo-sistem",
    "slug": "csgo-sistem",
    "title": "Counter-Strike 2 (CS2) Sistem Gereksinimleri: Kaç GB RAM, Ekran Kartı ve SSD İster?",
    "description": "Source 2 motorlu Counter-Strike 2 için minimum ve 144+ FPS önerilen PC sistem gereksinimleri, DirectX 11 / Shader Model 5.0 şartı ve depolama boyutu.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2026-12-06",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1595225476474-87563907a212?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "CS2",
      "Sistem Gereksinimleri",
      "PC Donanım",
      "FPS Oyunları"
    ],
    "content": {
      "lead": "CS:GO’nun yerini alan Counter-Strike 2 (CS2), tamamen yenilenen Source 2 oyun motoru sayesinde fizik tabanlı ışıklandırma, gerçek zamanlı gölgeler, yansımalı su efektleri ve dinamik hacimsel duman (volumetric smoke) sistemine geçmiştir. Bu görsel ve teknik sıçrama, CS2’nin eski CS:GO bilgisayarlarına kıyasla çok daha dengeli bir işlemci, DirectX 11 uyumlu ekran kartı, çift kanal RAM ve SSD talep etmesine neden olmuştur.",
      "sections": [
        {
          "id": "cs2-donanim-karsilastirma-tablosu",
          "heading": "1. CS2 Minimum, 1080p 144 FPS ve 240+ FPS Rekabetçi Donanım Tablosu",
          "paragraphs": [
            "Valve’ın Steam mağazasında yayınladığı resmi minimum gereksinimler yalnızca oyunun açılmasını hedefler; duman, molotof ve 5v5 çatışma anlarında ani takılma yaşamamak için monitör yenileme hızınıza (60 Hz, 144 Hz veya 240+ Hz) uygun kademeyi baz almanız gerekir."
          ],
          "table": {
            "caption": "Counter-Strike 2 (CS2) 3 Kademeli PC Donanım ve Performans Tablosu",
            "headers": [
              "Bileşen",
              "Minimum (Giriş / 60 FPS)",
              "1080p 144 FPS (Rekabetçi Önerilen)",
              "240+ FPS (Espor / Yüksek Hz)"
            ],
            "rows": [
              [
                "İşlemci (CPU)",
                "Intel Core i5-750 (4 izlek) / AMD FX-6300",
                "Intel Core i5-12400F / AMD Ryzen 5 5600",
                "AMD Ryzen 7 7800X3D–9800X3D / Intel Core i5-14600K–i7-14700K"
              ],
              [
                "Ekran Kartı (GPU)",
                "DirectX 11 & Shader Model 5.0 (GTX 960 / RX 460 — min. 1–2 GB VRAM)",
                "NVIDIA GTX 1660 Super / RTX 3060 / AMD RX 6600 (6–8 GB VRAM)",
                "NVIDIA RTX 4060 Ti / RTX 4070 / AMD RX 7700 XT+ (8–12 GB VRAM)"
              ],
              [
                "Bellek (RAM)",
                "8 GB RAM",
                "16 GB (2x8 GB) Çift Kanal DDR4/DDR5",
                "32 GB (2x16 GB) Çift Kanal DDR5 (6000 MHz)"
              ],
              [
                "Depolama",
                "85 GB boş alan (SATA SSD önerilir)",
                "85+ GB NVMe M.2 SSD",
                "85+ GB PCIe 4.0 NVMe M.2 SSD"
              ],
              [
                "İşletim Sistemi",
                "Windows 10 64-bit / Ubuntu 20.04+ (macOS desteklenmez)",
                "Windows 10 / 11 64-bit güncel sürücü",
                "Windows 11 64-bit + NVIDIA Reflex Etkin"
              ],
              [
                "Hedef Ayar ve FPS",
                "720p–1080p Düşük ayarlar (60–90 FPS)",
                "1080p veya 1280x960 (4:3) Düşük-Orta (160–250 FPS)",
                "1080p / 4:3 Rekabetçi ayarlar (320–550+ FPS, stabil %1 Low)"
              ]
            ]
          }
        },
        {
          "id": "source-2-gpu-cpu-dengesi",
          "heading": "2. Source 2 Motorunda GPU ve CPU Dengesi: Neden Ekran Kartı Artık Daha Kritik?",
          "paragraphs": [
            "Eski CS:GO neredeyse bütünüyle işlemcinin tek çekirdek hızına yaslanıyor, giriş seviyesi bir ekran kartıyla dahi 200+ FPS verebiliyordu. Counter-Strike 2’deki Source 2 motoru ise özellikle mermiyle delinen hacimsel duman bulutları, Ancient ve Anubis haritalarındaki dinamik su dalgalanmaları, patlama parçacıkları ve küresel dinamik gölgeler nedeniyle ekran kartı (GPU) yükünü ciddi oranda artırdı.",
            "Yine de 144 Hz ve özellikle 240–360 Hz monitörlerde akıcılığı belirleyen asıl metrik ortalama FPS değil, %1 Low FPS (en sert çatışma anındaki dip kare hızı) değeridir. 5v5 bomba bölgesi girişinde aynı anda iki duman, bir molotof ve flaş patladığında işlemcinin L3 önbellek kapasitesi (örneğin AMD Ryzen X3D işlemciler) ve yüksek tek çekirdek performansı, kare hızının 144 FPS altına çakılmasını engeller."
          ],
          "callout": {
            "type": "warning",
            "title": "macOS ve 32-Bit / DirectX 9 Sistem Desteği Sona Erdi",
            "message": "Valve, Counter-Strike 2 ile birlikte 32-bit işletim sistemleri, DirectX 9 eski ekran kartları ve macOS (Intel/Apple Silicon) yerel desteğini resmen sonlandırmıştır. Oyunu sorunsuz çalıştırmak için 64-bit Windows veya Linux ve mutlaka DirectX 11 / Shader Model 5.0 destekli bir ekran kartı gerekir."
          }
        },
        {
          "id": "ssd-ve-16-gb-dual-channel-ram-etkisi",
          "heading": "3. SSD ve 16 GB Çift Kanal (Dual-Channel) RAM’in Takılmalara Etkisi",
          "paragraphs": [
            "Pek çok oyuncu 16 GB RAM’i olmasına rağmen çatışma ortasında anlık donmalar (micro-stutter) yaşadığından şikâyet eder. Bunun en yaygın donanımsal sebebi belleğin 2x8 GB çift kanal (dual-channel) yerine tek modül 1x16 GB olarak takılmış olması veya BIOS üzerinden XMP/EXPO bellek profilinin açılmamış olmasıdır. Çift kanal RAM bellek bant genişliğini ikiye katlayarak CS2’de hem ortalama FPS’i %15–25 yükseltir hem de silah ateşlerken oluşan ani kare zamanı (frame-time) sıçramalarını giderir.",
            "Depolama tarafında ise CS2 kurulumu güncellemeler ve atölye haritalarıyla birlikte 40–60 GB aktif boyut kaplasa da yamalar için en az 85 GB boş alan bırakılması şarttır. Oyunu mekanik sabit disk (HDD) yerine SATA veya NVMe SSD üzerine kurmak yalnızca harita yükleme sürelerini yarı yarıya düşürmekle kalmaz; Source 2’nin arka planda derlediği gölgelendirici (shader) önbelleğinin anlık disk darboğazı yaratmasını da önler."
          ],
          "bullets": [
            "Dinamik Gölgeler (Tümü / All): Rekabetçi avantaj için kesinlikle Tümü ayarında bırakılmalıdır; duvar köşesinden önce düşen rakip gölgesini görmenizi sağlar.",
            "Parçacık Detayı ve Model/Doku Detayı (Düşük): Molotof ve duman içindeki ani FPS düşüşlerini en çok azaltan ayarlardır; rekabetçi görünürlük kaybı yaşatmaz.",
            "Kenar Yumuşatma (MSAA 2x veya 4x): Uzak mesafedeki rakiplerin pikselleşmesini önler; ekran kartı %95+ kullanıma ulaşmıyorsa 2x MSAA ideal dengedir.",
            "NVIDIA Reflex Düşük Gecikme (Etkin veya Etkin + Takviye): Fare tıklaması ile ekrandaki tepki arasındaki sistem gecikmesini (input lag) ölçülebilir biçimde düşürür.",
            "FidelityFX Super Resolution (FSR): Görüntüyü ölçekleyip bulanıklaştırdığı için orta/üst seviye ekran kartlarında Devre Dışı (En Yüksek Kalite) bırakılmalı, yalnızca çok zayıf GPU’larda Kalite modunda kullanılmalıdır."
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Counter-Strike 2 (CS2) bilgisayarda kaç GB yer kaplar?",
        "answer": "CS2’nin temel kurulumu yaklaşık 40–50 GB civarındadır; ancak büyük güncellemeler, harita önbelleği ve topluluk/atölye haritaları için SSD üzerinde en az 85 GB boş alan bulundurmanız gerekir."
      },
      {
        "question": "8 GB RAM ile CS2 akıcı oynanır mı?",
        "answer": "8 GB RAM oyunu açmak için minimum sınırı karşılar ancak Windows, Discord ve tarayıcı arka planda çalışırken bellek hızla dolar ve çatışma anlarında ani takılmalar (stutter) oluşur. Stabil 144+ FPS için 16 GB (2x8 GB) çift kanal RAM şiddetle önerilir."
      },
      {
        "question": "Eski CS:GO açan dizüstü bilgisayarım CS2’yi açar mı?",
        "answer": "Ekran kartınız DirectX 11 ile Shader Model 5.0 destekliyorsa ve en az 8 GB RAM’iniz varsa oyun açılır. Ancak dahili (onboard) eski grafik yongalarında 60+ FPS yakalamak için çözünürlüğü 1280x960 veya 1024x768 (4:3) ve tüm detayları Düşük seviyesine almanız gerekir."
      },
      {
        "question": "CS2’de ekran kartım mı yoksa işlemcim mi daha önemli?",
        "answer": "Her ikisinin dengesi gerekir: 1080p yüksek ayarlarda ekran kartı (GPU) belirleyici olurken, 1280x960 düşük rekabetçi ayarlarda 240+ FPS ve yüksek %1 Low FPS için güçlü tek çekirdek ve geniş L3 önbellekli bir işlemci (CPU) öne çıkar."
      },
      {
        "question": "CS2 HDD üzerine kurulursa FPS düşer mi?",
        "answer": "HDD doğrudan ortalama FPS’i çok düşürmese de harita yükleme sürelerini ciddi biçimde uzatır ve maç başında gölgelendirici/doku okunurken ani donmalara yol açar. CS2’nin mutlaka SSD’ye kurulması önerilir."
      }
    ]
  },
  {
    "id": "bilgirotasi-ek-smurf-anlami",
    "slug": "smurf-anlami",
    "title": "Oyunlarda Smurf Hesap Ne Demek? Valorant, LoL ve CS2 Smurf Anlamı ve Kuralları",
    "description": "Oyunlarda smurf ne anlama gelir? Valorant, League of Legends ve CS2'de smurf hesap açmanın kuralları, MMR eşleştirmesi ve yasaklanma riskleri.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2027-01-01",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1563191911-e65f8655ebf9?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Oyun Terimleri",
      "smurf hesap ne demek",
      "smurf ne demek",
      "Smurf Hesap",
      "Rekabetçi Oyunlar",
      "MMR"
    ],
    "sources": [
      {
        "title": "Riot Games: Topluluk Sözleşmesi, alternatif hesaplar (İngilizce)",
        "url": "https://www.riotgames.com/en/community-pact"
      },
      {
        "title": "VALORANT: Hesap kastırma ve smurf önlemleri (İngilizce, 14 Temmuz 2026)",
        "url": "https://playvalorant.com/en-us/news/announcements/playing-fair-anti-boosting-and-other-smurfing-countermeasures"
      },
      {
        "title": "VALORANT: Smurf tespit sistemi (İngilizce)",
        "url": "https://playvalorant.com/en-us/news/dev/valorant-systems-health-series-smurf-detection/"
      },
      {
        "title": "PC Gamer: Valve 90.000 Dota 2 smurf hesabını kapattı (İngilizce)",
        "url": "https://www.pcgamer.com/valve-banned-90000-smurf-accounts-from-dota-2then-got-the-main-accounts-too"
      },
      {
        "title": "Game Rant: Smurf teriminin Warcraft II kökeni (İngilizce)",
        "url": "https://gamerant.com/multiplayer-video-game-smurfing-account-competitive-warcraft-2-history/"
      }
    ],
    "content": {
      "lead": "Çevrim içi rekabetçi oyunlarda (VALORANT, League of Legends, CS2 ve Dota 2) sıkça karşımıza çıkan smurf hesap; üst liglerde (örneğin Elmas, Yücelik, Ölümsüzlük veya 20.000+ CS Derecesi) oynayan deneyimli bir oyuncunun, kendi gerçek seviyesinin çok altındaki düşük rütbeli veya yeni başlayan oyuncularla eşleşmek için açtığı yeni veya düşük dereceli ikincil hesaptır.",
      "sections": [
        {
          "id": "smurf-kelimesinin-kokeni-ve-neden-acilir",
          "heading": "1. Smurf Hesap Ne Demek? Terimin Kökeni ve Oyuncular Neden Smurf Açar?",
          "paragraphs": [
            "Smurf kelimesinin oyun tarihindeki kökeni 1996 yılına ve Warcraft II dönemine dayanır. Dönemin en ünlü iki oyuncusu olan Geoff Frazier (Shlonglor) ve Greg Boyko (Warp), gerçek kullanıcı adlarıyla lobiye girdiklerinde rakipler maçı hemen terk ettiği için kimliklerini gizleyip PapaSmurf (Şirin Baba) ve Smurfette (Şirine) adlarıyla iki yeni hesap açtılar. Kısa sürede bu yöntem tüm çevrim içi oyunlarda gizli üst düzey oyuncu anlamında yerleşti.",
            "Günümüzde oyuncuların düşük ligde hesap açmasının birkaç farklı nedeni vardır: Ana hesaplarındaki rütbe farkı yüzünden daha düşük ligdeki arkadaşlarıyla dereceli girememek, yeni bir rol veya şampiyonu ana ligde puan kaybetmeden denemek, uzun eşleştirme (queue) sürelerinden kaçmak ya da ne yazık ki daha zayıf rakiplere karşı tek taraflı yüksek skor alıp ego/içerik üretmek. Bu motivasyonların bazıları zararsız görünse de rekabetçi eşleştirme dengesini bozduğu için geliştiriciler tarafından yakından izlenir."
          ]
        },
        {
          "id": "smurf-boosting-alt-hesap-farki-tablosu",
          "heading": "2. Smurf, Alt Hesap (Yan Hesap), Boosting ve Deranking Farkı Tablosu",
          "paragraphs": [
            "Oyun topluluğunda smurf kavramı çoğu zaman alt hesap (yan hesap) veya boosting (hesap kastırma) ile birbirine karıştırılır. Oysa oyun geliştiricilerinin kural ihlali ve yaptırım dereceleri bu kavramlar arasında keskin biçimde ayrılır:"
          ],
          "table": {
            "caption": "Smurf, Alt Hesap, Boosting, Deranking ve Hesap Satın Alma Karşılaştırması",
            "headers": [
              "Kavram",
              "Ne Anlama Gelir?",
              "Riot / Valve Kural Durumu",
              "Ceza / Ban Riski",
              "Maç Dengesine Etkisi"
            ],
            "rows": [
              [
                "Smurf Hesap",
                "Üst lig oyuncusunun alt liglerde rakipleri domine etmek için düşük dereceli hesapta oynaması",
                "Dota 2’de yasak; Riot da smurf yapmayı rütbe manipülasyonu sayıyor",
                "Orta – Yüksek (hesap kapatma, askıya alma veya rütbenin geri alınması)",
                "Alt lig maçlarını tek taraflı bozar, yeni oyuncuları soğutur"
              ],
              [
                "Alt Hesap (Yan Hesap)",
                "Kendi emeğiyle sıfırdan açılan, farklı rol/ajan denemek için dürüstçe oynanan ikinci hesap",
                "LoL ve VALORANT’ta tekil olarak yasak değildir",
                "Çok Düşük (satın alma veya kasıtlı yenilgi yoksa)",
                "Kısa sürede gerçek MMR’ına çıkarsa dengeyi az etkiler"
              ],
              [
                "Boosting (Elo Boost)",
                "Hesabın yüksek ligdeki başka birine verilmesi veya smurf eşliğinde yapay rütbe kastırılması",
                "Tüm oyunların Hizmet Koşullarına kesinlikle aykırı",
                "Yüksek (askıya alma, rütbe ve ödüllerin geri alınması; ağır ve tekrarlanan ihlalde kalıcı ban)",
                "Hem çıkarken alt ligleri hem sonrasında üst ligleri bozar"
              ],
              [
                "Deranking (Kasten Düşme)",
                "Düşük lige inmek veya orada kalmak için bilerek maç kaybetme, sabotaj veya AFK kalma",
                "Tüm rekabetçi oyunlarda ağır davranış ihlali",
                "Çok Yüksek (Süreli uzaklaştırma -> kalıcı ban)",
                "Kendi takımının 4 oyuncusunun emeğini doğrudan yok eder"
              ],
              [
                "Satın Alınmış / Bot Hesap",
                "Üçüncü taraftan hazır 30. seviye LoL veya 20. seviye VALORANT hesabı satın almak",
                "Riot ve Steam sözleşmelerine doğrudan aykırı",
                "Yüksek (hesabın kapatılması)",
                "Smurf ekosistemini ve hesap hırsızlığını besler"
              ]
            ]
          }
        },
        {
          "id": "mmr-tespit-mekanizmasi-ve-riot-valve-politikalari",
          "heading": "3. MMR Tespit Mekanizması ve Riot Games / Valve Smurf Politikaları",
          "paragraphs": [
            "Modern rekabetçi oyunlar oyuncuları yalnızca profillerinde görünen rütbeye (Gümüş, Altın, Platin) göre eşleştirmez; arka planda çalışan gizli bir MMR (Matchmaking Rating — Eşleştirme Derecesi) algoritması vardır. Yeni bir hesap rakiplerine göre çok üstün performans gösterdiğinde bu gizli derece hızla yükselir ve hesap daha güçlü rakiplerle eşleşmeye başlar. Oyun şirketleri hangi verileri kullandıklarını ayrıntılı açıklamıyor."
          ],
          "bullets": [
            "VALORANT: Riot, 2022’de duyurduğu otomatik tespit sistemiyle smurf hesapların gizli derecesini (MMR) hızla gerçek seviyeye çektiğini ve yeni smurf hesapların doğru seviyeye 2–3 kat hızlı ulaştığını açıkladı. Temmuz 2026’daki 13.01 yamasıyla hesap kastırma ve maç ayarlama tespitleri de güçlendirildi. Farklı rütbelerden arkadaşlarla beş kişilik grup kurmak ise serbest.",
            "League of Legends: Aynı Topluluk Sözleşmesi geçerlidir. Birden fazla hesaba sahip olmak tek başına ihlal değildir; rekabet avantajı sağlamak, cezadan kaçmak veya başkalarının oyununu bozmak için kullanmak ihlaldir. Hesap alıp satmak ve devretmek Hizmet Koşulları’na aykırıdır.",
            "Valve (Dota 2 ve CS2): Valve, Eylül 2023’te 90.000 Dota 2 smurf hesabını kapattığını ve bunları ana hesaplarla eşleştirdiğini duyurdu. Ana hesaplara da davranış puanı düşürmeden kalıcı kısıtlamaya kadar yaptırım uygulanabileceğini belirtti. Bu duyuru Dota 2 içindir; CS2 için benzer bir smurf yasağı duyurusuna rastlamadık."
          ],
          "callout": {
            "type": "warning",
            "title": "Hesap Satın Alma, Paylaşma ve Deranking Yasak",
            "message": "Riot, kendi açtığınız ve kendiniz geliştirdiğiniz yan hesapta normal biçimde oynamaya izin veriyor. Hesap satın almak, paylaşmak, başkasına kastırmak veya bilerek rütbe düşürmek ise yasak. Yaptırım, ihlalin ağırlığına göre askıya almadan kalıcı bana kadar değişiyor."
          }
        },
        {
          "id": "smurfe-karsi-oyun-ici-stratejiler",
          "heading": "4. Karşı Takıma Smurf Geldiğinde Kazanmak İçin 4 Oyun İçi Strateji",
          "paragraphs": [
            "Karşı takımda bariz şekilde liginin üzerinde oynayan bir smurf oyuncu olduğunda maçı zihnen ilk 5 dakikada bırakmak en büyük hatadır. Smurf oyuncuların neredeyse tamamı bireysel mekaniklerine aşırı güvendikleri için agresif ve solo (takımından kopuk) oynarlar; bu alışkanlık disiplinli bir takım oyunuyla cezalandırılabilir:"
          ],
          "steps": [
            {
              "title": "1v1 Mekanik Düelloları Kesinlikle Reddedin",
              "description": "VALORANT ve CS2’de smurf oyuncuya tek tek pik vermek (dry peek) her seferinde bedava skor hediye etmektir. Her zaman bir takım arkadaşınızla aynı anda çapraz ateş (crossfire) kurun veya arkadaşınız öldüğü saniye anında takas (trade kill) alın."
            },
            {
              "title": "Yetenek ve Kitle Kontrolü (Utility / CC) Tek Hedefe Odaklayın",
              "description": "FPS oyunlarında smurf’ün tuttuğu açıyı kör edici (flash), sersemletme veya molotof ile bozup pozisyonunu bozun. LoL’de ise işaretlemeli kitle kontrol (point-and-click CC) yeteneklerini smurf taşıyıcıya saklayarak takım savaşında hareket alanını kapatın."
            },
            {
              "title": "Zayıf Bölgeye ve Çapraz Harita Görevlerine Yüklenin",
              "description": "Smurf oyuncu genellikle haritanın tek bir koridorunda veya tek bir bomba bölgesinde baskı kurar. Onunla kafa kafaya çarpışmak yerine haritanın diğer ucundaki zayıf noktaya hızlı takım baskını yapıp sayısal üstünlükle tur veya kule alın."
            },
            {
              "title": "Mental Disiplini Koruyun ve İhlalleri Raporlayın",
              "description": "Sohbette smurf ile tartışmak yalnızca kendi takımınızın odaklanmasını bozar. Karşıdaki oyuncu ayrıca hile, hakaret veya kasıtlı rank düşme davranışı sergiliyorsa maç sonunda oyun içi rapor sisteminden bildirin."
            }
          ]
        }
      ]
    },
    "faqs": [
      {
        "question": "Smurf hesap açmak ban sebebi mi?",
        "answer": "Oyundan oyuna değişir: Dota 2’de smurf hesap açmak yasaktır ve hesabın kapatılmasına yol açar. VALORANT ve League of Legends’ta kendi elinizle sıfırdan ikinci bir hesap açıp dürüstçe oynamak tek başına ban sebebi değildir; ancak hesap satın almak, hesap paylaşımı (boosting) veya bilerek maç kaybetmek (deranking) yasaktır ve hesabın askıya alınmasına ya da kapatılmasına yol açabilir."
      },
      {
        "question": "Smurf hesap ile yan hesap (alt account) arasındaki fark nedir?",
        "answer": "Yan hesap (alt account), yeni bir rol veya karakter öğrenmek için açılan ve normal şekilde kazanmaya çalışılarak kısa sürede gerçek rütbesine çıkan ikinci hesaptır. Smurf hesap ise deneyimli oyuncunun bilinçli olarak düşük ligde kalıp zayıf rakipleri ezmek amacıyla kullandığı hesaptır."
      },
      {
        "question": "VALORANT veya LoL bir hesabın smurf olduğunu nasıl tespit eder?",
        "answer": "Riot, oyuncular sistemi aşmasın diye ayrıntıları açıklamıyor. Bilinen, sistemin smurf olduğunu düşündüğü hesabın gizli eşleştirme derecesini (MMR) hızla oyuncunun gerçek seviyesine yaklaştırdığıdır."
      },
      {
        "question": "İnternetten satın alınan 30. seviye LoL veya 20. seviye VALORANT hesapları neden banlanır?",
        "answer": "Hesap satın almak, satmak ve devretmek Riot Games Hizmet Koşulları’na aykırıdır. Tespit edilen hesap kapatılabilir; ödediğiniz parayı da geri alamayabilirsiniz."
      },
      {
        "question": "Karşı takıma smurf geldiğinde maçı çevirmek gerçekten mümkün mü?",
        "answer": "Evet. Smurf oyuncular genellikle aşırı özgüvenle takımlarından bağımsız agresif oynarlar. Bire bir düello vermemek, takım arkadaşlarıyla çiftli pik/takas (trade) oynamak, utility ve kitle kontrolü ona saklamak ve zayıf bölgeye baskı kurmak maçı kazanmanın en tutarlı yoludur."
      }
    ]
  },
  {
    "id": "bilgirotasi-ek-teemo-counter",
    "slug": "teemo-counter",
    "title": "League of Legends Teemo Counter: Teemo’ya Karşı Güçlü Şampiyonlar, Eşyalar ve Koridor Rehberi",
    "description": "LoL üst koridorda Teemo’ya karşı kazanmanın yolları: İkinci Şans rünü, Doran’ın Kalkanı, Kâhin Merceği kullanımı ve Teemo’yu ezebilen şampiyonlar.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2027-01-01",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "League of Legends",
      "Teemo",
      "LoL Rehberi",
      "Üst Koridor"
    ],
    "sources": [
      {
        "title": "League of Legends Wiki: Teemo (İngilizce)",
        "url": "https://wiki.leagueoflegends.com/en-us/Teemo"
      },
      {
        "title": "League of Legends Wiki: Kör etme ve kitle kontrol kuralları (İngilizce)",
        "url": "https://wiki.leagueoflegends.com/en-us/Blind"
      },
      {
        "title": "League of Legends Wiki: Spectre’s Cowl (İngilizce)",
        "url": "https://wiki.leagueoflegends.com/en-us/Spectre%27s_Cowl"
      },
      {
        "title": "League of Legends Wiki: Oracle Lens (İngilizce)",
        "url": "https://wiki.leagueoflegends.com/en-us/Oracle_Lens"
      },
      {
        "title": "League of Legends Wiki: Control Ward (İngilizce)",
        "url": "https://wiki.leagueoflegends.com/en-us/Control_Ward"
      }
    ],
    "content": {
      "lead": "League of Legends’ta Üst Koridor (Top Lane) oyuncularını en çok zorlayan menzilli eşleşmelerin başında Teemo gelir. Kör Eden Dart (Q) ile normal saldırıları boşa çıkarması, Zehirli Atış (E) ile sürekli dürtmesi ve 6. seviyeden sonra haritayı Tehlikeli Tuzak (R - Mantar) ile mayınlaması pek çok yakın dövüşçüyü bunaltır. Ancak Teemo’nun kaçış atılması (dash) olmayan kırılgan yapısını bilen, doğru karşı şampiyon, rün, büyü direnci eşyası ve mercek disiplini kuran oyuncular bu koridoru tek taraflı olarak domine edebilir.",
      "sections": [
        {
          "id": "teemo-karsi-en-guclu-sampiyonlar-tablosu",
          "heading": "1. Teemo’ya Karşı En Güçlü Şampiyonlar ve Koridor Eşleşmesi Tablosu",
          "paragraphs": [
            "Teemo’yu ezmenin temel prensibi, ana hasarı normal saldırıya (auto-attack) bağımlı olmayan, doğrudan yetenek hasarı (spell damage) vuran, üzerine yapışıp kaçışını kesebilen veya kör etme etkisini yok sayan şampiyonları seçmektir. Aşağıdaki tabloda yetenekleri Teemo’nun körlüğünden az etkilenen şampiyonlar ve eşleşme planları yer almaktadır."
          ],
          "table": {
            "caption": "League of Legends Teemo Counter Şampiyonları ve Eşleşme Rehberi",
            "headers": [
              "Şampiyon",
              "Sınıf / Tip",
              "Teemo’ya Karşı Neden Güçlü?",
              "Güç Patlaması",
              "Temel Takas Planı"
            ],
            "rows": [
              [
                "Malphite",
                "Tank / Büyü Dürtme",
                "Q (Sismik Parça) kör etmeden etkilenmez ve Teemo’nun hızını çalar; pasif kalkan zehri emer",
                "Seviye 6 (R) ve ilk AP/MR bileşeni",
                "Sihirli Yıldız + Q ile dürtüp %50 canda R-E-W kombosuyla tek seferde bitirin"
              ],
              [
                "Yorick",
                "Yakın Dövüşçü / İtici",
                "W duvarı kaçış atılması olmayan Teemo’yu hapseder; hortlaklar kör etmeden etkilenmez",
                "Seviye 3–4 (4 mezar) ve Seviye 6",
                "Mezar biriktirip E tutturun, W duvarıyla hapsedip Sis’in Hanımı ile koridoru ezin"
              ],
              [
                "Aatrox",
                "Dövüşçü (Yetenek Odaklı)",
                "Tüm ana hasarı Q yeteneklerinden gelir; Teemo’nun Q kör etmesi Aatrox’un kombosunu kesemez",
                "Seviye 4 ve Seviye 6",
                "Menzil avantajıyla Q1+W tutturup Teemo’yu geri çekin, Q2-Q3 ile canını sıfırlayın"
              ],
              [
                "Mordekaiser",
                "AP Dövüşçü",
                "E+Q kombosu kör etmeyi yok sayar; Ölüm Alemi (R) Teemo’yu tüm mantarlarından ayırır",
                "Seviye 6 (R) ve Rylai / Büyü Direnci",
                "6’ya kadar sabırlı kalın, E ile çektiğiniz anda R açıp temiz arenada ezin"
              ],
              [
                "Olaf",
                "Dövüşçü",
                "Q baltaları sürekli yavaşlatır; Ragnarok (R) Teemo’nun Q kör etmesini ve mantar yavaşlatmasını tamamen siler",
                "Seviye 6 (R) ve Hayalet büyüsü",
                "Dalga kule önündeyken Q tutturup R + Hayalet ile üzerine koşun; kaçışı yoktur"
              ],
              [
                "Rumble",
                "AP Dövüşçü",
                "Alev Makinesi (Q) ve Zıpkın (E) tamamen yetenek hasarıdır; koridor itme ve 2v2 gücü çok üstündür",
                "Seviye 3–4 (Isı yönetimi)",
                "Aşırı ısınmadan Q+W kalkanıyla Teemo’nun üzerine yürüyüp koridoru kule altına itin"
              ],
              [
                "Cassiopeia / Ryze / Vladimir",
                "Menzilli Büyücü",
                "Normal saldırıya ihtiyaç duymadan yüksek büyü hasarı ve geç oyun takım savaşı üstünlüğü kurar",
                "İlk mana/AP eşyası ve orta oyun",
                "Menzil takaslarında Q/E büyüleriyle Teemo’yu koridordan düşürüp ölçeklenin"
              ]
            ]
          }
        },
        {
          "id": "run-baslangic-esyasi-ve-buyu-direnci-plani",
          "heading": "2. Maç Başlamadan Kazanmak: Rünler, Büyü Direnci ve Tarayıcı Mercek",
          "paragraphs": [
            "Yakın dövüşçü bir şampiyonla (Garen, Darius, Sett, Mordekaiser, Nasus vb.) Teemo karşısında kaldıysanız koridoru kaybetmemenin sırrı Azim (Resolve) rün ağacındaki İkinci Şans (Second Wind) rünü ile Doran’ın Kalkanı başlangıcıdır. Teemo’nun E zehri 4 saniye boyunca her saniye hasar vurduğu için hem İkinci Şans’ın hem de Doran’ın Kalkanı’nın eksik cana göre can yenileme pasifi sürekli yeniden tetiklenir ve Teemo’nun erken dürtmesini hafifletir. Doran’ın Kalkanı zamana yayılan hasarda daha düşük değerle çalışır."
          ],
          "bullets": [
            "Merkür’ün Adımları (Mercury’s Treads): Hem erken büyü direnci sağlar hem de verdiği %30 Sıvışma (Tenacity) özelliği Teemo’nun Q kör etme süresini ve mantar yavaşlatmasını doğrudan kısaltır.",
            "Hayalet Pelerini (Spectre’s Cowl) ve Kaenic Rookern: İlk üsse dönüşte 1.250 altına alınan Hayalet Pelerini, 35 büyü direnci, 200 can ve %100 temel can yenilenmesi vererek koridorda kalmanızı kolaylaştırır; devamında Kaenic Rookern veya Doğanın Kudreti tank/dövüşçüler için mükemmeldir.",
            "Kâhin Merceği (Tarayıcı Mercek / Oracle Lens): 6. seviyeye ulaştığınız ilk üs dönüşünde sarı toteminizi mutlaka ücretsiz olarak kırmızı Kâhin Merceği ile değiştirin.",
            "Kontrol Totemi (75 Altın): Nehir çalısına veya çatışacağınız koridor çalısına bırakılan Kontrol Totemi yalnızca ormanı değil, menzilindeki Teemo mantarlarını da görünür kılar. Görünen mantarı normal saldırıyla yok edebilirsiniz."
          ]
        },
        {
          "id": "dalga-kontrolu-ve-6-seviye-sonrasi-mantar-kontrolu",
          "heading": "3. Erken Koridor Dalga Yönetimi ve 6. Seviye Sonrası Mantar (R) Kontrolü",
          "paragraphs": [
            "Teemo’ya karşı yapılan en büyük hata, 1–3. seviyelerde tek bir yakın dövüş minyonu uğruna can barının %40’ını vermektir. İlk 3 dalgada yalnızca güvenli son vuruşları alıp deneyim puanı (XP) menzilinde kalın ve dalganın kendi kulenize doğru itilmesine izin verin. Teemo kulenizin önüne kadar açıldığında kaçış atılması olmadığı için hem kendi ormancınıza garantili baskın (gank) fırsatı doğar hem de arkasında koşabileceğiniz uzun bir koridor açılır.",
            "Teemo Q (Kör Eden Dart) yeteneğini kullandığında 2 ila 3 saniye boyunca normal saldırılarınız boşa gider. Yakın dövüşçüyseniz en güçlü güçlendirilmiş normal saldırınızı (örneğin Camille Q, Darius W, Jax W, Renekton W) kesinlikle kör etme işareti başınızın üstünden silindikten hemen sonra kullanın. 6. seviyeden sonra ise çalı kenarlarından değil, kendi minyon dalganızın yürüdüğü orta hattan ilerleyin; böylece Teemo’nun koridora bıraktığı mantarlar size değil minyonlara patlar."
          ],
          "callout": {
            "type": "tip",
            "title": "Ejderha, Baron ve Çatışma Öncesi 30 Saniye Kuralı",
            "message": "Teemo’nun asıl gücü koridor bittikten sonra ejderha ve Baron çukurunun etrafını mantar tarlasına çevirmesidir. Büyük hedefler doğmadan 30–40 saniye önce destek ve üst koridor oyuncusu birlikte Kâhin Merceği ve Kontrol Totemi açarak nehir girişlerini temizlerse Teemo takım savaşlarında ciddi ölçüde etkisiz kalır."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "Teemo’nun mantarlarını (R) temizlemek için hangi ziynet alınmalıdır?",
        "answer": "Teemo 6. seviyeye ulaşır ulaşmaz sarı totemi ücretsiz olan Kâhin Merceği (Oracle Lens / Tarayıcı Mercek) ile değiştirmeli, ayrıca çalı ve nehir kontrolü için çantanızda mutlaka 75 altınlık Kontrol Totemi bulundurmalısınız."
      },
      {
        "question": "Teemo’nun Q (Kör Etme) yeteneği hangi saldırıları engeller, hangilerini engellemez?",
        "answer": "Kör Eden Dart normal saldırıları boşa çıkarır. Darius W gibi normal saldırıyı güçlendiren yeteneklerde de risklidir. Ezreal Q (Gizemli Atış) gibi isabet etkisi tetikleyen yetenekler ile Aatrox Q, Malphite Q/E, Mordekaiser Q ve Rumble Q gibi yetenek hasarları ise körlükten etkilenmez."
      },
      {
        "question": "Sıvışma (Tenacity) Teemo’nun kör etme süresini kısaltır mı?",
        "answer": "Evet. Merkür’ün Adımları veya rünlerden gelen Sıvışma statüsü Teemo’nun Q kör etme süresini doğrudan kısaltır; ancak Olaf’ın Ragnarok (R) ultisi veya Cıva Yatağan gibi kitle kontrol temizleyiciler kör etmeyi anında tamamen kaldırır."
      },
      {
        "question": "Yakın dövüşçü oynarken 1–5. seviyelerde nasıl hayatta kalınır?",
        "answer": "İkinci Şans rünü ve Doran’ın Kalkanı ile başlayın, tek bir minyon için canınızın yarısını feda etmeyin ve dalgayı kulenizin önüne çekin. Tam canla 6. seviyeye ulaştığınızda çoğu dövüşçü Teemo’yu tek all-in kombosuyla keser."
      },
      {
        "question": "Teemo çalıda pasifiyle görünmez olduğunda onu nasıl ortaya çıkarırım?",
        "answer": "Kâhin Merceği açtığınızda görünmez Teemo’nun kırmızı silüeti görünür. Ayrıca yetenek atışları (skillshot) veya alan hasarı (Aatrox Q, Mordekaiser Q, Malphite E, Rumble Q) görünmez Teemo’ya normal şekilde hasar verir ve yer değiştirme (knock-up/pull) uygulandığında görünmezliği anında bozulur."
      }
    ]
  },
  {
    "id": "bilgirotasi-ek-clash-thrones-10",
    "slug": "clash-thrones-10",
    "title": "Clash of Clans 10. ve 8. Belediye Binası (TH10 / TH8) Köy Düzeni Rehberi: Savaş ve Kaynak Koruma",
    "description": "Clash of Clans’ta Belediye Binası 8 ve 10 seviyelerinde Cehennem Kulesi, Hava Savunması, Klan Kalesi ve tuzak yerleşimi ilkeleri.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2027-01-01",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1605901309584-818e25960a8f?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Clash of Clans",
      "Köy Düzeni",
      "Mobil Oyun",
      "Strateji"
    ],
    "sources": [
      {
        "title": "Clash of Clans Wiki: Belediye Binası seviyesine göre bina sayıları (İngilizce)",
        "url": "https://clashofclans.fandom.com/wiki/Town_Hall"
      },
      {
        "title": "Clash of Clans Wiki: Klan Kalesi kapasitesi (İngilizce)",
        "url": "https://clashofclans.fandom.com/wiki/Clan_Castle"
      },
      {
        "title": "Clash of Clans Wiki: Elektro Ejderha zincir mesafesi (İngilizce)",
        "url": "https://clashofclans.fandom.com/wiki/Electro_Dragon"
      },
      {
        "title": "Clash of Clans Wiki: X-Yayı (İngilizce)",
        "url": "https://clashofclans.fandom.com/wiki/X-Bow/Home_Village"
      },
      {
        "title": "Clash of Clans Wiki: Hava Patlatıcı (İngilizce)",
        "url": "https://clashofclans.fandom.com/wiki/Air_Sweeper"
      }
    ],
    "content": {
      "lead": "Clash of Clans’ta özellikle 10. Belediye Binası (TH10) seviyesine geçildiğinde Cehennem Kuleleri, 3. X-Yayı ve klan arkadaşlarından istenebilen Kuşatma Makineleri oyuna dahil olduğu için ezbere ve simetrik köyler kolayca 3 yıldız yer. Hem Belediye 10 savaş düzeni kurarken hem de 8. Belediye Binası’nda (TH8) Ejderha ve Domuz Binicisi saldırılarını durdururken, amacınıza (Savaş, Kupa veya Ganimet) uygun geometriyi ve savunma mesafelerini doğru hesaplamanız gerekir.",
      "sections": [
        {
          "id": "th10-ve-th8-koy-duzeni-karsilastirma-tablosu",
          "heading": "1. TH10 ve TH8 Savaş, Kupa ve Ganimet Köy Düzeni Karşılaştırma Tablosu",
          "paragraphs": [
            "Tek bir köy düzeninin hem Klan Savaşı’nda 3 yıldızı engellemesini hem de çok oyunculu modda Kara İksir depolarını korumasını beklemek büyük hatadır. Klan Savaşı’nda depolar sadece yüksek canlı kalkan görevi görürken, Ganimet düzeninde yıldız kaybetmek değil kaynak kaybını en aza indirmek önceliktir."
          ],
          "table": {
            "caption": "TH10 ve TH8 Savaş, Kupa ve Ganimet Köy Düzeni Strateji Karşılaştırması",
            "headers": [
              "Köy Düzeni Türü",
              "Belediye Binası Konumu",
              "Klan Kalesi Yerleşimi",
              "Depo Dağılımı",
              "Temel Savunma Önceliği"
            ],
            "rows": [
              [
                "TH10 Anti-3 Yıldız Savaş Düzeni",
                "Merkezden uzak (asimetrik dış/ara bölme)",
                "Tam merkezde, duvarlarla sarılı ve çekilemez",
                "Cehennem Kulesi ve Hava Savunması önünde can kalkanı",
                "3 yıldızı engellemek; 2 Cehennem Kulesi + 3 X-Yayı koruması"
              ],
              [
                "TH10 Anti-2 Yıldız / Kupa Düzeni",
                "Köyün tam merkezinde ağır koruma altında",
                "Belediye Binası’nın hemen bitişiğinde merkezde",
                "İç halkada kalkan olarak dengeli dağılmış",
                "Belediye Binası’nı ve 2. yıldızı vermemek (CWL ve Kupa ligi)"
              ],
              [
                "TH10 Ganimet (Farming) Düzeni",
                "Orta veya yarı-dış halka",
                "Kara İksir Deposunun hemen yanında merkezde",
                "4 farklı bölmeye eşit dağılmış (tek bölmede toplanmaz)",
                "Kara İksir’i merkezde kilitlemek ve kalkan almak"
              ],
              [
                "TH8 Klan Savaşı Düzeni",
                "Merkezde veya hafif kaydırılmış iç bölme",
                "Tam merkezde (Ejderha/Valkür çekilmesini zorlaştırır)",
                "3 Hava Savunması çevresinde yüksek can kalkanı",
                "Ejderha + Yıldırım ve Domuz Binicisi saldırılarını durdurmak"
              ],
              [
                "TH8 Ganimet / Kara İksir Düzeni",
                "Dışa yakın veya orta halka",
                "Kara İksir Deposu ile yan yana merkez bölmede",
                "Altın ve İksir depoları 3–4 ayrı köşe bölmesinde",
                "Barbar Kral geliştirmesi için Kara İksir’i maksimum koruma"
              ]
            ]
          }
        },
        {
          "id": "belediye-10-cehennem-kulesi-xyayi-ve-klan-kalesi",
          "heading": "2. Belediye 10 Savaş Düzeni İlkeleri: Cehennem Kulesi, X-Yayı ve Klan Kalesi",
          "paragraphs": [
            "10. Belediye Binası savaş düzeninin omurgasını 2 adet Cehennem Kulesi, 3 adet X-Yayı ve 35 birim kapasiteli Klan Kalesi oluşturur. En kritik yerleşim hatası, iki Cehennem Kulesini veya bir Cehennem Kulesi ile Hava Savunmasını birbirine 2–3 kare mesafede koymaktır; bu durumda rakip Yıldırım + Deprem büyüleriyle (Zap-Quake) tek seferde iki kilit savunmayı yok eder. Kritik savunmalar arasında mutlaka en az 4–5 karelik mesafe bırakın."
          ],
          "bullets": [
            "Cehennem Kulesi Tekli (Single) vs Çoklu (Multi) Hedef Tercihi: En dengeli TH10 savaş kurulumu 1 Tekli + 1 Çoklu hibrit düzendir. Tekli Cehennem Kulesi Kraliçe Yürüyüşü, Pekka, Golem ve Ejderhaları saniyeler içinde eritirken; Çoklu Cehennem Kulesi Cadı (Zap Witch), Madenci (Hybrid), Balon ve Yarasa büyüsü sürülerini durdurur. Klan Savaşı’nda rakip klan ağırlıklı Ejderha kullanıyorsa ikisini de Tekli, Cadı/Madenci ağırlıklıysa ikisini Çoklu (veya 1+1) ayarlamak kazanma oranını yükseltir.",
            "3 Adet X-Yayı Yerleşimi: En az 2 X-Yayını mutlaka Kara ve Hava (Ground & Air) modunda tutun; aksi hâlde Ejderha ve Lav Tazısı–Balon saldırılarına karşı köyün hava hasarı yetersiz kalır. X-Yaylarını dış sıraya değil ara bölmelere yerleştirin; böylece menzilli birlikler duvar dışından kolayca vuramaz.",
            "Klan Kalesi Merkezileştirme (Çekilemez / Unlurable): Klan Kalesi köyün en yüksek değer üreten savunmasıdır. Tetikleme çemberi duvarların içinde kalacak şekilde tam merkeze yerleştirin; böylece rakip tek bir Domuz Binicisi veya Balonla savunma birliklerinizi dışarı çekip köşede kolayca öldüremez. TH10 savaş kalesinde Süper Minyon + Kelle Avcısı + Okçu veya Ejderha + Balon dizilimi en zorlayıcı kombinasyonlardır.",
            "Tomruk Fırlatıcı (Log Launcher) Hattını Bozma: TH10 saldırılarının çoğu klan kalesinden gelen Tomruk Fırlatıcı ile yapılır. Belediye Binası, Cehennem Kuleleri ve Klan Kalesini kesinlikle aynı düz çizgi (lineer eksen) üzerine dizmeyin; aksi takdirde Tomruk Fırlatıcı tek hatta köyün tamamını yarar."
          ]
        },
        {
          "id": "ejderha-elektro-ejderha-ve-hava-savunmasi-dizilimi",
          "heading": "3. Ejderha (Zap Dragon) ve Elektro Ejderha Saldırılarına Karşı Savunma Dizilimi",
          "paragraphs": [
            "Hem normal Klan Savaşlarında hem de Klan Savaşı Ligi’nde (CWL) TH10 köylerin karşılaştığı başlıca iki hava saldırısı; TH10 rakiplerin Yıldırım + Ejderha (Zap Dragon) ordusu ile TH11 rakiplerin üstten gelen Elektro Ejderha saldırılarıdır. Her iki orduya karşı köy geometrisinde küçük ama belirleyici iki kural hayat kurtarır:"
          ],
          "steps": [
            {
              "title": "Hava Savunmalarında 3–4 Kare Yıldırım Koruması",
              "description": "4 adet Hava Savunmasını köyün dört çeyreğine dağıtın ve her birinin 3–4 kare yakınında Okçu Kraliçe, Hava Patlatıcı veya Cehennem Kulesi bulunmamasına dikkat edin. Depoları Hava Savunmalarının dış önüne koyarak Ejderhaları savunma menzili altında oyalayın."
            },
            {
              "title": "Elektro Ejderha İçin 2 Kare Boşluk Kuralı",
              "description": "Elektro Ejderha’nın zincirleme şimşeği binalar arasında 1 karelik boşluktan sıçrayabilir ancak 2 karelik boşluk zinciri keser. Özellikle CWL’de TH11 rakiplere karşı oynuyorsanız ana savunma adalarının arasında 2 boş kare bırakmak zincirin etkisini belirgin biçimde azaltır."
            },
            {
              "title": "Hava Patlatıcı ve Siyah Hava Mayını Geometrisi",
              "description": "İki Hava Patlatıcıyı sırt sırta veya çapraz zıt yönlere çevirerek Cehennem Kulelerini koruyacak koridorlar oluşturun. Güdümlü Hava Mayınlarını (Siyah Mayın) Kraliçe Yürüyüşü veya Ejderha giriş açılarına, Kırmızı Hava Bombalarını ise Balonların kümelendiği Büyücü Kulesi çevresine koyun."
            }
          ],
          "callout": {
            "type": "tip",
            "title": "8. Belediye Binası (TH8) İçin Altın Kural: Hava Üçgeni ve Çift Dev Bomba",
            "message": "TH8 savaş düzenlerinde 3 Hava Savunmasını birbirine eşit uzaklıkta bir üçgen oluşturacak şekilde iç halkaya yerleştirip önlerini Altın/İksir depolarıyla kapatın. Domuz Binicisi saldırılarına karşı ise Bomba Kulesi, Dev Bombalar ve Yaylı Tuzakları savunma binalarının tam arasındaki geçiş boşluklarına gizleyin."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "Belediye 10 savaş düzeninde Cehennem Kuleleri tekli mi çoklu mu olmalı?",
        "answer": "Genel Klan Savaşı için en dengeli ve güvenli seçim 1 Tekli + 1 Çoklu hibrit düzendir. Tekli kule Ejderha, Pekka ve Kraliçe Yürüyüşünü eritirken; Çoklu kule Cadı, Madenci ve Balon sürülerini durdurur."
      },
      {
        "question": "TH10 savaş düzeninde Belediye Binasını kenara koymak (Anti-3 Yıldız) mantıklı mı?",
        "answer": "Normal Klan Savaşlarında (Clan Wars) galibiyeti 3 yıldız sayısı belirlediği için Belediye Binasını kenara alıp merkezi tamamen Cehennem Kulesi, X-Yayı ve Klan Kalesine ayırmak (Anti-3 Yıldız) çok etkilidir. Ancak tek saldırı hakkı olan Klan Savaşı Ligi’nde (CWL) Belediye Binasını merkezde tutan Anti-2 Yıldız düzeni daha avantajlıdır."
      },
      {
        "question": "Yıldırım büyüsü + Ejderha saldırılarına karşı Hava Savunmaları nasıl korunur?",
        "answer": "Hava Savunması ile Okçu Kraliçe, Hava Patlatıcı veya Cehennem Kulesi arasında en az 3–4 boş kare bırakarak rakibin aynı Yıldırım büyüleriyle iki kritik yapıyı birden düşürmesini engelleyin. Ayrıca yüksek canlı depoları Hava Savunmalarının önüne kalkan olarak yerleştirin."
      },
      {
        "question": "TH10 Klan Kalesine savunma için hangi birlikler konulmalıdır?",
        "answer": "35 birim kapasiteli TH10 Klan Kalesi dolduran örnek kombinasyonlar: 2 Süper Minyon + 1 Kelle Avcısı + 5 Okçu, 1 Lav Tazısı + 1 Balon (hava/Kraliçe oyalamak için) veya 1 Ejderha + 1 Bebek Ejderha + 5 Okçu dizilimleridir."
      },
      {
        "question": "Ganimet düzeninde tüm depoları tek bir merkez bölmede toplamak neden yanlıştır?",
        "answer": "Tüm Altın, İksir ve Kara İksir depolarını tek odada topladığınızda rakip bir Kuşatma Makinesi veya Zıplatma Büyüsü ile merkeze ulaştığında çalınabilir ganimetin tamamına tek hamlede erişir. Sadece Kara İksir’i merkeze alıp Altın ve İksir depolarını 4 ayrı bölmeye dağıtmak saldırganı ganimetin tamamı için daha çok bölme aşmaya zorlar."
      }
    ]
  },
  {
    "id": "bilgirotasi-ek-sons-forest",
    "slug": "sons-forest",
    "title": "Sons of the Forest ve Subnautica: Below Zero PC Sistem Gereksinimleri ve Uyumluluk Rehberi",
    "description": "Açık dünya hayatta kalma oyunları Sons of the Forest ve Subnautica: Below Zero için gereken işlemci, RAM, ekran kartı ve SSD kurulum rehberi.",
    "categorySlug": "oyun-donanim",
    "authorId": "author-1",
    "publishedAt": "2026-10-31",
    "updatedAt": "2027-01-01",
    "readTime": "7 dk",
    "coverImage": "https://images.unsplash.com/photo-1627856013091-fed6e4e30025?w=1200&auto=format&fit=crop&q=80",
    "tags": [
      "Sons of the Forest",
      "Subnautica",
      "Sistem Gereksinimleri",
      "Hayatta Kalma Oyunları"
    ],
    "sources": [
      {
        "title": "Steam: Sons of the Forest sistem gereksinimleri",
        "url": "https://store.steampowered.com/app/1326470/Sons_Of_The_Forest/"
      },
      {
        "title": "Steam: Subnautica: Below Zero sistem gereksinimleri",
        "url": "https://store.steampowered.com/app/848450/Subnautica_Below_Zero/"
      }
    ],
    "content": {
      "lead": "Sons of the Forest ve Subnautica: Below Zero, her ikisi de Unity oyun motoruyla geliştirilmiş ve geniş haritalarda üs inşa etme (base building) odaklı hayatta kalma oyunlarıdır. Ancak sahne yoğunluğu, dinamik mevsim/ışıklandırma ve çok oyunculu yapay zekâ yükü nedeniyle iki oyunun talep ettiği işlemci, RAM ve ekran kartı seviyesi birbirinden ciddi biçimde ayrılır.",
      "sections": [
        {
          "id": "sons-of-the-forest-vs-subnautica-sistem-tablosu",
          "heading": "1. Sons of the Forest vs Subnautica: Below Zero PC Sistem Gereksinimleri Tablosu",
          "paragraphs": [
            "Aşağıdaki karşılaştırma tablosunda her iki oyunun Steam mağaza sayfalarındaki resmi minimum ve önerilen gereksinimleri yan yana verilmiştir. Geliştiriciler bu donanımların kaç FPS vereceğini belirtmiyor."
          ],
          "table": {
            "caption": "Sons of the Forest ve Subnautica: Below Zero Minimum / Önerilen PC Donanım Karşılaştırması",
            "headers": [
              "Donanım Bileşeni",
              "Sons of the Forest (Minimum)",
              "Sons of the Forest (Önerilen)",
              "Subnautica: Below Zero (Minimum)",
              "Subnautica: Below Zero (Önerilen)"
            ],
            "rows": [
              [
                "İşlemci (CPU)",
                "Intel Core i5-8400 / AMD Ryzen 3 3300X",
                "Intel Core i7-8700K / AMD Ryzen 5 3600X",
                "Intel Core i3 4XXX serisi / AMD Ryzen 3 (2,6 GHz+)",
                "Intel Core i5 4XXX serisi / AMD Ryzen 5 (3 GHz+)"
              ],
              [
                "Bellek (RAM)",
                "12 GB RAM",
                "16 GB RAM",
                "8 GB RAM",
                "8 GB RAM"
              ],
              [
                "Ekran Kartı (GPU)",
                "NVIDIA GTX 1060 (3 GB) / AMD RX 570 (4 GB)",
                "NVIDIA GTX 1080 Ti / AMD RX 5700 XT",
                "Intel HD 530 veya üstü",
                "NVIDIA GTX 1050 Ti / AMD RX 570 (4 GB VRAM)"
              ],
              [
                "Depolama ve SSD",
                "20 GB boş alan (SSD tercih edilir)",
                "20 GB boş alan (SSD tercih edilir)",
                "15 GB boş alan",
                "15 GB boş alan"
              ],
              [
                "İşletim Sistemi / API",
                "Windows 10 64-bit / DirectX 11",
                "Windows 10 64-bit / DirectX 11",
                "Windows 7 64-bit / DirectX 11 (Steam için Windows 10 ve üzeri gerekir)",
                "Windows 10 64-bit / DirectX 11"
              ]
            ]
          }
        },
        {
          "id": "unity-motoru-ve-grafik-optimizasyon-ayarlari",
          "heading": "2. Unity Motoru Darboğazları ve En Etkili Grafik Optimizasyon Ayarları",
          "paragraphs": [
            "Her iki yapım da Unity motorunu kullandığı için belirli bir noktadan sonra ekran kartı kadar işlemcinin tek çekirdek performansına (draw call işleme hızına) duyarlıdır. Sons of the Forest’ta yoğun ağaç yaprakları, mevsim geçişleriyle yağan kar, su yansımaları ve mağaralardaki dinamik fener gölgeleri orta sınıf GPU’larda ani FPS düşüşlerine yol açabilir. Subnautica: Below Zero ise daha hafif olsa da buzullardan derin su altı biyomlarına hızlı geçişlerde disk okuma ve gölgelendirici takılması yaşatabilir."
          ],
          "bullets": [
            "DLSS ve AMD FSR Ölçekleme (Sons of the Forest): NVIDIA RTX ekran kartlarında DLSS Kalite (Quality), GTX veya AMD ekran kartlarında AMD FSR Kalite modunu açmak görüntü netliğinden az ödün vererek FPS’i artırır. Kazanç ekran kartına ve çözünürlüğe göre değişir.",
            "Gölge Kalitesi, Sis ve Mikro Gölgelendirme: Sons of the Forest’ta Gölge Kalitesi (Shadow Quality) ile Sis Kalitesi (Fog Quality) ayarlarını Orta veya Düşük’e çekmek ve Mikro Gölgelendirme (Micro Shadowing) seçeneğini kapatmak ekran kartı yükünü dramatik biçimde hafifletir.",
            "Çizim Mesafesi (Draw Distance) ve Bitki Örtüsü: Orman içinde 60 FPS altında kalıyorsanız Çizim Mesafesi’ni Orta ve Çim/Bitki Yoğunluğunu Düşük seviyesine indirin; bu iki ayar doğrudan işlemci darboğazını rahatlatır.",
            "Subnautica: Below Zero Akıcılık Ayarları: Su Kalitesi’ni Orta, Ekran Alanı Yansımaları’nı (Screen Space Reflections) Düşük veya Kapalı tutmak ve oyunu mutlaka SSD’ye kurmak Seatruck ile hızlı seyir hâlindeyken oluşan harita yükleme donmalarını ortadan kaldırır."
          ]
        },
        {
          "id": "coop-ve-buyuk-us-performans-ipuclari",
          "heading": "3. Çok Oyunculu (Co-op) ve Büyük Üs İnşasında Performans İpuçları",
          "paragraphs": [
            "Sons of the Forest’ı arkadaşlarınızla co-op oynarken ev sahibi (Host) olan bilgisayar yalnızca kendi oyun görüntüsünü işlemekle kalmaz; aynı zamanda tüm haritadaki yamyam kamplarının, mutantların, Kelvin ve Virginia yapay zekâsının, mevsim fiziğinin ve inşa edilen tüm kütük yapıların sunucu hesaplamasını da üstlenir. Bu nedenle grupta en güçlü işlemciye ve en az 16 GB RAM’e sahip kişinin sunucuyu kurması gerekir.",
            "Oyun ilerleyip yüzlerce kütükten oluşan dev üsler ve onlarca meşale/ışık kaynağı yerleştirildiğinde, Unity’nin dinamik gölge hesaplaması sebebiyle ev sahibi bilgisayarın FPS’i belirgin biçimde düşebilir. 4 veya daha fazla kişiyle uzun süreli kayıt oynayacaksanız ücretsiz SteamCMD üzerinden ayrı bir Adanmış Sunucu (Dedicated Server) kurmak, ev sahibi oyuncunun bilgisayarındaki CPU ve RAM yükünü tamamen ayırır."
          ],
          "callout": {
            "type": "warning",
            "title": "Sons of the Forest’ta 8 GB RAM ve Büyük Üs Uyarısı",
            "message": "Sons of the Forest’ın resmi minimum bellek gereksinimi 12 GB RAM’dir. 8 GB RAM’li sistemlerde orman ve mağara geçişlerinde çökme (crash) yaşanabilir. 12–16 GB RAM’li sistemlerde de oyun öncesi tarayıcı sekmelerini kapatmak, yerdeki gereksiz kesilmiş kütük yığınlarını temizlemek ve üs içinde aşırı sayıda meşale/ateş yakmamak FPS düşüşünü belirgin şekilde önler."
          }
        }
      ]
    },
    "faqs": [
      {
        "question": "Sons of the Forest 8 GB RAM ile oynanır mı?",
        "answer": "Resmi minimum gereksinim 12 GB RAM’dir. 8 GB RAM’li bilgisayarlarda oyun açılsa bile donma ve çökme riski vardır. Geliştiricinin önerdiği miktar 16 GB’tır."
      },
      {
        "question": "Subnautica: Below Zero dahili (onboard) ekran kartıyla çalışır mı?",
        "answer": "Evet. Steam’deki minimum gereksinim Intel HD 530 veya üstü dahili grafik birimidir; düşük ayarlarda oynamayı bekleyin. Önerilen ekran kartı GTX 1050 Ti veya RX 570 (4 GB), önerilen bellek 8 GB’tır."
      },
      {
        "question": "Sons of the Forest’ta büyük bir üs kurduktan sonra FPS neden çok düşüyor?",
        "answer": "Kesilmiş kütükler, duvar parçaları ve özellikle meşale/şömine gibi dinamik gölge üreten ışık kaynakları arttıkça işlemci ve gölge hesaplama yükü katlanır. Gölge kalitesini düşürmek, yerdeki fazla kütükleri depolamak ve çoklu ışık kaynaklarını azaltmak FPS’i hızla toparlar."
      },
      {
        "question": "Co-op oynarken sadece ev sahibi (Host) oyuncuda neden daha fazla kasma olur?",
        "answer": "Çünkü ev sahibi bilgisayar tüm haritanın yapay zekâsını (yamyamlar, Kelvin, Virginia) ve yapı senkronizasyonunu yerel olarak işler. En güçlü CPU ve en yüksek RAM’e sahip arkadaşınızın ev sahibi olması veya 4+ kişilik ekiplerde Adanmış Sunucu (Dedicated Server) kullanması bu sorunu çözer."
      },
      {
        "question": "Her iki oyun için de SSD kurulumu gerçekten gerekli mi?",
        "answer": "Zorunlu değil. Sons of the Forest’ın Steam sayfasında SSD “tercih edilen” depolama olarak geçiyor. Subnautica: Below Zero için ise SSD şartı belirtilmemiş. Her iki oyunda da SSD yükleme sürelerini kısaltır."
      }
    ]
  }
];
