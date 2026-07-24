import React, { useState, useEffect } from 'react';
import {
  Search,
  Share2,
  Sun,
  Moon,
  Menu,
  X,
  UserPlus,
  PhoneCall,
  ChevronRight,
  ShieldCheck,
  Building2,
} from 'lucide-react';
import { KopdesLogo } from './Logo';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenSearch: () => void;
  onOpenShare: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  onOpenSearch,
  onOpenShare,
  activeSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#beranda' },
    { name: 'Tentang Kami', href: '#tentang' },
    { name: 'Visi & Misi', href: '#visi-misi' },
    { name: 'Layanan', href: '#layanan' },
    { name: 'Program', href: '#program' },
    { name: 'Timeline', href: '#timeline' },
    { name: 'Pengurus', href: '#pengurus' },
    { name: 'Potensi Desa', href: '#potensi' },
    { name: 'Berita & Agenda', href: '#berita' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Kontak', href: '#kontak' },
  ];

  return (
    <>
      {/* Top Gov Announcement Bar */}
      <div className="bg-[#ce1126] text-white text-xs py-2 px-4 shadow-sm border-b border-red-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center gap-2.5 font-medium">
            <span className="bg-[#d4af37] text-slate-900 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-widest shadow-sm">
              RESMI DIBUKA
            </span>
            <span className="truncate text-white/90 text-xs tracking-wide">
              Koperasi Desa Merah Putih Desa Cikadut • Kec. Cimenyan, Kab. Bandung
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px] font-bold tracking-wider uppercase text-red-100">
            <a href="tel:+6281234567890" className="hover:text-amber-300 flex items-center gap-1.5 transition-colors">
              <PhoneCall className="w-3 h-3 text-amber-300" />
              <span>0812-3456-7890</span>
            </a>
            <span className="hidden md:inline text-white/30">•</span>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
              <span>Binaan Pemkab Bandung & Jabar</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 dark:border-slate-800/80 py-2.5'
            : 'bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#beranda" className="flex items-center gap-2 group">
            <KopdesLogo size="md" showSubtitle={true} />
          </a>

          {/* Desktop Navigation Links - Editorial Style */}
          <nav className="hidden xl:flex items-center space-x-1 lg:space-x-1.5 text-xs font-bold uppercase tracking-widest">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'text-[#ce1126] dark:text-red-400 font-extrabold border-b-2 border-[#ce1126] bg-red-50/50 dark:bg-red-950/30'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#ce1126] dark:hover:text-red-400 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Action Tools & CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Cari informasi..."
              aria-label="Cari"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Share Trigger */}
            <button
              onClick={onOpenShare}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Bagikan Website"
              aria-label="Bagikan"
            >
              <Share2 className="w-4 h-4" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={darkMode ? 'Mode Terang' : 'Mode Gelap'}
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

            {/* CTA Button: Daftar Anggota */}
            <a
              href="#pendaftaran"
              className="hidden sm:inline-flex items-center gap-2 bg-[#ce1126] hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full shadow-lg shadow-red-200 dark:shadow-none transition-all transform active:scale-95"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Daftar Anggota</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"
              aria-label="Menu Navigasi"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden fixed inset-x-0 top-[108px] bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xl max-h-[calc(100vh-120px)] overflow-y-auto z-50 transition-all">
            <div className="p-4 space-y-1">
              <div className="p-2 mb-2 bg-red-50 dark:bg-slate-800 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    Koperasi Desa Cikadut
                  </span>
                </div>
                <span className="text-[10px] bg-red-600 text-white font-semibold px-2 py-0.5 rounded">
                  Resmi
                </span>
              </div>

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between p-3 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </a>
              ))}

              <div className="pt-4 mt-2 border-t border-slate-200 dark:border-slate-800">
                <a
                  href="#pendaftaran"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white text-sm font-bold p-3 rounded-lg shadow transition-colors"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Daftar Sebagai Anggota</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
