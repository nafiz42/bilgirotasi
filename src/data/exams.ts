/**
 * Tarihler ÖSYM "Sınav Takvimi" sayfasından ve MEB 2027 Yılı Sınav Uygulama Takvimi'nden
 * alındı. Kurumlar takvimi değiştirirse burası ve EXAMS_CHECKED_AT güncellenmelidir.
 */
export const EXAMS_CHECKED_AT = '2027-01-01';

export const EXAM_SOURCES = {
  osym: { label: 'ÖSYM Sınav Takvimi', url: 'https://www.osym.gov.tr/Sayfa/SinavTakvimi' },
  meb: {
    label: 'MEB 2027 Yılı Sınav Uygulama Takvimi',
    url: 'https://odsgm.meb.gov.tr/meb_iys_dosyalar/2026_12/6b361508a5779203717333_2027_s%C4%B1nav_uygulama_takvimi.pdf'
  }
} as const;

export interface Exam {
  id: string;
  name: string;
  fullName: string;
  source: keyof typeof EXAM_SOURCES;
  /** Tarih sırasına göre oturumlar (YYYY-AA-GG). */
  sessions: { label: string; date: string }[];
  application?: { start: string; end: string };
  lateApplication?: { start: string; end: string };
  result?: string;
  note?: string;
}

export const exams: Exam[] = [
  {
    id: 'yks',
    name: 'YKS',
    fullName: 'Yükseköğretim Kurumları Sınavı',
    source: 'osym',
    sessions: [
      { label: 'TYT', date: '2027-06-19' },
      { label: 'AYT ve YDT', date: '2027-06-20' }
    ],
    application: { start: '2027-02-04', end: '2027-03-02' },
    lateApplication: { start: '2027-03-16', end: '2027-03-18' },
    result: '2027-07-21'
  },
  {
    id: 'lgs',
    name: 'LGS',
    fullName: 'Liselere Geçiş Sistemi kapsamındaki merkezî sınav (8. sınıf)',
    source: 'meb',
    sessions: [{ label: 'Merkezî sınav', date: '2027-06-13' }],
    note: 'MEB takviminde yalnızca sınav günü yer alıyor. Başvuru ve sonuç tarihleri için MEB’in LGS kılavuzunu takip edin.'
  },
  {
    id: 'msu',
    name: 'MSÜ',
    fullName: 'Millî Savunma Üniversitesi Askerî Öğrenci Aday Belirleme Sınavı',
    source: 'osym',
    sessions: [{ label: 'Sınav', date: '2027-03-20' }],
    application: { start: '2027-01-13', end: '2027-02-10' },
    lateApplication: { start: '2027-02-16', end: '2027-02-16' },
    result: '2027-04-15'
  },
  {
    id: 'kpss-a',
    name: 'KPSS A Grubu',
    fullName: 'Kamu Personel Seçme Sınavı (A Grubu)',
    source: 'osym',
    sessions: [
      { label: 'Genel Yetenek-Genel Kültür', date: '2027-09-12' },
      { label: 'Alan Bilgisi 1. gün', date: '2027-09-18' },
      { label: 'Alan Bilgisi 2. gün', date: '2027-09-19' }
    ],
    application: { start: '2027-07-08', end: '2027-07-19' },
    lateApplication: { start: '2027-07-28', end: '2027-07-29' },
    result: '2027-10-13',
    note: 'ÖSYM’nin 2027 takviminde KPSS için yalnızca A Grubu oturumları bulunuyor.'
  },
  {
    id: 'dgs',
    name: 'DGS',
    fullName: 'Dikey Geçiş Sınavı',
    source: 'osym',
    sessions: [{ label: 'Sınav', date: '2027-07-18' }],
    application: { start: '2027-05-26', end: '2027-06-03' },
    lateApplication: { start: '2027-06-15', end: '2027-06-15' },
    result: '2027-08-12'
  },
  {
    id: 'meb-ags',
    name: 'MEB-AGS',
    fullName: 'Millî Eğitim Bakanlığı Akademi Giriş Sınavı',
    source: 'osym',
    sessions: [
      { label: 'AGS', date: '2027-05-08' },
      { label: 'ÖABT', date: '2027-05-09' }
    ],
    application: { start: '2027-03-19', end: '2027-03-29' },
    lateApplication: { start: '2027-04-06', end: '2027-04-06' },
    result: '2027-06-11'
  },
  {
    id: 'bursluluk',
    name: 'Bursluluk (İOKBS)',
    fullName: 'İlköğretim ve Ortaöğretim Kurumları Bursluluk Sınavı',
    source: 'meb',
    sessions: [{ label: 'Sınav', date: '2027-04-25' }],
    note: 'MEB takviminde yalnızca sınav günü yer alıyor. Başvuru tarihleri için MEB’in bursluluk kılavuzunu takip edin.'
  },
  ...(
    [
      ['1', '2027-04-18', '2027-02-24', '2027-03-04', '2027-03-17', '2027-05-07'],
      ['2', '2027-07-11', '2027-05-25', '2027-06-02', '2027-06-09', '2027-07-30'],
      ['3', '2027-11-28', '2027-10-12', '2027-10-20', '2027-10-27', '2027-12-17']
    ] as const
  ).map(([n, date, start, end, late, result]): Exam => ({
    id: `ales-${n}`,
    name: `ALES/${n}`,
    fullName: 'Akademik Personel ve Lisansüstü Eğitimi Giriş Sınavı',
    source: 'osym',
    sessions: [{ label: 'Sınav', date }],
    application: { start, end },
    lateApplication: { start: late, end: late },
    result
  })),
  ...(
    [
      ['1', '2027-03-28', '2027-02-03', '2027-02-11', '2027-02-18', '2027-04-21'],
      ['2', '2027-11-21', '2027-10-05', '2027-10-13', '2027-10-20', '2027-12-10']
    ] as const
  ).map(([n, date, start, end, late, result]): Exam => ({
    id: `yds-${n}`,
    name: `YDS/${n}`,
    fullName: 'Yabancı Dil Bilgisi Seviye Tespit Sınavı',
    source: 'osym',
    sessions: [{ label: 'Sınav', date }],
    application: { start, end },
    lateApplication: { start: late, end: late },
    result
  })),
  ...(
    [
      ['1', '2027-02-28', '2027-01-12', '2027-01-20', '2027-01-28', '2027-03-26'],
      ['2', '2027-07-25', '2027-06-08', '2027-06-16', '2027-06-23', '2027-08-13']
    ] as const
  ).map(([n, date, start, end, late, result]): Exam => ({
    id: `yokdil-${n}`,
    name: `YÖKDİL/${n}`,
    fullName: 'Yükseköğretim Kurumları Yabancı Dil Sınavı',
    source: 'osym',
    sessions: [{ label: 'Sınav', date }],
    application: { start, end },
    lateApplication: { start: late, end: late },
    result
  }))
];

