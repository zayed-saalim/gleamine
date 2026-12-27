import React from 'react';
import { ProductArtworkVariant } from '../types';
import { ASSETS } from '../data/assets';
import { MediaFrame } from './MediaFrame';

interface ProductArtworkProps {
  variant: ProductArtworkVariant;
  name: string;
  image?: string;
  accentHex?: string;
  sizeLabel?: string;
  className?: string;
}

/**
 * Renders studio photography for flagship assets and cohesive architectural
 * studio bottle compositions (stamped subtly with the Gleamine wordmark) for
 * distinct catalog items so the 12-product collection looks curated and varied.
 */
export const ProductArtwork: React.FC<ProductArtworkProps> = ({
  variant,
  name,
  image,
  accentHex = '#8064F5',
  sizeLabel,
  className = '',
}) => {
  const uid = React.useId().replace(/:/g, '');
  // If admin uploaded a custom image (data URL or non-seed custom image), honor it directly.
  const isCustomUpload = Boolean(image && image.startsWith('data:'));

  if (isCustomUpload && image) {
    return (
      <MediaFrame
        src={image}
        alt={name}
        className={`h-full w-full ${className}`}
        imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
      />
    );
  }

  // Flagship studio photography frames
  if (variant === 'photo-serum') {
    return (
      <MediaFrame
        src={ASSETS.serumProduct}
        alt={name}
        objectPosition="50% 48%"
        className={`h-full w-full ${className}`}
        imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
      />
    );
  }

  if (variant === 'photo-cream') {
    return (
      <MediaFrame
        src={ASSETS.creamProduct}
        alt={name}
        objectPosition="50% 52%"
        className={`h-full w-full ${className}`}
        imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
      />
    );
  }

  if (variant === 'photo-cosmetics') {
    return (
      <MediaFrame
        src={ASSETS.cosmeticsProduct}
        alt={name}
        objectPosition="50% 50%"
        className={`h-full w-full ${className}`}
        imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
      />
    );
  }

  if (variant === 'photo-texture') {
    return (
      <MediaFrame
        src={ASSETS.scienceTextures}
        alt={name}
        objectPosition="62% 62%"
        className={`h-full w-full ${className}`}
        imgClassName="scale-110 transition-transform duration-700 ease-out group-hover:scale-120"
      />
    );
  }

  // Bespoke studio architectural vessel illustrations on soft sunlit ivory backdrop
  const softBgTint = accentHex || '#EAE5FF';

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#F6F5F3] select-none ${className}`}
    >
      {/* Subtle studio window light gradient & stone plinth */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 68% 18%, #FFFFFF 0%, #F7F5F2 56%, ${softBgTint}33 100%)`,
        }}
      />
      {/* Architectural sunlight diagonal shadow */}
      <div
        className="pointer-events-none absolute -top-12 -left-10 h-64 w-36 -rotate-12 opacity-40 blur-2xl"
        style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, transparent 100%)' }}
      />
      {/* Minimal travertine pedestal base */}
      <div className="pointer-events-none absolute bottom-[12%] left-[14%] right-[14%] h-[10%] rounded-[2px] bg-gradient-to-b from-[#EDEAE4] to-[#E2DED7] shadow-[0_18px_36px_-18px_rgba(17,17,17,0.22)]" />
      <div className="pointer-events-none absolute bottom-[21.5%] left-[26%] right-[20%] h-[2.5%] rounded-full bg-[#111111]/10 blur-[6px]" />

      {/* Individual vessel geometry */}
      <div className="relative z-10 flex h-full w-full items-center justify-center pb-[12%] transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
        {variant === 'studio-pump' && (
          <svg viewBox="0 0 180 260" className="h-[68%] w-auto drop-shadow-[0_16px_24px_rgba(17,17,17,0.1)]" aria-label={name}>
            <defs>
              <linearGradient id={`${uid}-pumpGlass`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="35%" stopColor="#F5F4F8" />
                <stop offset="78%" stopColor={softBgTint} stopOpacity="0.45" />
                <stop offset="100%" stopColor="#EAE8EE" />
              </linearGradient>
              <linearGradient id={`${uid}-pumpCap`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#262626" />
                <stop offset="45%" stopColor="#111111" />
                <stop offset="100%" stopColor="#2F2F2F" />
              </linearGradient>
            </defs>
            {/* Pump spout */}
            <rect x="82" y="28" width="16" height="32" rx="2" fill={`url(#${uid}-pumpCap)`} />
            <rect x="70" y="22" width="54" height="10" rx="4" fill={`url(#${uid}-pumpCap)`} />
            <rect x="72" y="54" width="36" height="18" rx="2" fill="#D9D9DC" />
            {/* Bottle body */}
            <rect x="52" y="72" width="76" height="164" rx="16" fill={`url(#${uid}-pumpGlass)`} stroke="#E3E1DC" strokeWidth="1" />
            {/* Subtle highlight */}
            <rect x="61" y="84" width="7" height="138" rx="3.5" fill="#FFFFFF" opacity="0.7" />
            {/* Label */}
            <rect x="64" y="128" width="52" height="58" rx="1" fill="#FFFFFF" opacity="0.82" />
            <text x="90" y="152" textAnchor="middle" fill="#111111" fontSize="9.5" fontFamily="Cormorant Garamond, serif" letterSpacing="1.6">gleamine</text>
            <line x1="78" y1="159" x2="102" y2="159" stroke="#8064F5" strokeWidth="0.8" />
            <text x="90" y="170" textAnchor="middle" fill="#666666" fontSize="4.6" fontFamily="Manrope, sans-serif" letterSpacing="0.8">CLEANSER</text>
            {sizeLabel && <text x="90" y="179" textAnchor="middle" fill="#888888" fontSize="4" fontFamily="Manrope, sans-serif">{sizeLabel}</text>}
          </svg>
        )}

        {(variant === 'studio-essence' || variant === 'studio-dropper') && (
          <svg viewBox="0 0 180 260" className="h-[66%] w-auto drop-shadow-[0_18px_28px_rgba(17,17,17,0.11)]" aria-label={name}>
            <defs>
              <linearGradient id={`${uid}-essenceFill`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="28%" stopColor={softBgTint} stopOpacity="0.55" />
                <stop offset="70%" stopColor={softBgTint} stopOpacity="0.82" />
                <stop offset="100%" stopColor="#FAF9F7" />
              </linearGradient>
              <linearGradient id={`${uid}-silverNeck`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#C8C8C8" />
                <stop offset="40%" stopColor="#F5F5F5" />
                <stop offset="80%" stopColor="#AEAEAE" />
                <stop offset="100%" stopColor="#E1E1E1" />
              </linearGradient>
            </defs>
            {/* Dropper bulb */}
            <rect x="80" y="28" width="20" height="34" rx="10" fill="#EAE8E4" />
            <rect x="70" y="54" width="40" height="22" rx="3" fill={`url(#${uid}-silverNeck)`} />
            {/* Frosted glass body */}
            <rect x="52" y="82" width="76" height="150" rx="18" fill={`url(#${uid}-essenceFill)`} stroke="#E5E3DE" strokeWidth="1" />
            <rect x="61" y="96" width="8" height="122" rx="4" fill="#FFFFFF" opacity="0.68" />
            {/* Label */}
            <rect x="62" y="132" width="56" height="58" fill="#FFFFFF" opacity="0.88" />
            <text x="90" y="156" textAnchor="middle" fill="#111111" fontSize="9.5" fontFamily="Cormorant Garamond, serif" letterSpacing="1.6">gleamine</text>
            <line x1="78" y1="163" x2="102" y2="163" stroke="#8064F5" strokeWidth="0.9" />
            <text x="90" y="174" textAnchor="middle" fill="#555555" fontSize="4.5" fontFamily="Manrope, sans-serif" letterSpacing="0.8">VITAMIN C</text>
            <text x="90" y="182" textAnchor="middle" fill="#888888" fontSize="4" fontFamily="Manrope, sans-serif">{sizeLabel || '30 ml'}</text>
          </svg>
        )}

        {variant === 'studio-tube' && (
          <svg viewBox="0 0 180 260" className="h-[67%] w-auto drop-shadow-[0_16px_26px_rgba(17,17,17,0.1)]" aria-label={name}>
            <defs>
              <linearGradient id={`${uid}-tubeBody`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#ECECE9" />
                <stop offset="35%" stopColor="#FFFFFF" />
                <stop offset="76%" stopColor={softBgTint} stopOpacity="0.4" />
                <stop offset="100%" stopColor="#DFDFE2" />
              </linearGradient>
            </defs>
            {/* Crimped top */}
            <path d="M52 38 L128 38 L122 198 L58 198 Z" fill={`url(#${uid}-tubeBody)`} stroke="#E3E1DC" strokeWidth="1" />
            <line x1="52" y1="44" x2="128" y2="44" stroke="#D7D5D0" strokeWidth="1" />
            <rect x="74" y="198" width="32" height="34" rx="2" fill="#181818" />
            <text x="90" y="116" textAnchor="middle" fill="#111111" fontSize="10.5" fontFamily="Cormorant Garamond, serif" letterSpacing="1.6">gleamine</text>
            <line x1="75" y1="124" x2="105" y2="124" stroke="#8064F5" strokeWidth="0.9" />
            <text x="90" y="138" textAnchor="middle" fill="#555555" fontSize="5" fontFamily="Manrope, sans-serif" letterSpacing="1">DEWY SPF</text>
            <text x="90" y="148" textAnchor="middle" fill="#888888" fontSize="4.2" fontFamily="Manrope, sans-serif">{sizeLabel || '50 ml'}</text>
          </svg>
        )}

        {(variant === 'studio-jar' || variant === 'studio-gel') && (
          <svg viewBox="0 0 200 220" className="h-[52%] w-auto drop-shadow-[0_18px_28px_rgba(17,17,17,0.12)]" aria-label={name}>
            <defs>
              <linearGradient id={`${uid}-jarGlass`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#ECEBEF" />
                <stop offset="30%" stopColor="#FFFFFF" />
                <stop offset="72%" stopColor={softBgTint} stopOpacity="0.6" />
                <stop offset="100%" stopColor="#E1DFE7" />
              </linearGradient>
              <linearGradient id={`${uid}-jarLid`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#EFEFED" />
                <stop offset="40%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#DCDCD9" />
              </linearGradient>
            </defs>
            {/* Lid */}
            <rect x="44" y="62" width="112" height="32" rx="4" fill={`url(#${uid}-jarLid)`} stroke="#E3E1DC" strokeWidth="1" />
            {/* Base glass jar */}
            <rect x="40" y="94" width="120" height="88" rx="14" fill={`url(#${uid}-jarGlass)`} stroke="#E2E0DC" strokeWidth="1" />
            <rect x="52" y="106" width="10" height="62" rx="5" fill="#FFFFFF" opacity="0.65" />
            <rect x="64" y="114" width="72" height="44" fill="#FFFFFF" opacity="0.72" />
            <text x="100" y="136" textAnchor="middle" fill="#111111" fontSize="11.5" fontFamily="Cormorant Garamond, serif" letterSpacing="1.8">gleamine</text>
            <line x1="82" y1="142" x2="118" y2="142" stroke="#8064F5" strokeWidth="0.9" />
            <text x="100" y="152" textAnchor="middle" fill="#555555" fontSize="5" fontFamily="Manrope, sans-serif" letterSpacing="0.9">
              {variant === 'studio-gel' ? 'MOISTURE GEL' : 'RENEWAL MASK'}
            </text>
          </svg>
        )}

        {variant === 'studio-blush' && (
          <svg viewBox="0 0 210 230" className="h-[58%] w-auto drop-shadow-[0_18px_28px_rgba(17,17,17,0.12)]" aria-label={name}>
            {/* Open top mirror lid */}
            <circle cx="105" cy="78" r="54" fill="#F8F6F2" stroke="#E0DDD7" strokeWidth="2" />
            <circle cx="105" cy="78" r="46" fill={`url(#${uid}-mirrorGrad)`} />
            <defs>
              <linearGradient id={`${uid}-mirrorGrad`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="50%" stopColor="#E6E4EB" />
                <stop offset="100%" stopColor="#F5F3F7" />
              </linearGradient>
              <radialGradient id={`${uid}-blushPan`} cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.3" />
                <stop offset="100%" stopColor={softBgTint} />
              </radialGradient>
            </defs>
            {/* Bottom compact base */}
            <ellipse cx="105" cy="158" rx="58" ry="34" fill="#F4F2EE" stroke="#DDD9D2" strokeWidth="2" />
            <ellipse cx="105" cy="156" rx="44" ry="24" fill={softBgTint} />
            <ellipse cx="105" cy="156" rx="44" ry="24" fill={`url(#${uid}-blushPan)`} />
            <text x="105" y="79" textAnchor="middle" fill="#111111" opacity="0.32" fontSize="11" fontFamily="Cormorant Garamond, serif" letterSpacing="2">gleamine</text>
          </svg>
        )}

        {variant === 'studio-foundation' && (
          <svg viewBox="0 0 180 260" className="h-[67%] w-auto drop-shadow-[0_18px_28px_rgba(17,17,17,0.12)]" aria-label={name}>
            <defs>
              <linearGradient id={`${uid}-foundShade`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#F3E5D7" />
                <stop offset="40%" stopColor={softBgTint} />
                <stop offset="85%" stopColor={softBgTint} stopOpacity="0.88" />
                <stop offset="100%" stopColor="#E6CEB9" />
              </linearGradient>
            </defs>
            <rect x="66" y="34" width="48" height="44" rx="2" fill="#141414" />
            <rect x="50" y="78" width="80" height="154" rx="10" fill={`url(#${uid}-foundShade)`} stroke="#D9C5B2" strokeWidth="1" />
            <rect x="58" y="88" width="9" height="134" rx="4.5" fill="#FFFFFF" opacity="0.45" />
            <rect x="62" y="130" width="56" height="54" fill="#FFFFFF" opacity="0.9" />
            <text x="90" y="153" textAnchor="middle" fill="#111111" fontSize="9.5" fontFamily="Cormorant Garamond, serif" letterSpacing="1.6">gleamine</text>
            <line x1="78" y1="160" x2="102" y2="160" stroke="#8064F5" strokeWidth="0.9" />
            <text x="90" y="170" textAnchor="middle" fill="#555555" fontSize="4.2" fontFamily="Manrope, sans-serif" letterSpacing="0.8">GLOW TINT</text>
          </svg>
        )}

        {(variant === 'studio-oil' || variant === 'studio-tint') && (
          <svg viewBox="0 0 180 260" className="h-[64%] w-auto drop-shadow-[0_18px_28px_rgba(17,17,17,0.12)]" aria-label={name}>
            <defs>
              <linearGradient id={`${uid}-lipFill`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={softBgTint} stopOpacity="0.65" />
                <stop offset="40%" stopColor={softBgTint} />
                <stop offset="100%" stopColor={softBgTint} stopOpacity="0.72" />
              </linearGradient>
            </defs>
            {/* Architectural cap */}
            <rect x="68" y="34" width="44" height="68" rx="6" fill={variant === 'studio-tint' ? '#151515' : '#EFECE6'} stroke="#DEDAD2" strokeWidth="1" />
            {/* Crystal-clear body */}
            <rect x="66" y="102" width="48" height="126" rx="10" fill="#FFFFFF" stroke="#E0DDD8" strokeWidth="1.5" />
            <rect x="72" y="112" width="36" height="106" rx="6" fill={`url(#${uid}-lipFill)`} />
            <rect x="75" y="116" width="6" height="96" rx="3" fill="#FFFFFF" opacity="0.58" />
            <text x="90" y="72" textAnchor="middle" fill={variant === 'studio-tint' ? '#FFFFFF' : '#111111'} fontSize="8" fontFamily="Cormorant Garamond, serif" letterSpacing="1.6">gleamine</text>
          </svg>
        )}

        {variant === 'studio-toner' && (
          <svg viewBox="0 0 180 260" className="h-[68%] w-auto drop-shadow-[0_18px_28px_rgba(17,17,17,0.1)]" aria-label={name}>
            <defs>
              <linearGradient id={`${uid}-tonerFill`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="42%" stopColor={softBgTint} stopOpacity="0.45" />
                <stop offset="100%" stopColor="#F2F1F8" />
              </linearGradient>
            </defs>
            <rect x="72" y="32" width="36" height="34" rx="4" fill="#181818" />
            <rect x="54" y="66" width="72" height="168" rx="12" fill={`url(#${uid}-tonerFill)`} stroke="#E3E1DC" strokeWidth="1" />
            <rect x="62" y="80" width="8" height="140" rx="4" fill="#FFFFFF" opacity="0.72" />
            <rect x="64" y="128" width="52" height="58" fill="#FFFFFF" opacity="0.88" />
            <text x="90" y="152" textAnchor="middle" fill="#111111" fontSize="9.5" fontFamily="Cormorant Garamond, serif" letterSpacing="1.6">gleamine</text>
            <line x1="78" y1="159" x2="102" y2="159" stroke="#8064F5" strokeWidth="0.9" />
            <text x="90" y="170" textAnchor="middle" fill="#555555" fontSize="4.5" fontFamily="Manrope, sans-serif" letterSpacing="0.8">GENTLE TONER</text>
          </svg>
        )}
      </div>
    </div>
  );
};
