import React from 'react';
import { AuraType, PatternType } from '../../data/ingredients';

const OUTLINE = '#4E2A1A';

/**
 * High-craft storybook SVG artwork for all 20 special fandom items.
 * ViewBox is always 0 0 160 160 so every item scales cleanly on shelves AND on the cake stand!
 */
export const SpecialItemArt: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-16 h-16',
}) => {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
      <SpecialItemInner id={id} />
    </svg>
  );
};

/**
 * Inner SVG group (no outer <svg>) so DisguiseRevealStage can compose, clip, pattern-coat,
 * and slice ANY item cleanly down the middle!
 */
export const SpecialItemInner: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    // ==================== PAW PATROL ====================
    case 'chase-hat':
      return (
        <g>
          {/* Cap visor */}
          <path d="M22 104 Q80 134 142 104 Q112 90 80 92 Q46 90 22 104 Z" fill="#1E3A8A" stroke={OUTLINE} strokeWidth="5" strokeLinejoin="round" />
          {/* Main blue officer crown */}
          <path d="M28 96 Q18 52 50 38 Q80 28 110 38 Q142 52 132 96 Q80 112 28 96 Z" fill="#2563EB" stroke={OUTLINE} strokeWidth="5.5" strokeLinejoin="round" />
          {/* Yellow hat band */}
          <path d="M30 88 Q80 104 130 88 L132 99 Q80 115 28 99 Z" fill="#FACC15" stroke={OUTLINE} strokeWidth="4.5" strokeLinejoin="round" />
          {/* Gold shield emblem */}
          <path d="M62 46 L98 46 L96 74 Q80 86 64 74 Z" fill="#FDE047" stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />
          {/* Cute paw print inside shield */}
          <circle cx="80" cy="66" r="6" fill="#2563EB" />
          <circle cx="71" cy="57" r="3.2" fill="#2563EB" />
          <circle cx="80" cy="54" r="3.2" fill="#2563EB" />
          <circle cx="89" cy="57" r="3.2" fill="#2563EB" />
          {/* Shine */}
          <path d="M44 50 Q56 42 68 42" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
        </g>
      );

    case 'marshall-helmet':
      return (
        <g>
          {/* Back brim */}
          <path d="M16 106 Q80 132 146 108 Q138 92 126 90 L34 90 Q20 92 16 106 Z" fill="#DC2626" stroke={OUTLINE} strokeWidth="5.5" strokeLinejoin="round" />
          {/* Glossy red fire dome */}
          <path d="M30 96 C26 42 54 26 80 26 C106 26 134 42 130 96 Q80 110 30 96 Z" fill="#EF4444" stroke={OUTLINE} strokeWidth="5.5" strokeLinejoin="round" />
          {/* Center ridge */}
          <path d="M74 26 Q80 16 86 26 L88 54 L72 54 Z" fill="#B91C1C" stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />
          {/* Yellow front fire badge */}
          <path d="M60 52 L100 52 L96 84 Q80 96 64 84 Z" fill="#FDE047" stroke={OUTLINE} strokeWidth="4.5" strokeLinejoin="round" />
          {/* Flame inside badge */}
          <path d="M80 58 Q89 68 85 78 Q80 83 75 78 Q71 68 80 58 Z" fill="#F97316" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Dalmatian spots on brim */}
          <circle cx="38" cy="105" r="4" fill={OUTLINE} />
          <circle cx="122" cy="106" r="4.5" fill={OUTLINE} />
          {/* Glossy shine */}
          <path d="M44 52 Q52 38 66 36" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
        </g>
      );

    case 'skye-goggles':
      return (
        <g>
          {/* Pink strap */}
          <rect x="14" y="64" width="132" height="32" rx="14" fill="#EC4899" stroke={OUTLINE} strokeWidth="5" />
          {/* Left goggle frame */}
          <circle cx="52" cy="80" r="32" fill="#F472B6" stroke={OUTLINE} strokeWidth="5.5" />
          <circle cx="52" cy="80" r="22" fill="#BAE6FD" stroke={OUTLINE} strokeWidth="4" />
          {/* Right goggle frame */}
          <circle cx="108" cy="80" r="32" fill="#F472B6" stroke={OUTLINE} strokeWidth="5.5" />
          <circle cx="108" cy="80" r="22" fill="#BAE6FD" stroke={OUTLINE} strokeWidth="4" />
          {/* Nose bridge */}
          <rect x="74" y="72" width="12" height="16" rx="6" fill="#FDE047" stroke={OUTLINE} strokeWidth="4" />
          {/* Lens specular glare */}
          <path d="M40 70 Q46 62 56 64" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" opacity="0.85" />
          <path d="M96 70 Q102 62 112 64" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" opacity="0.85" />
          {/* Cute wing emblem on top */}
          <path d="M62 48 L80 34 L98 48 L80 44 Z" fill="#FDE047" stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" />
        </g>
      );

    case 'rubble-scoop':
      return (
        <g>
          {/* Mechanical arm connector */}
          <rect x="108" y="34" width="32" height="24" rx="8" fill="#64748B" stroke={OUTLINE} strokeWidth="5" />
          <circle cx="124" cy="46" r="5" fill="#E2E8F0" stroke={OUTLINE} strokeWidth="3" />
          {/* Heavy yellow digger scoop bucket */}
          <path
            d="M32 52 Q30 116 62 126 L124 126 Q136 126 134 108 L118 46 Q94 38 32 52 Z"
            fill="#FACC15"
            stroke={OUTLINE}
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Scoop inside cavity */}
          <path d="M36 56 Q44 108 66 112 L78 60 Z" fill="#B45309" stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />
          {/* Digger teeth */}
          <polygon points="34,110 18,122 44,124" fill="#94A3B8" stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />
          <polygon points="48,120 34,134 62,128" fill="#94A3B8" stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />
          {/* Black hazard stripes */}
          <path d="M84 82 L100 66 L112 66 L96 82 Z" fill="#1F2937" />
          <path d="M104 82 L120 66 L126 72 L114 84 Z" fill="#1F2937" />
          {/* Shine */}
          <path d="M88 52 L110 52" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.65" />
        </g>
      );

    case 'ryder-pup-pad':
      return (
        <g>
          {/* Outer tablet shell */}
          <rect x="34" y="18" width="92" height="124" rx="22" fill="#3B82F6" stroke={OUTLINE} strokeWidth="5.5" />
          {/* Red side bumper grips */}
          <rect x="28" y="42" width="12" height="76" rx="6" fill="#EF4444" stroke={OUTLINE} strokeWidth="4.5" />
          <rect x="120" y="42" width="12" height="76" rx="6" fill="#EF4444" stroke={OUTLINE} strokeWidth="4.5" />
          {/* Glowing screen */}
          <rect x="46" y="34" width="68" height="86" rx="12" fill="#E0F2FE" stroke={OUTLINE} strokeWidth="4" />
          {/* Big bright paw icon on screen */}
          <circle cx="80" cy="84" r="14" fill="#3B82F6" stroke={OUTLINE} strokeWidth="3.5" />
          <circle cx="62" cy="64" r="7" fill="#3B82F6" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="74" cy="56" r="7" fill="#3B82F6" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="88" cy="56" r="7" fill="#3B82F6" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="98" cy="64" r="7" fill="#3B82F6" stroke={OUTLINE} strokeWidth="3" />
          {/* Home button */}
          <circle cx="80" cy="131" r="6" fill="#FDE047" stroke={OUTLINE} strokeWidth="3" />
          {/* Screen glare */}
          <path d="M54 44 L66 44 L54 56 Z" fill="#FFFFFF" opacity="0.75" />
        </g>
      );

    // ==================== PEPPA PIG ====================
    case 'peppa-boots':
      return (
        <g>
          {/* Back boot slightly behind */}
          <path
            d="M78 36 L116 36 L116 96 L134 104 Q142 110 136 122 L76 122 Z"
            fill="#EAB308"
            stroke={OUTLINE}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <rect x="76" y="114" width="62" height="12" rx="5" fill="#78350F" stroke={OUTLINE} strokeWidth="4" />
          {/* Front bright yellow rain boot */}
          <path
            d="M34 30 L78 30 L78 96 L104 104 Q116 112 108 128 L34 128 Z"
            fill="#FDE047"
            stroke={OUTLINE}
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Red boot cuff trim */}
          <rect x="30" y="26" width="52" height="12" rx="6" fill="#F97316" stroke={OUTLINE} strokeWidth="4.5" />
          {/* Muddy brown sole & splatters */}
          <rect x="32" y="118" width="78" height="14" rx="6" fill="#78350F" stroke={OUTLINE} strokeWidth="4.5" />
          <circle cx="52" cy="108" r="9" fill="#92400E" />
          <circle cx="68" cy="114" r="6" fill="#92400E" />
          <circle cx="44" cy="86" r="5.5" fill="#92400E" />
          <circle cx="94" cy="112" r="5" fill="#92400E" />
          {/* Glossy rubber shine */}
          <path d="M44 46 L44 76" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
        </g>
      );

    case 'george-dino':
      return (
        <g>
          {/* Back spikes */}
          <polygon points="96,42 112,34 106,52" fill="#15803D" stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="104,60 122,56 112,72" fill="#15803D" stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="110,78 128,78 118,92" fill="#15803D" stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" />
          {/* Chunky green dino body & tail */}
          <path
            d="M46 72 C44 42 64 26 88 30 C106 32 108 56 106 76 C122 86 138 92 142 104 C132 114 114 114 104 112 L104 130 L84 130 L84 116 L66 116 L66 130 L46 130 L46 102 C36 96 34 82 46 72 Z"
            fill="#22C55E"
            stroke={OUTLINE}
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Cute open dino snout */}
          <path d="M22 50 Q22 34 48 34 L62 34 L62 62 L28 62 Q22 58 22 50 Z" fill="#22C55E" stroke={OUTLINE} strokeWidth="5.5" strokeLinejoin="round" />
          {/* Little white zig-zag teeth */}
          <polygon points="30,62 35,70 40,62" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" />
          <polygon points="42,62 47,70 52,62" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Light green belly */}
          <ellipse cx="68" cy="96" rx="16" ry="18" fill="#86EFAC" />
          {/* Tiny arm */}
          <path d="M46 84 L30 88" stroke={OUTLINE} strokeWidth="6" strokeLinecap="round" />
          {/* Cute eye */}
          <circle cx="52" cy="45" r="7" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3.5" />
          <circle cx="50" cy="45" r="3.2" fill={OUTLINE} />
        </g>
      );

    case 'peppa-teddy':
      return (
        <g>
          {/* Round bear ears */}
          <circle cx="48" cy="36" r="16" fill="#C2824F" stroke={OUTLINE} strokeWidth="5" />
          <circle cx="48" cy="36" r="8" fill="#FDE68A" />
          <circle cx="112" cy="36" r="16" fill="#C2824F" stroke={OUTLINE} strokeWidth="5" />
          <circle cx="112" cy="36" r="8" fill="#FDE68A" />
          {/* Arms & legs */}
          <ellipse cx="36" cy="94" rx="16" ry="12" fill="#C2824F" stroke={OUTLINE} strokeWidth="5" transform="rotate(-20 36 94)" />
          <ellipse cx="124" cy="94" rx="16" ry="12" fill="#C2824F" stroke={OUTLINE} strokeWidth="5" transform="rotate(20 124 94)" />
          <ellipse cx="52" cy="128" rx="16" ry="12" fill="#B2703C" stroke={OUTLINE} strokeWidth="5" />
          <ellipse cx="108" cy="128" rx="16" ry="12" fill="#B2703C" stroke={OUTLINE} strokeWidth="5" />
          {/* Round tummy */}
          <ellipse cx="80" cy="104" rx="34" ry="30" fill="#C2824F" stroke={OUTLINE} strokeWidth="5.5" />
          <ellipse cx="80" cy="106" rx="20" ry="18" fill="#FDE68A" />
          {/* Bear head */}
          <circle cx="80" cy="58" r="32" fill="#C2824F" stroke={OUTLINE} strokeWidth="5.5" />
          {/* Muzzle */}
          <ellipse cx="80" cy="68" rx="15" ry="11" fill="#FDE68A" />
          <ellipse cx="80" cy="64" rx="6" ry="4.5" fill={OUTLINE} />
          {/* Eyes & smile */}
          <circle cx="67" cy="53" r="4.5" fill={OUTLINE} />
          <circle cx="93" cy="53" r="4.5" fill={OUTLINE} />
          <path d="M74 72 Q80 77 86 72" fill="none" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
          {/* Red bow tie */}
          <polygon points="80,88 64,80 64,96" fill="#F43F5E" stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="80,88 96,80 96,96" fill="#F43F5E" stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="80" cy="88" r="5" fill="#FDA4AF" stroke={OUTLINE} strokeWidth="3" />
        </g>
      );

    case 'daddy-glasses':
      return (
        <g>
          {/* Side temples */}
          <path d="M22 72 L34 46 Q40 38 50 42" fill="none" stroke="#374151" strokeWidth="8" strokeLinecap="round" />
          <path d="M138 72 L126 46 Q120 38 110 42" fill="none" stroke="#374151" strokeWidth="8" strokeLinecap="round" />
          {/* Bridge */}
          <path d="M70 84 Q80 74 90 84" fill="none" stroke="#1F2937" strokeWidth="8" strokeLinecap="round" />
          {/* Big chunky round spectacles */}
          <circle cx="48" cy="86" r="30" fill="#BAE6FD" stroke="#1F2937" strokeWidth="9" />
          <circle cx="112" cy="86" r="30" fill="#BAE6FD" stroke="#1F2937" strokeWidth="9" />
          {/* Glossy cartoon glare */}
          <path d="M34 74 Q42 64 54 66" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
          <path d="M98 74 Q106 64 118 66" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
          {/* Sparkle */}
          <path d="M80 44 L83 52 L91 55 L83 58 L80 66 L77 58 L69 55 L77 52 Z" fill="#FDE047" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );

    case 'peppa-car':
      return (
        <g>
          {/* Windshield */}
          <path d="M46 66 L58 38 L94 38 L104 66 Z" fill="#BAE6FD" stroke={OUTLINE} strokeWidth="5" strokeLinejoin="round" />
          {/* Steering wheel peek */}
          <circle cx="64" cy="60" r="9" fill="none" stroke={OUTLINE} strokeWidth="4" />
          {/* Cheerful boxy red convertible car body */}
          <path
            d="M18 82 Q20 62 46 62 L116 62 Q142 64 144 84 L144 108 Q144 116 134 116 L26 116 Q18 116 18 106 Z"
            fill="#EF4444"
            stroke={OUTLINE}
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Headlight & bumper */}
          <circle cx="136" cy="88" r="8" fill="#FDE047" stroke={OUTLINE} strokeWidth="3.5" />
          <rect x="26" y="76" width="96" height="10" rx="5" fill="#FFFFFF" opacity="0.3" />
          {/* Wheels */}
          <circle cx="48" cy="116" r="19" fill="#374151" stroke={OUTLINE} strokeWidth="5" />
          <circle cx="48" cy="116" r="8" fill="#E2E8F0" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="114" cy="116" r="19" fill="#374151" stroke={OUTLINE} strokeWidth="5" />
          <circle cx="114" cy="116" r="8" fill="#E2E8F0" stroke={OUTLINE} strokeWidth="3" />
        </g>
      );

    // ==================== K-POP DEMON HUNTERS ====================
    case 'rumi-sword':
      return (
        <g>
          {/* Magical lavender glow aura */}
          <ellipse cx="84" cy="76" rx="48" ry="52" fill="#E9D5FF" opacity="0.55" />
          {/* Pearlescent Four Tiger Sword blade angled diagonally */}
          <path
            d="M52 98 L122 22 L138 22 L132 42 L68 110 Z"
            fill="#C084FC"
            stroke={OUTLINE}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path d="M62 96 L128 28" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
          {/* Four golden tiger-star runes on blade */}
          <circle cx="80" cy="80" r="4" fill="#FDE047" />
          <circle cx="93" cy="66" r="4" fill="#FDE047" />
          <circle cx="106" cy="52" r="4" fill="#FDE047" />
          <circle cx="119" cy="38" r="4" fill="#FDE047" />
          {/* Golden crossguard */}
          <path d="M40 84 L78 122 L68 130 L32 94 Z" fill="#FACC15" stroke={OUTLINE} strokeWidth="4.5" strokeLinejoin="round" />
          {/* Hilt & pommel */}
          <path d="M48 106 L28 126 L36 134 L56 114 Z" fill="#6D28D9" stroke={OUTLINE} strokeWidth="4.5" strokeLinejoin="round" />
          <circle cx="28" cy="130" r="9" fill="#FDE047" stroke={OUTLINE} strokeWidth="4" />
          {/* Star sparkles */}
          <path d="M42 40 L45 48 L53 51 L45 54 L42 62 L39 54 L31 51 L39 48 Z" fill="#FDE047" stroke={OUTLINE} strokeWidth="2" />
        </g>
      );

    case 'huntrix-lightstick':
      return (
        <g>
          {/* Concert neon halo */}
          <circle cx="80" cy="54" r="44" fill="#E9D5FF" opacity="0.65" />
          {/* Sleek handle */}
          <rect x="68" y="86" width="24" height="58" rx="11" fill="#7E22CE" stroke={OUTLINE} strokeWidth="5" />
          <rect x="64" y="82" width="32" height="14" rx="7" fill="#FACC15" stroke={OUTLINE} strokeWidth="4.5" />
          {/* Glowing purple dome orb */}
          <circle cx="80" cy="54" r="34" fill="#A855F7" stroke={OUTLINE} strokeWidth="5.5" />
          <circle cx="80" cy="54" r="24" fill="#F3E8FF" opacity="0.55" />
          {/* Golden HUNTR/X star emblem inside orb */}
          <path d="M80 34 L86 48 L101 50 L89 60 L93 74 L80 66 L67 74 L71 60 L59 50 L74 48 Z" fill="#FDE047" stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" />
          {/* Wrist strap */}
          <path d="M90 132 Q114 142 106 118" fill="none" stroke="#F472B6" strokeWidth="6" strokeLinecap="round" />
          {/* Glossy orb shine */}
          <path d="M58 40 Q66 30 78 28" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        </g>
      );

    case 'derpy-tiger':
      return (
        <g>
          {/* Round blue tiger ears */}
          <circle cx="42" cy="40" r="16" fill="#38BDF8" stroke={OUTLINE} strokeWidth="5" />
          <circle cx="42" cy="40" r="8" fill="#BAE6FD" />
          <circle cx="118" cy="40" r="16" fill="#38BDF8" stroke={OUTLINE} strokeWidth="5" />
          <circle cx="118" cy="40" r="8" fill="#BAE6FD" />
          {/* Plump blue plush body */}
          <ellipse cx="80" cy="112" rx="38" ry="30" fill="#38BDF8" stroke={OUTLINE} strokeWidth="5.5" />
          <ellipse cx="80" cy="116" rx="22" ry="18" fill="#E0F2FE" />
          {/* Big goofy round blue tiger head */}
          <ellipse cx="80" cy="68" rx="46" ry="38" fill="#38BDF8" stroke={OUTLINE} strokeWidth="5.5" />
          {/* Dark navy tiger stripes */}
          <path d="M72 32 L80 45 L88 32" fill="#1E3A8A" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M36 66 L50 68 L38 76" fill="#1E3A8A" />
          <path d="M124 66 L110 68 L122 76" fill="#1E3A8A" />
          {/* HUGE goofy Derpy yellow eyes looking slightly silly! */}
          <circle cx="62" cy="62" r="14" fill="#FEF08A" stroke={OUTLINE} strokeWidth="4" />
          <circle cx="65" cy="60" r="5.5" fill={OUTLINE} />
          <circle cx="67" cy="58" r="2" fill="#FFFFFF" />
          <circle cx="98" cy="62" r="14" fill="#FEF08A" stroke={OUTLINE} strokeWidth="4" />
          <circle cx="95" cy="64" r="5.5" fill={OUTLINE} />
          <circle cx="97" cy="62" r="2" fill="#FFFFFF" />
          {/* Silly wide grin with tiny fangs */}
          <path d="M58 84 Q80 98 102 84" fill="#F472B6" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
          <polygon points="66,87 70,94 74,88" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2" />
          <polygon points="86,88 90,94 94,87" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2" />
          {/* Cute pink nose */}
          <ellipse cx="80" cy="77" rx="7" ry="5" fill="#F472B6" stroke={OUTLINE} strokeWidth="3" />
        </g>
      );

    case 'huntrix-ramen':
      return (
        <g>
          {/* Chopsticks sticking up */}
          <line x1="88" y1="60" x2="124" y2="18" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
          <line x1="98" y1="62" x2="136" y2="26" stroke="#D97706" strokeWidth="7" strokeLinecap="round" />
          {/* Wavy steam & noodles */}
          <path d="M44 58 Q56 40 70 54 Q84 36 102 54 Q112 46 116 58 Z" fill="#FDE047" stroke={OUTLINE} strokeWidth="4.5" strokeLinejoin="round" />
          <circle cx="64" cy="48" r="7" fill="#F472B6" stroke={OUTLINE} strokeWidth="3" />
          {/* Colorful K-Pop Ramen Cup */}
          <path d="M34 58 L126 58 L112 134 Q80 144 48 134 Z" fill="#F97316" stroke={OUTLINE} strokeWidth="5.5" strokeLinejoin="round" />
          {/* Neon pink/purple label band */}
          <path d="M39 76 L121 76 L116 114 L44 114 Z" fill="#A855F7" stroke={OUTLINE} strokeWidth="4" />
          {/* Star badge on cup */}
          <path d="M80 82 L84 91 L94 92 L86 99 L88 108 L80 103 L72 108 L74 99 L66 92 L76 91 Z" fill="#FDE047" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Rim */}
          <ellipse cx="80" cy="58" rx="48" ry="11" fill="#FFF7ED" stroke={OUTLINE} strokeWidth="4.5" />
        </g>
      );

    case 'saja-lightstick':
      return (
        <g>
          {/* Electric cyan glow */}
          <circle cx="80" cy="54" r="44" fill="#CFFAFE" opacity="0.7" />
          {/* Handle */}
          <rect x="68" y="88" width="24" height="56" rx="11" fill="#0E7490" stroke={OUTLINE} strokeWidth="5" />
          <rect x="64" y="82" width="32" height="14" rx="7" fill="#EC4899" stroke={OUTLINE} strokeWidth="4.5" />
          {/* Diamond/Crown glowing orb */}
          <path d="M46 56 L62 24 L80 34 L98 24 L114 56 L80 86 Z" fill="#06B6D4" stroke={OUTLINE} strokeWidth="5.5" strokeLinejoin="round" />
          {/* Pink heart neon core */}
          <path d="M80 70 C64 58 60 44 70 40 C76 38 80 44 80 44 C80 44 84 38 90 40 C100 44 96 58 80 70 Z" fill="#F472B6" stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" />
          {/* Shine */}
          <path d="M58 46 L66 34" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        </g>
      );

    // ==================== THE GRINCH ====================
    case 'grinch-hat':
      return (
        <g>
          {/* Peek of fuzzy bright green Grinch fur underneath! */}
          <path d="M34 114 Q48 134 64 124 Q80 138 96 124 Q112 134 126 114 Z" fill="#4ADE80" stroke={OUTLINE} strokeWidth="4.5" strokeLinejoin="round" />
          {/* Red floppy Santa hat */}
          <path d="M32 104 C36 44 76 22 114 42 C132 52 136 74 134 90 L118 82 C110 66 96 68 92 78 L126 104 Z" fill="#DC2626" stroke={OUTLINE} strokeWidth="5.5" strokeLinejoin="round" />
          {/* Fluffy white pom-pom */}
          <circle cx="132" cy="92" r="16" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="5" />
          {/* Fluffy white cuff */}
          <rect x="24" y="96" width="110" height="24" rx="12" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="5" />
          {/* Shine */}
          <path d="M52 72 Q62 52 80 48" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.5" />
        </g>
      );

    case 'max-antler':
      return (
        <g>
          {/* Single big chunky reindeer antler! */}
          <path
            d="M78 106 L78 46 M78 78 L52 54 M78 66 L108 42 M94 54 L102 28 M62 64 L54 38"
            fill="none"
            stroke={OUTLINE}
            strokeWidth="19"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M78 106 L78 46 M78 78 L52 54 M78 66 L108 42 M94 54 L102 28 M62 64 L54 38"
            fill="none"
            stroke="#C2824F"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Festive red ribbon tied around bottom */}
          <path d="M30 118 Q80 96 130 118" fill="none" stroke="#EF4444" strokeWidth="14" strokeLinecap="round" />
          <path d="M30 118 Q80 96 130 118" fill="none" stroke={OUTLINE} strokeWidth="4" strokeDasharray="0" opacity="0.3" />
          {/* Cute red bow */}
          <polygon points="80,108 56,94 56,120" fill="#EF4444" stroke={OUTLINE} strokeWidth="4.5" strokeLinejoin="round" />
          <polygon points="80,108 104,94 104,120" fill="#EF4444" stroke={OUTLINE} strokeWidth="4.5" strokeLinejoin="round" />
          <circle cx="80" cy="108" r="9" fill="#FCA5A5" stroke={OUTLINE} strokeWidth="4" />
        </g>
      );

    case 'crumpit-sleigh':
      return (
        <g>
          {/* Giant green present sack piled in back */}
          <path d="M34 78 Q26 42 54 34 Q78 28 84 56 L86 82 Z" fill="#4ADE80" stroke={OUTLINE} strokeWidth="5" strokeLinejoin="round" />
          <path d="M46 36 L60 24 L68 38" fill="#22C55E" stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round" />
          {/* Gold runners */}
          <path d="M22 126 L124 126 Q146 126 144 104" fill="none" stroke={OUTLINE} strokeWidth="13" strokeLinecap="round" />
          <path d="M22 126 L124 126 Q146 126 144 104" fill="none" stroke="#FACC15" strokeWidth="6" strokeLinecap="round" />
          <line x1="48" y1="108" x2="48" y2="124" stroke={OUTLINE} strokeWidth="6" />
          <line x1="104" y1="108" x2="104" y2="124" stroke={OUTLINE} strokeWidth="6" />
          {/* Curved red wooden sleigh body */}
          <path
            d="M24 68 Q34 112 60 112 L118 112 Q138 112 136 82 Q122 86 112 72 Q94 86 78 72 L24 68 Z"
            fill="#DC2626"
            stroke={OUTLINE}
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Gold swirl trim */}
          <path d="M46 92 Q80 100 116 92" fill="none" stroke="#FDE047" strokeWidth="5.5" strokeLinecap="round" />
        </g>
      );

    case 'grinch-heart':
      return (
        <g>
          {/* Three growing glow rings! */}
          <circle cx="80" cy="80" r="64" fill="#FEF08A" opacity="0.38" />
          <circle cx="80" cy="80" r="50" fill="#86EFAC" opacity="0.35" />
          {/* Big vibrant red glowing heart */}
          <path
            d="M80 132 C34 102 22 72 34 48 C44 28 68 30 80 48 C92 30 116 28 126 48 C138 72 126 102 80 132 Z"
            fill="#F43F5E"
            stroke={OUTLINE}
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Inner glowing mini heart */}
          <path
            d="M80 104 C60 90 54 76 60 66 C65 57 75 58 80 66 C85 58 95 57 100 66 C106 76 100 90 80 104 Z"
            fill="#FDA4AF"
            opacity="0.7"
          />
          {/* Shine */}
          <path d="M46 56 Q52 44 64 44" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
          {/* Radiating golden sparkles */}
          <path d="M24 30 L27 37 L34 40 L27 43 L24 50 L21 43 L14 40 L21 37 Z" fill="#FDE047" stroke={OUTLINE} strokeWidth="2" />
          <path d="M134 32 L137 39 L144 42 L137 45 L134 52 L131 45 L124 42 L131 39 Z" fill="#FDE047" stroke={OUTLINE} strokeWidth="2" />
        </g>
      );

    case 'stinky-onion':
      return (
        <g>
          {/* Wavy green cartoon stink lines! */}
          <path d="M44 46 Q36 32 46 22" fill="none" stroke="#84CC16" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M116 46 Q124 32 114 22" fill="none" stroke="#84CC16" strokeWidth="5.5" strokeLinecap="round" />
          {/* Green sprouts on top */}
          <path d="M80 46 Q68 20 58 18" fill="none" stroke="#4ADE80" strokeWidth="8" strokeLinecap="round" />
          <path d="M80 46 Q90 16 102 18" fill="none" stroke="#22C55E" strokeWidth="8" strokeLinecap="round" />
          <path d="M80 46 L80 16" fill="none" stroke="#84CC16" strokeWidth="7" strokeLinecap="round" />
          {/* Plump glossy purple-striped onion bulb */}
          <path
            d="M80 42 C116 48 132 76 126 106 C120 132 98 140 80 140 C62 140 40 132 34 106 C28 76 44 48 80 42 Z"
            fill="#A855F7"
            stroke={OUTLINE}
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Onion rib lines */}
          <path d="M80 44 C60 66 56 108 70 138" fill="none" stroke="#7E22CE" strokeWidth="4" />
          <path d="M80 44 C100 66 104 108 90 138" fill="none" stroke="#7E22CE" strokeWidth="4" />
          {/* Funny scrunched eyebrows & zig-zag mouth! */}
          <circle cx="64" cy="90" r="4.5" fill={OUTLINE} />
          <circle cx="96" cy="90" r="4.5" fill={OUTLINE} />
          <path d="M68 106 L74 102 L80 107 L86 102 L92 106" fill="none" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Shine */}
          <path d="M48 76 Q52 60 64 56" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
        </g>
      );

    default:
      return <circle cx="80" cy="80" r="44" fill="#F59E0B" stroke={OUTLINE} strokeWidth="5" />;
  }
};

