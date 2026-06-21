import React from 'react';
import { Home } from 'lucide-react';

interface DokterSpesialisPageProps {
  onBackToHome: () => void;
}

export default function DokterSpesialisPage({ onBackToHome }: DokterSpesialisPageProps) {
  const doctors = [
    'dr. H. Srie Depodi Hariyanto, M.Sc, Sp.A.',
    'dr. Lanny Srie Lestari, M.Sc, Sp.A.',
    'dr. Abdul Ridho Al-Habsyi, Sp.PD.',
    'dr. Herlambang Pujo Mulyono, Sp.PD.',
    'dr. Tj. Adi Nugroho, M.Kes, Sp.PD.',
    'dr. H. Moh. Ro\'uf, Sp.PD.',
    'dr. M. Rahman Nur Edy, Sp.B.',
    'dr. Aris Setiawan, Sp.B.',
    'dr. Achmad Agam Salim, Sp.OG.',
    'dr. H. Moh. Yusuf Sabari, Sp.OG.',
    'dr. Adi Pratayan, Sp.U.',
    'dr. H. Dany Setianto, Sp.S.',
    'dr. Yunanto, Sp.N.',
    'dr. Gatot Teguh W., Sp.M.',
    'dr. Sopyan, Sp.M.',
    'dr. H. Muflich, Sp.A.',
    'dr. Achmad Harryadi, Sp.B.',
    'dr. Heru Prasetyo, Sp.P.',
    'dr. H. Iwan Hermawan, Sp.OT.',
    'dr. Abdul Wahab, Sp.THT.',
    'dr. Achmad Rifki, Sp.KK.',
    'dr. Totok Priyambodo, Sp.Rad.',
    'dr. H. Arifin, Sp.An.',
    'dr. Abdul Azis, Sp.An.',
    'dr. Purbo S., Sp.B.',
    'dr. Sri Wardani, Sp.S.',
    'dr. Adi Rahmatullah, Sp.An.',
    'dr. Irwan Prayitno, Sp.S.',
    'dr. H. Roffi Triatno, Sp.B.'
  ];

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
            Dokter Spesialis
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
          <span className="text-gray-500">Dokter spesialis</span>
        </div>
      </div>

      {/* Content Area */}
      <main className="max-w-4xl mx-auto px-6 py-10 space-y-8">
        <div className="text-gray-700 space-y-4 text-sm sm:text-[15px] leading-relaxed">
          <p className="font-extrabold text-gray-600 block pl-3 border-l-4 border-[#007D88]">
            • Berikut adalah daftar nama-nama Dokter Spesialis yang ada di RSI Wonosobo :
          </p>

          {/* List of Doctors with visual bullet indentation matching photo */}
          <div className="pl-6 space-y-2">
            {doctors.map((doctor, index) => (
              <div key={index} className="flex items-start gap-1">
                <span className="text-gray-400 font-extrabold flex-shrink-0">•</span>
                <span className="text-gray-700 font-extrabold hover:text-[#007D88] transition-colors">
                  {doctor}
                </span>
              </div>
            ))}
          </div>

          {/* Separation exactly corresponding to the dashed lines in screenshot */}
          <div className="py-2 text-gray-300 select-none tracking-widest text-center">
            --------------------------------------------------------------------------------------------------------------------------------
          </div>

          <p className="font-bold text-[#0E6C75] pl-6">
            • Jadwal Praktek Dokter RSI Wonosobo ===&gt;{' '}
            <a 
              href="https://www.rsiwonosobo.com/pelayanan/jadwal-praktek-dokter" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#007D88] underline hover:text-[#79D227] transition-all font-semibold"
            >
              https://www.rsiwonosobo.com/pelayanan/jadwal-praktek-dokter
            </a>
          </p>

          <div className="py-2 text-gray-300 select-none tracking-widest text-center">
            --------------------------------------------------------------------------------------------------------------------------------
          </div>

          <div className="pl-6 space-y-4 font-bold text-gray-700">
            <div>
              <p className="text-gray-700">• Pendaftaran Poliklinik Pagi: 07.25 s.d 12.00 WIB</p>
              <p className="text-gray-700 pl-4">Pendaftaran Poliklinik Sore: 13.00 s.d 15.30 WIB</p>
            </div>

            <div className="space-y-1 text-gray-600">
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
