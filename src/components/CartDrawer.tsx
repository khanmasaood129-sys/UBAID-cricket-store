import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight, Truck, Tag } from 'lucide-react';
import type { CartItem, Product } from '../types';
import { PROMO_CODES, formatPKR } from '../data/catalog';
import { ProductMedia } from './EquipmentArtwork';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  products: Product[];
  appliedPromo: string;
  onApplyPromo: (code: string) => void;
  onUpdateQuantity: (productId: string, variant: string, delta: number, customPrint?: string) => void;
  onRemoveItem: (productId: string, variant: string, customPrint?: string) => void;
  onProceedToCheckout: () => void;
  onExploreShop: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
  items,
  products,
  appliedPromo,
  onApplyPromo,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onExploreShop,
}) => {
  const [couponInput, setCouponInput] = useState(appliedPromo);
  const [couponError, setCouponError] = useState('');

  const enriched = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((entry): entry is CartItem & { product: Product } => entry !== null);

  const subtotal = enriched.reduce((sum, e) => sum + e.product.price * e.quantity, 0);
  const originalTotal = enriched.reduce((sum, e) => sum + e.product.originalPrice * e.quantity, 0);
  const productSavings = Math.max(0, originalTotal - subtotal);

  const promoSpec = appliedPromo ? PROMO_CODES[appliedPromo] : undefined;
  const promoDiscount = promoSpec
    ? promoSpec.type === 'percent'
      ? Math.round((subtotal * promoSpec.value) / 100)
      : Math.min(subtotal, promoSpec.value)
    : 0;
  const finalTotal = Math.max(0, subtotal - promoDiscount);

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      onApplyPromo('');
      setCouponError('');
      return;
    }
    if (!PROMO_CODES[code]) {
      setCouponError('Invalid code. Try UBAID10 or CRICKET500.');
      return;
    }
    onApplyPromo(code);
    setCouponError('');
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
        >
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
            {/* Header */}
            <div className="px-5 py-4 bg-[#0B0B0D] text-white flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#EAB308]" />
                <h2 className="font-display text-xl font-bold tracking-wide">
                  Your Cart ({items.reduce((s, i) => s + i.quantity, 0)})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart"
                className="w-8 h-8 rounded-md bg-white/10 hover:bg-[#C8102E] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free Delivery Banner */}
            <div className="px-5 py-2.5 bg-[#F4F4F6] border-b border-zinc-200 flex items-center gap-2 text-xs font-semibold text-[#0B0B0D]">
              <Truck className="w-4 h-4 text-[#C8102E] shrink-0" />
              <span>Free Delivery across Pakistan on every order</span>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {enriched.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#F4F4F6] flex items-center justify-center text-zinc-400 mb-4">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0B0B0D]">
                    Your cart is empty
                  </h3>
                  <p className="text-sm text-zinc-500 mt-1 max-w-xs">
                    Browse {products.length} genuine cricket bats, balls, pads, gloves, helmets, shoes, team shirts &amp; kits.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onExploreShop();
                    }}
                    className="mt-5 h-10 px-6 rounded-md bg-[#C8102E] hover:bg-[#E01A38] text-white text-xs font-bold tracking-wider transition-colors cursor-pointer"
                  >
                    SHOP NOW
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-zinc-200">
                  {enriched.map(({ product, variant, quantity, customPrint }) => (
                    <li
                      key={`${product.id}-${variant}-${customPrint ?? ''}`}
                      className="py-4 flex gap-3.5"
                    >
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
                          <div className="min-w-0">
                            <h3 className="text-sm font-bold text-[#0B0B0D] truncate">
                              {product.name}
                            </h3>
                            <p className="text-xs text-zinc-500 truncate">{variant}</p>
                            {customPrint && (
                              <p className="text-[11px] font-semibold text-[#C8102E] truncate mt-0.5">
                                Back Print: {customPrint}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(product.id, variant, customPrint)}
                            aria-label={`Remove ${product.name}`}
                            className="text-zinc-400 hover:text-[#C8102E] p-1 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center border border-zinc-300 rounded h-8">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() =>
                                onUpdateQuantity(product.id, variant, -1, customPrint)
                              }
                              className="w-7 h-full flex items-center justify-center hover:bg-zinc-100 cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-bold tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() =>
                                onUpdateQuantity(product.id, variant, 1, customPrint)
                              }
                              className="w-7 h-full flex items-center justify-center hover:bg-zinc-100 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm font-extrabold text-[#0B0B0D] tabular-nums">
                            {formatPKR(product.price * quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Totals + Coupon */}
            {enriched.length > 0 && (
              <div className="p-5 bg-[#FAFAFA] border-t border-zinc-200 space-y-3">
                <form onSubmit={handleCouponSubmit} className="space-y-1.5">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                        placeholder="Promo code (e.g. UBAID10)"
                        aria-label="Promo coupon code"
                        className="w-full h-9 pl-8 pr-2.5 text-xs font-semibold uppercase bg-white border border-zinc-300 rounded-md focus:outline-none focus:border-[#C8102E]"
                      />
                      <Tag className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-2.5" />
                    </div>
                    <button
                      type="submit"
                      className="h-9 px-3.5 rounded-md bg-[#0B0B0D] hover:bg-[#C8102E] text-white text-xs font-bold tracking-wide transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {couponError && <p className="text-[11px] text-[#C8102E]">{couponError}</p>}
                  {appliedPromo && promoSpec && (
                    <div className="flex items-center justify-between text-[11px] text-emerald-700 font-semibold">
                      <span>
                        Code {appliedPromo} applied ({promoSpec.label})
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onApplyPromo('');
                          setCouponInput('');
                        }}
                        className="underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </form>

                <div className="space-y-1.5 text-sm pt-1">
                  <div className="flex justify-between text-zinc-600">
                    <span>Subtotal</span>
                    <span className="font-semibold tabular-nums">{formatPKR(subtotal)}</span>
                  </div>
                  {productSavings > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Product Savings</span>
                      <span className="font-semibold tabular-nums">- {formatPKR(productSavings)}</span>
                    </div>
                  )}
                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Coupon ({appliedPromo})</span>
                      <span className="font-semibold tabular-nums">- {formatPKR(promoDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-zinc-600">
                    <span>Delivery (All Pakistan)</span>
                    <span className="font-bold text-[#0B0B0D]">FREE</span>
                  </div>
                  <div className="flex justify-between text-base font-extrabold text-[#0B0B0D] pt-2 border-t border-zinc-200">
                    <span>Total</span>
                    <span className="tabular-nums text-[#C8102E]">{formatPKR(finalTotal)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onProceedToCheckout();
                  }}
                  className="w-full h-12 rounded-md bg-[#C8102E] hover:bg-[#E01A38] text-white font-bold text-sm tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  PROCEED TO CHECKOUT
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
