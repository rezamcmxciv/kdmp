import React from 'react';
import {
  Users,
  ShieldCheck,
  Eye,
  HeartHandshake,
  TrendingUp,
  Landmark,
  CheckCircle2,
} from 'lucide-react';

export const TentangKoperasi: React.FC = () => {
  return (
    <section id="tentang" className="py-20 bg-slate-50 dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400 text-xs font-extrabold rounded-full uppercase tracking-wider">
            <Landmark className="w-3.5 h-3.5" />
            <span>Mengenal Koperasi Kita</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Tentang Koperasi Desa Merah Putih <br />
            <span className="text-red-600 dark:text-red-500">Desa Cikadut</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
            Wadah ekonomi gotong royong masyarakat Desa Cikadut, Kecamatan Cimenyan, Kabupaten Bandung, yang didirikan untuk mewujudkan kemandirian dan kesejahteraan bersama.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Feature Column: Latar Belakang & Description */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-200/80 dark:border-slate-700 space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                <span className="w-3 h-8 bg-red-600 rounded-full" />
                Latar Belakang Pendirian
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                Desa Cikadut memiliki potensi ekonomi lokal yang melimpah, mulai dari sektor pertanian sayur-mayur, peternakan, hingga kerajinan dan UMKM kuliner. Namun, keterbatasan akses permodalan, jaringan pemasaran, serta tata kelola usaha sering menjadi kendala utama warga.
              </p>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                Melalui semangat Instruksi Presiden dan Program Nasional Penguatan Ekonomi Desa, <strong>Koperasi Desa Merah Putih Desa Cikadut</strong> hadir sebagai solusi konkret. Koperasi ini mengintegrasikan seluruh potensi warga dalam satu kelembagaan yang sah, transparan, dan profesional.
              </p>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Badan Hukum & Izin Resmi</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Binaan Pemkab Bandung</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Sistem Digitalisasi Modern</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>SHU Transparan Bagi Anggota</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Cards Column: Core Pillars */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            
            {/* Pillar 1: Gotong Royong */}
            <div className="p-5 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 hover:border-red-500 transition-all flex gap-4 items-start">
              <div className="p-3 bg-red-100 dark:bg-red-950/50 text-red-600 dark:text-red-400 rounded-xl shrink-0">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base">Nilai Gotong Royong</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  Dari warga, oleh warga, dan untuk warga Cikadut. Mengedepankan rasa kekeluargaan dan saling membantu.
                </p>
              </div>
            </div>

            {/* Pillar 2: Transparansi */}
            <div className="p-5 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 hover:border-amber-500 transition-all flex gap-4 items-start">
              <div className="p-3 bg-amber-100 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 rounded-xl shrink-0">
                <Eye className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base">Transparansi Keuangan</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  Laporan keuangan dan kegiatan operasional dibuka secara berkala melalui sistem digital dan musyawarah anggota.
                </p>
              </div>
            </div>

            {/* Pillar 3: Akuntabilitas */}
            <div className="p-5 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 hover:border-emerald-500 transition-all flex gap-4 items-start">
              <div className="p-3 bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-xl shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base">Akuntabilitas</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  Tata kelola profesional dengan tim pengawas independen serta bimbingan Dinas Koperasi Kabupaten Bandung.
                </p>
              </div>
            </div>

            {/* Pillar 4: Pemberdayaan Masyarakat */}
            <div className="p-5 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-all flex gap-4 items-start">
              <div className="p-3 bg-blue-100 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 rounded-xl shrink-0">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base">Pemberdayaan Masyarakat</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  Mendorong kemandirian ekonomi petani, pedagang, peternak, dan generasi muda Cikadut.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
