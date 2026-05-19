import React, { useState } from 'react';
import { Sparkles, ArrowRight, RotateCcw, Heart, Check } from 'lucide-react';
import { MENU_ITEMS, MenuItem } from '../data/menu';

interface QuizProps {
  onAddToCart: (item: MenuItem, customization?: any) => void;
}

export const Quiz: React.FC<QuizProps> = ({ onAddToCart }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [recommendation, setRecommendation] = useState<MenuItem | null>(null);
  const [isSuccessAdded, setIsSuccessAdded] = useState(false);

  const questions = [
    {
      id: 'mood',
      title: 'Bagaimana suasana hatimu saat ini?',
      subtitle: 'Pilih yang paling menggambarkan kebutuhanmu sekarang.',
      options: [
        { text: 'Butuh Fokus & Energi (Kerja/Nugas)', value: 'focus' },
        { text: 'Santai Sore & Ngobrol Asyik', value: 'chill' },
        { text: 'Butuh yang Segar Pengusir Gerah', value: 'refresh' },
        { text: 'Sedang Rileks & Manja', value: 'relax' }
      ]
    },
    {
      id: 'taste',
      title: 'Tipe rasa apa yang paling kamu sukai?',
      subtitle: 'Kopi memiliki banyak spektrum rasa.',
      options: [
        { text: 'Kopi Hitam Kuat & Tanpa Pemanis', value: 'bold' },
        { text: 'Creamy Susu dengan Manis Pas', value: 'sweet-creamy' },
        { text: 'Segar Asam Buah & Bersoda', value: 'fruity-fresh' },
        { text: 'Manis Cokelat / Matcha Premium', value: 'sweet-dessert' }
      ]
    },
    {
      id: 'milk',
      title: 'Bagaimana hubunganmu dengan Susu?',
      subtitle: 'Ini menentukan penggunaan produk susu (dairy).',
      options: [
        { text: 'Sangat Suka! Harus Creamy & Susu', value: 'yes' },
        { text: 'Tidak Suka, Lebih Suka Kopi Hitam/Teh Segar', value: 'no' },
        { text: 'Suka Alternatif Teh seperti Matcha', value: 'matcha' }
      ]
    },
    {
      id: 'temp',
      title: 'Terakhir, kamu ingin suhu minuman yang seperti apa?',
      subtitle: 'Dingin menyegarkan atau hangat menenangkan.',
      options: [
        { text: 'Dingin Segar dengan Es Batu', value: 'cold' },
        { text: 'Hangat Menenangkan Jiwa', value: 'hot' }
      ]
    }
  ];

  const handleSelectOption = (questionId: string, value: string) => {
    const nextAnswers = { ...answers, [questionId]: value };
    setAnswers(nextAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate recommendation
      calculateRecommendation(nextAnswers);
    }
  };

  const calculateRecommendation = (finalAnswers: Record<string, string>) => {
    const mood = finalAnswers.mood;
    const taste = finalAnswers.taste;
    const milk = finalAnswers.milk;
    
    let selectedItem: MenuItem;

    // Simple robust decision logic
    if (taste === 'bold' || milk === 'no') {
      if (mood === 'focus') {
        selectedItem = MENU_ITEMS.find(item => item.id === 'toraja-sapan') || MENU_ITEMS[4];
      } else {
        selectedItem = MENU_ITEMS.find(item => item.id === 'v60-aranio') || MENU_ITEMS[4];
      }
    } else if (taste === 'fruity-fresh') {
      selectedItem = MENU_ITEMS.find(item => item.id === 'laksamana-mocktail') || MENU_ITEMS.find(item => item.id === 'berry-hibiscus') || MENU_ITEMS[1];
    } else if (taste === 'sweet-dessert' || milk === 'matcha') {
      selectedItem = MENU_ITEMS.find(item => item.id === 'matcha-latte') || MENU_ITEMS.find(item => item.id === 'red-velvet') || MENU_ITEMS[7];
    } else {
      // Default to sweet creamy
      if (mood === 'relax') {
        selectedItem = MENU_ITEMS.find(item => item.id === 'kandangan-cloud') || MENU_ITEMS[2];
      } else {
        selectedItem = MENU_ITEMS.find(item => item.id === 'ningrat-aren') || MENU_ITEMS[0];
      }
    }

    setRecommendation(selectedItem);
    setCurrentStep(questions.length); // go to result step
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentStep(0);
    setRecommendation(null);
    setIsSuccessAdded(false);
  };

  const handleAddRecommendToCart = () => {
    if (recommendation) {
      onAddToCart(recommendation, {
        temperature: answers.temp === 'hot' ? 'Hangat' : 'Dingin',
        sweetness: 'Normal',
        milk: 'Fresh Milk',
        note: 'Hasil rekomendasi kuis Cari Kopi Idealmu!'
      });
      setIsSuccessAdded(true);
      setTimeout(() => setIsSuccessAdded(false), 3000);
    }
  };

  return (
    <section id="quiz" className="py-24 bg-zinc-950 text-white relative overflow-hidden">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-yellow-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center space-x-1.5 bg-amber-500/10 text-amber-400 text-xs px-3.5 py-1.5 rounded-full border border-amber-500/25 mb-3 font-semibold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Interactive Finder</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white">Cari Kopi Idealmu</h2>
          <p className="mt-3 text-amber-100/60 max-w-lg mx-auto text-sm sm:text-base">
            Bingung mau pesan apa? Jawab 4 pertanyaan sederhana ini dan temukan racikan minuman D'Ningrat yang paling cocok dengan seleramu hari ini!
          </p>
          <div className="w-12 h-1 bg-amber-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Quiz Card Container */}
        <div className="bg-gradient-to-br from-zinc-900 to-amber-950/40 border border-amber-900/35 rounded-3xl p-6 sm:p-10 shadow-2xl relative">
          
          {/* Progress Bar */}
          {currentStep < questions.length && (
            <div className="w-full bg-zinc-800 rounded-full h-1.5 mb-8 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-amber-500 to-yellow-400 h-1.5 transition-all duration-300"
                style={{ width: `${((currentStep) / questions.length) * 100}%` }}
              />
            </div>
          )}

          {currentStep < questions.length ? (
            // Quiz Question Screen
            <div className="animate-fade-in">
              <span className="text-amber-500 text-xs font-bold uppercase tracking-wider block mb-1">
                Pertanyaan {currentStep + 1} dari {questions.length}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-white mb-2">
                {questions[currentStep].title}
              </h3>
              <p className="text-sm text-amber-200/50 mb-8">
                {questions[currentStep].subtitle}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {questions[currentStep].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(questions[currentStep].id, option.value)}
                    className="w-full text-left p-5 rounded-2xl bg-zinc-900/60 hover:bg-amber-900/25 border border-zinc-800 hover:border-amber-500/50 hover:shadow-lg hover:shadow-amber-500/5 transition-all duration-200 group flex items-center justify-between cursor-pointer focus:outline-none"
                  >
                    <span className="text-base text-amber-100 group-hover:text-white font-medium">
                      {option.text}
                    </span>
                    <div className="h-6 w-6 rounded-full border-2 border-zinc-700 group-hover:border-amber-400 group-hover:bg-amber-500/10 flex items-center justify-center transition-colors">
                      <div className="h-2.5 w-2.5 rounded-full bg-amber-400 scale-0 group-hover:scale-100 transition-transform" />
                    </div>
                  </button>
                ))}
              </div>

              {currentStep > 0 && (
                <button
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="mt-8 flex items-center space-x-2 text-xs text-amber-300/60 hover:text-amber-400 transition-colors focus:outline-none"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Kembali ke pertanyaan sebelumnya</span>
                </button>
              )}
            </div>
          ) : (
            // Quiz Result Screen
            <div className="animate-fade-in text-center py-4">
              {recommendation && (
                <div>
                  <div className="inline-flex p-3 bg-amber-500/10 rounded-full text-amber-400 mb-4 animate-bounce">
                    <Heart className="h-8 w-8 fill-amber-400" />
                  </div>
                  <span className="text-amber-400 text-xs font-bold uppercase tracking-widest block mb-1">
                    Kopi Idealmu Ditemukan!
                  </span>
                  <h3 className="text-3xl font-bold font-serif mb-6 text-white">
                    {recommendation.name}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-left max-w-3xl mx-auto mb-8 bg-zinc-950/80 p-5 rounded-2xl border border-amber-900/20">
                    <div className="rounded-xl overflow-hidden aspect-video sm:aspect-square relative group">
                      <img 
                        src={recommendation.image} 
                        alt={recommendation.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-2 left-2 flex gap-1 flex-wrap">
                        {recommendation.tags.map((t, i) => (
                          <span key={i} className="text-[10px] bg-amber-500 text-amber-950 font-bold px-2 py-0.5 rounded-full">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <p className="text-amber-100/70 text-sm leading-relaxed">
                        {recommendation.description}
                      </p>
                      
                      <div className="flex items-baseline space-x-2 border-t border-zinc-800 pt-4">
                        <span className="text-xs text-amber-200/50">Harga:</span>
                        <span className="text-2xl font-bold text-amber-400 font-serif">
                          Rp {(recommendation.price).toLocaleString('id-ID')}
                        </span>
                      </div>

                      <div className="space-y-2 text-xs text-amber-200/40">
                        <div className="flex items-center space-x-1.5">
                          <Check className="h-3.5 w-3.5 text-amber-500" />
                          <span>Disajikan otomatis sesuai preferensi suhu Anda: <strong>{answers.temp === 'hot' ? 'Hangat' : 'Dingin'}</strong></span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <Check className="h-3.5 w-3.5 text-amber-500" />
                          <span>Dibuat segar oleh Barista profesional D'Ningrat</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                      onClick={handleAddRecommendToCart}
                      disabled={isSuccessAdded}
                      className={`w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-3.5 rounded-xl font-bold shadow-lg transition-all cursor-pointer ${
                        isSuccessAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-amber-950 hover:-translate-y-0.5'
                      }`}
                    >
                      {isSuccessAdded ? (
                        <>
                          <Check className="h-5 w-5" />
                          <span>Berhasil Ditambahkan!</span>
                        </>
                      ) : (
                        <>
                          <span>Pesan & Tambah ke Keranjang</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>

                    <button
                      onClick={resetQuiz}
                      className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-3.5 rounded-xl border border-zinc-700 hover:border-amber-500/50 text-amber-100 hover:text-white transition-all cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Ulangi Kuis</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
