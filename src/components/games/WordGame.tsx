'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { CornerDownLeft, Delete, RotateCcw, Share2 } from 'lucide-react';
import { WORDS, getDailyWord, getDayKey, getDayNumber } from '@/data/word-list';
import { readStore, writeStore } from './useClientReady';

type Mark = 'dogru' | 'yerinde-degil' | 'yok';
type Mode = 'gunluk' | 'serbest';

interface Stats {
  played: number;
  won: number;
  streak: number;
  best: number;
  lastWonDay: number;
}

const LENGTH = 5;
const MAX_GUESSES = 6;
const ROWS = ['ertyuıopğü', 'asdfghjklşi', 'zcvbnmöç'];
const LETTERS = new Set(ROWS.join(''));
const EMPTY_STATS: Stats = { played: 0, won: 0, streak: 0, best: 0, lastWonDay: 0 };

const MARK_LABEL: Record<Mark, string> = {
  dogru: 'doğru yerde',
  'yerinde-degil': 'kelimede var, yeri yanlış',
  yok: 'kelimede yok'
};
const MARK_CLASS: Record<Mark, string> = {
  dogru: 'bg-emerald-700 border-emerald-700 text-white',
  'yerinde-degil': 'bg-amber-400 border-amber-400 text-slate-950',
  yok: 'bg-slate-500 border-slate-500 text-white dark:bg-slate-700 dark:border-slate-700'
};
const MARK_EMOJI: Record<Mark, string> = { dogru: '🟩', 'yerinde-degil': '🟨', yok: '⬛' };

const upper = (s: string) => s.toLocaleUpperCase('tr-TR');

/** Önce doğru yerdeki harfler ayrılır; tekrar eden harfler kelimedeki sayısı kadar işaretlenir. */
function scoreGuess(guess: string, answer: string): Mark[] {
  const marks: Mark[] = Array(LENGTH).fill('yok');
  const left: Record<string, number> = {};
  for (let i = 0; i < LENGTH; i++) {
    if (guess[i] === answer[i]) marks[i] = 'dogru';
    else left[answer[i]] = (left[answer[i]] ?? 0) + 1;
  }
  for (let i = 0; i < LENGTH; i++) {
    if (marks[i] !== 'dogru' && left[guess[i]] > 0) {
      marks[i] = 'yerinde-degil';
      left[guess[i]]--;
    }
  }
  return marks;
}

function randomWord(except: string): string {
  let word = except;
  while (word === except) word = WORDS[Math.floor(Math.random() * WORDS.length)];
  return word;
}

