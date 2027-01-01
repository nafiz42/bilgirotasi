'use client';

import React, { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Bell, CalendarPlus, ExternalLink } from 'lucide-react';
import { readStore, useClientReady, writeStore } from '@/components/games/useClientReady';
import {
  EXAM_SOURCES,
  EXAMS_CHECKED_AT,
  daysBetween,
  exams,
  formatDay,
  type Exam
} from '@/data/exams';

const STORE_KEY = 'br-sinav-secim';

const subscribeMinute = (notify: () => void) => {
  const id = window.setInterval(notify, 60_000);
  return () => window.clearInterval(id);
};
const istanbulDay = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());

/** Türkiye'deki bugünün tarihi; sunucuda null, gece yarısı kendiliğinden yenilenir. */
const useToday = () => useSyncExternalStore<string | null>(subscribeMinute, istanbulDay, () => null);

const lastDay = (exam: Exam) => exam.sessions[exam.sessions.length - 1].date;
const nextSession = (exam: Exam, today: string | null) =>
  exam.sessions.find((s) => today === null || s.date >= today) ?? null;

function applicationStatus(exam: Exam, today: string): { text: string; urgent: boolean } | null {
  const { application: app, lateApplication: late } = exam;
  if (!app) return null;
  if (today < app.start) return { text: `Başvurunun başlamasına ${daysBetween(today, app.start)} gün var.`, urgent: false };
  if (today <= app.end) {
    const left = daysBetween(today, app.end);
    return { text: left === 0 ? 'Başvuru için bugün son gün.' : `Başvurular açık. Son güne ${left} gün var.`, urgent: true };
  }
  if (late && today < late.start) return { text: `Başvuru bitti. Geç başvuruya ${daysBetween(today, late.start)} gün var.`, urgent: true };
  if (late && today <= late.end) return { text: 'Geç başvuru açık.', urgent: true };
  return { text: 'Başvuru dönemi bitti.', urgent: false };
}

const range = (r: { start: string; end: string }) =>
  r.start === r.end ? formatDay(r.start) : `${formatDay(r.start)} – ${formatDay(r.end)}`;

const sorted = [...exams].sort((a, b) => a.sessions[0].date.localeCompare(b.sessions[0].date));

export default function ExamCountdown() {
  const ready = useClientReady();
  const today = useToday();
  const [picked, setPicked] = useState<string | null>(null);

  const selectedId = picked ?? (ready ? readStore<string>(STORE_KEY, 'yks') : 'yks');
  const exam = exams.find((e) => e.id === selectedId) ?? exams[0];
  const session = nextSession(exam, today);
  const left = today && session ? daysBetween(today, session.date) : null;
  const status = today ? applicationStatus(exam, today) : null;

  const pick = (id: string) => {
    setPicked(id);
    writeStore(STORE_KEY, id);
  };

  const rows: [string, string][] = [
    ...exam.sessions.map((s): [string, string] => [s.label, formatDay(s.date, true)]),
    ...(exam.application ? [['Başvuru', range(exam.application)] as [string, string]] : []),
    ...(exam.lateApplication ? [['Geç başvuru', range(exam.lateApplication)] as [string, string]] : []),
    ...(exam.result ? [['Sonuç (planlanan)', formatDay(exam.result)] as [string, string]] : [])
  ];

  return (
    <div className="space-y-6">
      <div className="p-5 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 space-y-6">
        <div>
          <label htmlFor="sinav-sec" className="block text-sm font-bold text-slate-900 dark:text-white mb-2">
            Hangi sınava hazırlanıyorsunuz?
          </label>
          <select
            id="sinav-sec"
            value={exam.id}
            onChange={(e) => pick(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold text-base"
          >
            {exams.map((e) => (
              <option key={e.id} value={e.id}>
                {e.name}
              </option>
            ))}
          </select>
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-start">
          <div data-testid="sinav-sayac" aria-live="polite" className="p-6 rounded-2xl bg-blue-600 text-white text-center min-h-52 flex flex-col items-center justify-center gap-1">
            <span className="text-sm font-semibold">{exam.fullName}</span>
            {session ? (
              <>
                <span className="text-6xl sm:text-7xl font-black tabular-nums leading-tight">
                  {left === null ? '…' : left === 0 ? 'Bugün' : left}
                </span>
                {left !== 0 && <span className="text-lg font-bold">gün kaldı</span>}
                <span className="text-sm">
                  {exam.sessions.length > 1 && `${session.label}: `}
                  {formatDay(session.date, true)}
                </span>
              </>
            ) : (
              <span className="text-2xl font-black">Bu sınav yapıldı</span>
            )}
          </div>

          <div className="space-y-4">
            {status && (
              <p
                className={`flex items-start gap-2 text-sm font-bold ${
                  status.urgent ? 'text-amber-700 dark:text-amber-400' : 'text-slate-900 dark:text-white'
                }`}
              >
                <Bell className="w-4 h-4 mt-0.5 shrink-0" />
                {status.text}
              </p>
            )}
            <dl className="text-sm divide-y divide-slate-100 dark:divide-slate-800">
              {rows.map(([term, value]) => (
                <div key={term} className="py-2 flex flex-wrap justify-between gap-x-4">
                  <dt className="text-slate-600 dark:text-slate-400">{term}</dt>
                  <dd className="font-semibold text-slate-900 dark:text-white">{value}</dd>
                </div>
              ))}
            </dl>
            {exam.note && <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{exam.note}</p>}
          </div>
        </div>

        {session && (
          <div className="space-y-2">
            <a
              href={`/takvim/${exam.id}-2027.ics`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition-colors"
            >
              <CalendarPlus className="w-4 h-4" />
              {exam.name} hatırlatıcısını takvimime ekle
            </a>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Takvim dosyası açılır. Onayladığınızda {exam.application ? 'başvuru günleri ve ' : ''}sınav günü takviminize eklenir; sınavdan 7 gün ve 1 gün önce sabah 09.00 için uyarı içerir.
            </p>
          </div>
        )}
      </div>

      <section className="p-5 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 space-y-4">
        <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">2027 sınavlarına kaç gün kaldı?</h2>
        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {sorted.map((e) => {
            const next = nextSession(e, today);
            const days = today && next ? daysBetween(today, next.date) : null;
            return (
              <li key={e.id} data-exam={e.id} className="py-3 flex items-center justify-between gap-4 text-sm">
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">{e.name}</div>
                  <div className="text-slate-600 dark:text-slate-400">
                    {formatDay(e.sessions[0].date)}
                    {e.sessions.length > 1 && ` – ${formatDay(lastDay(e))}`}
                  </div>
                </div>
                <div className="font-bold text-slate-900 dark:text-white text-right shrink-0 tabular-nums">
                  {today && (next === null ? 'Yapıldı' : days === 0 ? 'Bugün' : `${days} gün`)}
                </div>
              </li>
            );
          })}
        </ul>
        <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed space-y-2">
          <p>
            Tarihleri {formatDay(EXAMS_CHECKED_AT)} günü resmî takvimlerden kontrol ettik. Kurumlar tarih değiştirebilir; başvurudan önce resmî sayfaya bakın.
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-2">
            {Object.values(EXAM_SOURCES).map((s) => (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                {s.label} <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ))}
            <Link
              href="/kategori/egitim-sinavlar/osym-2027-sinav-takvimi-basvuru-ve-sonuc-tarihleri"
              className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              ÖSYM 2027 takvimi yazımız
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
