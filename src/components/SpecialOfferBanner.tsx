import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PRODUCT_IMAGES } from '../data/catalog';
import { ProductMedia } from './EquipmentArtwork';

interface SpecialOfferBannerProps {
  onShopDeals: () => void;
}

export const SpecialOfferBanner: React.FC<SpecialOfferBannerProps> = ({ onShopDeals }) => {
  return (
    <section
      aria-label="Special Offer — Up to 50% Off"
      className="relative w-full overflow-hidden bg-[#0B0B0D] text-white border-y border-[#EAB308]/30"
    >
      {/* Dramatic obsidian + crimson gradient stage */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 75% 50%, rgba(200,16,46,0.34) 0%, rgba(11,11,13,0.96) 56%, #0b0b0d 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-12 w-72 h-72 rounded-full blur-3xl ambient-orb"
        style={{ background: 'radial-gradient(circle, rgba(234,179,8,0.28) 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-10 w-80 h-80 rounded-full blur-3xl ambient-orb-delayed"
        style={{ background: 'radial-gradient(circle, rgba(200,16,46,0.32) 0%, transparent 70%)' }}
      />

      <div className="relative max-w-[1380px] mx-auto px-4 sm:px-6 py-14 sm:py-16 lg:py-20 grid lg:grid-cols-12 gap-10 items-center">
        {/* Left Promotional Copy */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 space-y-5 text-center lg:text-left flex flex-col items-center lg:items-start"
        >
          <p className="text-xs font-bold tracking-[0.26em] text-[#EAB308] uppercase">
            Season Clearance Event
          </p>
          <h2
            className="font-display font-extrabold leading-[0.95] tracking-tight text-white"
            style={{ fontSize: 'clamp(2.6rem, 5vw, 4.25rem)' }}
          >
            SPECIAL <span className="text-[#C8102E]">OFFER</span>
          </h2>
          <p className="font-display font-extrabold text-[#EAB308] text-3xl sm:text-4xl tracking-wide tabular-nums">
            UP TO 50% OFF
          </p>
          <p className="text-zinc-300 text-base max-w-md leading-relaxed">
            Upgrade your match bag with genuine English willow bats, hand-stitched leather balls,
            pads, gloves, and full kits — backed by free nationwide shipping.
          </p>
          <button
            type="button"
            onClick={onShopDeals}
            className="btn-shimmer mt-2 h-12 px-8 rounded-md bg-[#EAB308] hover:bg-[#FACC15] text-[#0B0B0D] font-extrabold text-sm tracking-wider inline-flex items-center gap-2 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_12px_30px_-10px_rgba(234,179,8,0.65)] cursor-pointer whitespace-nowrap"
          >
            SHOP NOW
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Right Showcase: Cricket Bat & Ball */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6 items-center"
        >
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            className="rounded-xl overflow-hidden border border-white/15 shadow-2xl bg-[#F4F4F6] aspect-[4/3]"
          >
            <ProductMedia
              image={PRODUCT_IMAGES.bat}
              alt="Grade 1 English Willow Cricket Bat on sale"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="rounded-xl overflow-hidden border border-[#EAB308]/40 shadow-2xl bg-[#F4F4F6] aspect-[4/3] mt-6 sm:mt-10"
          >
            <ProductMedia
              image={PRODUCT_IMAGES.ball}
              alt="Red Leather Cricket Balls on sale"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
