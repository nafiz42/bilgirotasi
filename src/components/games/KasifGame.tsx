'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { Maximize, Play } from 'lucide-react';

export default function KasifGame() {
  const [started, setStarted] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  return (
    <div className="space-y-4">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#1f3333]">
        {started ? (
          <iframe
            ref={frame}
            src="/kasif-oyunu/index.html"
            title="Kaşif oyunu"
            allow="fullscreen; autoplay; gamepad"
            className="absolute inset-0 h-full w-full border-0"
            onLoad={() => frame.current?.focus()}
          />
        ) : (
          <>
            <Image
              src="/kasif-oyunu/kapak.jpg"
              alt="Kaşif, ormandaki kampında ayakta duruyor"
              fill
              sizes="(min-width: 896px) 832px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/60 to-transparent p-4 sm:p-8">
              {/* Oyun dosyası büyük olduğu için yalnızca istenince indirilir. */}
              <button
                type="button"
                onClick={() => setStarted(true)}
                className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 text-base font-black text-white hover:bg-blue-700"
              >
                <Play className="h-5 w-5" /> Oyna
              </button>
            </div>
          </>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600 dark:text-slate-300">
        <p>Bilgisayarda klavyeyle oynanır. Telefon ve tablet kontrolleri henüz yok.</p>
        {started && (
          <button
            type="button"
            onClick={() => {
              frame.current?.requestFullscreen?.();
              frame.current?.focus();
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 font-bold text-slate-900 hover:border-blue-500 dark:border-slate-700 dark:text-white"
          >
            <Maximize className="h-4 w-4" /> Tam ekran
          </button>
        )}
      </div>
    </div>
  );
}
