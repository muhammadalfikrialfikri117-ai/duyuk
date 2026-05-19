import React, { useEffect, useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  ExternalLink,
  HelpCircle,
  Navigation,
  Edit,
  Save,
  Link as LinkIcon
} from 'lucide-react';
import { StoreInfo } from '../data/storeInfo';

const InstagramIcon: React.FC = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

interface LocationProps {
  storeInfo: StoreInfo;
  isAdmin: boolean;
  onUpdateStoreInfo: (info: StoreInfo) => void;
}

export const Location: React.FC<LocationProps> = ({ storeInfo, isAdmin, onUpdateStoreInfo }) => {
  const [isOpenNow, setIsOpenNow] = useState<boolean>(true);
  const [currentHourText, setCurrentHourText] = useState<string>('');
  const [isEditOpen, setIsEditOpen] = useState(false);

  const [address, setAddress] = useState(storeInfo.address);
  const [mapsQuery, setMapsQuery] = useState(storeInfo.mapsQuery);
  const [whatsapp, setWhatsapp] = useState(storeInfo.whatsapp);
  const [email, setEmail] = useState(storeInfo.email);
  const [instagram, setInstagram] = useState(storeInfo.instagram);

  useEffect(() => {
    setAddress(storeInfo.address);
    setMapsQuery(storeInfo.mapsQuery);
    setWhatsapp(storeInfo.whatsapp);
    setEmail(storeInfo.email);
    setInstagram(storeInfo.instagram);
  }, [storeInfo]);

  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      const currentHour = now.getHours();

      if (currentHour >= 10 && currentHour < 23) {
        setIsOpenNow(true);
      } else {
        setIsOpenNow(false);
      }

      const formattedHour = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
      setCurrentHourText(formattedHour);
    };

    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleOpenGoogleMaps = () => {
    const query = encodeURIComponent(mapsQuery || storeInfo.address);
    const searchUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;
    window.open(searchUrl, '_blank');
  };

  const normalizedWhatsApp = whatsapp.replace(/[^0-9]/g, '').replace(/^0/, '62');
  const instagramHandle = instagram.replace('@', '').trim();

  const handleSaveStoreInfo = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedInfo: StoreInfo = {
      address,
      mapsQuery,
      whatsapp,
      email,
      instagram
    };
    onUpdateStoreInfo(updatedInfo);
    setIsEditOpen(false);
  };

  return (
    <section id="location" className="py-24 bg-zinc-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-widest text-amber-400 uppercase block mb-2">
            Find Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white">Lokasi & Jam Operasional</h2>
          <p className="mt-3 text-amber-100/60 max-w-lg mx-auto text-sm sm:text-base">
            Kunjungi kami langsung untuk menikmati secangkir kehangatan di tempat yang estetik dan nyaman.
          </p>
          <div className="w-12 h-1 bg-amber-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="bg-zinc-900 border border-amber-900/25 rounded-3xl p-6 shadow-xl relative overflow-hidden">
              <div className={`absolute top-0 right-0 h-2 w-24 ${isOpenNow ? 'bg-emerald-500' : 'bg-rose-500'}`} />

              <div className="flex items-center space-x-3.5">
                <div className={`p-3 rounded-xl ${isOpenNow ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-bold text-white text-base">Status Cafe</h3>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        isOpenNow ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                      }`}
                    >
                      {isOpenNow ? 'Buka Sekarang' : 'Tutup Sekarang'}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-1">Jam Operasional: 10:00 - 23:00 WITA (Setiap Hari)</p>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Waktu Anda: {currentHourText} WITA/WIB</p>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900 border border-amber-900/20 rounded-3xl p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between shadow-xl">
              <div className="space-y-6">
                {isAdmin && (
                  <div className="flex justify-end">
                    <button
                      onClick={() => setIsEditOpen(true)}
                      className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-lg cursor-pointer"
                    >
                      <Edit className="h-4 w-4" />
                      <span>Edit Informasi Kontak</span>
                    </button>
                  </div>
                )}

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400 shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-amber-200 uppercase tracking-wider">Alamat Lengkap</h4>
                    <button
                      onClick={handleOpenGoogleMaps}
                      className="text-left text-xs text-amber-100/70 leading-relaxed mt-1 hover:text-amber-400 transition-colors underline underline-offset-4 decoration-amber-500/30 cursor-pointer"
                      title="Buka alamat di Google Maps"
                    >
                      {storeInfo.address}
                    </button>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400 shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-amber-200 uppercase tracking-wider">Hubungi Kami / WA</h4>
                    <a
                      href={`https://wa.me/${normalizedWhatsApp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-amber-100/70 leading-relaxed mt-1 hover:text-amber-400 transition-colors underline underline-offset-4 decoration-amber-500/30"
                    >
                      {storeInfo.whatsapp} (WhatsApp Pre-order & Reservasi)
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400 shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-amber-200 uppercase tracking-wider">Email Korespondensi</h4>
                    <a
                      href={`mailto:${storeInfo.email}`}
                      className="text-xs text-amber-100/70 leading-relaxed mt-1 hover:text-amber-400 transition-colors underline underline-offset-4 decoration-amber-500/30"
                    >
                      {storeInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400 shrink-0">
                    <InstagramIcon />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-amber-200 uppercase tracking-wider">Instagram Resmi</h4>
                    <a
                      href={`https://instagram.com/${instagramHandle}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-amber-100/70 leading-relaxed mt-1 hover:text-amber-400 transition-colors underline underline-offset-4 decoration-amber-500/30"
                    >
                      {storeInfo.instagram}
                    </a>
                  </div>
                </div>
              </div>

              <button
                onClick={handleOpenGoogleMaps}
                className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-amber-950 font-bold py-3.5 rounded-xl shadow-lg transition-all cursor-pointer mt-6 focus:outline-none text-xs"
              >
                <Navigation className="h-4.5 w-4.5" />
                <span>Petunjuk Rute (Google Maps)</span>
                <ExternalLink className="h-3 w-3" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-zinc-900 border border-amber-900/20 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl min-h-[400px]">
            <div>
              <div className="flex justify-between items-center border-b border-zinc-800 pb-4 mb-4">
                <h3 className="text-sm font-bold text-amber-400 uppercase tracking-widest flex items-center space-x-1.5">
                  <Navigation className="h-4.5 w-4.5" />
                  <span>Peta Interaktif Kandangan</span>
                </h3>
                <span className="text-[10px] text-zinc-500 font-bold">2D VECTOR SCANNER</span>
              </div>

              <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-4 relative aspect-[4/3] w-full overflow-hidden select-none">
                <div className="absolute top-1/2 left-0 right-0 h-1 bg-zinc-800 -translate-y-1/2 rotate-12" />
                <div className="absolute top-1/3 left-0 right-0 h-1 bg-zinc-800 -translate-y-1/2 -rotate-6" />
                <div className="absolute top-0 bottom-0 left-1/3 w-1 bg-zinc-800 -translate-x-1/2 rotate-45" />
                <div className="absolute top-0 bottom-0 left-2/3 w-1 bg-zinc-800 -translate-x-1/2 -rotate-12" />
                <div className="absolute bottom-6 left-0 right-0 h-1.5 bg-zinc-900" />

                <div
                  onClick={handleOpenGoogleMaps}
                  className="absolute bottom-12 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center group cursor-pointer"
                >
                  <div className="relative">
                    <span className="absolute -inset-1 bg-amber-500 rounded-full blur-sm opacity-50 animate-ping" />
                    <div className="relative p-2 bg-amber-500 text-amber-950 rounded-full border border-amber-400 shadow-lg group-hover:scale-110 transition-transform">
                      <MapPin className="h-5 w-5 fill-amber-950" />
                    </div>
                  </div>
                  <span className="mt-1.5 bg-zinc-950 text-white border border-amber-400 px-2 py-0.5 rounded text-[9px] font-extrabold uppercase shadow-lg tracking-wider">
                    D'Ningrat Coffee
                  </span>
                </div>

                <div className="absolute top-12 left-12 flex items-center space-x-1 bg-zinc-900/80 border border-zinc-800 px-2 py-0.5 rounded text-[8px] text-zinc-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Taman Kota L. Mangkurat</span>
                </div>

                <div className="absolute top-24 right-12 flex items-center space-x-1 bg-zinc-900/80 border border-zinc-800 px-2 py-0.5 rounded text-[8px] text-zinc-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                  <span>Pasar Kandangan</span>
                </div>

                <div className="absolute bottom-20 left-10 flex items-center space-x-1 bg-zinc-900/80 border border-zinc-800 px-2 py-0.5 rounded text-[8px] text-zinc-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  <span>Kantor Bupati HSS</span>
                </div>

                <div className="absolute bottom-3 right-3 flex flex-col items-center bg-zinc-900 border border-zinc-800 p-2 rounded-lg text-zinc-500">
                  <div className="text-[10px] font-bold">U</div>
                  <div className="h-4 w-0.5 bg-amber-500 my-0.5" />
                  <div className="text-[8px] font-semibold text-zinc-600">NORTH</div>
                </div>

                <div className="absolute top-3 right-3 text-[8px] font-mono text-zinc-600">LAT: -2.7758 / LON: 115.2344</div>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-[10px] text-zinc-500 bg-zinc-950 p-3.5 rounded-xl border border-zinc-850 mt-4 leading-relaxed">
              <HelpCircle className="h-4.5 w-4.5 text-amber-500 shrink-0" />
              <span>
                Lokasi kami berada di area Kandangan. Klik alamat lengkap atau tombol navigasi di atas untuk langsung membuka Google Maps dengan informasi yang telah diperbarui oleh admin.
              </span>
            </div>
          </div>
        </div>
      </div>

      {isEditOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-zinc-900 border border-emerald-500/25 rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-zinc-800 flex items-start justify-between bg-zinc-950/40">
              <div>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-1">Owner Portal</span>
                <h3 className="text-xl font-bold font-serif text-white">Edit Informasi Lokasi & Kontak</h3>
              </div>
              <button
                onClick={() => setIsEditOpen(false)}
                className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <ExternalLink className="h-4 w-4 rotate-45" />
              </button>
            </div>

            <form onSubmit={handleSaveStoreInfo} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">Alamat Lengkap</label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={3}
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl p-3 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-amber-200 uppercase tracking-wider flex items-center space-x-1">
                  <LinkIcon className="h-3.5 w-3.5" />
                  <span>Kata Kunci / Query Google Maps</span>
                </label>
                <input
                  type="text"
                  value={mapsQuery}
                  onChange={(e) => setMapsQuery(e.target.value)}
                  placeholder="Contoh: D'Ningrat Coffee Kandangan"
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3.5 py-2.5 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">Nomor WhatsApp</label>
                  <input
                    type="text"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+62 8xx-xxxx-xxxx"
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3.5 py-2.5 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@domain.com"
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3.5 py-2.5 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">Instagram Resmi</label>
                <input
                  type="text"
                  value={instagram}
                  onChange={(e) => setInstagram(e.target.value)}
                  placeholder="@nama_instagram"
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3.5 py-2.5 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              <div className="flex items-center space-x-3 pt-4 border-t border-zinc-850">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-lg transition-all text-xs cursor-pointer focus:outline-none"
                >
                  <Save className="h-4 w-4" />
                  <span>Simpan Perubahan</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditOpen(false)}
                  className="bg-zinc-850 hover:bg-zinc-800 text-zinc-400 font-semibold px-5 py-3 rounded-xl transition-all text-xs cursor-pointer focus:outline-none"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
