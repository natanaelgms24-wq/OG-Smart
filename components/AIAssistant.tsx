
import React, { useState } from 'react';
import { Sparkles, Send, Loader2, X } from 'lucide-react';
import { getShoppingAdvice } from '../services/gemini';
import { Product } from '../types';

interface AIAssistantProps {
  products: Product[];
  onSelectRecommended: (productId: string) => void;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ products, onSelectRecommended }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<{ name: string; reasoning: string } | null>(null);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setRecommendation(null);
    const result = await getShoppingAdvice(prompt, products);
    
    if (result) {
      const product = products.find(p => p.id === result.productId);
      if (product) {
        setRecommendation({ name: product.name, reasoning: result.reasoning });
        onSelectRecommended(product.id);
      }
    }
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {isOpen ? (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-green-500/30 rounded-2xl w-80 sm:w-96 shadow-2xl overflow-hidden flex flex-col max-h-[500px] animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-green-600 p-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-white">
              <Sparkles className="w-5 h-5" />
              <span className="font-bold">OG Intelligence</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 overflow-y-auto flex-1 space-y-4 min-h-[150px]">
            {recommendation ? (
              <div className="bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-xl border border-green-500/30">
                <p className="text-xs text-green-600 dark:text-green-400 font-bold mb-1 uppercase tracking-widest">Recomendação OG:</p>
                <h4 className="text-zinc-950 dark:text-white font-bold mb-2">{recommendation.name}</h4>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm italic">"{recommendation.reasoning}"</p>
                <button 
                   onClick={() => setRecommendation(null)}
                   className="mt-4 text-xs text-zinc-500 underline"
                >
                  Perguntar outra coisa
                </button>
              </div>
            ) : (
              <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
                Olá! Sou a IA da OG Smart. O que você procura em um celular hoje?
              </p>
            )}
            
            {loading && (
              <div className="flex items-center justify-center py-4">
                <Loader2 className="w-6 h-6 text-green-600 animate-spin" />
              </div>
            )}
          </div>

          <form onSubmit={handleAsk} className="p-4 bg-zinc-50 dark:bg-black/40 border-t border-zinc-200 dark:border-zinc-800">
            <div className="relative">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Como posso te ajudar?"
                className="w-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl py-2 px-4 pr-10 text-sm text-zinc-950 dark:text-zinc-200 focus:outline-none focus:border-green-500"
              />
              <button 
                disabled={loading}
                type="submit"
                className="absolute right-2 top-1.5 p-1 text-green-600 hover:text-green-500 disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-green-600 hover:bg-green-500 text-white p-4 rounded-full shadow-lg shadow-green-500/20 transition-all hover:scale-110 active:scale-95 group"
        >
          <Sparkles className="w-6 h-6 group-hover:animate-pulse" />
        </button>
      )}
    </div>
  );
};
