import React from 'react';
import { Home } from 'lucide-react';

interface GawatDaruratPageProps {
  onBackToHome: () => void;
}

export default function GawatDaruratPage({ onBackToHome }: GawatDaruratPageProps) {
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
            Gawat darurat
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
          <span className="text-gray-500">Gawat darurat</span>
        </div>
      </div>

      {/* Content Area */}
      <main className="max-w-4xl mx-auto px-6 py-10 space-y-8">
        {/* Large Main Image exactly matching screenshot layout */}
        <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-md bg-gray-50 flex justify-center">
          <img 
            src="/src/assets/images/gawat_darurat_new_1781789109976.jpg" 
            alt="Fasilitas Instalasi Gawat Darurat RSI Wonosobo" 
            className="w-full h-auto max-h-[480px] object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="text-gray-700 space-y-6 text-sm sm:text-[15px] leading-relaxed">
          {/* Bullet 1 */}
          <div className="flex items-start gap-1">
            <span className="text-gray-400 font-extrabold flex-shrink-0 mt-1">•</span>
            <span className="text-gray-700 font-extrabold text-justify">
              Poliklinik Gawat Darurat (IGD) adalah salah satu bagian di dalam rumah sakit yang menyediakan penanganan awal bagi pasien yang menderita sakit dan cedera, yang dapat mengancam kelangsungan hidupnya. Pelayanan di IGD ini didukung dokter dan perawat spesialis yang terlatih yang siap melayani pasien dengan cepat dan tepat. Pasien yang dikirim ke unit IGD dilayani berdasarkan kondisi klinis kegawatan medis yang diderita, sedangkan dokter spesialis akan dipanggil oleh dokter jaga sesuai dengan rekomendasi medis.
            </span>
          </div>

          {/* Bullet 2 */}
          <div className="flex items-start gap-1">
            <span className="text-gray-400 font-extrabold flex-shrink-0 mt-1">•</span>
            <span className="text-gray-700 font-extrabold text-justify">
              Unit IGD melayani pasien Gawat Darurat selama 24 jam terus menerus 7 hari seminggu. Bagi pasien IGD, tidak perlu mendaftar melalui pendaftaran online rawat jalan.
            </span>
          </div>

          {/* Bullet 3 */}
          <div className="flex items-start gap-1">
            <span className="text-gray-400 font-extrabold flex-shrink-0 mt-1">•</span>
            <span className="text-gray-700 font-extrabold text-justify">
              Rumah Sakit Islam Wonosobo bekerja sama dengan BPJS Kesehatan maupun asuransi swasta guna menjamin ketersediaan pembiayaan bagi pasien yang membutuhkan penanganan medis segera.
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
