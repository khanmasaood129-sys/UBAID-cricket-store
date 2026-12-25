import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Heart, ShoppingCart, Zap, Check, Minus, Plus, Truck, ShieldCheck, Ruler, Shirt, Camera } from 'lucide-react';
import type { Product, ProductReview } from '../types';
import { formatPKR } from '../data/catalog';
import { ProductMedia } from './EquipmentArtwork';
import { BrandSticker } from './BrandSticker';

const BAT_SIZE_GUIDE = [
  { height: '4\'6" – 4\'10"', size: 'Size 5', age: '9–11 yrs' },
  { height: '4\'10" – 5\'2"', size: 'Size 6', age: '11–13 yrs' },
  { height: '5\'2" – 5\'6"', size: 'Harrow', age: '13–15 yrs' },
  { height: '5\'6" – 6\'1"', size: 'Short Handle (SH)', age: 'Senior Std' },
  { height: '6\'1"+', size: 'Long Handle (LH)', age: 'Tall Senior' },
];

interface ProductDetailModalProps {
  product: Product | null;
  isWishlisted: boolean;
  reviews: ProductReview[];
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, variant: string, quantity: number, customPrint?: string) => void;
  onBuyNow: (product: Product, variant: string, quantity: number, customPrint?: string) => void;
  onAddReview: (review: ProductReview) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isWishlisted,
  reviews,
  onClose,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onAddReview,
}) => {
  const [selectedVariant, setSelectedVariant] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [printName, setPrintName] = useState('');
  const [printNumber, setPrintNumber] = useState('');
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const [revAuthor, setRevAuthor] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [revPhoto, setRevPhoto] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] ?? 'Standard');
      setQuantity(1);
      setPrintName('');
      setPrintNumber('');
      setShowSizeGuide(false);
    }
  }, [product]);

  const isJersey =
    product?.category === 'international-jerseys' || product?.category === 'league-jerseys';
  const isBat = product?.category === 'bats';
  const customPrintLabel =
    isJersey && (printName.trim() || printNumber.trim())
      ? `${printName.trim().toUpperCase()} ${printNumber.trim() ? `#${printNumber.trim()}` : ''}`.trim()
      : undefined;
  const productReviews = product ? reviews.filter((r) => r.productId === product.id) : [];

  const handleReviewPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || file.size > 1_200_000) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setRevPhoto(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || !revAuthor.trim() || !revComment.trim()) return;
    onAddReview({
      id: `rev-${Date.now()}`,
      productId: product.id,
      author: revAuthor.trim(),
      rating: revRating,
      comment: revComment.trim(),
      photoDataUrl: revPhoto || undefined,
      createdAt: new Date().toISOString(),
    });
    setRevAuthor('');
    setRevComment('');
    setRevRating(5);
    setRevPhoto('');
  };

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-xl shadow-2xl border border-zinc-200 grid md:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/95 border border-zinc-200 text-[#0B0B0D] hover:bg-[#C8102E] hover:border-[#C8102E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Studio Media */}
            <div className="bg-[#F4F4F6] flex flex-col justify-between relative min-h-[280px]">
              <ProductMedia
                image={product.image}
                artwork={product.artwork}
                alt={product.name}
                className="w-full h-full object-cover aspect-[4/3] md:aspect-auto"
              />
              {product.discountPercent > 0 && (
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded bg-[#C8102E] text-white text-xs font-bold tabular-nums">
                  Save {product.discountPercent}%
                </span>
              )}
              <div className="pointer-events-none absolute bottom-4 left-4 z-10">
                <BrandSticker brand={product.brand} size="md" />
              </div>
            </div>

            {/* Right Purchase Module */}
            <div className="p-6 sm:p-7 flex flex-col">
              <p className="text-xs font-bold tracking-[0.2em] text-[#C8102E] uppercase">
                {product.brand}
              </p>
              <h2
                id="product-modal-title"
                className="font-display text-3xl font-extrabold text-[#0B0B0D] tracking-tight mt-1"
              >
                {product.name}
              </h2>

              {/* Rating */}
              <div className="mt-2 flex items-center gap-2 text-sm">
                <div className="flex items-center gap-0.5 text-[#D4A017]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.round(product.rating) ? 'fill-current' : 'text-zinc-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-bold text-[#0B0B0D] tabular-nums">{product.rating.toFixed(1)}</span>
                <span className="text-zinc-500 tabular-nums">({product.reviewCount} reviews)</span>
              </div>

              {/* Price */}
              <div className="mt-4 pb-4 border-b border-zinc-200 space-y-1.5">
                <div className="flex items-baseline gap-3 flex-wrap">
                  <span className="text-2xl font-extrabold text-[#0B0B0D] tabular-nums">
                    {formatPKR(product.price)}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-base text-zinc-400 line-through tabular-nums">
                      {formatPKR(product.originalPrice)}
                    </span>
                  )}
                  <span className="text-xs font-semibold text-emerald-700 ml-auto">
                    In Stock
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-zinc-500">
                  {product.originalPrice > product.price && (
                    <span className="font-semibold text-emerald-700 tabular-nums">
                      You save {formatPKR(product.originalPrice - product.price)} ({product.discountPercent}%)
                    </span>
                  )}
                  <span className="tabular-nums ml-auto">SKU: UCS-{product.id.slice(0, 6).toUpperCase()}</span>
                </div>
              </div>

              <p className="mt-4 text-sm text-zinc-600 leading-relaxed">
                {product.shortDescription}
              </p>

              {/* Specs */}
              <ul className="mt-4 space-y-1.5">
                {product.specs.map((spec) => (
                  <li key={spec} className="text-xs text-zinc-700 flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#C8102E] shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>

              {/* Variant Selector */}
              <div className="mt-5">
                <p className="text-xs font-bold text-[#0B0B0D] uppercase tracking-wider mb-2">
                  Select Option
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                        selectedVariant === variant
                          ? 'bg-[#0B0B0D] text-white border-[#0B0B0D]'
                          : 'bg-white text-[#0B0B0D] border-zinc-300 hover:border-[#0B0B0D]'
                      }`}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bat Size & Height Guide */}
              {isBat && (
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setShowSizeGuide((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C8102E] hover:underline cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    {showSizeGuide ? 'Hide Bat Size & Height Guide' : 'View Bat Size & Height Guide'}
                  </button>
                  {showSizeGuide && (
                    <div className="mt-2 border border-zinc-200 rounded-md overflow-hidden text-xs">
                      <table className="w-full text-left">
                        <thead className="bg-[#0B0B0D] text-white">
                          <tr>
                            <th className="py-1.5 px-2.5">Height</th>
                            <th className="py-1.5 px-2.5">Size</th>
                            <th className="py-1.5 px-2.5">Age</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100">
                          {BAT_SIZE_GUIDE.map((row) => (
                            <tr key={row.size}>
                              <td className="py-1.5 px-2.5 tabular-nums">{row.height}</td>
                              <td className="py-1.5 px-2.5 font-bold">{row.size}</td>
                              <td className="py-1.5 px-2.5 text-zinc-500">{row.age}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* Custom Jersey Name & Number Print */}
              {isJersey && (
                <div className="mt-4 p-3.5 rounded-lg bg-[#F4F4F6] border border-zinc-200 space-y-2">
                  <p className="text-xs font-bold text-[#0B0B0D] flex items-center gap-1.5">
                    <Shirt className="w-3.5 h-3.5 text-[#C8102E]" />
                    Custom Back Print (Optional — Free!)
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      maxLength={14}
                      value={printName}
                      onChange={(e) => setPrintName(e.target.value)}
                      placeholder="Name (e.g. UBAID)"
                      className="col-span-2 h-9 px-2.5 text-xs bg-white border border-zinc-300 rounded-md uppercase"
                    />
                    <input
                      type="text"
                      maxLength={3}
                      value={printNumber}
                      onChange={(e) => setPrintNumber(e.target.value.replace(/\D/g, ''))}
                      placeholder="#56"
                      className="h-9 px-2.5 text-xs bg-white border border-zinc-300 rounded-md tabular-nums"
                    />
                  </div>
                </div>
              )}

              {/* Quantity & Wishlist */}
              <div className="mt-5 flex items-center gap-3">
                <div className="inline-flex items-center border border-zinc-300 rounded-md h-11">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-full flex items-center justify-center hover:bg-zinc-100 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold tabular-nums">{quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-10 h-full flex items-center justify-center hover:bg-zinc-100 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  className={`h-11 px-4 rounded-md border text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    isWishlisted
                      ? 'bg-[#C8102E] border-[#C8102E] text-white'
                      : 'border-zinc-300 text-[#0B0B0D] hover:border-[#C8102E] hover:text-[#C8102E]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                  {isWishlisted ? 'Saved' : 'Wishlist'}
                </button>
              </div>

              {/* Primary CTAs */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, selectedVariant, quantity, customPrintLabel);
                    onClose();
                  }}
                  className="h-11 rounded-md bg-[#0B0B0D] hover:bg-[#222228] text-white text-xs font-bold tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  ADD TO CART
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onBuyNow(product, selectedVariant, quantity, customPrintLabel);
                    onClose();
                  }}
                  className="h-11 rounded-md bg-[#C8102E] hover:bg-[#E01A38] text-white text-xs font-bold tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Zap className="w-4 h-4" />
                  BUY NOW
                </button>
              </div>

              {/* Trust line */}
              <div className="mt-5 pt-4 border-t border-zinc-100 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-zinc-500">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#C8102E]" />
                  Free Shipping All Pakistan
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D4A017]" />
                  100% Authentic Gear
                </span>
              </div>

              {/* Customer Reviews */}
              <div className="mt-5 pt-4 border-t border-zinc-200 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0B0B0D]">
                  Customer Reviews ({productReviews.length})
                </p>

                {productReviews.length > 0 && (
                  <ul className="space-y-2 max-h-36 overflow-y-auto pr-1">
                    {productReviews.map((rev) => (
                      <li key={rev.id} className="p-2.5 rounded-md bg-zinc-50 border border-zinc-200 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-[#0B0B0D]">{rev.author}</span>
                          <span className="text-[#D4A017] font-bold">{'★'.repeat(rev.rating)}</span>
                        </div>
                        <p className="text-zinc-600 mt-1">{rev.comment}</p>
                        {rev.photoDataUrl && (
                          <img
                            src={rev.photoDataUrl}
                            alt={`Review by ${rev.author}`}
                            className="w-16 h-12 object-cover rounded mt-1.5 border border-zinc-200"
                          />
                        )}
                      </li>
                    ))}
                  </ul>
                )}

                <form onSubmit={submitReview} className="space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      required
                      value={revAuthor}
                      onChange={(e) => setRevAuthor(e.target.value)}
                      placeholder="Your name"
                      className="flex-1 h-8 px-2.5 text-xs border border-zinc-300 rounded-md"
                    />
                    <select
                      value={revRating}
                      onChange={(e) => setRevRating(Number(e.target.value))}
                      aria-label="Star rating"
                      className="h-8 px-2 text-xs font-bold text-[#D4A017] bg-white border border-zinc-300 rounded-md"
                    >
                      {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>
                          {n} ★
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      required
                      value={revComment}
                      onChange={(e) => setRevComment(e.target.value)}
                      placeholder="Write a quick review..."
                      className="flex-1 h-8 px-2.5 text-xs border border-zinc-300 rounded-md"
                    />
                    <label
                      title="Attach photo (optional)"
                      className="h-8 px-2.5 border border-zinc-300 rounded-md flex items-center justify-center cursor-pointer hover:border-[#C8102E]"
                    >
                      <Camera className="w-3.5 h-3.5 text-zinc-600" />
                      <input type="file" accept="image/*" onChange={handleReviewPhoto} className="hidden" />
                    </label>
                    <button
                      type="submit"
                      className="h-8 px-3 rounded-md bg-[#0B0B0D] hover:bg-[#C8102E] text-white text-[11px] font-bold cursor-pointer"
                    >
                      Post
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
