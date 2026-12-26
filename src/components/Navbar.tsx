import React, { useState, useRef, useEffect } from 'react';
import { PageId } from '../types';
import { Menu, X, PhoneCall, ChevronDown } from 'lucide-react';
import logoImg from '../assets/logo.png';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [ecoDropdownOpen, setEcoDropdownOpen] = useState(false);
  const [mediaDropdownOpen, setMediaDropdownOpen] = useState(false);

  const aboutRef = useRef<HTMLDivElement>(null);
  const ecoRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  const aboutSubItems: { id: PageId; label: string }[] = [
    { id: 'about-sejarah', label: 'Sejarah' },
    { id: 'about-struktur', label: 'Struktur Organisasi' },
    { id: 'about-grading', label: 'Grading Platinum' },
    { id: 'about-persetujuan', label: 'Persetujuan Pengelolaan' },
    { id: 'about-wilayah', label: 'Wilayah Kelola' },
    { id: 'about-program', label: 'Program Sasaka' },
    { id: 'about-kups', label: 'KUPS Ciampig' },
  ];

  const ecoSubItems: { id: PageId; label: string }[] = [
    { id: 'tourism', label: 'Wisata Alam & Ekowisata' },
    { id: 'products', label: 'Produk Hutan & Kopi' },
  ];

  const mediaSubItems: { id: PageId; label: string }[] = [
    { id: 'gallery', label: 'Galeri Foto' },
    { id: 'publication', label: 'Publikasi & Berita' },
  ];

  const isAboutActive = currentPage.startsWith('about-');
  const isEcoActive = currentPage === 'tourism' || currentPage === 'products';
  const isMediaActive = currentPage === 'gallery' || currentPage === 'publication';

  const handleNavClick = (id: PageId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    setAboutDropdownOpen(false);
    setEcoDropdownOpen(false);
    setMediaDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (aboutRef.current && !aboutRef.current.contains(e.target as Node)) setAboutDropdownOpen(false);
      if (ecoRef.current && !ecoRef.current.contains(e.target as Node)) setEcoDropdownOpen(false);
      if (mediaRef.current && !mediaRef.current.contains(e.target as Node)) setMediaDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#0F4D32] text-white shadow-md">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-3">
          
          {/* Logo Brand */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            <img 
              src={logoImg} 
              alt="Logo KTH Sasaka Patengan" 
              className="w-11 h-11 sm:w-12 sm:h-12 object-contain rounded-full bg-white p-0.5 shadow-sm transition-transform group-hover:scale-105" 
            />
            <div>
              <span className="font-['Lora'] font-bold text-base sm:text-lg tracking-tight text-white whitespace-nowrap block">
                KTH Sasaka Patengan
              </span>
              <span className="text-[11px] text-[#F9CE12] font-semibold tracking-wider uppercase whitespace-nowrap block">
                Rancabali - Bandung
              </span>
            </div>
          </div>

          {/* Desktop Navigation (Grouped to prevent crowding) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <button
              onClick={() => handleNavClick('home')}
              className={`px-3.5 py-2 rounded-[8px] text-xs xl:text-sm font-semibold transition-colors whitespace-nowrap ${
                currentPage === 'home' ? 'bg-[#2E7D46] text-white shadow-sm' : 'text-gray-100 hover:bg-[#2E7D46]/60'
              }`}
            >
              Beranda
            </button>

            {/* Tentang Sasaka Dropdown */}
            <div className="relative" ref={aboutRef}>
              <button
                onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
                onMouseEnter={() => setAboutDropdownOpen(true)}
                className={`px-3.5 py-2 rounded-[8px] text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap ${
                  isAboutActive ? 'bg-[#2E7D46] text-white shadow-sm' : 'text-gray-100 hover:bg-[#2E7D46]/60'
                }`}
              >
                <span>Tentang Sasaka</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {aboutDropdownOpen && (
                <div 
                  onMouseLeave={() => setAboutDropdownOpen(false)}
                  className="absolute top-full left-0 mt-1 w-60 bg-white rounded-[12px] shadow-2xl border border-gray-100 py-2 text-[#17261D] z-50 animate-fade-in-up"
                >
                  {aboutSubItems.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => handleNavClick(sub.id)}
                      className={`w-full text-left px-4 py-2.5 text-xs lg:text-sm font-semibold transition-colors hover:bg-[#F4F8F0] hover:text-[#0F4D32] ${
                        currentPage === sub.id ? 'bg-[#F4F8F0] text-[#0F4D32] font-bold border-l-4 border-[#0F4D32]' : ''
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Ekowisata & Produk Dropdown */}
            <div className="relative" ref={ecoRef}>
              <button
                onClick={() => setEcoDropdownOpen(!ecoDropdownOpen)}
                onMouseEnter={() => setEcoDropdownOpen(true)}
                className={`px-3.5 py-2 rounded-[8px] text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap ${
                  isEcoActive ? 'bg-[#2E7D46] text-white shadow-sm' : 'text-gray-100 hover:bg-[#2E7D46]/60'
                }`}
              >
                <span>Ekowisata & Produk</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {ecoDropdownOpen && (
                <div 
                  onMouseLeave={() => setEcoDropdownOpen(false)}
                  className="absolute top-full left-0 mt-1 w-56 bg-white rounded-[12px] shadow-2xl border border-gray-100 py-2 text-[#17261D] z-50 animate-fade-in-up"
                >
                  {ecoSubItems.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => handleNavClick(sub.id)}
                      className={`w-full text-left px-4 py-2.5 text-xs lg:text-sm font-semibold transition-colors hover:bg-[#F4F8F0] hover:text-[#0F4D32] ${
                        currentPage === sub.id ? 'bg-[#F4F8F0] text-[#0F4D32] font-bold border-l-4 border-[#0F4D32]' : ''
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavClick('conservation')}
              className={`px-3.5 py-2 rounded-[8px] text-xs xl:text-sm font-semibold transition-colors whitespace-nowrap ${
                currentPage === 'conservation' ? 'bg-[#2E7D46] text-white shadow-sm' : 'text-gray-100 hover:bg-[#2E7D46]/60'
              }`}
            >
              Konservasi
            </button>

            {/* Media & Publikasi Dropdown */}
            <div className="relative" ref={mediaRef}>
              <button
                onClick={() => setMediaDropdownOpen(!mediaDropdownOpen)}
                onMouseEnter={() => setMediaDropdownOpen(true)}
                className={`px-3.5 py-2 rounded-[8px] text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap ${
                  isMediaActive ? 'bg-[#2E7D46] text-white shadow-sm' : 'text-gray-100 hover:bg-[#2E7D46]/60'
                }`}
              >
                <span>Media & Publikasi</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {mediaDropdownOpen && (
                <div 
                  onMouseLeave={() => setMediaDropdownOpen(false)}
                  className="absolute top-full left-0 mt-1 w-52 bg-white rounded-[12px] shadow-2xl border border-gray-100 py-2 text-[#17261D] z-50 animate-fade-in-up"
                >
                  {mediaSubItems.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => handleNavClick(sub.id)}
                      className={`w-full text-left px-4 py-2.5 text-xs lg:text-sm font-semibold transition-colors hover:bg-[#F4F8F0] hover:text-[#0F4D32] ${
                        currentPage === sub.id ? 'bg-[#F4F8F0] text-[#0F4D32] font-bold border-l-4 border-[#0F4D32]' : ''
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavClick('partnership')}
              className={`px-3.5 py-2 rounded-[8px] text-xs xl:text-sm font-semibold transition-colors whitespace-nowrap ${
                currentPage === 'partnership' ? 'bg-[#2E7D46] text-white shadow-sm' : 'text-gray-100 hover:bg-[#2E7D46]/60'
              }`}
            >
              Kemitraan
            </button>
          </nav>

          {/* Right Action: WhatsApp */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => handleNavClick('partnership')}
              className="bg-[#F9CE12] text-[#17261D] hover:bg-[#e0b70e] font-['Plus_Jakarta_Sans'] font-semibold px-4 py-2 rounded-[8px] text-xs sm:text-sm shadow-sm transition-all flex items-center gap-1.5 whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Kontak Kami</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-[8px] text-white hover:bg-[#2E7D46] focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0F4D32] border-t border-[#2E7D46] px-4 pt-3 pb-6 space-y-2 shadow-xl max-h-[85vh] overflow-y-auto">
          <button
            onClick={() => handleNavClick('home')}
            className={`w-full text-left px-4 py-3 rounded-[8px] font-semibold text-base transition-colors ${
              currentPage === 'home' ? 'bg-[#2E7D46] text-white' : 'text-gray-100 hover:bg-[#2E7D46]/50'
            }`}
          >
            Beranda
          </button>

          <div className="space-y-1 pl-2 border-l-2 border-[#2E7D46] my-2">
            <div className="px-4 py-2 text-xs font-bold text-[#F9CE12] uppercase tracking-wider">Tentang Sasaka</div>
            {aboutSubItems.map((sub) => (
              <button
                key={sub.id}
                onClick={() => handleNavClick(sub.id)}
                className={`w-full text-left px-4 py-2.5 rounded-[8px] text-sm font-semibold transition-colors ${
                  currentPage === sub.id ? 'bg-[#2E7D46] text-white' : 'text-gray-200 hover:bg-[#2E7D46]/50'
                }`}
              >
                • {sub.label}
              </button>
            ))}
          </div>

          <div className="space-y-1 pl-2 border-l-2 border-[#2E7D46] my-2">
            <div className="px-4 py-2 text-xs font-bold text-[#F9CE12] uppercase tracking-wider">Ekowisata & Produk</div>
            {ecoSubItems.map((sub) => (
              <button
                key={sub.id}
                onClick={() => handleNavClick(sub.id)}
                className={`w-full text-left px-4 py-2.5 rounded-[8px] text-sm font-semibold transition-colors ${
                  currentPage === sub.id ? 'bg-[#2E7D46] text-white' : 'text-gray-200 hover:bg-[#2E7D46]/50'
                }`}
              >
                • {sub.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => handleNavClick('conservation')}
            className={`w-full text-left px-4 py-3 rounded-[8px] font-semibold text-base transition-colors ${
              currentPage === 'conservation' ? 'bg-[#2E7D46] text-white' : 'text-gray-100 hover:bg-[#2E7D46]/50'
            }`}
          >
            Konservasi
          </button>

          <div className="space-y-1 pl-2 border-l-2 border-[#2E7D46] my-2">
            <div className="px-4 py-2 text-xs font-bold text-[#F9CE12] uppercase tracking-wider">Media & Publikasi</div>
            {mediaSubItems.map((sub) => (
              <button
                key={sub.id}
                onClick={() => handleNavClick(sub.id)}
                className={`w-full text-left px-4 py-2.5 rounded-[8px] text-sm font-semibold transition-colors ${
                  currentPage === sub.id ? 'bg-[#2E7D46] text-white' : 'text-gray-200 hover:bg-[#2E7D46]/50'
                }`}
              >
                • {sub.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => handleNavClick('partnership')}
            className={`w-full text-left px-4 py-3 rounded-[8px] font-semibold text-base transition-colors ${
              currentPage === 'partnership' ? 'bg-[#2E7D46] text-white' : 'text-gray-100 hover:bg-[#2E7D46]/50'
            }`}
          >
            Kemitraan & Kontak
          </button>
        </div>
      )}
    </header>
  );
};
