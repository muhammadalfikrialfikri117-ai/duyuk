import React from 'react';
import { Star, MapPin, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

interface HeroProps {
  onExploreMenu: () => void;
  onBookTable: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreMenu, onBookTable }) => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero.jpg"
          alt="D'Ningrat Coffee Interior"
          className="w-full h-full object-cover object-center scale-105 animate-[pulse_10s_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-amber-950/70 via-amber-950/80 to-amber-950/95" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-amber-950/50 to-amber-950/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        {/* Rating Badge */}
        <div className="inline-flex items-center space-x-2 bg-amber-500/10 backdrop-blur-md px-4 py-2 rounded-full border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-medium mb-6 animate-fade-in">
          <Star className="h-4 w-4 fill-amber-400 text-amber-400 animate-spin-slow" />
          <span>4.7 (162 Ulasan Terverifikasi)</span>
          <span className="text-amber-500/60">•</span>
          <span>Rp 25k–50k</span>
          <span className="text-amber-500/60">•</span>
          <span className="bg-amber-500 text-amber-950 text-[10px] px-2 py-0.5 rounded font-bold uppercase">
            Kedai Kopi Premium
          </span>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold font-serif text-white tracking-tight leading-tight mb-6">
          Nikmati Cita Rasa <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500">
            Ningrat Selera Nusantara
          </span>
        </h1>

        {/* Description */}
        <p className="max-w-2xl mx-auto text-amber-100/80 text-base sm:text-xl leading-relaxed mb-10">
          Tempat nongkrong paling estetik di Kandangan, Hulu Sungai Selatan. Hadir dengan biji kopi pilihan nusantara, suasana modern-vintage yang nyaman, ruang indoor ber-AC, dan area semi-outdoor sejuk.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={onExploreMenu}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-amber-950 font-bold px-8 py-4 rounded-2xl shadow-xl shadow-amber-500/20 hover:shadow-amber-500/40 hover:-translate-y-0.5 transition-all text-base cursor-pointer"
          >
            <span>Jelajahi Menu Terkini</span>
            <ArrowRight className="h-5 w-5" />
          </button>

          <button
            onClick={onBookTable}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-amber-950/40 hover:bg-amber-950/80 text-amber-100 hover:text-white border border-amber-500/30 px-8 py-4 rounded-2xl hover:border-amber-400 transition-all text-base cursor-pointer"
          >
            <span>Reservasi Meja Estetik</span>
          </button>
        </div>

        {/* Quick Highlights / Services */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto border-t border-amber-900/40 pt-10 text-left">
          <div className="flex items-start space-x-3 p-3 rounded-xl bg-amber-900/10 border border-amber-900/20 backdrop-blur-sm">
            <div className="p-2 bg-amber-500/15 rounded-lg text-amber-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-white text-xs sm:text-sm font-semibold">Makan di Tempat</h4>
              <p className="text-amber-300/60 text-[10px] sm:text-xs">Dine-in aesthetic</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 rounded-xl bg-amber-900/10 border border-amber-900/20 backdrop-blur-sm">
            <div className="p-2 bg-amber-500/15 rounded-lg text-amber-400">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-white text-xs sm:text-sm font-semibold">Bawa Pulang</h4>
              <p className="text-amber-300/60 text-[10px] sm:text-xs">Takeaway higienis</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 rounded-xl bg-amber-900/10 border border-amber-900/20 backdrop-blur-sm">
            <div className="p-2 bg-amber-500/15 rounded-lg text-amber-400">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-white text-xs sm:text-sm font-semibold">Jl. Rahmah Bahran</h4>
              <p className="text-amber-300/60 text-[10px] sm:text-xs">Kandangan Barat, HSS</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 rounded-xl bg-amber-900/10 border border-amber-900/20 backdrop-blur-sm">
            <div className="p-2 bg-amber-500/15 rounded-lg text-amber-400">
              <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
            </div>
            <div>
              <h4 className="text-white text-xs sm:text-sm font-semibold">Rating 4.7 / 5.0</h4>
              <p className="text-amber-300/60 text-[10px] sm:text-xs">162+ Ulasan Google</p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Wave/Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-amber-950 to-transparent pointer-events-none" />
    </section>
  );
};
