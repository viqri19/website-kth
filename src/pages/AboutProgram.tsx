import React from 'react';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { Trees, CheckCircle2 } from 'lucide-react';

export const AboutProgram: React.FC = () => {
  const programs = [
    { title: 'Reboisasi & Pembibitan Mandiri', desc: 'Produksi ribuan bibit pohon endemik (Puspa, Rasamala) untuk penyulaman kawasan dan perlindungan hulu air.' },
    { title: 'Pengembangan Ekowisata Berkelanjutan', desc: 'Sinergi pengelolaan area tematik seperti Rengganis Campsite, Bukit Senyum, dan jalur pendakian rimba.' },
    { title: 'Agroforestri & Kopi Hutan Mandiri', desc: 'Pemberdayaan petani melalui budidaya kopi arabika dataran tinggi dan tanaman obat di bawah tegakan pohon.' },
    { title: 'Literasi Ekosistem & Edukasi', desc: 'Penyelenggaraan program studi lapangan bagi pelajar, mahasiswa, dan peneliti lingkungan.' },
  ];

  return (
    <div className="space-y-20 pb-24 overflow-hidden">
      <section className="bg-[#0F4D32] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80" alt="Hutan" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 animate-fade-in-up">
          <span className="text-[#F9CE12] text-xs font-bold tracking-widest uppercase">Tentang Sasaka • Program Sasaka</span>
          <h1 className="font-['Lora'] font-bold text-3xl sm:text-[48px]">Program & Aksi Nyata KTH Sasaka Patengan</h1>
          <p className="text-gray-200 text-lg max-w-2xl font-light">
            Inisiatif strategis dalam pemulihan ekosistem, pemberdayaan ekonomi warga, dan pengembangan ekowisata.
          </p>
        </div>
      </section>

      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {programs.map((p, idx) => (
            <RevealOnScroll key={idx} delay={idx * 150} className="h-full">
              <div className="modern-card p-8 space-y-4 h-full flex flex-col justify-between">
                <div className="w-14 h-14 rounded-[14px] bg-[#0F4D32]/10 text-[#0F4D32] flex items-center justify-center font-bold">
                  <Trees className="w-7 h-7 text-[#2E7D46]" />
                </div>
                <h3 className="font-['Lora'] font-bold text-2xl text-[#0F4D32]">{p.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed font-light">{p.desc}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>
    </div>
  );
};
