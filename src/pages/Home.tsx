import React from 'react';
import { PageId } from '../types';
import { INITIAL_ACTIVITIES, ZONING_SUMMARY } from '../data/initialData';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { Trees, Compass, Users, BookOpen, ArrowRight, ShieldCheck, MapPin, Calendar, Award, Sparkles } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: PageId) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const latestActivities = INITIAL_ACTIVITIES.slice(0, 3);

  const partners = [
    { name: 'PT. Rengganisti Wilderness Indonesia', role: 'Mitra Pengelola Rengganis Campsite' },
    { name: 'CV. Cipta Pratama Putra', role: 'Mitra Pengelola Bukit Senyum' },
    { name: 'PT. Asri Rahayu Trisaka', role: 'Mitra Rest Area Ciranganis' },
    { name: 'PT. Palawi / Perhutani', role: 'Mitra Penyangga & Ekowisata' },
  ];

  return (
    <div className="space-y-24 pb-24 overflow-hidden">
      
      {/* 1. Hero Section with Background Video (MVI_9794.MP4 style forest loop) - Exact Full 1 Screen Height */}
      <section className="relative bg-[#0F4D32] text-white overflow-hidden h-[calc(100vh-80px)] min-h-[550px] flex items-center">
        {/* Background Looping Forest Video */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover scale-105 filter brightness-75"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-sun-filtering-through-the-trees-of-a-forest-4258-large.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F4D32]/95 via-[#0F4D32]/80 to-[#0F4D32]/60"></div>

        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
          <div className="max-w-3xl space-y-6 sm:space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-[#2E7D46]/90 backdrop-blur-sm px-4 py-2 rounded-[10px] text-xs font-bold tracking-wider text-white shadow-md border border-white/15">
              <ShieldCheck className="w-4 h-4 text-[#F9CE12]" />
              <span>SK Menteri LHK No. 12400 Tahun 2024</span>
            </div>

            <h1 className="font-['Lora'] font-bold text-3xl sm:text-5xl lg:text-[54px] leading-[1.1] text-white drop-shadow-md">
              Menjaga Warisan, <br />
              <span className="text-[#F9CE12] underline decoration-[#F9CE12]/40 underline-offset-8">Menuai Kemakmuran</span>
            </h1>

            <p className="text-gray-100 text-base sm:text-lg font-['Plus_Jakarta_Sans'] leading-relaxed max-w-2xl font-light drop-shadow-xs">
              Kelompok Tani Hutan Sasaka Patengan mengelola ±276 hektar kawasan hutan di Desa Patengan, Rancabali, Bandung secara sah, lestari, dan memberdayakan warga.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={() => { onNavigate('partnership'); window.scrollTo(0, 0); }}
                className="bg-[#F9CE12] text-[#17261D] hover:bg-[#e0b70e] font-['Plus_Jakarta_Sans'] font-bold px-8 py-3.5 rounded-[12px] text-base text-center shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 group"
              >
                <span>Ajukan Kerja Sama</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => { onNavigate('tourism'); window.scrollTo(0, 0); }}
                className="border-2 border-white/80 text-white hover:bg-white/15 font-['Plus_Jakarta_Sans'] font-semibold px-8 py-3.5 rounded-[12px] text-base text-center transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 backdrop-blur-xs"
              >
                <Compass className="w-5 h-5 text-[#F9CE12]" />
                <span>Jelajahi Wisata</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Metrics */}
      <RevealOnScroll className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20 relative z-20">
        <div className="bg-white/95 backdrop-blur-md rounded-[20px] shadow-2xl border border-gray-100 p-8 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="flex items-center gap-5 group">
            <div className="w-16 h-16 rounded-[16px] bg-[#F4F8F0] text-[#0F4D32] flex items-center justify-center shrink-0 group-hover:bg-[#0F4D32] group-hover:text-[#F9CE12] transition-colors duration-500 shadow-sm">
              <Trees className="w-8 h-8" />
            </div>
            <div>
              <span className="text-3xl font-bold font-['Lora'] text-[#0F4D32] block">±276 Ha</span>
              <span className="text-sm text-gray-600 font-medium">Luas Wilayah Kelola Hutan</span>
            </div>
          </div>

          <div className="flex items-center gap-5 group">
            <div className="w-16 h-16 rounded-[16px] bg-[#F4F8F0] text-[#0F4D32] flex items-center justify-center shrink-0 group-hover:bg-[#0F4D32] group-hover:text-[#F59E2A] transition-colors duration-500 shadow-sm">
              <MapPin className="w-8 h-8" />
            </div>
            <div>
              <span className="text-3xl font-bold font-['Lora'] text-[#0F4D32] block">3 Zona Lestari</span>
              <span className="text-sm text-gray-600 font-medium">Konservasi, Jasling, Agroforestri</span>
            </div>
          </div>

          <div className="flex items-center gap-5 group">
            <div className="w-16 h-16 rounded-[16px] bg-[#F4F8F0] text-[#0F4D32] flex items-center justify-center shrink-0 group-hover:bg-[#0F4D32] group-hover:text-[#0A8A72] transition-colors duration-500 shadow-sm">
              <Award className="w-8 h-8" />
            </div>
            <div>
              <span className="text-3xl font-bold font-['Lora'] text-[#0F4D32] block">Resmi 2024</span>
              <span className="text-sm text-gray-600 font-medium">SK Menteri LHK No. 12400</span>
            </div>
          </div>

        </div>
      </RevealOnScroll>

      {/* 3. Tiga Pintu Masuk (Three Entry Doors) */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#2E7D46]/10 text-[#2E7D46] px-3.5 py-1.5 rounded-[8px] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Pusat Layanan KTH</span>
          </div>
          <h2 className="font-['Lora'] font-bold text-3xl sm:text-[40px] text-[#0F4D32]">
            Jelajahi Jalur & Peran Kami
          </h2>
          <p className="text-gray-600 text-base font-['Plus_Jakarta_Sans']">
            Pilih kategori kunjungan atau kolaborasi yang sesuai dengan kebutuhan Anda di KTH Sasaka Patengan.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <RevealOnScroll delay={100} className="h-full">
            <div 
              onClick={() => { onNavigate('tourism'); window.scrollTo(0,0); }}
              className="modern-card p-8 cursor-pointer group flex flex-col justify-between h-full"
            >
              <div className="space-y-5">
                <div className="w-14 h-14 rounded-[14px] bg-[#F59E2A]/15 text-[#F59E2A] flex items-center justify-center group-hover:bg-[#F59E2A] group-hover:text-white transition-all duration-300">
                  <Compass className="w-7 h-7" />
                </div>
                <h3 className="font-['Lora'] font-bold text-2xl text-[#0F4D32] group-hover:text-[#2E7D46] transition-colors">
                  Wisata Alam & Ekowisata
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Nikmati keindahan Rengganis Campsite, Bukit Senyum, jalur pendakian rimba, dan kuliner khas pegunungan Rancabali.
                </p>
              </div>
              <div className="pt-8 flex items-center gap-2 text-sm font-bold text-[#2E7D46] group-hover:translate-x-2 transition-transform duration-300">
                <span>Jelajahi Wisata</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={200} className="h-full">
            <div 
              onClick={() => { onNavigate('partnership'); window.scrollTo(0,0); }}
              className="modern-card p-8 cursor-pointer group flex flex-col justify-between h-full"
            >
              <div className="space-y-5">
                <div className="w-14 h-14 rounded-[14px] bg-[#0F4D32]/10 text-[#0F4D32] flex items-center justify-center group-hover:bg-[#0F4D32] group-hover:text-white transition-all duration-300">
                  <Users className="w-7 h-7" />
                </div>
                <h3 className="font-['Lora'] font-bold text-2xl text-[#0F4D32] group-hover:text-[#2E7D46] transition-colors">
                  Bermitra & Berinvestasi
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Peluang kerja sama CSR, pengembangan ekowisata, riset kehutanan, dan investasi hasil hutan bukan kayu yang legal.
                </p>
              </div>
              <div className="pt-8 flex items-center gap-2 text-sm font-bold text-[#2E7D46] group-hover:translate-x-2 transition-transform duration-300">
                <span>Ajukan Kerja Sama</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={300} className="h-full">
            <div 
              onClick={() => { onNavigate('conservation'); window.scrollTo(0,0); }}
              className="modern-card p-8 cursor-pointer group flex flex-col justify-between h-full"
            >
              <div className="space-y-5">
                <div className="w-14 h-14 rounded-[14px] bg-[#0A8A72]/15 text-[#0A8A72] flex items-center justify-center group-hover:bg-[#0A8A72] group-hover:text-white transition-all duration-300">
                  <BookOpen className="w-7 h-7" />
                </div>
                <h3 className="font-['Lora'] font-bold text-2xl text-[#0F4D32] group-hover:text-[#2E7D46] transition-colors">
                  Belajar & Konservasi
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Program edukasi lingkungan, konservasi flora fauna endemik, pembibitan mandiri, dan studi lapangan untuk pelajar serta kampus.
                </p>
              </div>
              <div className="pt-8 flex items-center gap-2 text-sm font-bold text-[#2E7D46] group-hover:translate-x-2 transition-transform duration-300">
                <span>Program Edukasi</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </RevealOnScroll>

        </div>
      </section>

      {/* 4. Ringkasan Zona (Zoning Summary) */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="bg-[#0F4D32] text-white rounded-[24px] p-8 sm:p-14 shadow-2xl relative overflow-hidden">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#2E7D46]/30 rounded-full blur-3xl pointer-events-none"></div>

            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-12 relative z-10">
              <div className="space-y-4 max-w-xl">
                <span className="text-[#F9CE12] text-xs font-bold tracking-widest uppercase bg-white/10 px-3.5 py-1.5 rounded-[6px]">Tata Kelola 40 - 30 - 30</span>
                <h2 className="font-['Lora'] font-bold text-3xl sm:text-[40px]">
                  Tiga Zona Pengelolaan Hutan Lestari
                </h2>
                <p className="text-gray-200 text-base leading-relaxed font-light">
                  Pembagian wilayah kelola diatur secara proporsional untuk menjaga keseimbangan ekosistem dan kesejahteraan anggota kelompok tani.
                </p>
              </div>
              <button
                onClick={() => { onNavigate('about-wilayah'); window.scrollTo(0,0); }}
                className="bg-[#F9CE12] text-[#17261D] hover:bg-[#e0b70e] font-bold px-8 py-4 rounded-[12px] text-base shadow-lg transition-all duration-300 hover:scale-105 shrink-0"
              >
                Lihat Peta Interaktif Petak
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
              {ZONING_SUMMARY.map((zone, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-md rounded-[16px] p-8 border border-white/15 space-y-4 hover:bg-white/15 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <span className="w-5 h-5 rounded-full shadow-md" style={{ backgroundColor: zone.color }}></span>
                    <span className="font-['Lora'] font-bold text-3xl text-[#F9CE12]">{zone.percentage}</span>
                  </div>
                  <div>
                    <h3 className="font-['Lora'] font-bold text-xl text-white mb-2">{zone.name}</h3>
                    <p className="text-gray-200 text-sm font-light leading-relaxed">{zone.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 5. Tiga Kegiatan Terbaru (Latest Activities) */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
          <div>
            <span className="text-[#2E7D46] text-xs font-bold uppercase tracking-widest block mb-2">Kronik & Agenda</span>
            <h2 className="font-['Lora'] font-bold text-3xl sm:text-[40px] text-[#0F4D32]">
              Kegiatan & Berita Terbaru
            </h2>
          </div>
          <button
            onClick={() => { onNavigate('publication'); window.scrollTo(0,0); }}
            className="text-[#2E7D46] hover:text-[#0F4D32] font-bold text-sm flex items-center gap-2 group bg-white px-5 py-2.5 rounded-[10px] shadow-sm border border-gray-200"
          >
            <span>Semua Publikasi</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestActivities.map((act, i) => (
            <RevealOnScroll key={act.id} delay={i * 150} className="h-full">
              <div 
                onClick={() => { onNavigate('publication'); window.scrollTo(0,0); }}
                className="modern-card overflow-hidden cursor-pointer group flex flex-col h-full"
              >
                <div className="aspect-[4/3] image-zoom-container relative">
                  <img 
                    src={act.image} 
                    alt={act.title} 
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-4 left-4 bg-[#0F4D32]/90 backdrop-blur-sm text-white text-xs font-bold px-3.5 py-1.5 rounded-[8px] shadow-md">
                    {act.category}
                  </span>
                </div>
                <div className="p-8 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-gray-500 font-semibold">
                      <Calendar className="w-4 h-4 text-[#2E7D46]" />
                      <span>{act.date}</span>
                    </div>
                    <h3 className="font-['Lora'] font-bold text-xl text-[#0F4D32] group-hover:text-[#2E7D46] transition-colors line-clamp-2">
                      {act.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed font-light">
                      {act.summary}
                    </p>
                  </div>
                  <div className="pt-6 border-t border-gray-100 flex items-center gap-2 text-sm font-bold text-[#2E7D46] group-hover:translate-x-2 transition-transform duration-300">
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* 6. Logo Mitra (Partners) */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 border-t border-gray-200/80">
        <RevealOnScroll className="text-center max-w-xl mx-auto mb-10 space-y-3">
          <h3 className="font-['Lora'] font-bold text-2xl text-[#0F4D32]">
            Mitra Strategis Pengelola Hutan & Ekowisata
          </h3>
          <p className="text-gray-600 text-sm font-light">
            Kolaborasi sinergis antara masyarakat, badan usaha, dan perhutanan sosial.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {partners.map((partner, idx) => (
            <RevealOnScroll key={idx} delay={idx * 100}>
              <div className="modern-card p-6 text-center space-y-2 flex flex-col justify-center h-full hover:bg-[#F4F8F0]/50 transition-colors">
                <div className="font-['Lora'] font-bold text-[#0F4D32] text-base">{partner.name}</div>
                <div className="text-xs text-gray-500 font-medium">{partner.role}</div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

    </div>
  );
};
