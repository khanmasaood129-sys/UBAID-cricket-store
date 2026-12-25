import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  onClick?: () => void;
}

/**
 * Custom UBAID CRICKET STORE brand crest containing:
 * - Stylized cricket stumps & bails
 * - Dynamic batsman silhouette mid-drive
 * - Angled cricket bat
 * - Glossy red cricket ball with stitched seam
 */
export const BrandCrest: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Shield base */}
    <path
      d="M32 3L56 12V30C56 44.5 45.2 55.3 32 61C18.8 55.3 8 44.5 8 30V12L32 3Z"
      fill="#0B0B0D"
      stroke="url(#ubaidGold)"
      strokeWidth="2.4"
    />
    {/* Subtle crimson inner frame */}
    <path
      d="M32 7.2L52 14.8V29.8C52 41.8 43 51.1 32 56.2C21 51.1 12 41.8 12 29.8V14.8L32 7.2Z"
      fill="#141418"
      stroke="#C8102E"
      strokeWidth="1.2"
      strokeOpacity="0.85"
    />
    {/* Three cricket stumps + two bails */}
    <g stroke="#EAB308" strokeWidth="2.1" strokeLinecap="round">
      <line x1="36" y1="22" x2="36" y2="48" />
      <line x1="40.5" y1="21" x2="40.5" y2="48" />
      <line x1="45" y1="22" x2="45" y2="48" />
      <line x1="35" y1="21" x2="39.8" y2="20" stroke="#F8FAFC" strokeWidth="1.8" />
      <line x1="41.2" y1="20" x2="46" y2="21" stroke="#F8FAFC" strokeWidth="1.8" />
    </g>
    {/* Dynamic batsman silhouette swinging a bat */}
    <g fill="#FFFFFF">
      {/* Helmet / head */}
      <circle cx="24" cy="18.5" r="3.4" />
      <path d="M26.5 18.2L29.2 19.3" stroke="#EAB308" strokeWidth="1.1" strokeLinecap="round" />
      {/* Torso */}
      <path d="M20.2 23.2C21.8 22.3 25.2 22.4 26.8 23.8L29.5 31.5L24.5 34.8L19.5 31.5L20.2 23.2Z" />
      {/* Front & back legs */}
      <path d="M20.5 32.5L17.2 46.8H21.2L24.2 35.8L28.5 46.8H32.5L27.8 32.2L20.5 32.5Z" />
      {/* Arms angled into swing */}
      <path
        d="M25.2 24.4L31.2 29.2L28.8 31.5"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    {/* Cricket bat angled prominently */}
    <g transform="rotate(-38 30 33)">
      <rect x="27.2" y="13.5" width="2.4" height="10.5" rx="1" fill="#C8102E" />
      <rect x="25.2" y="23.5" width="6.4" height="19.5" rx="1.6" fill="#EAB308" />
      <line x1="28.4" y1="24.5" x2="28.4" y2="41.8" stroke="#9A6B00" strokeWidth="1" />
    </g>
    {/* Glossy red cricket ball with stitched white seam */}
    <g>
      <circle cx="44.5" cy="44.2" r="5.5" fill="#C8102E" stroke="#FFFFFF" strokeWidth="0.9" />
      <path
        d="M40.3 41.2C42.5 43.1 45.2 45.2 48.2 47.4"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeDasharray="1.6 1.2"
        strokeLinecap="round"
      />
    </g>
    <defs>
      <linearGradient id="ubaidGold" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FDE047" />
        <stop offset="0.5" stopColor="#D4A017" />
        <stop offset="1" stopColor="#926305" />
      </linearGradient>
    </defs>
  </svg>
);

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  compact = false,
  onClick,
}) => {
  const titleColor = variant === 'light' ? 'text-white' : 'text-[#0B0B0D]';
  const taglineColor = variant === 'light' ? 'text-[#EAB308]' : 'text-[#B4830A]';

  const content = (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <BrandCrest className={compact ? 'w-9 h-9' : 'w-11 h-11'} />
      <span className="flex flex-col leading-none text-left">
        <span
          className={`font-display font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-[19px]' : 'text-[22px] sm:text-[24px]'
          } ${titleColor}`}
        >
          UBAID <span className="text-[#C8102E]">CRICKET</span> STORE
        </span>
        {!compact && (
          <span
            className={`text-[9.5px] font-bold tracking-[0.22em] mt-1 whitespace-nowrap ${taglineColor}`}
          >
            YOUR GAME, OUR GEAR!
          </span>
        )}
      </span>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] rounded-md cursor-pointer"
        aria-label="Ubaid Cricket Store — Home"
      >
        {content}
      </button>
    );
  }

  return content;
};
