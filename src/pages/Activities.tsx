import React, { useState } from 'react';
import { INITIAL_ACTIVITIES } from '../data/initialData';
import { ActivityItem } from '../types';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { Calendar, ArrowRight, X } from 'lucide-react';

export const Activities: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [activeActivity, setActiveActivity] = useState<ActivityItem | null>(null);

  const categories = ['Semua', 'Konservasi', 'Wisata', 'Pelatihan', 'Budaya', 'Kemitraan'];

  const filtered = selectedCategory === 'Semua'
    ? INITIAL_ACTIVITIES
    : INITIAL_ACTIVITIES.filter(a => a.category === selectedCategory);

  return (
    <div className="space-y-20 pb-24 overflow-hidden">
      
      {/* Page Header */}
      <section className="bg-[#0F4D32] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80" alt="Hutan" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 animate-fade-in-up">
          <span className="text-[#F9CE12] text-xs font-bold tracking-widest uppercase">Berita & Kronik</span>
          <h1 className="font-['Lora'] font-bold text-3xl sm:text-[48px]">
            Kegiatan & Dokumentasi KTH Sasaka Patengan
          </h1>
          <p className="text-gray-200 text-lg max-w-2xl font-light">
            Ikuti perkembangan terbaru, agenda konservasi, tradisi budaya, dan aksi nyata pengelolaan hutan lestari.
          </p>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="flex flex-wrap items-center gap-3 border-b border-gray-200 pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-3 rounded-[12px] font-bold text-sm transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-[#0F4D32] text-white shadow-md scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </RevealOnScroll>
      </section>

      {/* Activities Grid */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((act, i) => (
            <RevealOnScroll key={act.id} delay={i * 100} className="h-full">
              <div 
                onClick={() => setActiveActivity(act)}
                className="modern-card overflow-hidden cursor-pointer group flex flex-col justify-between h-full"
              >
                <div>
                  <div className="aspect-[4/3] image-zoom-container relative">
                    <img 
                      src={act.image} 
                      alt={act.title} 
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-4 left-4 bg-[#0F4D32]/90 backdrop-blur-sm text-white text-xs font-bold px-3.5 py-1.5 rounded-[8px] shadow-sm">
                      {act.category}
                    </span>
                  </div>

                  <div className="p-8 space-y-4">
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
                </div>

                <div className="p-8 pt-0 flex items-center gap-2 text-sm font-bold text-[#2E7D46] group-hover:translate-x-2 transition-transform duration-300">
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Detail Modal */}
      {activeActivity && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-[24px] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in-up">
            <div className="relative aspect-[16/9]">
              <img 
                src={activeActivity.image} 
                alt={activeActivity.title} 
                className="w-full h-full object-cover"
              />
              <button 
                onClick={() => setActiveActivity(null)}
                className="absolute top-4 right-4 bg-black/60 text-white hover:bg-black p-2.5 rounded-full transition-colors shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-4 bg-[#0F4D32] text-white text-xs font-bold px-3.5 py-1.5 rounded-[8px]">
                {activeActivity.category}
              </div>
            </div>

            <div className="p-8 sm:p-10 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-gray-500 font-semibold">
                  <Calendar className="w-4 h-4 text-[#2E7D46]" />
                  <span>{activeActivity.date}</span>
                </div>
                <h2 className="font-['Lora'] font-bold text-3xl text-[#0F4D32]">
                  {activeActivity.title}
                </h2>
              </div>

              <div className="space-y-4 text-gray-700 text-base leading-relaxed font-light">
                <p className="font-bold text-[#0F4D32]">{activeActivity.summary}</p>
                <p>{activeActivity.content}</p>
              </div>

              <div className="pt-6 border-t border-gray-100 flex justify-end">
                <button
                  onClick={() => setActiveActivity(null)}
                  className="bg-[#0F4D32] text-white font-bold px-7 py-3 rounded-[12px] text-sm shadow-md"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
