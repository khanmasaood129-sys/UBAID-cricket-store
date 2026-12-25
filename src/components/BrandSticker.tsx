import React from 'react';

interface StickerTheme {
  label: string;
  bg: string;
  text: string;
  border: string;
  accent: string;
}

const BRAND_STICKER_MAP: Record<string, StickerTheme> = {
  'Gray-Nicolls': {
    label: 'GRAY-NICOLLS',
    bg: '#8E0D1B',
    text: '#FFFFFF',
    border: '#F8FAFC',
    accent: '#EAB308',
  },
  BMC: {
    label: 'BMC',
    bg: '#0E0E12',
    text: '#F5C518',
    border: '#F5C518',
    accent: '#FFFFFF',
  },
  'CA Sports': {
    label: 'CA SPORTS',
    bg: '#B91C1C',
    text: '#FFFFFF',
    border: '#FDE047',
    accent: '#0B0B0D',
  },
  'Gunn & Moore': {
    label: 'GM · ENGLAND',
    bg: '#0D2144',
    text: '#FFFFFF',
    border: '#EAB308',
    accent: '#EAB308',
  },
  'MB Malik': {
    label: 'MB MALIK',
    bg: '#0B4D2B',
    text: '#FDE047',
    border: '#FDE047',
    accent: '#FFFFFF',
  },
  Kookaburra: {
    label: 'KOOKABURRA',
    bg: '#136B33',
    text: '#FFFFFF',
    border: '#A3E635',
    accent: '#A3E635',
  },
  MRF: {
    label: 'MRF',
    bg: '#C8102E',
    text: '#FFFFFF',
    border: '#0B0B0D',
    accent: '#FFFFFF',
  },
  SG: {
    label: 'SG',
    bg: '#991B1B',
    text: '#FDE68A',
    border: '#D4A017',
    accent: '#FFFFFF',
  },
  SS: {
    label: 'SS TON',
    bg: '#163E9C',
    text: '#FFFFFF',
    border: '#FACC15',
    accent: '#FACC15',
  },
  Ihsan: {
    label: 'IHSAN',
    bg: '#064E3B',
    text: '#FFFFFF',
    border: '#34D399',
    accent: '#FDE047',
  },
  DSC: {
    label: 'DSC',
    bg: '#B4390B',
    text: '#FFFFFF',
    border: '#FDBA74',
    accent: '#0B0B0D',
  },
  'HS Sports': {
    label: 'HS PRO',
    bg: '#1E3A8A',
    text: '#FFFFFF',
    border: '#93C5FD',
    accent: '#EAB308',
  },
  Shrey: {
    label: 'SHREY',
    bg: '#18181B',
    text: '#FFFFFF',
    border: '#E01A38',
    accent: '#E01A38',
  },
  Asics: {
    label: 'ASICS',
    bg: '#0F3A7D',
    text: '#FFFFFF',
    border: '#60A5FA',
    accent: '#FFFFFF',
  },
  'New Balance': {
    label: 'NB',
    bg: '#0B0B0D',
    text: '#FFFFFF',
    border: '#C8102E',
    accent: '#C8102E',
  },
  Adidas: {
    label: 'ADIDAS',
    bg: '#111114',
    text: '#FFFFFF',
    border: '#E5E7EB',
    accent: '#EAB308',
  },
  Masuri: {
    label: 'MASURI',
    bg: '#0B3D2C',
    text: '#FACC15',
    border: '#EAB308',
    accent: '#FFFFFF',
  },
  'Ubaid Selection': {
    label: 'UBAID PRO',
    bg: '#0B0B0D',
    text: '#EAB308',
    border: '#C8102E',
    accent: '#C8102E',
  },
};

function getTheme(brand: string): StickerTheme {
  return (
    BRAND_STICKER_MAP[brand] ?? {
      label: brand.toUpperCase(),
      bg: '#0D241B',
      text: '#FFFFFF',
      border: '#D4A017',
      accent: '#C8102E',
    }
  );
}

interface BrandStickerProps {
  brand: string;
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Foil-styled cricket company decal stamped onto product imagery.
 */
export const BrandSticker: React.FC<BrandStickerProps> = ({
  brand,
  size = 'sm',
  className = '',
}) => {
  const theme = getTheme(brand);
  const isMd = size === 'md';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[3px] shadow-[0_3px_10px_rgba(0,0,0,0.42)] select-none tracking-[0.1em] font-display font-extrabold uppercase leading-none ${
        isMd ? 'px-2.5 py-1.5 text-[12px]' : 'px-2 py-1 text-[10px]'
      } ${className}`}
      style={{
        backgroundColor: theme.bg,
        color: theme.text,
        border: `1.5px solid ${theme.border}`,
      }}
    >
      <span
        aria-hidden="true"
        className={`rounded-xs shrink-0 ${isMd ? 'w-1.5 h-3.5' : 'w-1 h-2.5'}`}
        style={{ backgroundColor: theme.accent }}
      />
      <span className="whitespace-nowrap">{theme.label}</span>
    </span>
  );
};
