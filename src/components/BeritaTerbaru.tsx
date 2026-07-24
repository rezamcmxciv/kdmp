import React, { useState } from 'react';
import { Newspaper, Calendar, Clock, ArrowRight, User, X, Share2 } from 'lucide-react';
import { NewsItem } from '../types';

export const BeritaTerbaru: React.FC = () => {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const newsList: NewsItem[] = [
    {
      id: 'news-1',
      title: 'Resmi Diluncurkan! Koperasi Desa Merah Putih Cikadut Buka Pendaftaran Anggota Perdana',
      category: 'Pengumuman Resmi',
      date: '23 Juli 2026',
      readTime: '3 Menit Baca',
      author: 'Humas Pemdes Cikadut',
      image: 'https://picsum.photos/seed/launching-news/800/500',
      summary:
        'Koperasi Desa Merah Putih Desa Cikadut secara resmi diluncurkan hari ini dengan membuka portal pendaftaran online bagi seluruh warga masyarakat Desa Cikadut.',
      content: `
        Cikadut, 23 Juli 2026 – Dalam rangka mendorong percepatan ekonomi pedesaan dan perwujudan kemandirian ekonomi rakyat, Pemerintah Desa Cikadut bersama jajaran Pengurus Terpilih meluncurkan Koperasi Desa Merah Putih Desa Cikadut.

        Peluncuran ditandai dengan pembukaan situs portal resmi pendaftaran anggota, peresmian kantor sekretariat di Jalan Cikadut Raya, serta pembukaan unit toko sembako murah khusus anggota.

        Ketua Koperasi, H. Asep Ridwan, S.E., menyampaikan bahwa pendirian koperasi ini berlandaskan pada prinsip gotong royong, akuntabilitas, serta kepastian hukum. "Seluruh warga Desa Cikadut yang telah memiliki KTP dapat mendaftarkan diri secara mudah online ataupun langsung datang ke kantor koperasi," ujarnya.

        Unit usaha yang siap beroperasi dalam tahap awal meliputi Unit Simpan Pinjam Syariah, Toko Sembako Murah, serta Unit Penyaluran Saprotan Pertanian.
      `,
      featured: true,
    },
    {
      id: 'news-2',
      title: 'Dinas Koperasi Kab. Bandung Salurkan Bantuan Sertifikasi NIB & Halal Gratis Bagi 48 UMKM Cikadut',
      category: 'Pemberdayaan UMKM',
      date: '18 Juli 2026',
      readTime: '4 Menit Baca',
      author: 'Tim Komunikasi Koperasi',
      image: 'https://picsum.photos/seed/halal-news/800/500',
      summary:
        'Kerjasama Koperasi Merah Putih dengan Dinas Koperasi Kab. Bandung berhasil memfasilitasi 48 pelaku usaha lokal mendapatkan NIB dan Sertifikasi Halal gratis.',
      content: `
        Sebanyak 48 pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) binaan Koperasi Desa Merah Putih Desa Cikadut secara simbolis menerima dokumen Nomor Induk Berusaha (NIB) dan Sertifikat Halal dari perwakilan Dinas Koperasi Kabupaten Bandung.

        Program ini bertujuan untuk meningkatkan kelas dan daya saing produk olahan khas Cikadut, seperti keripik tempe, olahan singkong, kopi Cimenyan, serta produk kerajinan tangan.

        Dengan adanya legalitas ini, produk UMKM Desa Cikadut kini siap dipasarkan secara luas ke minimarket modern, toko oleh-oleh, dan marketplace digital.
      `,
    },
    {
      id: 'news-3',
      title: 'Koperasi Merah Putih Gandeng Bank bjb & BRI Untuk Program Pembiayaan Musim Tanam Petani Cikadut',
      category: 'Kemitraan',
      date: '10 Juli 2026',
      readTime: '3 Menit Baca',
      author: 'Divisi Pertanian',
      image: 'https://picsum.photos/seed/pertanian-news/800/500',
      summary:
        'Petani sayur hortikultura di Desa Cikadut kini mendapatkan kemudahan akses pembiayaan bibit dan pupuk berkala melaui akad mitra koperasi.',
      content: `
        Koperasi Desa Merah Putih menandatangani kesepakatan kemitraan strategis dengan perbankan BUMN (Bank bjb & Bank BRI) guna menyediakan alokasi permodalan musiman bagi kelompok tani di wilayah Desa Cikadut.

        Program ini dirancang untuk mengatasi masalah permodal awal musim tanam yang kerap menjadi beban petani sayur cabai, tomat, dan kubis. Skema pembiayaan menggunakan mekanisme bagi hasil yang adil dan dapat dilunasi saat masa panen tiba.
      `,
    },
  ];

  return (
    <section id="berita" className="py-20 bg-slate-50 dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400 text-xs font-extrabold rounded-full uppercase tracking-wider">
            <Newspaper className="w-3.5 h-3.5" />
            <span>Kabar Koperasi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Berita & Pengumuman Terbaru
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Informasi resmi mengenai perkembangan, program, dan kegiatan Koperasi Desa Merah Putih.
          </p>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newsList.map((news) => (
            <div
              key={news.id}
              className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-md border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-700">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider shadow">
                    {news.category}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-red-500" />
                      {news.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      {news.readTime}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                    {news.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                    {news.summary}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => setSelectedNews(news)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-700/80 hover:bg-red-600 hover:text-white text-slate-800 dark:text-slate-200 text-xs font-bold py-2.5 px-4 rounded-xl transition-all"
                >
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* News Reader Modal */}
      {selectedNews && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn"
          onClick={() => setSelectedNews(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-2xl my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedNews(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-slate-900/60 hover:bg-slate-900 text-white rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-64 sm:h-80 overflow-hidden">
              <img
                src={selectedNews.image}
                alt={selectedNews.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <span className="bg-red-600 text-white text-xs font-extrabold px-3 py-1 rounded-md uppercase">
                  {selectedNews.category}
                </span>
                <h2 className="text-xl sm:text-2xl font-black leading-snug drop-shadow-md">
                  {selectedNews.title}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1 font-semibold text-slate-800 dark:text-slate-200">
                    <User className="w-4 h-4 text-red-600" />
                    {selectedNews.author}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4 text-amber-500" />
                    {selectedNews.date}
                  </span>
                </div>
              </div>

              <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed whitespace-pre-line space-y-4">
                {selectedNews.content}
              </div>

              <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  Diunggah oleh Media Humas Koperasi Cikadut
                </span>
                <button
                  onClick={() => setSelectedNews(null)}
                  className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-colors"
                >
                  Tutup Berita
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
