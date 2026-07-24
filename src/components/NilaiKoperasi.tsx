import React from 'react';
import {
  HeartHandshake,
  ShieldCheck,
  Award,
  Eye,
  TrendingUp,
  Lightbulb,
  Sparkles,
} from 'lucide-react';

export const NilaiKoperasi: React.FC = () => {
  const values = [
    {
      title: 'Gotong Royong',
      desc: 'Semangat kebersamaan dan rasa kekeluargaan dalam menanggung serta menyelesaikan setiap tantangan ekonomi desa.',
      icon: HeartHandshake,
      color: 'from-red-500 to-red-700',
      badge: 'Utama',
    },
    {
      title: 'Integritas',
      desc: 'Menjunjung tinggi kejujuran, moralitas, serta kepatuhan terhadap aturan dan norma hukum yang berlaku.',
      icon: ShieldCheck,
      color: 'from-emerald-500 to-emerald-700',
      badge: 'Etika',
    },
    {
      title: 'Profesional',
      desc: 'Mengelola koperasi dengan keahlian, disiplin tinggi, efisiensi, dan standar manajemen bisnis yang teruji.',
      icon: Award,
      color: 'from-amber-500 to-amber-700',
      badge: 'Kualitas',
    },
    {
      title: 'Transparansi',
      desc: 'Keterbukaan informasi keuangan, program kerja, dan rapat keputusan kepada seluruh anggota tanpa diskriminasi.',
      icon: Eye,
      color: 'from-blue-500 to-blue-700',
      badge: 'Terbuka',
    },
    {
      title: 'Kemandirian',
      desc: 'Mampu berdiri di atas kaki sendiri melalui pemanfaatan modal swadaya dan potensi lokal Desa Cikadut.',
      icon: TrendingUp,
      color: 'from-purple-500 to-purple-700',
      badge: 'Mandiri',
    },
    {
      title: 'Inovasi',
      desc: 'Adaptif terhadap perkembangan teknologi digital dan cara kerja modern untuk memajukan usaha warga.',
      icon: Lightbulb,
      color: 'from-indigo-500 to-indigo-700',
      badge: 'Modern',
    },
  ];

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400 text-xs font-extrabold rounded-full uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Prinsip Operating Standard</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            6 Nilai-Nilai Utama Koperasi
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Pedoman karakter dan budaya kerja pengurus serta seluruh anggota Koperasi Desa Merah Putih.
          </p>
        </div>

        {/* Grid 6 Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`p-3 bg-gradient-to-br ${item.color} text-white rounded-xl shadow-md`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full uppercase tracking-wider">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
