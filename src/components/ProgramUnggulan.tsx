import React from 'react';
import {
  Wheat,
  Smartphone,
  MapPin,
  Utensils,
  BookOpen,
  Laptop,
  CheckCircle,
  Award,
} from 'lucide-react';

export const ProgramUnggulan: React.FC = () => {
  const programs = [
    {
      id: 'ketahanan-pangan',
      title: 'Ketahanan Pangan Desa Cikadut',
      badge: 'Prioritas Utamans',
      category: 'Pertanian & Pangan',
      target: '150+ Petani Sayur & Padi',
      desc: 'Penguatan lumbung pangan desa, penyediaan pupuk bersubsidi, jaringan irigasi, serta jaminan pembelian hasil panen petani dengan harga layak.',
      icon: Wheat,
      bgGradient: 'from-amber-500/10 to-emerald-500/10',
      borderColor: 'border-amber-500/30',
      iconColor: 'text-amber-600 bg-amber-100 dark:bg-amber-950/60',
    },
    {
      id: 'umkm-digital',
      title: 'Akselerasi UMKM Digital',
      badge: 'Ekonomi Kreatif',
      category: 'Pemberdayaan UMKM',
      target: '50+ Pelaku UMKM Lokal',
      desc: 'Pelatihan pembuatan toko online di Tokopedia/Shopee/TikTok Shop, pembayaran QRIS gratis, serta fasilitasi sertifikasi NIB & Halal.',
      icon: Smartphone,
      bgGradient: 'from-blue-500/10 to-indigo-500/10',
      borderColor: 'border-blue-500/30',
      iconColor: 'text-blue-600 bg-blue-100 dark:bg-blue-950/60',
    },
    {
      id: 'wisata-desa',
      title: 'Pengembangan Wisata Alam Cimenyan',
      badge: 'Ekowisata',
      category: 'Pariwisata Desa',
      target: '3 Destinasi Wisata Cikadut',
      desc: 'Integrasi paket wisata kebun teh, wisata petik sayur, perkemahan perbukitan Cikadut, serta bazar souvenir kerajinan khas desa.',
      icon: MapPin,
      bgGradient: 'from-emerald-500/10 to-teal-500/10',
      borderColor: 'border-emerald-500/30',
      iconColor: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-950/60',
    },
    {
      id: 'produk-lokal',
      title: 'Hilirisasi & Kemasan Olahan Pangan',
      badge: 'Nilai Tambah',
      category: 'Industri Olahan',
      target: '20+ Produk Komoditas Unggulan',
      desc: 'Mengubah komoditas mentah (cabai, tomat, singkong, susu) menjadi produk olahan bernilai tinggi seperti keripik, saus, dan minuman organik.',
      icon: Utensils,
      bgGradient: 'from-red-500/10 to-amber-500/10',
      borderColor: 'border-red-500/30',
      iconColor: 'text-red-600 bg-red-100 dark:bg-red-950/60',
    },
    {
      id: 'edukasi-keuangan',
      title: 'Edukasi & Literasi Keuangan Bebas Pinjol',
      badge: 'Inklusi Keuangan',
      category: 'Pendidikan Warga',
      target: 'Seluruh Warga Desa Cikadut',
      desc: 'Sosialisasi pencegahan investasi bodong, edukasi perencanaan keuangan rumah tangga, serta pembinaan pengelolaan modal kerja usaha.',
      icon: BookOpen,
      bgGradient: 'from-purple-500/10 to-pink-500/10',
      borderColor: 'border-purple-500/30',
      iconColor: 'text-purple-600 bg-purple-100 dark:bg-purple-950/60',
    },
    {
      id: 'digitalisasi-administrasi',
      title: 'Digitalisasi Administrasi E-Koperasi',
      badge: 'Transformasi Digital',
      category: 'Tata Kelola Modern',
      target: 'Integrasi System 100%',
      desc: 'Sistem pencatatan akuntansi otomatis, aplikasi cetak kartu anggota QR Code, transparansi pembagian SHU, dan voting RAT online.',
      icon: Laptop,
      bgGradient: 'from-cyan-500/10 to-blue-500/10',
      borderColor: 'border-cyan-500/30',
      iconColor: 'text-cyan-600 bg-cyan-100 dark:bg-cyan-950/60',
    },
  ];

  return (
    <section id="program" className="py-20 bg-slate-50 dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 text-xs font-extrabold rounded-full uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Fokus Kerja 2026</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Program Kerja Unggulan
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            6 Pilar program strategis Koperasi Desa Merah Putih untuk mendorong lompatan ekonomi Desa Cikadut.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((prog) => {
            const IconComp = prog.icon;
            return (
              <div
                key={prog.id}
                className={`bg-gradient-to-br ${prog.bgGradient} bg-white dark:bg-slate-800 p-6 rounded-2xl border ${prog.borderColor} shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-xl ${prog.iconColor}`}>
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-extrabold px-3 py-1 bg-red-600 text-white rounded-full uppercase tracking-wider">
                      {prog.badge}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      {prog.category}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                      {prog.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {prog.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle className="w-4 h-4" />
                    <span>Target: {prog.target}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
