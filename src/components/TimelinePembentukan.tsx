import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  ChevronDown,
  ChevronUp,
  Award,
  Users,
  FileCheck,
  PartyPopper,
  Rocket,
} from 'lucide-react';
import { TimelineStep } from '../types';

export const TimelinePembentukan: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>('step-4');

  const steps: TimelineStep[] = [
    {
      id: 'step-1',
      phase: 'Tahap I',
      title: 'Musyawarah Desa (Musdes) & Pemetaan Potensi',
      date: '15 Maret 2026',
      status: 'completed',
      description:
        'Pertemuan seluruh perwakilan RW, tokoh masyarakat, kelompok tani, dan Pemdes Cikadut untuk menyepakati pendirian Koperasi Desa Merah Putih.',
      details: [
        'Dihadiri oleh Kepala Desa, BPD, dan 50+ Tokoh Masyarakat Cikadut',
        'Invetarisasi potensi komoditas unggulan sayuran, teh, & UMKM',
        'Penetapan panitia khusus pendirian koperasi',
      ],
    },
    {
      id: 'step-2',
      phase: 'Tahap II',
      title: 'Pembentukan Pengurus & Penyusunan AD/ART',
      date: '10 April 2026',
      status: 'completed',
      description:
        'Pemilihan susunan pengurus, sekretaris, bendahara, dan pengawas koperasi secara terbuka serta penyusunan Anggaran Dasar & Anggaran Rumah Tangga.',
      details: [
        'Musyawarah mufakat penetapan susunan pengurus periode 2026-2031',
        'Perumusan besaran Simpanan Pokok (Rp 100.000) & Simpanan Wajib (Rp 10.000/bln)',
        'Penyusunan standar operasional prosedur (SOP) unit usaha',
      ],
    },
    {
      id: 'step-3',
      phase: 'Tahap III',
      title: 'Pengesahan Badan Hukum & Perizinan',
      date: '25 Mei 2026',
      status: 'completed',
      description:
        'Pendaftaran akta notaris, verifikasi dokumen oleh Dinas Koperasi Kabupaten Bandung, serta penerbitan Surat Keputusan Badan Hukum Kementerian.',
      details: [
        'Penandatanganan Akta Pendirian Notaris Koperasi',
        'Penerbitan Nomor Induk Koperasi (NIK) Kemenkop UKM',
        'Sertifikasi Kelayakan Usaha & NIB Koperasi Desa',
      ],
    },
    {
      id: 'step-4',
      phase: 'Tahap IV',
      title: 'Peresmian / Grand Launching Koperasi Merah Putih',
      date: '23 Juli 2026 (Hari Ini)',
      status: 'current',
      description:
        'Acara pembukaan resmi, peluncuran website portal pendaftaran anggota, peresmian kantor sekretariat, serta penandatanganan MOU Kemitraan.',
      details: [
        'Peluncuran Portal Digital Registrasi Anggota Online',
        'Peresmian Toko Sembako & Outlet Galeri UMKM Cikadut',
        'Penyerahan Kartu Anggota Perdana oleh Camat Cimenyan & Dinas Koperasi',
      ],
    },
    {
      id: 'step-5',
      phase: 'Tahap V',
      title: 'Operasional Penuh & Pelayanan Anggota',
      date: 'Mulai Agustus 2026',
      status: 'upcoming',
      description:
        'Penyaluran pembiayaan simpan pinjam produktif, distribusi saprotan pupuk pertanian, serta pembukaan gerai pemasaran hasil panen.',
      details: [
        'Pembukaan simpan pinjam modal usaha tani & UMKM',
        'Distribusi pupuk bersubsidi gelombang pertama',
        'Rapat Anggota Tahunan (RAT) Perdana Desember 2026',
      ],
    },
  ];

  const getStepIcon = (status: string, index: number) => {
    if (status === 'completed') return <CheckCircle2 className="w-5 h-5 text-white" />;
    if (status === 'current') return <PartyPopper className="w-5 h-5 text-white animate-bounce" />;
    return <Clock className="w-5 h-5 text-white" />;
  };

  return (
    <section id="timeline" className="py-20 bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400 text-xs font-extrabold rounded-full uppercase tracking-wider">
            <Calendar className="w-3.5 h-3.5" />
            <span>Rekam Jejak Pendirian</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Timeline Pembentukan Koperasi
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Tahapan bersejarah lahirnya Koperasi Desa Merah Putih Desa Cikadut secara sah, transparan, dan terstruktur.
          </p>
        </div>

        {/* Interactive Vertical Timeline */}
        <div className="relative border-l-4 border-red-600/30 dark:border-red-900 ml-4 sm:ml-8 space-y-8">
          {steps.map((step, idx) => {
            const isExpanded = expandedId === step.id;
            const isCurrent = step.status === 'current';

            return (
              <div key={step.id} className="relative pl-8 sm:pl-10 group">
                
                {/* Timeline Circle Bullet */}
                <div
                  className={`absolute -left-[23px] top-1.5 w-11 h-11 rounded-full flex items-center justify-center shadow-lg transition-transform ${
                    step.status === 'completed'
                      ? 'bg-emerald-600 ring-4 ring-emerald-100 dark:ring-emerald-950'
                      : step.status === 'current'
                      ? 'bg-red-600 ring-4 ring-red-200 dark:ring-red-950 scale-110'
                      : 'bg-slate-400 dark:bg-slate-700 ring-4 ring-slate-100 dark:ring-slate-900'
                  }`}
                >
                  {getStepIcon(step.status, idx)}
                </div>

                {/* Timeline Content Card */}
                <div
                  className={`p-6 rounded-2xl border transition-all duration-300 ${
                    isCurrent
                      ? 'bg-gradient-to-r from-red-50/90 to-amber-50/90 dark:from-red-950/40 dark:to-slate-900 border-red-500 shadow-xl'
                      : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-md'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black px-2.5 py-0.5 rounded bg-red-600 text-white uppercase">
                        {step.phase}
                      </span>
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {step.date}
                      </span>
                    </div>

                    <span
                      className={`text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider w-fit ${
                        step.status === 'completed'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                          : step.status === 'current'
                          ? 'bg-red-600 text-white animate-pulse'
                          : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {step.status === 'completed'
                        ? 'Selesai'
                        : step.status === 'current'
                        ? 'Berlangsung Saat Ini'
                        : 'Tahap Mendatang'}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Expand / Collapse Button */}
                  <button
                    onClick={() => setExpandedId(isExpanded ? '' : step.id)}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-red-600 dark:text-red-400 hover:underline"
                  >
                    <span>{isExpanded ? 'Sembunyikan Detail' : 'Lihat Hasil & Dokumen'}</span>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {/* Expanded Detail List */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2 animate-fadeIn">
                      <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                        Hasil & Capaian Penting:
                      </h4>
                      <ul className="space-y-1.5">
                        {step.details.map((detail, dIdx) => (
                          <li
                            key={dIdx}
                            className="flex items-start gap-2 text-xs font-medium text-slate-700 dark:text-slate-300"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
