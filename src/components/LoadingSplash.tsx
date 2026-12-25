import React from 'react';
import { motion } from 'framer-motion';
import { BrandCrest } from './BrandLogo';

export const LoadingSplash: React.FC = () => (
  <motion.div
    initial={{ opacity: 1 }}
    exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0B0D] text-white"
    role="status"
    aria-label="Loading Ubaid Cricket Store"
  >
    <motion.div
      initial={{ scale: 0.88, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center"
    >
      <BrandCrest className="w-20 h-20 mb-4" />
      <h2 className="font-display text-3xl font-extrabold tracking-wide">
        UBAID <span className="text-[#C8102E]">CRICKET</span> STORE
      </h2>
      <p className="text-[11px] font-semibold tracking-[0.28em] text-[#EAB308] mt-1">
        YOUR GAME, OUR GEAR!
      </p>
      <div className="w-44 h-0.5 bg-white/15 mt-6 overflow-hidden rounded-full">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 0.65, ease: 'easeInOut' }}
          className="h-full w-full bg-gradient-to-r from-[#C8102E] via-[#EAB308] to-[#C8102E]"
        />
      </div>
    </motion.div>
  </motion.div>
);
