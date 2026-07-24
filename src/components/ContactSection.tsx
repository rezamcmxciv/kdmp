import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ExternalLink,
  Instagram,
  Facebook,
  Youtube,
  Building2,
  Navigation,
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section id="kontak" className="py-20 bg-slate-900 text-white transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-600/30 text-red-200 border border-red-500/40 text-xs font-extrabold rounded-full uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5 text-amber-300" />
            <span>Sekretariat Koperasi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Hubungi & Kunjungi Kami
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Kantor Pelayanan Koperasi Desa Merah Putih Desa Cikadut, Kecamatan Cimenyan, Kabupaten Bandung.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Alamat Card */}
            <div className="p-6 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-red-600/20 text-red-400 rounded-xl">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">Alamat Kantor Sekretariat</h3>
                  <span className="text-xs text-amber-300 font-medium">Kantor Desa Cikadut</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-12">
                Gedung Koperasi Merah Putih, Jl. Cikadut Raya No. 45, Desa Cikadut, Kecamatan Cimenyan, Kabupaten Bandung, Jawa Barat 40191.
              </p>
            </div>

            {/* Jam Operasional */}
            <div className="p-6 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">Jam Operasional Pelayanan</h3>
                  <span className="text-xs text-emerald-400 font-medium">Buka Hari Kerja</span>
                </div>
              </div>
              <div className="pl-12 space-y-1 text-xs text-slate-300 font-medium">
                <div className="flex justify-between">
                  <span>Senin - Jumat:</span>
                  <span className="text-amber-300">08.00 - 16.00 WIB</span>
                </div>
                <div className="flex justify-between">
                  <span>Sabtu:</span>
                  <span className="text-amber-300">08.00 - 13.00 WIB</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Minggu & Hari Libur:</span>
                  <span>Tutup</span>
                </div>
              </div>
            </div>

            {/* Kontak Langsung */}
            <div className="p-6 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-4">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Kontak Layanan Cepat</span>
              </h3>

              <div className="space-y-2 text-xs">
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3 bg-emerald-950/60 hover:bg-emerald-900 border border-emerald-800 text-emerald-200 rounded-xl transition-colors"
                >
                  <span className="flex items-center gap-2 font-bold">
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span>WhatsApp Admin Koperasi</span>
                  </span>
                  <span>0812-3456-7890</span>
                </a>

                <a
                  href="mailto:koperasi@cikadut.desa.id"
                  className="flex items-center justify-between p-3 bg-slate-900 hover:bg-slate-700 border border-slate-700 text-slate-300 rounded-xl transition-colors"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <Mail className="w-4 h-4 text-blue-400" />
                    <span>Email Resmi</span>
                  </span>
                  <span className="truncate">koperasi@cikadut.desa.id</span>
                </a>
              </div>
            </div>

            {/* Media Sosial */}
            <div className="p-6 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-3">
              <h3 className="font-bold text-sm text-white">Media Sosial Resmi</h3>
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-pink-600/20 text-pink-400 hover:bg-pink-600 hover:text-white rounded-xl transition-all"
                  title="Instagram Koperasi Cikadut"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white rounded-xl transition-all"
                  title="Facebook Koperasi Cikadut"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white rounded-xl transition-all"
                  title="YouTube Koperasi Cikadut"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Interactive Google Maps Frame */}
          <div className="lg:col-span-7 bg-slate-800 rounded-3xl overflow-hidden border border-slate-700 shadow-2xl flex flex-col justify-between h-full min-h-[480px]">
            <div className="p-6 border-b border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-800/90">
              <div>
                <span className="text-[10px] text-amber-300 font-bold uppercase tracking-wider">
                  Lokasi Google Maps
                </span>
                <h3 className="text-lg font-extrabold text-white">
                  Desa Cikadut, Kec. Cimenyan, Kab. Bandung
                </h3>
              </div>
              <a
                href="https://maps.google.com/?q=Desa+Cikadut+Cimenyan+Bandung"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors shrink-0"
              >
                <Navigation className="w-4 h-4" />
                <span>Petunjuk Arah Maps</span>
              </a>
            </div>

            {/* Interactive Styled Map View Placeholder */}
            <div className="relative w-full h-80 sm:h-[380px] bg-slate-950 flex items-center justify-center overflow-hidden group">
              <iframe
                title="Peta Lokasi Desa Cikadut"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.9123!2d107.671!3d-6.885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e7e1f4851f33%3A0x7d65b1612a20a4b1!2sCikadut%2C%20Cimenyan%2C%20Bandung%20Regency%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(0.2) contrast(1.1)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="p-4 bg-slate-900 border-t border-slate-700 text-xs text-slate-400 text-center">
              Kantor Desa Cikadut • Kecamatan Cimenyan • Kabupaten Bandung • Jawa Barat
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
