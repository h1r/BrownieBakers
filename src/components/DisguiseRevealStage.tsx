import React, { useEffect, useRef, useState } from 'react';
import { DisguiseOutcome } from '../data/disguises';
import { BrownieTextureDef } from '../data/textures';
import { soundEngine } from '../utils/audio';
import { CakeServerKnifeArt, CakeStandArt, ClassicBrownieArt } from './art/BaseAndPropArt';
import { AuraParticles, FusionPatternOverlay, SpecialItemInner } from './art/SpecialItemArt';

const OUTLINE = '#4E2A1A';

export type RevealBeat = 'cloche' | 'inspect' | 'slicing' | 'sliced';

interface DisguiseRevealStageProps {
  disguise: DisguiseOutcome;
  texture: BrownieTextureDef;
  beat: RevealBeat;
  bites: number;
  maxBites: number;
  onLiftCloche: () => void;
  onFinishSlice: () => void;
  onChomp: () => void;
}

const BITE_CIRCLES: Array<{ cx: number; cy: number; r: number }> = [
  { cx: 186, cy: 76, r: 24 },
  { cx: 92, cy: 74, r: 24 },
  { cx: 142, cy: 62, r: 27 },
  { cx: 174, cy: 112, r: 28 },
  { cx: 104, cy: 114, r: 28 },
  { cx: 140, cy: 102, r: 46 },
];