/**
 * Pattern coat fused directly over the primary disguise body when mixing 2 items!
 * Uses SVG pattern/overlay geometry clipped to the disguise shape so every pair truly fuses!
 */
export const FusionPatternOverlay: React.FC<{
  pattern: PatternType;
  primaryColor: string;
  secondaryColor: string;
}> = ({ pattern, primaryColor, secondaryColor }) => {
  switch (pattern) {
    case 'dalmatian':
      return (
        <g opacity="0.72">
          <circle cx="52" cy="70" r="8" fill="#27272A" />
          <circle cx="96" cy="58" r="6" fill="#27272A" />
          <circle cx="110" cy="96" r="9" fill="#27272A" />
          <circle cx="66" cy="112" r="7" fill="#27272A" />
          <circle cx="42" cy="102" r="5" fill="#27272A" />
          <circle cx="84" cy="86" r="5" fill={primaryColor} />
        </g>
      );
    case 'mud-splats':
      return (
        <g opacity="0.78">
          <circle cx="48" cy="106" r="13" fill="#78350F" />
          <circle cx="66" cy="114" r="9" fill="#78350F" />
          <circle cx="106" cy="104" r="12" fill="#92400E" />
          <circle cx="92" cy="118" r="8" fill="#78350F" />
          <circle cx="58" cy="86" r="6" fill="#92400E" />
          <circle cx="114" cy="82" r="5" fill="#78350F" />
        </g>
      );
    case 'blue-tiger-stripes':
    case 'tiger-runes':
      return (
        <g opacity="0.65" stroke={secondaryColor} strokeWidth="7" strokeLinecap="round">
          <path d="M36 62 L58 70" />
          <path d="M32 88 L56 92" />
          <path d="M124 62 L102 70" />
          <path d="M128 88 L104 92" />
          <path d="M72 44 L80 58 L88 44" fill="none" />
        </g>
      );
    case 'hazard-stripes':
    case 'candy-stripes':
    case 'racing-stripes':
      return (
        <g opacity="0.55">
          <path d="M32 54 L66 126" stroke={primaryColor} strokeWidth="10" />
          <path d="M64 42 L98 126" stroke={secondaryColor} strokeWidth="10" />
          <path d="M96 42 L130 126" stroke={primaryColor} strokeWidth="10" />
        </g>
      );
    case 'glowing-hearts':
    case 'plush-hearts':
      return (
        <g opacity="0.75" fill={primaryColor}>
          <path d="M54 78 C46 72 44 64 50 62 C53 61 54 64 54 64 C54 64 55 61 58 62 C64 64 62 72 54 78 Z" />
          <path d="M106 86 C98 80 96 72 102 70 C105 69 106 72 106 72 C106 72 107 69 110 70 C116 72 114 80 106 86 Z" />
          <path d="M80 112 C72 106 70 98 76 96 C79 95 80 98 80 98 C80 98 81 95 84 96 C90 98 88 106 80 112 Z" />
        </g>
      );
    case 'neon-stars':
    case 'crown-sparkles':
    case 'pawprints':
    case 'paw-tech':
      return (
        <g opacity="0.75" fill={secondaryColor}>
          <circle cx="52" cy="72" r="6" />
          <circle cx="106" cy="68" r="7" />
          <circle cx="72" cy="108" r="6" />
          <circle cx="102" cy="108" r="5" />
          <path d="M80 54 L83 62 L91 65 L83 68 L80 76 L77 68 L69 65 L77 62 Z" fill={primaryColor} />
        </g>
      );
    case 'stink-swirls':
    case 'noodle-swirls':
      return (
        <g opacity="0.7" fill="none" stroke={secondaryColor} strokeWidth="5.5" strokeLinecap="round">
          <path d="M44 74 Q54 60 64 74 Q74 88 84 74" />
          <path d="M74 104 Q84 90 94 104 Q104 118 114 104" />
        </g>
      );
    default:
      return (
        <g opacity="0.55" fill={primaryColor}>
          <circle cx="50" cy="68" r="9" />
          <circle cx="108" cy="74" r="10" />
          <circle cx="78" cy="106" r="11" fill={secondaryColor} />
        </g>
      );
  }
};

