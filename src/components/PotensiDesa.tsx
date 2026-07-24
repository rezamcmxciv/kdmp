import React from 'react';
import { Sprout, Store, Gift, Mountain, UtensilsCrossed, Beef, Sparkles } from 'lucide-react';
import { VillagePotential } from '../types';

export const PotensiDesa: React.FC = () => {
  const potentials: VillagePotential[] = [
    {
      id: 'pertanian',
      title: 'Pertanian Hortikultura & Teh',
      category: 'Sektor Utama',
      description:
        'Lahan subur perbukitan Cikadut menghasilkan komoditas cabai merah, kubis, tomat, bawang daun, serta kebun teh hijau kualitas ekspor.',
      image: 'https://picsum.photos/seed/pertanian-cikadut/600/400',
      stats: '250+ Hektar Lahan Tani',
      iconName: 'Sprout',
    },
    {
      id: 'umkm-olahan',
      title: 'UMKM Olahan Pangan Lokal',
      category: 'Industri Kreatif',
      description:
        'Produksi olahan kripik tempe renyah, olahan singkong, kopi bubuk Cimenyan, dan olahan sambal kemasan siap konsumsi.',
      image: 'https://picsum.photos/seed/umkm-cikadut/600/400',
      stats: '48 Usaha Binaan',
      iconName: 'Store',
    },
    {
      id: 'kerajinan',
      title: 'Kerajinan Tangan & Souvenir',
      badge: 'Ekonomi Seni',
      category: 'Kerajinan',
      description:
        'Seni anyaman bambu, olahan kayu hias, serta souvenir tradisional khas pedesaan Jawa Barat buatan pengrajin Cikadut.',
      image: 'https://picsum.photos/seed/kerajinan-cikadut/600/400',
      stats: '15 Kelompok Pengrajin',
      iconName: 'Gift',
    },
    {
      id: 'wisata',
      title: 'Wisata Perbukitan & Perkemahan',
      category: 'Pariwisata',
      description:
        'Panorama alam perbukitan Cimenyan, spot sunrise menawan, area kemping keluarga, dan trek bersepeda gunung.',
      image: 'https://picsum.photos/seed/wisata-cikadut/600/400',
      stats: '3 Destinasi Alam',
      iconName: 'Mountain',
    },
    {
      id: 'kuliner',
      title: 'Kuliner Tradisional Khas Sunda',
      category: 'Kuliner',
      description:
        'Sajian khas nasi liwet pasundan, peuyeum Bandung, tutug oncom, dan kudapan khas pedesaan bernuansa nostalgia.',
      image: 'https://picsum.photos/seed/kuliner-cikadut/600/400',
      stats: '20+ Warung Kuliner Desa',
      iconName: 'UtensilsCrossed',
    },
    {
      id: 'peternakan',
      title: 'Peternakan Sapi & Kambing',
      category: 'Peternakan',
      description:
        'Budidaya ternak sapi perah penghasil susu segar serta peternakan kambing etawa dan domba komersial.',
      image: 'https://picsum.photos/seed/peternakan-cikadut/600/400',
      stats: '120+ Ekor Ternak Produktif',
      iconName: 'Beef',
    },
  ];

  return (
    <section id="potensi" className="py-20 bg-slate-50 dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#1b5e20]/10 text-[#1b5e20] dark:text-emerald-400 text-[10px] font-black rounded-full uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Kekayaan Lokal Cikadut</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Potensi Ekonomi Desa Cikadut
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Sumber daya alam dan kreativitas warga yang siap dikembangkan secara terpadu melalui Koperasi Merah Putih.
          </p>
        </div>

        {/* Grid Potensi */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {potentials.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 hover:border-[#ce1126]/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  <span className="absolute top-3 left-3 bg-[#1b5e20] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow">
                    {item.category}
                  </span>

                  <span className="absolute bottom-3 right-3 bg-[#d4af37] text-slate-900 text-xs font-black px-3.5 py-1 rounded-full shadow">
                    {item.stats}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#ce1126] dark:group-hover:text-red-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <a
                  href="#pendaftaran"
                  className="w-full inline-flex items-center justify-center gap-2 bg-slate-50 dark:bg-slate-800 hover:bg-[#ce1126] hover:text-white text-slate-800 dark:text-slate-200 text-xs font-bold uppercase tracking-wider py-3 rounded-xl transition-all"
                >
                  <span>Dukung & Gabung Anggota</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
