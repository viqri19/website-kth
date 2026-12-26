import React, { useState } from 'react';
import { PageId } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { AboutSejarah } from './pages/AboutSejarah';
import { AboutStruktur } from './pages/AboutStruktur';
import { AboutGrading } from './pages/AboutGrading';
import { AboutPersetujuan } from './pages/AboutPersetujuan';
import { AboutWilayah } from './pages/AboutWilayah';
import { AboutProgram } from './pages/AboutProgram';
import { AboutKups } from './pages/AboutKups';
import { Tourism } from './pages/Tourism';
import { Products } from './pages/Products';
import { Conservation } from './pages/Conservation';
import { Gallery } from './pages/Gallery';
import { Publication } from './pages/Publication';
import { Partnership } from './pages/Partnership';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'about-sejarah':
        return <AboutSejarah />;
      case 'about-struktur':
        return <AboutStruktur />;
      case 'about-grading':
        return <AboutGrading />;
      case 'about-persetujuan':
        return <AboutPersetujuan />;
      case 'about-wilayah':
        return <AboutWilayah />;
      case 'about-program':
        return <AboutProgram />;
      case 'about-kups':
        return <AboutKups />;
      case 'tourism':
        return <Tourism />;
      case 'products':
        return <Products />;
      case 'conservation':
        return <Conservation />;
      case 'gallery':
        return <Gallery />;
      case 'publication':
        return <Publication />;
      case 'partnership':
        return <Partnership />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8F0] text-[#17261D] font-['Plus_Jakarta_Sans',sans-serif]">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}
