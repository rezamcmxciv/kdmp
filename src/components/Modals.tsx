import React, { useState } from 'react';
import {
  X,
  Search,
  Share2,
  Copy,
  Check,
  Shield,
  FileText,
  Send,
  Facebook,
  Twitter,
  QrCode,
  ArrowRight,
} from 'lucide-react';

/* SEARCH MODAL */
export const SearchModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string, type: 'success' | 'error') => void;
}> = ({ isOpen, onClose, onShowToast }) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const searchableItems = [
    { title: 'Cara Mendaftar Anggota Koperasi', link: '#pendaftaran', type: 'Form' },
    { title: 'Syarat Simpan Pinjam Syariah', link: '#layanan', type: 'Layanan' },
    { title: 'Toko Sembako Murah Cikadut', link: '#layanan', type: 'Unit Usaha' },
    { title: 'Ketahanan Pangan Desa', link: '#program', type: 'Program' },
    { title: 'Jadwal Launching Pembukaan', link: '#timeline', type: 'Timeline' },
    { title: 'Susunan Pengurus Koperasi', link: '#pengurus', type: 'Struktur' },
    { title: 'Potensi Pertanian & Teh Cikadut', link: '#potensi', type: 'Potensi' },
    { title: 'Alamat Sekretariat & Jam Operasional', link: '#kontak', type: 'Kontak' },
  ];

  const results = query.trim()
    ? searchableItems.filter((i) =>
        i.title.toLowerCase().includes(query.toLowerCase()) ||
        i.type.toLowerCase().includes(query.toLowerCase())
      )
    : searchableItems.slice(0, 5);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-20 px-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-slate-800 dark:text-slate-100 font-bold text-sm">
            <Search className="w-4 h-4 text-red-600" />
            <span>Pencarian Cepat Portal Koperasi</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative">
          <Search className="w-5 h-5 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            autoFocus
            placeholder="Cari layanan, program, pengurus, atau pendaftaran..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>

        <div className="space-y-1 max-h-60 overflow-y-auto pt-2">
          {results.length === 0 ? (
            <p className="text-center py-6 text-xs text-slate-500">
              Tidak ada hasil yang sesuai dengan kata kunci "{query}"
            </p>
          ) : (
            results.map((res, idx) => (
              <a
                key={idx}
                href={res.link}
                onClick={onClose}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-red-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors group"
              >
                <span>{res.title}</span>
                <span className="text-[10px] bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded text-slate-600 dark:text-slate-300 font-bold group-hover:bg-red-600 group-hover:text-white">
                  {res.type}
                </span>
              </a>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

/* SHARE MODAL */
export const ShareModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string, type: 'success' | 'error') => void;
}> = ({ isOpen, onClose, onShowToast }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://koperasi.cikadut.desa.id';

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    onShowToast('Tautan berhasil disalin ke papan klip!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const shareText = encodeURIComponent(
    'Mari bergabung dengan Koperasi Desa Merah Putih Desa Cikadut, Cimenyan, Kab. Bandung! Kunjungi website resminya untuk pendaftaran anggota:'
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-slate-800 dark:text-slate-100 font-bold text-sm">
            <Share2 className="w-4 h-4 text-red-600" />
            <span>Bagikan Website Koperasi</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300">
          Ajak keluarga, tetangga, dan rekan warga Desa Cikadut untuk mendaftar sebagai anggota Koperasi Desa Merah Putih.
        </p>

        {/* Copy Link Input */}
        <div className="flex items-center gap-2 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
          <input
            type="text"
            readOnly
            value={currentUrl}
            className="w-full bg-transparent px-3 text-xs text-slate-700 dark:text-slate-300 font-mono focus:outline-none truncate"
          />
          <button
            onClick={handleCopy}
            className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors shrink-0 flex items-center gap-1.5"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Tersalin' : 'Salin'}</span>
          </button>
        </div>

        {/* Social Share Buttons */}
        <div className="grid grid-cols-3 gap-3 pt-2">
          <a
            href={`https://wa.me/?text=${shareText}%20${encodeURIComponent(currentUrl)}`}
            target="_blank"
            rel="noreferrer"
            className="p-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl flex flex-col items-center justify-center gap-1 transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>

          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`}
            target="_blank"
            rel="noreferrer"
            className="p-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex flex-col items-center justify-center gap-1 transition-colors"
          >
            <Facebook className="w-4 h-4" />
            <span>Facebook</span>
          </a>

          <a
            href={`https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(currentUrl)}`}
            target="_blank"
            rel="noreferrer"
            className="p-3 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl flex flex-col items-center justify-center gap-1 transition-colors"
          >
            <Twitter className="w-4 h-4" />
            <span>Twitter / X</span>
          </a>
        </div>
      </div>
    </div>
  );
};

/* PRIVACY POLICY MODAL */
export const PrivacyModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white font-extrabold text-base">
            <Shield className="w-5 h-5 text-emerald-600" />
            <span>Kebijakan Privasi (Privacy Policy)</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-h-96 overflow-y-auto pr-2">
          <p>
            Koperasi Desa Merah Putih Desa Cikadut berkomitmen penuh untuk melindungi data pribadi dan informasi sensitif seluruh anggota serta pengunjung situs resmi ini.
          </p>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-xs uppercase">1. Pengumpulan Data</h4>
          <p>
            Data yang dikumpulkan melalui formulir pendaftaran (seperti Nama, NIK, No. HP, Alamat, Foto KTP) hanya digunakan untuk keperluan verifikasi identitas keanggotaan resmi koperasi.
          </p>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-xs uppercase">2. Keamanan Data</h4>
          <p>
            Seluruh data disimpan pada server terenkripsi yang aman dan tidak akan diperjualbelikan atau diberikan kepada pihak ketiga manapun tanpa persetujuan tertulis dari anggota, kecuali diwajibkan oleh ketentuan hukum Republik Indonesia.
          </p>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-xs uppercase">3. Hak Anggota</h4>
          <p>
            Setiap anggota berhak memperbarui, memperbaiki, atau meminta penghapusan data pribadinya dengan menghubungi sekretariat Koperasi Desa Merah Putih Desa Cikadut.
          </p>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-right">
          <button
            onClick={onClose}
            className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-colors"
          >
            Saya Mengerti
          </button>
        </div>
      </div>
    </div>
  );
};

/* TERMS OF SERVICE MODAL */
export const TermsModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white font-extrabold text-base">
            <FileText className="w-5 h-5 text-amber-500" />
            <span>Syarat & Ketentuan Anggota</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-h-96 overflow-y-auto pr-2">
          <p>
            Dengan mendaftarkan diri sebagai anggota Koperasi Desa Merah Putih Desa Cikadut, Anda secara sadar menyatakan bersedia mematuhi syarat & ketentuan sebagai berikut:
          </p>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-xs uppercase">1. Keanggotaan & Hak Suara</h4>
          <p>
            Setiap anggota penuh memiliki hak 1 suara dalam Rapat Anggota Tahunan (RAT) sesuai prinsip demokrasi koperasi satu anggota satu suara.
          </p>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-xs uppercase">2. Kewajiban Simpanan</h4>
          <p>
            Anggota berkewajiban menyetorkan Simpanan Pokok sebesar Rp 100.000,- (sekali bayar) dan Simpanan Wajib Rp 10.000,-/bulan sesuai AD/ART.
          </p>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-xs uppercase">3. Penggunaan Layanan</h4>
          <p>
            Fasilitas simpan pinjam dan subsidi toko koperasi harus dimanfaatkan secara bertanggung jawab untuk peningkatan ekonomi keluarga atau usaha produktif.
          </p>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-right">
          <button
            onClick={onClose}
            className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-colors"
          >
            Setuju & Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
