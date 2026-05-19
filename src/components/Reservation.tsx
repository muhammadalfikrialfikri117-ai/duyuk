import React, { useState } from 'react';
import { Calendar, Armchair, Send, Check } from 'lucide-react';

interface Table {
  id: number;
  name: string;
  seats: number;
  status: 'available' | 'occupied';
  area: 'indoor' | 'semi-outdoor' | 'garden';
}

export const Reservation: React.FC = () => {
  const [selectedArea, setSelectedArea] = useState<'indoor' | 'semi-outdoor' | 'garden'>('indoor');
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [date, setDate] = useState<string>('');
  const [timeSlot, setTimeSlot] = useState<string>('16:00 - 18:00');
  const [guestName, setGuestName] = useState<string>('');
  const [guestCount, setGuestCount] = useState<number>(2);
  const [isReserved, setIsReserved] = useState<boolean>(false);

  // Mock tables database
  const tables: Table[] = [
    // Indoor (AC Room)
    { id: 1, name: 'Meja A1', seats: 2, status: 'available', area: 'indoor' },
    { id: 2, name: 'Meja A2', seats: 4, status: 'occupied', area: 'indoor' },
    { id: 3, name: 'Meja A3', seats: 2, status: 'available', area: 'indoor' },
    { id: 4, name: 'Meja A4', seats: 6, status: 'available', area: 'indoor' },
    
    // Semi-Outdoor (Acoustic Stage & Balcony)
    { id: 5, name: 'Meja B1', seats: 4, status: 'available', area: 'semi-outdoor' },
    { id: 6, name: 'Meja B2', seats: 2, status: 'available', area: 'semi-outdoor' },
    { id: 7, name: 'Meja B3', seats: 4, status: 'occupied', area: 'semi-outdoor' },
    { id: 8, name: 'Meja B4', seats: 8, status: 'available', area: 'semi-outdoor' },
    
    // Glasshouse Garden (Tropical Plants)
    { id: 9, name: 'Meja C1', seats: 2, status: 'occupied', area: 'garden' },
    { id: 10, name: 'Meja C2', seats: 2, status: 'available', area: 'garden' },
    { id: 11, name: 'Meja C3', seats: 4, status: 'available', area: 'garden' },
    { id: 12, name: 'Meja C4', seats: 4, status: 'available', area: 'garden' },
  ];

  const currentTables = tables.filter((t) => t.area === selectedArea);

  const handleSelectTable = (table: Table) => {
    if (table.status === 'occupied') return;
    setSelectedTable(table.id === selectedTable ? null : table.id);
  };

  const handleBookTable = () => {
    if (!guestName.trim()) {
      alert('Mohon masukkan nama lengkap Anda.');
      return;
    }
    if (!date) {
      alert('Mohon pilih tanggal reservasi.');
      return;
    }
    if (!selectedTable) {
      alert('Mohon pilih meja yang ingin Anda pesan.');
      return;
    }

    const tableObj = tables.find((t) => t.id === selectedTable);
    const areaName = selectedArea === 'indoor' ? 'AC Indoor Room' : selectedArea === 'semi-outdoor' ? 'Cozy Semi-Outdoor' : 'Glasshouse Garden';

    let message = `*TIKET RESERVASI MEJA D'NINGRAT COFFEE*\n`;
    message += `Saya ingin melakukan reservasi meja dengan detail berikut:\n\n`;
    message += `• Nama Pemesan: *${guestName}*\n`;
    message += `• Tanggal: *${date}*\n`;
    message += `• Slot Waktu: *${timeSlot}*\n`;
    message += `• Area Cafe: *${areaName}*\n`;
    message += `• Nomor Meja: *${tableObj?.name}* (${tableObj?.seats} kursi)\n`;
    message += `• Jumlah Tamu: *${guestCount} Orang*\n\n`;
    message += `Mohon konfirmasi ketersediaan meja ini. Terima kasih!`;

    const encodedText = encodeURIComponent(message);
    const waNumber = "6282255743455"; 
    window.open(`https://wa.me/${waNumber}?text=${encodedText}`, '_blank');
    setIsReserved(true);
  };

  return (
    <section id="reservation" className="py-24 bg-zinc-950 text-white relative">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-radial-gradient from-amber-950/20 via-transparent to-transparent opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-widest text-amber-400 uppercase block mb-2">
            Online Booking System
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white">
            Reservasi Meja Estetik
          </h2>
          <p className="mt-3 text-amber-100/60 max-w-lg mx-auto text-sm sm:text-base">
            Amankan meja favoritmu sebelum berkunjung. Pilih area santai, tanggal, dan meja spesifik secara online.
          </p>
          <div className="w-12 h-1 bg-amber-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Form inputs (5 cols) */}
          <div className="lg:col-span-5 bg-zinc-900 border border-amber-900/20 rounded-3xl p-6 sm:p-8 space-y-5">
            <h3 className="text-lg font-bold font-serif text-white border-b border-zinc-800 pb-3 flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-amber-400" />
              <span>Detail Kunjungan</span>
            </h3>

            {/* Guest Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">
                Nama Lengkap
              </label>
              <input
                type="text"
                placeholder="Contoh: Muhammad Rafli"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-4 py-3 text-xs text-amber-100 placeholder-zinc-650 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            {/* Guest Count & Date */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">
                  Jumlah Tamu
                </label>
                <div className="flex items-center bg-zinc-950 border border-zinc-850 rounded-xl p-1.5">
                  <button
                    onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
                    className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center text-xs font-bold hover:bg-zinc-850 transition-colors"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center text-xs font-bold text-amber-100">
                    {guestCount} Pax
                  </span>
                  <button
                    onClick={() => setGuestCount(Math.min(10, guestCount + 1))}
                    className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center text-xs font-bold hover:bg-zinc-850 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">
                  Pilih Tanggal
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3 py-2.5 text-xs text-amber-100 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
            </div>

            {/* Time Slots */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">
                Pilih Jam Kunjungan
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  '10:00 - 12:00',
                  '13:00 - 15:00',
                  '16:00 - 18:00',
                  '19:00 - 22:00'
                ].map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setTimeSlot(slot)}
                    className={`py-2.5 rounded-xl text-[11px] font-semibold border transition-all text-center focus:outline-none cursor-pointer ${
                      timeSlot === slot
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500'
                        : 'bg-zinc-950 text-zinc-400 border-zinc-850 hover:border-zinc-700'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Summary */}
            <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-850 space-y-2 text-xs text-amber-200/60">
              <div className="flex justify-between">
                <span>Area Terpilih:</span>
                <span className="text-white font-semibold uppercase tracking-wider text-[10px]">
                  {selectedArea === 'indoor' ? 'AC Indoor Room' : selectedArea === 'semi-outdoor' ? 'Cozy Semi-Outdoor' : 'Glasshouse Garden'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Meja Terpilih:</span>
                <span className="text-amber-400 font-bold">
                  {selectedTable ? tables.find(t => t.id === selectedTable)?.name : 'Belum memilih'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Kapasitas Meja:</span>
                <span className="text-white font-semibold">
                  {selectedTable ? `${tables.find(t => t.id === selectedTable)?.seats} Kursi` : '-'}
                </span>
              </div>
            </div>

            {/* Book CTA */}
            <button
              onClick={handleBookTable}
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-amber-950 font-bold py-3.5 rounded-xl shadow-lg shadow-amber-500/10 transition-all cursor-pointer focus:outline-none text-sm"
            >
              <Send className="h-4 w-4" />
              <span>Kirim Booking via WhatsApp</span>
            </button>

            {isReserved && (
              <div className="flex items-center space-x-2 text-emerald-400 justify-center bg-emerald-950/20 border border-emerald-950 p-3 rounded-xl animate-fade-in text-xs">
                <Check className="h-4.5 w-4.5" />
                <span>Permintaan booking Anda telah diteruskan!</span>
              </div>
            )}
          </div>

          {/* Seat Map Selector (7 cols) */}
          <div className="lg:col-span-7 bg-zinc-900 border border-amber-900/20 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Area Selector Tabs */}
              <div className="flex justify-between items-center border-b border-zinc-800 pb-4 mb-6">
                <h3 className="text-sm font-bold text-amber-400 uppercase tracking-widest flex items-center space-x-1.5">
                  <Armchair className="h-4.5 w-4.5" />
                  <span>Denah Meja Cafe</span>
                </h3>
                
                <div className="flex bg-zinc-950 p-1 rounded-xl border border-zinc-850">
                  {(['indoor', 'semi-outdoor', 'garden'] as const).map((a) => (
                    <button
                      key={a}
                      onClick={() => {
                        setSelectedArea(a);
                        setSelectedTable(null); // Reset table selection
                      }}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all cursor-pointer ${
                        selectedArea === a
                          ? 'bg-amber-500 text-amber-950'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {a === 'indoor' ? 'Indoor AC' : a === 'semi-outdoor' ? 'Semi-Out' : 'Garden'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Floor Plan Map Grid */}
              <div className="bg-zinc-950 rounded-2xl p-6 border border-zinc-850 relative mb-6">
                {/* Visual Stage / Bar indicator */}
                <div className="w-full bg-zinc-900/80 border border-zinc-800 text-[10px] text-zinc-500 uppercase tracking-widest text-center py-2.5 rounded-lg mb-8 font-bold">
                  {selectedArea === 'indoor' && '☕ Barista Bar / Kasir'}
                  {selectedArea === 'semi-outdoor' && '🎸 Panggung Musik Akustik'}
                  {selectedArea === 'garden' && '🌿 Kolam Pancuran & Taman'}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {currentTables.map((table) => {
                    const isSelected = selectedTable === table.id;
                    const isOccupied = table.status === 'occupied';

                    return (
                      <button
                        key={table.id}
                        onClick={() => handleSelectTable(table)}
                        className={`aspect-square rounded-2xl border-2 flex flex-col items-center justify-center p-3 transition-all relative cursor-pointer ${
                          isOccupied
                            ? 'bg-zinc-900 border-zinc-850 text-zinc-700 cursor-not-allowed'
                            : isSelected
                            ? 'bg-amber-500/10 border-amber-400 text-amber-400 shadow-lg shadow-amber-500/5'
                            : 'bg-zinc-900/60 border-zinc-800 text-zinc-300 hover:border-amber-500/30'
                        }`}
                        disabled={isOccupied}
                      >
                        <Armchair className={`h-6 w-6 mb-1 ${
                          isOccupied ? 'text-zinc-800' : isSelected ? 'text-amber-400' : 'text-zinc-400'
                        }`} />
                        <span className="text-xs font-bold block">{table.name}</span>
                        <span className="text-[9px] opacity-60 block mt-0.5">{table.seats} Seats</span>

                        {/* Status Dot indicator */}
                        <span className={`absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full ${
                          isOccupied ? 'bg-zinc-800' : isSelected ? 'bg-amber-400 animate-ping' : 'bg-emerald-500'
                        }`} />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Legend Map guide */}
            <div className="flex flex-wrap gap-4 items-center justify-center border-t border-zinc-850 pt-4 text-[10px] uppercase font-bold text-zinc-500">
              <div className="flex items-center space-x-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>Tersedia (Ready)</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <span>Terpilih (Selected)</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="h-2 w-2 rounded-full bg-zinc-800" />
                <span>Terisi (Occupied)</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
