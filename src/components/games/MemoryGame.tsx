'use client';

import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { readStore, writeStore } from './useClientReady';

type Level = 'kolay' | 'orta' | 'zor';

interface Card {
  symbol: string;
  name: string;
  matched: boolean;
}

interface Best {
  moves: number;
  seconds: number;
}

const LEVELS: Record<Level, { label: string; pairs: number; grid: string }> = {
  kolay: { label: 'Kolay', pairs: 6, grid: 'grid-cols-3 sm:grid-cols-4 max-w-md' },
  orta: { label: 'Orta', pairs: 8, grid: 'grid-cols-4 max-w-md' },
  zor: { label: 'Zor', pairs: 12, grid: 'grid-cols-4 sm:grid-cols-6 max-w-2xl' }
};

const SYMBOLS: [string, string][] = [
  ['🧭', 'pusula'],
  ['🚀', 'roket'],
  ['🎧', 'kulaklık'],
  ['📚', 'kitaplar'],
  ['🍒', 'kiraz'],
  ['⚽', 'top'],
  ['🌵', 'kaktüs'],
  ['🐙', 'ahtapot'],
  ['🎲', 'zar'],
  ['🔑', 'anahtar'],
  ['🌙', 'ay'],
  ['🎈', 'balon']
];

function shuffle<T>(items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function deal(level: Level): Card[] {
  const chosen = shuffle(SYMBOLS).slice(0, LEVELS[level].pairs);
  return shuffle([...chosen, ...chosen]).map(([symbol, name]) => ({ symbol, name, matched: false }));
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function MemoryGame() {
  const [level, setLevel] = useState<Level>('orta');
  const [cards, setCards] = useState<Card[]>(() => deal('orta'));
  const [open, setOpen] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [bests, setBests] = useState<Partial<Record<Level, Best>>>(() => readStore('br-hafiza-rekor', {}));
  const [newBest, setNewBest] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);

  const done = cards.every((c) => c.matched);
  const found = cards.filter((c) => c.matched).length / 2;

  useEffect(() => {
    if (startedAt === null || done) return;
    const id = window.setInterval(() => setSeconds(Math.max(0, Math.floor((performance.now() - startedAt) / 1000))), 250);
    return () => window.clearInterval(id);
  }, [startedAt, done]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const restart = (next: Level) => {
    window.clearTimeout(closeTimer.current);
    setLevel(next);
    setCards(deal(next));
    setOpen([]);
    setMoves(0);
    setStartedAt(null);
    setSeconds(0);
    setNewBest(false);
  };

  const flip = (index: number, now: number) => {
    if (open.length === 2 || open.includes(index) || cards[index].matched) return;
    const start = startedAt ?? now;
    if (startedAt === null) setStartedAt(now);

    if (open.length === 0) {
      setOpen([index]);
      return;
    }

    const first = open[0];
    const totalMoves = moves + 1;
    setMoves(totalMoves);

    if (cards[first].symbol !== cards[index].symbol) {
      setOpen([first, index]);
      closeTimer.current = window.setTimeout(() => setOpen([]), 900);
      return;
    }

    const next = cards.map((c, i) => (i === first || i === index ? { ...c, matched: true } : c));
    setCards(next);
    setOpen([]);
    if (next.every((c) => c.matched)) {
      const total = Math.floor((now - start) / 1000);
      setSeconds(total);
      const old = bests[level];
      if (!old || totalMoves < old.moves || (totalMoves === old.moves && total < old.seconds)) {
        const updated = { ...bests, [level]: { moves: totalMoves, seconds: total } };
        setBests(updated);
        setNewBest(true);
        writeStore('br-hafiza-rekor', updated);
      }
    }
  };

  const best = bests[level];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Zorluk">
        {(Object.keys(LEVELS) as Level[]).map((l) => (
          <button
            key={l}
            type="button"
            aria-pressed={level === l}
            onClick={() => restart(l)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
              level === l
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {LEVELS[l].label}
          </button>
        ))}
      </div>

      <div className="flex justify-center gap-6 text-sm text-slate-600 dark:text-slate-300 tabular-nums">
        <span>
          Hamle <strong className="text-slate-900 dark:text-white">{moves}</strong>
        </span>
        <span>
          Süre <strong className="text-slate-900 dark:text-white">{clock(seconds)}</strong>
        </span>
        <span>
          Eş <strong className="text-slate-900 dark:text-white">{found}/{LEVELS[level].pairs}</strong>
        </span>
      </div>

      <div className={`grid gap-2 mx-auto ${LEVELS[level].grid}`} data-testid="hafiza-tahta">
        {cards.map((card, i) => {
          const visible = card.matched || open.includes(i);
          return (
            <button
              key={i}
              type="button"
              onClick={(e) => flip(i, e.timeStamp)}
              aria-label={`Kart ${i + 1}: ${visible ? card.name : 'kapalı'}${card.matched ? ', eşleşti' : ''}`}
              className={`aspect-square rounded-2xl text-3xl sm:text-4xl flex items-center justify-center border-2 transition-colors touch-manipulation ${
                card.matched
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500'
                  : visible
                    ? 'bg-white dark:bg-slate-800 border-blue-500'
                    : 'bg-blue-600 border-blue-600 hover:bg-blue-700 dark:bg-blue-800 dark:border-blue-800 dark:hover:bg-blue-700'
              }`}
            >
              <span aria-hidden="true">{visible ? card.symbol : ''}</span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="min-h-6 text-center text-sm font-bold text-slate-900 dark:text-white">
        {done && `Bitti! ${moves} hamle, ${clock(seconds)}.${newBest ? ' Bu seviyede yeni rekorunuz.' : ''}`}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => restart(level)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold"
        >
          <RotateCcw className="w-4 h-4" /> {done ? 'Tekrar oyna' : 'Baştan başla'}
        </button>
        {best && (
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {LEVELS[level].label} rekorunuz: {best.moves} hamle, {clock(best.seconds)}
          </span>
        )}
      </div>
    </div>
  );
}
