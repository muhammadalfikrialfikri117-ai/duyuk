import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Quiz } from './components/Quiz';
import { Menu, CartItem } from './components/Menu';
import { VirtualBrewer } from './components/VirtualBrewer';
import { Reservation } from './components/Reservation';
import { Reviews } from './components/Reviews';
import { Location } from './components/Location';
import { Footer } from './components/Footer';
import { MenuItem, MENU_ITEMS } from './data/menu';
import { DEFAULT_STORE_INFO, StoreInfo } from './data/storeInfo';

export default function App() {
  // Menu items list with local storage persistence
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('dningrat_menu');
    return saved ? JSON.parse(saved) : MENU_ITEMS;
  });

  // Admin authentication state
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('dningrat_is_admin') === 'true';
  });
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState('');

  // Persist menu changes to localStorage
  useEffect(() => {
    localStorage.setItem('dningrat_menu', JSON.stringify(menuItems));
  }, [menuItems]);

  // Editable store info for location/contact section
  const [storeInfo, setStoreInfo] = useState<StoreInfo>(() => {
    const saved = localStorage.getItem('dningrat_store_info');
    return saved ? JSON.parse(saved) : DEFAULT_STORE_INFO;
  });

  useEffect(() => {
    localStorage.setItem('dningrat_store_info', JSON.stringify(storeInfo));
  }, [storeInfo]);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Admin portal handlers
  const handleAdminToggleClick = () => {
    if (isAdmin) {
      // Logout
      setIsAdmin(false);
      localStorage.setItem('dningrat_is_admin', 'false');
      alert('Anda telah keluar dari Portal Owner (Admin).');
    } else {
      // Open Login Modal
      setIsAdminLoginOpen(true);
      setPasscodeInput('');
      setPasscodeError('');
    }
  };

  const handleAdminLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Default Owner passcode: admin123
    if (passcodeInput === 'admin123' || passcodeInput === 'ningratadmin') {
      setIsAdmin(true);
      localStorage.setItem('dningrat_is_admin', 'true');
      setIsAdminLoginOpen(false);
      setPasscodeInput('');
      setPasscodeError('');
      alert('Selamat Datang Owner D\'Ningrat Coffee! Mode Admin Aktif.');
    } else {
      setPasscodeError('Passcode salah. Silakan hubungi tim IT.');
    }
  };

  const handleAddMenuItem = (newItem: MenuItem) => {
    setMenuItems((prev) => [newItem, ...prev]);
  };

  const handleDeleteMenuItem = (id: string) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
    // Also remove from cart if it is present
    setCart((prevCart) => prevCart.filter((item) => item.menuItem.id !== id));
  };

  const handleUpdateMenuItem = (updatedItem: MenuItem) => {
    setMenuItems((prev) => prev.map((item) => item.id === updatedItem.id ? updatedItem : item));
    // Also update any matching items inside the cart
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.menuItem.id === updatedItem.id) {
          return { ...item, menuItem: updatedItem };
        }
        return item;
      })
    );
  };

  const handleUpdateStoreInfo = (updatedInfo: StoreInfo) => {
    setStoreInfo(updatedInfo);
  };

  // Track scroll position to set active navigation links
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'quiz', 'menu', 'brewer', 'reservation', 'reviews', 'location'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToCart = (menuItem: MenuItem, customization: CartItem['customization']) => {
    // Generate unique ID based on configuration
    const customHash = `${menuItem.id}-${customization.temperature}-${customization.sweetness}-${customization.milk}`;
    
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === customHash);
      if (existingIndex > -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingIndex].quantity += 1;
        return updatedCart;
      }
      return [
        ...prevCart,
        {
          id: customHash,
          menuItem,
          quantity: 1,
          customization
        }
      ];
    });

    // Automatically open the cart to show feedback
    setIsCartOpen(true);
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== cartItemId));
  };

  const updateCartQuantity = (cartItemId: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === cartItemId) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const scrollToId = (id: string) => {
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

  // Count total quantity in cart
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="bg-zinc-950 min-h-screen text-white font-sans selection:bg-amber-500 selection:text-amber-950">
      {/* Navigation Header */}
      <Header
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
        activeSection={activeSection}
        isAdmin={isAdmin}
        onAdminClick={handleAdminToggleClick}
      />

      {/* Main Sections */}
      <main>
        <Hero
          onExploreMenu={() => scrollToId('menu')}
          onBookTable={() => scrollToId('reservation')}
        />
        
        <About />
        
        <Quiz
          onAddToCart={(item, customization) => addToCart(item, customization)}
        />
        
        <Menu
          cart={cart}
          addToCart={addToCart}
          removeFromCart={removeFromCart}
          updateCartQuantity={updateCartQuantity}
          isCartOpen={isCartOpen}
          setIsCartOpen={setIsCartOpen}
          menuItems={menuItems}
          isAdmin={isAdmin}
          onAddMenuItem={handleAddMenuItem}
          onDeleteMenuItem={handleDeleteMenuItem}
          onUpdateMenuItem={handleUpdateMenuItem}
        />
        
        <VirtualBrewer />
        
        <Reservation />
        
        <Reviews />
        
        <Location
          storeInfo={storeInfo}
          isAdmin={isAdmin}
          onUpdateStoreInfo={handleUpdateStoreInfo}
        />
      </main>

      {/* --- Admin Passcode Login Modal --- */}
      {isAdminLoginOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-zinc-900 border border-amber-500/25 rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl p-6 relative">
            <h3 className="text-lg font-bold font-serif text-white mb-2">Portal Owner Cafe</h3>
            <p className="text-xs text-zinc-400 mb-4">
              Silakan masukkan passcode otorisasi untuk mengakses fitur penambahan dan penghapusan menu.
            </p>
            
            <form onSubmit={handleAdminLoginSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-amber-200 uppercase tracking-wider block mb-1">
                  Passcode Admin
                </label>
                <input
                  type="password"
                  required
                  placeholder="Masukkan passcode..."
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500 transition-colors"
                />
                
                {passcodeError && (
                  <p className="text-[10px] text-rose-400 mt-1.5 font-semibold">
                    {passcodeError}
                  </p>
                )}

                <p className="text-[9px] text-zinc-500 mt-2">
                  * Petunjuk Owner: Ketik <strong className="text-amber-400">admin123</strong> untuk masuk.
                </p>
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-amber-950 font-bold py-2 rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Masuk Portal
                </button>
                <button
                  type="button"
                  onClick={() => setIsAdminLoginOpen(false)}
                  className="bg-zinc-800 hover:bg-zinc-700 text-zinc-400 py-2 px-4 rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer Branding */}
      <Footer />
    </div>
  );
}
