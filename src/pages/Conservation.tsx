import React, { useState } from 'react';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { ShieldCheck, BookOpen, Trees, CheckCircle2, Send } from 'lucide-react';

export const Conservation: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    institution: '',
    date: '',
    participants: 10,
    purpose: 'Studi Banding Pengelolaan Hutan',
    phone: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const floraFauna = [
    {
      name: 'Macan Tutul Jawa (Panthera pardus melas)',
      type: 'Fauna Dilindungi',
      image: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=800&q=80',
      desc: 'Penghuni inti zona konservasi petak 77, terpantau melalui kamera trap sebagai indikator kesehatan ekosistem.'
    },
    {
      name: 'Elang Jawa (Nisaetus bartelsi)',
      type: 'Fauna Dilindungi',
      image: 'https://images.unsplash.com/photo-1520263115671-6a5679ac8cef?auto=format&fit=crop&w=800&q=80',
      desc: 'Burung pemangsa endemik yang bersarang di kanopi pohon tinggi hutan primer Patengan.'
    },
    {
      name: 'Puspa (Schima wallichii) & Rasamala (Altingia excelsa)',
      type: 'Flora Endemik',
      image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80',
      desc: 'Pohon tegakan tinggi penyangga daerah tangkapan air hulu Sungai Ciwidey.'
    },
    {
      name: 'Anggrek Hutan & Jamur Endemik',
      type: 'Flora Pendukung',
      image: 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=800&q=80',
      desc: 'Keanekaragaman flora bawah tegakan yang dilindungi dan dirawat secara alami.'
    }
  ];

  const eduPackages = [
    { title: 'Paket Edukasi Pelajar (SD - SMA)', desc: 'Pengenalan ekosistem hutan, praktik menanam pohon di zona pembibitan, dan edukasi konservasi air.' },
    { title: 'Paket Studi Kampus & Peneliti', desc: 'Observasi zonasi 40-30-30, analisis vegetasi flora fauna, dan diskusi bersama pengurus KTH.' },
    { title: 'Paket Komunitas & Corporate', desc: 'Aksi nyata reboisasi korporat (CSR), team building rimba, dan wisata edukasi kopi agroforestri.' },
  ];

  const visitorRules = [
    'Dilarang merusak tanaman, memotong pohon, atau berburu satwa liar di seluruh kawasan.',
    'Wajib membawa kembali sampah pribadi (prinsip Zero Waste Camping).',
    'Menjaga ketertiban, kesopanan, dan mematuhi instruksi pemandu/ranger lokal.',
    'Dilarang membuat api unggun di sembarang tempat (hanya di titik perapian yang disediakan).',
    'Melakukan registrasi kunjungan resmi sebelum memasuki zona hutan.'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const visits = JSON.parse(localStorage.getItem('kth_edu_visits') || '[]');
    visits.push({ id: Date.now().toString(), ...formData, status: 'Baru', submittedAt: new Date().toLocaleDateString() });
    localStorage.setItem('kth_edu_visits', JSON.stringify(visits));
  };

  return (
    <div className="space-y-20 pb-24 overflow-hidden">
      
      {/* Page Header */}
      <section className="bg-[#0F4D32] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80" alt="Hutan" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 animate-fade-in-up">
          <span className="text-[#F9CE12] text-xs font-bold tracking-widest uppercase">Konservasi & Edukasi</span>
          <h1 className="font-['Lora'] font-bold text-3xl sm:text-[48px]">
            Konservasi Hayati & Program Pembelajaran Hutan
          </h1>
          <p className="text-gray-200 text-lg max-w-2xl font-light">
            Menjaga keanekaragaman flora fauna endemik serta membuka ruang belajar bagi pelajar, mahasiswa, dan peneliti lingkungan.
          </p>
        </div>
      </section>

      {/* Flora & Fauna Catalog */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[#2E7D46] text-xs font-bold tracking-wider uppercase">Keanekaragaman Hayati</span>
          <h2 className="font-['Lora'] font-bold text-3xl sm:text-[40px] text-[#0F4D32]">
            Flora & Fauna Terdata di Zona Konservasi
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {floraFauna.map((item, idx) => (
            <RevealOnScroll key={idx} delay={idx * 100} className="h-full">
              <div className="modern-card overflow-hidden flex flex-col h-full">
                <div className="aspect-[4/3] image-zoom-container relative">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-4 left-4 bg-[#0A8A72] text-white text-xs font-bold px-3.5 py-1.5 rounded-[8px] shadow-sm">
                    {item.type}
                  </span>
                </div>
                <div className="p-8 space-y-3 flex-1 flex flex-col justify-between">
                  <h3 className="font-['Lora'] font-bold text-xl text-[#0F4D32]">{item.name}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-light">{item.desc}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Reboisasi & Pembibitan Mandiri */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="bg-[#F4F8F0] border border-gray-200 rounded-[24px] p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-sm">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-[#2E7D46] text-xs font-bold tracking-widest uppercase">Pembibitan & Pemulihan</span>
              <h2 className="font-['Lora'] font-bold text-3xl sm:text-[38px] text-[#0F4D32]">
                Program Reboisasi & Unit Pembibitan Mandiri KTH
              </h2>
              <p className="text-gray-700 text-base leading-relaxed font-light">
                KTH Sasaka Patengan mengoperasikan unit pembibitan mandiri untuk memproduksi ribuan bibit pohon endemik (Puspa, Rasamala, Damar) setiap tahunnya guna menyulam kawasan yang gundul dan memperkuat daerah tangkapan air.
              </p>
              <div className="flex items-center gap-3 text-sm font-bold text-[#0F4D32] pt-2">
                <div className="w-10 h-10 rounded-[10px] bg-[#2E7D46] text-white flex items-center justify-center">
                  <Trees className="w-5 h-5" />
                </div>
                <span>Target 5.000 Pohon Ditanam & Dirawat Berkelanjutan</span>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] image-zoom-container shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80" 
                  alt="Pembibitan Pohon" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* Paket Belajar & Aturan Pengunjung */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Paket Belajar */}
        <RevealOnScroll className="h-full">
          <div className="modern-card p-8 sm:p-10 space-y-6 h-full flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-4 border-b border-gray-100 pb-5">
                <div className="w-12 h-12 rounded-[12px] bg-[#0F4D32] text-[#F9CE12] flex items-center justify-center font-bold shadow-sm">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-['Lora'] font-bold text-2xl text-[#0F4D32]">Paket Belajar & Edukasi</h3>
                  <p className="text-xs text-gray-500 font-light">Untuk sekolah, kampus, dan komunitas</p>
                </div>
              </div>

              <div className="space-y-4">
                {eduPackages.map((pkg, idx) => (
                  <div key={idx} className="bg-[#F4F8F0] p-5 rounded-[14px] border border-gray-200 space-y-1.5 shadow-xs">
                    <h4 className="font-['Lora'] font-bold text-base text-[#0F4D32]">{pkg.title}</h4>
                    <p className="text-xs text-gray-600 leading-relaxed font-light">{pkg.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Aturan Pengunjung */}
        <RevealOnScroll delay={150} className="h-full">
          <div className="modern-card p-8 sm:p-10 space-y-6 h-full flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-4 border-b border-gray-100 pb-5">
                <div className="w-12 h-12 rounded-[12px] bg-[#F59E2A] text-[#17261D] flex items-center justify-center font-bold shadow-sm">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-['Lora'] font-bold text-2xl text-[#0F4D32]">Aturan Kunjungan Konservasi</h3>
                  <p className="text-xs text-gray-500 font-light">Demi kelestarian alam dan keselamatan bersama</p>
                </div>
              </div>

              <ul className="space-y-3.5">
                {visitorRules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-3.5 text-sm text-gray-700 font-light">
                    <CheckCircle2 className="w-5 h-5 text-[#2E7D46] shrink-0 mt-0.5" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </RevealOnScroll>

      </section>

      {/* Formulir Kunjungan (Visit Form) */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="modern-card p-8 sm:p-14">
            
            <div className="max-w-xl mb-10 space-y-3">
              <span className="text-[#2E7D46] text-xs font-bold tracking-widest uppercase">Pendaftaran Studi Lapangan</span>
              <h2 className="font-['Lora'] font-bold text-3xl sm:text-[40px] text-[#0F4D32]">
                Formulir Kunjungan Edukasi & Penelitian
              </h2>
              <p className="text-gray-600 text-base font-light">
                Isi formulir di bawah ini untuk mengajukan jadwal kunjungan edukasi atau riset bersama pengurus KTH Sasaka Patengan.
              </p>
            </div>

            {submitted ? (
              <div className="bg-[#F4F8F0] border-2 border-[#2E7D46] p-10 rounded-[20px] text-center space-y-5 shadow-sm">
                <div className="w-20 h-20 rounded-full bg-[#2E7D46] text-white flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-['Lora'] font-bold text-3xl text-[#0F4D32]">Pengajuan Kunjungan Berhasil Dikirim!</h3>
                <p className="text-gray-700 text-base max-w-md mx-auto font-light">
                  Terima kasih, <strong>{formData.name}</strong> dari <strong>{formData.institution}</strong>. Tim sekretariat KTH akan segera menghubungi nomor WhatsApp Anda ({formData.phone}) untuk konfirmasi jadwal.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-[#0F4D32] text-white font-bold px-8 py-3.5 rounded-[12px] text-base shadow-md"
                >
                  Kirim Pengajuan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0F4D32]">Nama Lengkap / Penanggung Jawab *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Contoh: Dr. Budi Santoso"
                      className="w-full px-5 py-3.5 rounded-[12px] border border-gray-300 focus:outline-none focus:border-[#0F4D32] text-sm bg-gray-50/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0F4D32]">Nama Instansi / Sekolah / Universitas *</label>
                    <input
                      type="text"
                      required
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                      placeholder="Contoh: Universitas Padjadjaran"
                      className="w-full px-5 py-3.5 rounded-[12px] border border-gray-300 focus:outline-none focus:border-[#0F4D32] text-sm bg-gray-50/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0F4D32]">Tanggal Rencana Kunjungan *</label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-5 py-3.5 rounded-[12px] border border-gray-300 focus:outline-none focus:border-[#0F4D32] text-sm bg-gray-50/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0F4D32]">Jumlah Peserta (Orang) *</label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={formData.participants}
                      onChange={(e) => setFormData({ ...formData, participants: parseInt(e.target.value) || 1 })}
                      className="w-full px-5 py-3.5 rounded-[12px] border border-gray-300 focus:outline-none focus:border-[#0F4D32] text-sm bg-gray-50/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0F4D32]">Keperluan / Paket Kunjungan *</label>
                    <select
                      value={formData.purpose}
                      onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                      className="w-full px-5 py-3.5 rounded-[12px] border border-gray-300 focus:outline-none focus:border-[#0F4D32] text-sm bg-white shadow-xs"
                    >
                      <option value="Studi Banding Pengelolaan Hutan">Studi Banding Pengelolaan Hutan</option>
                      <option value="Penelitian Flora & Fauna">Penelitian Flora & Fauna</option>
                      <option value="Edukasi Pelajar / Field Trip">Edukasi Pelajar / Field Trip</option>
                      <option value="Aksi Reboisasi / CSR">Aksi Reboisasi / CSR</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0F4D32]">Nomor WhatsApp yang Bisa Dihubungi *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Contoh: 081234567890"
                      className="w-full px-5 py-3.5 rounded-[12px] border border-gray-300 focus:outline-none focus:border-[#0F4D32] text-sm bg-gray-50/50"
                    />
                  </div>

                </div>

                <div className="pt-4 flex items-center justify-end">
                  <button
                    type="submit"
                    className="bg-[#F9CE12] text-[#17261D] hover:bg-[#e0b70e] font-bold px-8 py-4 rounded-[12px] text-base shadow-lg transition-all hover:scale-105 flex items-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    <span>Kirim Pengajuan Kunjungan</span>
                  </button>
                </div>
              </form>
            )}

          </div>
        </RevealOnScroll>
      </section>

    </div>
  );
};
