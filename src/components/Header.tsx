import React, { useState, useEffect } from 'react';
import { Coffee, ShoppingBag, Menu, X, Calendar, Lock, Unlock } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  activeSection: string;
  isAdmin: boolean;
  onAdminClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ cartCount, onCartClick, activeSection, isAdmin, onAdminClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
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

  const navLinks = [
    { label: 'Beranda', id: 'hero' },
    { label: 'Tentang', id: 'about' },
    { label: 'Cari Kopi Ideal', id: 'quiz' },
    { label: 'Menu', id: 'menu' },
    { label: 'Seduh Virtual', id: 'brewer' },
    { label: 'Reservasi', id: 'reservation' },
    { label: 'Ulasan', id: 'reviews' },
    { label: 'Lokasi', id: 'location' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-amber-950/80 backdrop-blur-md shadow-lg border-b border-amber-900/20 py-3'
          : 'bg-gradient-to-b from-amber-950/80 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center space-x-2 group cursor-pointer focus:outline-none"
          >
            <div className="p-2.5 bg-amber-500/10 rounded-xl border border-amber-500/20 group-hover:bg-amber-500/20 transition-all duration-300">
              <Coffee className="h-6 w-6 text-amber-400 group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <div className="text-left">
              <span className="block text-lg font-bold tracking-wider text-white font-serif leading-none">
                D'NINGRAT
              </span>
              <span className="block text-[10px] tracking-widest text-amber-400/90 uppercase font-semibold">
                Coffee Kandangan
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer focus:outline-none ${
                  activeSection === link.id
                    ? 'text-amber-400 bg-amber-500/10 font-semibold'
                    : 'text-amber-100/80 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            {/* Admin Portal Toggle */}
            <button
              onClick={onAdminClick}
              className={`p-2.5 rounded-xl transition-all focus:outline-none border cursor-pointer flex items-center space-x-1.5 text-xs font-bold ${
                isAdmin 
                  ? 'bg-emerald-600/20 border-emerald-500/50 text-emerald-400 hover:bg-emerald-600/35'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
              }`}
              title={isAdmin ? "Mode Admin Aktif - Klik untuk Logout" : "Masuk Mode Admin (Khusus Pemilik)"}
            >
              {isAdmin ? <Unlock className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
              <span className="hidden sm:inline">{isAdmin ? 'Admin' : 'Owner'}</span>
            </button>

            {/* Cart Trigger */}
            <button
              onClick={onCartClick}
              className="relative p-2.5 rounded-xl text-amber-100 hover:text-white hover:bg-white/5 transition-all focus:outline-none border border-amber-900/20 bg-amber-900/20 cursor-pointer"
              aria-label="Keranjang Belanja"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-[11px] font-bold text-amber-950 animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Quick Reservation Button */}
            <button
              onClick={() => scrollToSection('reservation')}
              className="hidden sm:flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-amber-950 font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:-translate-y-0.5 transition-all text-sm cursor-pointer"
            >
              <Calendar className="h-4 w-4" />
              <span>Reservasi Meja</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl text-amber-100 hover:text-white hover:bg-white/5 transition-all focus:outline-none border border-amber-900/20 bg-amber-900/20 cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-amber-950 border-b border-amber-900/40 shadow-xl overflow-hidden animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-1 bg-gradient-to-b from-amber-950 to-amber-900">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`block w-full text-left px-4 py-3 text-base font-medium rounded-xl transition-all ${
                  activeSection === link.id
                    ? 'text-amber-400 bg-amber-500/10 font-bold border-l-4 border-amber-500'
                    : 'text-amber-100/80 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onAdminClick();
              }}
              className={`w-full mt-3 flex items-center justify-center space-x-2 font-bold px-4 py-3.5 rounded-xl text-base ${
                isAdmin 
                  ? 'bg-emerald-600 text-white'
                  : 'bg-zinc-900 text-amber-200 border border-amber-500/20'
              }`}
            >
              {isAdmin ? <Unlock className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
              <span>{isAdmin ? 'Admin Mode (Klik Logout)' : 'Masuk Portal Owner (Admin)'}</span>
            </button>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                scrollToSection('reservation');
              }}
              className="w-full mt-4 flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 text-amber-950 font-bold px-4 py-3.5 rounded-xl shadow-lg text-base"
            >
              <Calendar className="h-5 w-5" />
              <span>Reservasi Meja Sekarang</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
