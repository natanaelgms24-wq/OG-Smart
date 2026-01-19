
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryBar } from './components/CategoryBar';
import { ProductCard } from './components/ProductCard';
import { AIAssistant } from './components/AIAssistant';
import { Cart } from './components/Cart';
import { ProductModal } from './components/ProductModal';
import { Login } from './components/Login';
import { SettingsModal } from './components/SettingsModal';
import { NotificationModal } from './components/NotificationModal';
import { PRODUCTS } from './constants';
import { Category, Product, CartItem } from './types';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'offer' | 'info' | 'alert';
  time: string;
  read: boolean;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: '1',
    title: 'OFERTAS ATUALIZADAS!',
    message: 'Nossa lista de preços foi atualizada hoje (14/01). Confira os novos valores do iPhone 16!',
    type: 'alert',
    time: 'HOJE',
    read: false
  },
  {
    id: '2',
    title: 'IPHONE 16 PRO MAX',
    message: 'Novas unidades de 256GB em Titânio Preto acabaram de chegar. Garanta o seu!',
    type: 'offer',
    time: '2 HORAS ATRÁS',
    read: false
  },
  {
    id: '3',
    title: 'REGRAS DE ENVIO',
    message: 'Lembramos que realizamos entregas em toda a região com suporte premium.',
    type: 'info',
    time: 'ONTEM',
    read: true
  }
];

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [userName, setUserName] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [systemNotificationsEnabled, setSystemNotificationsEnabled] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Check if system notifications are already granted
  useEffect(() => {
    if ('Notification' in window) {
      if (Notification.permission === 'granted') {
        setSystemNotificationsEnabled(true);
      }
    }
  }, []);

  const sendSystemNotification = useCallback((title: string, message: string) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, {
        body: message,
        icon: 'https://cdn-icons-png.flaticon.com/512/561/561127.png', // Fallback icon
      });
    }
  }, []);

  const handleEnableSystemNotifications = async () => {
    if (!('Notification' in window)) {
      alert('Este navegador não suporta notificações de sistema.');
      return;
    }

    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      setSystemNotificationsEnabled(true);
      sendSystemNotification('OG SMART ATIVADO!', 'Você agora receberá ofertas exclusivas diretamente no seu celular.');
    } else {
      alert('Permissão de notificação negada. Você pode alterar isso nas configurações do seu navegador.');
    }
  };

  const handleGoHome = useCallback(() => {
    setActiveCategory('All');
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeProduct = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handleLogout = () => {
    setUserName(null);
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  const handleAIRecommendation = (productId: string) => {
    const product = PRODUCTS.find(p => p.id === productId);
    if (product) {
      setSelectedProduct(product);
      setActiveCategory('All');
    }
  };

  return (
    <div className={`min-h-screen pb-20 selection:bg-green-500 selection:text-white transition-colors duration-300 ${theme === 'dark' ? 'bg-[#000000] text-[#f4f4f5]' : 'bg-zinc-50 text-zinc-950'}`}>
      <Navbar 
        cartCount={cartItems.reduce((acc, curr) => acc + curr.quantity, 0)} 
        notificationCount={unreadNotificationsCount}
        userName={userName}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenLogin={() => setIsLoginOpen(true)}
        onLogout={handleLogout}
        onSearch={setSearchQuery}
        onGoHome={handleGoHome}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenNotifications={() => setIsNotificationOpen(true)}
      />
      
      <main className="max-w-7xl mx-auto px-4 pt-6">
        <Hero />
        
        <div className="sticky top-[73px] z-40 bg-zinc-50/80 dark:bg-black/80 backdrop-blur-sm mb-6 -mx-4 px-4 py-2 flex flex-col gap-4 border-b border-transparent dark:border-green-500/5">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black italic tracking-tight">CATÁLOGO OG</h3>
            <span className="text-xs text-zinc-500 font-medium">{filteredProducts.length} itens</span>
          </div>
          <CategoryBar activeCategory={activeCategory} onSelect={setActiveCategory} />
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAdd={addToCart} 
                onViewDetails={setSelectedProduct}
              />
            ))}
          </div>
        ) : (
          <div className="py-20 flex flex-col items-center justify-center text-center opacity-50">
             <div className="w-16 h-16 bg-white dark:bg-zinc-900 rounded-full flex items-center justify-center mb-4 shadow-sm border dark:border-green-500/10">
                <span className="text-4xl text-zinc-400">?</span>
             </div>
             <p className="text-zinc-500 text-lg font-medium">Não encontramos nada para "{searchQuery}"</p>
             <button 
              onClick={handleGoHome}
              className="mt-4 text-green-600 dark:text-green-500 hover:opacity-80 font-bold"
             >
               Ver Todos os Celulares
             </button>
          </div>
        )}
      </main>

      <AIAssistant products={PRODUCTS} onSelectRecommended={handleAIRecommendation} />
      
      <Cart 
        items={cartItems} 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        onRemove={removeProduct}
        onUpdateQuantity={updateQuantity}
      />

      <ProductModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        onAdd={addToCart}
      />

      <Login 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        onLogin={setUserName} 
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        theme={theme}
        onThemeToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        systemNotificationsEnabled={systemNotificationsEnabled}
        onToggleSystemNotifications={handleEnableSystemNotifications}
      />

      <NotificationModal
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
        notifications={notifications}
        onMarkAsRead={handleMarkAsRead}
        onEnableSystemNotifications={handleEnableSystemNotifications}
        systemNotificationsEnabled={systemNotificationsEnabled}
      />

      <footer className="mt-20 border-t border-zinc-200 dark:border-zinc-800 pt-12 pb-24 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2">
            <h1 className="text-2xl font-black italic text-green-600 dark:text-green-500 mb-4 cursor-pointer" onClick={handleGoHome}>OG SMART</h1>
            <p className="text-zinc-500 max-w-xs text-sm">
              Especialistas em iPhones, Poco e Redmi. Qualidade e confiança que você só encontra aqui.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Catálogo</h4>
            <ul className="text-zinc-500 text-sm space-y-2">
              <li onClick={() => setActiveCategory('Apple')} className="hover:text-green-600 cursor-pointer transition-colors">Apple</li>
              <li onClick={() => setActiveCategory('Xiaomi')} className="hover:text-green-600 cursor-pointer transition-colors">Xiaomi / Redmi</li>
              <li onClick={() => setActiveCategory('Poco')} className="hover:text-green-600 cursor-pointer transition-colors">Poco</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">OG Smart</h4>
            <ul className="text-zinc-500 text-sm space-y-2">
              <li className="hover:text-green-600 cursor-pointer transition-colors">Fale no WhatsApp</li>
              <li className="hover:text-green-600 cursor-pointer transition-colors">Sobre a Loja</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800 text-center text-zinc-400 text-xs">
          © 2025 OG Smart Celulares. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
};

export default App;
