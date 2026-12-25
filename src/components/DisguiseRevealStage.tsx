import React, { useRef, useState } from 'react';
import { DisguiseOutcome } from '../data/disguises';
import { BrownieTextureDef } from '../data/textures';
import { CakeServerKnifeArt, CakeStandArt, ClassicBrownieArt } from './art/BaseAndPropArt';
import { AuraParticles, FusionPatternOverlay, SpecialItemInner } from './art/SpecialItemArt';

const OUTLINE = '#4E2A1A';

interface DisguiseRevealStageProps {
  disguise: DisguiseOutcome;
  texture: BrownieTextureDef;
  isSliced: boolean;
  bites: number;
  maxBites: number;
  onSlice: () => void;
  onChomp: () => void;
}

const BITE_CIRCLES: Array<{ cx: number; cy: number; r: number }> = [
  { cx: 186, cy: 76, r: 24 },
  { cx: 92, cy: 74, r: 24 },
  { cx: 142, cy: 62, r: 27 },
  { cx: 174, cy: 112, r: 28 },
  { cx: 104, cy: 114, r: 28 },
  { cx: 140, cy: 102, r: 44 },
];

export const DisguiseRevealStage: React.FC<DisguiseRevealStageProps> = ({
  disguise,
  texture,
  isSliced,
  bites,
  maxBites,
  onSlice,
  onChomp,
}) => {
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const [chompBurstId, setChompBurstId] = useState(0);
  const [wiggle, setWiggle] = useState(false);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isSliced && dragStartRef.current) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      if (Math.hypot(dx, dy) > 26) {
        dragStartRef.current = null;
        onSlice();
      }
    }
  };

  const handleClick = () => {
    if (!isSliced) {
      onSlice();
    } else if (bites < maxBites) {
      setChompBurstId((v) => v + 1);
      setWiggle(true);
      window.setTimeout(() => setWiggle(false), 260);
      onChomp();
    }
  };

  const allEaten = isSliced && bites >= maxBites;

  // Dynamic texture animation class after slicing!
  const textureMotionClass = !isSliced
    ? 'animate-float-slow'
    : texture.id === 'butter-slide'
    ? 'animate-butter-slide'
    : texture.id === 'eggy-omelette'
    ? 'animate-boing-bounce'
    : '';

  const renderDisguiseShell = (side: 'whole' | 'left' | 'right') => {
    const clipId = side === 'left' ? 'url(#shellLeftClip)' : side === 'right' ? 'url(#shellRightClip)' : undefined;

    // Position the secondary topper/accessory cleanly based on its attachMode
    const secondaryTransform = (() => {
      if (!disguise.secondaryItem) return '';
      switch (disguise.secondaryItem.attachMode) {
        case 'top':
          return 'translate(34, -22) scale(0.56)';
        case 'front':
          return 'translate(36, 36) scale(0.55)';
        case 'side':
          return 'translate(76, 30) scale(0.52) rotate(12 80 80)';
      }
    })();

    return (
      <g clipPath={clipId}>
        {disguise.primaryItem ? (
          <>
            <SpecialItemInner id={disguise.primaryItem.id} />
            {disguise.secondaryItem && (
              <>
                {/* Pattern fusion coat directly onto the primary disguised object! */}
                <FusionPatternOverlay
                  pattern={disguise.secondaryItem.patternType}
                  primaryColor={disguise.secondaryItem.primaryColor}
                  secondaryColor={disguise.secondaryItem.secondaryColor}
                />
                {/* Glossy fondant highlight glaze tint */}
                <ellipse
                  cx="80"
                  cy="84"
                  rx="46"
                  ry="40"
                  fill={disguise.secondaryItem.accentColor}
                  opacity="0.12"
                />
                {/* Physical fused topper / side prop from Item B! */}
                <g transform={secondaryTransform}>
                  <SpecialItemInner id={disguise.secondaryItem.id} />
                </g>
              </>
            )}
          </>
        ) : (
          <g>
            {/* Classic Brownie */}
            <ClassicBrownieArt className="w-full h-full" />
          </g>
        )}
      </g>
    );
  };

  // Rich procedural chocolate brownie cross-section tailored to all 10 textures!
  const renderBrownieInterior = () => {
    const isTiny = texture.id === 'tiny-crumbly';
    const scaleY = isTiny ? 0.62 : texture.id === 'fluffy-cloud' ? 1.14 : 1;
    const translateY = isTiny ? 42 : texture.id === 'fluffy-cloud' ? -8 : 0;

    return (
      <g transform={`translate(0, ${translateY}) scale(1, ${scaleY})`}>
        {/* Left & Right exposed fudgy brownie cross-section blocks! */}
        {/* Left slice inner face */}
        <path
          d="M84 62 Q112 54 134 62 L134 152 Q110 158 84 150 Z"
          fill={texture.crumbFill}
          stroke={OUTLINE}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* Right slice inner face */}
        <path
          d="M146 62 Q170 54 196 62 L196 150 Q170 158 146 152 Z"
          fill={texture.crumbFill}
          stroke={OUTLINE}
          strokeWidth="5"
          strokeLinejoin="round"
        />

        {/* Top glossy crust layer */}
        <path
          d="M84 62 Q110 52 134 62 L134 78 Q110 74 84 78 Z"
          fill={texture.crustFill}
          stroke={OUTLINE}
          strokeWidth="4"
        />
        <path
          d="M146 62 Q170 52 196 62 L196 78 Q170 74 146 78 Z"
          fill={texture.crustFill}
          stroke={OUTLINE}
          strokeWidth="4"
        />

        {/* Gooey middle fudge ribbon */}
        <path
          d="M86 98 Q110 92 132 100 L132 114 Q110 108 86 114 Z"
          fill={texture.fudgeFill}
        />
        <path
          d="M148 98 Q172 92 194 100 L194 114 Q172 108 148 114 Z"
          fill={texture.fudgeFill}
        />

        {/* Melted chocolate chunks & mix-in confetti specks inside the brownie! */}
        <rect x="96" y="82" width="12" height="10" rx="3" fill={texture.fudgeFill} />
        <rect x="114" y="122" width="13" height="11" rx="3" fill={texture.fudgeFill} />
        <rect x="156" y="84" width="14" height="10" rx="3" fill={texture.fudgeFill} />
        <rect x="172" y="120" width="12" height="11" rx="3" fill={texture.fudgeFill} />

        {/* Colorful melted bits from chosen special fandom items! */}
        {disguise.primaryItem && (
          <g>
            <circle cx="106" cy="128" r="5" fill={disguise.primaryItem.crumbColor} stroke={OUTLINE} strokeWidth="2" />
            <circle cx="164" cy="134" r="5" fill={disguise.primaryItem.crumbColor} stroke={OUTLINE} strokeWidth="2" />
            <circle cx="182" cy="92" r="4.5" fill={disguise.primaryItem.crumbColor} stroke={OUTLINE} strokeWidth="2" />
          </g>
        )}
        {disguise.secondaryItem && (
          <g>
            <circle cx="122" cy="88" r="5" fill={disguise.secondaryItem.crumbColor} stroke={OUTLINE} strokeWidth="2" />
            <circle cx="156" cy="116" r="5" fill={disguise.secondaryItem.crumbColor} stroke={OUTLINE} strokeWidth="2" />
            <circle cx="96" cy="138" r="4" fill={disguise.secondaryItem.crumbColor} stroke={OUTLINE} strokeWidth="2" />
          </g>
        )}

        {/* ===== TEXTURE-SPECIFIC VISUAL PHYSICS! ===== */}
        {(texture.id === 'perfect-fudgy' || texture.id === 'chewy-corner') && (
          <g>
            {/* Oozing fudge drips onto the cake stand */}
            <path
              d="M126 146 Q134 166 140 166 Q146 166 154 146 Z"
              fill={texture.fudgeFill}
              stroke={OUTLINE}
              strokeWidth="3.5"
            />
            <ellipse cx="140" cy="166" rx="18" ry="6" fill={texture.fudgeFill} stroke={OUTLINE} strokeWidth="3" />
            {/* Rainbow sprinkles on top */}
            <rect x="96" y="61" width="10" height="4" rx="2" fill="#FF6B9D" transform="rotate(-14 101 63)" />
            <rect x="116" y="63" width="10" height="4" rx="2" fill="#FDE047" transform="rotate(15 121 65)" />
            <rect x="158" y="62" width="10" height="4" rx="2" fill="#38BDF8" transform="rotate(-10 163 64)" />
            <rect x="176" y="64" width="10" height="4" rx="2" fill="#4ADE80" transform="rotate(18 181 66)" />
          </g>
        )}

        {texture.id === 'lava-soup' && (
          <g>
            {/* Giant molten chocolate lava puddle! */}
            <ellipse cx="140" cy="164" rx="76" ry="15" fill="#3B1809" stroke={OUTLINE} strokeWidth="4" />
            <path d="M98 148 Q112 174 128 164 Q140 176 156 164 Q172 174 184 148 Z" fill="#4A1F0E" />
            {/* Bubbling lava blobs */}
            <circle cx="96" cy="164" r="6" fill="#7C3F1C" className="animate-ping" />
            <circle cx="182" cy="162" r="5" fill="#7C3F1C" className="animate-pulse" />
            <circle cx="140" cy="158" r="7" fill="#6D3316" />
          </g>
        )}

        {texture.id === 'rock-brick' && (
          <g stroke="#292524" strokeWidth="3.5" strokeLinecap="round" fill="none">
            {/* Hard rocky jagged cracks */}
            <path d="M94 74 L108 92 L100 112 L114 134" />
            <path d="M184 78 L168 98 L178 118 L164 140" />
            <path d="M126 104 L112 110" />
            {/* Metallic clink sparks */}
            <path d="M140 34 L140 46 M130 40 L150 40" stroke="#FDE047" strokeWidth="4" />
          </g>
        )}

        {texture.id === 'fluffy-cloud' && (
          <g>
            {/* Airy sponge holes & cotton cloud puffs nestled right on the crust */}
            <circle cx="102" cy="86" r="5" fill="#C49A7C" />
            <circle cx="120" cy="112" r="6" fill="#C49A7C" />
            <circle cx="164" cy="92" r="6" fill="#C49A7C" />
            <circle cx="180" cy="122" r="5" fill="#C49A7C" />
            <circle cx="108" cy="60" r="10" fill="#FFFFFF" opacity="0.88" stroke={OUTLINE} strokeWidth="2.5" />
            <circle cx="122" cy="56" r="12" fill="#FFFFFF" opacity="0.92" stroke={OUTLINE} strokeWidth="2.5" />
            <circle cx="166" cy="58" r="11" fill="#FFFFFF" opacity="0.88" stroke={OUTLINE} strokeWidth="2.5" />
          </g>
        )}

        {texture.id === 'sugar-bomb' && (
          <g>
            {/* Glittering rainbow sugar crystals */}
            <path d="M104 82 L107 89 L114 92 L107 95 L104 102 L101 95 L94 92 L101 89 Z" fill="#FDE047" />
            <path d="M172 86 L175 93 L182 96 L175 99 L172 106 L169 99 L162 96 L169 93 Z" fill="#38BDF8" />
            <path d="M118 124 L121 131 L128 134 L121 137 L118 144 L115 137 L108 134 L115 131 Z" fill="#F472B6" />
            <path d="M162 126 L165 133 L172 136 L165 139 L162 146 L159 139 L152 136 L159 133 Z" fill="#4ADE80" />
          </g>
        )}

        {texture.id === 'bitter-zing' && (
          <g stroke="#FDE047" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Sour/bitter lightning zaps! */}
            <path d="M88 46 L98 54 L90 62 L102 68" />
            <path d="M192 46 L182 54 L190 62 L178 68" />
          </g>
        )}

        {texture.id === 'butter-slide' && (
          <g>
            {/* Golden sliding butter sheen puddles */}
            <ellipse cx="140" cy="164" rx="68" ry="12" fill="#FDE047" opacity="0.85" stroke={OUTLINE} strokeWidth="3.5" />
            <path d="M98 70 Q114 82 124 70" stroke="#FEF08A" strokeWidth="5" strokeLinecap="round" fill="none" />
            <path d="M156 70 Q172 82 184 70" stroke="#FEF08A" strokeWidth="5" strokeLinecap="round" fill="none" />
          </g>
        )}

        {texture.id === 'eggy-omelette' && (
          <g>
            {/* Sunny yellow omelet swirl waves */}
            <path d="M90 88 Q112 78 130 92" stroke="#FEF08A" strokeWidth="7" strokeLinecap="round" fill="none" />
            <path d="M150 92 Q170 78 190 88" stroke="#FEF08A" strokeWidth="7" strokeLinecap="round" fill="none" />
            <circle cx="114" cy="126" r="8" fill="#FDE047" opacity="0.7" />
            <circle cx="168" cy="124" r="8" fill="#FDE047" opacity="0.7" />
          </g>
        )}

        {texture.id === 'tiny-crumbly' && (
          <g fill="#7C3F1C" stroke={OUTLINE} strokeWidth="2">
            <circle cx="72" cy="158" r="5" />
            <circle cx="88" cy="166" r="4" />
            <circle cx="196" cy="162" r="5.5" />
            <circle cx="210" cy="154" r="4" />
            <circle cx="140" cy="164" r="6" />
          </g>
        )}
      </g>
    );
  };

  return (
    <div
      className="relative flex flex-col items-center justify-center select-none cursor-pointer touch-none"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label={isSliced ? 'Tap to chomp the brownie!' : 'Swipe or tap to slice the disguised brownie!'}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      {/* Floating comic chomp word on bite! */}
      {chompBurstId > 0 && isSliced && (
        <div
          key={chompBurstId}
          className="pointer-events-none absolute top-2 left-1/2 z-30 animate-chomp-word text-3xl sm:text-4xl font-extrabold text-[#FFE44D] text-outline-brown"
        >
          {allEaten ? 'ALL GONE!!' : texture.chompWord}
        </div>
      )}

      {/* Main SVG Stage — compact enough for 800px desktop fold AND mobile! */}
      <div className={`relative w-[265px] sm:w-[278px] transition-transform duration-200 ${wiggle ? 'scale-95' : 'scale-100'}`}>
        {/* Disguised Brownie + Slice Physics SVG seated solidly on the doily */}
        <svg viewBox="0 0 280 198" className={`relative z-10 w-full h-auto -mb-14 overflow-visible ${textureMotionClass}`}>
          <defs>
            {/* Left & Right clean slice clip paths in 0..160 item coordinate space */}
            <clipPath id="shellLeftClip">
              <rect x="-40" y="-40" width="120" height="240" />
            </clipPath>
            <clipPath id="shellRightClip">
              <rect x="80" y="-40" width="120" height="240" />
            </clipPath>

            {/* Real cartoon bite-mark cutout mask! */}
            <mask id="chompBiteMask">
              <rect x="0" y="0" width="280" height="210" fill="white" />
              {BITE_CIRCLES.slice(0, bites).map((b, idx) => (
                <g key={idx}>
                  <circle cx={b.cx} cy={b.cy} r={b.r} fill="black" />
                  <circle cx={b.cx - b.r * 0.45} cy={b.cy - b.r * 0.35} r={b.r * 0.55} fill="black" />
                  <circle cx={b.cx + b.r * 0.45} cy={b.cy - b.r * 0.35} r={b.r * 0.55} fill="black" />
                </g>
              ))}
            </mask>
          </defs>

          {/* Floating aura particles from chosen fandom items */}
          {disguise.primaryItem && (
            <AuraParticles
              aura={disguise.secondaryItem?.auraType || disguise.primaryItem.auraType}
              color={disguise.secondaryItem?.primaryColor || disguise.primaryItem.primaryColor}
            />
          )}

          {allEaten ? (
            /* Hilarious crumb pile when completely chomped! */
            <g className="animate-pop-in">
              <circle cx="110" cy="162" r="8" fill={texture.crumbFill} stroke={OUTLINE} strokeWidth="3" />
              <circle cx="132" cy="168" r="6" fill={texture.fudgeFill} stroke={OUTLINE} strokeWidth="2.5" />
              <circle cx="154" cy="160" r="9" fill={texture.crumbFill} stroke={OUTLINE} strokeWidth="3" />
              <circle cx="172" cy="168" r="5" fill={texture.crustFill} stroke={OUTLINE} strokeWidth="2.5" />
              <circle cx="122" cy="154" r="4" fill="#FF6B9D" />
              <circle cx="164" cy="154" r="4" fill="#FDE047" />
              <text
                x="140"
                y="124"
                textAnchor="middle"
                fontSize="26"
                fontWeight="800"
                fill="#FFE44D"
                stroke={OUTLINE}
                strokeWidth="5"
                paintOrder="stroke"
              >
                ALL GONE! 😋
              </text>
            </g>
          ) : !isSliced ? (
            /* UN-SLICED SOLID DISGUISED OBJECT ("Is It Cake?!") */
            <g>
              <g transform="translate(52, 26) scale(1.1)">
                {renderDisguiseShell('whole')}
              </g>
              {/* Animated glowing dashed SLICE LINE */}
              <line
                x1="140"
                y1="16"
                x2="140"
                y2="178"
                stroke="#FFF59D"
                strokeWidth="5"
                strokeDasharray="10 9"
                strokeLinecap="round"
                opacity="0.95"
              />
              {/* Bobbing Sparkly Cake Server Knife positioned cleanly off the upper-right edge */}
              <g transform="translate(176, -8)" className="animate-knife-bob">
                <CakeServerKnifeArt className="w-22 h-22" />
              </g>
            </g>
          ) : (
            /* SLICED OPEN — REVEALING GOOEY CHOCOLATE BROWNIE INSIDE! */
            <g mask="url(#chompBiteMask)">
              {/* Exposed layered chocolate brownie interior */}
              {renderBrownieInterior()}

              {/* Left split shell leaning outward, seated right on the doily */}
              <g
                transform="translate(8, 30) rotate(-12 80 120) scale(0.95)"
                className="transition-all duration-500"
              >
                {renderDisguiseShell('left')}
              </g>

              {/* Right split shell leaning outward, seated right on the doily */}
              <g
                transform="translate(120, 30) rotate(12 80 120) scale(0.95)"
                className="transition-all duration-500"
              >
                {renderDisguiseShell('right')}
              </g>

              {/* Cute flying crumbs after chomping */}
              {bites > 0 && (
                <g fill={texture.crumbFill} stroke={OUTLINE} strokeWidth="2.5">
                  <circle cx="216" cy="72" r="6" />
                  <circle cx="228" cy="92" r="4.5" />
                  <circle cx="62" cy="84" r="5" />
                </g>
              )}
            </g>
          )}
        </svg>

        {/* Fancy Pastel Scalloped Cake Stand underneath */}
        <CakeStandArt className="w-full h-auto relative z-0" />
      </div>

      {/* Tactile prompt badge right under the stand */}
      {!isSliced && (
        <div className="mt-0.5 inline-flex items-center gap-2 rounded-full bg-[#FFFDF7] border-[3px] border-[#4E2A1A] px-4 py-1 text-sm sm:text-base font-extrabold text-[#4E2A1A] shadow-[0_4px_0_#C79A6B] animate-bounce">
          ✨ Swipe or Tap to SLICE! 🔪
        </div>
      )}
    </div>
  );
};
