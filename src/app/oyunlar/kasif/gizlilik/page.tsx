import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Kaşif: Forest Survivor Gizlilik Politikası',
  description: 'Kaşif: Forest Survivor oyununun Android ve iPhone sürümünde hangi verilerin nerede tutulduğunu açıklar.',
  alternates: { canonical: '/oyunlar/kasif/gizlilik' }
};

const sections: { heading: string; paragraphs: string[] }[] = [
  {
    heading: 'Hangi veriler toplanıyor?',
    paragraphs: [
      'Kaşif: Forest Survivor kişisel veri toplamaz. Üyelik istemez; adınızı, e-posta adresinizi, konumunuzu, rehberinizi, kameranızı veya mikrofonunuzu kullanmaz.',
      'Oyunda reklam, uygulama içi satın alma, sohbet ve kullanım takibi yapan bir araç yoktur.'
    ]
  },
  {
    heading: 'Oyun kaydı nerede duruyor?',
    paragraphs: [
      'Gün sayısı, eşyalar ve yapılar gibi oyun ilerlemeniz yalnızca kendi cihazınızda saklanır ve bize gönderilmez. Cihazınızın yedekleme özelliği açıksa kayıt, Google veya Apple hesabınızdaki yedeğe de girebilir.',
      'Kaydı silmek için oyunda “Yeni oyun”u seçebilir veya uygulamayı kaldırabilirsiniz.'
    ]
  },
  {
    heading: 'Çocukların gizliliği',
    paragraphs: [
      'Oyun hiçbir yaştan oyuncudan kişisel veri toplamaz. Gece sahneleri karanlık ve ürkütücü olduğu için küçük çocuklara önerilmez.'
    ]
  },
  {
    heading: 'Uygulama mağazaları',
    paragraphs: [
      'Uygulamayı indirdiğiniz Google Play veya App Store, kendi gizlilik politikasına göre indirme ve çökme bilgisi toplayabilir. Bu bilgiler bize kimliğinizi göstermeden, toplu olarak ulaşır.'
    ]
  },
  {
    heading: 'Değişiklikler',
    paragraphs: [
      'İleride reklam veya bulut kaydı eklenirse bu sayfa, yeni sürüm yayınlanmadan önce güncellenir.'
    ]
  }
];

export default function KasifPrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <Breadcrumbs
        items={[{ label: 'Mini Oyunlar', href: '/oyunlar' }, { label: 'Kaşif', href: '/oyunlar/kasif' }, { label: 'Gizlilik' }]}
      />
      <header className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">Kaşif: Forest Survivor Gizlilik Politikası</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">Son güncelleme: 2 Ocak 2027. Android ve iPhone uygulaması için geçerlidir.</p>
      </header>
      {sections.map((s) => (
        <section key={s.heading} className="space-y-2 text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">{s.heading}</h2>
          {s.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>
      ))}
      <p className="text-slate-700 dark:text-slate-300">
        Sorularınız için{' '}
        <Link href="/iletisim" className="font-semibold text-blue-600 dark:text-blue-400 underline">
          iletişim sayfasından
        </Link>{' '}
        bize yazabilirsiniz.
      </p>
    </div>
  );
}
