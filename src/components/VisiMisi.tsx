import React from 'react';
import { Target, Compass, CheckCircle, Sparkles } from 'lucide-react';

export const VisiMisi: React.FC = () => {
  const misiList = [
    {
      no: '01',
      title: 'Pengembangan Usaha Produktif',
      desc: 'Meningkatkan produktivitas dan nilai tambah sektor pertanian, peternakan, serta UMKM lokal Desa Cikadut melalui permodalan dan teknologi.',
    },
    {
      no: '02',
      title: 'Pelayanan Simpan Pinjam Syariah/Pancasila',
      desc: 'Menyediakan fasilitas pembiayaan yang adil, terjangkau, dan transparan bebas jeratan pเงิน pinjaman ilegal.',
    },
    {
      no: '03',
      title: 'Pemasaran & Digitalisasi UMKM',
      desc: 'Membuka akses pasar nasional dan digital untuk produk-produk unggulan olahan dan kerajinan khas Desa Cikadut.',
    },
    {
      no: '04',
      title: 'Peningkatan Kualitas SDM Anggota',
      desc: 'Menyelenggarakan pelatihan manajerial, keuangan, kewirausahaan, serta literasi digital secara berkelanjutan.',
    },
    {
      no: '05',
      title: 'Tata Kelola Koperasi yang Akuntabel',
      desc: 'Menerapkan tata kelola berbasis digital (E-Koperasi) yang akurat, terbuka, dan dapat diakses oleh seluruh anggota.',
    },
    {
      no: '06',
      title: 'Sinergi & Kemitraan Strategis',
      desc: 'Membangun kerjasama harmonis dengan Pemerintah Desa Cikadut, Pemkab Bandung, BUMN, perbankan, dan pihak swasta.',
    },
  ];

  return (
    <section id="visi-misi" className="py-20 bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 text-xs font-extrabold rounded-full uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Arah Langkah Koperasi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Visi dan Misi Utama
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Landasan strategis dalam menggerakkan roda perekonomian Desa Cikadut menuju kesejahteraan bersama.
          </p>
        </div>

        {/* VISI CARD */}
        <div className="mb-12 relative overflow-hidden bg-gradient-to-br from-red-600 via-red-700 to-red-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-red-500/30">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 text-xs font-bold text-amber-300">
              <Target className="w-4 h-4" />
              <span>VISI UTAMA KOPERASI</span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-black leading-tight tracking-tight text-white drop-shadow-md">
              "Menjadi Koperasi Desa Terdepan yang Mandiri, Transparan, dan Berkelanjutan dalam Menggerakkan Ekonomi Rakyat Desa Cikadut Berlandaskan Semangat Gotong Royong."
            </h3>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-red-100 pt-2">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                Mandiri Secara Finansial
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                Sejahtera Bagi Anggota
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                Unggul & Berkelanjutan
              </span>
            </div>
          </div>
        </div>

        {/* MISI GRID */}
        <div>
          <div className="text-center mb-8">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white inline-flex items-center gap-2">
              <Compass className="w-5 h-5 text-red-600" />
              <span>6 Misi Strategis Koperasi Merah Putih</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {misiList.map((misi) => (
              <div
                key={misi.no}
                className="group p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-red-500/60 dark:hover:border-red-500/60 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-red-600 dark:text-red-500 opacity-80 group-hover:scale-110 transition-transform">
                      {misi.no}
                    </span>
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                    {misi.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {misi.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
