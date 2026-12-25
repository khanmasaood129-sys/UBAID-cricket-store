import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { CategoryItem } from '../types';
import { ProductMedia } from './EquipmentArtwork';

interface CategoryCardProps {
  category: CategoryItem;
  productCount: number;
  onSelect: (categoryId: CategoryItem['id']) => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  productCount,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(category.id)}
      className="group relative flex flex-col text-left bg-white border border-zinc-200 rounded-lg overflow-hidden glow-red-hover hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] cursor-pointer"
    >
      <div className="relative aspect-[4/3] w-full bg-[#F4F4F6] overflow-hidden">
        <ProductMedia
          image={category.image}
          artwork={category.artwork}
          alt={category.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      </div>

      <div className="p-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-xl font-bold tracking-tight text-[#0B0B0D] group-hover:text-[#C8102E] transition-colors truncate">
            {category.name}
          </h3>
          <p className="text-xs text-zinc-500 mt-0.5 tabular-nums">
            {productCount} {productCount === 1 ? 'Product' : 'Products'}
          </p>
        </div>
        <span className="w-9 h-9 rounded-md bg-[#F4F4F6] text-[#0B0B0D] group-hover:bg-[#C8102E] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </button>
  );
};
