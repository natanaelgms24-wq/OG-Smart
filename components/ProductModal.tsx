
import React, { useState, useEffect } from 'react';
import { X, Shield, Truck, RotateCcw, MessageCircle, Zap, ChevronLeft, ChevronRight, ShieldAlert } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAdd: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onAdd }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [product]);

  if (!product) return null;

  const handleDirectBuy = () => {
    const phoneNumber = "5547988624469";
    const condition = product.isUsed ? `(Semi-novo, saúde ${product.health})` : '(Novo)';
    const message = `Olá OG Smart! Gostaria de comprar o ${product.name} no valor de R$ ${product.price.toLocaleString('pt-BR')}.`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const isApple = product.brand === 'Apple';

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={onClose} />
      <div className="relative w-full max-w-5xl bg-zinc-950 rounded-[3rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 grid grid-cols-1 md:grid-cols-2 border border-green-500/20">
        <button onClick={onClose} className="absolute top-6 right-6 z-20 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all border border-white/10 backdrop-blur-md">
          <X className="w-6 h-6" />
        </button>

        {/* Gallery Section */}
        <div className="bg-[#050505] flex flex-col items-center justify-center p-8 space-y-8">
          <div className="relative group w-full aspect-square flex items-center justify-center overflow-hidden rounded-3xl">
            <img 
              src={product.images[activeImageIndex]} 
              alt={product.name} 
              className="w-full h-full object-contain max-h-[500px] transition-all duration-700 animate-in fade-in zoom-in-90" 
            />
            
            {product.images.length > 1 && (
              <>
                <button 
                  onClick={(e) => { e.stopPropagation(); prevImage(); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/40 hover:bg-green-600/80 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all border border-white/10"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); nextImage(); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/40 hover:bg-green-600/80 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all border border-white/10"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                    activeImageIndex === idx 
                      ? 'border-green-500 scale-110 shadow-[0_0_20px_rgba(34,197,94,0.4)]' 
                      : 'border-zinc-800 opacity-40 hover:opacity-100 scale-100'
                  }`}
                >
                  <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details Section */}
        <div className="p-8 md:p-12 flex flex-col overflow-y-auto max-h-[90vh] md:max-h-none bg-zinc-950">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-green-500/10 text-green-500 font-black text-xs tracking-widest uppercase px-3 py-1 rounded-full border border-green-500/20">{product.brand}</span>
            {product.isUsed && (
              <span className="bg-white/10 text-white text-[10px] font-black px-3 py-1 rounded-full flex items-center gap-1 border border-white/10">
                <Zap className="w-3 h-3 text-green-500" /> SEMI-NOVO
              </span>
            )}
          </div>
          
          <h2 className="text-4xl font-black text-white mb-4 leading-[1.1] tracking-tighter">{product.name}</h2>
          
          <div className="flex items-baseline gap-3 mb-8">
            <span className="text-5xl font-black text-white tracking-tighter">R$ {product.price.toLocaleString('pt-BR')}</span>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            {Object.entries(product.specs).map(([key, value]) => (
              <div key={key} className="p-4 bg-zinc-900/50 rounded-2xl border border-white/5">
                <p className="text-[10px] text-zinc-500 font-bold uppercase mb-1">{key}</p>
                <p className="text-sm text-white font-bold">{value}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-auto pt-6 border-t border-white/5">
            <button 
              onClick={() => {
                onAdd(product);
                onClose();
              }}
              className="flex-1 bg-zinc-900 hover:bg-zinc-800 text-white py-5 rounded-2xl font-black text-sm transition-all active:scale-95 border border-white/5"
            >
              ADD AO CARRINHO
            </button>
            <button 
              onClick={handleDirectBuy}
              className="flex-[2] bg-green-600 hover:bg-green-500 text-white py-5 rounded-2xl font-black text-xl transition-all active:scale-95 shadow-[0_10px_30px_rgba(34,197,94,0.3)] flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-6 h-6" />
              FECHAR AGORA
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

