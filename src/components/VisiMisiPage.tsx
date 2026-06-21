import React, { useState, useEffect } from 'react';
import { Home, Image as ImageIcon, Upload, FileText, Sparkles, BookOpen } from 'lucide-react';

interface VisiMisiPageProps {
  onBackToHome: () => void;
}

export default function VisiMisiPage({ onBackToHome }: VisiMisiPageProps) {
  // Allow user to upload and persist their own Visi Misi banner locally for continuous preview
  const [bannerUrl, setBannerUrl] = useState<string | null>(() => {
    return localStorage.getItem('rsi_wonosobo_visi_misi_banner') || null;
  });

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setBannerUrl(base64String);
        localStorage.setItem('rsi_wonosobo_visi_misi_banner', base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearCustomBanner = () => {
    setBannerUrl(null);
    localStorage.removeItem('rsi_wonosobo_visi_misi_banner');
  };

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
            Visi, Misi & Filosofi
          </h1>
          <div className="h-[3px] w-14 bg-[#79D227] mx-auto mt-2" />
        </div>
      </div>

      {/* Breadcrumb Bar strictly matching the layout */}
      <div className="bg-gray-100/90 border-b border-gray-250 py-3 px-4 shadow-inner">
        <div className="max-w-4xl mx-auto flex items-center gap-2 text-xs font-bold text-gray-500">
          <button 
            onClick={onBackToHome}
            className="flex items-center gap-1 hover:text-[#007D88] transition-colors cursor-pointer"
            title="Kembali ke Beranda"
          >
            <Home className="w-4 h-4 text-gray-400" />
          </button>
          <span className="text-gray-300 font-extrabold">/</span>
          <span className="text-gray-650 font-extrabold">Visi, Misi & Filosofi</span>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 py-8 sm:py-10 space-y-8">
        
        {/* Poster Section (Dynamic Upload / Mock Blank Canvas Container) */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h3 className="text-sm font-black text-[#007D88] uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#79D227]" /> Poster Visi, Misi, Filosofi & Motto
              </h3>
              <p className="text-[11px] text-gray-500 font-bold">Unggah berkas gambar poster Anda untuk ditampilkan langsung di sini secara instan.</p>
            </div>

            <div className="flex items-center gap-2">
              <label 
                className="px-3.5 py-2 bg-[#007D88] hover:bg-[#0c6c75] text-white text-xs font-extrabold rounded-lg shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
                title="Pilih dan pasang file gambar"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Pilih Gambar</span>
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageUpload} 
                  className="hidden" 
                />
              </label>

              {bannerUrl && (
                <button
                  type="button"
                  onClick={clearCustomBanner}
                  className="px-3.5 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-extrabold rounded-lg transition-all border border-rose-200"
                >
                  Reset Gambar
                </button>
              )}
            </div>
          </div>

          {/* Real Display Canvas Frame */}
          <div className="relative rounded-2xl overflow-hidden bg-white border-2 border-[#007D88]/20 shadow-md">
            <div className="w-full flex items-center justify-center p-1 sm:p-2 bg-gray-50">
              <img 
                src={bannerUrl || "/src/assets/images/visi_misi_poster_new_1781788888535.jpg"} 
                alt="Poster Resmi Visi Misi RSI Wonosobo" 
                className="w-full max-w-2xl h-auto rounded-xl object-contain shadow-xs"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>



        {/* Back navigation button bar */}
        <div className="flex justify-center pt-2">
          <button 
            type="button"
            onClick={onBackToHome}
            className="px-6 py-3 bg-[#007D88] hover:bg-[#0c6c75] text-white text-xs font-black rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer active:scale-95"
          >
            <Home className="w-4 h-4" />
            <span>Kembali ke Halaman Beranda</span>
          </button>
        </div>

      </main>
    </div>
  );
}
