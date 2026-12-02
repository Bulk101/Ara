import React, { useState } from 'react';
import { Refrigerator } from 'lucide-react';
import { ProductMedia } from '../../types/product';

interface ProductVisualProps {
  media: ProductMedia;
  alt: string;
  className?: string;
}

/**
 * Renders either uploaded appliance studio photos (blending white studio cutouts
 * seamlessly into #F5F5F5 tiles via mix-blend-multiply) or studio-shaded SVG
 * appliance illustrations for additional product categories and color finishes.
 */
export const ProductVisual: React.FC<ProductVisualProps> = ({ media, alt, className = '' }) => {
  const [imgError, setImgError] = useState(false);

  if (media.kind === 'photo' && media.src && !imgError) {
    return (
      <img
        src={media.src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`h-full w-full transition-transform duration-300 ${
          media.blendMultiply
            ? 'object-contain mix-blend-multiply'
            : 'object-cover rounded-xl'
        } ${className}`}
      />
    );
  }

  const primary = media.accentHex || '#4B5563';
  const secondary = media.secondaryHex || '#1F2937';
  const shape = media.shape || 'fridge';
  const uid = `${shape}-${primary.replace('#', '')}`;

  return (
    <div
      className={`flex h-full w-full items-center justify-center p-3 ${className}`}
      role="img"
      aria-label={alt}
    >
      <svg
        viewBox="0 0 240 240"
        className="h-full w-full max-h-[90%] max-w-[90%] drop-shadow-[0_12px_18px_rgba(0,0,0,0.12)]"
      >
        <defs>
          <radialGradient id={`shadow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`metal-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={primary} />
            <stop offset="100%" stopColor={secondary} />
          </linearGradient>
        </defs>

        <ellipse cx="120" cy="212" rx="70" ry="11" fill={`url(#shadow-${uid})`} />

        {(shape === 'fridge' || shape === 'upright-freezer') && (
          <g>
            <rect x="66" y="28" width="108" height="178" rx="10" fill={`url(#metal-${uid})`} />
            <line x1="120" y1="30" x2="120" y2="146" stroke="#18181B" strokeWidth="2" opacity="0.35" />
            <line x1="68" y1="146" x2="172" y2="146" stroke="#18181B" strokeWidth="2.5" opacity="0.4" />
            <rect x="78" y="64" width="22" height="34" rx="4" fill="#18181B" />
            <rect x="82" y="68" width="14" height="7" rx="1" fill="#38BDF8" opacity="0.7" />
            <rect x="110" y="54" width="4" height="58" rx="2" fill="#E5E7EB" />
            <rect x="126" y="54" width="4" height="58" rx="2" fill="#E5E7EB" />
            <rect x="86" y="156" width="68" height="4" rx="2" fill="#E5E7EB" />
          </g>
        )}

        {shape === 'chest-freezer' && (
          <g>
            <rect x="34" y="72" width="172" height="116" rx="10" fill={primary} stroke={secondary} strokeWidth="2" />
            <rect x="30" y="62" width="180" height="22" rx="7" fill="#FFFFFF" stroke={secondary} strokeWidth="2" />
            <rect x="102" y="76" width="36" height="8" rx="3" fill={secondary} />
            <rect x="52" y="188" width="12" height="12" rx="3" fill={secondary} />
            <rect x="176" y="188" width="12" height="12" rx="3" fill={secondary} />
            <circle cx="178" cy="170" r="5" fill="#16A34A" />
          </g>
        )}

        {shape === 'water-dispenser' && (
          <g>
            <rect x="82" y="42" width="76" height="162" rx="10" fill={primary} stroke={secondary} strokeWidth="2" />
            <rect x="92" y="56" width="56" height="44" rx="6" fill="#18181B" />
            <rect x="100" y="62" width="8" height="10" rx="2" fill="#EF4444" />
            <rect x="116" y="62" width="8" height="10" rx="2" fill="#9CA3AF" />
            <rect x="132" y="62" width="8" height="10" rx="2" fill="#3B82F6" />
            <rect x="92" y="114" width="56" height="76" rx="6" fill={secondary} opacity="0.25" />
            <rect x="96" y="20" width="48" height="22" rx="6" fill="#BAE6FD" opacity="0.85" />
          </g>
        )}

        {shape === 'split-ac' && (
          <g>
            <rect x="28" y="78" width="184" height="62" rx="14" fill={primary} stroke={secondary} strokeWidth="2" />
            <rect x="40" y="118" width="160" height="12" rx="4" fill="#18181B" opacity="0.82" />
            <rect x="158" y="92" width="30" height="14" rx="4" fill="#18181B" />
            <text x="173" y="102" textAnchor="middle" fill="#34D399" fontSize="9" fontWeight="bold">
              20°
            </text>
          </g>
        )}

        {shape === 'builtin-oven' && (
          <g>
            <rect x="52" y="48" width="136" height="142" rx="10" fill={primary} />
            <rect x="64" y="60" width="112" height="22" rx="4" fill={secondary} />
            <circle cx="80" cy="71" r="6" fill="#18181B" />
            <circle cx="160" cy="71" r="6" fill="#18181B" />
            <rect x="104" y="65" width="32" height="12" rx="3" fill="#18181B" />
            <rect x="64" y="92" width="112" height="84" rx="6" fill="#09090B" />
            <rect x="74" y="104" width="92" height="60" rx="4" fill="#27272A" />
            <rect x="76" y="96" width="88" height="5" rx="2.5" fill="#E5E7EB" />
          </g>
        )}

        {shape === 'mini-fridge' && (
          <g>
            <rect x="68" y="60" width="104" height="136" rx="10" fill={`url(#metal-${uid})`} />
            <rect x="152" y="82" width="6" height="36" rx="3" fill="#E5E7EB" />
            <line x1="70" y1="68" x2="170" y2="68" stroke="#FFFFFF" strokeWidth="2" opacity="0.3" />
          </g>
        )}

        {shape === 'soundbar' && (
          <g>
            <rect x="24" y="136" width="142" height="28" rx="8" fill={primary} />
            <rect x="32" y="142" width="126" height="16" rx="4" fill="#27272A" />
            <rect x="174" y="90" width="44" height="92" rx="8" fill={primary} />
            <circle cx="196" cy="136" r="14" fill="#27272A" stroke={secondary} strokeWidth="3" />
          </g>
        )}

        {shape === 'cooker' && (
          <g>
            <rect x="52" y="54" width="136" height="138" rx="8" fill={`url(#metal-${uid})`} />
            <rect x="58" y="46" width="124" height="12" rx="3" fill="#18181B" />
            <rect x="64" y="98" width="112" height="76" rx="6" fill="#18181B" />
            <rect x="74" y="102" width="92" height="5" rx="2" fill="#E5E7EB" />
            {[74, 92, 110, 128, 146, 164].map((x) => (
              <circle key={x} cx={x} cy="78" r="5" fill="#E5E7EB" />
            ))}
          </g>
        )}

        {shape === 'tv' && (
          <g>
            <rect x="30" y="64" width="180" height="106" rx="6" fill={primary} />
            <rect x="35" y="69" width="170" height="96" rx="3" fill="#0F172A" />
            <rect x="44" y="78" width="152" height="78" rx="2" fill={secondary} opacity="0.35" />
            <line x1="64" y1="170" x2="54" y2="190" stroke={primary} strokeWidth="5" strokeLinecap="round" />
            <line x1="176" y1="170" x2="186" y2="190" stroke={primary} strokeWidth="5" strokeLinecap="round" />
          </g>
        )}

        {shape === 'washer' && (
          <g>
            <rect x="60" y="42" width="120" height="156" rx="10" fill={primary} stroke={secondary} strokeWidth="2" />
            <rect x="68" y="50" width="104" height="22" rx="4" fill="#18181B" />
            <circle cx="120" cy="128" r="40" fill="#18181B" stroke="#9CA3AF" strokeWidth="5" />
            <circle cx="120" cy="128" r="27" fill="#374151" opacity="0.7" />
          </g>
        )}

        {shape === 'fan' && (
          <g>
            <circle cx="120" cy="88" r="50" fill="none" stroke={secondary} strokeWidth="4" />
            <circle cx="120" cy="88" r="14" fill={primary} />
            <rect x="115" y="138" width="10" height="58" rx="4" fill={secondary} />
            <ellipse cx="120" cy="198" rx="42" ry="10" fill={primary} />
          </g>
        )}

        {shape === 'iron' && (
          <g>
            <path d="M52 162 L188 162 L166 112 C152 88, 120 74, 86 78 L66 112 Z" fill={primary} />
            <rect x="48" y="162" width="144" height="10" rx="5" fill={secondary} />
          </g>
        )}

        {shape === 'microwave' && (
          <g>
            <rect x="38" y="76" width="164" height="96" rx="8" fill={primary} />
            <rect x="48" y="88" width="106" height="72" rx="5" fill="#18181B" />
            <rect x="162" y="88" width="30" height="72" rx="4" fill={secondary} />
          </g>
        )}

        {!shape && (
          <foreignObject x="70" y="70" width="100" height="100">
            <div className="flex h-full w-full items-center justify-center text-neutral-400">
              <Refrigerator className="h-16 w-16" />
            </div>
          </foreignObject>
        )}
      </svg>
    </div>
  );
};
