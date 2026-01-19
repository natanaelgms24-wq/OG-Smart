
import React from 'react';
import { X, Bell, Zap, Tag, Info, Check, Smartphone } from 'lucide-react';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'offer' | 'info' | 'alert';
  time: string;
  read: boolean;
}

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onEnableSystemNotifications: () => void;
  systemNotificationsEnabled: boolean;
}

export const NotificationModal: React.FC<NotificationModalProps> = ({ 
  isOpen, 
  onClose, 
  notifications, 
  onMarkAsRead,
  onEnableSystemNotifications,
  systemNotificationsEnabled
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white dark:bg-zinc-950 rounded-[2.5rem] shadow-2xl animate-in slide-in-from-right-10 duration-300 overflow-hidden border border-green-500/10 flex flex-col max-h-[80vh]">
        <div className="p-8 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Bell className="text-green-500 w-6 h-6" />
            <h2 className="text-2xl font-black text-zinc-950 dark:text-white italic tracking-tight">OG NOTIFICAÇÕES</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full text-zinc-500 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* System Notification Promo */}
        {!systemNotificationsEnabled && (
          <div className="mx-4 mt-4 p-4 bg-green-500/10 rounded-3xl border border-green-500/20 flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-green-500 rounded-xl text-white">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-black text-zinc-900 dark:text-white uppercase">Alertas no Celular</p>
                <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Receba ofertas exclusivas mesmo com o app fechado.</p>
              </div>
            </div>
            <button 
              onClick={onEnableSystemNotifications}
              className="w-full bg-green-600 hover:bg-green-500 text-white text-[10px] font-bold py-2 rounded-xl transition-all active:scale-95"
            >
              ATIVAR NOTIFICAÇÕES EXTERNAS
            </button>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.length === 0 ? (
            <div className="py-20 text-center">
              <Bell className="w-12 h-12 text-zinc-200 dark:text-zinc-800 mx-auto mb-4" />
              <p className="text-zinc-500 font-medium">Nenhuma notificação por aqui.</p>
            </div>
          ) : (
            notifications.map((notif) => (
              <div 
                key={notif.id}
                onClick={() => onMarkAsRead(notif.id)}
                className={`relative p-5 rounded-3xl border transition-all cursor-pointer group ${
                  notif.read 
                  ? 'bg-zinc-50 dark:bg-zinc-900/30 border-zinc-100 dark:border-zinc-800 opacity-70' 
                  : 'bg-white dark:bg-zinc-900 border-green-500/20 shadow-lg shadow-green-500/5'
                }`}
              >
                {!notif.read && (
                  <span className="absolute top-4 right-4 w-2 h-2 bg-green-500 rounded-full" />
                )}
                
                <div className="flex gap-4">
                  <div className={`p-3 rounded-2xl flex-shrink-0 ${
                    notif.type === 'offer' ? 'bg-green-500/10 text-green-500' :
                    notif.type === 'alert' ? 'bg-red-500/10 text-red-500' :
                    'bg-blue-500/10 text-blue-500'
                  }`}>
                    {notif.type === 'offer' ? <Tag className="w-5 h-5" /> : 
                     notif.type === 'alert' ? <Zap className="w-5 h-5" /> : 
                     <Info className="w-5 h-5" />}
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="text-sm font-black text-zinc-950 dark:text-white mb-1 group-hover:text-green-500 transition-colors">
                      {notif.title}
                    </h4>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mb-2">
                      {notif.message}
                    </p>
                    <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">
                      {notif.time}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-zinc-50 dark:bg-black/40 border-t border-zinc-100 dark:border-zinc-800 text-center">
          <p className="text-[10px] text-zinc-400 font-black uppercase tracking-[0.2em]">Fique por dentro das novidades OG Smart</p>
        </div>
      </div>
    </div>
  );
};
