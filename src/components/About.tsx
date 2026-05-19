import React from 'react';
import { Wifi, Award, Disc, Sun, Compass, ShieldCheck } from 'lucide-react';

export const About: React.FC = () => {
  const facilities = [
    {
      icon: <Wifi className="h-6 w-6 text-amber-400" />,
      title: "WiFi Super Kencang (WFC-Ready)",
      description: "Kecepatan tinggi hingga 100 Mbps, colokan listrik di setiap meja. Ideal untuk WFC (Work From Cafe) atau nugas santai."
    },
    {
      icon: <Award className="h-6 w-6 text-amber-400" />,
      title: "Biji Kopi Kurasi & Lokal",
      description: "Menyajikan kopi lokal Kalimantan (Arabika Aranio Pegunungan Meratus) serta biji specialty nusantara pilihan teratas."
    },
    {
      icon: <Disc className="h-6 w-6 text-amber-400" />,
      title: "Musik Akustik Mingguan",
      description: "Malam akhir pekan terasa makin hangat dengan lantunan musik akustik lokal yang santai dan menghibur."
    },
    {
      icon: <Sun className="h-6 w-6 text-amber-400" />,
      title: "Spot Foto Estetik & Instagramable",
      description: "Konsep arsitektur industrial-vintage modern berpadu tanaman hias asri, cocok untuk melengkapi feed media sosialmu."
    },
    {
      icon: <Compass className="h-6 w-6 text-amber-400" />,
      title: "Area AC & Semi-Outdoor Garden",
      description: "Tersedia ruangan ber-AC dingin bebas asap rokok dan area taman luar ruangan yang asri berangin sepoi-sepoi."
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-amber-400" />,
      title: "Fasilitas Musholla & Parkir Luas",
      description: "Musholla bersih yang nyaman untuk ibadah sholat tepat waktu, serta area parkir aman untuk kendaraan roda 2 dan roda 4."
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-amber-950 to-zinc-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold tracking-widest text-amber-400 uppercase mb-2">Tentang Kami</h2>
          <h3 className="text-3xl sm:text-4xl font-bold font-serif">
            Cita Rasa Ningrat di Jantung Kota Kandangan
          </h3>
          <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Narrative & Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          {/* Narrative Text */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-lg text-amber-100/90 leading-relaxed font-light">
              Lahir dari kecintaan akan kopi nusantara dan keinginan menghadirkan ruang sosial yang estetik di Hulu Sungai Selatan, <span className="font-semibold text-amber-400">D'Ningrat Coffee Kandangan</span> menjadi oase bagi para penikmat kopi sejati maupun pencari ketenangan produktif.
            </p>
            <p className="text-base text-amber-100/70 leading-relaxed">
              Nama "Ningrat" mencerminkan standar pelayanan dan kualitas penyajian kami yang tinggi layaknya keluarga kerajaan. Mulai dari pemilihan biji kopi mentah (green beans) yang di-roast secara presisi, pemilihan susu segar bermutu tinggi, hingga pembuatan sirup rasa buatan rumah secara alami tanpa bahan pengawet.
            </p>
            <p className="text-base text-amber-100/70 leading-relaxed">
              Terletak strategis di Jalan Rahmah Bahran, Kandangan Barat, kami menawarkan suasana santai yang hangat, menyatukan kearifan lokal Banua dengan estetika modern masa kini.
            </p>
            
            <div className="pt-4 flex flex-wrap gap-4">
              <div className="bg-amber-900/20 border border-amber-500/20 rounded-2xl px-5 py-4 text-center flex-1 min-w-[140px]">
                <span className="block text-3xl font-bold text-amber-400 font-serif">4.7</span>
                <span className="text-xs text-amber-200/60 uppercase tracking-widest">Rating Google</span>
              </div>
              <div className="bg-amber-900/20 border border-amber-500/20 rounded-2xl px-5 py-4 text-center flex-1 min-w-[140px]">
                <span className="block text-3xl font-bold text-amber-400 font-serif">162+</span>
                <span className="text-xs text-amber-200/60 uppercase tracking-widest">Ulasan Pengunjung</span>
              </div>
              <div className="bg-amber-900/20 border border-amber-500/20 rounded-2xl px-5 py-4 text-center flex-1 min-w-[140px]">
                <span className="block text-3xl font-bold text-amber-400 font-serif">Rp25k+</span>
                <span className="text-xs text-amber-200/60 uppercase tracking-widest">Mulai Dari</span>
              </div>
            </div>
          </div>

          {/* Large Visual Frame */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition duration-1000" />
            <div className="relative bg-zinc-900 border border-amber-500/20 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=600"
                alt="Perfect Latte Pour"
                className="w-full h-80 object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="p-6 bg-gradient-to-t from-zinc-950 via-zinc-900 to-transparent">
                <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider block mb-1">
                  Kualitas Tanpa Kompromi
                </span>
                <h4 className="text-xl font-bold font-serif mb-2 text-white">
                  Setiap Cangkir Adalah Karya Seni
                </h4>
                <p className="text-sm text-amber-100/60">
                  Barista kami dilatih khusus untuk meracik espresso dengan ekstraksi sempurna dan susu bersuhu tepat untuk menghasilkan tekstur manis alami.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Facilities Grid */}
        <div className="mt-16 border-t border-amber-900/20 pt-16">
          <h4 className="text-2xl font-bold font-serif text-center mb-12">
            Mengapa Memilih Nongkrong di D'Ningrat?
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <div 
                key={index} 
                className="p-6 rounded-2xl bg-gradient-to-br from-zinc-900/50 to-amber-950/20 border border-amber-900/20 hover:border-amber-500/30 transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="p-3 bg-amber-500/10 rounded-xl w-fit mb-4 group-hover:bg-amber-500/20 transition-all">
                  {facility.icon}
                </div>
                <h5 className="text-lg font-semibold text-white mb-2 group-hover:text-amber-400 transition-colors">
                  {facility.title}
                </h5>
                <p className="text-sm text-amber-100/60 leading-relaxed">
                  {facility.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
