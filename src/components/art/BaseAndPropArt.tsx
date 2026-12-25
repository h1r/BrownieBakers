import React from 'react';
import { BaseIngredientId } from '../../data/ingredients';

const OUTLINE = '#4E2A1A';

export const BaseIngredientArt: React.FC<{ id: BaseIngredientId; className?: string }> = ({
  id,
  className = 'w-14 h-14',
}) => {
  switch (id) {
    case 'eggs':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="eggBasket" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E4A861" />
              <stop offset="100%" stopColor="#B87433" />
            </linearGradient>
            <radialGradient id="eggShell" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFDF7" />
              <stop offset="70%" stopColor="#F8E2C2" />
              <stop offset="100%" stopColor="#E2BC8E" />
            </radialGradient>
          </defs>
          {/* Back eggs */}
          <ellipse cx="42" cy="54" rx="18" ry="24" fill="url(#eggShell)" stroke={OUTLINE} strokeWidth="4" transform="rotate(-12 42 54)" />
          <ellipse cx="76" cy="54" rx="18" ry="24" fill="url(#eggShell)" stroke={OUTLINE} strokeWidth="4" transform="rotate(14 76 54)" />
          <ellipse cx="59" cy="48" rx="19" ry="26" fill="url(#eggShell)" stroke={OUTLINE} strokeWidth="4" />
          <ellipse cx="53" cy="39" rx="5" ry="9" fill="#FFFFFF" opacity="0.8" transform="rotate(-12 53 39)" />
          {/* Woven basket */}
          <path d="M18 62 Q60 72 102 62 L92 98 Q60 108 28 98 Z" fill="url(#eggBasket)" stroke={OUTLINE} strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M22 76 Q60 85 98 76" fill="none" stroke={OUTLINE} strokeWidth="3" opacity="0.55" />
          <path d="M26 88 Q60 96 94 88" fill="none" stroke={OUTLINE} strokeWidth="3" opacity="0.55" />
          <line x1="42" y1="67" x2="46" y2="101" stroke={OUTLINE} strokeWidth="3" opacity="0.45" />
          <line x1="60" y1="68" x2="60" y2="103" stroke={OUTLINE} strokeWidth="3" opacity="0.45" />
          <line x1="78" y1="67" x2="74" y2="101" stroke={OUTLINE} strokeWidth="3" opacity="0.45" />
          <rect x="14" y="56" width="92" height="14" rx="7" fill="#F0BE7A" stroke={OUTLINE} strokeWidth="4.5" />
          {/* Front loose egg */}
          <ellipse cx="86" cy="95" rx="17" ry="13" fill="url(#eggShell)" stroke={OUTLINE} strokeWidth="4" transform="rotate(-10 86 95)" />
          <ellipse cx="81" cy="90" rx="5" ry="3" fill="#FFFFFF" opacity="0.85" />
        </svg>
      );

    case 'flour':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="flourSack" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5E6CB" />
              <stop offset="100%" stopColor="#D7B78C" />
            </linearGradient>
          </defs>
          {/* Wooden scoop sticking out */}
          <path d="M74 34 L94 14 Q100 10 104 16 L84 40 Z" fill="#C9884A" stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />
          {/* Fluffy white flour mound */}
          <path d="M36 40 Q48 20 62 28 Q74 18 85 38 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />
          {/* Cloth sack body */}
          <path d="M32 38 Q22 68 24 94 Q60 110 96 94 Q98 68 88 38 Q60 46 32 38 Z" fill="url(#flourSack)" stroke={OUTLINE} strokeWidth="4.5" strokeLinejoin="round" />
          {/* Folded collar */}
          <path d="M29 36 Q60 48 91 36 Q88 52 60 54 Q32 52 29 36 Z" fill="#E6CCA5" stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />
          {/* Wheat emblem */}
          <path d="M60 64 L60 92" stroke="#B67B3E" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="53" cy="70" rx="6" ry="3.5" fill="#D99B4E" stroke="#8C5824" strokeWidth="2" transform="rotate(30 53 70)" />
          <ellipse cx="67" cy="70" rx="6" ry="3.5" fill="#D99B4E" stroke="#8C5824" strokeWidth="2" transform="rotate(-30 67 70)" />
          <ellipse cx="53" cy="81" rx="6" ry="3.5" fill="#D99B4E" stroke="#8C5824" strokeWidth="2" transform="rotate(30 53 81)" />
          <ellipse cx="67" cy="81" rx="6" ry="3.5" fill="#D99B4E" stroke="#8C5824" strokeWidth="2" transform="rotate(-30 67 81)" />
          {/* Little flour poof cloud */}
          <circle cx="24" cy="98" r="8" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="34" cy="102" r="6" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" />
        </svg>
      );

    case 'cocoa':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="cocoaTin" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9C5732" />
              <stop offset="50%" stopColor="#7C3F1C" />
              <stop offset="100%" stopColor="#5C2A0E" />
            </linearGradient>
          </defs>
          {/* Tin body */}
          <rect x="26" y="28" width="68" height="72" rx="14" fill="url(#cocoaTin)" stroke={OUTLINE} strokeWidth="4.5" />
          {/* Lid */}
          <ellipse cx="60" cy="28" rx="36" ry="11" fill="#C97E4B" stroke={OUTLINE} strokeWidth="4.5" />
          <ellipse cx="60" cy="26" rx="24" ry="5" fill="#E3A371" />
          {/* Cream label band */}
          <rect x="30" y="48" width="60" height="34" rx="6" fill="#FCEAD2" stroke={OUTLINE} strokeWidth="3.5" />
          {/* Chocolate bar squares on label */}
          <rect x="44" y="55" width="32" height="20" rx="3" fill="#632E12" stroke={OUTLINE} strokeWidth="3" />
          <line x1="60" y1="55" x2="60" y2="75" stroke={OUTLINE} strokeWidth="2.5" />
          <line x1="44" y1="65" x2="76" y2="65" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Glossy shine */}
          <rect x="34" y="38" width="7" height="52" rx="3.5" fill="#FFFFFF" opacity="0.22" />
          {/* Loose chocolate chunk in front */}
          <rect x="70" y="84" width="28" height="20" rx="4" fill="#6E3315" stroke={OUTLINE} strokeWidth="4" transform="rotate(-10 84 94)" />
          <line x1="84" y1="84" x2="84" y2="104" stroke={OUTLINE} strokeWidth="2.5" transform="rotate(-10 84 94)" />
        </svg>
      );

    case 'butter':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="butterTop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF59D" />
              <stop offset="100%" stopColor="#FDE047" />
            </linearGradient>
            <linearGradient id="butterSide" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#EAB308" />
            </linearGradient>
          </defs>
          {/* Ceramic butter dish shadow */}
          <ellipse cx="60" cy="96" rx="48" ry="13" fill="#E0F2FE" stroke={OUTLINE} strokeWidth="4" />
          {/* Main stick of butter (3D isometric block) */}
          <polygon points="24,52 72,34 102,48 54,68" fill="url(#butterTop)" stroke={OUTLINE} strokeWidth="4.5" strokeLinejoin="round" />
          <polygon points="24,52 54,68 54,92 24,76" fill="#FDE047" stroke={OUTLINE} strokeWidth="4.5" strokeLinejoin="round" />
          <polygon points="54,68 102,48 102,72 54,92" fill="url(#butterSide)" stroke={OUTLINE} strokeWidth="4.5" strokeLinejoin="round" />
          {/* Glossy highlight */}
          <path d="M36 53 L71 40" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.75" />
          {/* Cute sliced pat in front */}
          <polygon points="58,84 82,74 96,82 72,94" fill="#FFF59D" stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />
          <polygon points="58,84 72,94 72,102 58,92" fill="#FACC15" stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />
          <polygon points="72,94 96,82 96,90 72,102" fill="#EAB308" stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );

    case 'sugar':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="sugarBag" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF1F7" />
              <stop offset="100%" stopColor="#FBCFE8" />
            </linearGradient>
          </defs>
          {/* Silver scoop */}
          <path d="M74 36 L95 16 Q102 12 104 20 L84 42 Z" fill="#CBD5E1" stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />
          {/* Sparkling sugar mound */}
          <path d="M36 40 Q60 16 84 40 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />
          {/* Pink/cream sugar sack */}
          <path d="M30 40 Q22 72 26 96 Q60 108 94 96 Q98 72 90 40 Z" fill="url(#sugarBag)" stroke={OUTLINE} strokeWidth="4.5" strokeLinejoin="round" />
          <rect x="28" y="34" width="64" height="12" rx="6" fill="#F472B6" stroke={OUTLINE} strokeWidth="4" />
          {/* Cute sparkle crystal emblem */}
          <path d="M60 56 L64 68 L76 72 L64 76 L60 88 L56 76 L44 72 L56 68 Z" fill="#FFFFFF" stroke="#DB2777" strokeWidth="3" strokeLinejoin="round" />
          {/* Floating sugar sparkles */}
          <path d="M22 30 L24 36 L30 38 L24 40 L22 46 L20 40 L14 38 L20 36 Z" fill="#FDE047" stroke={OUTLINE} strokeWidth="2" />
          <path d="M98 62 L100 67 L105 69 L100 71 L98 76 L96 71 L91 69 L96 67 Z" fill="#FDE047" stroke={OUTLINE} strokeWidth="2" />
        </svg>
      );
  }
};

