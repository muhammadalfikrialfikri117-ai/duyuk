import React, { useState } from 'react';
import { Star, MessageSquare, Plus, Check } from 'lucide-react';

interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  text: string;
  itemOrdered: string;
  avatarSeed: number;
}

export const Reviews: React.FC = () => {
  const [reviewsList, setReviewsList] = useState<Review[]>([
    {
      id: 'rev-1',
      name: 'Rizky Hermawan',
      rating: 5,
      date: '2 hari lalu',
      text: 'Ningrat Aren Latte juara banget! Rasa manisnya pas, krimer rahasianya bikin gurih lembut. Tempatnya bersih, AC dingin, dan colokan listrik ada di mana-mana. Cocok banget buat WFC.',
      itemOrdered: 'Ningrat Aren Latte',
      avatarSeed: 12
    },
    {
      id: 'rev-2',
      name: 'Siti Rahmah',
      rating: 5,
      date: '5 hari lalu',
      text: 'Paling suka area Glasshouse Garden-nya! Tanaman hijaunya asri dan estetik parah buat foto OOTD. Pisang Goreng Keju Ningrat wajib dicoba, pisangnya manis dan kejunya melimpah.',
      itemOrdered: 'Pisang Goreng Keju Ningrat',
      avatarSeed: 25
    },
    {
      id: 'rev-3',
      name: 'Hendra Kusuma',
      rating: 4,
      date: '1 minggu lalu',
      text: 'Nyobain kopi lokal Arabika Aranio Meratus pake metode V60. Notes citrusnya segar banget mirip teh lemon tipis. Pelayanan ramah, sayangnya kalau malam Minggu rame banget jadi kudu booking dulu.',
      itemOrdered: 'V60 Arabica Aranio',
      avatarSeed: 44
    },
    {
      id: 'rev-4',
      name: 'Aulia Lestari',
      rating: 5,
      date: '2 minggu lalu',
      text: 'Kandangan Sweet Cloud favoritku! Lapisan foam di atasnya tebal dan gurih asin-manis karamel. Baristanya ramah-ramah dan suasananya cozy abis.',
      itemOrdered: 'Kandangan Sweet Cloud',
      avatarSeed: 88
    }
  ]);

  // Form State
  const [name, setName] = useState<string>('');
  const [rating, setRating] = useState<number>(5);
  const [text, setText] = useState<string>('');
  const [itemOrdered, setItemOrdered] = useState<string>('Ningrat Aren Latte');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) {
      alert('Mohon isi nama dan ulasan Anda.');
      return;
    }

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      name,
      rating,
      date: 'Baru saja',
      text,
      itemOrdered,
      avatarSeed: Math.floor(Math.random() * 100)
    };

    setReviewsList([newReview, ...reviewsList]);
    setIsSubmitted(true);
    
    // Reset Form
    setName('');
    setText('');
    setRating(5);
    
    setTimeout(() => {
      setIsSubmitted(false);
    }, 4000);
  };

  // Aggregates calculation
  const totalReviewsCount = 162 + (reviewsList.length - 4);
  const averageRating = (
    (162 * 4.7 + reviewsList.filter(r => r.id.startsWith('rev-')).reduce((sum, r) => sum + r.rating, 0) - (5+5+4+5)) / 
    totalReviewsCount
  ).toFixed(1);

  return (
    <section id="reviews" className="py-24 bg-gradient-to-b from-amber-950 to-zinc-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-widest text-amber-400 uppercase block mb-2">
            Customer Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white">
            Ulasan Pengunjung Setia
          </h2>
          <p className="mt-3 text-amber-100/60 max-w-lg mx-auto text-sm sm:text-base">
            Kami bangga menyajikan cita rasa premium yang dicintai oleh warga Kandangan dan sekitarnya.
          </p>
          <div className="w-12 h-1 bg-amber-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Aggregates Banner & Form / List grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Aggregates & Review Form (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Aggregate Card */}
            <div className="bg-zinc-900 border border-amber-900/20 rounded-3xl p-6 sm:p-8 flex items-center justify-between shadow-xl">
              <div>
                <span className="text-xs text-zinc-400 block font-bold uppercase tracking-wider">
                  Rata-rata Penilaian
                </span>
                <span className="text-5xl font-bold font-serif text-white mt-1 block">
                  {averageRating}
                </span>
                <span className="text-xs text-amber-400/80 mt-1 block">
                  Berdasarkan {totalReviewsCount} Ulasan
                </span>
              </div>
              <div className="text-right">
                <div className="flex space-x-1 justify-end">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-5 w-5 ${
                        i < Math.round(Number(averageRating))
                          ? 'text-amber-400 fill-amber-400' 
                          : 'text-zinc-700'
                      }`} 
                    />
                  ))}
                </div>
                <span className="text-emerald-400 text-xs font-semibold mt-2.5 block bg-emerald-950/20 border border-emerald-950/20 px-3 py-1 rounded-full w-fit ml-auto">
                  Sangat Puas ⭐
                </span>
              </div>
            </div>

            {/* Writing Form Card */}
            <div className="bg-zinc-900 border border-amber-900/20 rounded-3xl p-6 sm:p-8 shadow-xl">
              <h3 className="text-lg font-bold font-serif text-white mb-5 flex items-center space-x-2">
                <MessageSquare className="h-5 w-5 text-amber-400" />
                <span>Tinggalkan Ulasanmu</span>
              </h3>

              <form onSubmit={handleSubmitReview} className="space-y-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-amber-200 uppercase tracking-wider block">
                    Nama Anda
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Ahmad Maulana"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-4 py-3 text-xs text-amber-100 placeholder-zinc-750 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>

                {/* Rating & Product Ordered */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-amber-200 uppercase tracking-wider block">
                      Nilai Bintang
                    </label>
                    <div className="flex space-x-1.5 bg-zinc-950 rounded-xl p-2.5 justify-center border border-zinc-850">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="focus:outline-none cursor-pointer"
                        >
                          <Star 
                            className={`h-5 w-5 transition-colors ${
                              star <= rating 
                                ? 'text-amber-400 fill-amber-400' 
                                : 'text-zinc-700 hover:text-amber-300'
                            }`} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-amber-200 uppercase tracking-wider block">
                      Minuman / Makanan
                    </label>
                    <select
                      value={itemOrdered}
                      onChange={(e) => setItemOrdered(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3 py-2.5 text-xs text-amber-100 focus:outline-none focus:border-amber-500 transition-colors cursor-pointer"
                    >
                      <option value="Ningrat Aren Latte">Ningrat Aren Latte</option>
                      <option value="Kandangan Sweet Cloud">Kandangan Sweet Cloud</option>
                      <option value="Laksamana Espresso Mocktail">Laksamana Espresso Mocktail</option>
                      <option value="V60 Arabica Aranio">V60 Arabica Aranio</option>
                      <option value="Hulu Sungai Matcha Latte">Matcha Latte</option>
                      <option value="Pisang Goreng Keju Ningrat">Pisang Goreng Keju</option>
                    </select>
                  </div>
                </div>

                {/* Review Text */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-amber-200 uppercase tracking-wider block">
                    Isi Ulasan
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Tuliskan pengalaman menyenangkan Anda di D'Ningrat..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl p-3.5 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-amber-950 font-bold py-3 rounded-xl shadow-lg transition-all cursor-pointer focus:outline-none text-xs"
                >
                  <Plus className="h-4.5 w-4.5" />
                  <span>Kirim Ulasan Anda</span>
                </button>

                {isSubmitted && (
                  <div className="flex items-center space-x-2 text-emerald-400 justify-center bg-emerald-950/20 border border-emerald-950/20 p-2.5 rounded-xl animate-fade-in text-xs">
                    <Check className="h-4 w-4" />
                    <span>Terima kasih! Ulasan Anda telah diterbitkan.</span>
                  </div>
                )}
              </form>
            </div>

          </div>

          {/* Reviews List Feed (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {reviewsList.map((review) => (
              <div 
                key={review.id} 
                className="bg-zinc-900/60 border border-zinc-850 rounded-3xl p-6 hover:border-amber-500/20 transition-all duration-300 animate-fade-in"
              >
                <div className="flex items-start gap-4">
                  {/* Avatar generator */}
                  <img
                    src={`https://api.dicebear.com/7.x/micah/svg?seed=${review.avatarSeed}`}
                    alt={review.name}
                    className="w-12 h-12 rounded-2xl bg-zinc-800 border border-zinc-700 p-1 shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                      <h4 className="text-sm font-bold text-white truncate">{review.name}</h4>
                      <span className="text-[10px] text-zinc-500">{review.date}</span>
                    </div>

                    {/* Star ratings */}
                    <div className="flex space-x-1 mt-1.5 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-3.5 w-3.5 ${
                            i < review.rating 
                              ? 'text-amber-400 fill-amber-400' 
                              : 'text-zinc-800'
                          }`} 
                        />
                      ))}
                    </div>

                    <p className="text-xs text-amber-100/70 leading-relaxed">
                      {review.text}
                    </p>

                    {/* Ordered tag indicator */}
                    <div className="mt-4 flex items-center space-x-1.5">
                      <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">
                        Menu Diorder:
                      </span>
                      <span className="text-[10px] bg-amber-500/10 border border-amber-500/25 text-amber-400 font-semibold px-2 py-0.5 rounded-full">
                        ☕ {review.itemOrdered}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