/**
 * Floating playful aura particles around the disguised brownie!
 */
export const AuraParticles: React.FC<{ aura: AuraType; color: string }> = ({ aura, color }) => {
  switch (aura) {
    case 'siren':
      return (
        <g className="animate-pulse">
          <circle cx="34" cy="36" r="8" fill="#EF4444" opacity="0.85" />
          <circle cx="246" cy="40" r="8" fill="#3B82F6" opacity="0.85" />
          <path d="M34 22 L34 14 M22 36 L14 36" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
          <path d="M246 26 L246 18 M258 40 L266 40" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case 'mud':
      return (
        <g>
          <circle cx="38" cy="154" r="7" fill="#92400E" />
          <circle cx="242" cy="148" r="8" fill="#78350F" />
          <circle cx="254" cy="128" r="4.5" fill="#92400E" />
        </g>
      );
    case 'music':
      return (
        <g fill={color} stroke={OUTLINE} strokeWidth="2.5">
          <circle cx="34" cy="62" r="7" />
          <path d="M40 62 L40 34 L54 30 L54 56" fill="none" stroke={color} strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="244" cy="54" r="7" />
          <path d="M250 54 L250 28 L262 24" fill="none" stroke={color} strokeWidth="4.5" strokeLinecap="round" />
        </g>
      );
    case 'hearts':
      return (
        <g fill="#F43F5E" stroke={OUTLINE} strokeWidth="2.5">
          <path d="M38 56 C28 48 26 38 33 35 C36 34 38 38 38 38 C38 38 40 34 43 35 C50 38 48 48 38 56 Z" />
          <path d="M244 64 C234 56 232 46 239 43 C242 42 244 46 244 46 C244 46 246 42 249 43 C256 46 254 56 244 64 Z" />
        </g>
      );
    case 'snowflakes':
      return (
        <g stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round">
          <path d="M36 42 L36 62 M26 52 L46 52 M29 45 L43 59 M43 45 L29 59" />
          <path d="M244 44 L244 64 M234 54 L254 54 M237 47 L251 61 M251 47 L237 61" />
        </g>
      );
    case 'stink':
      return (
        <g fill="none" stroke="#84CC16" strokeWidth="5" strokeLinecap="round" opacity="0.85">
          <path d="M34 86 Q24 68 38 52 Q48 38 36 24" />
          <path d="M246 86 Q256 68 242 52 Q232 38 244 24" />
        </g>
      );
    default:
      return (
        <g>
          <path d="M36 36 L40 46 L50 50 L40 54 L36 64 L32 54 L22 50 L32 46 Z" fill="#FDE047" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M244 44 L248 54 L258 58 L248 62 L244 72 L240 62 L230 58 L240 54 Z" fill={color} stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );
  }
};
