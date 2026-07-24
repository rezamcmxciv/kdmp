import React from 'react';
import { KopdesLogo } from './Logo';

export const LoadingScreen: React.FC<{ isLoading: boolean }> = ({ isLoading }) => {
  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900 flex flex-col items-center justify-center p-4 text-white transition-opacity duration-500">
      <div className="flex flex-col items-center space-y-6 animate-pulse">
        <KopdesLogo size="xl" showSubtitle={false} />

        <div className="space-y-2 text-center">
          <h2 className="text-xl font-extrabold text-white tracking-tight">
            Koperasi Desa Merah Putih
          </h2>
          <p className="text-xs text-amber-300 font-semibold tracking-wider uppercase">
            Desa Cikadut • Kecamatan Cimenyan • Kabupaten Bandung
          </p>
        </div>

        {/* Loading Spinner */}
        <div className="w-12 h-12 border-4 border-red-600 border-t-amber-400 rounded-full animate-spin" />
        
        <p className="text-[11px] text-slate-400 font-mono">
          Memuat Portal Resmi Pembukaan Koperasi...
        </p>
      </div>
    </div>
  );
};
