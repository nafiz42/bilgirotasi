import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import GameRunner from '@/components/games/GameRunner';
import { games, getGameBySlug } from '@/data/games';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return games.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) return { title: 'Oyun Bulunamadı' };

  return {
    title: game.title,
    description: game.description,
    alternates: { canonical: `/oyunlar/${game.slug}` },
    openGraph: {
      title: `${game.title} | Bilgi Rotası`,
      description: game.description,
      url: `https://www.bilgirotasi.tr/oyunlar/${game.slug}`,
      type: 'website'
    }
  };
}

const card =
  'p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800';
const heading = 'text-lg sm:text-xl font-black text-slate-900 dark:text-white';
const body = 'text-sm text-slate-700 dark:text-slate-300 leading-relaxed';

export default async function GamePage({ params }: PageProps) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) notFound();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: game.title,
    description: game.description,
    url: `https://www.bilgirotasi.tr/oyunlar/${game.slug}`,
    applicationCategory: 'GameApplication',
    operatingSystem: 'All',
    inLanguage: 'tr',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <Breadcrumbs items={[{ label: 'Mini Oyunlar', href: '/oyunlar' }, { label: game.shortTitle }]} />

      <header className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">{game.title}</h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">{game.lead}</p>
      </header>

      <GameRunner slug={game.slug} />

      <section className={`${card} space-y-4`}>
        <h2 className={heading}>Nasıl oynanır?</h2>
        <ol className={`${body} space-y-2 list-decimal pl-5`}>
          {game.howTo.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <article className={`${card} space-y-8`}>
        {game.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className={heading}>{section.heading}</h2>
            {section.paragraphs.map((p) => (
              <p key={p} className={body}>
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className={`${body} space-y-2 list-disc pl-5`}>
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>

      <section className={`${card} space-y-5`}>
        <h2 className={heading}>Sıkça Sorulan Sorular</h2>
        {game.faqs.map((faq) => (
          <div key={faq.question} className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">{faq.question}</h3>
            <p className={body}>{faq.answer}</p>
          </div>
        ))}
      </section>

      <nav aria-label="İlgili sayfalar" className="space-y-3">
        <h2 className={heading}>Diğer oyunlar ve ilgili sayfalar</h2>
        <ul className="grid sm:grid-cols-2 gap-3">
          {[
            ...games
              .filter((g) => g.slug !== game.slug)
              .map((g) => ({ label: g.shortTitle, href: `/oyunlar/${g.slug}` })),
            ...(game.related ?? [])
          ].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 text-sm font-bold text-slate-900 dark:text-white transition-colors"
              >
                {item.label}
                <ArrowRight className="w-4 h-4 shrink-0 text-blue-600 dark:text-blue-400" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