export const ClassicBrownieArt: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="cbBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#6D3316" />
        <stop offset="100%" stopColor="#461D0A" />
      </linearGradient>
      <linearGradient id="cbGlaze" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9C5028" />
        <stop offset="100%" stopColor="#5C280F" />
      </linearGradient>
    </defs>
    {/* Base brownie block */}
    <rect x="24" y="42" width="112" height="92" rx="22" fill="url(#cbBody)" stroke={OUTLINE} strokeWidth="5.5" />
    {/* Chocolate chunks */}
    <rect x="40" y="96" width="18" height="16" rx="4" fill="#3B1607" />
    <rect x="92" y="102" width="20" height="16" rx="4" fill="#3B1607" />
    <rect x="66" y="110" width="14" height="12" rx="3" fill="#3B1607" />
    {/* Glossy fudge drizzle top */}
    <path
      d="M24 62 Q24 34 52 34 L108 34 Q136 34 136 62 L136 74 Q126 76 122 92 Q118 102 110 92 Q104 78 94 82 Q88 106 78 104 Q68 102 66 82 Q56 78 52 94 Q44 102 38 88 Q34 76 24 74 Z"
      fill="url(#cbGlaze)"
      stroke={OUTLINE}
      strokeWidth="5"
      strokeLinejoin="round"
    />
    {/* Glossy shine */}
    <path d="M44 48 Q74 42 108 48" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.35" />
    {/* Sprinkles */}
    <rect x="44" y="54" width="14" height="6" rx="3" fill="#FF6B9D" stroke={OUTLINE} strokeWidth="2" transform="rotate(-15 51 57)" />
    <rect x="74" y="48" width="14" height="6" rx="3" fill="#FDE047" stroke={OUTLINE} strokeWidth="2" transform="rotate(12 81 51)" />
    <rect x="102" y="56" width="14" height="6" rx="3" fill="#38BDF8" stroke={OUTLINE} strokeWidth="2" transform="rotate(-22 109 59)" />
    <rect x="60" y="64" width="14" height="6" rx="3" fill="#4ADE80" stroke={OUTLINE} strokeWidth="2" transform="rotate(20 67 67)" />
    <rect x="90" y="66" width="14" height="6" rx="3" fill="#C084FC" stroke={OUTLINE} strokeWidth="2" transform="rotate(-8 97 69)" />
  </svg>
);