export default function WordGame() {
  const [dayKey] = useState(() => getDayKey());
  const [mode, setMode] = useState<Mode>('gunluk');
  const [dailyGuesses, setDailyGuesses] = useState<string[]>(() => {
    const saved = readStore<{ day: string; guesses: string[] } | null>('br-kelime-gunluk', null);
    return saved?.day === dayKey && Array.isArray(saved.guesses) ? saved.guesses : [];
  });
  const [freeAnswer, setFreeAnswer] = useState(() => randomWord(getDailyWord(dayKey)));
  const [freeGuesses, setFreeGuesses] = useState<string[]>([]);
  const [draft, setDraft] = useState('');
  const [stats, setStats] = useState<Stats>(() => readStore('br-kelime-istatistik', EMPTY_STATS));
  const [message, setMessage] = useState('');

  const daily = mode === 'gunluk';
  const answer = daily ? getDailyWord(dayKey) : freeAnswer;
  const guesses = daily ? dailyGuesses : freeGuesses;
  const won = guesses.includes(answer);
  const finished = won || guesses.length >= MAX_GUESSES;

  const submit = useCallback(() => {
    if (draft.length < LENGTH) {
      setMessage('Beş harfli bir kelime yazın.');
      return;
    }
    if (guesses.includes(draft)) {
      setMessage('Bu kelimeyi zaten denediniz.');
      return;
    }
    const next = [...guesses, draft];
    setDraft('');
    setMessage('');
    if (!daily) {
      setFreeGuesses(next);
      return;
    }
    setDailyGuesses(next);
    writeStore('br-kelime-gunluk', { day: dayKey, guesses: next });
    const isWin = draft === answer;
    if (isWin || next.length >= MAX_GUESSES) {
      const today = getDayNumber(dayKey);
      const streak = isWin ? (stats.lastWonDay === today - 1 ? stats.streak + 1 : 1) : 0;
      const updated: Stats = {
        played: stats.played + 1,
        won: stats.won + (isWin ? 1 : 0),
        streak,
        best: Math.max(stats.best, streak),
        lastWonDay: isWin ? today : stats.lastWonDay
      };
      setStats(updated);
      writeStore('br-kelime-istatistik', updated);
    }
  }, [answer, daily, dayKey, draft, guesses, stats]);

  const press = useCallback(
    (key: string) => {
      if (finished) return;
      if (key === 'enter') submit();
      else if (key === 'sil') setDraft((d) => d.slice(0, -1));
      else if (LETTERS.has(key)) {
        setMessage('');
        setDraft((d) => (d.length < LENGTH ? d + key : d));
      }
    },
    [finished, submit]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement;
      if (target.closest('input, textarea, select')) return;
      if (e.key === 'Enter') {
        // Odak bir düğme veya bağlantıdaysa Enter onu çalıştırsın.
        if (!target.closest('button, a')) press('enter');
      } else if (e.key === 'Backspace') press('sil');
      else if (e.key.length === 1) press(e.key.toLocaleLowerCase('tr-TR'));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [press]);

  const marks = guesses.map((g) => scoreGuess(g, answer));
  const keyMarks: Record<string, Mark> = {};
  guesses.forEach((g, r) =>
    [...g].forEach((letter, i) => {
      const mark = marks[r][i];
      const old = keyMarks[letter];
      if (!old || mark === 'dogru' || (mark === 'yerinde-degil' && old === 'yok')) keyMarks[letter] = mark;
    })
  );

  const switchMode = (next: Mode) => {
    setMode(next);
    setDraft('');
    setMessage('');
  };

  const newFreeGame = () => {
    setFreeAnswer(randomWord(freeAnswer));
    setFreeGuesses([]);
    switchMode('serbest');
  };

  const share = async () => {
    const title = `Kelime Tahmin #${getDayNumber(dayKey)} ${won ? guesses.length : 'X'}/${MAX_GUESSES}`;
    const grid = marks.map((row) => row.map((m) => MARK_EMOJI[m]).join('')).join('\n');
    try {
      await navigator.clipboard.writeText(
        `${title}\n${grid}\nhttps://www.bilgirotasi.tr/oyunlar/kelime-tahmin`
      );
      setMessage('Sonuç kopyalandı. Kelime, paylaşımda görünmez.');
    } catch {
      setMessage('Tarayıcı kopyalamaya izin vermedi.');
    }
  };

  const status = won
    ? `Tebrikler! ${guesses.length}. denemede buldunuz: ${upper(answer)}`
    : finished
      ? `Doğru kelime: ${upper(answer)}`
      : '';

  return (
    <div className="space-y-5">
      <div className="flex justify-center gap-2" role="group" aria-label="Oyun türü">
        {(['gunluk', 'serbest'] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => switchMode(m)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
              mode === m
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {m === 'gunluk' ? 'Günün kelimesi' : 'Serbest oyun'}
          </button>
        ))}
      </div>

      <div className="grid gap-1.5 w-full max-w-[18rem] mx-auto" data-testid="kelime-tahta">
        {Array.from({ length: MAX_GUESSES }, (_, r) => {
          const guess = guesses[r];
          const text = guess ?? (r === guesses.length && !finished ? draft : '');
          return (
            <div key={r} className="grid grid-cols-5 gap-1.5">
              {Array.from({ length: LENGTH }, (_, i) => {
                const letter = text[i] ?? '';
                const mark = guess ? marks[r][i] : null;
                return (
                  <div
                    key={i}
                    role="img"
                    aria-label={letter ? `${upper(letter)}${mark ? `, ${MARK_LABEL[mark]}` : ''}` : 'boş'}
                    className={`aspect-square flex items-center justify-center rounded-lg border-2 text-2xl font-black transition-colors ${
                      mark
                        ? MARK_CLASS[mark]
                        : letter
                          ? 'border-slate-500 dark:border-slate-400 text-slate-900 dark:text-white'
                          : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {upper(letter)}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      <p aria-live="polite" className="min-h-6 text-center text-sm font-bold text-slate-900 dark:text-white">
        {message || status}
      </p>

      {finished ? (
        <div className="flex flex-wrap justify-center gap-2">
          {daily && (
            <button
              type="button"
              onClick={share}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold"
            >
              <Share2 className="w-4 h-4" /> Sonucu kopyala
            </button>
          )}
          <button
            type="button"
            onClick={newFreeGame}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-sm font-bold"
          >
            <RotateCcw className="w-4 h-4" /> Yeni serbest oyun
          </button>
        </div>
      ) : (
        <div className="space-y-1.5 max-w-xl mx-auto select-none touch-manipulation">
          {ROWS.map((row, r) => (
            <div key={row} className="flex justify-center gap-1 sm:gap-1.5">
              {r === 2 && (
                <KeyButton label="Tahmini gönder" wide onPress={() => press('enter')}>
                  <CornerDownLeft className="w-4 h-4" />
                </KeyButton>
              )}
              {[...row].map((letter) => (
                <KeyButton
                  key={letter}
                  label={`${upper(letter)}${keyMarks[letter] ? `, ${MARK_LABEL[keyMarks[letter]]}` : ''}`}
                  mark={keyMarks[letter]}
                  onPress={() => press(letter)}
                >
                  {upper(letter)}
                </KeyButton>
              ))}
              {r === 2 && (
                <KeyButton label="Son harfi sil" wide onPress={() => press('sil')}>
                  <Delete className="w-4 h-4" />
                </KeyButton>
              )}
            </div>
          ))}
        </div>
      )}

      <dl className="grid grid-cols-4 gap-2 max-w-md mx-auto text-center">
        {[
          ['Oynanan', stats.played],
          ['Kazanılan', stats.won],
          ['Seri', stats.streak],
          ['En iyi seri', stats.best]
        ].map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-[11px] text-slate-500 dark:text-slate-400">{label}</dt>
            <dd className="text-lg font-black text-slate-900 dark:text-white">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function KeyButton({
  children,
  label,
  mark,
  wide,
  onPress
}: {
  children: React.ReactNode;
  label: string;
  mark?: Mark;
  wide?: boolean;
  onPress: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      // Fareyle tıklanınca odak düğmede kalmasın; fiziksel Enter tahmini göndersin.
      onMouseDown={(e) => e.preventDefault()}
      onClick={onPress}
      className={`h-12 min-w-0 rounded-lg text-sm font-bold flex items-center justify-center transition-colors ${
        wide ? 'flex-[1.5]' : 'flex-1'
      } ${
        mark
          ? MARK_CLASS[mark]
          : 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-700'
      }`}
    >
      {children}
    </button>
  );
}
