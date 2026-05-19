import React, { useState } from 'react';
import { Search, Plus, Star, X, Trash2, ShoppingCart, MessageSquare, Coffee, Edit } from 'lucide-react';
import { MenuItem } from '../data/menu';

export interface CartItem {
  id: string; // unique generated ID based on item + choices
  menuItem: MenuItem;
  quantity: number;
  customization: {
    temperature: 'Panas' | 'Dingin';
    sweetness: 'Tanpa Gula' | 'Less Sugar' | 'Normal' | 'Extra Sweet';
    milk: 'Fresh Milk' | 'Oat Milk (+Rp 5.000)' | 'Creamy Milk' | 'Tanpa Susu';
    note: string;
  };
}

interface MenuProps {
  cart: CartItem[];
  addToCart: (item: MenuItem, customization: CartItem['customization']) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, delta: number) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  menuItems: MenuItem[];
  isAdmin: boolean;
  onAddMenuItem: (item: MenuItem) => void;
  onDeleteMenuItem: (id: string) => void;
  onUpdateMenuItem: (item: MenuItem) => void;
}

export const Menu: React.FC<MenuProps> = ({
  cart,
  addToCart,
  removeFromCart,
  updateCartQuantity,
  isCartOpen,
  setIsCartOpen,
  menuItems,
  isAdmin,
  onAddMenuItem,
  onDeleteMenuItem,
  onUpdateMenuItem
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedItemForCustom, setSelectedItemForCustom] = useState<MenuItem | null>(null);

  // Admin Add Menu Modal Form State
  const [isAddMenuOpen, setIsAddMenuOpen] = useState(false);
  const [newMenuName, setNewMenuName] = useState('');
  const [newMenuPrice, setNewMenuPrice] = useState(25000);
  const [newMenuCategory, setNewMenuCategory] = useState<MenuItem['category']>('signature');
  const [newMenuDescription, setNewMenuDescription] = useState('');
  const [newMenuImage, setNewMenuImage] = useState('');
  const [newMenuRating, setNewMenuRating] = useState(4.8);
  const [newMenuTags, setNewMenuTags] = useState('Baru, Premium');
  const [newMenuCustomizable, setNewMenuCustomizable] = useState(true);

  // Admin Edit Menu Modal Form State
  const [selectedItemForEdit, setSelectedItemForEdit] = useState<MenuItem | null>(null);
  const [editMenuName, setEditMenuName] = useState('');
  const [editMenuPrice, setEditMenuPrice] = useState(25000);
  const [editMenuCategory, setEditMenuCategory] = useState<MenuItem['category']>('signature');
  const [editMenuDescription, setEditMenuDescription] = useState('');
  const [editMenuImage, setEditMenuImage] = useState('');
  const [editMenuRating, setEditMenuRating] = useState(4.8);
  const [editMenuTags, setEditMenuTags] = useState('Baru, Premium');
  const [editMenuCustomizable, setEditMenuCustomizable] = useState(true);

  // Customization Form State
  const [temp, setTemp] = useState<'Panas' | 'Dingin'>('Dingin');
  const [sweetness, setSweetness] = useState<'Tanpa Gula' | 'Less Sugar' | 'Normal' | 'Extra Sweet'>('Normal');
  const [milk, setMilk] = useState<'Fresh Milk' | 'Oat Milk (+Rp 5.000)' | 'Creamy Milk' | 'Tanpa Susu'>('Fresh Milk');
  const [note, setNote] = useState<string>('');

  // Checkout Form State
  const [orderType, setOrderType] = useState<'dine-in' | 'takeaway'>('dine-in');
  const [tableNumber, setTableNumber] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');

  const categories = [
    { label: 'Semua Menu', id: 'all' },
    { label: 'Signature Kopi', id: 'signature' },
    { label: 'Manual Brew', id: 'manual' },
    { label: 'Non-Kopi & Segar', id: 'non-coffee' },
    { label: 'Makanan / Cemilan', id: 'eats' }
  ];

  // Filtering Menu
  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleNewImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setNewMenuImage(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setEditMenuImage(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitNewMenu = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMenuName.trim()) {
      alert('Mohon masukkan nama menu.');
      return;
    }

    const tagsArray = newMenuTags.split(',').map(t => t.trim()).filter(Boolean);
    const defaultImg = newMenuCategory === 'eats' 
      ? 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600'
      : 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600';

    const newItem: MenuItem = {
      id: `menu-custom-${Date.now()}`,
      name: newMenuName,
      price: newMenuPrice,
      category: newMenuCategory,
      description: newMenuDescription || 'Deskripsi menu khas Ningrat Coffee.',
      image: newMenuImage.trim() || defaultImg,
      rating: newMenuRating,
      tags: tagsArray.length > 0 ? tagsArray : ['Baru'],
      customizable: newMenuCustomizable
    };

    onAddMenuItem(newItem);
    setIsAddMenuOpen(false);

    // Reset Form
    setNewMenuName('');
    setNewMenuPrice(25000);
    setNewMenuCategory('signature');
    setNewMenuDescription('');
    setNewMenuImage('');
    setNewMenuRating(4.8);
    setNewMenuTags('Baru, Premium');
    setNewMenuCustomizable(true);
  };

  const handleOpenEditModal = (item: MenuItem) => {
    setSelectedItemForEdit(item);
    setEditMenuName(item.name);
    setEditMenuPrice(item.price);
    setEditMenuCategory(item.category);
    setEditMenuDescription(item.description);
    setEditMenuImage(item.image);
    setEditMenuRating(item.rating);
    setEditMenuTags(item.tags.join(', '));
    setEditMenuCustomizable(item.customizable || false);
  };

  const handleSubmitEditMenu = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItemForEdit) return;
    if (!editMenuName.trim()) {
      alert('Nama menu tidak boleh kosong.');
      return;
    }

    const tagsArray = editMenuTags.split(',').map(t => t.trim()).filter(Boolean);
    const updatedItem: MenuItem = {
      ...selectedItemForEdit,
      name: editMenuName,
      price: editMenuPrice,
      category: editMenuCategory,
      description: editMenuDescription,
      image: editMenuImage,
      rating: editMenuRating,
      tags: tagsArray.length > 0 ? tagsArray : ['Premium'],
      customizable: editMenuCustomizable
    };

    onUpdateMenuItem(updatedItem);
    setSelectedItemForEdit(null);
  };

  const handleOpenCustomization = (item: MenuItem) => {
    setSelectedItemForCustom(item);
    // Reset options
    setTemp(item.category === 'manual' ? 'Panas' : 'Dingin');
    setSweetness('Normal');
    setMilk(item.category === 'non-coffee' && item.id.includes('matcha') ? 'Fresh Milk' : 'Fresh Milk');
    setNote('');
  };

  const handleConfirmCustomization = () => {
    if (selectedItemForCustom) {
      addToCart(selectedItemForCustom, {
        temperature: temp,
        sweetness,
        milk,
        note
      });
      setSelectedItemForCustom(null);
    }
  };

  // Cart helper functions
  const getSubtotal = () => {
    return cart.reduce((total, item) => {
      let itemPrice = item.menuItem.price;
      if (item.customization.milk.includes('Oat Milk')) {
        itemPrice += 5000;
      }
      return total + (itemPrice * item.quantity);
    }, 0);
  };

  const getTax = () => {
    // 10% PB1 (pajak restoran pembangunan satu)
    return Math.round(getSubtotal() * 0.1);
  };

  const getTotal = () => {
    return getSubtotal() + getTax();
  };

  // Build WhatsApp Order Link
  const handleCheckoutWhatsApp = () => {
    if (cart.length === 0) return;
    if (!customerName.trim()) {
      alert('Mohon masukkan nama pemesan terlebih dahulu.');
      return;
    }
    if (orderType === 'dine-in' && !tableNumber.trim()) {
      alert('Mohon masukkan nomor meja Anda.');
      return;
    }

    let message = `*HALO D'NINGRAT COFFEE KANDANGAN*\n`;
    message += `Saya ingin memesan menu berikut:\n\n`;
    
    cart.forEach((item, index) => {
      let itemPrice = item.menuItem.price;
      if (item.customization.milk.includes('Oat Milk')) {
        itemPrice += 5000;
      }
      message += `${index + 1}. *${item.menuItem.name}* (x${item.quantity})\n`;
      if (item.menuItem.customizable) {
        message += `   • Suhu: ${item.customization.temperature}\n`;
        message += `   • Manis: ${item.customization.sweetness}\n`;
        message += `   • Susu: ${item.customization.milk}\n`;
      }
      if (item.customization.note) {
        message += `   • Catatan: "${item.customization.note}"\n`;
      }
      message += `   • Subtotal: Rp ${(itemPrice * item.quantity).toLocaleString('id-ID')}\n\n`;
    });

    message += `-----------------------------\n`;
    message += `*Detail Pemesan:*\n`;
    message += `• Nama: ${customerName}\n`;
    message += `• Tipe Order: ${orderType === 'dine-in' ? 'Makan di Tempat (Dine-in)' : 'Bawa Pulang (Takeaway)'}\n`;
    if (orderType === 'dine-in') {
      message += `• Nomor Meja: ${tableNumber}\n`;
    }
    message += `\n*Rincian Pembayaran:*\n`;
    message += `• Subtotal: Rp ${getSubtotal().toLocaleString('id-ID')}\n`;
    message += `• Pajak PB1 (10%): Rp ${getTax().toLocaleString('id-ID')}\n`;
    message += `• *Total Pembayaran: Rp ${getTotal().toLocaleString('id-ID')}*\n\n`;
    message += `Terima kasih! Mohon segera diproses.`;

    const encodedText = encodeURIComponent(message);
    // Real address phone number or sample WA number
    const waNumber = "6282255743455"; 
    window.open(`https://wa.me/${waNumber}?text=${encodedText}`, '_blank');
  };

  return (
    <section id="menu" className="py-24 bg-zinc-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-sm font-semibold tracking-widest text-amber-400 uppercase block mb-2">
              Menu Terkini & Kustomisasi
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white">
              Cita Rasa Ningrat Pilihan Anda
            </h2>
            <div className="w-16 h-1 bg-amber-500 mt-4 rounded-full" />
          </div>

          {/* Search Bar & Admin Add Menu Button */}
          <div className="mt-6 md:mt-0 flex items-center space-x-3 max-w-md w-full">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Cari kopi, mocktail, cemilan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-zinc-950 border border-amber-900/30 rounded-2xl focus:outline-none focus:border-amber-500 text-amber-100 placeholder-zinc-500 text-sm transition-all"
              />
              <Search className="h-5 w-5 text-zinc-500 absolute left-3.5 top-3.5" />
            </div>

            {isAdmin && (
              <button
                onClick={() => setIsAddMenuOpen(true)}
                className="flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-3 rounded-2xl shadow-lg transition-all text-sm cursor-pointer whitespace-nowrap"
              >
                <Plus className="h-4 w-4" />
                <span>+ Menu</span>
              </button>
            )}
          </div>
        </div>

        {/* Categories Tab Row */}
        <div className="flex overflow-x-auto pb-4 mb-10 scrollbar-none gap-2 border-b border-amber-900/20">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all focus:outline-none cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-amber-500 text-amber-950 shadow-lg shadow-amber-500/10'
                  : 'bg-zinc-850 hover:bg-zinc-800 text-amber-200/80 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group bg-gradient-to-b from-zinc-950 to-zinc-900 border border-amber-900/10 hover:border-amber-500/30 rounded-3xl overflow-hidden transition-all duration-300 flex flex-col hover:-translate-y-1 shadow-lg"
              >
                {/* Image Section */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-800">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Rating Tag */}
                  <div className="absolute top-3 left-3 bg-zinc-950/75 backdrop-blur-md px-2.5 py-1 rounded-full border border-amber-500/20 text-amber-400 text-xs font-semibold flex items-center space-x-1">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <span>{item.rating}</span>
                  </div>

                  {/* Hot/Cold Tag */}
                  {item.customizable && (
                    <div className="absolute bottom-3 right-3 bg-amber-500 text-amber-950 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      Customizable
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-2.5">
                      {item.tags.map((tag, idx) => (
                        <span key={idx} className="text-[9px] font-bold bg-amber-900/30 text-amber-300 border border-amber-900/40 px-2 py-0.5 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h4 className="text-lg font-bold font-serif text-white mb-2 group-hover:text-amber-400 transition-colors">
                      {item.name}
                    </h4>
                    
                    <p className="text-xs text-amber-100/60 leading-relaxed line-clamp-3 mb-4">
                      {item.description}
                    </p>
                  </div>

                  <div className="border-t border-zinc-800 pt-4 flex items-center justify-between mt-auto">
                    <span className="text-lg font-bold text-amber-400 font-serif">
                      Rp {item.price.toLocaleString('id-ID')}
                    </span>

                    <div className="flex items-center space-x-2">
                      {isAdmin && (
                        <>
                          <button
                            onClick={() => handleOpenEditModal(item)}
                            className="p-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-400 hover:-translate-y-0.5 transition-all shadow-md cursor-pointer focus:outline-none"
                            title="Edit Menu Ini"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Apakah Anda yakin ingin menghapus "${item.name}" dari menu?`)) {
                                onDeleteMenuItem(item.id);
                              }
                            }}
                            className="p-2.5 rounded-xl bg-rose-950/80 hover:bg-rose-900 border border-rose-500/30 text-rose-400 hover:-translate-y-0.5 transition-all shadow-md cursor-pointer focus:outline-none"
                            title="Hapus Menu Ini"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </>
                      )}

                      <button
                        onClick={() => item.customizable ? handleOpenCustomization(item) : addToCart(item, {
                          temperature: 'Panas',
                          sweetness: 'Normal',
                          milk: 'Tanpa Susu',
                          note: ''
                        })}
                        className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-amber-950 hover:-translate-y-0.5 transition-all shadow-md shadow-amber-500/5 cursor-pointer focus:outline-none"
                        title={item.customizable ? "Pilih Kustomisasi" : "Tambah ke Keranjang"}
                      >
                        <Plus className="h-4.5 w-4.5 stroke-[3]" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-zinc-950/40 rounded-3xl border border-dashed border-amber-900/20">
            <Coffee className="h-12 w-12 text-amber-400/50 mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-white">Menu Tidak Ditemukan</h4>
            <p className="text-xs text-amber-100/40 mt-1">Coba gunakan kata kunci pencarian yang lain.</p>
          </div>
        )}

      </div>

      {/* --- Item Customization Dialog Modal --- */}
      {selectedItemForCustom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-zinc-900 border border-amber-500/25 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-zinc-800 flex items-start justify-between">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-1">
                  Kustomisasi Minuman
                </span>
                <h3 className="text-xl font-bold font-serif text-white">{selectedItemForCustom.name}</h3>
              </div>
              <button
                onClick={() => setSelectedItemForCustom(null)}
                className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
              {/* Image preview */}
              <div className="flex gap-4 items-center bg-zinc-950 p-3 rounded-2xl border border-zinc-800">
                <img 
                  src={selectedItemForCustom.image} 
                  alt={selectedItemForCustom.name} 
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{selectedItemForCustom.description}</p>
                  <p className="text-sm font-semibold text-amber-400 mt-1">
                    Rp {selectedItemForCustom.price.toLocaleString('id-ID')}
                  </p>
                </div>
              </div>

              {/* Temperature Option */}
              <div>
                <span className="text-xs font-bold text-amber-200 uppercase tracking-wider block mb-2.5">
                  Pilih Suhu Minuman
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {(['Dingin', 'Panas'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTemp(t)}
                      className={`py-3.5 rounded-xl text-sm font-semibold transition-all border cursor-pointer ${
                        temp === t
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500'
                          : 'bg-zinc-950 text-zinc-400 border-zinc-850 hover:border-zinc-700'
                      }`}
                    >
                      {t} {t === 'Dingin' ? '❄️' : '🔥'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sweetness Option */}
              <div>
                <span className="text-xs font-bold text-amber-200 uppercase tracking-wider block mb-2.5">
                  Tingkat Kemanisan (Sweetness)
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {(['Tanpa Gula', 'Less Sugar', 'Normal', 'Extra Sweet'] as const).map((sw) => (
                    <button
                      key={sw}
                      onClick={() => setSweetness(sw)}
                      className={`py-3.5 rounded-xl text-sm font-semibold transition-all border cursor-pointer ${
                        sweetness === sw
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500'
                          : 'bg-zinc-950 text-zinc-400 border-zinc-850 hover:border-zinc-700'
                      }`}
                    >
                      {sw}
                    </button>
                  ))}
                </div>
              </div>

              {/* Milk Option */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-bold text-amber-200 uppercase tracking-wider">
                    Pilihan Jenis Susu
                  </span>
                  <span className="text-[10px] text-amber-400/70 font-medium">Bisa ganti susu oat (+Rp 5.000)</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {(['Fresh Milk', 'Oat Milk (+Rp 5.000)', 'Creamy Milk', 'Tanpa Susu'] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setMilk(m)}
                      className={`py-3 rounded-xl text-xs font-semibold transition-all border cursor-pointer ${
                        milk === m
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500'
                          : 'bg-zinc-950 text-zinc-400 border-zinc-850 hover:border-zinc-700'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Note / Special request */}
              <div>
                <span className="text-xs font-bold text-amber-200 uppercase tracking-wider block mb-2">
                  Catatan Tambahan
                </span>
                <textarea
                  placeholder="Contoh: Es sedikit saja, tolong dipisah gulanya, dll."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={2}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-xs text-amber-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-zinc-800 bg-zinc-950/50 flex items-center justify-between">
              <div className="text-left">
                <span className="text-xs text-zinc-400 block">Total Minuman</span>
                <span className="text-xl font-bold text-amber-400 font-serif">
                  Rp {(selectedItemForCustom.price + (milk.includes('Oat') ? 5000 : 0)).toLocaleString('id-ID')}
                </span>
              </div>
              <button
                onClick={handleConfirmCustomization}
                className="bg-amber-500 hover:bg-amber-600 text-amber-950 font-bold px-6 py-3 rounded-xl transition-all shadow-lg shadow-amber-500/5 cursor-pointer text-sm"
              >
                Konfirmasi & Masukkan
              </button>
            </div>

          </div>
        </div>
      )}

      {/* --- Cart Sidebar Drawer Slide-over --- */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <div 
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm transition-opacity duration-300"
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-zinc-900 border-l border-amber-900/20 text-white flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
              
              {/* Header */}
              <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-amber-500/10 rounded-xl text-amber-400">
                    <ShoppingCart className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-serif">Keranjang Belanja</h3>
                    <p className="text-xs text-amber-100/50">{cart.length} item pesanan</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length > 0 ? (
                  cart.map((item) => {
                    let price = item.menuItem.price;
                    if (item.customization.milk.includes('Oat Milk')) {
                      price += 5000;
                    }
                    return (
                      <div 
                        key={item.id} 
                        className="flex gap-4 p-3 bg-zinc-950/60 border border-zinc-850 rounded-2xl"
                      >
                        <img 
                          src={item.menuItem.image} 
                          alt={item.menuItem.name} 
                          className="w-16 h-16 rounded-xl object-cover shrink-0 bg-zinc-800"
                        />
                        
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-bold text-white truncate">{item.menuItem.name}</h4>
                          
                          {/* Selected Customization Preview */}
                          {item.menuItem.customizable && (
                            <div className="text-[10px] text-amber-200/50 mt-1 flex flex-wrap gap-x-2 gap-y-0.5">
                              <span>Suhu: {item.customization.temperature}</span>
                              <span>•</span>
                              <span>Manis: {item.customization.sweetness}</span>
                              <span>•</span>
                              <span>Susu: {item.customization.milk}</span>
                            </div>
                          )}

                          {item.customization.note && (
                            <p className="text-[10px] text-zinc-500 italic mt-1 truncate">
                              "{item.customization.note}"
                            </p>
                          )}

                          <div className="flex items-center justify-between mt-3">
                            <span className="text-xs font-semibold text-amber-400">
                              Rp {(price * item.quantity).toLocaleString('id-ID')}
                            </span>
                            
                            {/* Quantity Selector */}
                            <div className="flex items-center space-x-2.5 bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1">
                              <button
                                onClick={() => updateCartQuantity(item.id, -1)}
                                className="text-zinc-500 hover:text-white text-xs font-bold w-4 h-4 flex items-center justify-center cursor-pointer"
                              >
                                -
                              </button>
                              <span className="text-xs font-semibold">{item.quantity}</span>
                              <button
                                onClick={() => updateCartQuantity(item.id, 1)}
                                className="text-zinc-500 hover:text-white text-xs font-bold w-4 h-4 flex items-center justify-center cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Delete Button */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-1 text-zinc-500 hover:text-rose-400 transition-colors self-start cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-20">
                    <ShoppingCart className="h-12 w-12 text-zinc-700 mx-auto mb-4" />
                    <h4 className="text-sm font-semibold text-zinc-400">Keranjang Kosong</h4>
                    <p className="text-xs text-zinc-600 mt-1">Tambahkan menu kesukaanmu untuk memulai.</p>
                  </div>
                )}
              </div>

              {/* Checkout Form & Total Section */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-zinc-800 bg-zinc-950/40 space-y-4">
                  {/* Order Options */}
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-amber-200 uppercase tracking-wider block">
                      Informasi Pemesan
                    </span>
                    
                    <input
                      type="text"
                      placeholder="Nama Lengkap Anda"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-amber-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-all"
                    />

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setOrderType('dine-in')}
                        className={`py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          orderType === 'dine-in'
                            ? 'bg-amber-500/10 text-amber-400 border-amber-500'
                            : 'bg-zinc-900 text-zinc-500 border-zinc-850 hover:border-zinc-800'
                        }`}
                      >
                        Makan di Tempat
                      </button>
                      <button
                        onClick={() => setOrderType('takeaway')}
                        className={`py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          orderType === 'takeaway'
                            ? 'bg-amber-500/10 text-amber-400 border-amber-500'
                            : 'bg-zinc-900 text-zinc-500 border-zinc-850 hover:border-zinc-800'
                        }`}
                      >
                        Bawa Pulang
                      </button>
                    </div>

                    {orderType === 'dine-in' && (
                      <input
                        type="text"
                        placeholder="Nomor Meja Anda (Contoh: Meja 04)"
                        value={tableNumber}
                        onChange={(e) => setTableNumber(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-amber-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-all animate-fade-in"
                      />
                    )}
                  </div>

                  {/* Pricing Summary */}
                  <div className="space-y-1.5 border-t border-zinc-800 pt-4 text-xs">
                    <div className="flex justify-between text-zinc-400">
                      <span>Subtotal</span>
                      <span>Rp {getSubtotal().toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>Pajak Restoran PB1 (10%)</span>
                      <span>Rp {getTax().toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-dashed border-zinc-800">
                      <span>Total Pembayaran</span>
                      <span className="text-amber-400 font-serif">Rp {getTotal().toLocaleString('id-ID')}</span>
                    </div>
                  </div>

                  {/* Submit WhatsApp Link */}
                  <button
                    onClick={handleCheckoutWhatsApp}
                    className="w-full flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-600/10 transition-all cursor-pointer focus:outline-none text-sm"
                  >
                    <MessageSquare className="h-4.5 w-4.5 fill-white" />
                    <span>Kirim Pesanan ke WhatsApp</span>
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* --- Admin Add Menu Item Modal --- */}
      {isAddMenuOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-zinc-900 border border-emerald-500/25 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-zinc-800 flex items-start justify-between bg-zinc-950/40">
              <div>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-1">
                  Owner Portal
                </span>
                <h3 className="text-xl font-bold font-serif text-white">Tambah Menu Baru</h3>
              </div>
              <button
                onClick={() => setIsAddMenuOpen(false)}
                className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSubmitNewMenu} className="p-6 space-y-4 max-h-[65vh] overflow-y-auto">
              
              {/* Menu Name */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">
                  Nama Menu
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Premium Hazelnut Latte"
                  value={newMenuName}
                  onChange={(e) => setNewMenuName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3.5 py-2.5 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              {/* Price & Category */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">
                    Harga (Rp)
                  </label>
                  <input
                    type="number"
                    required
                    min="1000"
                    step="500"
                    placeholder="25000"
                    value={newMenuPrice}
                    onChange={(e) => setNewMenuPrice(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3.5 py-2.5 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">
                    Kategori
                  </label>
                  <select
                    value={newMenuCategory}
                    onChange={(e) => setNewMenuCategory(e.target.value as MenuItem['category'])}
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3 py-2.5 text-xs text-amber-100 focus:outline-none focus:border-amber-500 transition-colors cursor-pointer"
                  >
                    <option value="signature">Signature Kopi</option>
                    <option value="manual">Manual Brew</option>
                    <option value="non-coffee">Non-Kopi & Segar</option>
                    <option value="eats">Makanan / Cemilan</option>
                  </select>
                </div>
              </div>

              {/* Image upload with file / URL */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-amber-200 uppercase tracking-wider">
                    Foto / Gambar Menu
                  </label>
                  <span className="text-[9px] text-zinc-500">Upload file langsung atau gunakan URL</span>
                </div>
                
                {/* File Upload Input */}
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed rounded-xl cursor-pointer bg-zinc-950 hover:bg-zinc-900 border-zinc-800 hover:border-amber-500/50 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-3 pb-3">
                      <Plus className="h-6 w-6 text-zinc-500 mb-1" />
                      <p className="text-xs text-zinc-400 font-semibold">Klik untuk Upload File Foto</p>
                      <p className="text-[9px] text-zinc-600">PNG, JPG, JPEG (Maks. 2MB)</p>
                    </div>
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleNewImageUpload} 
                      className="hidden" 
                    />
                  </label>
                </div>

                <div className="flex items-center my-1 text-center justify-center">
                  <span className="h-px bg-zinc-800 w-12" />
                  <span className="text-[10px] text-zinc-500 uppercase px-2 font-bold">atau</span>
                  <span className="h-px bg-zinc-800 w-12" />
                </div>

                {/* Fallback Text Input */}
                <input
                  type="text"
                  placeholder="Atau tempel URL gambar di sini..."
                  value={newMenuImage.startsWith('data:') ? '' : newMenuImage}
                  onChange={(e) => setNewMenuImage(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3.5 py-2.5 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500 transition-colors"
                />

                {/* Image Preview */}
                {newMenuImage && (
                  <div className="mt-2 p-2 bg-zinc-950 rounded-xl border border-zinc-800 flex items-center space-x-3">
                    <img 
                      src={newMenuImage} 
                      alt="Preview Foto Baru" 
                      className="w-12 h-12 object-cover rounded-lg bg-zinc-850 border border-zinc-850"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600';
                      }}
                    />
                    <div className="text-[10px] text-emerald-400 font-semibold">
                      {newMenuImage.startsWith('data:') ? 'Foto Berhasil Diunggah dari File!' : 'Pratinjau Foto URL Dimuat'}
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">
                  Deskripsi Menu
                </label>
                <textarea
                  placeholder="Ceritakan cita rasa unik menu ini..."
                  value={newMenuDescription}
                  onChange={(e) => setNewMenuDescription(e.target.value)}
                  rows={2}
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl p-3.5 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              {/* Tags & Rating */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">
                    Tags (Pisahkan koma)
                  </label>
                  <input
                    type="text"
                    placeholder="Baru, Rekomendasi"
                    value={newMenuTags}
                    onChange={(e) => setNewMenuTags(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3.5 py-2.5 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">
                    Rating (1.0 - 5.0)
                  </label>
                  <input
                    type="number"
                    min="1.0"
                    max="5.0"
                    step="0.1"
                    placeholder="4.8"
                    value={newMenuRating}
                    onChange={(e) => setNewMenuRating(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3.5 py-2.5 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
              </div>

              {/* Customizable checkbox toggle */}
              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="newMenuCustomizable"
                  checked={newMenuCustomizable}
                  onChange={(e) => setNewMenuCustomizable(e.target.checked)}
                  className="h-4 w-4 rounded border-zinc-800 bg-zinc-950 text-amber-500 focus:ring-amber-500 cursor-pointer"
                />
                <label htmlFor="newMenuCustomizable" className="text-xs font-bold text-amber-200 uppercase tracking-wider cursor-pointer">
                  Minuman Dapat Dikustomisasi (Es/Gula/Susu)
                </label>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center space-x-3 pt-4 border-t border-zinc-850">
                <button
                  type="submit"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-lg transition-all text-xs cursor-pointer focus:outline-none"
                >
                  Tambah Menu Sekarang
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddMenuOpen(false)}
                  className="bg-zinc-850 hover:bg-zinc-800 text-zinc-400 font-semibold px-5 py-3 rounded-xl transition-all text-xs cursor-pointer focus:outline-none"
                >
                  Batal
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* --- Admin Edit Menu Item Modal --- */}
      {selectedItemForEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-zinc-900 border border-amber-500/25 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-zinc-800 flex items-start justify-between bg-zinc-950/40">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-1">
                  Owner Portal
                </span>
                <h3 className="text-xl font-bold font-serif text-white">Perbarui / Edit Menu</h3>
              </div>
              <button
                onClick={() => setSelectedItemForEdit(null)}
                className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSubmitEditMenu} className="p-6 space-y-4 max-h-[65vh] overflow-y-auto">
              
              {/* Menu Name */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">
                  Nama Menu
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Premium Hazelnut Latte"
                  value={editMenuName}
                  onChange={(e) => setEditMenuName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3.5 py-2.5 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              {/* Price & Category */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">
                    Harga (Rp)
                  </label>
                  <input
                    type="number"
                    required
                    min="1000"
                    step="500"
                    placeholder="25000"
                    value={editMenuPrice}
                    onChange={(e) => setEditMenuPrice(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3.5 py-2.5 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">
                    Kategori
                  </label>
                  <select
                    value={editMenuCategory}
                    onChange={(e) => setEditMenuCategory(e.target.value as MenuItem['category'])}
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3 py-2.5 text-xs text-amber-100 focus:outline-none focus:border-amber-500 transition-colors cursor-pointer"
                  >
                    <option value="signature">Signature Kopi</option>
                    <option value="manual">Manual Brew</option>
                    <option value="non-coffee">Non-Kopi & Segar</option>
                    <option value="eats">Makanan / Cemilan</option>
                  </select>
                </div>
              </div>

              {/* Image upload with file / URL (Edit) */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-amber-200 uppercase tracking-wider">
                    Foto / Gambar Menu
                  </label>
                  <span className="text-[9px] text-zinc-500">Upload file langsung atau gunakan URL</span>
                </div>
                
                {/* File Upload Input */}
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed rounded-xl cursor-pointer bg-zinc-950 hover:bg-zinc-900 border-zinc-800 hover:border-amber-500/50 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-3 pb-3">
                      <Plus className="h-6 w-6 text-zinc-500 mb-1" />
                      <p className="text-xs text-zinc-400 font-semibold">Klik untuk Upload File Foto Baru</p>
                      <p className="text-[9px] text-zinc-600">PNG, JPG, JPEG (Maks. 2MB)</p>
                    </div>
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleEditImageUpload} 
                      className="hidden" 
                    />
                  </label>
                </div>

                <div className="flex items-center my-1 text-center justify-center">
                  <span className="h-px bg-zinc-800 w-12" />
                  <span className="text-[10px] text-zinc-500 uppercase px-2 font-bold">atau</span>
                  <span className="h-px bg-zinc-800 w-12" />
                </div>

                {/* Fallback Text Input */}
                <input
                  type="text"
                  placeholder="Atau tempel URL gambar di sini..."
                  value={editMenuImage.startsWith('data:') ? '' : editMenuImage}
                  onChange={(e) => setEditMenuImage(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3.5 py-2.5 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500 transition-colors"
                />

                {/* Image Preview */}
                {editMenuImage && (
                  <div className="mt-2 p-2 bg-zinc-950 rounded-xl border border-zinc-800 flex items-center space-x-3">
                    <img 
                      src={editMenuImage} 
                      alt="Preview Foto Edit" 
                      className="w-12 h-12 object-cover rounded-lg bg-zinc-850 border border-zinc-850"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600';
                      }}
                    />
                    <div className="text-[10px] text-emerald-400 font-semibold">
                      {editMenuImage.startsWith('data:') ? 'Foto Berhasil Diunggah dari File!' : 'Pratinjau Foto URL Dimuat'}
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">
                  Deskripsi Menu
                </label>
                <textarea
                  placeholder="Ceritakan cita rasa unik menu ini..."
                  value={editMenuDescription}
                  onChange={(e) => setEditMenuDescription(e.target.value)}
                  rows={2}
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl p-3.5 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              {/* Tags & Rating */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">
                    Tags (Pisahkan koma)
                  </label>
                  <input
                    type="text"
                    placeholder="Baru, Rekomendasi"
                    value={editMenuTags}
                    onChange={(e) => setEditMenuTags(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3.5 py-2.5 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-amber-200 uppercase tracking-wider block">
                    Rating (1.0 - 5.0)
                  </label>
                  <input
                    type="number"
                    min="1.0"
                    max="5.0"
                    step="0.1"
                    placeholder="4.8"
                    value={editMenuRating}
                    onChange={(e) => setEditMenuRating(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3.5 py-2.5 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
              </div>

              {/* Customizable checkbox toggle */}
              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="editMenuCustomizable"
                  checked={editMenuCustomizable}
                  onChange={(e) => setEditMenuCustomizable(e.target.checked)}
                  className="h-4 w-4 rounded border-zinc-800 bg-zinc-950 text-amber-500 focus:ring-amber-500 cursor-pointer"
                />
                <label htmlFor="editMenuCustomizable" className="text-xs font-bold text-amber-200 uppercase tracking-wider cursor-pointer">
                  Minuman Dapat Dikustomisasi (Es/Gula/Susu)
                </label>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center space-x-3 pt-4 border-t border-zinc-850">
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-amber-950 font-bold py-3 rounded-xl shadow-lg transition-all text-xs cursor-pointer focus:outline-none"
                >
                  Perbarui Menu
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedItemForEdit(null)}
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
