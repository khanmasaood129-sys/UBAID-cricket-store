import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';
import { HERO_BANNER_IMAGE, PRODUCTS, CATEGORIES, FEATURED_BRANDS } from '../data/catalog';
import type { UserSession } from '../types';
import { BrandCrest } from './BrandLogo';

interface WelcomeGateProps {
  user: UserSession;
  onEnterStore: () => void;
  onEnterShop: () => void;
  onLogout: () => void;
}

/**
 * Dedicated welcome page shown immediately AFTER login.
 * Prominently introduces UBAID CRICKET STORE before entering the full website.
 */
export const WelcomeGate: React.FC<WelcomeGateProps> = ({
  user,
  onEnterStore,
  onEnterShop,
  onLogout,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#0B0B0D] text-white px-4 py-12">
      {/* Night Stadium Backdrop */}
      {!imgError ? (
        <motion.img
          src={HERO_BANNER_IMAGE}
          alt="Ubaid Cricket Store stadium welcome backdrop"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          initial={{ scale: 1.07, opacity: 0.65 }}
          animate={{ scale: [1.0, 1.05, 1.0], opacity: 1 }}
          transition={{
            opacity: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 20, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 25%, #3d0a12 0%, #0b0b0d 62%, #050506 100%)',
          }}
        />
      )}

      {/* Rich Black / Crimson Red / Gold Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 70% at 50% 45%, rgba(200,16,46,0.28) 0%, rgba(11,11,13,0.82) 55%, rgba(5,5,6,0.95) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-3xl ambient-orb"
        style={{ background: 'radial-gradient(circle, rgba(200,16,46,0.45) 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full blur-3xl ambient-orb-delayed"
        style={{ background: 'radial-gradient(circle, rgba(234,179,8,0.32) 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] gold-accent-flow"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[3px] gold-accent-flow"
      />

      {/* Centered Welcome Brand Presentation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-3xl text-center flex flex-col items-center"
      >
        <BrandCrest className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-[0_12px_32px_rgba(234,179,8,0.35)] mb-6" />

        <p className="text-xs sm:text-sm font-bold tracking-[0.26em] text-[#EAB308] uppercase mb-3">
          {user.isGuest ? 'Welcome, Player' : `Welcome, ${user.name}`}
        </p>

        <h1
          className="font-display font-extrabold text-white tracking-tight leading-[0.95] [text-wrap:balance]"
          style={{ fontSize: 'clamp(3rem, 7.5vw, 5.5rem)' }}
        >
          UBAID <span className="text-[#E01A38]">CRICKET</span>{' '}
          <span className="text-[#EAB308]">STORE</span>
        </h1>

        <p className="mt-4 text-sm sm:text-base font-bold tracking-[0.28em] text-[#EAB308] uppercase">
          Your Game, Our Gear!
        </p>

        <p className="mt-5 max-w-xl text-sm sm:text-base text-zinc-200 leading-relaxed">
          Complete range of original cricket bats, hardball kits, balls, gloves, pads, helmets,
          shoes &amp; all international and league team shirts — every budget from Rs. 1,020 to
          pro match sets.
        </p>

        {/* Clean inline metrics — zero pills */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-zinc-200 tabular-nums">
          <span>
            <strong className="text-[#EAB308]">{PRODUCTS.length}+</strong> Products
          </span>
          <span className="text-white/30" aria-hidden="true">
            ·
          </span>
          <span>
            <strong className="text-[#EAB308]">{FEATURED_BRANDS.length}</strong> Brands
          </span>
          <span className="text-white/30" aria-hidden="true">
            ·
          </span>
          <span>
            <strong className="text-[#EAB308]">{CATEGORIES.length}</strong> Categories
          </span>
          <span className="text-white/30" aria-hidden="true">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Truck className="w-4 h-4 text-[#E01A38]" />
            Free Pakistan Delivery
          </span>
        </div>

        {/* Action CTAs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onEnterStore}
            className="btn-shimmer h-13 px-9 rounded-md bg-[#C8102E] hover:bg-[#E01A38] text-white font-bold text-sm tracking-[0.16em] uppercase inline-flex items-center gap-2.5 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_14px_32px_-8px_rgba(200,16,46,0.85)] cursor-pointer"
          >
            Open Website
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onEnterShop}
            className="btn-shimmer h-13 px-8 rounded-md bg-[#EAB308] hover:bg-[#FACC15] text-[#0B0B0D] font-bold text-sm tracking-[0.14em] uppercase inline-flex items-center gap-2 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            Shop All Gear
          </button>
        </div>

        <div className="mt-8 flex items-center gap-4 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#EAB308]" />
            100% Authentic Style
          </span>
          <span className="text-white/25" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={onLogout}
            className="underline underline-offset-4 hover:text-[#EAB308] transition-colors cursor-pointer"
          >
            Switch Account / Logout
          </button>
        </div>
      </motion.div>
    </div>
  );
};
