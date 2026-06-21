import React from 'react';
import { Home } from 'lucide-react';

interface PenunjangMedisPageProps {
  onBackToHome: () => void;
}

export default function PenunjangMedisPage({ onBackToHome }: PenunjangMedisPageProps) {
  return (
    <div className="bg-white min-h-screen font-sans">
      {/* Banner with Mt. Sindoro Background */}
      <div 
        className="relative h-[25vh] sm:h-[30vh] md:h-[35vh] bg-cover bg-center flex items-center justify-center"
        style={{ 
          backgroundImage: `url('/src/assets/images/rsi_building_1781534985338.jpg')`,
          backgroundPosition: 'center 40%'
        }}
      >
        <div className="absolute inset-0 bg-black/45 backdrop-blur-[1px]" />
        
        {/* Header Title strictly matching the photo */}
        <div className="relative text-center z-10 px-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl text-white font-extrabold tracking-tight drop-shadow-md">
            Penunjang Medis
          </h1>
        </div>
      </div>

      {/* Breadcrumb Bar strictly matching the photo structure */}
      <div className="bg-[#EDEDED] border-b border-gray-200 py-3 px-6 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-sm font-semibold text-gray-500">
          <button 
            onClick={onBackToHome}
            className="flex items-center gap-1 hover:text-[#007D88] transition-colors cursor-pointer"
            title="Kembali ke Beranda"
          >
            <Home className="w-4 h-4 text-gray-500" />
          </button>
          <span className="text-gray-400">/</span>
          <span className="text-gray-500 uppercase tracking-wide text-xs">Penunjang medis</span>
        </div>
      </div>

      {/* Content Area with pristine layouts */}
      <main className="max-w-5xl mx-auto px-6 py-16 flex flex-col items-center justify-center min-h-[300px] text-center">
        <div className="bg-[#FAFDFD] rounded-2xl border border-gray-150 p-8 max-w-md w-full shadow-xs">
          <p className="text-sm text-gray-500 font-bold mb-6">
            Informasi fasilitas penunjang medis sedang dalam pemeliharaan dan akan diperbarui segera.
          </p>
          <button 
            onClick={onBackToHome}
            className="px-6 py-2.5 bg-[#007D88] hover:bg-[#0E6C75] text-white rounded-xl text-xs font-extrabold tracking-wide uppercase shadow-sm transition-all duration-150 cursor-pointer"
          >
            Kembali ke Beranda
          </button>
        </div>
      </main>
    </div>
  );
}
