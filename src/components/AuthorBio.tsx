import React from 'react';
import Link from 'next/link';
import { Author } from '@/types';
import { ShieldCheck } from 'lucide-react';

export default function AuthorBio({ author }: { author: Author }) {
  return (
    <div className="my-8 p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/90 dark:border-slate-800 transition-colors">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
        {author.avatar && (
          <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-2xl overflow-hidden ring-2 ring-blue-500/20 shadow-xs bg-slate-200 dark:bg-slate-800">
            <img
              src={author.avatar}
              alt={author.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        )}

        <div className="flex-1 space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Doğrulanmış İçerik Uzmanı</span>
              </div>
              <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                {author.name}
              </h4>
            </div>

            <Link
              href="/hakkimizda"
              className="text-[11px] font-medium text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 underline"
            >
              Yayın İlkelerimiz &rarr;
            </Link>
          </div>

          <p className="text-xs text-blue-600/90 dark:text-blue-400/90 font-medium">
            {author.role}
          </p>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {author.bio}
          </p>
        </div>
      </div>
    </div>
  );
}
