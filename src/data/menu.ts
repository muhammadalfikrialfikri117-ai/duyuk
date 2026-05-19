export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: 'signature' | 'manual' | 'non-coffee' | 'eats';
  description: string;
  image: string;
  rating: number;
  tags: string[];
  customizable?: boolean;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'ningrat-aren',
    name: "Ningrat Aren Latte",
    price: 26000,
    category: 'signature',
    description: 'Espresso premium blend dengan susu segar, krimer rahasia, dan gula aren organik khas dengan sentuhan aroma rempah ningrat.',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    tags: ['Best Seller', 'Kopi', 'Manis'],
    customizable: true
  },
  {
    id: 'laksamana-mocktail',
    name: "Laksamana Espresso Mocktail",
    price: 28000,
    category: 'signature',
    description: 'Espresso cold brew segar dipadukan dengan sari jeruk kalamansi lokal, sirup rosemary buatan rumah, dan air soda berkilau.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    tags: ['Fresh', 'Kopi', 'Signature'],
    customizable: true
  },
  {
    id: 'kandangan-cloud',
    name: "Kandangan Sweet Cloud",
    price: 29000,
    category: 'signature',
    description: 'Latte vanilla super lembut dengan lapisan foam tebal (cold foam) rasa asin-manis karamel di atasnya. Sangat estetik!',
    image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fc9f?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    tags: ['Creamy', 'Kopi', 'Populer'],
    customizable: true
  },
  {
    id: 'royal-pandan',
    name: "Royal Pandan Macchiato",
    price: 27000,
    category: 'signature',
    description: 'Espresso dipadukan dengan susu segar beraroma daun pandan wangi, disajikan dengan saus karamel di sekeliling gelas.',
    image: 'https://images.unsplash.com/photo-1594911774802-8822a7079af1?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    tags: ['Aromatik', 'Kopi'],
    customizable: true
  },
  {
    id: 'v60-aranio',
    name: "V60 Arabica Aranio",
    price: 25000,
    category: 'manual',
    description: 'Kopi single origin Arabika lokal Kalimantan Selatan (Aranio, Pegunungan Meratus) diseduh manual dengan metode V60. Notes: Citrus wangi & teh ringan.',
    image: '/images/specialty_brew.jpg',
    rating: 4.9,
    tags: ['Single Origin', 'Lokal', 'Ringan'],
    customizable: false
  },
  {
    id: 'toraja-sapan',
    name: "Toraja Sapan Single Origin",
    price: 28000,
    category: 'manual',
    description: 'Diseduh lambat menggunakan V60. Memiliki body tebal yang seimbang dengan rasa cokelat rempah dan keasaman buah yang halus.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    tags: ['Manual Brew', 'Kopi Hitam'],
    customizable: false
  },
  {
    id: 'gayo-wine',
    name: "Gayo Wine Process",
    price: 32000,
    category: 'manual',
    description: 'Biji kopi yang difermentasi khusus hingga menghasilkan aroma layaknya wine anggur merah manis dengan body medium-tinggi.',
    image: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    tags: ['Eksotis', 'Fruity'],
    customizable: false
  },
  {
    id: 'matcha-latte',
    name: "Hulu Sungai Matcha Latte",
    price: 26000,
    category: 'non-coffee',
    description: 'Matcha Jepang berkualitas upacara (ceremonial grade) dengan susu segar creamy dan pemanis madu hutan alami.',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    tags: ['Non-Coffee', 'Best Seller'],
    customizable: true
  },
  {
    id: 'red-velvet',
    name: "Cempaka Red Velvet Latte",
    price: 25000,
    category: 'non-coffee',
    description: 'Minuman red velvet manis dan gurih rasa kakao premium dengan tekstur lembut, ditaburi remah biskuit di atasnya.',
    image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&q=80&w=600',
    rating: 4.6,
    tags: ['Non-Coffee', 'Manis'],
    customizable: true
  },
  {
    id: 'berry-hibiscus',
    name: "Berry Hibiscus Sparkler",
    price: 28000,
    category: 'non-coffee',
    description: 'Seduhan bunga rosella merah segar dicampur puree stroberi asam manis, daun mint, jeruk nipis, dan soda.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    tags: ['Segar', 'Soda', 'Bebas Kafein'],
    customizable: true
  },
  {
    id: 'croissant-butter',
    name: "Croissant Butter Bakar",
    price: 25000,
    category: 'eats',
    description: 'Croissant mentega ala Perancis yang dipanggang hangat kembali, disajikan dengan mentega asin terpisah dan selai buah.',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    tags: ['Pastry', 'Hangat'],
    customizable: false
  },
  {
    id: 'pisang-ningrat',
    name: "Pisang Goreng Keju Ningrat",
    price: 24000,
    category: 'eats',
    description: 'Pisang talas lokal digoreng tepung renyah khas banua, ditaburi limpahan keju cheddar parut, susu kental manis, dan gula palem karamel.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    tags: ['Camilan Lokal', 'Sangat Rekomendasi'],
    customizable: false
  },
  {
    id: 'cinnamon-roll',
    name: "Cinnamon Roll Warm",
    price: 26000,
    category: 'eats',
    description: 'Roti gulung kayu manis lembut dengan glaze krim keju meleleh di atasnya. Cocok dinikmati bersama kopi hitam V60.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    tags: ['Pastry', 'Manis'],
    customizable: false
  },
  {
    id: 'kentang-rempah',
    name: "Kentang Goreng Rempah Kandangan",
    price: 22000,
    category: 'eats',
    description: 'Kentang potong tebal digoreng keemasan dengan racikan bumbu gurih rempah lokal, disajikan dengan cocolan saus aioli bawang putih.',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600',
    rating: 4.6,
    tags: ['Asin Gurih', 'Porsi Sharing'],
    customizable: false
  }
];
