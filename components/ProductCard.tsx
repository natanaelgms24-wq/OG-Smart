
import React from 'react';
import { Product } from '../types';
import { Plus, Info, Zap, MessageCircle } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd, onViewDetails }) => {
  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const phoneNumber = "5547988624469";
    const condition = product.isUsed ? `(Semi-novo, saúde ${product.health})` : '(Novo)';
    const message = `Olá! Tenho interesse no ${product.name} ${condition} na OG Smart, no valor de R$ ${product.price.toLocaleString('pt-BR')}.`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="group bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden hover:border-green-500/50 transition-all duration-500 flex flex-col h-full shadow-sm">
      <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100 dark:bg-black">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className="bg-white/80 dark:bg-black/60 backdrop-blur-md text-zinc-800 dark:text-green-500 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider border border-zinc-200 dark:border-green-500/20 shadow-sm">
            {product.brand}
          </span>
          {product.isUsed && (
            <span className="bg-green-500/90 text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-wider flex items-center gap-1 shadow-sm">
              <Zap className="w-3 h-3" />
              SEMI-NOVO {product.health && `(${product.health})`}
            </span>
          )}
        </div>
        <button 
          onClick={() => onViewDetails(product)}
          className="absolute top-3 right-3 p-2 bg-white/80 dark:bg-black/60 backdrop-blur-md rounded-full text-zinc-800 dark:text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-sm border border-zinc-200 dark:border-green-500/20"
        >
          <Info className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-zinc-950 dark:text-zinc-100 font-bold text-lg mb-1 leading-tight group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
          {product.name}
        </h3>
        <p className="text-zinc-500 text-xs line-clamp-2 mb-4 flex-1">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-100 dark:border-zinc-800/50">
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-500 font-medium uppercase tracking-tighter">Preço</span>
            <span className="text-xl font-black text-zinc-950 dark:text-white">R$ {product.price.toLocaleString('pt-BR')}</span>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={handleWhatsAppClick}
              className="bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-green-600 dark:text-green-400 p-2.5 rounded-xl transition-all active:scale-95 border border-zinc-200 dark:border-zinc-700"
              title="Comprar via WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </button>
            <button
              onClick={() => onAdd(product)}
              className="bg-green-600 hover:bg-green-500 text-white p-2.5 rounded-xl transition-all active:scale-95 shadow-lg shadow-green-500/10"
              title="Adicionar ao Carrinho"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
