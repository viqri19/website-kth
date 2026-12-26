import React from 'react';
import { PageId } from '../types';
import { MapPin, Mail, Phone, ShieldCheck } from 'lucide-react';
import logoImg from '../assets/logo.png';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0F4D32] text-gray-200 pt-16 pb-12 border-t border-[#2E7D46]">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1: About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={logoImg} alt="Logo KTH" className="w-10 h-10 object-contain rounded-full bg-white p-0.5" />
              <span className="font-['Lora'] font-bold text-lg text-white">
                KTH Sasaka Patengan
              </span>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed font-['Plus_Jakarta_Sans']">
              "Menjaga Warisan, Menuai Kemakmuran". Mengelola ±276 ha hutan di Desa Patengan, Kecamatan Rancabali, Kabupaten Bandung secara lestari dan mandiri.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#F9CE12] font-semibold pt-1">
              <ShieldCheck className="w-4 h-4" />
              <span>SK Menteri LHK No. 12400 Tahun 2024</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="font-['Lora'] font-semibold text-white text-base mb-4 border-b border-[#2E7D46] pb-2">
              Menu Utama
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => { onNavigate('home'); window.scrollTo(0,0); }} className="hover:text-[#F9CE12] transition-colors">
                  Beranda
                </button>
              </li>
              <li>
                <button onClick={() => { onNavigate('about-sejarah'); window.scrollTo(0,0); }} className="hover:text-[#F9CE12] transition-colors">
                  Tentang Sasaka & Sejarah
                </button>
              </li>
              <li>
                <button onClick={() => { onNavigate('about-wilayah'); window.scrollTo(0,0); }} className="hover:text-[#F9CE12] transition-colors">
                  Wilayah Kelola & Petak
                </button>
              </li>
              <li>
                <button onClick={() => { onNavigate('tourism'); window.scrollTo(0,0); }} className="hover:text-[#F9CE12] transition-colors">
                  Wisata Alam & Ekowisata
                </button>
              </li>
              <li>
                <button onClick={() => { onNavigate('products'); window.scrollTo(0,0); }} className="hover:text-[#F9CE12] transition-colors">
                  Produk Hutan & Kopi
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: More Links & Conservation */}
          <div>
            <h3 className="font-['Lora'] font-semibold text-white text-base mb-4 border-b border-[#2E7D46] pb-2">
              Konservasi & Publikasi
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => { onNavigate('conservation'); window.scrollTo(0,0); }} className="hover:text-[#F9CE12] transition-colors">
                  Konservasi & Edukasi
                </button>
              </li>
              <li>
                <button onClick={() => { onNavigate('gallery'); window.scrollTo(0,0); }} className="hover:text-[#F9CE12] transition-colors">
                  Galeri Foto
                </button>
              </li>
              <li>
                <button onClick={() => { onNavigate('publication'); window.scrollTo(0,0); }} className="hover:text-[#F9CE12] transition-colors">
                  Publikasi & Laporan
                </button>
              </li>
              <li>
                <button onClick={() => { onNavigate('partnership'); window.scrollTo(0,0); }} className="hover:text-[#F9CE12] transition-colors">
                  Kemitraan & CSR
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div>
            <h3 className="font-['Lora'] font-semibold text-white text-base mb-4 border-b border-[#2E7D46] pb-2">
              Sekretariat Resmi
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F9CE12] shrink-0 mt-0.5" />
                <span>Desa Patengan, Kec. Rancabali, Kab. Bandung, Jawa Barat 40973</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#F9CE12] shrink-0" />
                <span>+62 812-3456-7890 (Sekretariat KTH)</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#F9CE12] shrink-0" />
                <span>info@kthsasakatengan.id</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-[#2E7D46] pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>© {new Date().getFullYear()} Kelompok Tani Hutan (KTH) Sasaka Patengan. Hak Cipta Dilindungi.</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer" onClick={() => { onNavigate('about-sejarah'); window.scrollTo(0,0); }}>Kebijakan Privasi</span>
            <span className="hover:text-white cursor-pointer" onClick={() => { onNavigate('partnership'); window.scrollTo(0,0); }}>Ketentuan Mitra</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
