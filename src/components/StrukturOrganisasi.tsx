import React, { useState } from 'react';
import { Users, Award, Mail, Phone, Shield, ChevronRight } from 'lucide-react';
import { TeamMember } from '../types';

export const StrukturOrganisasi: React.FC = () => {
  const [filterDivision, setFilterDivision] = useState<string>('all');

  const team: TeamMember[] = [
    {
      id: 'ketua',
      name: 'H. Asep Ridwan, S.E.',
      role: 'Ketua Koperasi',
      division: 'Pengurus Inti',
      nikKoperasi: 'NIK.KOP-2026.001',
      quote: 'Membangun ekonomi desa Cikadut berlandaskan kejujuran, inovasi, dan kebersamaan.',
      photo: 'https://picsum.photos/seed/asepridwan/400/400',
      contact: '0812-3456-7890',
    },
    {
      id: 'wakil-ketua',
      name: 'Drs. H. Maman Suherman',
      role: 'Wakil Ketua',
      division: 'Pengurus Inti',
      nikKoperasi: 'NIK.KOP-2026.002',
      quote: 'Fokus pada penguatan sektor pertanian dan jaringan pemasaran produk lokal.',
      photo: 'https://picsum.photos/seed/mamansuherman/400/400',
      contact: '0812-3456-7891',
    },
    {
      id: 'sekretaris',
      name: 'Siti Rahmawati, S.Pd.',
      role: 'Sekretaris',
      division: 'Pengurus Inti',
      nikKoperasi: 'NIK.KOP-2026.003',
      quote: 'Digitalisasi tata kelola dan transparansi administrasi pelayanan anggota.',
      photo: 'https://picsum.photos/seed/sitirahmawati/400/400',
      contact: '0812-3456-7892',
    },
    {
      id: 'bendahara',
      name: 'Hj. Nenden Nurhayati',
      role: 'Bendahara Utama',
      division: 'Pengurus Inti',
      nikKoperasi: 'NIK.KOP-2026.004',
      quote: 'Pengelolaan keuangan akuntabel, amanah, dan tepat sasaran untuk SHU anggota.',
      photo: 'https://picsum.photos/seed/nendennurhayati/400/400',
      contact: '0812-3456-7893',
    },
    {
      id: 'pengawas-1',
      name: 'Dr. Ir. H. Agus Gunawan, M.Si.',
      role: 'Ketua Dewan Pengawas',
      division: 'Dewan Pengawas',
      nikKoperasi: 'NIK.PW-2026.001',
      quote: 'Memastikan seluruh kegiatan operasional patuh pada undang-undang dan AD/ART.',
      photo: 'https://picsum.photos/seed/agusgunawan/400/400',
    },
    {
      id: 'pengawas-2',
      name: 'Endang Kusnadi, S.H.',
      role: 'Anggota Pengawas Syariah',
      division: 'Dewan Pengawas',
      nikKoperasi: 'NIK.PW-2026.002',
      quote: 'Menjaga prinsip keadilan dan transparansi akad-akad simpan pinjam.',
      photo: 'https://picsum.photos/seed/endangkusnadi/400/400',
    },
    {
      id: 'div-pertanian',
      name: 'Yudi Lesmana, S.P.',
      role: 'Kepala Divisi Pertanian & Peternakan',
      division: 'Operasional & Unit',
      nikKoperasi: 'NIK.DIV-2026.005',
      quote: 'Menjamin ketersediaan pupuk dan harga jual hasil tani terbaik.',
      photo: 'https://picsum.photos/seed/yudilesmana/400/400',
    },
    {
      id: 'div-umkm',
      name: 'Dewi Kartika, S.M.',
      role: 'Kepala Divisi UMKM & Toko Koperasi',
      division: 'Operasional & Unit',
      nikKoperasi: 'NIK.DIV-2026.006',
      quote: 'Mendorong produk olahan Cikadut menembus pasar ritel nasional.',
      photo: 'https://picsum.photos/seed/dewikartika/400/400',
    },
  ];

  const divisions = [
    { key: 'all', label: 'Semua Struktur' },
    { key: 'Pengurus Inti', label: 'Pengurus Inti' },
    { key: 'Dewan Pengawas', label: 'Dewan Pengawas' },
    { key: 'Operasional & Unit', label: 'Kepala Divisi Unit' },
  ];

  const filteredTeam =
    filterDivision === 'all'
      ? team
      : team.filter((member) => member.division === filterDivision);

  return (
    <section id="pengurus" className="py-20 bg-slate-50 dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 text-xs font-extrabold rounded-full uppercase tracking-wider">
            <Users className="w-3.5 h-3.5" />
            <span>Kepemimpinan Koperasi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Struktur Organisasi & Pengurus
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Tim pengurus dan dewan pengawas terpilih yang amanah, berpengalaman, serta siap melayani warga Desa Cikadut.
          </p>
        </div>

        {/* Division Filter */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {divisions.map((div) => (
            <button
              key={div.key}
              onClick={() => setFilterDivision(div.key)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filterDivision === div.key
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {div.label}
            </button>
          ))}
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTeam.map((member) => (
            <div
              key={member.id}
              className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-md border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Photo Header */}
                <div className="relative h-64 overflow-hidden bg-slate-200 dark:bg-slate-700">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider shadow">
                    {member.division}
                  </span>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] text-amber-300 font-mono tracking-widest block">
                      {member.nikKoperasi}
                    </span>
                    <h3 className="text-base font-extrabold leading-snug drop-shadow-sm">
                      {member.name}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 dark:text-red-400">
                    <Award className="w-3.5 h-3.5" />
                    <span>{member.role}</span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 italic bg-slate-50 dark:bg-slate-900/60 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                    "{member.quote}"
                  </p>
                </div>
              </div>

              {member.contact && (
                <div className="p-4 bg-slate-50 dark:bg-slate-900/80 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                  <span className="flex items-center gap-1 font-mono font-medium">
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    {member.contact}
                  </span>
                  <a
                    href={`https://wa.me/62${member.contact.replace(/[^0-9]/g, '').substring(1)}?text=Halo%20${encodeURIComponent(member.name)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-600 font-bold hover:underline text-[11px]"
                  >
                    Kontak WA
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
