import React from 'react';
import { Coffee } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-zinc-950 text-white border-t border-amber-900/10 pt-16 pb-8 relative overflow-hidden">
      
      {/* Decorative Blur */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: Brand & Slogan */}
          <div className="space-y-4">
            <button
              onClick={() => scrollToSection('hero')}
              className="flex items-center space-x-2 group cursor-pointer text-left focus:outline-none"
            >
              <div className="p-2 bg-amber-500/10 rounded-xl border border-amber-500/25">
                <Coffee className="h-5 w-5 text-amber-400" />
              </div>
              <div>
                <span className="block text-base font-bold tracking-wider text-white font-serif">
                  D'NINGRAT
                </span>
                <span className="block text-[9px] tracking-widest text-amber-400 uppercase font-semibold">
                  Coffee Kandangan
                </span>
              </div>
            </button>
            
            <p className="text-xs text-amber-100/50 leading-relaxed">
              Oase nongkrong paling estetik dan modern di Kandangan, Hulu Sungai Selatan. Kami menyatukan tradisi racikan premium dengan kenyamanan modern WFC & santai keluarga.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-4">Tautan Cepat</h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-amber-100/60">
              {[
                { label: 'Beranda', id: 'hero' },
                { label: 'Tentang Kami', id: 'about' },
                { label: 'Cari Kopi Ideal', id: 'quiz' },
                { label: 'Menu Catalog', id: 'menu' },
                { label: 'Seduh Virtual', id: 'brewer' },
                { label: 'Reservasi', id: 'reservation' },
                { label: 'Ulasan', id: 'reviews' },
                { label: 'Lokasi & Rute', id: 'location' }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="hover:text-amber-400 text-left transition-colors cursor-pointer focus:outline-none"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Fasilitas */}
          <div>
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-4">Fasilitas Unggulan</h4>
            <ul className="space-y-2 text-xs text-amber-100/55">
              <li>💻 WiFi Kecepatan 100 Mbps (WFC Ready)</li>
              <li>❄️ Ruang AC Indoor Bebas Asap Rokok</li>
              <li>🌿 Area Glasshouse Garden Sejuk</li>
              <li>🕌 Musholla Bersih & Perlengkapan Sholat</li>
              <li>🚗 Lahan Parkir Luas & Aman</li>
            </ul>
          </div>

          {/* Column 4: Payment Methods */}
          <div>
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-4">Metode Pembayaran</h4>
            <p className="text-xs text-amber-100/50 leading-relaxed mb-3">
              Kami menerima berbagai jenis pembayaran untuk kemudahan transaksi Anda:
            </p>
            <div className="flex flex-wrap gap-2 text-[10px] font-bold">
              <span className="bg-zinc-900 border border-zinc-800 text-amber-400 px-2.5 py-1 rounded">QRIS MANDIRI / BCA</span>
              <span className="bg-zinc-900 border border-zinc-800 text-amber-400 px-2.5 py-1 rounded">BRI / BNI</span>
              <span className="bg-zinc-900 border border-zinc-800 text-amber-400 px-2.5 py-1 rounded">TUNAI (CASH)</span>
              <span className="bg-zinc-900 border border-zinc-800 text-amber-400 px-2.5 py-1 rounded">SHOPEEPAY / OVO</span>
            </div>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="border-t border-zinc-900 pt-8 mt-12 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500">
          <p>© 2026 D'Ningrat Coffee Kandangan. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            Didesain Estetik & Terkini untuk Banua • Kandangan, Kalimantan Selatan
          </p>
        </div>

      </div>
    </footer>
  );
};
