import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import type { Product } from '../types';
import { formatPKR } from '../data/catalog';
import { ProductMedia } from './EquipmentArtwork';

interface WishlistDrawerProps {
  open: boolean;
  onClose: () => void;
  wishlistIds: string[];
  products: Product[];
  onRemoveWishlist: (productId: string) => void;
  onMoveToCart: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  onClose,
  wishlistIds,
  products,
  onRemoveWishlist,
  onMoveToCart,
}) => {
  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Wishlist">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
          >
            <div className="px-5 py-4 bg-[#0B0B0D] text-white flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <Heart className="w-5 h-5 text-[#C8102E] fill-current" />
                <h2 className="font-display text-xl font-bold tracking-wide">
                  Wishlist ({savedProducts.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close wishlist"
                className="w-8 h-8 rounded-md bg-white/10 hover:bg-[#C8102E] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {savedProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#F4F4F6] flex items-center justify-center text-zinc-400 mb-4">
                    <Heart className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0B0B0D]">
                    No saved gear yet
                  </h3>
                  <p className="text-sm text-zinc-500 mt-1 max-w-xs">
                    Tap the heart icon on any product to save it here for later.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-zinc-200">
                  {savedProducts.map((product) => (
                    <li key={product.id} className="py-4 flex gap-3.5">
                      <div className="w-20 h-16 rounded-md bg-[#F4F4F6] overflow-hidden shrink-0 border border-zinc-200">
                        <ProductMedia
                          image={product.image}
                          artwork={product.artwork}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold text-[#0B0B0D] truncate">
                            {product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveWishlist(product.id)}
                            aria-label={`Remove ${product.name} from wishlist`}
                            className="text-zinc-400 hover:text-[#C8102E] p-1 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-sm font-extrabold text-[#C8102E] tabular-nums mt-0.5">
                          {formatPKR(product.price)}
                        </p>
                        <button
                          type="button"
                          onClick={() => onMoveToCart(product)}
                          className="mt-2 h-8 px-3 rounded bg-[#0B0B0D] hover:bg-[#C8102E] text-white text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <ShoppingCart className="w-3 h-3" />
                          Move to Cart
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
