import React, { useState, useEffect } from 'react';
import {
  UserPlus,
  Info,
  Phone,
  Users,
  Briefcase,
  Store,
  Layers,
  ArrowRight,
  Sparkles,
  Award,
} from 'lucide-react';
import { KopdesLogo, KabBandungLogo, JawaBaratLogo, PemdesCikadutLogo } from './Logo';

export const Hero: React.FC = () => {
  const [counts, setCounts] = useState({
    members: 0,
    officials: 0,
    umkm: 0,
    programs: 0,
  });

  useEffect(() => {
    // Smooth counter animation
    const duration = 2000;
    const steps = 50;
    const intervalTime = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      setCounts({
        members: Math.min(Math.floor(350 * progress), 350),
        officials: Math.min(Math.floor(12 * progress), 12),
        umkm: Math.min(Math.floor(48 * progress), 48),
        programs: Math.min(Math.floor(8 * progress), 8),
      });

      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="beranda" className="relative min-h-[90vh] flex flex-col justify-between overflow-hidden bg-slate-900 text-white">
      {/* Background Image with Red & Gold Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_cikadut_village_1784801754214.jpg"
          alt="Desa Cikadut Bandung"
          className="w-full h-full object-cover object-center scale-105 filter brightness-75"
          referrerPolicy="no-referrer"
        />
        {/* Red Government Radial Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-950/90 via-red-900/80 to-slate-950/90 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
      </div>

      {/* Decorative Golden Pattern Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-red-500/15 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 my-auto w-full">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">
          
          {/* Institutional Partner Logos Row */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 bg-black/50 backdrop-blur-md px-6 py-2.5 rounded-full border border-white/15 shadow-2xl">
            <span className="text-[10px] font-black tracking-widest text-[#d4af37] uppercase hidden sm:inline mr-1">
              DUKUNGAN RESMI:
            </span>
            <PemdesCikadutLogo className="h-8 sm:h-9 w-auto" />
            <KabBandungLogo className="h-8 sm:h-9 w-auto" />
            <JawaBaratLogo className="h-8 sm:h-9 w-auto" />
            <div className="h-4 w-px bg-white/20 hidden sm:block" />
            <div className="flex items-center gap-1.5 text-xs text-slate-200 font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>Program Nasional Koperasi Desa</span>
            </div>
          </div>

          {/* Main Logo Showcase */}
          <div className="p-4 sm:p-6 bg-white/95 dark:bg-slate-900/95 rounded-3xl shadow-2xl border border-white/20 backdrop-blur-md transform hover:scale-105 transition-all duration-300">
            <KopdesLogo size="xl" showSubtitle={false} />
          </div>

          {/* Main Headings */}
          <div className="space-y-4">
            <div>
              <span className="inline-block bg-[#d4af37] text-slate-900 text-[10px] font-black uppercase px-4 py-1.5 rounded-full tracking-widest shadow-md">
                RESMI DIBUKA
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white drop-shadow-md">
              Membangun Ekonomi <br />
              <span className="text-[#d4af37]">Mandiri & Berkelanjutan</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-white/90 font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
              Bersama Koperasi Merah Putih, kita tingkatkan potensi UMKM dan kesejahteraan masyarakat Desa Cikadut melalui inovasi digital dan gotong royong.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto pt-2">
            <a
              href="#pendaftaran"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#ce1126] hover:bg-red-700 text-white font-extrabold text-xs uppercase tracking-wider px-8 py-4 rounded-xl shadow-2xl shadow-red-900/50 transition-all transform hover:-translate-y-0.5 active:scale-95"
            >
              <UserPlus className="w-4 h-4" />
              <span>Daftar Anggota</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#tentang"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-[#ce1126] font-extrabold text-xs uppercase tracking-wider px-7 py-4 rounded-xl shadow-lg hover:bg-slate-100 transition-all"
            >
              <Info className="w-4 h-4 text-[#ce1126]" />
              <span>Tentang Kami</span>
            </a>

            <a
              href="#kontak"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/30 text-white font-extrabold text-xs uppercase tracking-wider px-7 py-4 rounded-xl hover:bg-white/10 backdrop-blur-sm transition-all"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Hubungi Kami</span>
            </a>
          </div>

        </div>
      </div>

      {/* Animated Statistics Ribbon - Editorial Style */}
      <div className="relative z-10 bg-slate-950/90 border-t border-white/10 backdrop-blur-lg py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-left">
            
            {/* Stat 1 */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm transition-all">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Anggota</p>
              <p className="text-3xl font-black text-slate-900 dark:text-white">{counts.members}+</p>
              <p className="text-[10px] font-bold text-[#ce1126] uppercase tracking-wider mt-1">Warga Desa Terdaftar</p>
            </div>

            {/* Stat 2 */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm transition-all">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Pengurus</p>
              <p className="text-3xl font-black text-slate-900 dark:text-white">{counts.officials}</p>
              <p className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mt-1">Amanah & Profesional</p>
            </div>

            {/* Stat 3 */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm transition-all">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">UMKM Binaan</p>
              <p className="text-3xl font-black text-[#1b5e20] dark:text-emerald-400">{counts.umkm}</p>
              <p className="text-[10px] font-bold text-[#1b5e20] dark:text-emerald-400 uppercase tracking-wider mt-1">Produk Lokal Cikadut</p>
            </div>

            {/* Stat 4 */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm transition-all">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Program</p>
              <p className="text-3xl font-black text-[#ce1126] dark:text-red-400">{counts.programs}</p>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1">Sektor Ekonomi Desa</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
