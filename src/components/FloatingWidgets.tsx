import React, { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle, CheckCircle2, AlertCircle, X } from 'lucide-react';

interface FloatingWidgetsProps {
  toast: { message: string; type: 'success' | 'error' } | null;
  onClearToast: () => void;
}

export const FloatingWidgets: React.FC<FloatingWidgetsProps> = ({ toast, onClearToast }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Toast Notification Popup */}
      {toast && (
        <div className="fixed top-20 right-4 z-50 max-w-sm w-full animate-bounce">
          <div
            className={`p-4 rounded-2xl shadow-2xl border flex items-center justify-between gap-3 text-white ${
              toast.type === 'success'
                ? 'bg-slate-900 border-emerald-500/80 text-emerald-100'
                : 'bg-red-900 border-red-500 text-red-100'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-bold">
              {toast.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 text-amber-300 shrink-0" />
              )}
              <span>{toast.message}</span>
            </div>
            <button
              onClick={onClearToast}
              className="p-1 hover:bg-white/20 rounded-full text-slate-300 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Action Stack */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
        
        {/* Floating WhatsApp Button */}
        <a
          href="https://wa.me/6281234567890?text=Halo%20Admin%20Koperasi%20Desa%20Merah%20Putih%20Desa%20Cikadut,%20saya%20ingin%20bertanya%20seputar%20pendaftaran"
          target="_blank"
          rel="noreferrer"
          className="p-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center relative group"
          title="Chat WhatsApp Admin Koperasi"
          aria-label="Chat WhatsApp Admin Koperasi"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full" />
          
          <span className="absolute right-14 bg-slate-900 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg pointer-events-none">
            WhatsApp Admin Koperasi
          </span>
        </a>

        {/* Back to Top Button */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="p-3 bg-slate-800 hover:bg-red-600 text-white rounded-full shadow-xl hover:scale-110 active:scale-95 transition-all"
            title="Kembali ke atas"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

      </div>
    </>
  );
};
