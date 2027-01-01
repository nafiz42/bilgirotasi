import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Axe, Grid2x2, SpellCheck, Timer } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { games, type GameSlug } from '@/data/games';

export const metadata: Metadata = {
  title: 'Mini Oyunlar: Kelime Tahmin, Hafıza, Tepki Testi, Kaşif',
  description:
    'Tarayıcıda oynanan ücretsiz mini oyunlar: günlük Türkçe kelime tahmin, hafıza kartları, tepki süresi testi ve Kaşif hayatta kalma oyunu. Üyelik ve indirme gerekmez.',
  alternates: { canonical: '/oyunlar' }
};

const iconMap: Record<GameSlug, React.ReactNode> = {
  'kelime-tahmin': <SpellCheck className="w-6 h-6" />,
  'hafiza-kartlari': <Grid2x2 className="w-6 h-6" />,
  'tepki-suresi-testi': <Timer className="w-6 h-6" />,
  kasif: <Axe className="w-6 h-6" />
};

export default function GamesHubPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <Breadcrumbs items={[{ label: 'Mini Oyunlar' }]} />

      <header className="space-y-3">
        <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">Mini Oyunlar</h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl">
          Kısa bir molada oynayabileceğiniz dört oyun. Hepsi doğrudan tarayıcıda açılır; üyelik, indirme veya ödeme yoktur.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {games.map((game) => (
          <Link
            key={game.slug}
            href={`/oyunlar/${game.slug}`}
            className="group flex flex-col p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 dark:hover:border-blue-500/50 transition-colors"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              {iconMap[game.slug]}
            </div>
            <h2 className="mt-4 text-lg font-extrabold text-slate-900 dark:text-white">{game.shortTitle}</h2>
            <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{game.lead}</p>
            <div className="pt-5 flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400">{game.duration}</span>
              <span className="inline-flex items-center gap-1 font-bold text-blue-600 dark:text-blue-400">
                Oyna <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <section className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">Hangi oyunu seçmeli?</h2>
        <p>
          Her gün birkaç dakikalık düzenli bir bulmaca istiyorsanız Kelime Tahmin uygundur; kelime herkese aynı sorulduğu için sonucunuzu arkadaşlarınızla karşılaştırabilirsiniz. Çocuklarla birlikte oynamak için Hafıza Kartları’nın Kolay seviyesi iyi bir başlangıçtır. Farenizin veya ekranınızın sonucu nasıl etkilediğini merak ediyorsanız Tepki Süresi Testi’ni iki farklı cihazda deneyin. Bilgisayar başındaysanız ve daha uzun bir oyun arıyorsanız Kaşif’te ağaç kesip ev yapabilirsiniz.
        </p>
        <p>
          Rekorlarınız ve istatistikleriniz yalnızca kendi tarayıcınızda saklanır. Tarayıcı verilerini temizlediğinizde silinir.
        </p>
      </section>
    </div>
  );
}
