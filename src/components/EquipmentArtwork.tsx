import React, { useState } from 'react';
import type { ArtworkKind } from '../types';

/**
 * Studio-styled inline SVG equipment illustrations for categories/products
 * beyond the 6-image generation cap, styled to match the seamless #F4F4F6 backdrop.
 */
export const EquipmentArtwork: React.FC<{ kind: ArtworkKind; className?: string }> = ({
  kind,
  className = 'w-full h-full',
}) => {
  if (kind === 'pads') {
    return (
      <svg
        viewBox="0 0 400 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="Professional cricket batting pads"
      >
        <rect width="400" height="300" fill="#F4F4F6" />
        <ellipse cx="200" cy="252" rx="92" ry="14" fill="#D4D4D8" opacity="0.65" />
        {/* Left pad */}
        <g transform="translate(116 42) rotate(-4 42 104)">
          <path
            d="M14 26C14 10 26 2 42 2C58 2 70 10 70 26V184C70 198 60 208 42 208C24 208 14 198 14 184V26Z"
            fill="#FFFFFF"
            stroke="#D4D4D8"
            strokeWidth="2"
          />
          <rect x="20" y="16" width="13" height="62" rx="6.5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="36" y="10" width="13" height="68" rx="6.5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="52" y="16" width="12" height="62" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Crimson knee rolls */}
          <rect x="14" y="84" width="56" height="14" rx="7" fill="#18181B" />
          <rect x="14" y="100" width="56" height="14" rx="7" fill="#C8102E" />
          <rect x="14" y="116" width="56" height="13" rx="6.5" fill="#EAB308" />
          {/* Lower shin bolsters */}
          <rect x="20" y="135" width="13" height="54" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="36" y="135" width="13" height="58" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="52" y="135" width="12" height="54" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M18 190H66V200C66 205 56 208 42 208C28 208 18 205 18 200V190Z" fill="#18181B" />
        </g>
        {/* Right pad */}
        <g transform="translate(202 38) rotate(5 42 104)">
          <path
            d="M14 26C14 10 26 2 42 2C58 2 70 10 70 26V184C70 198 60 208 42 208C24 208 14 198 14 184V26Z"
            fill="#FFFFFF"
            stroke="#D4D4D8"
            strokeWidth="2"
          />
          <rect x="20" y="16" width="13" height="62" rx="6.5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="36" y="10" width="13" height="68" rx="6.5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="52" y="16" width="12" height="62" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="14" y="84" width="56" height="14" rx="7" fill="#18181B" />
          <rect x="14" y="100" width="56" height="14" rx="7" fill="#C8102E" />
          <rect x="14" y="116" width="56" height="13" rx="6.5" fill="#EAB308" />
          <rect x="20" y="135" width="13" height="54" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="36" y="135" width="13" height="58" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="52" y="135" width="12" height="54" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M18 190H66V200C66 205 56 208 42 208C28 208 18 205 18 200V190Z" fill="#18181B" />
        </g>
      </svg>
    );
  }

  if (kind === 'wk-gloves') {
    return (
      <svg
        viewBox="0 0 400 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="Wicket keeping gloves"
      >
        <rect width="400" height="300" fill="#F4F4F6" />
        <ellipse cx="200" cy="248" rx="108" ry="15" fill="#D4D4D8" opacity="0.65" />
        {/* Left keeper glove */}
        <g transform="translate(88 46) rotate(-8 56 98)">
          <rect x="24" y="148" width="66" height="46" rx="12" fill="#18181B" />
          <rect x="24" y="148" width="66" height="10" fill="#C8102E" />
          <rect x="24" y="158" width="66" height="5" fill="#EAB308" />
          {/* Fingers + webbing */}
          <path
            d="M16 74C16 44 26 24 38 24C44 24 47 28 49 34C52 18 62 12 72 14C81 16 86 24 88 36C95 28 106 32 108 46L106 116C106 138 88 152 60 152C32 152 16 136 16 108V74Z"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="2"
          />
          {/* Padded octopus grip palm */}
          <path
            d="M28 84C28 64 42 54 60 54C78 54 92 64 92 84V126C92 138 78 144 60 144C42 144 28 138 28 126V84Z"
            fill="#C8102E"
            opacity="0.92"
          />
          {/* Dimple grip pattern */}
          {[72, 88, 104, 120].map((y) =>
            [42, 54, 66, 78].map((x) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#FFFFFF" opacity="0.28" />
            ))
          )}
          {/* Finger cap tips */}
          <rect x="24" y="34" width="14" height="14" rx="7" fill="#EAB308" />
          <rect x="44" y="20" width="14" height="14" rx="7" fill="#EAB308" />
          <rect x="64" y="20" width="14" height="14" rx="7" fill="#EAB308" />
          <rect x="86" y="36" width="14" height="14" rx="7" fill="#18181B" />
        </g>
        {/* Right keeper glove */}
        <g transform="translate(204 46) rotate(8 56 98) scale(-1 1) translate(-114 0)">
          <rect x="24" y="148" width="66" height="46" rx="12" fill="#18181B" />
          <rect x="24" y="148" width="66" height="10" fill="#C8102E" />
          <rect x="24" y="158" width="66" height="5" fill="#EAB308" />
          <path
            d="M16 74C16 44 26 24 38 24C44 24 47 28 49 34C52 18 62 12 72 14C81 16 86 24 88 36C95 28 106 32 108 46L106 116C106 138 88 152 60 152C32 152 16 136 16 108V74Z"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="2"
          />
          <path
            d="M28 84C28 64 42 54 60 54C78 54 92 64 92 84V126C92 138 78 144 60 144C42 144 28 138 28 126V84Z"
            fill="#18181B"
          />
          {[72, 88, 104, 120].map((y) =>
            [42, 54, 66, 78].map((x) => (
              <circle key={`r-${x}-${y}`} cx={x} cy={y} r="3" fill="#EAB308" opacity="0.45" />
            ))
          )}
          <rect x="24" y="34" width="14" height="14" rx="7" fill="#C8102E" />
          <rect x="44" y="20" width="14" height="14" rx="7" fill="#C8102E" />
          <rect x="64" y="20" width="14" height="14" rx="7" fill="#C8102E" />
          <rect x="86" y="36" width="14" height="14" rx="7" fill="#EAB308" />
        </g>
      </svg>
    );
  }

  if (kind === 'kit') {
    return (
      <svg
        viewBox="0 0 400 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="Complete wheeled cricket kit bag"
      >
        <rect width="400" height="300" fill="#F4F4F6" />
        <ellipse cx="200" cy="242" rx="134" ry="16" fill="#D4D4D8" opacity="0.7" />
        {/* Bat sticking out */}
        <g transform="translate(88 64) rotate(-22 24 68)">
          <rect x="18" y="0" width="10" height="44" rx="3" fill="#C8102E" />
          <rect x="10" y="42" width="26" height="82" rx="5" fill="#E6C79C" stroke="#B6915E" strokeWidth="1.5" />
          <line x1="23" y1="45" x2="23" y2="120" stroke="#B6915E" strokeWidth="1.2" />
        </g>
        {/* Main duffle wheelie bag */}
        <rect x="76" y="114" width="248" height="114" rx="22" fill="#0F0F12" />
        <path d="M76 154H324V174H76V154Z" fill="#C8102E" />
        <rect x="76" y="174" width="248" height="6" fill="#EAB308" />
        {/* Side pocket */}
        <rect x="116" y="140" width="168" height="68" rx="12" fill="#18181B" stroke="#27272A" strokeWidth="2" />
        <line x1="128" y1="158" x2="272" y2="158" stroke="#EAB308" strokeWidth="2" strokeDasharray="6 4" />
        <text
          x="200"
          y="188"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="16"
          fontWeight="800"
          fontFamily="Barlow Condensed, sans-serif"
          letterSpacing="2"
        >
          UBAID PRO KIT
        </text>
        {/* Top carrying straps */}
        <path d="M138 114C138 78 262 78 262 114" stroke="#27272A" strokeWidth="10" strokeLinecap="round" />
        <rect x="180" y="80" width="40" height="14" rx="6" fill="#C8102E" />
        {/* Wheels */}
        <circle cx="104" cy="232" r="14" fill="#18181B" stroke="#52525B" strokeWidth="4" />
        <circle cx="104" cy="232" r="5" fill="#EAB308" />
        <circle cx="296" cy="232" r="14" fill="#18181B" stroke="#52525B" strokeWidth="4" />
        <circle cx="296" cy="232" r="5" fill="#EAB308" />
        {/* Red leather ball beside bag */}
        <circle cx="326" cy="222" r="18" fill="#C8102E" stroke="#7F1D1D" strokeWidth="1.5" />
        <path d="M311 214C320 220 330 227 341 232" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="3 2.5" />
      </svg>
    );
  }

  // accessories
  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Cricket accessories bundle"
    >
      <rect width="400" height="300" fill="#F4F4F6" />
      <ellipse cx="200" cy="248" rx="126" ry="15" fill="#D4D4D8" opacity="0.65" />
      {/* Wooden stumps set */}
      <g transform="translate(88 68)">
        <rect x="0" y="8" width="12" height="156" rx="5" fill="#D9A86C" stroke="#A6763C" strokeWidth="1.5" />
        <rect x="22" y="4" width="12" height="160" rx="5" fill="#E4BA82" stroke="#A6763C" strokeWidth="1.5" />
        <rect x="44" y="8" width="12" height="156" rx="5" fill="#D9A86C" stroke="#A6763C" strokeWidth="1.5" />
        <rect x="-2" y="0" width="28" height="7" rx="3.5" fill="#C8102E" />
        <rect x="30" y="0" width="28" height="7" rx="3.5" fill="#C8102E" />
      </g>
      {/* Knocking mallet */}
      <g transform="translate(182 96) rotate(24 44 68)">
        <rect x="38" y="40" width="12" height="104" rx="5" fill="#926305" />
        <rect x="10" y="12" width="68" height="34" rx="10" fill="#D4A017" stroke="#784E02" strokeWidth="2" />
      </g>
      {/* Ribbed bat grips */}
      <g transform="translate(274 96)">
        <rect x="0" y="0" width="28" height="114" rx="8" fill="#18181B" />
        {[14, 28, 42, 56, 70, 84, 98].map((y) => (
          <line key={`g1-${y}`} x1="4" y1={y} x2="24" y2={y} stroke="#3F3F46" strokeWidth="3" />
        ))}
        <rect x="36" y="16" width="28" height="114" rx="8" fill="#C8102E" />
        {[30, 44, 58, 72, 86, 100, 114].map((y) => (
          <line key={`g2-${y}`} x1="40" y1={y} x2="60" y2={y} stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="3" />
        ))}
      </g>
      {/* Seam ball & tape roll */}
      <circle cx="222" cy="222" r="24" fill="#C8102E" stroke="#7F1D1D" strokeWidth="1.5" />
      <path d="M204 208C214 218 228 228 242 236" stroke="#FFFFFF" strokeWidth="2.2" strokeDasharray="3.2 2.5" />
      <circle cx="154" cy="226" r="19" fill="#FFFFFF" stroke="#18181B" strokeWidth="8" />
      <circle cx="154" cy="226" r="7" fill="#EAB308" />
    </svg>
  );
};

interface ProductMediaProps {
  image?: string;
  artwork?: ArtworkKind;
  alt: string;
  className?: string;
}

/**
 * Resilient product/category media wrapper implementing the Zero-Broken-Image Policy.
 */
export const ProductMedia: React.FC<ProductMediaProps> = ({
  image,
  artwork,
  alt,
  className = 'w-full h-full object-cover',
}) => {
  const [failed, setFailed] = useState(false);

  if (image && !failed) {
    return (
      <img
        src={image}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    );
  }

  return <EquipmentArtwork kind={artwork ?? 'kit'} className="w-full h-full object-cover" />;
};
