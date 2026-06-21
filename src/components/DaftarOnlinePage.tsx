import React from 'react';
import { Home, ArrowLeft } from 'lucide-react';
import { Booking } from '../types';

interface DaftarOnlinePageProps {
  onBackToHome: () => void;
  onSubmitBooking?: (booking: Booking) => void;
}

export default function DaftarOnlinePage({ onBackToHome }: DaftarOnlinePageProps) {
  const bpjsImagePath = '/src/assets/images/bpjs_registration_flow_poster_1781540350906.jpg';

  return (
    <div className="bg-[#FAFDFD] min-h-screen font-sans">
      
      {/* Banner with Mt. Sindoro Background */}
      <div 
        className="relative h-[25vh] sm:h-[30vh] md:h-[35vh] bg-cover bg-center flex items-center justify-center animate-fade-in"
        style={{ 
          backgroundImage: `url('/src/assets/images/rsi_building_1781534985338.jpg')`,
          backgroundPosition: 'center 40%'
        }}
      >
        <div className="absolute inset-0 bg-black/45 backdrop-blur-[1.5px]" />
        
        {/* Banner Title */}
        <div className="relative text-center shrink-0 z-10 px-4 space-y-1">
          <h1 className="text-xl sm:text-2xl md:text-3.5xl text-white font-extrabold tracking-tight drop-shadow-md">
            Pendaftaran Online Pasien
          </h1>
          <div className="h-[3px] w-14 bg-[#79D227] mx-auto mt-2" />
        </div>
      </div>

      {/* Breadcrumb Bar */}
      <div className="bg-gray-100/90 border-b border-gray-250 py-3 px-4 shadow-inner">
        <div className="max-w-4xl mx-auto flex items-center gap-2 text-xs font-bold text-gray-500">
          <button 
            type="button"
            onClick={onBackToHome}
            className="flex items-center gap-1 hover:text-[#007D88] transition-colors cursor-pointer"
            title="Kembali ke Beranda"
          >
            <Home className="w-4 h-4 text-gray-400" />
          </button>
          <span className="text-gray-300 font-extrabold">/</span>
          <span className="text-gray-650 font-extrabold">Panduan Pendaftaran BPJS</span>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 py-8 sm:py-12 space-y-8 flex flex-col items-center">
        
        {/* Poster Frame - Only keeping the photo as requested */}
        <div className="w-full max-w-2xl bg-white rounded-3xl border-2 border-[#007D88]/20 shadow-xl overflow-hidden p-4 sm:p-6 transition-all hover:border-[#007D88]/35 duration-300">
          <div className="w-full flex items-center justify-center bg-gray-50/50 rounded-2xl overflow-hidden p-1 border border-gray-100">
            <img 
              src={bpjsImagePath} 
              alt="Panduan Pasien Lama BPJS RSI Wonosobo" 
              className="w-full h-auto object-contain rounded-xl shadow-xs"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Back Button Action Bar */}
        <div className="pt-2">
          <button 
            type="button"
            onClick={onBackToHome}
            className="px-8 py-3.5 bg-[#007D88] hover:bg-[#006670] text-white text-xs font-black rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer active:scale-95 uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>

      </main>

    </div>
  );
}
