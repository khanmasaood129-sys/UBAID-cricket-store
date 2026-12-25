import React from 'react';
import { FEATURED_BRANDS } from '../data/catalog';

interface BrandMarqueeProps {
  onSelectBrand: (brand: string) => void;
}

export const BrandMarquee: React.FC<BrandMarqueeProps> = ({ onSelectBrand }) => {
  const items = [...FEATURED_BRANDS, ...FEATURED_BRANDS];

  return (
    <div
      aria-label="Official Cricket Brands Showcase"
      className="marquee-wrapper relative w-full overflow-hidden bg-[#0E0709] border-b border-[#EAB308]/25 py-3.5 select-none"
    >
      {/* Left/Right soft fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#0E0709] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#0E0709] to-transparent"
      />

      <div className="animate-marquee items-center">
        {items.map((brand, idx) => (
          <div key={`${brand}-${idx}`} className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onSelectBrand(brand)}
              className="px-5 sm:px-7 font-display text-lg sm:text-xl font-extrabold tracking-[0.14em] uppercase text-zinc-200 hover:text-[#EAB308] transition-colors cursor-pointer whitespace-nowrap"
            >
              {brand}
            </button>
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-[#C8102E] shadow-[0_0_8px_#E01A38] shrink-0"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
