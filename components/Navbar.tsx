
import React, { useState, useRef, useEffect } from 'react';
import { ShoppingBag, Search, User, Menu, LogOut, Home, Settings, ChevronDown, UserCircle, Bell } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  notificationCount: number;
  userName: string | null;
  onOpenCart: () => void;
  onOpenLogin: () => void;
  onLogout: () => void;
  onSearch: (term: string) => void;
  onGoHome: () => void;
  onOpenSettings: () => void;
  onOpenNotifications: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  cartCount, 
  notificationCount,
  userName, 
  onOpenCart, 
  onOpenLogin, 
  onLogout, 
  onSearch,
  onGoHome,
  onOpenSettings,
  onOpenNotifications
}) => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleProfileClick = () => {
    if (userName) {
      setIsProfileMenuOpen(!isProfileMenuOpen);
    } else {
      onOpenLogin();
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-black/95 backdrop-blur-md border-b border-zinc-100 dark:border-green-500/10 px-4 py-3 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 cursor-pointer" onClick={onGoHome}>
          <h1 className="text-2xl font-black italic tracking-tighter text-green-600 dark:text-green-500">OG SMART</h1>
        </div>

        {/* Central Search & Navigation Section */}
        <div className="hidden lg:flex flex-1 max-w-2xl items-center justify-center gap-6">
          <button 
            onClick={onGoHome}
            className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 hover:text-green-600 dark:hover:text-green-500 font-bold text-sm transition-colors group"
          >
            <Home className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span>Início</span>
          </button>

          <div className="flex-1 relative max-w-md">
            <input
              type="text"
              placeholder="Pesquisar celulares..."
              onChange={(e) => onSearch(e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-zinc-200 rounded-full py-2 px-10 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all text-sm"
            />
            <Search className="absolute left-3 top-2.5 text-zinc-400 dark:text-zinc-500 w-4 h-4" />
          </div>

          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={handleProfileClick}
              className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 hover:text-green-600 dark:hover:text-green-500 font-bold text-sm transition-colors group"
            >
              <User className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>{userName || 'Perfil'}</span>
              {userName && <ChevronDown className={`w-3 h-3 transition-transform ${isProfileMenuOpen ? 'rotate-180' : ''}`} />}
            </button>

            {/* Profile Dropdown Menu */}
            {isProfileMenuOpen && userName && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl shadow-xl py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="px-4 py-2 border-b border-zinc-100 dark:border-zinc-800 mb-1">
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Conta</p>
                  <p className="text-sm font-black dark:text-white truncate">{userName}</p>
                </div>
                <button className="w-full text-left px-4 py-2 text-sm text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 flex items-center gap-2 transition-colors">
                  <UserCircle className="w-4 h-4" /> Minha Conta
                </button>
                <button 
                  onClick={() => {
                    setIsProfileMenuOpen(false);
                    onOpenSettings();
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 flex items-center gap-2 transition-colors"
                >
                  <Settings className="w-4 h-4" /> Configurações
                </button>
                <div className="h-px bg-zinc-100 dark:bg-zinc-800 my-1" />
                <button 
                  onClick={() => {
                    setIsProfileMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-zinc-50 dark:hover:bg-zinc-800 flex items-center gap-2 transition-colors font-bold"
                >
                  <LogOut className="w-4 h-4" /> Sair
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Action Icons */}
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-1">
            <button 
              onClick={onOpenNotifications}
              className="relative p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors group"
              title="Notificações"
            >
              <Bell className="text-zinc-950 dark:text-zinc-200 w-5 h-5 group-hover:text-green-600 dark:group-hover:text-green-500 transition-colors" />
              {notificationCount > 0 && (
                <span className="absolute top-1.5 right-1.5 bg-red-500 text-white text-[8px] font-bold w-3.5 h-3.5 flex items-center justify-center rounded-full border border-white dark:border-black animate-pulse">
                  {notificationCount}
                </span>
              )}
            </button>
            <button 
              onClick={onOpenSettings}
              className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors group"
              title="Configurações"
            >
              <Settings className="text-zinc-950 dark:text-zinc-200 w-5 h-5 group-hover:text-green-600 dark:group-hover:text-green-500 transition-colors" />
            </button>
            <button 
              onClick={onOpenCart}
              className="relative p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors group"
              title="Carrinho"
            >
              <ShoppingBag className="text-zinc-950 dark:text-zinc-200 w-5 h-5 group-hover:text-green-600 dark:group-hover:text-green-500 transition-colors" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-green-600 dark:bg-green-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-white dark:border-black">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
