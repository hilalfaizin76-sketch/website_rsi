import React from 'react';
import { Home, Bookmark, Award, ShieldAlert, Heart, GraduationCap, Users } from 'lucide-react';

interface SejarahPageProps {
  onBackToHome: () => void;
}

export default function SejarahPage({ onBackToHome }: SejarahPageProps) {
  return (
    <div className="bg-[#FAFDFD] min-h-screen font-sans">
      
      {/* Banner with Mt. Sindoro Background */}
      <div 
        className="relative h-[25vh] sm:h-[30vh] md:h-[35vh] bg-cover bg-center flex items-center justify-center"
        style={{ 
          backgroundImage: `url('/src/assets/images/rsi_building_1781534985338.jpg')`,
          backgroundPosition: 'center 40%'
        }}
      >
        {/* Soft cyan gradient overlay to replicate the photo's tint */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
        
        {/* Header Title strictly as the photo */}
        <div className="relative text-center shrink-0 z-10 px-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl text-white font-extrabold tracking-tight drop-shadow-md">
            Sejarah RSI Wonosobo
          </h1>
          <div className="h-[3px] w-14 bg-[#79D227] mx-auto mt-2" />
        </div>
      </div>

      {/* Breadcrumb Bar strictly matching the screenshot */}
      <div className="bg-gray-100/90 border-b border-gray-250 py-3 px-4 shadow-inner" id="sejarah-breadcrumb">
        <div className="max-w-4xl mx-auto flex items-center gap-2 text-xs font-bold text-gray-500">
          <button 
            onClick={onBackToHome}
            className="flex items-center gap-1 hover:text-[#007D88] transition-colors cursor-pointer"
            title="Kembali ke Beranda"
          >
            <Home className="w-4 h-4 text-gray-400" />
          </button>
          <span className="text-gray-300 font-extrabold">/</span>
          <span className="text-gray-600 font-extrabold">Sejarah RSI Wonosobo</span>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 py-8 sm:py-10 space-y-8">
        
        {/* Big Hospital Building with Mount Sindoro Frame as the photo */}
        <div className="relative rounded-2xl overflow-hidden shadow-md border border-gray-200">
          <img 
            src="/src/assets/images/rsi_building_1781534985338.jpg" 
            alt="Gedung RSI Wonosobo nan Asri Lereng Gunung Sindoro" 
            className="w-full h-auto object-cover"
          />
          <div className="absolute bottom-4 right-4 bg-white/95 px-3 py-1.5 rounded-lg text-[10px] font-extrabold text-gray-600 shadow-sm">
            Kawasan Sehat Ramah Lingkungan
          </div>
        </div>

        {/* Text History Body */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-150 shadow-xs space-y-6">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
            <span className="p-1 px-2.5 rounded-md bg-[#007D88] text-white text-[10px] font-extrabold tracking-wider">PROFIL HISTORIS</span>
            <h2 className="text-lg font-extrabold text-gray-800">Perjalanan Kami Melayani Wonosobo</h2>
          </div>

          <div className="space-y-4 text-justify text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
            <p className="indent-8">
              Profil Rumah Sakit Islam Wonosobo merupakan gagasan tulus dan mulia yang diprakarsai oleh jajaran tokoh masyarakat terkemuka, para ulama sepuh karismatik, serta pimpinan organisasi kemasyarakatan Islam di Kabupaten Wonosobo, salah satunya yaitu Pengurus Cabang Nahdlatul Ulama (PCNU) Wonosobo. Keinginan luhur mewujudkan pelayanan kesehatan bermutu islami di lereng Gunung Sindoro dan Sumbing ini akhirnya terwujud secara legal formal.
            </p>
            <p className="indent-8">
              Pelayanan Rumah Sakit Islam Wonosobo resmi beroperasi penuh setelah memperoleh Izin Operasional Sementara dari Kepala Dinas Kesehatan Daerah Tingkat II Kabupaten Wonosobo pada tanggal <strong>23 Agustus 1993</strong>. Sejak tonggak bersejarah tersebut, RSI Wonosobo terus berbenah meningkatkan kualitas sarana prasarana penunjang, sumber daya insani, hingga transformasi sistem informasi digital yang mumpuni.
            </p>
            <p className="indent-8">
              Sejarah berdirinya Rumah Sakit Islam ini tentu tidak dapat dilepaskan dari dedikasi dan sumbangsih tanpa lelah para pendiri terdahulu. RSI Wonosobo memadukan keunggulan teknologi kedokteran modern dengan bela rasa persaudaraan rohani Islami. Setiap penanganan dan proses kepulihan senantiasa disertai lantunan doa kebaikan demi kenyamanan fisik maupun batiniah pasien tercinta beserta keluarga.
            </p>
          </div>
        </div>


        {/* Call to action card */}
        <div className="bg-gradient-to-r from-[#007D88] to-[#0E6C75] rounded-2xl p-5 text-white flex flex-col sm:flex-row justify-between items-center gap-4 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-sans text-sm font-extrabold">Ingin berobat dengan Pendaftaran Online?</h4>
            <p className="text-[11px] text-white/80 font-bold">Hemat waktu tanpa antre langsung di loket loket fisik.</p>
          </div>
          <button 
            type="button"
            onClick={onBackToHome}
            className="px-5 py-2.5 bg-[#79D227] hover:bg-[#68C117] text-xs font-extrabold text-white rounded-xl shadow-md transition-all shrink-0 cursor-pointer"
          >
            Kembali & Daftar Sekarang
          </button>
        </div>

      </main>
    </div>
  );
}
