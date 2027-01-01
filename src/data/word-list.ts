// Kelime Tahmin oyununun cevap listesi: yaygın, beş harfli Türkçe sözcükler.
export const WORDS = `
  kalem kitap masal bahar deniz güneş ceviz elmas kiraz armut limon çilek
  kavun biber sabun havlu tabak bıçak çatal kaşık fırın dolap sepet çanta
  şapka ceket kazak çorap kemer yelek düğme iplik makas çekiç fırça resim
  müzik şarkı gitar keman davul sahne roman yazar sınav sınıf tahta silgi
  sokak cadde köprü tünel liman vapur araba motor pilot yolcu bilet bavul
  tatil dalga martı balık yunus köpek tavuk horoz ördek geyik aslan zebra
  tilki kirpi yılan şahin serçe karga böcek çiçek orman çimen nehir ırmak
  bulut sabah akşam öğlen hafta dünya roket evren gölge beyaz siyah yeşil
  altın gümüş bakır demir çelik tuğla beton duvar salon banyo yatak perde
  kilim lamba zaman radyo ekran kablo ekmek reçel kahve şeker çorba pilav
  köfte kebap turşu börek helva tatlı tuzlu sirke soğan havuç marul kabak
  bamya nohut mısır susam badem incir çınar kavak söğüt ladin çoban terzi
  kasap manav savcı polis asker müdür memur köylü şehir bahçe tarla sevgi
  mutlu hayal cesur güçlü hızlı yavaş büyük küçük geniş derin temiz kirli
  sıcak soğuk serin kolay basit doğru merak bilgi fikir karar çözüm cevap
  sonuç sebep ölçek metre litre sayfa satır cümle nokta anlam posta haber
  dergi yüzme yarış takım torba çadır kömür duman zemin tavan kiler hamam
  saray tarih miras kıyma salça pasta simit lokum
`.trim().split(/\s+/);

/** Liste uzunluğuyla aralarında asal olmalı; aksi hâlde bazı kelimeler hiç sorulmaz. */
const DAILY_STEP = 89;
const FIRST_DAY = Date.UTC(2027, 0, 1);

/** Türkiye saatine göre bugünün tarihi (YYYY-AA-GG). */
export function getDayKey(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Istanbul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(now);
}

export function getDayNumber(dayKey: string): number {
  return Math.round((Date.parse(`${dayKey}T00:00:00Z`) - FIRST_DAY) / 86_400_000) + 1;
}

export function getDailyWord(dayKey: string): string {
  const n = WORDS.length;
  return WORDS[(((getDayNumber(dayKey) * DAILY_STEP) % n) + n) % n];
}
