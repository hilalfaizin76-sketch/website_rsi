import React from 'react';
import { Home } from 'lucide-react';

interface RawatJalanPageProps {
  onBackToHome: () => void;
}

export default function RawatJalanPage({ onBackToHome }: RawatJalanPageProps) {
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
            Rawat Jalan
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
          <span className="text-gray-500">Rawat Jalan</span>
        </div>
      </div>

      {/* Content Area */}
      <main className="max-w-4xl mx-auto px-6 py-10 space-y-8">
        {/* Registration Counter Image Container */}
        <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-md relative group">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-1 pointer-events-none" />
          {/* Mockup of outpatient counter exactly like the photo */}
          <div className="absolute bottom-5 left-5 z-10 text-white space-y-1">
            <span className="px-2 py-0.5 bg-[#79D227] text-white text-[9px] font-black rounded-md uppercase tracking-wider">Layanan Terpadu</span>
            <h2 className="text-lg sm:text-2xl font-black uppercase tracking-tight text-white drop-shadow-sm">
              Pendaftaran Pasien Rawat Jalan
            </h2>
            <p className="text-[10px] sm:text-xs font-bold text-gray-200 tracking-wide">
              RUMAH SAKIT ISLAM WONOSOBO
            </p>
          </div>
          <img 
            src="/src/assets/images/rsi_building_1781534985338.jpg" 
            alt="Pendaftaran Pasien Rawat Jalan RSI" 
            className="w-full h-80 object-cover brightness-95"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="text-gray-700 space-y-6 text-sm sm:text-[15px] leading-relaxed">
          {/* Bullet 1 */}
          <div className="flex items-start gap-1">
            <span className="text-gray-400 font-extrabold flex-shrink-0 mt-1">•</span>
            <span className="text-gray-700 font-extrabold text-justify">
              Rawat jalan adalah pelayanan medis kepada pasien untuk tujuan pengamatan, diagnosis, pengobatan, rehabilitasi, dan pelayanan kesehatan lainnya, tanpa mengharuskan pasien tersebut dirawat inap. Pasien yang berobat jalan di RSI Wonosobo mendapatkan pelayanan medis sesuai poliklinik spesialis yang dituju.
            </span>
          </div>

          {/* Bullet 2 */}
          <div className="flex items-start gap-1">
            <span className="text-gray-400 font-extrabold flex-shrink-0 mt-1">•</span>
            <span className="text-gray-700 font-extrabold text-justify">
              Pendaftaran rawat jalan di Rumah Sakit Islam Wonosobo dilakukan secara offline di loket pendaftaran rawat jalan, maupun secara online melalui WhatsApp / Mobile JKN.
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