export const MixingBowlArt: React.FC<{
  batterColor: string;
  swirlColor: string;
  fillLevel: number;
  sparkleCount: number;
  stirAngle?: number;
  isStirring?: boolean;
  className?: string;
}> = ({
  batterColor,
  swirlColor,
  fillLevel,
  sparkleCount,
  stirAngle = 0,
  isStirring = false,
  className = 'w-60 h-44',
}) => {
  const batterY = 74 - fillLevel * 18;
  return (
    <svg viewBox="0 0 260 190" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mintBowl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A6E3D7" />
          <stop offset="60%" stopColor="#77CBB9" />
          <stop offset="100%" stopColor="#58AE9C" />
        </linearGradient>
        <linearGradient id="woodSpoon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E6AE72" />
          <stop offset="100%" stopColor="#B87338" />
        </linearGradient>
        <clipPath id="bowlInsideClip">
          <ellipse cx="130" cy="70" rx="92" ry="30" />
        </clipPath>
      </defs>

      {/* Soft table shadow */}
      <ellipse cx="130" cy="172" rx="74" ry="12" fill="#8C5A34" opacity="0.22" />

      {/* Bowl back rim interior */}
      <ellipse cx="130" cy="70" rx="102" ry="35" fill="#E3F7F2" stroke={OUTLINE} strokeWidth="5.5" />
      <ellipse cx="130" cy="72" rx="92" ry="29" fill="#C7ECE4" />

      {/* Live Batter inside bowl! */}
      {fillLevel > 0.02 && (
        <g clipPath="url(#bowlInsideClip)">
          <ellipse cx="130" cy={batterY + 14} rx="94" ry="32" fill={batterColor} />
          <g transform={`rotate(${stirAngle} 130 ${batterY + 12})`}>
            <path
              d={`M70 ${batterY + 12} Q100 ${batterY - 2} 130 ${batterY + 12} Q160 ${batterY + 26} 190 ${batterY + 10}`}
              fill="none"
              stroke={swirlColor}
              strokeWidth="7"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d={`M92 ${batterY + 20} Q130 ${batterY + 4} 168 ${batterY + 18}`}
              fill="none"
              stroke={swirlColor}
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.55"
            />
            <ellipse cx="102" cy={batterY + 6} rx="12" ry="4" fill="#FFFFFF" opacity="0.28" />
          </g>
        </g>
      )}

      {/* Wooden Spoon! */}
      <g
        transform={`translate(${Math.sin((stirAngle * Math.PI) / 180) * (isStirring ? 24 : 4)}, ${
          Math.cos((stirAngle * Math.PI) / 180) * (isStirring ? 6 : 1)
        }) rotate(${isStirring ? Math.sin((stirAngle * Math.PI) / 180) * 14 : 0} 152 68)`}
      >
        <path
          d="M148 76 L192 16 Q200 7 208 13 Q215 19 208 28 L166 84 Z"
          fill="url(#woodSpoon)"
          stroke={OUTLINE}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <ellipse cx="152" cy="76" rx="18" ry="12" fill="#C98445" stroke={OUTLINE} strokeWidth="4.5" transform="rotate(-30 152 76)" />
        {fillLevel > 0.1 && (
          <ellipse cx="148" cy="78" rx="12" ry="7" fill={batterColor} transform="rotate(-25 148 78)" />
        )}
      </g>

      {/* Bowl front outer shell */}
      <path
        d="M28 70 Q34 156 84 166 L176 166 Q226 156 232 70 Q130 108 28 70 Z"
        fill="url(#mintBowl)"
        stroke={OUTLINE}
        strokeWidth="5.5"
        strokeLinejoin="round"
      />
      {/* Cute polka dots on the mint bowl */}
      <circle cx="62" cy="112" r="9" fill="#FF9EC6" opacity="0.88" />
      <circle cx="96" cy="136" r="10" fill="#FFE07D" opacity="0.9" />
      <circle cx="134" cy="120" r="9.5" fill="#C8B6FF" opacity="0.9" />
      <circle cx="172" cy="136" r="9" fill="#FF9EC6" opacity="0.88" />
      <circle cx="200" cy="108" r="8.5" fill="#FFE07D" opacity="0.9" />
      {/* Glossy ceramic reflection */}
      <path d="M46 92 Q48 124 62 142" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.45" />
      {/* Bottom foot */}
      <rect x="86" y="160" width="88" height="12" rx="6" fill="#58AE9C" stroke={OUTLINE} strokeWidth="4.5" />

      {/* Sugar Sparkles above bowl */}
      {sparkleCount > 0 && (
        <g>
          <path d="M78 44 L81 51 L88 54 L81 57 L78 64 L75 57 L68 54 L75 51 Z" fill="#FFF59D" stroke={OUTLINE} strokeWidth="2" />
          {sparkleCount >= 4 && (
            <path d="M180 48 L182 54 L188 56 L182 58 L180 64 L178 58 L172 56 L178 54 Z" fill="#FFF59D" stroke={OUTLINE} strokeWidth="2" />
          )}
          {sparkleCount >= 7 && (
            <path d="M126 32 L129 40 L137 43 L129 46 L126 54 L123 46 L115 43 L123 40 Z" fill="#F472B6" stroke={OUTLINE} strokeWidth="2" />
          )}
        </g>
      )}
    </svg>
  );
};

