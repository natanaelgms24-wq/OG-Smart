
import React from 'react';
import { ArrowRight, Zap } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative rounded-[2.5rem] overflow-hidden bg-zinc-950 border border-green-500/20 mb-8 p-8 md:p-12 shadow-2xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,197,94,0.15),transparent)] pointer-events-none" />
      
      <div className="relative z-10 max-w-2xl">
        <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-500 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6 border border-green-500/20 shadow-[0_0_20px_rgba(34,197,94,0.1)]">
          <Zap className="w-3 h-3" />
          <span>OFERTAS ATUALIZADAS 14/01</span>
        </div>
        
        <h2 className="text-5xl md:text-7xl font-black text-white mb-6 leading-[1] tracking-tighter">
          TECNOLOGIA <span className="text-green-500 italic">OG SMART.</span>
        </h2>
        
        <p className="text-zinc-400 text-lg mb-8 max-w-md leading-relaxed">
          Os melhores iPhones, Redmi e Poco do Brasil com garantia e suporte premium que você merece.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button className="bg-green-600 text-white px-8 py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-green-500 transition-all hover:scale-105 active:scale-95 group shadow-[0_10px_30px_rgba(34,197,94,0.3)]">
            EXPLORAR CATÁLOGO
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
      
      <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-l from-zinc-950 via-transparent to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1727210214300-47b2e38c7f99?auto=format&fit=crop&q=80&w=1200" 
          alt="Hero Device" 
          className="w-full h-full object-cover opacity-60 scale-125 rotate-6 translate-x-20 hover:scale-150 transition-transform duration-[10s]"
        />
      </div>
    </div>
  );
};