const DAY_MS = 86_400_000;
const toUtc = (day: string) => Date.parse(`${day}T00:00:00Z`);

export const daysBetween = (from: string, to: string) => Math.round((toUtc(to) - toUtc(from)) / DAY_MS);

export function formatDay(day: string, withWeekday = false): string {
  return new Date(toUtc(day)).toLocaleDateString('tr-TR', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...(withWeekday ? { weekday: 'long' } : {})
  });
}

const nextDay = (day: string) => new Date(toUtc(day) + DAY_MS).toISOString().slice(0, 10);
const compact = (day: string) => day.replaceAll('-', '');
const escapeText = (text: string) => text.replace(/([\\;,])/g, '\\$1');

/** RFC 5545: satırlar UTF-8 olarak 75 baytı geçmemeli. */
function fold(line: string): string {
  const encoder = new TextEncoder();
  let out = '';
  let size = 0;
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    if (size + bytes > 74) {
      out += '\r\n ';
      size = 1;
    }
    out += char;
    size += bytes;
  }
  return out;
}

/** Sınavın takvim dosyası: başvuru günleri ve oturumlar, sabah 09.00 uyarılarıyla. */
export function buildExamCalendar(exam: Exam): string {
  // Tüm gün etkinliklerinde uyarı gece 00.00'a göre hesaplanır.
  const sameDay = { trigger: 'PT9H', text: 'bugün' };
  const dayBefore = { trigger: '-PT15H', text: 'yarın' };
  const weekBefore = { trigger: '-P6DT15H', text: '7 gün sonra' };

  const events = [
    ...(exam.application
      ? [
          { key: 'basvuru', day: exam.application.start, title: `${exam.name} başvurusu başlıyor`, alarms: [sameDay] },
          { key: 'son-gun', day: exam.application.end, title: `${exam.name} başvurusu için son gün`, alarms: [dayBefore, sameDay] }
        ]
      : []),
    ...exam.sessions.map((s, i) => ({
      key: `oturum-${i + 1}`,
      day: s.date,
      title: exam.sessions.length > 1 ? `${exam.name}: ${s.label}` : `${exam.name} sınavı`,
      alarms: [weekBefore, dayBefore]
    }))
  ];

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Bilgi Rotasi//Sinav Geri Sayim//TR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...events.flatMap((e) => [
      'BEGIN:VEVENT',
      `UID:${exam.id}-2027-${e.key}@bilgirotasi.tr`,
      `DTSTAMP:${compact(EXAMS_CHECKED_AT)}T000000Z`,
      `DTSTART;VALUE=DATE:${compact(e.day)}`,
      `DTEND;VALUE=DATE:${compact(nextDay(e.day))}`,
      `SUMMARY:${escapeText(e.title)}`,
      `DESCRIPTION:${escapeText(`Kaynak: ${EXAM_SOURCES[exam.source].label}. Tarih değişebilir, kurumun duyurusunu kontrol edin.`)}`,
      'TRANSP:TRANSPARENT',
      ...e.alarms.flatMap((a) => [
        'BEGIN:VALARM',
        'ACTION:DISPLAY',
        `DESCRIPTION:${escapeText(`${e.title} (${a.text})`)}`,
        `TRIGGER:${a.trigger}`,
        'END:VALARM'
      ]),
      'END:VEVENT'
    ]),
    'END:VCALENDAR'
  ];
  return lines.map(fold).join('\r\n') + '\r\n';
}
