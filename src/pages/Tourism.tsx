import React, { useState } from 'react';
import { INITIAL_TOURISM_SPOTS } from '../data/initialData';
import { TourismSpot } from '../types';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { MapPin, Clock, DollarSign, MessageSquare, X, CheckCircle2 } from 'lucide-react';

export const Tourism: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('semua');
  const [activeSpot, setActiveSpot] = useState<TourismSpot | null>(null);

  const categories = [
    { id: 'semua', label: 'Semua Unit' },
    { id: 'berkemah', label: 'Berkemah' },
    { id: 'pendakian', label: 'Pendakian' },
    { id: 'outbound', label: 'Outbound' },
    { id: 'kuliner', label: 'Kuliner' },
  ];

  const filteredSpots = selectedCategory === 'semua'
    ? INITIAL_TOURISM_SPOTS
    : INITIAL_TOURISM_SPOTS.filter(s => s.category === selectedCategory);

  const futurePlans = [
    { title: 'Cabin & Villa Eksklusif', desc: 'Penginapan kayu ramah lingkungan di tengah rimbunnya hutan pinus dengan fasilitas modern.' },
    { title: 'Area Campervan Terpadu', desc: 'Fasilitas parkir dan hook-up listrik khusus pecinta wisata karavan dan vanlife.' },
    { title: 'Gondola Gantung Panoramik', desc: 'Wahana kereta gantung melintasi lembah hijau Patengan dan kebun teh.' },
    { title: 'Mini Zoo Edukatif', desc: 'Zona interaksi satwa jinak yang aman dan edukatif untuk anak-anak dan keluarga.' },
    { title: 'Kebun Raya & Arboretum', desc: 'Pusat koleksi tumbuhan obat dan flora endemik pegunungan Jawa Barat.' },
    { title: 'Resto & Kafe Kopi Hutan', desc: 'Pusat kuliner kopi lokal dengan desain arsitektur terbuka menghadap panorama danau.' },
  ];

  return (
    <div className="space-y-20 pb-24 overflow-hidden">
      
      {/* Page Header */}
      <section className="bg-[#0F4D32] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80" alt="Hutan" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 animate-fade-in-up">
          <span className="text-[#F9CE12] text-xs font-bold tracking-widest uppercase">Ekowisata KTH Sasaka Patengan</span>
          <h1 className="font-['Lora'] font-bold text-3xl sm:text-[48px]">
            Jelajahi Pesona Alam & Destinasi Wisata
          </h1>
          <p className="text-gray-200 text-lg max-w-2xl font-light">
            Temukan lokasi perkemahan, titik panorama, jalur petualangan, dan kuliner khas pegunungan Rancabali yang dikelola bersama mitra terpercaya.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="flex flex-wrap items-center gap-3 border-b border-gray-200 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-6 py-3 rounded-[12px] font-bold text-sm transition-all duration-300 ${
                selectedCategory === cat.id
                  ? 'bg-[#0F4D32] text-white shadow-md scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </RevealOnScroll>
      </section>

      {/* Tourism Cards Grid */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSpots.map((spot, i) => (
            <RevealOnScroll key={spot.id} delay={i * 100} className="h-full">
              <div 
                className="modern-card overflow-hidden flex flex-col justify-between h-full group"
              >
                <div>
                  <div className="aspect-[4/3] image-zoom-container relative">
                    <img 
                      src={spot.image} 
                      alt={spot.name} 
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-4 right-4 bg-[#F9CE12] text-[#17261D] text-xs font-bold px-3 py-1.5 rounded-[8px] shadow-md">
                      {spot.priceRange}
                    </span>
                  </div>
                  <div className="p-8 space-y-4">
                    <div className="text-xs text-[#2E7D46] font-bold uppercase tracking-wider">
                      Mitra: {spot.partner}
                    </div>
                    <h3 className="font-['Lora'] font-bold text-2xl text-[#0F4D32] group-hover:text-[#2E7D46] transition-colors">
                      {spot.name}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-3 font-light leading-relaxed">
                      {spot.description}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-gray-500 pt-2 font-medium">
                      <MapPin className="w-4 h-4 text-[#2E7D46]" />
                      <span className="truncate">{spot.location}</span>
                    </div>
                  </div>
                </div>

                <div className="p-8 pt-0">
                  <button
                    onClick={() => setActiveSpot(spot)}
                    className="w-full bg-[#0F4D32] text-white hover:bg-[#2E7D46] font-bold py-3.5 rounded-[12px] text-sm transition-all duration-300 shadow-sm text-center"
                  >
                    Lihat Detail & Fasilitas
                  </button>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Rencana Pengembangan (Future Plans) */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <RevealOnScroll>
          <div className="bg-[#F4F8F0] border border-gray-200 rounded-[24px] p-8 sm:p-14 space-y-10 shadow-sm">
            <div className="max-w-xl space-y-3">
              <span className="text-[#2E7D46] text-xs font-bold tracking-widest uppercase">Masa Depan Ekowisata</span>
              <h2 className="font-['Lora'] font-bold text-3xl sm:text-[40px] text-[#0F4D32]">
                Rencana Pengembangan & Fasilitas Lanjutan
              </h2>
              <p className="text-gray-600 text-base leading-relaxed font-light">
                Komitmen KTH Sasaka Patengan bersama para mitra untuk terus meningkatkan kualitas pelayanan dan kenyamanan pengunjung di masa mendatang.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {futurePlans.map((plan, idx) => (
                <div key={idx} className="bg-white p-8 rounded-[16px] border border-gray-200 shadow-sm space-y-3 hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-[10px] bg-[#F9CE12]/20 text-[#0F4D32] flex items-center justify-center font-bold text-sm mb-3">
                    0{idx + 1}
                  </div>
                  <h3 className="font-['Lora'] font-bold text-lg text-[#0F4D32]">{plan.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-light">{plan.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* Detail Modal */}
      {activeSpot && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-[24px] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in-up">
            <div className="relative aspect-[16/9]">
              <img 
                src={activeSpot.image} 
                alt={activeSpot.name} 
                className="w-full h-full object-cover"
              />
              <button 
                onClick={() => setActiveSpot(null)}
                className="absolute top-4 right-4 bg-black/60 text-white hover:bg-black p-2.5 rounded-full transition-colors shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-4 bg-[#0F4D32] text-white text-xs font-bold px-3.5 py-1.5 rounded-[8px]">
                {activeSpot.partner}
              </div>
            </div>

            <div className="p-8 sm:p-10 space-y-6">
              <div className="space-y-2">
                <h2 className="font-['Lora'] font-bold text-3xl text-[#0F4D32]">{activeSpot.name}</h2>
                <p className="text-gray-600 text-sm leading-relaxed font-light">{activeSpot.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F4F8F0] p-5 rounded-[16px] text-xs border border-gray-200">
                <div className="flex items-center gap-3 text-gray-700 font-medium">
                  <Clock className="w-4 h-4 text-[#2E7D46] shrink-0" />
                  <span>Jam Operasional: {activeSpot.openHours}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700 font-medium">
                  <DollarSign className="w-4 h-4 text-[#2E7D46] shrink-0" />
                  <span>Tarif: {activeSpot.priceRange}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700 font-medium sm:col-span-2">
                  <MapPin className="w-4 h-4 text-[#2E7D46] shrink-0" />
                  <span>Lokasi: {activeSpot.location}</span>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-['Lora'] font-bold text-lg text-[#0F4D32]">Fasilitas Utama:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeSpot.facilities.map((fac, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm text-gray-700 bg-gray-50 p-3 rounded-[10px] border border-gray-100">
                      <CheckCircle2 className="w-4 h-4 text-[#2E7D46] shrink-0" />
                      <span className="font-medium">{fac}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100 flex items-center justify-end gap-4">
                <button
                  onClick={() => setActiveSpot(null)}
                  className="px-6 py-3 rounded-[12px] text-sm font-bold border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  Tutup
                </button>
                <a
                  href={`https://wa.me/${activeSpot.whatsapp}?text=Halo%20Pengelola%20${encodeURIComponent(activeSpot.name)},%20saya%20tertarik%20untuk%20reservasi/informasi%20lebih%20lanjut.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#2E7D46] hover:bg-[#236337] text-white font-bold px-7 py-3 rounded-[12px] text-sm shadow-md transition-all flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Pesan via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
