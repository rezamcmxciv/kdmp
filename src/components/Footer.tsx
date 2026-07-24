import React from 'react';
import { Shield, Lock, FileText, Heart, ArrowUp } from 'lucide-react';
import { KopdesLogo, PemdesCikadutLogo } from './Logo';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenTerms }) => {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: Branding & Intro */}
          <div className="lg:col-span-5 space-y-4">
            <KopdesLogo size="lg" showSubtitle={true} />

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
              Koperasi Desa Merah Putih Desa Cikadut adalah badan usaha milik warga Desa Cikadut, Kecamatan Cimenyan, Kabupaten Bandung, Jawa Barat. Didedikasikan untuk meningkatkan kesejahteraan ekonomi anggota secara berkeadilan, transparan, dan berkelanjutan.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <PemdesCikadutLogo className="h-10 w-auto" />
              <div className="text-[11px] text-slate-400 font-medium">
                Situs Resmi Pembukaan & Portal Anggota <br />
                <span className="text-amber-400 font-bold">Pemerintah Desa Cikadut • 2026</span>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black text-white uppercase tracking-widest border-b border-slate-800 pb-2">
              Navigasi Penting
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-400">
              <li>
                <a href="#beranda" className="hover:text-[#ce1126] transition-colors">Beranda Utama</a>
              </li>
              <li>
                <a href="#tentang" className="hover:text-[#ce1126] transition-colors">Tentang Koperasi</a>
              </li>
              <li>
                <a href="#visi-misi" className="hover:text-[#ce1126] transition-colors">Visi & Misi</a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-[#ce1126] transition-colors">Unit Usaha & Layanan</a>
              </li>
              <li>
                <a href="#program" className="hover:text-[#ce1126] transition-colors">Program Unggulan</a>
              </li>
              <li>
                <a href="#timeline" className="hover:text-[#ce1126] transition-colors">Timeline Pembentukan</a>
              </li>
              <li>
                <a href="#pengurus" className="hover:text-[#ce1126] transition-colors">Struktur Pengurus</a>
              </li>
              <li>
                <a href="#pendaftaran" className="hover:text-[#ce1126] transition-colors">Formulir Pendaftaran</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Legal & Regulatory */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-black text-white uppercase tracking-widest border-b border-slate-800 pb-2">
              Legalitas & Bantuan
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Koperasi Desa Merah Putih terdaftar secara sah di Kementerian Koperasi & UKM Republik Indonesia dan dibina langsung oleh Dinas Koperasi Kabupaten Bandung.
            </p>

            <div className="space-y-2 pt-2">
              <button
                onClick={onOpenPrivacy}
                className="w-full flex items-center justify-between p-2.5 bg-slate-900 hover:bg-slate-800 text-xs text-slate-300 font-medium rounded-xl border border-slate-800 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  <span>Kebijakan Privasi (Privacy Policy)</span>
                </span>
                <span>→</span>
              </button>

              <button
                onClick={onOpenTerms}
                className="w-full flex items-center justify-between p-2.5 bg-slate-900 hover:bg-slate-800 text-xs text-slate-300 font-medium rounded-xl border border-slate-800 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-amber-400" />
                  <span>Syarat & Ketentuan Layanan</span>
                </span>
                <span>→</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-slate-950/80 border-t border-slate-900 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-slate-500">
          <div>
            © 2026 Koperasi Desa Merah Putih Desa Cikadut. Seluruh Hak Cipta Dilindungi.
          </div>
          <div className="flex items-center gap-1">
            <span>Dikelola oleh Tim IT & Humas</span>
            <span className="text-red-500 font-bold">Desa Cikadut, Cimenyan</span>
          </div>
        </div>
      </div>

    </footer>
  );
};
