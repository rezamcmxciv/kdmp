import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TentangKoperasi } from './components/TentangKoperasi';
import { VisiMisi } from './components/VisiMisi';
import { NilaiKoperasi } from './components/NilaiKoperasi';
import { Layanan } from './components/Layanan';
import { ProgramUnggulan } from './components/ProgramUnggulan';
import { TimelinePembentukan } from './components/TimelinePembentukan';
import { StrukturOrganisasi } from './components/StrukturOrganisasi';
import { GaleriKegiatan } from './components/GaleriKegiatan';
import { BeritaTerbaru } from './components/BeritaTerbaru';
import { AgendaKegiatan } from './components/AgendaKegiatan';
import { PotensiDesa } from './components/PotensiDesa';
import { Mitra } from './components/Mitra';
import { FAQ } from './components/FAQ';
import { FormPendaftaran } from './components/FormPendaftaran';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SearchModal, ShareModal, PrivacyModal, TermsModal } from './components/Modals';
import { FloatingWidgets } from './components/FloatingWidgets';
import { LoadingScreen } from './components/LoadingScreen';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark';
    }
    return false;
  });

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeSection, setActiveSection] = useState<string>('beranda');

  // Modals state
  const [searchOpen, setSearchOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  // Toast state
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  useEffect(() => {
    // Initial loading timer
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Section observer for active navbar highlighting
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'beranda',
        'tentang',
        'visi-misi',
        'layanan',
        'program',
        'timeline',
        'pengurus',
        'potensi',
        'berita',
        'faq',
        'pendaftaran',
        'kontak',
      ];

      const scrollPos = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 font-['Poppins',sans-serif] transition-colors duration-300">
      
      {/* Initial Loading Screen */}
      <LoadingScreen isLoading={isLoading} />

      {/* Sticky Header Nav */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenShare={() => setShareOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Sections */}
      <main id="main-content">
        <Hero />
        <TentangKoperasi />
        <VisiMisi />
        <NilaiKoperasi />
        <Layanan />
        <ProgramUnggulan />
        <TimelinePembentukan />
        <StrukturOrganisasi />
        <GaleriKegiatan />
        <BeritaTerbaru />
        <AgendaKegiatan />
        <PotensiDesa />
        <Mitra />
        <FAQ />
        <FormPendaftaran onShowToast={showToast} />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onOpenTerms={() => setTermsOpen(true)}
      />

      {/* Interactive Modals */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onShowToast={showToast}
      />

      <ShareModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        onShowToast={showToast}
      />

      <PrivacyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />

      <TermsModal
        isOpen={termsOpen}
        onClose={() => setTermsOpen(false)}
      />

      {/* Floating Action Buttons & Toast Container */}
      <FloatingWidgets
        toast={toast}
        onClearToast={() => setToast(null)}
      />

    </div>
  );
}
