import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Tag, CheckCircle2 } from 'lucide-react';
import { AgendaItem } from '../types';

export const AgendaKegiatan: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const agendaList: AgendaItem[] = [
    {
      id: 'ag-1',
      title: 'Peresmian & Grand Launching Koperasi Desa Merah Putih',
      date: '23 Juli 2026',
      time: '08.00 - 12.00 WIB',
      location: 'Aula Kantor Desa Cikadut & Halaman Sekretariat',
      category: 'Utama',
      description:
        'Seremoni peresmian gedung kantor, pembukaan pendaftaran anggota, pemotongan tumpeng, dan bazar produk UMKM.',
      status: 'Berlangsung',
    },
    {
      id: 'ag-2',
      title: 'Pelatihan Literasi Digital & Aplikasi E-Koperasi',
      date: '05 Agustus 2026',
      time: '09.00 - 15.00 WIB',
      location: 'Gedung Koperasi Cikadut Room B',
      category: 'Pelatihan',
      description:
        'Panduan penggunaan kartu QR anggota digital, transaksi e-wallet, dan pengecekan saldo simpanan bagi anggota terdaftar.',
      status: 'Akan Datang',
    },
    {
      id: 'ag-3',
      title: 'Pasar Rakyat & Gelar Produk UMKM Cikadut',
      date: '17 Agustus 2026',
      time: '07.00 - 17.00 WIB',
      location: 'Lapangan Sepakbola Desa Cikadut',
      category: 'Pasar UMKM',
      description:
        'Bazar sembako murah, pameran hasil panen sayuran, dan festival kuliner tradisional Sunda menyambut HUT RI.',
      status: 'Akan Datang',
    },
    {
      id: 'ag-4',
      title: 'Rapat Anggota Persiapan Penyaluran Pupuk Bersubsidi',
      date: '28 Agustus 2026',
      time: '13.00 - 16.00 WIB',
      location: 'Aula Desa Cikadut',
      category: 'Rapat Anggota',
      description:
        'Pendataan ulang kuota pupuk urea dan NPK untuk kelompok tani anggota Koperasi Merah Putih Desa Cikadut.',
      status: 'Akan Datang',
    },
  ];

  const filteredAgenda =
    activeFilter === 'all'
      ? agendaList
      : agendaList.filter((item) => item.category === activeFilter);

  return (
    <section className="py-20 bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#d4af37]/20 text-slate-900 dark:text-amber-300 text-[10px] font-black rounded-full uppercase tracking-widest">
            <Calendar className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Jadwal & Agenda</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Agenda Kegiatan Mendatang
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Catat tanggal penting dan partisipasi aktif dalam program-program Koperasi Desa Merah Putih.
          </p>
        </div>

        {/* Agenda Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredAgenda.map((ag) => (
            <div
              key={ag.id}
              className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                ag.status === 'Berlangsung'
                  ? 'bg-gradient-to-r from-red-50/70 to-amber-50/70 dark:from-red-950/40 dark:to-slate-900 border-[#ce1126] shadow-md'
                  : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:border-[#ce1126]/30 shadow-sm'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black px-3 py-1 rounded-full bg-[#ce1126] text-white uppercase tracking-widest">
                    {ag.category}
                  </span>
                  
                  <span
                    className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest ${
                      ag.status === 'Berlangsung'
                        ? 'bg-[#ce1126] text-white animate-pulse'
                        : ag.status === 'Akan Datang'
                        ? 'bg-[#d4af37]/20 text-slate-900 dark:text-amber-300'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {ag.status}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {ag.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {ag.description}
                </p>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#ce1126] shrink-0" />
                    <span>{ag.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#d4af37] shrink-0" />
                    <span>{ag.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#1b5e20] dark:text-emerald-400 shrink-0" />
                    <span className="truncate">{ag.location}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4">
                <a
                  href="#pendaftaran"
                  className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 dark:bg-slate-800 hover:bg-[#ce1126] text-white text-xs font-bold uppercase tracking-wider py-3 px-4 rounded-xl transition-all"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37]" />
                  <span>Ikuti Agenda / Daftar Anggota</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
