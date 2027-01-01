'use client';

import React from 'react';
import type { GameSlug } from '@/data/games';
import { useClientReady } from './useClientReady';
import WordGame from './WordGame';
import MemoryGame from './MemoryGame';
import ReactionGame from './ReactionGame';
import KasifGame from './KasifGame';

const gameMap: Record<GameSlug, React.ComponentType> = {
  'kelime-tahmin': WordGame,
  'hafiza-kartlari': MemoryGame,
  'tepki-suresi-testi': ReactionGame,
  kasif: KasifGame
};

export default function GameRunner({ slug }: { slug: GameSlug }) {
  const ready = useClientReady();
  const Game = gameMap[slug];

  return (
    <section
      aria-label="Oyun alanı"
      className="p-3 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800"
    >
      {ready ? (
        <Game />
      ) : (
        <div className="min-h-[32rem] flex items-center justify-center text-sm text-slate-500 dark:text-slate-400">
          Oyun yükleniyor…
        </div>
      )}
    </section>
  );
}
