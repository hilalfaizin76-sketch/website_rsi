import { useState, useEffect, useRef } from 'react';
import { 
  Youtube, 
  Instagram, 
  Search, 
  Menu, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar, 
  Clock, 
  ArrowRight, 
  Activity, 
  BookOpen, 
  ChevronRight, 
  ChevronLeft,
  Check, 
  Globe, 
  Sparkles,
  Info
} from 'lucide-react';
import { ARTICLES, DOCTORS, SPECIALTIES } from './data';
import { Booking, Article } from './types';
import BookingModal from './components/BookingModal';
import ArticleModal from './components/ArticleModal';
import HistoryModal from './components/HistoryModal';
import MenuDrawer from './components/MenuDrawer';
import InfoDetailsModal from './components/InfoDetailsModal';
import SejarahPage from './components/SejarahPage';
import VisiMisiPage from './components/VisiMisiPage';
import DaftarOnlinePage from './components/DaftarOnlinePage';
import DokterUmumPage from './components/DokterUmumPage';
import DokterGigiPage from './components/DokterGigiPage';
import DokterSpesialisPage from './components/DokterSpesialisPage';
import GawatDaruratPage from './components/GawatDaruratPage';
import RawatJalanPage from './components/RawatJalanPage';
import RawatInapPage from './components/RawatInapPage';
import RuangPerawatanPage from './components/RuangPerawatanPage';
import PenunjangMedisPage from './components/PenunjangMedisPage';
import JadwalPoliklinikPage from './components/JadwalPoliklinikPage';
import HakPasienPage from './components/HakPasienPage';
import JamKunjungPage from './components/JamKunjungPage';
import KetersediaanKamarPage from './components/KetersediaanKamarPage';
import BeritaPage from './components/BeritaPage';

