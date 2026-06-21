import React from 'react';
import { Home, Calendar, ChevronRight, Phone, Clock, Grid, HelpCircle } from 'lucide-react';
import { Article } from '../types';
import { ARTICLES } from '../data';

interface BeritaPageProps {
  onBackToHome: () => void;
  onSelectArticle: (article: Article) => void;
  onNavigate: (page: string) => void;
}

export default function BeritaPage({ onBackToHome, onSelectArticle, onNavigate }: BeritaPageProps) {
  // Recent 3 posts as a list
  const recentPosts = ARTICLES.slice(0, 3);

  // Archive or relative items
  const relatedLinks = [
    { label: 'Jadwal Poliklinik', page: 'jadwal_poliklinik' },
    { label: 'Dokter Spesialis', page: 'dokter_spesialis' },
    { label: 'Ketersediaan Kamar', page: 'ketersediaan_kamar' },
    { label: 'Jam Kunjung Pasien', page: 'jam_kunjung' },
    { label: 'Hak Pasien & Keluarga', page: 'hak_pasien' },
  ];

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      {/* Banner with Mt. Sindoro Background - Pure image matching the photo exactly */}
      <div className="w-full relative overflow-hidden shadow-xs shrink-0 bg-gray-100 border-b border-gray-100">
        <img 
          src="/src/assets/images/rsi_building_1781534985338.jpg" 
          alt="Gedung RSI Wonosobo" 
          className="w-full h-24 sm:h-32 md:h-44 object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#79D227] to-[#007D88] opacity-80" />
      </div>

      {/* Breadcrumb Bar strictly matching the photo structure */}
      <div className="bg-[#EDEDED] border-b border-gray-200 py-3 px-6 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-start gap-2 text-sm font-semibold text-gray-500">
          <button 
            onClick={onBackToHome}
            className="flex items-center gap-1 hover:text-[#007D88] transition-colors cursor-pointer"
            id="back-to-home-from-news"
          >
            <Home className="w-4 h-4 text-gray-500" />
          </button>
          <span className="text-gray-400">/</span>
          <span className="text-gray-500 hover:text-gray-700 cursor-pointer" onClick={() => onNavigate('home')}>Kategori</span>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600 font-bold text-xs">Berita</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* LEFT: ARTICLES LIST (3/4 width) */}
          <div className="lg:col-span-3 space-y-6">
            {ARTICLES.map((article) => (
              <article 
                key={article.id}
                onClick={() => onSelectArticle(article)}
                className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-xs hover:shadow-md hover:border-[#007D88]/30 transition-all cursor-pointer flex flex-col md:flex-row group"
              >
                {/* Image Section */}
                <div className="relative md:w-72 h-48 md:h-full shrink-0 overflow-hidden bg-gray-50">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Quoted sign like the home page cards */}
                  <div className="absolute top-3 left-3 bg-white/20 backdrop-blur-md text-white px-2 py-1 rounded text-sm font-mono leading-none flex items-center justify-center font-extrabold shadow-xs">
                    “
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div className="space-y-2.5">
                    {/* Tag badge with original style */}
                    <div>
                      <span className="px-2.5 py-1 text-[9px] font-black bg-[#79D227] text-white rounded-md tracking-wider uppercase">
                        {article.tag}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold text-gray-800 leading-snug group-hover:text-[#007D88] transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
                      {article.summary}
                    </p>
                  </div>

                  {/* Metadata inside card */}
                  <div className="pt-4 mt-4 border-t border-gray-100 flex justify-between items-center text-[11px] text-gray-400 font-bold">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-gray-300" />
                      <span>{article.date}</span>
                    </div>
                    <span className="text-[#007D88] hover:underline">Oleh: {article.author}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* RIGHT: SIDEBAR (1/4 width) */}
          <div className="space-y-6">
            
            {/* Widget 1: Janji Online RSI Flyer */}
            <div className="bg-[#FFFDF7] rounded-2xl border border-gray-300 overflow-hidden shadow-sm p-4 text-center space-y-4">
              <div className="bg-[#007D88] text-white p-3 rounded-lg border-b-4 border-[#79D227]">
                <h4 className="text-[10px] font-black uppercase tracking-wider text-teal-150">Pendaftaran Online</h4>
                <p className="text-xs font-black text-white leading-tight mt-0.5">JANJI ONLINE RSI</p>
              </div>

              {/* Minimalist QR codes to resemble flyer */}
              <div className="flex justify-center gap-3">
                <div className="bg-white border border-gray-200 p-1.5 rounded-lg flex flex-col items-center">
                  <div className="w-12 h-12 text-[#007D88]">
                    <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
                      <rect x="0" y="0" width="30" height="30"/>
                      <rect x="5" y="5" width="20" height="20" fill="white"/>
                      <rect x="10" y="10" width="10" height="10"/>
                      <rect x="70" y="0" width="30" height="30"/>
                      <rect x="75" y="5" width="20" height="20" fill="white"/>
                      <rect x="80" y="10" width="10" height="10"/>
                      <rect x="0" y="70" width="30" height="30"/>
                      <rect x="5" y="75" width="20" height="20" fill="white"/>
                      <rect x="10" y="80" width="10" height="10"/>
                      <rect x="40" y="40" width="20" height="20"/>
                      <rect x="70" y="70" width="30" height="30"/>
                    </svg>
                  </div>
                  <span className="text-[7px] font-bold text-gray-400 mt-1">UMUM</span>
                </div>

                <div className="bg-white border border-gray-200 p-1.5 rounded-lg flex flex-col items-center">
                  <div className="w-12 h-12 text-[#79D227]">
                    <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
                      <rect x="0" y="0" width="30" height="30"/>
                      <rect x="5" y="5" width="20" height="20" fill="white"/>
                      <rect x="10" y="10" width="10" height="10"/>
                      <rect x="70" y="0" width="30" height="30"/>
                      <rect x="75" y="5" width="20" height="20" fill="white"/>
                      <rect x="80" y="10" width="10" height="10"/>
                      <rect x="0" y="70" width="30" height="30"/>
                      <rect x="5" y="75" width="20" height="20" fill="white"/>
                      <rect x="10" y="80" width="10" height="10"/>
                      <rect x="40" y="15" width="15" height="15"/>
                      <rect x="70" y="70" width="30" height="30"/>
                    </svg>
                  </div>
                  <span className="text-[7px] font-bold text-gray-400 mt-1">BPJS</span>
                </div>
              </div>

              <p className="text-[10px] text-gray-400 leading-normal font-medium">
                Pendaftaran poliklinik rawat jalan jadi lebih mudah & bebas antre menggunakan portal janji online.
              </p>

              <button 
                onClick={() => onNavigate('daftar_online')}
                className="w-full py-2.5 bg-[#79D227] hover:bg-[#68C117] text-white rounded-xl text-xs font-extrabold uppercase shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                Konsultasi Online
              </button>
            </div>

            {/* Widget 2: Arsip / Link Terkait */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs p-5">
              <h4 className="text-xs font-black uppercase text-gray-800 tracking-wider border-b-2 border-gray-100 pb-2 mb-4">
                Layanan Terkait
              </h4>
              <ul className="space-y-2.5">
                {relatedLinks.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => onNavigate(link.page)}
                      className="w-full flex items-center justify-between text-xs font-semibold text-gray-600 hover:text-[#007D88] transition-colors py-1.5 group cursor-pointer"
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-gray-400 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Widget 3: Info Terbaru */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs p-5">
              <h4 className="text-xs font-black uppercase text-gray-800 tracking-wider border-b-2 border-gray-100 pb-2 mb-4">
                Artikel Terbaru
              </h4>
              <div className="space-y-4">
                {recentPosts.map((post) => (
                  <div 
                    key={post.id} 
                    onClick={() => onSelectArticle(post)}
                    className="flex gap-3 cursor-pointer group"
                  >
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-12 h-12 rounded-lg object-cover bg-gray-50 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="space-y-1">
                      <p className="text-[11px] font-bold text-gray-700 leading-tight group-hover:text-[#007D88] line-clamp-2">
                        {post.title}
                      </p>
                      <p className="text-[9px] text-gray-400 font-bold">{post.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
