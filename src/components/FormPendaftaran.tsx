import React, { useState } from 'react';
import {
  UserPlus,
  CheckCircle2,
  AlertCircle,
  Upload,
  FileText,
  ShieldCheck,
  Send,
  Sparkles,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface FormPendaftaranProps {
  onShowToast: (msg: string, type: 'success' | 'error') => void;
}

export const FormPendaftaran: React.FC<FormPendaftaranProps> = ({ onShowToast }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    nik: '',
    phone: '',
    email: '',
    address: '',
    rtRw: '',
    dusun: 'Dusun 1 Cikadut',
    job: 'Petani / Pekebun',
    agreed: false,
  });

  const [ktpFileName, setKtpFileName] = useState<string>('');
  const [kkFileName, setKkFileName] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [registrationCode, setRegistrationCode] = useState('');

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setFileName: (name: string) => void
  ) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        onShowToast('Ukuran berkas maksimal 5MB!', 'error');
        return;
      }
      setFileName(file.name);
      onShowToast(`Berkas ${file.name} berhasil diunggah`, 'success');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validations
    if (!formData.fullName.trim()) {
      onShowToast('Mohon isi Nama Lengkap Anda!', 'error');
      return;
    }

    if (formData.nik.length !== 16 || !/^\d+$/.test(formData.nik)) {
      onShowToast('NIK harus terdiri dari tepat 16 angka!', 'error');
      return;
    }

    if (!formData.phone.trim() || formData.phone.length < 10) {
      onShowToast('Nomor HP/WhatsApp tidak valid!', 'error');
      return;
    }

    if (!formData.address.trim()) {
      onShowToast('Mohon isi Alamat Lengkap!', 'error');
      return;
    }

    if (!formData.agreed) {
      onShowToast('Anda harus menyetujui syarat & ketentuan anggota!', 'error');
      return;
    }

    setIsSubmitting(true);

    // Simulate registration processing
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedSuccess(true);
      const randomRegCode = 'REG-KOPDES-' + Math.floor(100000 + Math.random() * 900000);
      setRegistrationCode(randomRegCode);

      // Trigger Celebration Confetti
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#DC2626', '#F59E0B', '#10B981', '#FFFFFF'],
        });
      } catch (err) {
        console.log(err);
      }

      onShowToast('Pendaftaran Berhasil! Bukti Pendaftaran telah diterbitkan.', 'success');
    }, 1500);
  };

  return (
    <section id="pendaftaran" className="py-20 bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#ce1126]/10 text-[#ce1126] dark:text-red-400 text-[10px] font-black rounded-full uppercase tracking-widest">
            <UserPlus className="w-3.5 h-3.5" />
            <span>Formulir Anggota Resmi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Pendaftaran Anggota Koperasi
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Mari bergabung menjadi bagian dari pemegang saham dan penerima manfaat Koperasi Desa Merah Putih Desa Cikadut.
          </p>
        </div>

        {/* Success Card or Form */}
        {submittedSuccess ? (
          <div className="bg-gradient-to-br from-emerald-900 via-slate-900 to-slate-950 text-white p-8 sm:p-12 rounded-3xl border border-emerald-500/50 shadow-2xl text-center space-y-6 animate-fadeIn">
            <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-400/40">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-widest bg-emerald-950/80 px-4 py-1 rounded-full border border-emerald-800">
                Pendaftaran Berhasil Terdaftar
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                Selamat! Anda Telah Terdaftar
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
                Terima kasih, Bpk/Ibu <strong>{formData.fullName}</strong>. Data Anda telah resmi tercatat di database Koperasi Desa Merah Putih Cikadut.
              </p>
            </div>

            <div className="p-4 bg-white/10 rounded-2xl max-w-md mx-auto border border-white/10 text-left space-y-2 text-xs">
              <div className="flex justify-between items-center text-amber-300 font-mono">
                <span>Kode Registrasi:</span>
                <span className="font-bold text-base">{registrationCode}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>NIK:</span>
                <span>{formData.nik}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Dusun / RT RW:</span>
                <span>{formData.dusun} ({formData.rtRw || 'Desa Cikadut'})</span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <p className="text-xs text-slate-400">
                Tim admin akan menghubungi WhatsApp Anda (<strong>{formData.phone}</strong>) dalam 1x24 jam untuk verifikasi pengambilan Kartu Anggota Digital.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={`https://wa.me/6281234567890?text=Halo%20Admin,%20saya%20sudah%20mendaftar%20dengan%20kode%20${registrationCode}%20atas%20nama%20${encodeURIComponent(formData.fullName)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-6 py-3 rounded-xl shadow transition-colors flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Konfirmasi via WhatsApp Admin</span>
                </a>

                <button
                  onClick={() => {
                    setSubmittedSuccess(false);
                    setFormData({
                      fullName: '',
                      nik: '',
                      phone: '',
                      email: '',
                      address: '',
                      rtRw: '',
                      dusun: 'Dusun 1 Cikadut',
                      job: 'Petani / Pekebun',
                      agreed: false,
                    });
                    setKtpFileName('');
                    setKkFileName('');
                  }}
                  className="bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-5 py-3 rounded-xl transition-colors"
                >
                  Daftarkan Anggota Lain
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-slate-50 dark:bg-slate-900 p-6 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-6"
          >
            <div className="flex items-center gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="p-2.5 bg-red-600 text-white rounded-xl">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 dark:text-white text-base">
                  Data Identitas Calon Anggota
                </h3>
                <p className="text-xs text-slate-500">
                  Pastikan data sesuai dengan KTP/KK yang berlaku.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Nama Lengkap */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Nama Lengkap (Sesuai KTP) <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  placeholder="Contoh: Budi Santoso"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>

              {/* NIK */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Nomor Induk Kependudukan (NIK 16 Digit) <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="nik"
                  maxLength={16}
                  required
                  placeholder="3204xxxxxxxxxxxx"
                  value={formData.nik}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>

              {/* Phone / WA */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Nomor HP / WhatsApp Active <span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="081234567890"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Alamat Email (Opsional)
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="nama@gmail.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>

              {/* Dusun */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Wilayah Dusun / RW <span className="text-red-600">*</span>
                </label>
                <select
                  name="dusun"
                  value={formData.dusun}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-600"
                >
                  <option value="Dusun 1 Cikadut">Dusun 1 (RW 01 - RW 03)</option>
                  <option value="Dusun 2 Cikadut">Dusun 2 (RW 04 - RW 06)</option>
                  <option value="Dusun 3 Cikadut">Dusun 3 (RW 07 - RW 09)</option>
                  <option value="Luar Desa Cikadut">Luar Desa Cikadut (Anggota Luar Biasa)</option>
                </select>
              </div>

              {/* Pekerjaan */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Pekerjaan Utama <span className="text-red-600">*</span>
                </label>
                <select
                  name="job"
                  value={formData.job}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-600"
                >
                  <option value="Petani / Pekebun">Petani / Pekebun</option>
                  <option value="Pelaku UMKM / Pedagang">Pelaku UMKM / Pedagang</option>
                  <option value="Peternak">Peternak</option>
                  <option value="Pegawai Swasta / PNS">Pegawai Swasta / PNS</option>
                  <option value="Wiraswasta / Kerajinan">Wiraswasta / Kerajinan</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>
            </div>

            {/* Alamat Lengkap */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Alamat Lengkap RT/RW <span className="text-red-600">*</span>
              </label>
              <textarea
                name="address"
                rows={2}
                required
                placeholder="Contoh: Jl. Cikadut Raya RT 02 RW 04, Desa Cikadut, Kec. Cimenyan"
                value={formData.address}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>

            {/* Upload KTP & KK */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              
              {/* Upload KTP */}
              <div className="p-4 bg-white dark:bg-slate-800 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl text-center space-y-2">
                <Upload className="w-6 h-6 text-red-600 mx-auto" />
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Upload Foto KTP (JPG/PNG/PDF)
                </div>
                {ktpFileName ? (
                  <div className="text-xs text-emerald-600 font-bold flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span className="truncate">{ktpFileName}</span>
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-500">Maksimal ukuran file 5MB</p>
                )}
                <label className="inline-block bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-800 dark:text-slate-200 text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer">
                  <span>Pilih Berkas KTP</span>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e, setKtpFileName)}
                  />
                </label>
              </div>

              {/* Upload KK */}
              <div className="p-4 bg-white dark:bg-slate-800 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl text-center space-y-2">
                <Upload className="w-6 h-6 text-amber-500 mx-auto" />
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Upload Foto Kartu Keluarga (Opsional)
                </div>
                {kkFileName ? (
                  <div className="text-xs text-emerald-600 font-bold flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span className="truncate">{kkFileName}</span>
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-500">Maksimal ukuran file 5MB</p>
                )}
                <label className="inline-block bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-800 dark:text-slate-200 text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer">
                  <span>Pilih Berkas KK</span>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e, setKkFileName)}
                  />
                </label>
              </div>

            </div>

            {/* Checkbox Agreement */}
            <div className="p-4 bg-red-50 dark:bg-red-950/40 rounded-2xl border border-red-200 dark:border-red-900 flex items-start gap-3">
              <input
                type="checkbox"
                id="agreed"
                name="agreed"
                checked={formData.agreed}
                onChange={handleInputChange}
                className="mt-1 w-4 h-4 text-red-600 rounded border-slate-300 focus:ring-red-500 cursor-pointer"
              />
              <label htmlFor="agreed" className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed cursor-pointer">
                Saya menyatakan bahwa data yang diisi adalah benar, serta bersedia mematuhi Anggaran Dasar & Anggaran Rumah Tangga (AD/ART) Koperasi Desa Merah Putih Desa Cikadut.
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#ce1126] hover:bg-red-700 text-white font-extrabold text-xs uppercase tracking-wider py-4 rounded-xl shadow-xl shadow-red-200 dark:shadow-none transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <span>Memproses Pendaftaran...</span>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Kirim Pendaftaran Anggota Koperasi</span>
                </>
              )}
            </button>
          </form>
        )}

      </div>
    </section>
  );
};