export default function App() {
  // Navigation states
  const [currentPage, setCurrentPage] = useState<'home' | 'sejarah' | 'daftar_online' | 'dokter_umum' | 'dokter_gigi' | 'dokter_spesialis' | 'gawat_darurat' | 'rawat_jalan' | 'rawat_inap' | 'ruang_perawatan' | 'penunjang_medis' | 'jadwal_poliklinik' | 'hak_pasien' | 'jam_kunjung' | 'ketersediaan_kamar' | 'berita'>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMenuDrawerOpen, setIsMenuDrawerOpen] = useState(false);
  
  // Modal states
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [selectedInfoType, setSelectedInfoType] = useState<string | null>(null);

  // Data states
  const [searchQuery, setSearchQuery] = useState('');
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Hero slide states
  const heroSlides = [
    {
      image: '/src/assets/images/rsi_building_1781534985338.jpg',
      badge: 'Motto Kami:',
      title: 'Cepat, Tepat, Akurat, Akrab dan Islami',
      subtitle: 'Semboyan Utama Pelayanan Kesehatan RSI Wonosobo',
    },
    {
      image: '/src/assets/images/rsi_doctor_consultation_1781542046270.jpg',
      badge: 'Komitmen Layanan:',
      title: 'Konsultasi Medis Berdasarkan Syariat',
      subtitle: 'Pelayanan Sepenuh Hati oleh Dokter Spesialis Kompeten & Berpengalaman',
    },
    {
      image: '/src/assets/images/rsi_front_lobby_1781542066714.jpg',
      badge: 'Kualitas Layanan:',
      title: 'Fasilitas Modern & Pelayanan Cepat',
      subtitle: 'Komitmen Kenyamanan dan Keamanan Pasien Utama bagi Kami',
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (currentPage === 'home') {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
      }, 6000);
      return () => clearInterval(timer);
    }
  }, [currentPage]);

  const handleNewBooking = (newBooking: Booking) => {
    setBookings(prev => [newBooking, ...prev]);
  };

  const handleMenuAction = (actionType: string) => {
    switch (actionType) {
      case 'sejarah':
        setCurrentPage('sejarah');
        break;
      case 'dokter_umum':
        setCurrentPage('dokter_umum');
        break;
      case 'dokter_gigi':
        setCurrentPage('dokter_gigi');
        break;
      case 'dokter_spesialis':
        setCurrentPage('dokter_spesialis');
        break;
      case 'rawat_jalan':
        setCurrentPage('rawat_jalan');
        break;
      case 'rawat_inap':
        setCurrentPage('rawat_inap');
        break;
      case 'gawat_darurat':
        setCurrentPage('gawat_darurat');
        break;
      case 'ruang_perawatan':
        setCurrentPage('ruang_perawatan');
        break;
      case 'penunjang_medis':
        setCurrentPage('penunjang_medis');
        break;
      case 'hak_pasien':
        setCurrentPage('hak_pasien');
        break;
      case 'jam_kunjung':
        setCurrentPage('jam_kunjung');
        break;
      case 'ketersediaan_kamar':
        setCurrentPage('ketersediaan_kamar');
        break;
      case 'jadwal_poliklinik':
        setCurrentPage('jadwal_poliklinik');
        break;
      case 'visi_misi':
        setCurrentPage('visi_misi');
        break;
      case 'daftar_online':
        setCurrentPage('daftar_online');
        break;
      case 'seputar_berita':
        setCurrentPage('berita');
        break;
      default:
        break;
    }
  };

  const handleScrollTo = (elementId: string) => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        const el = document.getElementById(elementId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    } else {
      const el = document.getElementById(elementId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col font-sans selection:bg-[#007D88]/20 selection:text-[#007D88]">
      
      {/* 1. TOPBAR */}
      <header className="bg-[#007D88] text-white text-xs px-4 py-2.5 shrink-0 transition-all font-sans font-medium" id="top-bar">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4 text-white/95">
            <span className="hidden md:inline hover:text-white transition-colors">
              Jl. Mayjend. Bambang Sugeng KM. 3, Mendolo, Wonosobo
            </span>
            <span className="hidden sm:inline">|</span>
            <span className="flex items-center gap-1 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5 text-green-300 shrink-0" />
              Gawat Darurat 24 Jam: (0286) 321772
            </span>
          </div>
          
          <div className="flex items-center gap-4.5">
            <a 
              href="https://youtube.com/@rsiwonosobo" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-white hover:text-red-400 transition-colors"
              title="YouTube RSI Wonosobo"
            >
              <Youtube className="w-4 h-4" />
            </a>
            <a 
              href="https://instagram.com/rsi_wonosobo" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-white hover:text-pink-400 transition-colors"
              title="Instagram RSI Wonosobo"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a 
              href="#maps-location" 
              onClick={(e) => { e.preventDefault(); handleScrollTo('maps-location'); }}
              className="text-white hover:text-teal-200 transition-colors"
              title="Lokasi RSI Wonosobo"
            >
              <Globe className="w-4 h-4" />
            </a>
            <div className="h-3 w-[1px] bg-white/30 hidden sm:block" />
            <div className="relative hidden sm:flex items-center">
              <input 
                type="text" 
                placeholder="Cari layanan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white/10 hover:bg-white/15 focus:bg-white focus:text-[#007D88] pl-7 pr-3 py-1 rounded-full text-xs text-white placeholder-white/70 outline-none w-36 focus:w-48 transition-all"
              />
              <Search className="w-3.5 h-3.5 absolute left-2.5 text-white/70 focus-within:text-[#007D88]" />
            </div>
          </div>
        </div>
      </header>

      {/* 2. MAIN HEADER NAVIGATION BAR */}
      <nav className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-40 transition-all px-4 py-3" id="navigation-bar">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo Brand */}
          <div 
            onClick={() => setCurrentPage('home')}
            className="flex items-center cursor-pointer select-none group"
            title="Kembali ke Beranda"
          >
            <img 
              src="/src/assets/images/rsi_header_logo.jpg" 
              alt="Rumah Sakit Islam Wonosobo Logo" 
              className="h-10 sm:h-12 md:h-13 w-auto object-contain transition-all duration-200 group-hover:scale-[1.02]"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-7 text-[#007D88] text-sm font-bold">
            <button 
              onClick={() => setCurrentPage('home')} 
              className={`transition-colors cursor-pointer ${currentPage === 'home' ? 'text-[#79D227]' : 'hover:text-[#79D227]'}`}
            >
              Home
            </button>
            <button 
              onClick={() => setCurrentPage('sejarah')} 
              className={`transition-colors cursor-pointer ${currentPage === 'sejarah' ? 'text-[#79D227]' : 'hover:text-[#79D227]'}`}
            >
              Sejarah
            </button>
            <button 
              onClick={() => handleScrollTo('berita-section')} 
              className="hover:text-[#79D227] transition-all cursor-pointer"
            >
              Berita
            </button>
            <button 
              onClick={() => handleScrollTo('footer-contact')} 
              className="hover:text-[#79D227] transition-all cursor-pointer"
            >
              Kontak
            </button>
          </div>

          {/* Right Action buttons */}
          <div className="flex items-center gap-3">
            {/* Mobile menu trigger */}
            <button
              onClick={() => setIsMenuDrawerOpen(true)}
              className="p-2 rounded-lg bg-gray-50 text-[#007D88] hover:bg-[#007D88]/15 transition-all cursor-pointer border border-gray-150 flex items-center justify-center"
              title="Menu"
              id="menu-trigger-button"
            >
              <Menu className="w-5.5 h-5.5" />
            </button>

            {/* "Daftar Online" Button matching user requested styling */}
            <button
              onClick={() => setCurrentPage('daftar_online')}
              id="daftar-online-nav-button"
              className="hidden sm:inline-flex items-center justify-center bg-[#79D227] hover:bg-[#69C121] active:scale-95 text-white font-sans font-extrabold text-sm px-6 py-2.5 rounded-full shadow-md hover:shadow-lg hover:shadow-green-500/10 cursor-pointer transition-all"
            >
              Daftar online
            </button>
          </div>
        </div>
      </nav>

      {/* DYNAMIC CONTENT SWITCHER */}
      {currentPage === 'home' && (
        <>
          {/* 3. HERO CAROUSEL / BANNER SECTION */}
          <section className="relative w-full overflow-hidden" id="hero-slider">
            {/* Slide Container */}
            <div className="w-full relative h-[45vh] sm:h-[50vh] md:h-[60vh] lg:h-[70vh] bg-gradient-to-r from-[#00383D] to-[#014227] overflow-hidden">
              {heroSlides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out ${
                    index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                  }`}
                >
                  <img 
                    src={slide.image} 
                    alt={slide.title} 
                    className="w-full h-full object-cover object-center opacity-95 transition-all"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}

              {/* Dark green gradient cover to match the image theme transition */}
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0d5c35]/80 via-[#0d5c35]/20 to-transparent z-10" />

              {/* Deep Green Transition bottom bar matching reference image */}
              <div className="absolute bottom-0 left-0 right-0 h-5 sm:h-8 bg-[#0d5c35] z-20" />
              
              {/* Dynamic Overlay text in left-pinned rounded-r white translucent container */}
              <div className="absolute left-0 top-[55%] -translate-y-1/2 sm:top-1/2 sm:-translate-y-1/2 z-15 pointer-events-none w-fit max-w-[90%] sm:max-w-[85%] md:max-w-[75%] lg:max-w-[65%]">
                <div className="bg-white/75 backdrop-blur-md pl-4 sm:pl-12 md:pl-16 pr-8 sm:pr-14 md:pr-20 py-3.5 sm:py-[22px] rounded-r-3xl sm:rounded-r-[48px] border-y border-r border-white/45 shadow-2xl flex flex-col items-start gap-0.5 sm:gap-1 text-left pointer-events-auto transition-all hover:bg-white/85 duration-300">
                  {/* Category flag / Motto Indicator */}
                  <span className="font-sans font-bold text-[#0d5c35] text-[10px] sm:text-xs md:text-sm tracking-wider uppercase opacity-90">
                    {heroSlides[currentSlide].badge}
                  </span>
                  {/* Slogan / Title */}
                  <h2 className="font-sans font-extrabold text-[#0d5c35] text-sm sm:text-xl md:text-2xl lg:text-3xl leading-snug tracking-tight">
                    {heroSlides[currentSlide].title}
                  </h2>
                </div>
              </div>

              {/* Slider Arrows */}
              <button
                onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-[#007D88] text-white p-2 rounded-full backdrop-blur-xs transition-all active:scale-90 z-20 cursor-pointer border border-white/10 hidden md:flex items-center justify-center"
                title="Slide Sebelumnya"
                id="hero-prev-slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-[#007D88] text-white p-2 rounded-full backdrop-blur-xs transition-all active:scale-90 z-20 cursor-pointer border border-white/10 hidden md:flex items-center justify-center"
                title="Slide Selanjutnya"
                id="hero-next-slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Slider Dots */}
              <div className="absolute bottom-8 sm:bottom-12 inset-x-0 flex justify-center gap-2 z-20">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      index === currentSlide ? 'w-6 bg-[#79D227]' : 'w-2 bg-white/60 hover:bg-white'
                    }`}
                    title={`Slide ${index + 1}`}
                    id={`hero-dot-${index}`}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* 4. SEJARAH RSI WONOSOBO SHOWCASE */}
          <section className="bg-white py-14 px-4 border-b border-gray-100" id="sejarah-section">
            <div className="max-w-4xl mx-auto space-y-8 text-center">
              {/* Hospital Building with Mt Sindoro Landscape Frame */}
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white/90 bg-gray-50 group hover:shadow-2xl transition-all duration-300">
                <img 
                  src="/src/assets/images/rsi_building_1781534985338.jpg" 
                  alt="Gedung RSI Wonosobo dengan Latar Belakang Gunung Sindoro" 
                  className="w-full h-auto object-cover group-hover:scale-101 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                {/* Overlay detail tag */}
                <div className="absolute top-4 left-4 bg-[#007D88] text-white text-[10px] sm:text-xs font-bold px-3.5 py-1.5 rounded-lg shadow-md flex items-center gap-1.5 backdrop-blur-xs">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
                  <span>Pemberitahuan: Kawasan Asri Lereng Sindoro</span>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight" id="sejarah-heading">
                  Sejarah RSI WONOSOBO
                </h2>
                <p className="text-sm text-gray-500 max-w-xl mx-auto leading-relaxed">
                  Kami tumbuh bersama kepercayaan masyarakat Wonosobo untuk memberikan pelayanan kesehatan profesional yang menjunjung tinggi kehangatan ukhuwah Islami.
                </p>
              </div>

              {/* Bright Green Button Sejarah */}
              <div className="flex justify-center">
                <button
                  onClick={() => setCurrentPage('sejarah')}
                  id="tombol-sejarah-selengkapnya"
                  className="bg-[#79D227] hover:bg-[#68C117] active:scale-95 text-white font-sans font-extrabold text-xs px-8 py-3 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center gap-2"
                >
                  Baca Sejarah Lengkap
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </section>

          {/* 5. USER REGISTRATION SHOW CASE - RECENT APPOINTMENT BOARD (ADDITIONAL INTERACTIVE FLAVOR) */}
          {bookings.length > 0 && (
            <section className="bg-gradient-to-r from-teal-50 to-emerald-50 py-10 px-4 border-b border-gray-100">
              <div className="max-w-4xl mx-auto space-y-4">
                <div className="flex items-center gap-2">
                  <span className="p-1 px-2.5 rounded-md bg-[#007D88] text-white text-[10px] font-bold">INFO AKTREAN</span>
                  <h3 className="font-sans text-sm font-extrabold text-gray-800 uppercase tracking-tight">Pendaftaran Terakhir Anda</h3>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {bookings.slice(0, 2).map((b) => (
                    <div key={b.id} className="bg-white p-4 rounded-xl border border-[#007D88]/10 shadow-xs flex justify-between items-center relative overflow-hidden">
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-gray-400">PASIEN: {b.patientName}</span>
                        <h4 className="font-sans text-xs font-bold text-gray-700">{b.doctorName}</h4>
                        <p className="text-[10px] text-gray-500 font-semibold">{b.specialty}</p>
                        <span className="text-[9px] text-red-500 font-bold">Kunjungan: {new Date(b.bookingDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}</span>
                      </div>
                      <div className="text-right z-10">
                        <span className="text-[9px] font-bold text-gray-400 block uppercase">No. Antrean</span>
                        <span className="text-xl font-extrabold text-[#79D227]">{b.queueNumber}</span>
                        <p className="font-mono text-[9px] font-bold text-[#007D88]/70">{b.id}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 7. BERITA / ARTIKEL KESEHATAN SECTION */}
          <section className="bg-white py-16 px-4 border-b border-gray-100" id="berita-section">
            <div className="max-w-6xl mx-auto space-y-12">
              
              {/* Header Berita */}
              <div className="text-center space-y-3">
                <h2 className="font-sans text-3xl font-extrabold text-gray-800 tracking-tight">
                  Berita
                </h2>
                <div className="flex justify-center">
                  <div className="h-[2px] w-14 bg-[#79D227]" />
                </div>
                <p className="text-sm italic text-gray-500 max-w-2xl mx-auto leading-relaxed px-4">
                  -- Pemberitaan Hubungan Internal & Eksternal, Penyuluhan Kesehatan Masyarakat, serta Update Pelayanan Medis RSI Wonosobo --
                </p>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {ARTICLES.map((article) => (
                  <article 
                    key={article.id}
                    onClick={() => setSelectedArticle(article)}
                    className="bg-white rounded-2xl overflow-hidden border border-gray-200/90 shadow-xs hover:shadow-lg hover:border-[#007D88]/30 transition-all cursor-pointer flex flex-col justify-between group"
                    id={`berita-${article.id}`}
                  >
                    <div>
                      {/* Thumbnail Image */}
                      <div className="relative aspect-video overflow-hidden bg-gray-50">
                        <img 
                          src={article.image} 
                          alt={article.title} 
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        {/* Double quotation style decorator from the sent image */}
                        <div className="absolute top-3 left-3 bg-white/20 backdrop-blur-md text-white px-2 py-1 rounded text-[16px] font-mono leading-none flex items-center justify-center font-extrabold pb-0 border border-white/10 select-none shadow-xs pointer-events-none">
                          “
                        </div>
                      </div>

                      {/* Body Info */}
                      <div className="p-5 space-y-3">
                        {/* Green Tag Badge like the original */}
                        <div>
                          <span className="px-2.5 py-1 text-[10px] font-bold bg-[#79D227] text-white rounded-md tracking-wider uppercase">
                            {article.tag}
                          </span>
                        </div>

                        <h3 className="font-sans text-base font-extrabold text-gray-800 tracking-tight group-hover:text-[#007D88] transition-colors leading-snug">
                          {article.title}
                        </h3>

                        <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
                          {article.summary}
                        </p>
                      </div>
                    </div>

                    {/* Footer Metadata */}
                    <div className="px-5 pb-5 pt-3 border-t border-gray-100 flex justify-between items-center text-xs text-gray-400 font-semibold mt-auto">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-gray-300" />
                        <span>{article.date}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#007D88] hover:underline">
                        <span>Oleh: {article.author}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {currentPage === 'sejarah' && (
        <SejarahPage onBackToHome={() => setCurrentPage('home')} />
      )}

      {currentPage === 'visi_misi' && (
        <VisiMisiPage onBackToHome={() => setCurrentPage('home')} />
      )}

      {currentPage === 'daftar_online' && (
        <DaftarOnlinePage 
          onBackToHome={() => setCurrentPage('home')} 
          onSubmitBooking={handleNewBooking}
        />
      )}

      {currentPage === 'dokter_umum' && (
        <DokterUmumPage onBackToHome={() => setCurrentPage('home')} />
      )}

      {currentPage === 'dokter_gigi' && (
        <DokterGigiPage onBackToHome={() => setCurrentPage('home')} />
      )}

      {currentPage === 'dokter_spesialis' && (
        <DokterSpesialisPage onBackToHome={() => setCurrentPage('home')} />
      )}

      {currentPage === 'gawat_darurat' && (
        <GawatDaruratPage onBackToHome={() => setCurrentPage('home')} />
      )}

      {currentPage === 'rawat_jalan' && (
        <RawatJalanPage onBackToHome={() => setCurrentPage('home')} />
      )}

      {currentPage === 'rawat_inap' && (
        <RawatInapPage onBackToHome={() => setCurrentPage('home')} />
      )}

      {currentPage === 'ruang_perawatan' && (
        <RuangPerawatanPage 
          onBackToHome={() => setCurrentPage('home')} 
          onNavigate={(page) => handleMenuAction(page)}
        />
      )}

      {currentPage === 'penunjang_medis' && (
        <PenunjangMedisPage onBackToHome={() => setCurrentPage('home')} />
      )}

      {currentPage === 'jadwal_poliklinik' && (
        <JadwalPoliklinikPage onBackToHome={() => setCurrentPage('home')} />
      )}

      {currentPage === 'hak_pasien' && (
        <HakPasienPage onBackToHome={() => setCurrentPage('home')} />
      )}

      {currentPage === 'jam_kunjung' && (
        <JamKunjungPage onBackToHome={() => setCurrentPage('home')} />
      )}

      {currentPage === 'ketersediaan_kamar' && (
        <KetersediaanKamarPage 
          onBackToHome={() => setCurrentPage('home')} 
          onNavigateToBooking={() => handleMenuAction('daftar_online')}
        />
      )}

      {currentPage === 'berita' && (
        <BeritaPage 
          onBackToHome={() => setCurrentPage('home')}
          onSelectArticle={(article) => setSelectedArticle(article)}
          onNavigate={(page) => handleMenuAction(page)}
        />
      )}

      {/* 8. FOOTER SECTION */}
      <footer className="bg-[#002430] text-gray-300 pt-16 border-t border-teal-950 shrink-0" id="footer-contact">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
          
          {/* Column 1 */}
          <div className="space-y-5">
            <h4 className="font-sans text-xs font-bold text-white tracking-widest uppercase border-l-3 border-[#79D227] pl-2">
              TEKNOLOGI & LAYANAN
            </h4>
            
            {/* Custom Brand Footer */}
            <div className="flex items-center gap-2">
              <div className="relative w-7 h-7 flex-shrink-0 flex items-center justify-center bg-white/5 rounded border border-white/10">
                <svg className="absolute w-5 h-5 text-[#79D227]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 3a9 9 0 1 0 9 9 9.016 9.016 0 0 1-9-9z" />
                </svg>
                <svg className="absolute w-2.5 h-2.5 text-[#007D88]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </div>
              <span className="font-extrabold text-white text-sm tracking-tight">RSI Wonosobo</span>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              Rumah Sakit Islam Wonosobo terus berinovasi dalam mengintegrasikan keandalan infrastuktur medis modern berbasis sistem pelayanan digital terintegrasi yang senantiasa mengutamakan kepuasan ukhuwah Islami.
            </p>

            <div className="text-xs space-y-1.5 p-3.5 bg-white/5 rounded-xl border border-white/5">
              <span className="font-bold text-white block uppercase tracking-wide text-[10px]">Motto Kami:</span>
              <p className="italic text-[#79D227] font-bold">"Cepat, Tepat, Akurat, Bermutu dan Islami"</p>
            </div>
          </div>

          {/* Column 2 */}
          <div className="space-y-4" id="maps-location">
            <h4 className="font-sans text-xs font-bold text-white tracking-widest uppercase border-l-3 border-[#79D227] pl-2">
              Alamat
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Jalan Raya Wonosobo-Kertek KM. 4, Wonosobo, Jawa Tengah, Indonesia 56351
            </p>
            
            {/* Mock Google Map Card with highly customized style */}
            <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-lg bg-slate-900 group aspect-video">
              {/* Simple illustrative high-tech map illustration matching green/teal theme */}
              <div className="absolute inset-0 bg-[#00171F] flex flex-col items-center justify-center p-3 text-center">
                {/* Radial grid representation */}
                <div className="absolute w-32 h-32 rounded-full border border-teal-500/10 animate-ping duration-3000" />
                <div className="absolute w-20 h-20 rounded-full border border-teal-500/15" />
                
                <MapPin className="w-8 h-8 text-red-500 z-10 animate-bounce cursor-pointer" />
                <span className="text-[10px] font-bold text-white mt-1.5 block z-10">RSI WONOSOBO</span>
                <span className="text-[8px] text-gray-400 block z-10 tracking-widest">PATIENT SAFETY FIRST</span>
                
                {/* Button map details link */}
                <a 
                  href="https://maps.google.com/?q=RSI+Wonosobo" 
                  target="_blank" 
                  referrerPolicy="no-referrer"
                  rel="noopener noreferrer"
                  className="mt-3 px-3 py-1 bg-[#007D88] text-white text-[9px] font-bold rounded-md hover:bg-[#79D227] transition-colors shadow-sm cursor-pointer z-10"
                >
                  Buka Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Column 3 */}
          <div className="space-y-4">
            <h4 className="font-sans text-xs font-bold text-white tracking-widest uppercase border-l-3 border-[#79D227] pl-2">
              Hubungi Kami
            </h4>
            
            <ul className="space-y-3.5 text-xs text-gray-400">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#79D227] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[9px] font-bold block uppercase text-gray-500">Telepon</span>
                  <span className="text-gray-300 font-medium">(0286) 321523 / 321773</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#79D227] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[9px] font-bold block uppercase text-gray-500">Surel / Email</span>
                  <span className="text-gray-300 font-medium break-all">rsi_wonosobo@yahoo.co.id</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Activity className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[9px] font-bold block uppercase text-red-400">Gawat Darurat 24 Jam</span>
                  <span className="text-red-400 font-bold block">(0286) 321772</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-4 h-4 font-extrabold text-green-400 text-center text-xs block shrink-0 mt-0.5">WA</span>
                <div>
                  <span className="text-[9px] font-bold block uppercase text-green-400">WhatsApp Pendaftaran</span>
                  <span className="text-gray-300 font-medium">0852-2729-3000</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="space-y-4">
            <h4 className="font-sans text-xs font-bold text-white tracking-widest uppercase border-l-3 border-[#79D227] pl-2">
              Tautan Eksternal
            </h4>
            
            <ul className="space-y-2 text-xs font-medium text-gray-400">
              <li>
                <a 
                  href="https://kemkes.go.id" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#79D227] flex items-center justify-between group transition-colors"
                >
                  <span>Kementerian Kesehatan RI</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a 
                  href="https://bpjs-kesehatan.go.id" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#79D227] flex items-center justify-between group transition-colors"
                >
                  <span>BPJS Kesehatan Indonesia</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a 
                  href="https://dinkes.jatengprov.go.id" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#79D227] flex items-center justify-between group transition-colors"
                >
                  <span>Dinkes Provinsi Jawa Tengah</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a 
                  href="https://wonosobokab.go.id" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#79D227] flex items-center justify-between group transition-colors"
                >
                  <span>Pemerintah Daerah Wonosobo</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright bottom bar */}
        <div className="bg-[#00171F] py-5 px-4 text-center border-t border-white/5 text-[11px] font-medium text-gray-500">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
            <span>© 2026 Rumah Sakit Islam Wonosobo. Hak Cipta Dilindungi Undang-Undang.</span>
            <div className="flex gap-4">
              <a href="#" onClick={(e) => { e.preventDefault(); alert('Persyaratan layanan digital syariah.'); }} className="hover:text-gray-300">Syarat & Ketentuan</a>
              <span>•</span>
              <a href="#" onClick={(e) => { e.preventDefault(); alert('Kebijakan privasi rekam medis dilindungi sandi.'); }} className="hover:text-gray-300">Kebijakan Privasi</a>
            </div>
          </div>
        </div>
      </footer>

      {/* 9. MODALS INTEGRATION */}
      <BookingModal 
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        onSubmit={handleNewBooking}
      />
      
      <ArticleModal 
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      <HistoryModal 
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
      />

      <MenuDrawer 
        isOpen={isMenuDrawerOpen}
        onClose={() => setIsMenuDrawerOpen(false)}
        onSelectAction={handleMenuAction}
      />

      <InfoDetailsModal 
        type={selectedInfoType}
        onClose={() => setSelectedInfoType(null)}
      />

    </div>
  );
}
