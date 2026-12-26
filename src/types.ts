export type PageId = 
  | 'home'
  | 'about-sejarah'
  | 'about-struktur'
  | 'about-grading'
  | 'about-persetujuan'
  | 'about-wilayah'
  | 'about-program'
  | 'about-kups'
  | 'tourism'
  | 'products'
  | 'conservation'
  | 'gallery'
  | 'publication'
  | 'partnership';

export interface PetakData {
  id: string;
  name: string;
  area: string;
  areaNum: number;
  zone: 'Konservasi' | 'Jasa Lingkungan' | 'Agroforestri';
  description: string;
  units: string[];
}

export interface TourismSpot {
  id: string;
  name: string;
  category: 'berkemah' | 'pendakian' | 'outbound' | 'kuliner';
  partner: string;
  image: string;
  description: string;
  facilities: string[];
  priceRange: string;
  openHours: string;
  location: string;
  whatsapp: string;
}

export interface ForestProduct {
  id: string;
  name: string;
  category: 'Kopi' | 'Madu & Herbal' | 'Tanaman Obat' | 'Sayur & Buah';
  price: string;
  unit: string;
  image: string;
  description: string;
  farmerStory: string;
  ready: boolean;
}

export interface ActivityItem {
  id: string;
  date: string;
  title: string;
  category: 'Konservasi' | 'Wisata' | 'Pelatihan' | 'Budaya' | 'Kemitraan';
  summary: string;
  image: string;
  content: string;
}

export interface PartnershipInquiry {
  id: string;
  name: string;
  institution: string;
  type: string;
  phone: string;
  email: string;
  message: string;
  date: string;
  status: 'Baru' | 'Diproses' | 'Selesai';
}

export interface EducationVisitInquiry {
  id: string;
  name: string;
  institution: string;
  date: string;
  participants: number;
  purpose: string;
  phone: string;
  status: 'Baru' | 'Dikonfirmasi' | 'Selesai';
  submittedAt?: string;
}
