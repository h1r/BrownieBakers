import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BaseRecipe, SPECIAL_ITEM_MAP } from '../data/ingredients';
import { getBatterVisuals } from '../data/textures';
import { soundEngine } from '../utils/audio';
import { SpecialItemArt } from './art/SpecialItemArt';

interface FluidMixingBowlProps {
  recipe: BaseRecipe;
  selectedMixins: string[];
  onReadyToBake: () => void;
}

interface IngredientBlob {
  kind: 'egg' | 'flour' | 'cocoa' | 'butter' | 'sugar';
  angle: number;
  radius: number;
  size: number;
  stretch: number;
}

interface SplashParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  life: number;
}

const SIZE = 276;
const CX = SIZE / 2;
const CY = SIZE / 2;
const BOWL_R = 104;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function lerpColor(a: string, b: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  const r = Math.round(r1 + (r2 - r1) * t);
  const g = Math.round(g1 + (g2 - g1) * t);
  const bl = Math.round(b1 + (b2 - b1) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

export const FluidMixingBowl: React.FC<FluidMixingBowlProps> = ({
  recipe,
  selectedMixins,
  onReadyToBake,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const batter = useMemo(() => getBatterVisuals(recipe), [recipe]);

  // Interactive physics refs (updated at 60fps without React re-render jank!)
  const progressRef = useRef(0);
  const vortexAngleRef = useRef(0);
  const angularVelRef = useRef(0);
  const spoonPosRef = useRef({ x: CX + 34, y: CY - 16, active: false });
  const prevPointerAngleRef = useRef<number | null>(null);
  const particlesRef = useRef<SplashParticle[]>([]);
  const lastSoundRef = useRef(0);
  const milestoneRef = useRef(0);

  const [progressUI, setProgressUI] = useState(0);
  const [mixinOrbit, setMixinOrbit] = useState(0);

  // Build visible unmixed ingredient blobs inside the bowl from the player's EXACT scoops!
  const blobsRef = useRef<IngredientBlob[]>([]);
  useEffect(() => {
    const list: IngredientBlob[] = [];
    const add = (kind: IngredientBlob['kind'], count: number, baseAngle: number, radiusBase: number, size: number) => {
      for (let i = 0; i < count; i++) {
        list.push({
          kind,
          angle: baseAngle + i * 0.72 + (i % 2) * 0.2,
          radius: radiusBase + (i % 2) * 16,
          size,
          stretch: 0,
        });
      }
    };
    add('flour', recipe.flour, 0.2, 46, 23);
    add('cocoa', recipe.cocoa, 1.5, 42, 22);
    add('egg', recipe.eggs, 2.8, 48, 19);
    add('butter', recipe.butter, 4.1, 46, 17);
    add('sugar', recipe.sugar, 5.2, 52, 16);
    blobsRef.current = list;
  }, [recipe]);

  const spawnSplashes = (x: number, y: number, count: number) => {
    const palette =
      batter.consistency === 'thick'
        ? ['#FFFDF7', '#E6D5B8', batter.color]
        : batter.consistency === 'runny'
        ? [batter.color, batter.swirlColor, '#FACC15']
        : [batter.color, batter.swirlColor, '#FDE047'];

    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 1.6 + Math.random() * 3.4;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        r: 3 + Math.random() * 5.5,
        color: palette[i % palette.length],
        life: 1,
      });
    }
  };

  const applyStirEnergy = (deltaRad: number, px: number, py: number) => {
    // Resistance reflects actual recipe consistency!
    const dragFactor =
      batter.consistency === 'thick' ? 0.76 : batter.consistency === 'runny' ? 1.2 : 1.0;

    angularVelRef.current = Math.max(
      -0.38,
      Math.min(0.38, angularVelRef.current + deltaRad * 0.42 * dragFactor)
    );

    const energy = Math.abs(deltaRad) * 6.8 * dragFactor;
    const next = Math.min(100, progressRef.current + energy);
    progressRef.current = next;

    const now = performance.now();
    if (now - lastSoundRef.current > 125 && Math.abs(deltaRad) > 0.06) {
      soundEngine.playStirSwish(
        Math.abs(deltaRad) * 4,
        batter.consistency === 'empty' ? 'just-right' : batter.consistency
      );
      lastSoundRef.current = now;
      spawnSplashes(px, py, batter.consistency === 'thick' ? 4 : 3);
    }

    // Milestone chimes at 25%, 55%, 85%, 100%!
    const stage = next >= 100 ? 4 : next >= 85 ? 3 : next >= 55 ? 2 : next >= 25 ? 1 : 0;
    if (stage > milestoneRef.current) {
      milestoneRef.current = stage;
      soundEngine.playStirMilestone(stage - 1);
      spawnSplashes(CX, CY, 10);
    }

    setProgressUI(Math.round(next));
  };

  // Main 60fps fluid-swirl canvas animation loop
  useEffect(() => {
    let rafId = 0;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const render = () => {
      // Smooth angular momentum decay
      const damping = batter.consistency === 'thick' ? 0.88 : 0.93;
      angularVelRef.current *= damping;
      vortexAngleRef.current += angularVelRef.current;
      const mix = progressRef.current / 100;

      if (Math.abs(angularVelRef.current) > 0.004) {
        setMixinOrbit(vortexAngleRef.current);
      }

      ctx.clearRect(0, 0, SIZE, SIZE);

      // 1. Outer mint polka-dot ceramic bowl rim (top-down view!)
      ctx.save();
      ctx.beginPath();
      ctx.arc(CX, CY, BOWL_R + 22, 0, Math.PI * 2);
      const rimGrad = ctx.createRadialGradient(CX - 28, CY - 28, 30, CX, CY, BOWL_R + 22);
      rimGrad.addColorStop(0, '#B2EBE0');
      rimGrad.addColorStop(0.75, '#77CBB9');
      rimGrad.addColorStop(1, '#54A795');
      ctx.fillStyle = rimGrad;
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#4E2A1A';
      ctx.stroke();

      // Cute polka dots around the ceramic rim
      const dotColors = ['#FF9EC6', '#FFE07D', '#C8B6FF', '#FF9EC6', '#FFE07D', '#C8B6FF'];
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(CX + Math.cos(a) * (BOWL_R + 11), CY + Math.sin(a) * (BOWL_R + 11), 5.5, 0, Math.PI * 2);
        ctx.fillStyle = dotColors[i % dotColors.length];
        ctx.fill();
      }

      // Inner ceramic lip
      ctx.beginPath();
      ctx.arc(CX, CY, BOWL_R + 3, 0, Math.PI * 2);
      ctx.fillStyle = '#E6F9F4';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#4E2A1A';
      ctx.stroke();

      // 2. Clip inside bowl cavity for batter physics!
      ctx.beginPath();
      ctx.arc(CX, CY, BOWL_R, 0, Math.PI * 2);
      ctx.clip();

      // Base background transitions from cream/empty bowl to rich blended batter color!
      const baseBg =
        batter.total === 0
          ? '#F6EFE2'
          : lerpColor('#F3E6D0', batter.color, Math.min(1, 0.18 + mix * 0.85));
      ctx.fillStyle = baseBg;
      ctx.fillRect(0, 0, SIZE, SIZE);

      // 3. Fluid marbling spiral ribbons as you mix!
      if (batter.total > 0) {
        const ribbonCount = 5;
        for (let r = 0; r < ribbonCount; r++) {
          ctx.save();
          ctx.translate(CX, CY);
          ctx.rotate(vortexAngleRef.current * (1 + r * 0.12) + (r * Math.PI * 2) / ribbonCount);
          ctx.beginPath();
          for (let t = 0; t <= 1; t += 0.04) {
            const spiralAngle = t * (2.6 + mix * 4.2);
            const rad = t * (BOWL_R - 8);
            const px = Math.cos(spiralAngle) * rad;
            const py = Math.sin(spiralAngle) * rad;
            if (t === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.strokeStyle =
            r % 2 === 0
              ? lerpColor('#FFF5E0', batter.swirlColor, mix)
              : lerpColor('#7C3F1C', batter.color, mix);
          ctx.lineWidth = 14 - mix * 5;
          ctx.lineCap = 'round';
          ctx.globalAlpha = 0.22 + Math.min(0.6, mix * 0.7);
          ctx.stroke();
          ctx.restore();
        }
      }

      // 4. Individual unmixed ingredient blobs that physically smear & dissolve into the swirl!
      for (const blob of blobsRef.current) {
        const currentAngle = blob.angle + vortexAngleRef.current * (1.15 - blob.radius / 180);
        const pullIn = blob.radius * (1 - mix * 0.35);
        const bx = CX + Math.cos(currentAngle) * pullIn;
        const by = CY + Math.sin(currentAngle) * pullIn;
        const fade = Math.max(0, 1 - mix * 1.15);

        if (fade <= 0.03) continue;

        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(currentAngle + Math.PI / 2);
        ctx.globalAlpha = fade;

        // Smear elongation grows as you stir!
        const stretchX = 1 + mix * 2.4;
        const squashY = Math.max(0.35, 1 - mix * 0.45);
        ctx.scale(stretchX, squashY);

        if (blob.kind === 'egg') {
          // Egg white + sunny yolk
          ctx.beginPath();
          ctx.arc(0, 0, blob.size * 1.15, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 253, 245, 0.82)';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(2, -1, blob.size * 0.65, 0, Math.PI * 2);
          ctx.fillStyle = '#F59E0B';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(-2, -4, blob.size * 0.22, 0, Math.PI * 2);
          ctx.fillStyle = '#FEF3C7';
          ctx.fill();
        } else if (blob.kind === 'flour') {
          ctx.beginPath();
          ctx.arc(0, 0, blob.size, 0, Math.PI * 2);
          ctx.arc(blob.size * 0.45, 4, blob.size * 0.65, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
        } else if (blob.kind === 'cocoa') {
          ctx.beginPath();
          ctx.arc(0, 0, blob.size, 0, Math.PI * 2);
          ctx.fillStyle = '#5C280E';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(-4, -3, blob.size * 0.45, 0, Math.PI * 2);
          ctx.fillStyle = '#7C3F1C';
          ctx.fill();
        } else if (blob.kind === 'butter') {
          ctx.fillStyle = '#FDE047';
          ctx.strokeStyle = '#CA8A04';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(-blob.size * 0.7, -blob.size * 0.55, blob.size * 1.4, blob.size * 1.1, 5);
          ctx.fill();
          ctx.stroke();
        } else if (blob.kind === 'sugar') {
          for (let s = 0; s < 5; s++) {
            const sa = (s / 5) * Math.PI * 2;
            ctx.fillStyle = s % 2 === 0 ? '#FFFFFF' : '#FBCFE8';
            ctx.fillRect(Math.cos(sa) * 7 - 3, Math.sin(sa) * 7 - 3, 6, 6);
          }
        }
        ctx.restore();
      }

      // 5. Glossy batter sheen & sugar sparkles on top!
      if (batter.total > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(CX - 34, CY - 34, 26, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${0.08 + mix * 0.14})`;
        ctx.fill();

        if (recipe.sugar > 0) {
          for (let i = 0; i < recipe.sugar * 4; i++) {
            const a = vortexAngleRef.current * 0.9 + i * 1.3;
            const r = 22 + ((i * 19) % 68);
            const sx = CX + Math.cos(a) * r;
            const sy = CY + Math.sin(a) * r;
            ctx.fillStyle = i % 2 === 0 ? '#FFF59D' : '#FFFFFF';
            ctx.beginPath();
            ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      ctx.restore(); // End bowl clip!

      // 6. Flying splash particles (can fly outside the bowl rim!)
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.life -= 0.032;
        if (p.life <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = '#4E2A1A';
        ctx.stroke();
        ctx.restore();
      }

      // 7. Interactive Wooden Spoon that follows your finger/mouse around the bowl!
      const sp = spoonPosRef.current;
      const sx = sp.active
        ? sp.x
        : CX + Math.cos(vortexAngleRef.current * 1.3 - 0.5) * 44;
      const sy = sp.active
        ? sp.y
        : CY + Math.sin(vortexAngleRef.current * 1.3 - 0.5) * 44;
      const handleAngle = Math.atan2(sy - CY, sx - CX);

      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(handleAngle + 0.35);

      // Spoon head dipped in batter
      ctx.beginPath();
      ctx.ellipse(0, 0, 17, 13, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#C98445';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#4E2A1A';
      ctx.stroke();

      if (batter.total > 0) {
        ctx.beginPath();
        ctx.ellipse(-2, 0, 11, 8, 0, 0, Math.PI * 2);
        ctx.fillStyle = batter.color;
        ctx.fill();
      }

      // Wooden handle extending out of the bowl
      ctx.beginPath();
      ctx.roundRect(12, -7, 82, 14, 7);
      const handleGrad = ctx.createLinearGradient(12, -7, 12, 7);
      handleGrad.addColorStop(0, '#F0BE82');
      handleGrad.addColorStop(1, '#B87338');
      ctx.fillStyle = handleGrad;
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#4E2A1A';
      ctx.stroke();
      ctx.restore();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [batter, recipe.sugar]);

  const getLocalCoords = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = SIZE / rect.width;
    const scaleY = SIZE / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const clampInsideBowl = (x: number, y: number) => {
    const dx = x - CX;
    const dy = y - CY;
    const dist = Math.hypot(dx, dy);
    const maxR = BOWL_R - 18;
    if (dist <= maxR) return { x, y };
    return { x: CX + (dx / dist) * maxR, y: CY + (dy / dist) * maxR };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const { x, y } = getLocalCoords(e);
    const clamped = clampInsideBowl(x, y);
    spoonPosRef.current = { ...clamped, active: true };
    prevPointerAngleRef.current = Math.atan2(y - CY, x - CX);
    // Tap-friendly boost so even little kids tapping the bowl stir it joyfully!
    applyStirEnergy(0.75, clamped.x, clamped.y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!spoonPosRef.current.active) return;
    const { x, y } = getLocalCoords(e);
    const clamped = clampInsideBowl(x, y);
    spoonPosRef.current = { ...clamped, active: true };

    const angle = Math.atan2(y - CY, x - CX);
    if (prevPointerAngleRef.current !== null) {
      let diff = angle - prevPointerAngleRef.current;
      // Wrap across -PI / PI seamlessly
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      // Also reward zig-zag/back-and-forth stirring near center!
      const moveDist = Math.hypot(x - CX, y - CY);
      const effectiveDelta = moveDist < 22 ? 0.16 : diff;
      if (Math.abs(effectiveDelta) > 0.03) {
        applyStirEnergy(effectiveDelta, clamped.x, clamped.y);
      }
    }
    prevPointerAngleRef.current = angle;
  };

  const handlePointerUp = () => {
    spoonPosRef.current.active = false;
    prevPointerAngleRef.current = null;
  };

  const mixStageLabel =
    progressUI >= 100
      ? batter.consistency === 'thick'
        ? '🧱 Mixed! (Whoa, that batter is stiff!)'
        : batter.consistency === 'runny'
        ? '💧 Mixed! (Super splashy liquid batter!)'
        : '✨ Silky, Glossy & Ready for the Oven!'
      : progressUI >= 70
      ? '🌀 Almost smooth—keep swirling!'
      : progressUI >= 35
      ? '🍫 Look at those chocolate ribbons!'
      : batter.total === 0
      ? '🥣 Stirring pure air... bold choice!'
      : '🥄 Swirl your finger in circles around the bowl!';

  return (
    <div className="w-full flex flex-col items-center gap-3">
      {/* Live stage caption */}
      <div className="rounded-full bg-[#FFFDF7] border-3 border-[#4E2A1A] px-5 py-1.5 text-sm sm:text-lg font-extrabold text-[#4E2A1A] shadow-[0_4px_0_#C79A6B] text-center max-w-md">
        {mixStageLabel}
      </div>

      {/* Interactive Top-Down Fluid Mixing Bowl */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-[264px] h-[264px] sm:w-[292px] sm:h-[292px] cursor-grab active:cursor-grabbing touch-none select-none"
        role="slider"
        aria-label="Swirl the bowl to mix your brownie batter"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progressUI}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            applyStirEnergy(1.4, CX, CY);
          }
        }}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full drop-shadow-xl"
        />

        {/* Chosen Secret Mix-Ins physically orbiting & sinking inside the batter vortex! */}
        {selectedMixins.map((id, idx) => {
          const item = SPECIAL_ITEM_MAP[id];
          if (!item) return null;
          const angle = mixinOrbit * 0.85 + idx * Math.PI + 0.6;
          const orbitRadius = 24 - (progressUI / 100) * 10;
          const leftPct = 50 + Math.cos(angle) * orbitRadius;
          const topPct = 50 + Math.sin(angle) * orbitRadius;
          const sinkScale = 1 - (progressUI / 100) * 0.25;
          const sinkOpacity = Math.max(0.45, 1 - (progressUI / 100) * 0.45);
          return (
            <div
              key={id}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`,
                transform: `translate(-50%, -50%) rotate(${(angle * 40) % 360}deg) scale(${sinkScale})`,
                opacity: sinkOpacity,
              }}
            >
              <SpecialItemArt id={id} className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow" />
            </div>
          );
        })}

        {/* Subtle circular swirl guide arrows before stirring starts */}
        {progressUI < 15 && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-36 w-36 rounded-full border-4 border-dashed border-[#FFFDF7]/85 animate-spin [animation-duration:7s]" />
          </div>
        )}
      </div>

      {/* Smoothness Meter */}
      <div className="w-full max-w-sm flex items-center gap-2.5">
        <div className="flex-1 h-7 overflow-hidden rounded-full border-4 border-[#4E2A1A] bg-[#FFFDF7] p-1 shadow-[0_4px_0_#C79A6B]">
          <div
            className="h-full rounded-full transition-all duration-150"
            style={{
              width: `${Math.max(6, progressUI)}%`,
              background:
                progressUI >= 100
                  ? 'linear-gradient(90deg, #4ADE80 0%, #22C55E 100%)'
                  : 'linear-gradient(90deg, #FF7EB6 0%, #FFD84D 55%, #4ADE80 100%)',
            }}
          />
        </div>
        <span className="min-w-[3.75rem] text-center text-sm sm:text-base font-black text-[#4E2A1A] bg-[#FFFDF7] rounded-full border-2 border-[#4E2A1A] px-2.5 py-0.5 tabular-nums">
          {progressUI}%
        </span>
      </div>

      {/* Big Bake CTA — glows & bounces once fully mixed, or lets impatient 5-year-olds bake anytime! */}
      <button
        onClick={onReadyToBake}
        className={`storybook-btn rounded-[24px] px-8 py-3.5 text-xl sm:text-2xl font-black text-white text-outline-brown cursor-pointer transition-all ${
          progressUI >= 100
            ? 'btn-green scale-105 animate-bounce'
            : 'btn-gold opacity-95'
        }`}
      >
        {progressUI >= 100 ? '🔥 PUT IT IN THE OVEN!' : '🔥 BAKE NOW!'}
      </button>
    </div>
  );
};
