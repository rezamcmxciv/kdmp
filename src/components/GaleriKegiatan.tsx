import React, { useState } from 'react';
import { Camera, Eye, X, Calendar, Tag, Image as ImageIcon } from 'lucide-react';
import { GalleryItem } from '../types';

export const GaleriKegiatan: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const galleryItems: GalleryItem[] = [
    {
      id: 'gal-1',
      title: 'Musyawarah Pendirian Koperasi Desa Cikadut',
      category: 'Musyawarah',
      date: '15 Maret 2026',
      image: 'https://picsum.photos/seed/musdes-cikadut/800/600',
      description:
        'Suasana Musyawarah Desa (Musdes) penetapan pendirian Koperasi Desa Merah Putih di Aula Kantor Desa Cikadut dihadiri 50+ tokoh masyarakat.',
    },
    {
      id: 'gal-2',
      title: 'Pelatihan Kewirausahaan & Branding UMKM',
      category: 'Pelatihan',
      date: '02 Mei 2026',
      image: 'https://picsum.photos/seed/pelatihan-cikadut/800/1000',
      description:
        'Kegiatan bimbingan teknis peningkatan mutu kemasan dan digitalisasi pemasaran produk olahan kripik dan kopi lokal Cikadut.',
    },
    {
      id: 'gal-3',
      title: 'Peninjauan Lahan Pertanian Sayur Cikadut',
      category: 'Pertanian',
      date: '18 Mei 2026',
      image: 'https://picsum.photos/seed/lahan-cikadut/800/500',
      description:
        'Pengurus koperasi bersama Dinas Pertanian Kab. Bandung meninjau perkebunan sayur hortikultura calon pemasok unit toko koperasi.',
    },
    {
      id: 'gal-4',
      title: 'Simbolis Penandatanganan Akta Notaris',
      category: 'Legalitas',
      date: '25 Mei 2026',
      image: 'https://picsum.photos/seed/notaris-cikadut/800/700',
      description:
        'Penandatanganan Akta Pendirian Koperasi Desa Merah Putih Desa Cikadut disaksikan Notaris dan Dinas Koperasi.',
    },
    {
      id: 'gal-5',
      title: 'Bazar UMKM & Pameran Produk Desa Cimenyan',
      category: 'UMKM',
      date: '10 Juni 2026',
      image: 'https://picsum.photos/seed/bazar-cikadut/800/600',
      description:
        'Stand pameran produk olahan makanan dan kerajinan khas Desa Cikadut pada Bazar UMKM Kecamatan Cimenyan.',
    },
    {
      id: 'gal-6',
      title: 'Persiapan Grand Launching & Toko Sembako',
      category: 'Peresmian',
      date: '20 Juli 2026',
      image: 'https://picsum.photos/seed/launching-cikadut/800/900',
      description:
        'Penataan stok bahan pokok dan fasilitas pelayanan anggota di Kantor Sekretariat Koperasi Desa Merah Putih Cikadut.',
    },
  ];

  const categories = [
    { key: 'all', label: 'Semua Foto' },
    { key: 'Musyawarah', label: 'Musyawarah' },
    { key: 'Pelatihan', label: 'Pelatihan' },
    { key: 'Pertanian', label: 'Pertanian' },
    { key: 'UMKM', label: 'UMKM' },
    { key: 'Peresmian', label: 'Peresmian' },
  ];

  const filteredItems =
    activeCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section className="py-20 bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400 text-xs font-extrabold rounded-full uppercase tracking-wider">
            <Camera className="w-3.5 h-3.5" />
            <span>Dokumentasi Visual</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Galeri Kegiatan & Momen
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Merekam setiap langkah penting perjalanan pembangunan Koperasi Desa Merah Putih Desa Cikadut.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeCategory === cat.key
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="break-inside-avoid relative rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 group cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between text-white">
                <div className="flex justify-between items-center">
                  <span className="bg-red-600 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase">
                    {item.category}
                  </span>
                  <div className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white">
                    <Eye className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-amber-300 flex items-center gap-1 font-medium">
                    <Calendar className="w-3 h-3" />
                    {item.date}
                  </span>
                  <h3 className="text-sm font-bold line-clamp-2">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 p-2.5 bg-black/60 hover:bg-black text-white rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-7 bg-black flex items-center justify-center max-h-[70vh] overflow-hidden">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 text-white">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                      {selectedImage.category}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {selectedImage.date}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold leading-snug">
                    {selectedImage.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {selectedImage.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800 text-xs text-slate-400">
                  <span>Dokumentasi Resmi Koperasi Desa Merah Putih Desa Cikadut</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
