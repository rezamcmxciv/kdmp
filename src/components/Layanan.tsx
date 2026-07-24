import React, { useState } from 'react';
import {
  PiggyBank,
  ShoppingBag,
  Store,
  Tractor,
  GraduationCap,
  Smartphone,
  Handshake,
  Sprout,
  Check,
  ChevronRight,
  Layers,
} from 'lucide-react';

export const Layanan: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const services = [
    {
      id: 'simpan-pinjam',
      title: 'Simpan Pinjam Koperasi',
      desc: 'Layanan pembiayaan aman, terjangkau, dan transparan untuk anggota tanpa agunan berat, bebas jeratan rentenir.',
      category: 'keuangan',
      icon: PiggyBank,
      color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40',
      features: [
        'Simpanan Pokok & Wajib Anggota',
        'Pinjaman Usaha Produktif UMKM',
        'Pembiayaan Musim Tanam Petani',
        'Sistem Bagi Hasil Adil & Transparan',
      ],
    },
    {
      id: 'toko-koperasi',
      title: 'Toko Sembako & Logistik',
      desc: 'Penyedia kebutuhan pokok, beras, minyak goreng, gula, dan barang konsumsi warga dengan harga bersubsidi/langsung grosir.',
      category: 'ritel',
      icon: ShoppingBag,
      color: 'text-red-600 bg-red-50 dark:bg-red-950/40',
      features: [
        'Sembako Murah Khusus Anggota',
        'Sistem Pembayaran Tunai & Non-Tunai',
        'Diskon Poin Belanja Bulanan',
        'Pengiriman Langsung ke Rumah / RT',
      ],
    },
    {
      id: 'pemasaran-lokal',
      title: 'Pemasaran Produk Lokal',
      desc: 'Wadah penjualan dan distribusi hasil panen sayuran, kopi, teh, dan produk olahan makanan khas Desa Cikadut.',
      category: 'pemasaran',
      icon: Store,
      color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40',
      features: [
        'Penyaluran Hasil Panen ke Pasar Induk',
        'Galeri Display Produk Olahan UMKM',
        'Integrasi Marketplace Toko Online',
        'Standar Kemasan & Quality Control',
      ],
    },
    {
      id: 'pemberdayaan-umkm',
      title: 'Pembinaan & Inkubasi UMKM',
      desc: 'Program pendampingan lengkap dari pembuatan NIB, Sertifikasi Halal, PIRT, branding, hingga pemasaran modern.',
      category: 'pemberdayaan',
      icon: Sprout,
      color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40',
      features: [
        'Fasilitasi NIB & Sertifikat Halal',
        'Desain Kemasan & Stiker Produk',
        'Bantuan Foto Produk Profesional',
        'Akses Pameran & Bazar Kabupaten',
      ],
    },
    {
      id: 'distro-pertanian',
      title: 'Saprotan Pertanian & Peternakan',
      desc: 'Penyediaan bibit unggul, pupuk organik & bersubsidi, obat tanaman, serta pakan ternak berkualitas tinggi.',
      category: 'pertanian',
      icon: Tractor,
      color: 'text-green-600 bg-green-50 dark:bg-green-950/40',
      features: [
        'Distribusi Pupuk Bersubsidi Resmi',
        'Bibit Sayur & Tanaman Hortikultura',
        'Pakan Konsentrat Sapi & Kambing',
        'Penyewaan Alat Mesin Pertanian (Alsintan)',
      ],
    },
    {
      id: 'pelatihan-edukasi',
      title: 'Pelatihan & Edukasi Warga',
      desc: 'Kelas edukasi rutin tentang manajemen keuangan keluarga, teknik budidaya modern, dan kewirausahaan digital.',
      category: 'pemberdayaan',
      icon: GraduationCap,
      color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40',
      features: [
        'Pelatihan Pembukuan Keuangan',
        'Workshop Pemasaran Media Sosial',
        'Bimtek Pertanian Organik Hemat Air',
        'Literasi Keuangan Anti-Pinjol',
      ],
    },
    {
      id: 'digitalisasi',
      title: 'Digitalisasi & Layanan E-Koperasi',
      desc: 'Akses cek saldo simpanan, riwayat transaksi, dan pendaftaran anggota melalui smartphone secara cepat.',
      category: 'digital',
      icon: Smartphone,
      color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-950/40',
      features: [
        'Kartu Anggota Digital QR-Code',
        'Cek Simpanan & SHU Realtime',
        'Pembayaran Listrik & PPOB Desa',
        'Laporan Transaksi Transparan',
      ],
    },
    {
      id: 'kemitraan',
      title: 'Kemitraan Strategis BUMN & Swasta',
      desc: 'Kerjasama pasokan bahan baku, pendanaan, dan jaringan distribusi bersama BUMN, perbankan, dan jaringan ritel.',
      category: 'kemitraan',
      icon: Handshake,
      color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40',
      features: [
        'Offtaker Resmi Hasil Pertanian Desa',
        'Kerjasama Perbankan BUMN (BRI, BNI, Mandiri, bjb)',
        'Program CSR & Bantuan Tanggung Jawab Sosial',
        'Jaringan Pasok Minimarket Modern',
      ],
    },
  ];

  const categories = [
    { key: 'all', label: 'Semua Layanan' },
    { key: 'keuangan', label: 'Keuangan' },
    { key: 'ritel', label: 'Toko & Ritel' },
    { key: 'pemasaran', label: 'Pemasaran' },
    { key: 'pertanian', label: 'Pertanian' },
    { key: 'pemberdayaan', label: 'Pemberdayaan' },
    { key: 'digital', label: 'Digital' },
  ];

  const filteredServices =
    activeTab === 'all'
      ? services
      : services.filter((s) => s.category === activeTab);

  return (
    <section id="layanan" className="py-20 bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#ce1126]/10 text-[#ce1126] dark:text-red-400 text-[10px] font-black rounded-full uppercase tracking-widest">
            <Layers className="w-3.5 h-3.5" />
            <span>Unit Usaha & Layanan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Layanan Unggulan Koperasi
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Ekosistem layanan komprehensif untuk mendukung seluruh kebutuhan ekonomi warga Desa Cikadut.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveTab(cat.key)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === cat.key
                  ? 'bg-[#ce1126] text-white shadow-lg shadow-red-200 dark:shadow-none'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service) => {
            const IconComp = service.icon;
            return (
              <div
                key={service.id}
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 hover:border-[#ce1126]/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className={`p-3.5 rounded-xl inline-block ${service.color} transition-transform group-hover:scale-110`}>
                    <IconComp className="w-7 h-7" />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#ce1126] dark:group-hover:text-red-400 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {service.desc}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[11px] font-medium text-slate-700 dark:text-slate-300">
                        <Check className="w-3.5 h-3.5 text-[#1b5e20] dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-4">
                  <a
                    href="#pendaftaran"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#ce1126] dark:text-red-400 hover:text-red-700 group-hover:translate-x-1 transition-all"
                  >
                    <span>Gunakan Layanan</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