export const BakeryOvenArt: React.FC<{ isBaking?: boolean; progress?: number; className?: string }> = ({
  isBaking = false,
  progress = 0,
  className = 'w-64 h-64',
}) => (
  <svg viewBox="0 0 240 240" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="ovenBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FF8E72" />
        <stop offset="100%" stopColor="#EA5A47" />
      </linearGradient>
      <radialGradient id="ovenGlow" cx="50%" cy="55%" r="60%">
        <stop offset="0%" stopColor="#FFF59D" />
        <stop offset="60%" stopColor="#FB923C" />
        <stop offset="100%" stopColor="#9A3412" />
      </radialGradient>
    </defs>
    {/* Steam hearts when baking */}
    {isBaking && (
      <g className="animate-bounce">
        <circle cx="88" cy="24" r="10" fill="#FFFFFF" opacity="0.85" stroke={OUTLINE} strokeWidth="3" />
        <circle cx="122" cy="14" r="13" fill="#FFFFFF" opacity="0.9" stroke={OUTLINE} strokeWidth="3" />
        <circle cx="154" cy="26" r="9" fill="#FFFFFF" opacity="0.85" stroke={OUTLINE} strokeWidth="3" />
      </g>
    )}
    {/* Feet */}
    <rect x="44" y="206" width="24" height="18" rx="8" fill="#5A3420" />
    <rect x="172" y="206" width="24" height="18" rx="8" fill="#5A3420" />
    {/* Main retro body */}
    <rect x="28" y="42" width="184" height="170" rx="28" fill="url(#ovenBody)" stroke={OUTLINE} strokeWidth="6" />
    {/* Cream top panel */}
    <rect x="34" y="48" width="172" height="42" rx="20" fill="#FFF4DC" stroke={OUTLINE} strokeWidth="4.5" />
    {/* Knobs */}
    <circle cx="64" cy="69" r="11" fill="#FACC15" stroke={OUTLINE} strokeWidth="4" />
    <line x1="64" y1="69" x2="64" y2="61" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
    <circle cx="176" cy="69" r="11" fill="#FACC15" stroke={OUTLINE} strokeWidth="4" />
    <line x1="176" y1="69" x2="182" y2="65" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
    {/* Timer dial in middle */}
    <rect x="92" y="56" width="56" height="26" rx="10" fill="#3B2316" stroke={OUTLINE} strokeWidth="3.5" />
    <rect
      x="97"
      y="62"
      width={Math.max(6, Math.round(46 * progress))}
      height="14"
      rx="5"
      fill="#4ADE80"
    />
    {/* Oven door frame */}
    <rect x="46" y="102" width="148" height="94" rx="18" fill="#FFF4DC" stroke={OUTLINE} strokeWidth="5" />
    {/* Door handle */}
    <rect x="76" y="109" width="88" height="11" rx="5.5" fill="#CBD5E1" stroke={OUTLINE} strokeWidth="4" />
    {/* Glass window */}
    <rect
      x="58"
      y="128"
      width="124"
      height="58"
      rx="12"
      fill={isBaking ? 'url(#ovenGlow)' : '#4B362B'}
      stroke={OUTLINE}
      strokeWidth="4.5"
    />
    {/* Rising brownie pan inside! */}
    <g transform={`translate(0, ${-progress * 6})`}>
      <path d="M84 176 L156 176 L162 162 L78 162 Z" fill="#64748B" stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" />
      <path
        d={`M86 162 Q120 ${146 - progress * 14} 154 162 Z`}
        fill="#6D3316"
        stroke={OUTLINE}
        strokeWidth="3.5"
      />
    </g>
    {/* Window glass reflection */}
    <path d="M68 140 L84 134 L72 154 Z" fill="#FFFFFF" opacity="0.45" />
  </svg>
);

