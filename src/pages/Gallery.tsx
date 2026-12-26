import React from 'react';
import { INITIAL_ACTIVITIES } from '../data/initialData';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { Image as ImageIcon } from 'lucide-react';

export const Gallery: React.FC = () => {
  const galleryImages = INITIAL_ACTIVITIES.map(a => ({
    title: a.title,
    category: a.category,
    image: a.image,
    date: a.date
  }));

  return (
    <div className="space-y-20 pb-24 overflow-hidden">
      <section className="bg-[#0F4D32] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80" alt="Hutan" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 animate-fade-in-up">
          <span className="text-[#F9CE12] text-xs font-bold tracking-widest uppercase">Dokumentasi</span>
          <h1 className="font-['Lora'] font-bold text-3xl sm:text-[48px]">Galeri Foto KTH Sasaka Patengan</h1>
          <p className="text-gray-200 text-lg max-w-2xl font-light">
            Dokumentasi visual kegiatan konservasi, reboisasi, ekowisata, dan kebersamaan warga di Rancabali.
          </p>
        </div>
      </section>

      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryImages.map((img, i) => (
            <RevealOnScroll key={i} delay={i * 100} className="h-full">
              <div className="modern-card overflow-hidden h-full flex flex-col group">
                <div className="aspect-[4/3] image-zoom-container relative">
                  <img src={img.image} alt={img.title} className="w-full h-full object-cover" />
                  <span className="absolute top-4 left-4 bg-[#0F4D32]/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-[8px]">
                    {img.category}
                  </span>
                </div>
                <div className="p-6 space-y-2">
                  <span className="text-xs text-gray-500 font-medium">{img.date}</span>
                  <h3 className="font-['Lora'] font-bold text-lg text-[#0F4D32]">{img.title}</h3>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>
    </div>
  );
};
