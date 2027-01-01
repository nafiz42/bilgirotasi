import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/kategori/oyun-donanim/gta-6-pc-gereksinimleri-hakkinda-dogrulama-rehberi',
        destination: '/kategori/oyun-donanim/gta-6-pc-ne-zaman-cikacak-ve-on-yukleme-nasil-yapilir',
        permanent: true
      },
      {
        source: '/kategori/teknoloji-mobil/instagram-hesabi-gecici-ve-kalici-kapatma-adimlari',
        destination: '/kategori/teknoloji-mobil/instagram-hesap-dondurma-gecici-kapatma-linki',
        permanent: true
      },
      {
        source: '/kategori/pratik-bilgiler/kombide-dogalgaz-tasarrufu-saglayan-oda-termostati-ve-petek-ayarlari',
        destination: '/kategori/pratik-bilgiler/dogalgaz-faturasini-dusurme-ve-kombi-ayarlari',
        permanent: true
      },
      {
        source: '/kategori/egitim-sinavlar/pomodoro-teknigi-ve-aralikli-tekrar-ile-verimli-ders-calisma',
        destination: '/kategori/egitim-sinavlar/verimli-ders-calisma-teknikleri-pomodoro-aktif-hatirlama',
        permanent: true
      },
      {
        source: '/kategori/egitim-sinavlar/osym-ais-sifre-yenileme-ve-e-devlet-ile-giris-rehberi',
        destination: '/kategori/egitim-sinavlar/osym-ais-aday-islemleri-sistemi-basvuru-ve-tercih-rehberi',
        permanent: true
      },
      {
        source: '/kategori/oyun-donanim/epic-games-ucretsiz-oyunlari-kasim-2026-mark-of-the-deep',
        destination: '/kategori/oyun-donanim/epic-games-ucretsiz-oyun-alma-ve-haftalik-takvim-rehberi',
        permanent: true
      }
    ];
  }
};

export default nextConfig;
