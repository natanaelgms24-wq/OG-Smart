
import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  items: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
}

export const Cart: React.FC<CartProps> = ({ items, isOpen, onClose, onRemove, onUpdateQuantity }) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleWhatsAppCheckout = () => {
    const phoneNumber = "5547988624469";
    const messageHeader = "Olá OG Smart! Gostaria de fazer um pedido:%0A%0A";
    const itemsList = items.map(item => `- ${item.name} (${item.quantity}x) - R$ ${(item.price * item.quantity).toLocaleString('pt-BR')}`).join('%0A');
    const messageFooter = `%0A%0A*Total: R$ ${total.toLocaleString('pt-BR')}*%0A%0A`;
    
    const fullMessage = messageHeader + itemsList + messageFooter;
    window.open(`https://wa.me/${phoneNumber}?text=${fullMessage}`, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white dark:bg-zinc-950 shadow-2xl animate-in slide-in-from-right duration-300 flex flex-col border-l border-green-500/10">
        <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-green-600 w-5 h-5" />
            <h2 className="text-xl font-bold text-zinc-950 dark:text-white tracking-tight">CARRINHO OG</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full text-zinc-400 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag className="w-10 h-10 text-zinc-400 dark:text-zinc-700" />
              </div>
              <p className="text-zinc-500 font-medium">Seu carrinho está vazio</p>
              <button 
                onClick={onClose}
                className="mt-4 text-green-600 hover:text-green-500 font-bold"
              >
                Voltar às compras
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 group">
                <div className="w-24 h-24 bg-zinc-100 dark:bg-black rounded-xl overflow-hidden flex-shrink-0">
                  <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="text-zinc-950 dark:text-white font-bold leading-tight">{item.name}</h4>
                      <button onClick={() => onRemove(item.id)} className="text-zinc-400 hover:text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-zinc-500 text-xs mt-1">{item.brand} {item.isUsed && '(Semi-novo)'}</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900/50">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="p-1.5 hover:text-green-600 transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-sm font-bold text-zinc-700 dark:text-zinc-200">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="p-1.5 hover:text-green-600 transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="font-bold text-green-600 dark:text-green-400">R$ {(item.price * item.quantity).toLocaleString('pt-BR')}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50">
            <div className="flex justify-between mb-4">
              <span className="text-zinc-500">Subtotal</span>
              <span className="text-zinc-950 dark:text-white font-bold">R$ {total.toLocaleString('pt-BR')}</span>
            </div>
            <button 
              onClick={handleWhatsAppCheckout}
              className="w-full bg-green-600 hover:bg-green-500 text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-green-500/20 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-6 h-6" />
              FINALIZAR PEDIDO
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
