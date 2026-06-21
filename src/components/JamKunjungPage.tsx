import React, { useState } from 'react';
import { Home, Clock, ShieldAlert, Users, CreditCard, Heart, ArrowRight, ZoomIn, ZoomOut, RotateCcw, Download } from 'lucide-react';

interface JamKunjungPageProps {
  onBackToHome: () => void;
}

export default function JamKunjungPage({ onBackToHome }: JamKunjungPageProps) {
  const [zoomScale, setZoomScale] = useState<number>(1);
  const posterImagePath = '/src/assets/images/jam_besuk_penambahan_poster_1781540370099.jpg';

  const handleZoomIn = () => {
    setZoomScale((prev) => Math.min(prev + 0.25, 2));
  };

  const handleZoomOut = () => {
    setZoomScale((prev) => Math.max(prev - 0.25, 0.75));
  };

  const handleResetZoom = () => {
    setZoomScale(1);
  };

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      {/* Banner with Mt. Sindoro Background - Pure image matching the photo exactly */}
      <div className="w-full relative overflow-hidden shadow-xs shrink-0 bg-gray-100 border-b border-gray-100">
        <div className="relative h-28 sm:h-36 md:h-48">
          <img 
            src="/src/assets/images/rsi_building_1781534985338.jpg" 
            alt="Gedung RSI Wonosobo" 
            className="w-full h-full object-cover object-center brightness-75"
            referrerPolicy="no-referrer"
          />
          {/* Centered White Title overlay matching other dynamic pages */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
            <h1 className="text-white text-xl sm:text-2xl md:text-3xl font-extrabold tracking-wide uppercase text-center px-4 drop-shadow-md">
              tata tertib & jam kunjung
            </h1>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#79D227] to-[#007D88] opacity-80" />
      </div>

      {/* Breadcrumb Bar strictly matching the photo structure */}
      <div className="bg-[#EDEDED] border-b border-gray-200 py-3 px-6 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-start gap-2 text-sm font-semibold text-gray-500">
          <button 
            onClick={onBackToHome}
            className="flex items-center gap-1 hover:text-[#007D88] transition-colors cursor-pointer"
            title="Kembali ke Beranda"
            id="back-to-home-from-visiting"
          >
            <Home className="w-4 h-4 text-gray-500" />
          </button>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600 font-bold text-xs">Tata Tertib & Jam Kunjung</span>
        </div>
      </div>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        
        {/* Main Card: Interactive Official Poster Flyer */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden space-y-4 p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left border-b border-gray-100 pb-4">
            <div className="space-y-0.5">
              <h2 className="text-xs sm:text-sm font-black text-gray-800 uppercase tracking-wide">
                Leaflet Resmi Jam Besuk Pasien
              </h2>
              <p className="text-[11px] text-gray-500 font-medium">
                Gambar poster resmi kebijakan penambahan jam besuk di RSI Wonosobo.
              </p>
            </div>

            {/* Interactive Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <button 
                type="button"
                onClick={handleZoomOut}
                className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg transition-colors cursor-pointer"
                title="Perkecil"
                id="besuk-zoom-out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button 
                type="button"
                onClick={handleZoomIn}
                className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg transition-colors cursor-pointer"
                title="Perbesar"
                id="besuk-zoom-in"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button 
                type="button"
                onClick={handleResetZoom}
                className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg transition-colors cursor-pointer"
                title="Reset Zoom"
                id="besuk-zoom-reset"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <a 
                href={posterImagePath}
                download="Leaflet_Jam_Besuk_RSI_Wonosobo.jpg"
                className="flex items-center gap-1.5 px-3 py-2 bg-[#007D88] hover:bg-[#006670] text-white text-[11px] font-bold rounded-lg transition-all shadow-2xs uppercase cursor-pointer"
                id="besuk-download-btn"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh Poster</span>
              </a>
            </div>
          </div>

          {/* Interactive Poster Display Frame */}
          <div className="flex justify-center bg-gray-50 p-4 rounded-xl border border-gray-150">
            <div className="w-full relative overflow-auto flex justify-center max-h-[72vh] scrollbar-thin scrollbar-thumb-gray-200">
              <div 
                className="transition-transform duration-200 ease-out origin-top flex justify-center"
                style={{ transform: `scale(${zoomScale})` }}
              >
                <img 
                  src={posterImagePath} 
                  alt="Poster Penambahan Jam Besuk Pasien RSI Wonosobo" 
                  className="w-full max-w-sm h-auto object-contain rounded-lg shadow-2xs border border-gray-100"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Main Card 1: Jam Kunjung Clocks */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
          <div className="bg-[#007D88] p-4 text-white text-center border-b-4 border-[#79D227]">
            <h2 className="text-base sm:text-lg font-black uppercase tracking-wide">
              KETENTUAN JAM KUNJUNG PASIEN
            </h2>
            <p className="text-[10px] text-teal-100 font-bold mt-0.5">
              RUMAH SAKIT ISLAM WONOSOBO
            </p>
          </div>

          <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Clock 1: Siang */}
            <div className="bg-[#FFFDF7] rounded-xl border border-gray-200 p-5 flex flex-col items-center justify-center space-y-2 relative shadow-2xs">
              <span className="absolute left-3 top-3 px-2 py-0.5 bg-[#FF7A00] text-white text-[9px] font-black rounded uppercase tracking-wider">
                SIANG
              </span>
              <Clock className="w-10 h-10 text-[#007D88] mt-2" />
              <span className="text-3xl font-black text-gray-800 tracking-tight">
                10.00 - 12.00
              </span>
              <span className="text-xs font-bold text-gray-400">
                WIB (Waktu Indonesia Barat)
              </span>
            </div>

            {/* Clock 2: Sore */}
            <div className="bg-[#FFFDF7] rounded-xl border border-gray-200 p-5 flex flex-col items-center justify-center space-y-2 relative shadow-2xs">
              <span className="absolute left-3 top-3 px-2 py-0.5 bg-[#79D227] text-white text-[9px] font-black rounded uppercase tracking-wider">
                SORE
              </span>
              <Clock className="w-10 h-10 text-[#007D88] mt-2" />
              <span className="text-3xl font-black text-gray-800 tracking-tight">
                16.30 - 19.00
              </span>
              <span className="text-xs font-bold text-gray-400">
                WIB (Waktu Indonesia Barat)
              </span>
            </div>
          </div>
        </div>

        {/* Main Card 2: Tata Tertib Besuk */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
          <div className="bg-[#FF7A00] p-4 text-white">
            <h2 className="text-sm sm:text-base font-black uppercase tracking-wider flex items-center justify-center gap-2">
              <ShieldAlert className="w-5 h-5 shrink-0" />
              TATA TERTIB RAWAT INAP
            </h2>
          </div>

          <div className="p-6 md:p-8 space-y-6">
            <ul className="space-y-4 divide-y divide-gray-100">
              <li className="flex gap-4 items-start pt-4 first:pt-0">
                <div className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="font-black text-sm">✖</span>
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-xs sm:text-sm font-black text-gray-800 uppercase">
                    Anak di Bawah 12 Tahun Dilarang Masuk
                  </h4>
                  <p className="text-xs text-gray-500 font-semibold leading-relaxed text-justify">
                    Anak di bawah umur 12 tahun dilarang memasuki bangsal / ruang perawatan untuk meminimalkan risiko tertular infeksi nosokomial.
                  </p>
                </div>
              </li>

              <li className="flex gap-4 items-start pt-4">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-[#007D88] flex items-center justify-center shrink-0 mt-0.5">
                  <Users className="w-4 h-4 shrink-0" />
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-xs sm:text-sm font-black text-gray-800 uppercase">
                    Penunggu Maksimal 2 Orang
                  </h4>
                  <p className="text-xs text-gray-500 font-semibold leading-relaxed text-justify">
                    Pasien hanya boleh ditunggui oleh maksimal 2 (dua) orang penanggung jawab demi kenyamanan sirkulasi udara dan istirahat pasien.
                  </p>
                </div>
              </li>

              <li className="flex gap-4 items-start pt-4">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-[#007D88] flex items-center justify-center shrink-0 mt-0.5">
                  <CreditCard className="w-4 h-4 shrink-0" />
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-xs sm:text-sm font-black text-gray-800 uppercase">
                    Kartu Penunggu Wajib Dipakai
                  </h4>
                  <p className="text-xs text-gray-500 font-semibold leading-relaxed text-justify">
                    Semua penunggu pasien rawat inap wajib mengenakan Kartu Penunggu resmi yang diperoleh dari loket pendaftaran rawat inap.
                  </p>
                </div>
              </li>

              <li className="flex gap-4 items-start pt-4">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Heart className="w-4 h-4 shrink-0" />
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-xs sm:text-sm font-black text-gray-800 uppercase">
                    Kebersihan & Protokol Kesehatan
                  </h4>
                  <p className="text-xs text-gray-500 font-semibold leading-relaxed text-justify">
                    Dimohon untuk selalu mencuci tangan dengan sabun / hand sanitizer di dispenser koridor sebelum dan setelah menjenguk pasien rawat inap.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* BPJS / Mobile JKN Registration workflow corresponding to the leaflet Column 4 */}
        <div className="bg-[#002430] text-white rounded-3xl overflow-hidden p-6 md:p-8 shadow-lg flex flex-col md:flex-row items-center gap-6 relative">
          <div className="space-y-4 max-w-xl">
            <span className="text-[10px] bg-[#79D227] text-white font-extrabold px-3 py-1 rounded-full uppercase tracking-widest shadow-2xs">
              Antrean Fast-Track
            </span>
            <h3 className="text-xl font-black uppercase tracking-tight leading-tight">
              ALUR PENDAFTARAN MANDIRI (APM)
            </h3>
            <p className="text-xs text-gray-300 font-medium leading-relaxed text-justify">
              RSI Wonosobo mendukung integrasi penuh dengan **Mobile JKN** dan **Ambulatory Portal BPJS**. Dapatkan antrean tanpa kertas (Paperless) secepat kilat:
            </p>

            {/* Step badges */}
            <div className="space-y-2.5">
              <div className="flex gap-2 items-center text-xs">
                <span className="w-5 h-5 rounded-full bg-[#79D227] text-white flex items-center justify-center text-[10px] font-black shrink-0">1</span>
                <span className="font-bold text-gray-300">Unduh aplikasi JKN Mobile di smartphone Anda</span>
              </div>
              <div className="flex gap-2 items-center text-xs">
                <span className="w-5 h-5 rounded-full bg-[#79D227] text-white flex items-center justify-center text-[10px] font-black shrink-0">2</span>
                <span className="font-bold text-gray-300">Pilih Faskes Rujukan Penerima: RSI Wonosobo</span>
              </div>
              <div className="flex gap-2 items-center text-xs">
                <span className="w-5 h-5 rounded-full bg-[#79D227] text-white flex items-center justify-center text-[10px] font-black shrink-0">3</span>
                <span className="font-bold text-gray-300">Dapatkan kode booking instan untuk ditunjukkan ke mesin APM</span>
              </div>
            </div>

            {/* App download mockup badges */}
            <div className="flex gap-3 pt-2">
              <div className="bg-black/45 border border-gray-700 px-3 py-1.5 rounded-lg flex items-center gap-2">
                <div className="text-[7px] text-gray-400 font-bold uppercase leading-none">
                  GET IT ON
                  <div className="text-[10px] text-white font-black mt-0.5">Google Play</div>
                </div>
              </div>
              <div className="bg-black/45 border border-gray-700 px-3 py-1.5 rounded-lg flex items-center gap-2">
                <div className="text-[7px] text-gray-400 font-bold uppercase leading-none">
                  Download on the
                  <div className="text-[10px] text-white font-black mt-0.5">App Store</div>
                </div>
              </div>
            </div>
          </div>

          {/* Masked doctor illustration right side */}
          <div className="relative shrink-0 w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-4 border-[#79D227] shadow-lg bg-gray-700">
            <img 
              src="/src/assets/images/news_child_doctor_1781535003470.jpg" 
              alt="Dokter RSI Wonosobo" 
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

      </main>
    </div>
  );
}