export const CakeStandArt: React.FC<{ className?: string }> = ({ className = 'w-72 h-28' }) => (
  <svg viewBox="0 0 320 120" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="standMint" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9EE2D6" />
        <stop offset="100%" stopColor="#5BB3A4" />
      </linearGradient>
    </defs>
    {/* Table shadow */}
    <ellipse cx="160" cy="108" rx="82" ry="10" fill="#8C5A34" opacity="0.22" />
    {/* Pedestal base */}
    <path d="M134 62 Q132 88 94 102 Q160 112 226 102 Q188 88 186 62 Z" fill="url(#standMint)" stroke={OUTLINE} strokeWidth="5" strokeLinejoin="round" />
    <ellipse cx="160" cy="100" rx="54" ry="8" fill="#B6ECE2" opacity="0.45" />
    {/* Scalloped mint plate rim */}
    <ellipse cx="160" cy="46" rx="146" ry="30" fill="url(#standMint)" stroke={OUTLINE} strokeWidth="5.5" />
    {/* Pink scalloped top plate */}
    <ellipse cx="160" cy="39" rx="138" ry="25" fill="#FFC2D9" stroke={OUTLINE} strokeWidth="4.5" />
    {/* White lacy doily */}
    <ellipse cx="160" cy="37" rx="116" ry="19" fill="#FFFDF7" stroke="#F497B8" strokeWidth="3" strokeDasharray="8 6" />
    {/* Cute white polka dots on mint rim */}
    <circle cx="52" cy="54" r="4" fill="#FFFFFF" opacity="0.85" />
    <circle cx="94" cy="64" r="4.5" fill="#FFFFFF" opacity="0.85" />
    <circle cx="142" cy="68" r="4.5" fill="#FFFFFF" opacity="0.85" />
    <circle cx="192" cy="67" r="4.5" fill="#FFFFFF" opacity="0.85" />
    <circle cx="242" cy="60" r="4" fill="#FFFFFF" opacity="0.85" />
  </svg>
);

