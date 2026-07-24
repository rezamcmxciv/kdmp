import React from 'react';
import { Building, ShieldCheck, Handshake } from 'lucide-react';
import { PemdesCikadutLogo, KabBandungLogo, JawaBaratLogo } from './Logo';

export const Mitra: React.FC = () => {
  const partners = [
    { name: 'Pemerintah Desa Cikadut', category: 'Pemerintah Desa' },
    { name: 'Dinas Koperasi & UKM Kab. Bandung', category: 'Pembina Resmi' },
    { name: 'Pemerintah Kabupaten Bandung', category: 'Pemerintah Daerah' },
    { name: 'Pemerintah Provinsi Jawa Barat', category: 'Pemerintah Provinsi' },
    { name: 'Kementerian Koperasi & UKM RI', category: 'Kementerian' },
    { name: 'Bank bjb (Jawa Barat & Banten)', category: 'Perbankan Daerah' },
    { name: 'Bank BRI (BUMN)', category: 'Perbankan Nas' },
    { name: 'Telkom Indonesia (BUMN)', category: 'Digital Mitra' },
  ];

  return (
    <section className="py-16 bg-white dark:bg-slate-950 transition-colors border-y border-slate-200/80 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-extrabold rounded-full uppercase tracking-wider">
            <Handshake className="w-3.5 h-3.5 text-red-600" />
            <span>Kemitraan Strategis</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Dukungan Instansi & Mitra Kerja
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Didukung penuh oleh lembaga pemerintah, BUMN, dan jaringan perbankan resmi Indonesia.
          </p>
        </div>

        {/* Major Logos Row */}
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 mb-10 pb-8 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900 px-5 py-3 rounded-2xl border border-slate-200 dark:border-slate-800">
            <PemdesCikadutLogo className="h-12 w-auto" />
            <div className="text-left">
              <span className="text-[10px] text-slate-500 uppercase font-semibold">Inisiator Utama</span>
              <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200">Pemdes Cikadut</h4>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900 px-5 py-3 rounded-2xl border border-slate-200 dark:border-slate-800">
            <KabBandungLogo className="h-12 w-auto" />
            <div className="text-left">
              <span className="text-[10px] text-slate-500 uppercase font-semibold">Pembina Wilayah</span>
              <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200">Kabupaten Bandung</h4>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900 px-5 py-3 rounded-2xl border border-slate-200 dark:border-slate-800">
            <JawaBaratLogo className="h-12 w-auto" />
            <div className="text-left">
              <span className="text-[10px] text-slate-500 uppercase font-semibold">Pemerintah Provinsi</span>
              <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200">Provinsi Jawa Barat</h4>
            </div>
          </div>
        </div>

        {/* Partners Grid Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          {partners.map((p, idx) => (
            <div
              key={idx}
              className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-red-500/40 transition-all flex flex-col justify-center items-center gap-1"
            >
              <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                {p.category}
              </span>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {p.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
