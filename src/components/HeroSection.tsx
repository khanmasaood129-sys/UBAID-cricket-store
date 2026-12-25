import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, ShoppingBag } from 'lucide-react';
import { HERO_BANNER_IMAGE } from '../data/catalog';

interface HeroSectionProps {
  onShopNow: () => void;
  onExploreProducts: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onShopNow, onExploreProducts }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      aria-label="Welcome to Ubaid Cricket Store"
      className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[680px] flex items-center justify-center overflow-hidden bg-[#0B0B0D] text-white"
    >
      {/* Background Stadium Photography with subtle Ken Burns breathing motion */}
      {!imgError ? (
        <motion.img
          src={HERO_BANNER_IMAGE}
          alt="Night cricket stadium with floodlights, Pakistani cricket batsman on the left, and professional cricket gear on the right"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          initial={{ scale: 1.06, opacity: 0.72 }}
          animate={{ scale: [1.0, 1.045, 1.0], opacity: 1 }}
          transition={{
            opacity: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 18, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 25%, #2b1116 0%, #0b0b0d 62%, #050506 100%)',
          }}
        />
      )}

      {/* Drifting Crimson & Golden Stadium Atmosphere Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-20 w-[380px] h-[380px] rounded-full blur-3xl ambient-orb"
        style={{ background: 'radial-gradient(circle, rgba(200,16,46,0.48) 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-16 w-[400px] h-[400px] rounded-full blur-3xl ambient-orb-delayed"
        style={{ background: 'radial-gradient(circle, rgba(234,179,8,0.34) 0%, transparent 70%)' }}
      />

      {/* Measured contrast scrim to keep center typography razor-sharp while revealing left batsman and right gear */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/38 to-black/88"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 68% at 50% 50%, rgba(11,11,13,0.78) 0%, rgba(11,11,13,0.22) 72%, rgba(11,11,13,0.45) 100%)',
        }}
      />

      {/* Subtle golden-crimson animated horizon hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[3px] gold-accent-flow"
      />

      {/* Foreground Center Campaign Copy */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 py-20 text-center flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-[12px] sm:text-[13px] font-bold tracking-[0.28em] text-[#EAB308] uppercase mb-4 drop-shadow-[0_2px_10px_rgba(234,179,8,0.4)]"
        >
          Your Game, Our Gear!
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold text-white tracking-tight leading-[0.96] [text-wrap:balance] drop-shadow-[0_10px_30px_rgba(0,0,0,0.55)]"
          style={{ fontSize: 'clamp(2.85rem, 6.4vw, 5rem)' }}
        >
          WELCOME TO <span className="text-[#E01A38]">UBAID</span>{' '}
          <span className="bg-gradient-to-r from-white via-[#FDE68A] to-[#EAB308] bg-clip-text text-transparent">
            CRICKET STORE
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 max-w-xl text-base sm:text-[17px] text-zinc-200 leading-relaxed"
        >
          Match-ready English willow bats, hand-stitched leather balls, protective armor, and
          spikes — delivered free to every corner of Pakistan.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={onShopNow}
            className="btn-shimmer h-12 px-7 rounded-md bg-[#C8102E] hover:bg-[#E01A38] text-white font-bold text-sm tracking-wider inline-flex items-center gap-2 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_12px_32px_-8px_rgba(200,16,46,0.85)] cursor-pointer whitespace-nowrap"
          >
            <ShoppingBag className="w-4 h-4" />
            SHOP NOW
          </button>

          <button
            type="button"
            onClick={onExploreProducts}
            className="btn-shimmer h-12 px-7 rounded-md bg-[#0B0B0D]/85 hover:bg-[#1B1B20] text-white border border-[#EAB308]/70 hover:border-[#EAB308] font-bold text-sm tracking-wider inline-flex items-center gap-2 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap backdrop-blur-xs"
          >
            EXPLORE PRODUCTS
            <ArrowRight className="w-4 h-4 text-[#EAB308]" />
          </button>
        </motion.div>
      </div>

      {/* Subtle animated scroll indicator */}
      <motion.button
        type="button"
        onClick={onExploreProducts}
        aria-label="Scroll to featured products"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 0.8, duration: 0.5 },
          y: { delay: 0.8, duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="hidden sm:flex absolute bottom-4 left-1/2 -translate-x-1/2 z-10 w-8 h-8 rounded-full border border-[#EAB308]/45 bg-black/40 text-[#EAB308] items-center justify-center hover:border-[#EAB308] cursor-pointer"
      >
        <ChevronDown className="w-4 h-4" />
      </motion.button>
    </section>
  );
};

