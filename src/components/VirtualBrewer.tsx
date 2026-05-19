import React, { useState, useEffect } from 'react';
import { Coffee, Flame, Clock, Sparkles, RefreshCw, AlertCircle, Award } from 'lucide-react';

interface BrewResult {
  title: string;
  rating: string;
  description: string;
  body: number; // 1-5
  acidity: number; // 1-5
  sweetness: number; // 1-5
  notes: string[];
}

export const VirtualBrewer: React.FC = () => {
  const [method, setMethod] = useState<'v60' | 'french' | 'syphon'>('v60');
  const [bean, setBean] = useState<'aranio' | 'toraja' | 'gayo'>('aranio');
  const [grindSize, setGrindSize] = useState<'fine' | 'medium' | 'coarse'>('medium');
  const [temp, setTemp] = useState<number>(92); // 80 - 100
  const [time, setTime] = useState<number>(2.5); // 1.0 - 4.5
  
  const [isBrewing, setIsBrewing] = useState<boolean>(false);
  const [brewStep, setBrewStep] = useState<number>(0);
  const [result, setResult] = useState<BrewResult | null>(null);

  const brewSteps = [
    { label: 'Memanaskan Server & Basahi Paper Filter', duration: 1500 },
    { label: 'Blooming Kopi (Mengeluarkan Gas Karbondioksida)', duration: 2000 },
    { label: 'Menuang Air Pertama (Ekstraksi Keasaman & Rasa Buah)', duration: 2000 },
    { label: 'Menuang Air Kedua (Ekstraksi Kemanisan & Body)', duration: 2000 },
    { label: 'Menunggu Drawdown Selesai...', duration: 1500 }
  ];

  const handleStartBrew = () => {
    setIsBrewing(true);
    setBrewStep(0);
    setResult(null);
  };

  useEffect(() => {
    if (!isBrewing) return;

    if (brewStep < brewSteps.length) {
      const timer = setTimeout(() => {
        setBrewStep((prev) => prev + 1);
      }, brewSteps[brewStep].duration);
      return () => clearTimeout(timer);
    } else {
      // Calculate extraction result
      setIsBrewing(false);
      calculateResult();
    }
  }, [isBrewing, brewStep]);

  const calculateResult = () => {
    // Decision logic based on inputs
    let extraction = 'ideal';
    let body = 3;
    let acidity = 3;
    let sweetness = 3;
    let notes: string[] = [];

    // Grind size vs Method compatibility
    if (method === 'v60' && grindSize === 'fine') {
      extraction = 'over';
    } else if (method === 'v60' && grindSize === 'coarse') {
      extraction = 'under';
    } else if (method === 'french' && grindSize === 'fine') {
      extraction = 'bitter';
    } else if (method === 'french' && grindSize === 'coarse') {
      extraction = 'ideal';
    } else if (method === 'syphon' && grindSize === 'medium') {
      extraction = 'ideal';
    }

    // Temperature impacts
    if (temp > 96) {
      extraction = extraction === 'under' ? 'ideal' : 'over';
    } else if (temp < 88) {
      extraction = extraction === 'over' ? 'ideal' : 'under';
    }

    // Time impacts
    if (time > 3.5) {
      extraction = 'over';
    } else if (time < 1.8) {
      extraction = 'under';
    }

    // Generate output details based on Beans and extraction result
    let title = '';
    let description = '';
    let rating = '';

    if (bean === 'aranio') {
      notes = ['Jeruk Nipis', 'Madu Hutan', 'Teh Hitam Ringan'];
      if (extraction === 'ideal') {
        title = 'Golden Cup: Arabica Aranio Sempurna';
        rating = '⭐ 5.0 (Ekstraksi Ideal)';
        description = 'Seduhan Anda sangat luar biasa! Keasaman jeruk nipis yang menyegarkan khas Pegunungan Meratus berpadu manis madu dengan tekstur teh melati yang bersih.';
        body = 2;
        acidity = 4;
        sweetness = 4;
      } else if (extraction === 'over' || extraction === 'bitter') {
        title = 'Over-Extracted Arabica Aranio';
        rating = '⭐ 3.5 (Terlalu Matang)';
        description = 'Kopi terasa agak pahit menyengat dan sepat. Hal ini disebabkan suhu air terlalu panas atau waktu seduh terlalu lama, sehingga merusak notes buah aranio yang sensitif.';
        body = 4;
        acidity = 2;
        sweetness = 1;
        notes = ['Abu Gosok', 'Pahit Kering', 'Sepat Kulit Jeruk'];
      } else {
        title = 'Under-Extracted Arabica Aranio';
        rating = '⭐ 3.2 (Kurang Ekstraksi)';
        description = 'Kopi terasa encer seperti air dan terlalu masam kecut tanpa rasa manis. Gunakan gilingan kopi yang sedikit lebih halus atau naikkan suhu air seduh Anda.';
        body = 1;
        acidity = 5;
        sweetness = 1;
        notes = ['Lemon Masam', 'Encer Air', 'Rumput Basah'];
      }
    } else if (bean === 'toraja') {
      notes = ['Cokelat Hitam', 'Rempah Cengkeh', 'Karamel'];
      if (extraction === 'ideal') {
        title = 'Golden Cup: Toraja Sapan Autentik';
        rating = '⭐ 5.0 (Ekstraksi Ideal)';
        description = 'Body kopi terasa tebal dan bulat menyelubungi lidah. Rasa cokelat hitam pekat disusul aroma cengkeh hangat membuat cangkir ini sangat nikmat di sore hari.';
        body = 4;
        acidity = 3;
        sweetness = 4;
      } else if (extraction === 'over' || extraction === 'bitter') {
        title = 'Over-Extracted Toraja Sapan';
        rating = '⭐ 3.6 (Pahit Pekat)';
        description = 'Rasa cengkeh menghilang digantikan rasa arang pahit yang mengeringkan tenggorokan. Kurangi waktu penyeduhan Anda agar ekstraksi tidak berlebih.';
        body = 5;
        acidity = 1;
        sweetness = 1;
        notes = ['Arang Kayu', 'Sangat Pahit', 'Bebauan Gosok'];
      } else {
        title = 'Under-Extracted Toraja Sapan';
        rating = '⭐ 3.4 (Kurang Matang)';
        description = 'Body tebal khas Toraja tidak terbentuk. Kopi terasa datar dan hambar. Naikkan suhu air ke sekitar 92°C-94°C dan pastikan waktu seduh minimal 2 menit.';
        body = 2;
        acidity = 4;
        sweetness = 2;
        notes = ['Roti Mentah', 'Hambar', 'Asam Nanggung'];
      }
    } else {
      // Gayo Wine
      notes = ['Anggur Merah', 'Nanas Fermentasi', 'Kakao'];
      if (extraction === 'ideal') {
        title = 'Golden Cup: Gayo Wine Mewah';
        rating = '⭐ 5.0 (Ekstraksi Ideal)';
        description = 'Luar biasa! Aroma fermentasi anggur merah langsung semerbak. Asam manis nanas matang dipadu rasa coklat kakao menghasilkan keseimbangan rasa yang menakjubkan.';
        body = 3;
        acidity = 4;
        sweetness = 5;
      } else if (extraction === 'over' || extraction === 'bitter') {
        title = 'Over-Extracted Gayo Wine';
        rating = '⭐ 3.8 (Terlalu Asam Ragi)';
        description = 'Fermentasi buah terlalu kuat hingga menyerupai rasa cuka yang menusuk. Gunakan suhu air sedikit lebih rendah (sekitar 90°C) untuk menekan keasaman tajam ini.';
        body = 4;
        acidity = 5;
        sweetness = 2;
        notes = ['Asam Cuka', 'Ragi Pahit', 'Obat'];
      } else {
        title = 'Under-Extracted Gayo Wine';
        rating = '⭐ 3.3 (Kurang Ekstraksi)';
        description = 'Notes wine yang kaya tidak muncul ke permukaan. Kopi hanya terasa asam tipis tanpa kedalaman rasa. Perhalus gilingan kopi Anda ke medium-fine.';
        body = 2;
        acidity = 3;
        sweetness = 1;
        notes = ['Kulit Kayu', 'Asam Tipis', 'Teh Tawar'];
      }
    }

    setResult({
      title,
      rating,
      description,
      body,
      acidity,
      sweetness,
      notes
    });
  };

  return (
    <section id="brewer" className="py-24 bg-gradient-to-b from-zinc-950 to-amber-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center space-x-1.5 bg-amber-500/10 text-amber-400 text-xs px-3.5 py-1.5 rounded-full border border-amber-500/25 mb-3 font-semibold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Virtual Barista Lab</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white">Simulasi Seduh Mandiri</h2>
          <p className="mt-3 text-amber-100/60 max-w-lg mx-auto text-sm sm:text-base">
            Uji insting baristamu secara virtual! Pilih metode, biji kopi, dan atur variabel seduh untuk menghasilkan cangkir kopi idealmu.
          </p>
          <div className="w-12 h-1 bg-amber-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Interactive Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Controls - Left Panel (7 cols) */}
          <div className="lg:col-span-7 bg-zinc-900/60 border border-amber-900/20 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            
            {/* Step 1: Method */}
            <div>
              <label className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-3">
                1. Pilih Metode Seduh (Brewing Method)
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'v60', label: 'V60 Pour Over', icon: '☕' },
                  { id: 'french', label: 'French Press', icon: '🥛' },
                  { id: 'syphon', label: 'Syphon Vacuum', icon: '🧪' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setMethod(item.id as any)}
                    disabled={isBrewing}
                    className={`p-4 rounded-2xl border transition-all text-center focus:outline-none flex flex-col items-center justify-center cursor-pointer ${
                      method === item.id
                        ? 'bg-amber-500/10 border-amber-500 text-amber-400'
                        : 'bg-zinc-950 border-zinc-850 text-zinc-400 hover:border-zinc-700 disabled:opacity-50'
                    }`}
                  >
                    <span className="text-2xl mb-1">{item.icon}</span>
                    <span className="text-xs font-bold">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Bean Roast */}
            <div>
              <label className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-3">
                2. Pilih Biji Kopi (Coffee Beans)
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'aranio', label: 'Arabica Aranio', sub: 'Kalsel Local' },
                  { id: 'toraja', label: 'Toraja Sapan', sub: 'Sulawesi Single' },
                  { id: 'gayo', label: 'Gayo Wine', sub: 'Aceh Fermented' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setBean(item.id as any)}
                    disabled={isBrewing}
                    className={`p-4 rounded-2xl border transition-all text-center focus:outline-none flex flex-col items-center justify-center cursor-pointer ${
                      bean === item.id
                        ? 'bg-amber-500/10 border-amber-500 text-amber-400'
                        : 'bg-zinc-950 border-zinc-850 text-zinc-400 hover:border-zinc-700 disabled:opacity-50'
                    }`}
                  >
                    <span className="text-xs font-bold block">{item.label}</span>
                    <span className="text-[10px] text-zinc-500 mt-0.5">{item.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Grind Size */}
            <div>
              <label className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-3">
                3. Tingkat Kehalusan Gilingan (Grind Size)
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'fine', label: 'Fine (Halus)', desc: 'Espresso/Tubruk' },
                  { id: 'medium', label: 'Medium (Sedang)', desc: 'V60/Syphon' },
                  { id: 'coarse', label: 'Coarse (Kasar)', desc: 'French Press' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setGrindSize(item.id as any)}
                    disabled={isBrewing}
                    className={`p-3 rounded-2xl border transition-all text-center focus:outline-none flex flex-col items-center justify-center cursor-pointer ${
                      grindSize === item.id
                        ? 'bg-amber-500/10 border-amber-500 text-amber-400'
                        : 'bg-zinc-950 border-zinc-850 text-zinc-400 hover:border-zinc-700 disabled:opacity-50'
                    }`}
                  >
                    <span className="text-xs font-bold">{item.label}</span>
                    <span className="text-[9px] text-zinc-500 mt-0.5">{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4 & 5: Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Temperature Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold text-amber-400 uppercase tracking-widest flex items-center space-x-1">
                    <Flame className="h-3.5 w-3.5" />
                    <span>4. Suhu Air Seduh</span>
                  </label>
                  <span className="font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 font-bold">
                    {temp}°C
                  </span>
                </div>
                <input
                  type="range"
                  min="80"
                  max="100"
                  value={temp}
                  onChange={(e) => setTemp(Number(e.target.value))}
                  disabled={isBrewing}
                  className="w-full h-1.5 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-amber-500 disabled:opacity-50"
                />
                <div className="flex justify-between text-[9px] text-zinc-500">
                  <span>80°C (Dingin)</span>
                  <span>92°C (Ideal)</span>
                  <span>100°C (Mendidih)</span>
                </div>
              </div>

              {/* Brew Time Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold text-amber-400 uppercase tracking-widest flex items-center space-x-1">
                    <Clock className="h-3.5 w-3.5" />
                    <span>5. Waktu Penyeduhan</span>
                  </label>
                  <span className="font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 font-bold">
                    {time.toFixed(1)} mnt
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="4.5"
                  step="0.1"
                  value={time}
                  onChange={(e) => setTime(Number(e.target.value))}
                  disabled={isBrewing}
                  className="w-full h-1.5 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-amber-500 disabled:opacity-50"
                />
                <div className="flex justify-between text-[9px] text-zinc-500">
                  <span>1.0m (Kilat)</span>
                  <span>2.5m (Standard)</span>
                  <span>4.5m (Lambat)</span>
                </div>
              </div>
            </div>

            {/* Brewing action button */}
            <button
              onClick={handleStartBrew}
              disabled={isBrewing}
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-amber-950 font-bold py-4 rounded-2xl shadow-xl shadow-amber-500/10 transition-all cursor-pointer disabled:opacity-50 focus:outline-none text-base"
            >
              {isBrewing ? (
                <>
                  <RefreshCw className="h-5 w-5 animate-spin" />
                  <span>Sedang Menyeduh kopi Anda...</span>
                </>
              ) : (
                <>
                  <Coffee className="h-5 w-5" />
                  <span>Mulai Menyeduh Kopi (Brew Now)</span>
                </>
              )}
            </button>

          </div>

          {/* Results / Visualizer - Right Panel (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-zinc-950 to-amber-950/20 border border-amber-900/35 rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center min-h-[400px] text-center relative overflow-hidden">
            
            {isBrewing ? (
              // Brew loading animation state
              <div className="w-full space-y-8 animate-fade-in">
                {/* Visual brewer animation */}
                <div className="relative w-32 h-32 mx-auto">
                  <div className="absolute inset-0 rounded-full border-4 border-dashed border-amber-500/30 animate-spin-slow" />
                  <div className="absolute inset-4 rounded-full border-4 border-amber-500/20 flex items-center justify-center bg-zinc-900">
                    <Coffee className="h-12 w-12 text-amber-400 animate-[bounce_2s_infinite]" />
                  </div>
                  {/* Steam droplets */}
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex space-x-1.5">
                    <span className="w-1.5 h-4 bg-amber-400/60 rounded-full animate-[pulse_1s_infinite]" />
                    <span className="w-1.5 h-6 bg-amber-400/80 rounded-full animate-[pulse_1.2s_infinite_delay-200]" />
                    <span className="w-1.5 h-4 bg-amber-400/60 rounded-full animate-[pulse_1s_infinite_delay-400]" />
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-base font-bold text-amber-400 uppercase tracking-widest">
                    Langkah {brewStep + 1}
                  </h4>
                  <p className="text-lg font-serif text-white font-medium px-4 h-14">
                    {brewSteps[brewStep]?.label || 'Menyelesaikan seduhan...'}
                  </p>
                </div>

                <div className="w-full bg-zinc-800 rounded-full h-1 max-w-[200px] mx-auto overflow-hidden">
                  <div 
                    className="bg-amber-500 h-1 transition-all duration-300"
                    style={{ width: `${((brewStep) / brewSteps.length) * 100}%` }}
                  />
                </div>
              </div>
            ) : result ? (
              // Brew result display
              <div className="w-full text-left space-y-6 animate-fade-in">
                <div className="text-center">
                  <div className="inline-flex p-3 bg-amber-500/10 rounded-full text-amber-400 mb-3">
                    <Award className="h-8 w-8" />
                  </div>
                  <span className="text-[10px] bg-amber-500/20 text-amber-400 border border-amber-500/35 font-bold uppercase tracking-widest px-3 py-1 rounded-full block w-fit mx-auto">
                    {result.rating}
                  </span>
                  <h3 className="text-xl font-bold font-serif mt-2.5 text-white">{result.title}</h3>
                </div>

                <p className="text-xs text-amber-100/70 leading-relaxed text-center italic">
                  "{result.description}"
                </p>

                {/* Extraction Scores / Gauges */}
                <div className="space-y-3 border-t border-b border-zinc-800 py-4">
                  <div>
                    <div className="flex justify-between text-xs text-zinc-400 mb-1">
                      <span>Kekentalan (Body)</span>
                      <span className="text-amber-400 font-bold">{result.body} / 5</span>
                    </div>
                    <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className={`flex-1 h-1.5 rounded-sm ${i < result.body ? 'bg-amber-500' : 'bg-zinc-800'}`} />
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-zinc-400 mb-1">
                      <span>Keasaman (Acidity)</span>
                      <span className="text-amber-400 font-bold">{result.acidity} / 5</span>
                    </div>
                    <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className={`flex-1 h-1.5 rounded-sm ${i < result.acidity ? 'bg-amber-500' : 'bg-zinc-800'}`} />
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-zinc-400 mb-1">
                      <span>Kemanisan (Sweetness)</span>
                      <span className="text-amber-400 font-bold">{result.sweetness} / 5</span>
                    </div>
                    <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className={`flex-1 h-1.5 rounded-sm ${i < result.sweetness ? 'bg-amber-500' : 'bg-zinc-800'}`} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Sensory Notes */}
                <div>
                  <span className="text-xs font-bold text-amber-200 uppercase tracking-wider block mb-2">
                    Sensory Notes Terdeteksi:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {result.notes.map((note, index) => (
                      <span key={index} className="text-xs bg-amber-500/10 border border-amber-500/20 text-amber-300 font-semibold px-3 py-1 rounded-xl">
                        🍇 {note}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Reset button */}
                <button
                  onClick={() => setResult(null)}
                  className="w-full flex items-center justify-center space-x-2 border border-zinc-800 hover:border-amber-500/40 text-xs text-zinc-400 hover:text-white py-3 rounded-xl transition-all cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Ulangi Eksperimen Seduh</span>
                </button>
              </div>
            ) : (
              // Empty initial state
              <div className="space-y-4">
                <Coffee className="h-16 w-16 text-amber-500/20 mx-auto animate-pulse" />
                <h4 className="text-lg font-bold font-serif text-white">Visualizer Seduhan</h4>
                <p className="text-xs text-amber-100/40 max-w-xs mx-auto leading-relaxed">
                  Sesuaikan parameter di sebelah kiri, lalu tekan tombol "Mulai Menyeduh" untuk melihat hasil ekstraksi dan catatan rasa kopimu.
                </p>
                <div className="flex items-center justify-center space-x-1.5 text-[10px] text-amber-400 bg-amber-500/5 border border-amber-500/15 px-3 py-1 rounded-full max-w-xs mx-auto">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>Suhu air ideal berada di kisaran 90°C - 94°C</span>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
