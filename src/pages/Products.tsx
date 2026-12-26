import React, { useState } from 'react';
import { INITIAL_PRODUCTS } from '../data/initialData';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { MessageSquare, ShieldCheck } from 'lucide-react';

export const Products: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<string>('Semua');

  const categories = ['Semua', 'Kopi', 'Madu & Herbal', 'Tanaman Obat', 'Sayur & Buah'];

  const filteredProducts = selectedCat === 'Semua'
    ? INITIAL_PRODUCTS
    : INITIAL_PRODUCTS.filter(p => p.category === selectedCat);

  return (
    <div className="space-y-20 pb-24 overflow-hidden">
      
      {/* Page Header */}
      <section className="bg-[#0F4D32] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80" alt="Hutan" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 animate-fade-in-up">
          <span className="text-[#F9CE12] text-xs font-bold tracking-widest uppercase">Hasil Hutan Bukan Kayu (HHBK)</span>
          <h1 className="font-['Lora'] font-bold text-3xl sm:text-[48px]">
            Katalog Produk & Kopi Hutan Lestari
          </h1>
          <p className="text-gray-200 text-lg max-w-2xl font-light">
            Dapatkan kopi arabika dataran tinggi, madu murni, tanaman obat, dan hasil panen agroforestri berkualitas tinggi langsung dari petani hutan Patengan.
          </p>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="flex flex-wrap items-center gap-3 border-b border-gray-200 pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-6 py-3 rounded-[12px] font-bold text-sm transition-all duration-300 ${
                selectedCat === cat
                  ? 'bg-[#0F4D32] text-white shadow-md scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </RevealOnScroll>
      </section>

      {/* Products Grid */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((prod, i) => (
            <RevealOnScroll key={prod.id} delay={i * 100} className="h-full">
              <div 
                className="modern-card overflow-hidden flex flex-col justify-between h-full group"
              >
                <div>
                  <div className="aspect-[4/3] image-zoom-container relative">
                    <img 
                      src={prod.image} 
                      alt={prod.name} 
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-4 left-4 bg-[#0F4D32]/90 backdrop-blur-sm text-white text-xs font-bold px-3.5 py-1.5 rounded-[8px]">
                      {prod.category}
                    </span>
                    <span className="absolute top-4 right-4 bg-[#F9CE12] text-[#17261D] text-xs font-bold px-3.5 py-1.5 rounded-[8px] shadow-md">
                      {prod.price} / {prod.unit}
                    </span>
                  </div>

                  <div className="p-8 space-y-4">
                    <h3 className="font-['Lora'] font-bold text-2xl text-[#0F4D32] group-hover:text-[#2E7D46] transition-colors">
                      {prod.name}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed font-light">
                      {prod.description}
                    </p>

                    <div className="bg-[#F4F8F0] p-4 rounded-[12px] border border-gray-200 space-y-1">
                      <span className="text-[11px] font-bold text-[#0F4D32] uppercase tracking-wider block">Cerita Petani & Budidaya:</span>
                      <p className="text-xs text-gray-700 italic font-light">{prod.farmerStory}</p>
                    </div>
                  </div>
                </div>

                <div className="p-8 pt-0">
                  <a
                    href={`https://wa.me/6281234567890?text=Halo%20Sekretariat%20KTH,%20saya%20tertarik%20memesan%20produk%20*${encodeURIComponent(prod.name)}*%20(${prod.price}).`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#2E7D46] hover:bg-[#236337] text-white font-bold py-3.5 rounded-[12px] text-sm transition-all duration-300 shadow-sm text-center flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Pesan via WhatsApp</span>
                  </a>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Guarantee Notice */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <RevealOnScroll>
          <div className="bg-[#0F4D32] text-white rounded-[24px] p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
            <div className="flex items-center gap-5 relative z-10">
              <div className="w-16 h-16 rounded-[16px] bg-[#F9CE12] text-[#0F4D32] flex items-center justify-center shrink-0 shadow-lg">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="font-['Lora'] font-bold text-2xl">Jaminan Kualitas & Lestari</h3>
                <p className="text-gray-200 text-sm font-light max-w-xl">
                  Seluruh hasil hutan dipanen langsung dari zona agroforestri legal tanpa merusak kelestarian ekosistem hulu.
                </p>
              </div>
            </div>
            <a
              href="https://wa.me/6281234567890?text=Halo%20KTH%20Sasaka%20Patengan,%20saya%20ingin%20bertanya%20tentang%20katalog%20produk%20grosir."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F9CE12] text-[#17261D] hover:bg-[#e0b70e] font-bold px-8 py-4 rounded-[12px] text-base shrink-0 shadow-lg transition-transform hover:scale-105 relative z-10 text-center"
            >
              Tanya Pesanan Grosir
            </a>
          </div>
        </RevealOnScroll>
      </section>

    </div>
  );
};
