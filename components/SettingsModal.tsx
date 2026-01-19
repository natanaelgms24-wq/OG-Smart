
import React from 'react';
import { X, Moon, Sun, Bell, ShieldCheck, Smartphone } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  onThemeToggle: () => void;
  systemNotificationsEnabled: boolean;
  onToggleSystemNotifications: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ 
  isOpen, 
  onClose, 
  theme, 
  onThemeToggle,
  systemNotificationsEnabled,
  onToggleSystemNotifications
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white dark:bg-zinc-950 rounded-[2.5rem] shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden border border-green-500/10">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-black text-zinc-950 dark:text-white italic">OG SETTINGS</h2>
            <button onClick={onClose} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full text-zinc-500 transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-green-500/10">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-500/10 text-green-600 rounded-lg">
                  {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                </div>
                <div>
                  <p className="font-bold text-sm text-zinc-950 dark:text-white">Aparência</p>
                  <p className="text-xs text-zinc-500">{theme === 'dark' ? 'Modo OG (Escuro)' : 'Modo Claro'}</p>
                </div>
              </div>
              <button 
                onClick={onThemeToggle}
                className={`w-12 h-6 rounded-full transition-colors relative ${theme === 'dark' ? 'bg-green-600' : 'bg-zinc-300'}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${theme === 'dark' ? 'left-7' : 'left-1'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-green-500/10">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-zinc-200 dark:bg-zinc-800 rounded-lg text-zinc-500">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm text-zinc-950 dark:text-white">Alertas Externos</p>
                  <p className="text-xs text-zinc-500">Notificações no Celular</p>
                </div>
              </div>
              <button 
                onClick={onToggleSystemNotifications}
                className={`w-12 h-6 rounded-full transition-colors relative ${systemNotificationsEnabled ? 'bg-green-600' : 'bg-zinc-300'}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${systemNotificationsEnabled ? 'left-7' : 'left-1'}`} />
              </button>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-full mt-8 bg-zinc-950 dark:bg-green-600 text-white font-black py-4 rounded-2xl transition-all active:scale-95 shadow-lg shadow-green-500/10"
          >
            SALVAR ALTERAÇÕES
          </button>
        </div>
      </div>
    </div>
  );
};
