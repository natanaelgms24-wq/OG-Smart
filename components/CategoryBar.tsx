
import React from 'react';
import { Category } from '../types';

interface CategoryBarProps {
  activeCategory: Category;
  onSelect: (category: Category) => void;
}

const categories: Category[] = [
  'All', 
  'Apple', 
  'Xiaomi', 
  'Poco', 
  'Samsung', 
  'Motorola', 
  'Semi-Novos', 
  'Acessórios', 
  'Informática', 
  'Relógios', 
  'JBL', 
  'Perfumes',
  'IWILL'
];

export const CategoryBar: React.FC<CategoryBarProps> = ({ activeCategory, onSelect }) => {
  return (
    <div className="flex gap-3 overflow-x-auto pb-6 pt-2 no-scrollbar">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat as Category)}
          className={`px-8 py-3 rounded-2xl whitespace-nowrap text-xs font-black uppercase tracking-widest transition-all duration-300 border ${
            activeCategory === cat
              ? 'bg-green-600 text-white border-green-500 scale-105 shadow-xl shadow-green-600/20'
              : 'bg-zinc-900 text-zinc-500 border-zinc-800 hover:border-green-500/50 hover:text-zinc-200'
          }`}
        >
          {cat === 'All' ? 'TUDO' : cat}
        </button>
      ))}
    </div>
  );
};
