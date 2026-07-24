import React from 'react';

interface LogoProps {
  className?: string;
  showSubtitle?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const KopdesLogo: React.FC<LogoProps> = ({
  className = '',
  showSubtitle = true,
  size = 'md',
}) => {
  const sizeMap = {
    sm: 'h-10',
    md: 'h-14',
    lg: 'h-20',
    xl: 'h-28',
  };

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* SVG Reproduction of KOPDES Merah Putih Logo */}
      <svg
        className={`${sizeMap[size]} w-auto drop-shadow-md`}
        viewBox="0 0 480 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Logo Koperasi Desa Merah Putih"
      >
        {/* Indonesian Flag on Top */}
        <g id="flag-top">
          {/* Flag Pole */}
          <path d="M210 20 L210 85" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          <circle cx="210" cy="18" r="5" fill="#CBD5E1" />
          
          {/* Red Top Half */}
          <path d="M140 25 C165 20, 185 30, 210 22 L210 42 C185 50, 165 40, 140 45 Z" fill="#DC2626" />
          {/* White Bottom Half */}
          <path d="M140 45 C165 40, 185 50, 210 42 L210 62 C185 70, 165 60, 140 65 Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="0.5" />
        </g>

        {/* House Frame Outline in Vibrant Red */}
        <path
          d="M210 82 
             L25 210 
             L25 330 
             L455 330 
             L455 315 
             L70 315 
             L70 215 
             L210 108 
             L220 115 
             L220 280 
             L195 280 
             L195 95 Z"
          fill="#C51E28"
        />

        {/* Window grid detail in the left house wall */}
        <g fill="#CBD5E1" opacity="0.6">
          <rect x="110" y="240" width="12" height="12" rx="1" />
          <rect x="126" y="240" width="12" height="12" rx="1" />
          <rect x="110" y="256" width="12" height="12" rx="1" />
          <rect x="126" y="256" width="12" height="12" rx="1" />
        </g>

        {/* Bold Text "KOP" */}
        <text
          x="230"
          y="180"
          fontFamily="Poppins, sans-serif"
          fontWeight="900"
          fontSize="88"
          fill="#C51E28"
          letterSpacing="-1"
        >
          KOP
        </text>

        {/* Bold Text "DES" */}
        <text
          x="230"
          y="262"
          fontFamily="Poppins, sans-serif"
          fontWeight="900"
          fontSize="88"
          fill="#C51E28"
          letterSpacing="-1"
        >
          DES
        </text>

        {/* Black Container Bar with MERAH PUTIH */}
        <rect x="220" y="285" width="235" height="42" rx="4" fill="#1E293B" />
        <text
          x="232"
          y="316"
          fontFamily="Poppins, sans-serif"
          fontWeight="800"
          fontSize="23"
          fill="#FFFFFF"
          letterSpacing="1"
        >
          MERAH PUTIH
        </text>
      </svg>

      {showSubtitle && (
        <div className="flex flex-col">
          <span className="font-extrabold text-slate-900 dark:text-white tracking-tight leading-none text-base md:text-lg">
            KOPERASI DESA
          </span>
          <span className="font-black text-red-600 dark:text-red-500 tracking-wider text-xs md:text-sm">
            MERAH PUTIH
          </span>
          <span className="text-[10px] md:text-xs text-slate-500 dark:text-slate-400 font-medium tracking-wide">
            DESA CIKADUT • KAB. BANDUNG
          </span>
        </div>
      )}
    </div>
  );
};

export const KabBandungLogo: React.FC<{ className?: string }> = ({ className = 'h-10 w-auto' }) => (
  <div className={`inline-flex items-center justify-center p-1 bg-white/90 dark:bg-slate-800/90 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm ${className}`} title="Pemerintah Kabupaten Bandung">
    <svg viewBox="0 0 100 120" className="h-full w-auto" fill="none">
      {/* Shield Base */}
      <path d="M50 5 L90 20 L90 75 C90 95 50 115 50 115 C50 115 10 95 10 75 L10 20 Z" fill="#047857" stroke="#F59E0B" strokeWidth="4" />
      {/* Yellow Wave & Mountain */}
      <path d="M10 65 Q 50 85 90 65 L90 75 C90 95 50 115 50 115 C50 115 10 95 10 75 Z" fill="#F59E0B" />
      <path d="M50 25 L75 60 L25 60 Z" fill="#065F46" />
      <path d="M50 25 L62 60 L38 60 Z" fill="#047857" />
      {/* Kujang Symbol Center */}
      <path d="M50 35 C55 45 60 50 55 65 C52 70 48 70 45 65 C40 50 45 45 50 35 Z" fill="#FFFFFF" />
      <text x="50" y="105" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FFFFFF">KAB. BANDUNG</text>
    </svg>
  </div>
);

export const JawaBaratLogo: React.FC<{ className?: string }> = ({ className = 'h-10 w-auto' }) => (
  <div className={`inline-flex items-center justify-center p-1 bg-white/90 dark:bg-slate-800/90 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm ${className}`} title="Pemerintah Provinsi Jawa Barat">
    <svg viewBox="0 0 100 120" className="h-full w-auto" fill="none">
      {/* Egg Shape Shield */}
      <ellipse cx="50" cy="60" rx="42" ry="52" fill="#0284C7" stroke="#F59E0B" strokeWidth="4" />
      <path d="M50 15 L80 85 Q50 105 20 85 Z" fill="#0369A1" />
      {/* Kujang / Gunung */}
      <path d="M50 25 C58 45 65 55 58 75 C50 85 42 75 50 25 Z" fill="#F59E0B" />
      <circle cx="50" cy="50" r="4" fill="#FFFFFF" />
      <text x="50" y="102" textAnchor="middle" fontSize="10" fontWeight="extrabold" fill="#FFFFFF">JAWA BARAT</text>
    </svg>
  </div>
);

export const PemdesCikadutLogo: React.FC<{ className?: string }> = ({ className = 'h-10 w-auto' }) => (
  <div className={`inline-flex items-center justify-center p-1 bg-white/90 dark:bg-slate-800/90 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm ${className}`} title="Pemerintah Desa Cikadut">
    <svg viewBox="0 0 100 100" className="h-full w-auto" fill="none">
      <circle cx="50" cy="50" r="45" fill="#C51E28" stroke="#F59E0B" strokeWidth="3" />
      <circle cx="50" cy="50" r="38" fill="#FFFFFF" />
      <path d="M25 65 C35 45 65 45 75 65 L70 75 C60 60 40 60 30 75 Z" fill="#047857" />
      <path d="M50 25 L65 50 L35 50 Z" fill="#C51E28" />
      <text x="50" y="86" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#1E293B">DESA CIKADUT</text>
    </svg>
  </div>
);
