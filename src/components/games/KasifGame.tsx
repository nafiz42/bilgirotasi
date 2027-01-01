'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Maximize, Play, X } from 'lucide-react';

type LockableOrientation = ScreenOrientation & { lock?: (orientation: 'landscape') => Promise<void> };

const isTouch = () => window.matchMedia('(pointer: coarse)').matches;

export default function KasifGame() {
  const [started, setStarted] = useState(false);
  // iPhone ve bazı tarayıcılar gerçek tam ekranı açmaz; bu yüzden oyun önce sayfanın üstüne yayılır.
  const [overlay, setOverlay] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const onChange = () => {
      if (!document.fullscreenElement) setOverlay(false);
    };
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  useEffect(() => {
    if (!overlay) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, [overlay]);

  const enlarge = async () => {
    setOverlay(true);
    frame.current?.focus();
    try {
      await box.current?.requestFullscreen?.();
      if (isTouch()) await (screen.orientation as LockableOrientation).lock?.('landscape');
    } catch {
      // Gerçek tam ekran açılmazsa oyun pencerenin tamamında devam eder.
    }
  };

  const close = () => {
    setOverlay(false);
    if (document.fullscreenElement) void document.exitFullscreen();
    frame.current?.focus();
  };

  return (
    <div className="space-y-4">
      <div
        ref={box}
        className={
          overlay
            ? 'fixed inset-0 z-[100] h-dvh w-screen bg-[#1f3333]'
            : 'relative aspect-video overflow-hidden rounded-2xl bg-[#1f3333]'
        }
      >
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
              alt="Sisli ormanda, elinde baltayla kütüklerden yapılmış kulübeye bakan oyuncunun gözünden görünüm"
              fill
              sizes="(min-width: 896px) 832px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/60 to-transparent p-4 sm:p-8">
              {/* Oyun dosyası büyük olduğu için yalnızca istenince indirilir. */}
              <button
                type="button"
                onClick={() => {
                  setStarted(true);
                  if (isTouch()) void enlarge();
                }}
                className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 text-base font-black text-white hover:bg-blue-700"
              >
                <Play className="h-5 w-5" /> Oyna
              </button>
            </div>
          </>
        )}
        {overlay && (
          <button
            type="button"
            onClick={close}
            aria-label="Oyunu küçült"
            className="absolute left-3 top-[max(6.75rem,30vh)] flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-white"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600 dark:text-slate-300">
        <p>Bilgisayarda klavyeyle, telefonda ekrandaki kontrollerle oynanır. Telefonu yatay tutun; oyun yaklaşık 30 MB indirir.</p>
        {started && (
          <button
            type="button"
            onClick={() => void enlarge()}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 font-bold text-slate-900 hover:border-blue-500 dark:border-slate-700 dark:text-white"
          >
            <Maximize className="h-4 w-4" /> Tam ekran
          </button>
        )}
      </div>
    </div>
  );
}
