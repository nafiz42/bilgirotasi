'use client';

import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { readStore, writeStore } from './useClientReady';

type Phase = 'hazir' | 'bekle' | 'bas' | 'erken' | 'sonuc' | 'bitti';

const ROUNDS = 5;
const average = (list: number[]) => Math.round(list.reduce((a, b) => a + b, 0) / list.length);

const PANEL: Record<Phase, string> = {
  hazir: 'bg-blue-600 text-white',
  bekle: 'bg-slate-800 text-white',
  bas: 'bg-emerald-400 text-slate-950',
  erken: 'bg-amber-400 text-slate-950',
  sonuc: 'bg-blue-600 text-white',
  bitti: 'bg-blue-700 text-white'
};

export default function ReactionGame() {
  const [phase, setPhase] = useState<Phase>('hazir');
  const [times, setTimes] = useState<number[]>([]);
  const [best, setBest] = useState<number | null>(() => readStore<number | null>('br-tepki-rekor', null));
  const [newBest, setNewBest] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const shownAt = useRef(0);
  const endedAt = useRef(-Infinity);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const wait = () => {
    setPhase('bekle');
    timer.current = window.setTimeout(
      () => {
        shownAt.current = performance.now();
        setPhase('bas');
        // Rengin ekrana çizildiği kareye mümkün olduğunca yakın bir başlangıç al.
        window.requestAnimationFrame(() => {
          shownAt.current = performance.now();
        });
      },
      1500 + Math.random() * 2500
    );
  };

  const act = (at: number) => {
    if (phase === 'bekle') {
      window.clearTimeout(timer.current);
      setPhase('erken');
      return;
    }
    if (phase === 'bas') {
      const next = [...times, Math.max(1, Math.round(at - shownAt.current))];
      setTimes(next);
      endedAt.current = at;
      if (next.length < ROUNDS) {
        setPhase('sonuc');
        return;
      }
      const score = average(next);
      if (best === null || score < best) {
        setBest(score);
        setNewBest(true);
        writeStore('br-tepki-rekor', score);
      }
      setPhase('bitti');
      return;
    }
    // Yanlışlıkla yapılan çift dokunuş sonucu ekrandan silmesin.
    if (at - endedAt.current < 400) return;
    if (phase === 'bitti' || phase === 'hazir') {
      setTimes([]);
      setNewBest(false);
    }
    wait();
  };

  const reset = () => {
    window.clearTimeout(timer.current);
    setTimes([]);
    setNewBest(false);
    setPhase('hazir');
  };

  const last = times[times.length - 1];
  const text: Record<Phase, [string, string]> = {
    hazir: ['Başlamak için dokunun', 'Panel yeşile dönünce olabildiğince hızlı basın.'],
    bekle: ['Bekleyin…', 'Yeşil olmadan basmayın.'],
    bas: ['ŞİMDİ!', 'Basın!'],
    erken: ['Erken bastınız', 'Bu tur sayılmadı. Yeniden denemek için dokunun.'],
    sonuc: [`${last} ms`, `${times.length}/${ROUNDS} tur bitti. Devam etmek için dokunun.`],
    bitti: [
      `Ortalama ${times.length ? average(times) : 0} ms`,
      `${newBest ? 'Bu cihazdaki en iyi ortalamanız. ' : ''}Yeniden oynamak için dokunun.`
    ]
  };

  return (
    <div className="space-y-5">
      <button
        type="button"
        data-testid="tepki-panel"
        data-phase={phase}
        onPointerDown={(e) => {
          if (e.button === 0) act(performance.now());
        }}
        onKeyDown={(e) => {
          if (e.key !== ' ' && e.key !== 'Enter') return;
          e.preventDefault();
          if (!e.repeat) act(performance.now());
        }}
        onKeyUp={(e) => {
          if (e.key === ' ') e.preventDefault();
        }}
        onClick={(e) => {
          // Ekran okuyucuların gönderdiği, işaretçisiz tıklamalar.
          if (e.detail === 0 && (e.nativeEvent as PointerEvent).pointerType === '') act(performance.now());
        }}
        className={`w-full min-h-64 sm:min-h-72 rounded-3xl flex flex-col items-center justify-center gap-2 p-6 text-center select-none touch-manipulation focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-blue-500 ${PANEL[phase]}`}
      >
        <span className="text-3xl sm:text-5xl font-black tabular-nums">{text[phase][0]}</span>
        <span className="text-sm sm:text-base font-medium">{text[phase][1]}</span>
      </button>

      <ol className="grid grid-cols-5 gap-2 max-w-xl mx-auto" aria-label="Tur sonuçları">
        {Array.from({ length: ROUNDS }, (_, i) => (
          <li
            key={i}
            className="rounded-xl bg-slate-100 dark:bg-slate-800 py-2 text-center text-xs sm:text-sm font-bold tabular-nums text-slate-900 dark:text-white"
          >
            <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">{i + 1}. tur</span>
            {times[i] ? `${times[i]} ms` : '–'}
          </li>
        ))}
      </ol>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-sm font-bold"
        >
          <RotateCcw className="w-4 h-4" /> Sıfırla
        </button>
        {best !== null && (
          <span className="text-xs text-slate-500 dark:text-slate-400">En iyi 5 tur ortalamanız: {best} ms</span>
        )}
      </div>
    </div>
  );
}
