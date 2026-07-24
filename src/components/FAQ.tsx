import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Search, MessageCircle, Sparkles } from 'lucide-react';
import { FAQItem } from '../types';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string>('faq-1');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const faqItems: FAQItem[] = [
    {
      id: 'faq-1',
      category: 'Keanggotaan',
      question: 'Siapa saja yang berhak menjadi anggota Koperasi Desa Merah Putih Desa Cikadut?',
      answer:
        'Seluruh warga masyarakat yang berdomisili atau memiliki KTP/KK Desa Cikadut, Kecamatan Cimenyan, Kabupaten Bandung, berhak mendaftar sebagai anggota penuh. Warga luar desa dapat mendaftar sebagai Anggota Luar Biasa.',
    },
    {
      id: 'faq-2',
      category: 'Keanggotaan',
      question: 'Berapa besaran Simpanan Pokok dan Simpanan Wajib?',
      answer:
        'Simpanan Pokok sebesar Rp 100.000,- (dibayarkan 1 kali saat mendaftar). Simpanan Wajib sebesar Rp 10.000,-/bulan. Seluruh simpanan tetap menjadi milik anggota dan dapat diambil sesuai dengan ketentuan AD/ART.',
    },
    {
      id: 'faq-3',
      category: 'Simpan Pinjam',
      question: 'Bagaimana prosedur mengajukan pembiayaan/pinjaman modal usaha?',
      answer:
        'Anggota yang sudah terdaftar minimal 1 bulan dapat mengajukan permohonan pembiayaan usaha dengan mengisi formulir digital/fisik, melampirkan fotokopi KTP/KK dan rencana penggunaan modal. Tim verifikasi akan melakukan survei lokasi singkat.',
    },
    {
      id: 'faq-4',
      category: 'SHU',
      question: 'Bagaimana pembagian Sisa Hasil Usaha (SHU) dilakukan?',
      answer:
        'SHU dibagikan secara adil setiap tahun setelah Rapat Anggota Tahunan (RAT). Besaran SHU dihitung secara proporsional berdasarkan partisipasi keaktifan transaksi dan jumlah simpanan masing-masing anggota.',
    },
    {
      id: 'faq-5',
      category: 'Toko & Saprotan',
      question: 'Apakah Toko Sembako & Saprotan Koperasi memberikan harga khusus?',
      answer:
        'Ya, seluruh anggota terdaftar yang menunjukkan Kartu Anggota Digital QR Code berhak mendapatkan diskon khusus, poin belanja bulanan, serta prioritas alokasi pupuk bersubsidi.',
    },
    {
      id: 'faq-6',
      category: 'Digital',
      question: 'Apakah pendaftaran anggota dapat dilakukan secara online?',
      answer:
        'Sangat bisa! Anda dapat mengisi formulir pendaftaran di situs ini pada section "Form Pendaftaran Anggota", mengunggah foto KTP & KK. Petugas admin koperasi akan memverifikasi dalam 1x24 jam.',
    },
  ];

  const filteredFaqs = faqItems.filter(
    (item) =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq" className="py-20 bg-slate-50 dark:bg-slate-900 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400 text-xs font-extrabold rounded-full uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Pusat Bantuan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Pertanyaan Yang Sering Diajukan (FAQ)
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Temukan jawaban cepat seputar pendaftaran, layanan simpan pinjam, dan hak-hak anggota.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8 max-w-xl mx-auto">
          <Search className="w-5 h-5 absolute left-4 top-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Cari pertanyaan... (contoh: simpanan, syarat, SHU)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-600 shadow-sm"
          />
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 text-slate-500">
              Pertanyaan tidak ditemukan. Coba kata kunci lain atau tanyakan ke admin WhatsApp Koperasi.
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm transition-all"
                >
                  <button
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 dark:text-white hover:text-red-600 dark:hover:text-red-400 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 shrink-0 uppercase">
                        {faq.category}
                      </span>
                      <span className="text-sm sm:text-base leading-snug">{faq.question}</span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-red-600' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-700/60 animate-fadeIn">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Contact Banner */}
        <div className="mt-12 text-center bg-red-600 text-white p-6 rounded-2xl shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left space-y-1">
            <h4 className="font-bold text-base">Masih punya pertanyaan lain?</h4>
            <p className="text-xs text-red-100">
              Tim sekretariat Koperasi Desa Merah Putih Cikadut siap melayani Anda.
            </p>
          </div>
          <a
            href="https://wa.me/6281234567890?text=Halo%20Admin%20Koperasi%20Cikadut,%20saya%20ingin%20bertanya%20seputar%20koperasi"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-white text-red-700 hover:bg-amber-300 text-xs font-black px-5 py-3 rounded-xl shadow transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>Tanya via WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