export const DisguiseRevealStage: React.FC<DisguiseRevealStageProps> = ({
  disguise,
  texture,
  beat,
  bites,
  maxBites,
  onLiftCloche,
  onFinishSlice,
  onChomp,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastCutTickRef = useRef(0);

  const [sliceProgress, setSliceProgress] = useState(0); // 0..1 live drag-to-slice cut line
  const [knockBubble, setKnockBubble] = useState<string | null>(null);
  const [knockWobble, setKnockWobble] = useState(false);
  const [chompBurstId, setChompBurstId] = useState(0);
  const [chompWiggle, setChompWiggle] = useState(false);

  // Reset local interactive visual state when replaying or entering a fresh reveal
  useEffect(() => {
    if (beat === 'cloche' || beat === 'inspect') {
      setSliceProgress(0);
      setKnockBubble(null);
    }
  }, [beat, disguise.key]);

  // Smooth animated blade cut when triggered via the big "SLICE IT OPEN!" button
  useEffect(() => {
    if (beat !== 'slicing') return;
    const start = performance.now();
    const duration = texture.id === 'rock-brick' ? 760 : 580;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setSliceProgress(p);
      if (now - lastCutTickRef.current > 110) {
        soundEngine.playKnifeCutTick(p, texture.id);
        lastCutTickRef.current = now;
      }
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        onFinishSlice();
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [beat, onFinishSlice, texture.id]);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (beat === 'cloche') {
      onLiftCloche();
      return;
    }
    if (beat === 'inspect') {
      draggingRef.current = true;
      dragStartRef.current = { x: e.clientX, y: e.clientY };
      e.currentTarget.setPointerCapture(e.pointerId);
    } else if (beat === 'sliced' && bites < maxBites) {
      setChompBurstId((v) => v + 1);
      setChompWiggle(true);
      window.setTimeout(() => setChompWiggle(false), 260);
      onChomp();
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (beat !== 'inspect' || !draggingRef.current || !dragStartRef.current) return;
    const dy = e.clientY - dragStartRef.current.y;
    const dx = Math.abs(e.clientX - dragStartRef.current.x);
    const swipeDist = Math.max(dy, Math.hypot(dx, dy) * 0.85);
    if (swipeDist > 12) {
      const p = Math.min(1, swipeDist / 115);
      setSliceProgress(p);
      const now = performance.now();
      if (now - lastCutTickRef.current > 110) {
        soundEngine.playKnifeCutTick(p, texture.id);
        lastCutTickRef.current = now;
      }
      if (p >= 0.92) {
        draggingRef.current = false;
        dragStartRef.current = null;
        setSliceProgress(1);
        onFinishSlice();
      }
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (beat !== 'inspect' || !draggingRef.current) return;
    const start = dragStartRef.current;
    draggingRef.current = false;
    dragStartRef.current = null;

    if (start) {
      const moved = Math.hypot(e.clientX - start.x, e.clientY - start.y);
      if (moved < 14) {
        // Gentle tap = fun "KNOCK KNOCK! Is it real or brownie?!" fake-out!
        soundEngine.playKnock();
        setKnockWobble(true);
        setKnockBubble(disguise.knockQuip);
        window.setTimeout(() => setKnockWobble(false), 320);
      } else if (sliceProgress > 0.38) {
        // Forgiving partial swipe finishes cleanly for 5-year-old fingers!
        setSliceProgress(1);
        onFinishSlice();
      } else {
        setSliceProgress(0);
      }
    }
  };

  const isSliced = beat === 'sliced';
  const allEaten = isSliced && bites >= maxBites;

  const currentChompWord =
    texture.chompWords[Math.min(Math.max(0, bites - 1), texture.chompWords.length - 1)] ||
    'YUM!!';

  const textureMotionClass = !isSliced
    ? knockWobble
      ? 'scale-x-105 scale-y-95'
      : ''
    : texture.id === 'butter-slide'
    ? 'animate-butter-slide'
    : texture.id === 'eggy-omelette'
    ? 'animate-boing-bounce'
    : '';

  const renderDisguiseShell = (side: 'whole' | 'left' | 'right') => {
    const clipId =
      side === 'left'
        ? 'url(#shellLeftClip)'
        : side === 'right'
        ? 'url(#shellRightClip)'
        : undefined;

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
                <FusionPatternOverlay
                  pattern={disguise.secondaryItem.patternType}
                  primaryColor={disguise.secondaryItem.primaryColor}
                  secondaryColor={disguise.secondaryItem.secondaryColor}
                />
                <ellipse
                  cx="80"
                  cy="84"
                  rx="46"
                  ry="40"
                  fill={disguise.secondaryItem.accentColor}
                  opacity="0.12"
                />
                <g transform={secondaryTransform}>
                  <SpecialItemInner id={disguise.secondaryItem.id} />
                </g>
              </>
            )}
          </>
        ) : (
          <ClassicBrownieArt className="w-full h-full" />
        )}
      </g>
    );
  };

  const renderBrownieInterior = () => {
    const isTiny = texture.id === 'tiny-crumbly';
    const scaleY = isTiny ? 0.62 : texture.id === 'fluffy-cloud' ? 1.13 : 1;
    const translateY = isTiny ? 42 : texture.id === 'fluffy-cloud' ? -8 : 0;

    return (
      <g transform={`translate(0, ${translateY}) scale(1, ${scaleY})`}>
        {/* Deep 3D-angled left & right exposed brownie cross-section slices */}
        <path
          d="M84 58 L134 68 L134 156 L84 146 Z"
          fill={texture.crumbFill}
          stroke={OUTLINE}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M196 58 L146 68 L146 156 L196 146 Z"
          fill={texture.crumbFill}
          stroke={OUTLINE}
          strokeWidth="5"
          strokeLinejoin="round"
        />

        {/* Top glossy crust angled in 3D perspective */}
        <path
          d="M84 58 L134 68 L134 84 L84 74 Z"
          fill={texture.crustFill}
          stroke={OUTLINE}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M196 58 L146 68 L146 84 L196 74 Z"
          fill={texture.crustFill}
          stroke={OUTLINE}
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Rich center fudge ribbon following 3D slice angle */}
        <path d="M86 96 L132 105 L132 119 L86 110 Z" fill={texture.fudgeFill} />
        <path d="M194 96 L148 105 L148 119 L194 110 Z" fill={texture.fudgeFill} />

        {/* Chunks */}
        <rect x="96" y="82" width="12" height="10" rx="3" fill={texture.fudgeFill} />
        <rect x="114" y="122" width="13" height="11" rx="3" fill={texture.fudgeFill} />
        <rect x="156" y="84" width="14" height="10" rx="3" fill={texture.fudgeFill} />
        <rect x="172" y="120" width="12" height="11" rx="3" fill={texture.fudgeFill} />

        {/* Baked-in colorful specks from chosen secret fandom items */}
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

        {/* Texture-specific visual storytelling */}
        {(texture.id === 'perfect-fudgy' || texture.id === 'chewy-corner') && (
          <g>
            <path d="M126 146 Q134 166 140 166 Q146 166 154 146 Z" fill={texture.fudgeFill} stroke={OUTLINE} strokeWidth="3.5" />
            <ellipse cx="140" cy="166" rx="18" ry="6" fill={texture.fudgeFill} stroke={OUTLINE} strokeWidth="3" />
            <rect x="96" y="61" width="10" height="4" rx="2" fill="#FF6B9D" transform="rotate(-14 101 63)" />
            <rect x="116" y="63" width="10" height="4" rx="2" fill="#FDE047" transform="rotate(15 121 65)" />
            <rect x="158" y="62" width="10" height="4" rx="2" fill="#38BDF8" transform="rotate(-10 163 64)" />
            <rect x="176" y="64" width="10" height="4" rx="2" fill="#4ADE80" transform="rotate(18 181 66)" />
          </g>
        )}

        {texture.id === 'pale-blondie' && (
          <g>
            {/* Vanilla bean specks & golden cookie sheen */}
            <circle cx="104" cy="94" r="3" fill="#78350F" />
            <circle cx="122" cy="132" r="3" fill="#78350F" />
            <circle cx="164" cy="98" r="3" fill="#78350F" />
            <circle cx="182" cy="130" r="3" fill="#78350F" />
          </g>
        )}

        {texture.id === 'lava-soup' && (
          <g>
            <ellipse cx="140" cy="164" rx="78" ry="15" fill="#3B1809" stroke={OUTLINE} strokeWidth="4" />
            <path d="M98 148 Q112 174 128 164 Q140 176 156 164 Q172 174 184 148 Z" fill="#4A1F0E" />
            <circle cx="96" cy="164" r="6" fill="#7C3F1C" className="animate-ping" />
            <circle cx="182" cy="162" r="5" fill="#7C3F1C" className="animate-pulse" />
            <circle cx="140" cy="158" r="7" fill="#6D3316" />
          </g>
        )}

        {texture.id === 'rock-brick' && (
          <g stroke="#292524" strokeWidth="3.5" strokeLinecap="round" fill="none">
            <path d="M94 74 L108 92 L100 112 L114 134" />
            <path d="M184 78 L168 98 L178 118 L164 140" />
            <path d="M126 104 L112 110" />
            <path d="M140 42 L140 54 M130 48 L150 48" stroke="#FDE047" strokeWidth="4" />
          </g>
        )}

        {texture.id === 'fluffy-cloud' && (
          <g>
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
            <path d="M104 82 L107 89 L114 92 L107 95 L104 102 L101 95 L94 92 L101 89 Z" fill="#FDE047" />
            <path d="M172 86 L175 93 L182 96 L175 99 L172 106 L169 99 L162 96 L169 93 Z" fill="#38BDF8" />
            <path d="M118 124 L121 131 L128 134 L121 137 L118 144 L115 137 L108 134 L115 131 Z" fill="#F472B6" />
            <path d="M162 126 L165 133 L172 136 L165 139 L162 146 L159 139 L152 136 L159 133 Z" fill="#4ADE80" />
          </g>
        )}

        {texture.id === 'bitter-zing' && (
          <g stroke="#FDE047" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M88 46 L98 54 L90 62 L102 68" />
            <path d="M192 46 L182 54 L190 62 L178 68" />
          </g>
        )}

        {texture.id === 'butter-slide' && (
          <g>
            <ellipse cx="140" cy="164" rx="68" ry="12" fill="#FDE047" opacity="0.85" stroke={OUTLINE} strokeWidth="3.5" />
            <path d="M98 70 Q114 82 124 70" stroke="#FEF08A" strokeWidth="5" strokeLinecap="round" fill="none" />
            <path d="M156 70 Q172 82 184 70" stroke="#FEF08A" strokeWidth="5" strokeLinecap="round" fill="none" />
          </g>
        )}

        {texture.id === 'eggy-omelette' && (
          <g>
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

  const knifeY = -6 + sliceProgress * 128;

  return (
    <div
      ref={stageRef}
      className="relative flex flex-col items-center justify-center select-none cursor-pointer touch-none"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      role="button"
      tabIndex={0}
      aria-label={
        beat === 'cloche'
          ? 'Tap to lift the silver cloche!'
          : beat === 'inspect'
          ? 'Tap to knock, or drag down to slice!'
          : 'Tap to chomp the brownie!'
      }
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (beat === 'cloche') onLiftCloche();
          else if (beat === 'inspect') onFinishSlice();
          else if (beat === 'sliced' && bites < maxBites) onChomp();
        }
      }}
    >
      {/* Dramatic Golden Spotlight Cone behind the pedestal */}
      <div
        className="pointer-events-none absolute -top-10 h-64 w-72 rounded-full blur-2xl transition-opacity duration-700"
        style={{
          background:
            beat === 'cloche'
              ? 'radial-gradient(circle, rgba(255,234,138,0.55) 0%, rgba(255,234,138,0) 72%)'
              : 'radial-gradient(circle, rgba(255,244,180,0.75) 0%, rgba(255,214,102,0) 74%)',
        }}
      />

      {/* Knock-test cheeky speech bubble */}
      {beat === 'inspect' && knockBubble && (
        <div className="pointer-events-none absolute -top-3 z-30 max-w-xs rounded-2xl border-3 border-[#4E2A1A] bg-[#FFFDF7] px-3.5 py-1.5 text-center text-xs sm:text-sm font-extrabold text-[#4E2A1A] shadow-[0_4px_0_#C79A6B] animate-pop-in">
          💬 {knockBubble}
        </div>
      )}

      {/* Floating comic chomp word on bite */}
      {chompBurstId > 0 && isSliced && (
        <div
          key={chompBurstId}
          className="pointer-events-none absolute top-2 left-1/2 z-30 animate-chomp-word whitespace-nowrap text-3xl sm:text-4xl font-extrabold text-[#FFE44D] text-outline-brown"
        >
          {currentChompWord}
        </div>
      )}

      {/* Main Showcase Stage */}
      <div
        className={`relative w-[270px] sm:w-[290px] transition-transform duration-200 ${
          chompWiggle ? 'scale-95' : 'scale-100'
        }`}
      >
        <svg
          viewBox="0 0 280 198"
          className={`relative z-10 w-full h-auto -mb-14 overflow-visible transition-transform duration-200 ${textureMotionClass}`}
        >
          <defs>
            <clipPath id="shellLeftClip">
              <rect x="-40" y="-40" width="120" height="240" />
            </clipPath>
            <clipPath id="shellRightClip">
              <rect x="80" y="-40" width="120" height="240" />
            </clipPath>
            <linearGradient id="clocheSilver" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="45%" stopColor="#CBD5E1" />
              <stop offset="85%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>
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

          {/* BEAT 1: Gleaming Silver Cloche Dome! */}
          {beat === 'cloche' ? (
            <g className="animate-oven-wobble">
              {/* Top knob */}
              <circle cx="140" cy="34" r="14" fill="#FDE047" stroke={OUTLINE} strokeWidth="5" />
              <circle cx="136" cy="30" r="4" fill="#FFFFFF" opacity="0.8" />
              {/* Silver dome */}
              <path
                d="M36 162 C36 74 82 44 140 44 C198 44 244 74 244 162 Z"
                fill="url(#clocheSilver)"
                stroke={OUTLINE}
                strokeWidth="6"
                strokeLinejoin="round"
              />
              {/* Glossy vertical reflection */}
              <path
                d="M74 146 C76 96 100 68 124 62"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="10"
                strokeLinecap="round"
                opacity="0.78"
              />
              {/* Bottom metallic rim */}
              <rect x="26" y="154" width="228" height="16" rx="8" fill="#E2E8F0" stroke={OUTLINE} strokeWidth="5" />
              {/* Mystery question sparkles */}
              <text
                x="140"
                y="128"
                textAnchor="middle"
                fontSize="52"
                fontWeight="900"
                fill="#FFE44D"
                stroke={OUTLINE}
                strokeWidth="6"
                paintOrder="stroke"
              >
                ?
              </text>
            </g>
          ) : (
            <>
              {/* Floating fandom aura */}
              {disguise.primaryItem && (
                <AuraParticles
                  aura={disguise.secondaryItem?.auraType || disguise.primaryItem.auraType}
                  color={disguise.secondaryItem?.primaryColor || disguise.primaryItem.primaryColor}
                />
              )}

              {allEaten ? (
                /* Persistent joyful empty-plate crumb victory! */
                <g className="animate-pop-in">
                  <circle cx="108" cy="162" r="8" fill={texture.crumbFill} stroke={OUTLINE} strokeWidth="3" />
                  <circle cx="132" cy="168" r="6" fill={texture.fudgeFill} stroke={OUTLINE} strokeWidth="2.5" />
                  <circle cx="154" cy="160" r="9" fill={texture.crumbFill} stroke={OUTLINE} strokeWidth="3" />
                  <circle cx="174" cy="168" r="5" fill={texture.crustFill} stroke={OUTLINE} strokeWidth="2.5" />
                  <circle cx="120" cy="154" r="4" fill="#FF6B9D" />
                  <circle cx="164" cy="154" r="4" fill="#FDE047" />
                  <text
                    x="140"
                    y="124"
                    textAnchor="middle"
                    fontSize="26"
                    fontWeight="900"
                    fill="#FFE44D"
                    stroke={OUTLINE}
                    strokeWidth="5"
                    paintOrder="stroke"
                  >
                    DEVOURED! 😋
                  </text>
                </g>
              ) : !isSliced ? (
                /* BEAT 2: Solid Disguised Creation + Live Drag-to-Slice Knife! */
                <g className="animate-pop-in">
                  <g transform="translate(52, 26) scale(1.1)">
                    {renderDisguiseShell('whole')}
                  </g>

                  {/* Glowing dotted guide line */}
                  <line
                    x1="140"
                    y1="18"
                    x2="140"
                    y2="176"
                    stroke="#FFF59D"
                    strokeWidth="4.5"
                    strokeDasharray="9 8"
                    strokeLinecap="round"
                    opacity="0.9"
                  />

                  {/* Live dark chocolate cut seam trailing behind the blade as you drag! */}
                  {sliceProgress > 0.04 && (
                    <>
                      <line
                        x1="140"
                        y1="24"
                        x2="140"
                        y2={24 + sliceProgress * 145}
                        stroke={texture.fudgeFill}
                        strokeWidth="8"
                        strokeLinecap="round"
                      />
                      {/* Flying live crumbs while slicing! */}
                      <circle cx={128 - sliceProgress * 12} cy={40 + sliceProgress * 115} r="5" fill={texture.crumbFill} stroke={OUTLINE} strokeWidth="2" />
                      <circle cx={154 + sliceProgress * 10} cy={36 + sliceProgress * 110} r="4.5" fill={texture.id === 'rock-brick' ? '#FDE047' : texture.crumbFill} stroke={OUTLINE} strokeWidth="2" />
                    </>
                  )}

                  {/* Sparkly Cake Server Knife tracking live drag progress */}
                  <g
                    transform={`translate(${sliceProgress > 0.04 ? 148 : 176}, ${knifeY})`}
                    className={sliceProgress === 0 ? 'animate-knife-bob' : ''}
                  >
                    <CakeServerKnifeArt className="w-22 h-22" />
                  </g>
                </g>
              ) : (
                /* BEAT 3 & 4: Dramatic 3D Split Halves + Rich Brownie Cross-Section + Chomp Mask! */
                <g mask="url(#chompBiteMask)">
                  {/* Left shell tucked seamlessly onto the left outer edge of the fudge slice */}
                  <g
                    transform="translate(18, 22) rotate(-5 80 120) scale(0.98)"
                    className="transition-all duration-700 ease-out"
                  >
                    {renderDisguiseShell('left')}
                  </g>

                  {/* Right shell tucked seamlessly onto the right outer edge of the fudge slice */}
                  <g
                    transform="translate(106, 22) rotate(5 80 120) scale(0.98)"
                    className="transition-all duration-700 ease-out"
                  >
                    {renderDisguiseShell('right')}
                  </g>

                  {/* Exposed 3D layered chocolate brownie interior right between the parted shells! */}
                  {renderBrownieInterior()}

                  {bites > 0 && (
                    <g fill={texture.crumbFill} stroke={OUTLINE} strokeWidth="2.5">
                      <circle cx="216" cy="72" r="6" />
                      <circle cx="228" cy="92" r="4.5" />
                      <circle cx="62" cy="84" r="5" />
                    </g>
                  )}
                </g>
              )}
            </>
          )}
        </svg>

        {/* Scalloped Cake Stand */}
        <CakeStandArt className="w-full h-auto relative z-0" />
      </div>

      {/* Tactile Prompt under the stand */}
      {beat === 'cloche' && (
        <div className="mt-1 inline-flex items-center gap-2 rounded-full bg-[#FFE08A] border-[3px] border-[#4E2A1A] px-5 py-1.5 text-base font-black text-[#4E2A1A] shadow-[0_4px_0_#B85D0E] animate-bounce">
          🥁 Tap the Silver Dome to Reveal!
        </div>
      )}
      {beat === 'inspect' && (
        <div className="mt-1 inline-flex items-center gap-2 rounded-full bg-[#FFFDF7] border-[3px] border-[#4E2A1A] px-4 py-1 text-xs sm:text-sm font-extrabold text-[#4E2A1A] shadow-[0_4px_0_#C79A6B]">
          👆 Tap to Knock • 👇 Drag Down to Slice!
        </div>
      )}
    </div>
  );
};
