import React, { useState } from 'react';
import { Home, Download, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

interface JadwalPoliklinikPageProps {
  onBackToHome: () => void;
}

export default function JadwalPoliklinikPage({ onBackToHome }: JadwalPoliklinikPageProps) {
  const [zoomScale, setZoomScale] = useState<number>(1);

  // Path to the schedule poster image - the user can easily swap this file path or replace this file to update the schedule!
  const scheduleImagePath = '/src/assets/images/jadwal_poliklinik_new_1781789754681.jpg';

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
          {/* Centered White Title overlay matching the user photo */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
            <h1 className="text-white text-xl sm:text-2xl md:text-3xl font-extrabold tracking-wide uppercase text-center px-4 drop-shadow-md">
              jadwal poliklinik terbaru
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
            id="back-to-home-from-schedule"
          >
            <Home className="w-4 h-4 text-gray-500" />
          </button>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600 font-bold text-xs uppercase tracking-wide">Jadwal poliklinik terbaru</span>
        </div>
      </div>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        
        {/* Helper Tip */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="space-y-0.5">
            <h2 className="text-xs sm:text-sm font-black text-gray-800 uppercase tracking-wide">
              Informasi Jadwal Dokter
            </h2>
            <p className="text-[11px] text-gray-500 font-medium">
              Jadwal poli dapat berubah sewaktu-waktu. Anda dapat memperbesar gambar atau mengunduhnya untuk disimpan.
            </p>
          </div>

          {/* Interactive Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button 
              onClick={handleZoomOut}
              className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg transition-colors cursor-pointer"
              title="Perkecil"
              id="zoom-out-btn"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button 
              onClick={handleZoomIn}
              className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg transition-colors cursor-pointer"
              title="Perbesar"
              id="zoom-in-btn"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button 
              onClick={handleResetZoom}
              className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg transition-colors cursor-pointer"
              title="Reset Zoom"
              id="zoom-reset-btn"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <a 
              href={scheduleImagePath}
              download="Jadwal_Poliklinik_RSI_Wonosobo.jpg"
              className="flex items-center gap-1.5 px-3.5 py-2 bg-[#007D88] hover:bg-[#006670] text-white text-[11px] font-bold rounded-lg transition-all shadow-xs uppercase cursor-pointer"
              id="download-schedule-btn"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh</span>
            </a>
          </div>
        </div>

        {/* Schedule Flyer Display Frame matches the user's printed-poster style precisely */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden flex justify-center p-4 sm:p-6 md:p-8">
          <div className="w-full relative overflow-auto flex justify-center max-h-[80vh] scrollbar-thin scrollbar-thumb-gray-300">
            <div 
              className="transition-transform duration-200 ease-out origin-top flex justify-center"
              style={{ transform: `scale(${zoomScale})` }}
            >
              <img 
                src={scheduleImagePath} 
                alt="Jadwal Poliklinik RSI Wonosobo" 
                className="w-full max-w-2xl h-auto object-contain rounded-lg shadow-sm border border-gray-100"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}


