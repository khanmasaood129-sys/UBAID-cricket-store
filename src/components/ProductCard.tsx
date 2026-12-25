import React from 'react';
import { Heart, ShoppingCart, Star, Zap } from 'lucide-react';
import type { Product } from '../types';
import { formatPKR } from '../data/catalog';
import { ProductMedia } from './EquipmentArtwork';
import { BrandSticker } from './BrandSticker';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onQuickView,
}) => {
  return (
    <article className="group relative flex flex-col bg-white border border-[#DDD6C6] rounded-lg overflow-hidden glow-red-hover hover:-translate-y-1">
      {/* Studio Image Surface */}
      <div className="relative aspect-[4/3] w-full bg-[#ECE8DD] overflow-hidden">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`View details for ${product.name}`}
          className="w-full h-full block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C8102E]"
        >
          <ProductMedia
            image={product.image}
            artwork={product.artwork}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
        </button>

        {/* Single Clean Discount Tag */}
        {product.discountPercent > 0 && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#C8102E] text-white text-[11px] font-bold tracking-wide tabular-nums">
            -{product.discountPercent}% OFF
          </span>
        )}

        {/* Wishlist Toggle Button */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-200 cursor-pointer ${
            isWishlisted
              ? 'bg-[#C8102E] border-[#C8102E] text-white'
              : 'bg-white/90 border-zinc-200 text-[#0B0B0D] hover:border-[#C8102E] hover:text-[#C8102E]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Authentic Company Brand Sticker */}
        <div className="pointer-events-none absolute bottom-3 left-3 z-10">
          <BrandSticker brand={product.brand} />
        </div>
      </div>

      {/* Details */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold tracking-wider text-zinc-500 uppercase truncate">
            {product.league ? `${product.league} · ${product.brand}` : product.brand}
          </p>
          {product.teamColors && (
            <span className="inline-flex items-center gap-0.5 shrink-0" aria-hidden="true">
              <span
                className="w-2.5 h-2.5 rounded-full border border-black/15"
                style={{ backgroundColor: product.teamColors[0] }}
              />
              <span
                className="w-2.5 h-2.5 rounded-full border border-black/15"
                style={{ backgroundColor: product.teamColors[1] }}
              />
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="mt-1 text-left cursor-pointer"
        >
          <h3 className="text-[16px] font-bold text-[#0B0B0D] group-hover:text-[#C8102E] transition-colors leading-snug line-clamp-1">
            {product.name}
          </h3>
        </button>

        {/* Star Rating */}
        <div className="mt-2 flex items-center gap-1.5 text-xs">
          <div className="flex items-center gap-0.5 text-[#D4A017]" aria-label={`Rated ${product.rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.round(product.rating) ? 'fill-current' : 'text-zinc-300'
                }`}
              />
            ))}
          </div>
          <span className="font-semibold text-[#0B0B0D] tabular-nums">{product.rating.toFixed(1)}</span>
          <span className="text-zinc-400 tabular-nums">({product.reviewCount})</span>
        </div>

        {/* Pricing Baseline */}
        <div className="mt-auto pt-3 space-y-1">
          <div className="flex items-baseline gap-2.5 flex-wrap">
            <span className="text-[19px] font-extrabold text-[#0B0B0D] tabular-nums">
              {formatPKR(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-[13px] text-zinc-400 line-through tabular-nums">
                {formatPKR(product.originalPrice)}
              </span>
            )}
          </div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-medium">
            {product.originalPrice > product.price ? (
              <span className="text-emerald-700 font-semibold tabular-nums">
                Save {formatPKR(product.originalPrice - product.price)}
              </span>
            ) : (
              <span className="text-emerald-700 font-semibold">In Stock</span>
            )}
            <span className="text-zinc-500">Free Delivery</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="h-10 px-3 rounded-md bg-[#0B0B0D] hover:bg-[#1E1E24] text-white text-xs font-bold tracking-wide inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <ShoppingCart className="w-3.5 h-3.5 shrink-0" />
            Add to Cart
          </button>
          <button
            type="button"
            onClick={() => onBuyNow(product)}
            className="btn-shimmer h-10 px-3 rounded-md bg-[#C8102E] hover:bg-[#E01A38] text-white text-xs font-bold tracking-wide inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Zap className="w-3.5 h-3.5 shrink-0" />
            Buy Now
          </button>
        </div>
      </div>

      {/* Expanding crimson-to-gold hairline on card hover */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#C8102E] via-[#EAB308] to-[#C8102E] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
      />
    </article>
  );
};