export const CakeServerKnifeArt: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="bladeSilver" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F8FAFC" />
        <stop offset="50%" stopColor="#CBD5E1" />
        <stop offset="100%" stopColor="#94A3B8" />
      </linearGradient>
      <linearGradient id="handleBlue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#93C5FD" />
        <stop offset="100%" stopColor="#3B82F6" />
      </linearGradient>
    </defs>
    {/* Handle */}
    <path
      d="M78 52 L116 14 Q124 8 130 14 Q136 20 128 28 L90 64 Z"
      fill="url(#handleBlue)"
      stroke={OUTLINE}
      strokeWidth="5"
      strokeLinejoin="round"
    />
    {/* Glitter dots on handle */}
    <circle cx="102" cy="36" r="2.5" fill="#FFFFFF" />
    <circle cx="116" cy="24" r="2" fill="#FEF08A" />
    {/* Triangular friendly cake server blade */}
    <path
      d="M84 58 L20 120 Q12 126 14 114 L46 52 Q52 42 64 46 Z"
      fill="url(#bladeSilver)"
      stroke={OUTLINE}
      strokeWidth="5"
      strokeLinejoin="round"
    />
    {/* Glossy shine on blade */}
    <path d="M54 58 L28 104" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
    {/* Sparkles */}
    <path d="M30 34 L33 41 L40 44 L33 47 L30 54 L27 47 L20 44 L27 41 Z" fill="#FDE047" stroke={OUTLINE} strokeWidth="2" />
  </svg>
);

export const BrownieBookIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <rect x="14" y="10" width="54" height="60" rx="10" fill="#8C4A27" stroke={OUTLINE} strokeWidth="4.5" />
    <rect x="14" y="10" width="14" height="60" rx="6" fill="#632E12" stroke={OUTLINE} strokeWidth="4" />
    <rect x="33" y="22" width="24" height="22" rx="5" fill="#FDE68A" stroke={OUTLINE} strokeWidth="3" />
    <rect x="38" y="27" width="14" height="12" rx="3" fill="#632E12" />
    <line x1="34" y1="54" x2="58" y2="54" stroke="#FDE68A" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export const SurpriseDiceIcon: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <polygon points="14,24 40,10 66,24 40,38" fill="#FEF08A" stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />
    <polygon points="14,24 40,38 40,68 14,54" fill="#7DD3FC" stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />
    <polygon points="40,38 66,24 66,54 40,68" fill="#F472B6" stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />
    <circle cx="40" cy="24" r="4" fill={OUTLINE} />
    <circle cx="23" cy="39" r="3.5" fill={OUTLINE} />
    <circle cx="31" cy="53" r="3.5" fill={OUTLINE} />
    <circle cx="49" cy="43" r="3.5" fill="#FFFFFF" />
    <circle cx="57" cy="39" r="3.5" fill="#FFFFFF" />
    <circle cx="53" cy="53" r="3.5" fill="#FFFFFF" />
  </svg>
);

export const SmilingStarIcon: React.FC<{ lit: boolean; size?: string }> = ({
  lit,
  size = 'w-11 h-11',
}) => (
  <svg viewBox="0 0 80 80" className={size} aria-hidden="true">
    <path
      d="M40 8 L49 28 L71 31 L55 46 L59 68 L40 57 L21 68 L25 46 L9 31 L31 28 Z"
      fill={lit ? '#FDE047' : '#E7D7C1'}
      stroke={OUTLINE}
      strokeWidth="4.5"
      strokeLinejoin="round"
    />
    {lit && (
      <>
        <circle cx="33" cy="39" r="3" fill={OUTLINE} />
        <circle cx="47" cy="39" r="3" fill={OUTLINE} />
        <path d="M34 47 Q40 53 46 47" fill="none" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
      </>
    )}
  </svg>
);
