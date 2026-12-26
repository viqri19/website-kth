import React, { useState } from 'react';
import { PartnershipInquiry } from '../types';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { Mail, Phone, MapPin, Send, CheckCircle2, Handshake } from 'lucide-react';

export const Partnership: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    institution: '',
    type: 'Kerja Sama Ekowisata',
    phone: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const collaborationTypes = [
    { title: 'Corporate Social Responsibility (CSR)', desc: 'Program penghijauan, reboisasi hulu, dan pemberdayaan ekonomi perempuan tani.' },
    { title: 'Riset & Penelitian Akademik', desc: 'Kolaborasi riset kehutanan, keanekaragaman hayati, dan sosiologi pedesaan.' },
    { title: 'Pengembangan Usaha Ekowisata', desc: 'Kemitraan penyediaan fasilitas wisata, wahana, dan akomodasi di zona jasa lingkungan.' },
    { title: 'Penanaman Pohon Adopsi', desc: 'Program adopsi pohon dan pemeliharaan tegakan hutan jangka panjang.' },
  ];

  const steps = [
    { num: '01', title: 'Kirim Pengajuan', desc: 'Isi formulir kemitraan dengan proposal singkat atau rencana kolaborasi Anda.' },
    { num: '02', title: 'Diskusi & Survei', desc: 'Tim pengurus KTH akan menghubungi Anda untuk koordinasi, diskusi teknis, dan peninjauan lokasi.' },
    { num: '03', title: 'Perjanjian Kerja Sama', desc: 'Penandatanganan nota kesepakatan (PKS) resmi sesuai regulasi perhutanan sosial.' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const inquiries: PartnershipInquiry[] = JSON.parse(localStorage.getItem('kth_partnerships') || '[]');
    inquiries.push({
      id: Date.now().toString(),
      ...formData,
      date: new Date().toLocaleDateString(),
      status: 'Baru'
    });
    localStorage.setItem('kth_partnerships', JSON.stringify(inquiries));
  };

  return (
    <div className="space-y-20 pb-24 overflow-hidden">
      
      {/* Page Header */}
      <section className="bg-[#0F4D32] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80" alt="Hutan" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 animate-fade-in-up">
          <span className="text-[#F9CE12] text-xs font-bold tracking-widest uppercase">Kemitraan & Kontak</span>
          <h1 className="font-['Lora'] font-bold text-3xl sm:text-[48px]">
            Mari Berkolaborasi untuk Kelestarian & Kemakmuran
          </h1>
          <p className="text-gray-200 text-lg max-w-2xl font-light">
            Kami terbuka untuk kerja sama strategis bersama instansi pemerintah, swasta (CSR), akademisi, dan investor yang peduli lingkungan.
          </p>
        </div>
      </section>

      {/* Bentuk Kerja Sama */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[#2E7D46] text-xs font-bold tracking-wider uppercase">Peluang Sinergi</span>
          <h2 className="font-['Lora'] font-bold text-3xl sm:text-[40px] text-[#0F4D32]">
            Bentuk Kerja Sama yang Tersedia
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {collaborationTypes.map((item, idx) => (
            <RevealOnScroll key={idx} delay={idx * 100} className="h-full">
              <div className="modern-card p-8 space-y-4 h-full">
                <div className="w-12 h-12 rounded-[12px] bg-[#0F4D32]/10 text-[#0F4D32] flex items-center justify-center font-bold">
                  <Handshake className="w-6 h-6 text-[#2E7D46]" />
                </div>
                <h3 className="font-['Lora'] font-bold text-xl text-[#0F4D32]">{item.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed font-light">{item.desc}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Alur Kemitraan */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="bg-[#F4F8F0] border border-gray-200 rounded-[24px] p-8 sm:p-14 space-y-10 shadow-sm">
            <div className="text-center max-w-xl mx-auto space-y-3">
              <span className="text-[#2E7D46] text-xs font-bold tracking-widest uppercase">Prosedur Mudah</span>
              <h2 className="font-['Lora'] font-bold text-3xl sm:text-[40px] text-[#0F4D32]">
                Alur Pengajuan Kemitraan
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {steps.map((s, idx) => (
                <div key={idx} className="bg-white p-8 rounded-[16px] border border-gray-200 shadow-sm space-y-4">
                  <span className="font-['Lora'] font-bold text-4xl text-[#F59E2A] block">{s.num}</span>
                  <h3 className="font-['Lora'] font-bold text-xl text-[#0F4D32]">{s.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-light">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* Form & Contact Info Grid */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Formulir */}
        <RevealOnScroll className="lg:col-span-7 h-full">
          <div className="modern-card p-8 sm:p-12 space-y-8 h-full flex flex-col justify-between">
            <div className="border-b border-gray-100 pb-5">
              <h3 className="font-['Lora'] font-bold text-2xl sm:text-3xl text-[#0F4D32]">Formulir Pengajuan Kerja Sama</h3>
              <p className="text-xs text-gray-500 font-light mt-1">Isi data instansi dan rencana kerja sama Anda.</p>
            </div>

            {submitted ? (
              <div className="bg-[#F4F8F0] border-2 border-[#2E7D46] p-10 rounded-[20px] text-center space-y-5 shadow-sm">
                <div className="w-20 h-20 rounded-full bg-[#2E7D46] text-white flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-['Lora'] font-bold text-3xl text-[#0F4D32]">Pengajuan Berhasil Terkirim!</h3>
                <p className="text-gray-700 text-base max-w-md mx-auto font-light">
                  Terima kasih, <strong>{formData.name}</strong> dari <strong>{formData.institution}</strong>. Pengurus KTH akan segera meninjau dan menghubungi Anda melalui WhatsApp ({formData.phone}).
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0F4D32]">Nama Lengkap / PIC *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Contoh: Andi Pratama"
                      className="w-full px-5 py-3.5 rounded-[12px] border border-gray-300 focus:outline-none focus:border-[#0F4D32] text-sm bg-gray-50/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0F4D32]">Nama Instansi / Perusahaan *</label>
                    <input
                      type="text"
                      required
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                      placeholder="Contoh: PT. Lestari Alam Indonesia"
                      className="w-full px-5 py-3.5 rounded-[12px] border border-gray-300 focus:outline-none focus:border-[#0F4D32] text-sm bg-gray-50/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0F4D32]">Jenis Kerja Sama *</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-5 py-3.5 rounded-[12px] border border-gray-300 focus:outline-none focus:border-[#0F4D32] text-sm bg-white shadow-xs"
                    >
                      <option value="Kerja Sama Ekowisata">Kerja Sama Ekowisata</option>
                      <option value="Program CSR & Reboisasi">Program CSR & Reboisasi</option>
                      <option value="Riset & Penelitian">Riset & Penelitian</option>
                      <option value="Investasi Hasil Hutan">Investasi Hasil Hutan</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0F4D32]">Nomor WhatsApp Aktif *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Contoh: 081234567890"
                      className="w-full px-5 py-3.5 rounded-[12px] border border-gray-300 focus:outline-none focus:border-[#0F4D32] text-sm bg-gray-50/50"
                    />
                  </div>

                  <div className="space-y-2 sm:col-span-2">
                    <label className="text-sm font-bold text-[#0F4D32]">Email Resmi (Opsional)</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Contoh: email@instansi.co.id"
                      className="w-full px-5 py-3.5 rounded-[12px] border border-gray-300 focus:outline-none focus:border-[#0F4D32] text-sm bg-gray-50/50"
                    />
                  </div>

                  <div className="space-y-2 sm:col-span-2">
                    <label className="text-sm font-bold text-[#0F4D32]">Pesan / Rencana Kolaborasi *</label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Jelaskan secara singkat maksud dan rencana kerja sama..."
                      className="w-full px-5 py-3.5 rounded-[12px] border border-gray-300 focus:outline-none focus:border-[#0F4D32] text-sm bg-gray-50/50"
                    ></textarea>
                  </div>

                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="bg-[#F9CE12] text-[#17261D] hover:bg-[#e0b70e] font-bold px-8 py-4 rounded-[12px] text-base shadow-lg transition-all hover:scale-105 flex items-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    <span>Kirim Pengajuan Kerja Sama</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </RevealOnScroll>

        {/* Kontak Resmi & Peta */}
        <RevealOnScroll delay={150} className="lg:col-span-5 space-y-8 h-full">
          
          <div className="bg-[#0F4D32] text-white rounded-[20px] p-8 sm:p-10 shadow-xl space-y-6">
            <h3 className="font-['Lora'] font-bold text-2xl">Kontak Resmi Sekretariat</h3>
            
            <ul className="space-y-4 text-sm text-gray-200 font-light">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F9CE12] shrink-0 mt-0.5" />
                <span>Desa Patengan, Kecamatan Rancabali, Kabupaten Bandung, Jawa Barat 40973</span>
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

            <div className="pt-5 border-t border-[#2E7D46] text-xs text-gray-300 font-light">
              Jam Operasional Sekretariat: Senin - Jumat (08.00 - 16.00 WIB)
            </div>
          </div>

          <div className="modern-card p-8 space-y-4">
            <h4 className="font-['Lora'] font-bold text-xl text-[#0F4D32]">Lokasi Wilayah Kelola</h4>
            <div className="aspect-[16/9] rounded-[12px] overflow-hidden bg-gray-100 relative border border-gray-200 flex items-center justify-center text-gray-500 text-xs">
              <div className="absolute inset-0 bg-[#F4F8F0] flex flex-col items-center justify-center p-6 text-center space-y-3">
                <MapPin className="w-9 h-9 text-[#0F4D32]" />
                <span className="font-bold text-[#0F4D32] text-sm">Kawasan Hutan Desa Patengan, Rancabali</span>
                <span className="text-gray-600 font-light">Kabupaten Bandung, Jawa Barat (±276 Ha)</span>
              </div>
            </div>
          </div>

        </RevealOnScroll>

      </section>

    </div>
  );
};
