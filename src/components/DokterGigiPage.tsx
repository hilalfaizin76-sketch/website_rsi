import React from 'react';
import { Home } from 'lucide-react';

interface DokterGigiPageProps {
  onBackToHome: () => void;
}

export default function DokterGigiPage({ onBackToHome }: DokterGigiPageProps) {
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
            Dokter Gigi
          </h1>
        </div>
      </div>

      {/* Breadcrumb Bar strictly matching the photo structure */}
      <div className="bg-[#EDEDED] border-b border-gray-200 py-3 px-6 shadow-xs">
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-2 text-sm font-semibold text-gray-500">
          <button 
            onClick={onBackToHome}
            className="flex items-center gap-1 hover:text-[#007D88] transition-colors cursor-pointer"
            title="Kembali ke Beranda"
          >
            <Home className="w-4 h-4 text-gray-500" />
          </button>
          <span className="text-gray-400">/</span>
          <span className="text-gray-500">Dokter Gigi</span>
        </div>
      </div>

      {/* Content Area */}
      <main className="max-w-4xl mx-auto px-6 py-10 space-y-8">
        <div className="text-gray-700 space-y-5 text-sm sm:text-[15px] leading-relaxed">
          
          <div className="pl-6 flex items-start gap-1">
            <span className="text-gray-400 font-extrabold flex-shrink-0">•</span>
            <span className="text-gray-700 font-extrabold hover:text-[#007D88] transition-colors">
              drg. Leli Tyas Astuti - Dokter Gigi – (Hanya Menerima Rawat Jalan)
            </span>
          </div>

          <div className="py-2 text-gray-300 select-none tracking-widest text-center">
            --------------------------------------------------------------------------------------------------------------------------------
          </div>

          <div className="pl-6 space-y-1">
            <div className="flex items-start gap-1">
              <span className="text-gray-400 font-extrabold flex-shrink-0">•</span>
              <span className="font-extrabold text-[#0E6C75]">
                Jadwal Praktek di Klinik Gigi RSI Wonosobo:
              </span>
            </div>
            <p className="text-gray-600 pl-4 font-bold">
              Senin s/d Sabtu (Pagi) = jam 08.00 s/d selesai
            </p>
          </div>

          <div className="py-2 text-gray-300 select-none tracking-widest text-center">
            --------------------------------------------------------------------------------------------------------------------------------
          </div>

          <div className="pl-6 space-y-4 font-bold text-gray-700">
            <div>
              <p className="text-gray-700">• Pendaftaran poliklinik Pagi: 07.25 s.d 12.00 WIB</p>
              <p className="text-gray-700 pl-4">Pendaftaran Klinik Gigi: 13.00 - 15.30 WIB</p>
            </div>

            <div className="space-y-1 text-gray-650">
              <p>• Registrasi online untuk Rawat Jalan bisa melalui JOS (Janji Online RSI Wonosobo - <a href="https://bit.ly/jos-rsiw" target="_blank" rel="noopener noreferrer" className="text-[#007D88] underline">https://bit.ly/jos-rsiw</a>)</p>
              <p className="pl-4">Atau untuk Jaminan BPJS melalui JOS Terintegrasi BPJS - <a href="https://bit.ly/jos-bpjs" target="_blank" rel="noopener noreferrer" className="text-[#007D88] underline">https://bit.ly/jos-bpjs</a></p>
              <p className="pl-4">Atau untuk Jaminan Umum melalui JOS Terintegrasi JOS - <a href="https://bit.ly/jos-umum" target="_blank" rel="noopener noreferrer" className="text-[#007D88] underline">https://bit.ly/jos-umum</a></p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
