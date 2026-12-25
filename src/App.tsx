import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Lightbulb, RotateCcw, Sparkles, Volume2, VolumeX, Wrench } from 'lucide-react';
import {
  BASE_INGREDIENTS,
  BaseIngredientId,
  BaseRecipe,
  EMPTY_BASE_RECIPE,
  FANDOMS,
  FandomId,
  SPECIAL_ITEMS,
  SPECIAL_ITEM_MAP,
} from './data/ingredients';
import { evaluateBrownieTexture, getBatterVisuals } from './data/textures';
import { resolveDisguise, TOTAL_DISGUISES } from './data/disguises';
import { soundEngine } from './utils/audio';
import { BrownieBookState, loadBrownieBook, saveDiscovery } from './utils/storage';
import {
  BakeryOvenArt,
  BaseIngredientArt,
  BrownieBookIcon,
  MixingBowlArt,
  SmilingStarIcon,
  SurpriseDiceIcon,
} from './components/art/BaseAndPropArt';
import { SpecialItemArt } from './components/art/SpecialItemArt';
import { FluidMixingBowl } from './components/FluidMixingBowl';
import { DisguiseRevealStage, RevealBeat } from './components/DisguiseRevealStage';
import { BrownieBookModal } from './components/BrownieBookModal';

type GameStep = 'batter' | 'mixins' | 'bake' | 'reveal';

const MAX_BITES = 6;

const CONFETTI_PIECES = [
  { left: '8%', color: '#FF6B9D', delay: '0s' },
  { left: '18%', color: '#FDE047', delay: '0.15s' },
  { left: '29%', color: '#38BDF8', delay: '0.08s' },
  { left: '42%', color: '#4ADE80', delay: '0.22s' },
  { left: '55%', color: '#C084FC', delay: '0.05s' },
  { left: '68%', color: '#FB923C', delay: '0.18s' },
  { left: '80%', color: '#F43F5E', delay: '0.1s' },
  { left: '91%', color: '#FACC15', delay: '0.25s' },
];

export default function App() {
  const [step, setStep] = useState<GameStep>('batter');
  const [recipe, setRecipe] = useState<BaseRecipe>({ ...EMPTY_BASE_RECIPE });
  const [selectedMixins, setSelectedMixins] = useState<string[]>([]);
  const [activeFandom, setActiveFandom] = useState<FandomId>('paw-patrol');
  const [showHint, setShowHint] = useState(false);
  const [muted, setMuted] = useState(false);
  const [book, setBook] = useState<BrownieBookState>(() => loadBrownieBook());
  const [showBook, setShowBook] = useState(false);

  // Witty live chef commentary bubble (crisp text, zero robotic TTS!)
  const [chefQuip, setChefQuip] = useState<string>(
    'Start with an empty bowl—tap ingredients above to build your brownie batter!'
  );

  // Step 3: Oven state (after fluid mixing!)
  const [isOvenBaking, setIsOvenBaking] = useState(false);
  const [ovenProgress, setOvenProgress] = useState(0);

  // Step 4: Theatrical 4-Beat Grand Finale state
  const [revealBeat, setRevealBeat] = useState<RevealBeat>('cloche');
  const [bites, setBites] = useState(0);
  const [stampedStars, setStampedStars] = useState(0);
  const [discoveryFlags, setDiscoveryFlags] = useState<{
    isNewDisguise: boolean;
    isNewTexture: boolean;
  }>({
    isNewDisguise: false,
    isNewTexture: false,
  });

  const batter = useMemo(() => getBatterVisuals(recipe), [recipe]);
  const evaluatedTexture = useMemo(() => evaluateBrownieTexture(recipe), [recipe]);
  const evaluatedDisguise = useMemo(() => resolveDisguise(selectedMixins), [selectedMixins]);

  const currentFandomItems = useMemo(
    () => SPECIAL_ITEMS.filter((i) => i.fandom === activeFandom),
    [activeFandom]
  );

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
    if (!next) {
      soundEngine.playPop();
    }
  };

  const handleBaseTap = (id: BaseIngredientId) => {
    const def = BASE_INGREDIENTS.find((b) => b.id === id)!;
    const nextCount = (recipe[id] + 1) % 4;
    setRecipe((prev) => ({ ...prev, [id]: nextCount }));
    soundEngine.playBaseIngredient(id, nextCount);
    setChefQuip(def.quipsByCount[nextCount]);
  };

  const handleMixinTap = (itemId: string) => {
    const item = SPECIAL_ITEM_MAP[itemId];
    if (!item) return;

    if (selectedMixins.includes(itemId)) {
      setSelectedMixins((prev) => prev.filter((id) => id !== itemId));
      soundEngine.playPop();
      setChefQuip(`Pulled ${item.shortName} back out of the bowl.`);
      return;
    }

    setSelectedMixins((prev) => {
      if (prev.length >= 2) {
        return [prev[1], itemId];
      }
      return [...prev, itemId];
    });
    soundEngine.playSpecialSplash(item.fandom);
    setChefQuip(item.dropQuip);
  };

  const handleRemoveMixin = (itemId: string) => {
    const item = SPECIAL_ITEM_MAP[itemId];
    setSelectedMixins((prev) => prev.filter((id) => id !== itemId));
    soundEngine.playPop();
    if (item) {
      setChefQuip(`Fished ${item.shortName} back out of the batter.`);
    }
  };

  const handleSurpriseMe = () => {
    soundEngine.playDiceRoll();
    // 55% solid bakery recipe, 45% chaotic kitchen experiment!
    const makeWild = Math.random() < 0.45;
    let nextRecipe: BaseRecipe;
    if (!makeWild) {
      nextRecipe = {
        eggs: Math.random() < 0.5 ? 1 : 2,
        flour: Math.random() < 0.5 ? 1 : 2,
        cocoa: Math.random() < 0.5 ? 2 : 3,
        butter: Math.random() < 0.5 ? 1 : 2,
        sugar: Math.random() < 0.5 ? 1 : 2,
      };
    } else {
      const randScoop = () => Math.floor(Math.random() * 4);
      nextRecipe = {
        eggs: randScoop(),
        flour: randScoop(),
        cocoa: randScoop(),
        butter: randScoop(),
        sugar: randScoop(),
      };
    }

    const shuffled = [...SPECIAL_ITEMS].sort(() => Math.random() - 0.5);
    const chosen = [shuffled[0].id, shuffled[1].id];

    setRecipe(nextRecipe);
    setSelectedMixins(chosen);
    setActiveFandom(shuffled[0].fandom);
    setChefQuip(`Chaos recipe loaded: ${shuffled[0].shortName} + ${shuffled[1].shortName}!`);
    if (step === 'reveal' || step === 'bake') {
      setStep('mixins');
      setRevealBeat('cloche');
      setBites(0);
      setStampedStars(0);
    }
  };

  const startMixStep = () => {
    soundEngine.playPop();
    setIsOvenBaking(false);
    setOvenProgress(0);
    setStep('bake');
  };

  const startOven = useCallback(() => {
    if (isOvenBaking) return;
    setIsOvenBaking(true);
    setOvenProgress(0);
    soundEngine.playOvenStart();
  }, [isOvenBaking]);

  // Cozy 2.4-second oven bake -> transitions to Beat 1 ('cloche') with a drumroll!
  useEffect(() => {
    if (step !== 'bake' || !isOvenBaking) return;
    const startTime = performance.now();
    const duration = 2400;
    let rafId = 0;
    let lastTickStep = -1;

    const tick = (now: number) => {
      const p = Math.min(1, (now - startTime) / duration);
      setOvenProgress(p);
      const tickStep = Math.floor(p * 6);
      if (tickStep > lastTickStep && tickStep < 6) {
        lastTickStep = tickStep;
        soundEngine.playOvenTick(tickStep);
      }

      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        soundEngine.playOvenDing();
        const result = saveDiscovery(
          book,
          evaluatedDisguise.key,
          evaluatedTexture.id,
          evaluatedTexture.stars
        );
        setBook(result.next);
        setDiscoveryFlags({
          isNewDisguise: result.isNewDisguise,
          isNewTexture: result.isNewTexture,
        });
        setRevealBeat('cloche');
        setBites(0);
        setStampedStars(0);
        setStep('reveal');
        window.setTimeout(() => {
          soundEngine.playDrumroll();
        }, 280);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [step, isOvenBaking, book, evaluatedDisguise, evaluatedTexture]);

  // Staggered star-stamping ceremony when the brownie splits open!
  useEffect(() => {
    if (step !== 'reveal' || revealBeat !== 'sliced') return;
    setStampedStars(0);
    const timers: number[] = [];

    for (let i = 1; i <= evaluatedTexture.stars; i++) {
      timers.push(
        window.setTimeout(() => {
          setStampedStars(i);
          soundEngine.playStarStamp(i - 1);
        }, 320 + i * 320)
      );
    }

    timers.push(
      window.setTimeout(() => {
        soundEngine.playVerdictStinger(evaluatedTexture.stars);
      }, 360 + evaluatedTexture.stars * 340)
    );

    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [step, revealBeat, evaluatedTexture.stars]);

  const handleLiftCloche = () => {
    if (revealBeat !== 'cloche') return;
    soundEngine.playClocheReveal();
    setRevealBeat('inspect');
  };

  const handleTriggerAnimatedSlice = () => {
    if (revealBeat !== 'inspect') return;
    setRevealBeat('slicing');
  };

  const handleFinishSlice = useCallback(() => {
    setRevealBeat((prev) => {
      if (prev === 'sliced') return prev;
      soundEngine.playSliceReveal(evaluatedTexture.id);
      return 'sliced';
    });
  }, [evaluatedTexture.id]);

  const handleChomp = () => {
    if (revealBeat !== 'sliced' || bites >= MAX_BITES) return;
    setBites((b) => b + 1);
    soundEngine.playChomp(evaluatedTexture.id);
  };

  const handleReplaySlice = () => {
    soundEngine.playPop();
    setBites(0);
    setStampedStars(0);
    setRevealBeat('inspect');
  };

  /** Takes player straight back to Step 1 WITH their exact recipe so they can fix their mistake! */
  const handleFixThisRecipe = () => {
    soundEngine.playPop();
    setShowHint(true);
    setStep('batter');
    setRevealBeat('cloche');
    setBites(0);
    setStampedStars(0);
    setIsOvenBaking(false);
    setChefQuip('Green rings show the sweet spot—adjust your scoops and try again!');
  };

  const handleFreshBake = () => {
    soundEngine.playPop();
    setStep('batter');
    setRecipe({ ...EMPTY_BASE_RECIPE });
    setSelectedMixins([]);
    setRevealBeat('cloche');
    setBites(0);
    setStampedStars(0);
    setIsOvenBaking(false);
    setOvenProgress(0);
    setChefQuip('Fresh empty bowl! What wild brownie are we inventing next?');
  };

  const handlePickFromBook = (itemIds: string[]) => {
    setSelectedMixins(itemIds);
    if (itemIds[0] && SPECIAL_ITEM_MAP[itemIds[0]]) {
      setActiveFandom(SPECIAL_ITEM_MAP[itemIds[0]].fandom);
    }
    setStep('mixins');
    setChefQuip('Loaded from your Brownie Book—ready to remix!');
    soundEngine.playPop();
  };

  const discoveredCount = Object.keys(book.disguises).length;

  return (
    <div
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-between bg-cover bg-center bg-fixed overflow-x-hidden"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(255,248,229,0.22) 0%, rgba(255,244,214,0.14) 55%, rgba(255,235,194,0.3) 100%), url('./assets/kitchen-bg.jpg')`,
      }}
    >
      {/* ===================== TOP BAR ===================== */}
      <header className="z-20 w-full max-w-4xl px-3 pt-2.5 pb-1 flex items-center justify-between gap-2">
        <button
          onClick={() => {
            soundEngine.playPop();
            setShowBook(true);
          }}
          className="storybook-btn btn-pink flex items-center gap-1.5 rounded-2xl px-3 py-1.5 text-white cursor-pointer"
          aria-label="Open Brownie Book"
        >
          <BrownieBookIcon className="w-8 h-8 -my-1" />
          <div className="text-left leading-none">
            <div className="text-[11px] font-extrabold uppercase tracking-wide opacity-95">Book</div>
            <div className="text-sm sm:text-base font-black">
              {discoveredCount}/{TOTAL_DISGUISES}
            </div>
          </div>
        </button>

        <button
          onClick={handleSurpriseMe}
          className="storybook-btn flex items-center gap-1.5 rounded-full bg-[#FFFDF7] px-3.5 py-1.5 sm:px-5 sm:py-2 text-[#4E2A1A] shadow-[0_4px_0_#C79A6B] cursor-pointer hover:bg-[#FFF6DC]"
        >
          <SurpriseDiceIcon className="w-7 h-7 sm:w-8 sm:h-8" />
          <span className="text-sm sm:text-lg font-extrabold tracking-tight">SURPRISE ME!</span>
        </button>

        {/* Clean Foley Audio Toggle (Zero Robotic Voice!) */}
        <button
          onClick={toggleMute}
          aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
          title={muted ? 'Sound Off' : 'Sound On'}
          className={`storybook-btn flex h-11 px-3.5 items-center gap-1.5 rounded-full cursor-pointer font-extrabold text-xs sm:text-sm ${
            !muted
              ? 'bg-[#FFE08A] text-[#4E2A1A] shadow-[0_4px_0_#C79A6B]'
              : 'bg-[#E5E7EB] text-[#6B7280] shadow-[0_4px_0_#9CA3AF]'
          }`}
        >
          {!muted ? (
            <>
              <Volume2 className="w-5 h-5 stroke-[2.7]" />
              <span className="hidden sm:inline">Sound</span>
            </>
          ) : (
            <>
              <VolumeX className="w-5 h-5 stroke-[2.7]" />
              <span className="hidden sm:inline">Muted</span>
            </>
          )}
        </button>
      </header>

      {/* ===================== STEP PILLS ===================== */}
      <nav aria-label="Baking steps" className="z-20 flex items-center gap-1.5 sm:gap-2 px-3 py-1">
        {(
          [
            { id: 'batter', icon: '🥣', label: 'Batter' },
            { id: 'mixins', icon: '✨', label: 'Secret Mix' },
            { id: 'bake', icon: '🌀', label: 'Mix & Bake' },
            { id: 'reveal', icon: '🍰', label: 'Reveal!' },
          ] as const
        ).map((s, idx) => {
          const isCurrent = step === s.id;
          const canJump =
            (s.id === 'batter' || s.id === 'mixins') && step !== 'reveal' && !isOvenBaking;
          return (
            <button
              key={s.id}
              type="button"
              disabled={!canJump}
              onClick={() => {
                if (canJump) {
                  soundEngine.playPop();
                  setStep(s.id);
                }
              }}
              className={`flex items-center gap-1 rounded-full border-2 border-[#4E2A1A] px-2.5 py-0.5 sm:px-3.5 sm:py-1 text-xs sm:text-sm font-extrabold transition ${
                isCurrent
                  ? 'bg-[#FFDF6B] text-[#4E2A1A] scale-105 shadow-[0_3px_0_#B85D0E]'
                  : canJump
                  ? 'bg-[#FFFDF7]/90 text-[#6B442A] hover:bg-[#FFF4D6] cursor-pointer'
                  : 'bg-[#FFFDF7]/65 text-[#8C6A50]'
              }`}
            >
              <span>{s.icon}</span>
              <span className={isCurrent ? 'inline' : 'hidden sm:inline'}>
                {idx + 1}. {s.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* ===================== MAIN STAGE ===================== */}
      <main className="z-10 flex-1 w-full max-w-4xl flex flex-col items-center justify-between px-3 pb-4 pt-1">
        {/* ================= STEP 1: BASE BATTER ================= */}
        {step === 'batter' && (
          <div className="w-full flex-1 flex flex-col items-center justify-between gap-2">
            <div className="w-full flex items-center justify-center gap-2 sm:gap-3">
              <div className="rounded-full bg-[#FFFDF7] border-3 border-[#4E2A1A] px-4 py-1 text-sm sm:text-lg font-extrabold shadow-[0_3px_0_#C79A6B]">
                🍫 Build Your Brownie Batter
              </div>
              <button
                onClick={() => {
                  soundEngine.playPop();
                  setShowHint((v) => !v);
                }}
                className={`storybook-btn flex items-center gap-1 rounded-full px-3 py-1 text-xs sm:text-sm font-extrabold cursor-pointer ${
                  showHint
                    ? 'bg-[#86EFAC] text-[#14532D] shadow-[0_3px_0_#15803D]'
                    : 'bg-[#FFFDF7] text-[#4E2A1A] shadow-[0_3px_0_#C79A6B]'
                }`}
              >
                <Lightbulb className="w-4 h-4 stroke-[2.8]" />
                <span>Hint</span>
              </button>
            </div>

            {/* 5 Chunky Base Ingredient Cards */}
            <div className="w-full grid grid-cols-5 gap-1.5 sm:gap-3 max-w-2xl">
              {BASE_INGREDIENTS.map((ing) => {
                const count = recipe[ing.id];
                const isIdeal = count >= ing.idealMin && count <= ing.idealMax;
                return (
                  <button
                    key={ing.id}
                    onClick={() => handleBaseTap(ing.id)}
                    className={`storybook-card relative flex flex-col items-center justify-between rounded-2xl sm:rounded-3xl p-1.5 sm:p-3 transition-transform active:scale-95 cursor-pointer hover:-translate-y-0.5 ${
                      showHint && isIdeal ? 'ring-4 ring-[#4ADE80]' : ''
                    }`}
                    style={{ backgroundColor: count > 0 ? ing.bgTint : '#FFFDF7' }}
                    aria-label={`${ing.name}: ${count} of 3 scoops`}
                  >
                    <BaseIngredientArt id={ing.id} className="w-12 h-12 sm:w-16 sm:h-16" />
                    <span className="mt-0.5 text-[11px] sm:text-sm font-extrabold uppercase tracking-tight text-[#4E2A1A]">
                      {ing.name}
                    </span>
                    <div className="mt-1 flex items-center gap-1">
                      {[1, 2, 3].map((dot) => {
                        const lit = dot <= count;
                        const hintTarget = showHint && dot <= ing.idealTarget;
                        return (
                          <span
                            key={dot}
                            className={`h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full border-2 border-[#4E2A1A] transition-all ${
                              lit
                                ? 'bg-[#FFA822] scale-110 shadow-[inset_0_2px_0_#FFF59D]'
                                : 'bg-[#E9DCC9]'
                            } ${hintTarget ? 'ring-2 ring-[#22C55E] ring-offset-1' : ''}`}
                          />
                        );
                      })}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Mixing Bowl + Witty Chef Commentary */}
            <div className="relative flex flex-col items-center my-1">
              <MixingBowlArt
                batterColor={batter.color}
                swirlColor={batter.swirlColor}
                fillLevel={batter.fillLevel}
                sparkleCount={batter.sparkleCount}
                className="w-56 h-40 sm:w-72 sm:h-52 drop-shadow-md"
              />

              <div className="mt-1 flex items-center gap-2 max-w-md px-2">
                <span className="rounded-2xl bg-[#FFFDF7]/95 border-2 border-[#4E2A1A] px-3.5 py-1 text-xs sm:text-sm font-extrabold text-[#4E2A1A] text-center shadow-[0_3px_0_#C79A6B]">
                  💬 {chefQuip}
                </span>
                {batter.total > 0 && (
                  <button
                    onClick={() => {
                      soundEngine.playPop();
                      setRecipe({ ...EMPTY_BASE_RECIPE });
                      setChefQuip('Bowl dumped! Clean slate—try a brand-new recipe.');
                    }}
                    title="Empty Bowl"
                    className="shrink-0 rounded-full bg-[#FFFDF7] border-2 border-[#4E2A1A] p-1.5 text-[#7C4626] hover:bg-[#FFE4E6] cursor-pointer"
                    aria-label="Empty bowl"
                  >
                    <RotateCcw className="w-4 h-4 stroke-[2.6]" />
                  </button>
                )}
              </div>
            </div>

            {/* Big Next CTA */}
            <div className="w-full max-w-md pt-1">
              <button
                onClick={() => {
                  soundEngine.playPop();
                  setStep('mixins');
                  setChefQuip(
                    batter.total === 0
                      ? 'Wait—the bowl is empty! Adding secret toys to pure air. Iconic.'
                      : 'Now toss up to 2 totally normal, definitely-not-weird things into the batter!'
                  );
                }}
                className="storybook-btn btn-gold w-full rounded-[24px] py-3.5 sm:py-4 text-xl sm:text-2xl font-black text-white text-outline-brown tracking-wide cursor-pointer flex items-center justify-center gap-2"
              >
                <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.8]" />
                <span>NEXT: SECRET MIX-INS!</span>
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 2: SECRET MIX-IN SHELF ================= */}
        {step === 'mixins' && (
          <div className="w-full flex-1 flex flex-col items-center justify-between gap-2">
            <div className="w-full max-w-xl flex flex-col items-center gap-1.5">
              <div className="flex items-center justify-center gap-3 sm:gap-5 w-full">
                {/* Secret Slot 1 */}
                <button
                  type="button"
                  onClick={() => selectedMixins[0] && handleRemoveMixin(selectedMixins[0])}
                  className={`flex flex-col items-center justify-center w-22 h-22 sm:w-26 sm:h-26 rounded-3xl border-3 transition cursor-pointer ${
                    selectedMixins[0]
                      ? 'border-[#4E2A1A] bg-[#FFF4C2] shadow-[0_4px_0_#D97706] scale-105'
                      : 'border-dashed border-[#8C5A34] bg-[#FFFDF7]/80'
                  }`}
                >
                  {selectedMixins[0] ? (
                    <>
                      <SpecialItemArt id={selectedMixins[0]} className="w-13 h-13 sm:w-16 sm:h-16" />
                      <span className="text-[10px] sm:text-xs font-extrabold leading-none text-[#4E2A1A] px-1 truncate max-w-full">
                        {SPECIAL_ITEM_MAP[selectedMixins[0]].shortName}
                      </span>
                    </>
                  ) : (
                    <span className="text-xs font-extrabold text-[#8C5A34] text-center px-1">
                      Secret #1
                    </span>
                  )}
                </button>

                <MixingBowlArt
                  batterColor={batter.color}
                  swirlColor={batter.swirlColor}
                  fillLevel={batter.fillLevel}
                  sparkleCount={batter.sparkleCount}
                  className="w-36 h-26 sm:w-44 sm:h-32 shrink-0"
                />

                {/* Secret Slot 2 */}
                <button
                  type="button"
                  onClick={() => selectedMixins[1] && handleRemoveMixin(selectedMixins[1])}
                  className={`flex flex-col items-center justify-center w-22 h-22 sm:w-26 sm:h-26 rounded-3xl border-3 transition cursor-pointer ${
                    selectedMixins[1]
                      ? 'border-[#4E2A1A] bg-[#FFF4C2] shadow-[0_4px_0_#D97706] scale-105'
                      : 'border-dashed border-[#8C5A34] bg-[#FFFDF7]/80'
                  }`}
                >
                  {selectedMixins[1] ? (
                    <>
                      <SpecialItemArt id={selectedMixins[1]} className="w-13 h-13 sm:w-16 sm:h-16" />
                      <span className="text-[10px] sm:text-xs font-extrabold leading-none text-[#4E2A1A] px-1 truncate max-w-full">
                        {SPECIAL_ITEM_MAP[selectedMixins[1]].shortName}
                      </span>
                    </>
                  ) : (
                    <span className="text-xs font-extrabold text-[#8C5A34] text-center px-1">
                      Secret #2
                    </span>
                  )}
                </button>
              </div>

              {/* Witty drop reaction banner */}
              <div className="rounded-2xl bg-[#FFFDF7]/95 border-2 border-[#4E2A1A] px-3.5 py-1 text-xs sm:text-sm font-extrabold text-[#4E2A1A] text-center shadow-[0_3px_0_#C79A6B] max-w-lg">
                💬 {chefQuip}
              </div>
            </div>

            {/* 4-Fandom Secret Mix-In Shelf Drawer */}
            <div className="w-full max-w-2xl">
              <div className="grid grid-cols-4 gap-1.5 px-1">
                {FANDOMS.map((fandom) => {
                  const isActive = activeFandom === fandom.id;
                  const icon =
                    fandom.id === 'paw-patrol'
                      ? '🐾'
                      : fandom.id === 'peppa-pig'
                      ? '🥾'
                      : fandom.id === 'kpop-hunters'
                      ? '⚔️'
                      : '🎅';
                  return (
                    <button
                      key={fandom.id}
                      onClick={() => {
                        soundEngine.playPop();
                        setActiveFandom(fandom.id);
                      }}
                      className={`rounded-t-2xl border-3 border-b-0 border-[#4E2A1A] px-1 py-2 sm:py-2.5 text-xs sm:text-sm font-black transition cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 ${
                        isActive ? '-translate-y-0.5 pb-3' : 'opacity-85 hover:opacity-100 mt-1'
                      }`}
                      style={{
                        backgroundColor: fandom.tabBg,
                        color: fandom.tabText,
                      }}
                    >
                      <span className="text-base sm:text-lg leading-none">{icon}</span>
                      <span className="leading-tight text-center drop-shadow-[0_1.5px_0_rgba(78,42,26,0.65)]">
                        {fandom.shortName}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                className="rounded-b-3xl rounded-tr-xl border-4 border-[#4E2A1A] p-2.5 sm:p-3.5 shadow-[0_6px_0_#9A6B46]"
                style={{
                  backgroundColor: FANDOMS.find((f) => f.id === activeFandom)?.shelfBg || '#FFFDF7',
                }}
              >
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="text-xs sm:text-sm font-extrabold text-[#4E2A1A]">
                    Pick up to 2 secret ingredients ({selectedMixins.length}/2):
                  </span>
                  {selectedMixins.length > 0 && (
                    <button
                      onClick={() => {
                        soundEngine.playPop();
                        setSelectedMixins([]);
                        setChefQuip('Cleared the secret shelf. Going classic or picking new chaos?');
                      }}
                      className="text-xs font-extrabold text-[#B45309] underline cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-5 gap-1.5 sm:gap-3">
                  {currentFandomItems.map((item) => {
                    const isSelected = selectedMixins.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleMixinTap(item.id)}
                        className={`relative flex flex-col items-center justify-between rounded-2xl border-3 p-1.5 sm:p-2.5 transition-all active:scale-95 cursor-pointer ${
                          isSelected
                            ? 'border-[#4E2A1A] bg-[#FFF09E] ring-4 ring-[#F59E0B] -translate-y-1 shadow-[0_5px_0_#B45309]'
                            : 'border-[#4E2A1A] bg-[#FFFDF7] shadow-[0_4px_0_#C79A6B] hover:-translate-y-0.5'
                        }`}
                      >
                        {isSelected && (
                          <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#4E2A1A] bg-[#4ADE80] text-xs font-black text-[#14532D] shadow">
                            ✓
                          </span>
                        )}
                        <SpecialItemArt id={item.id} className="w-12 h-12 sm:w-16 sm:h-16" />
                        <span className="mt-1 text-[10px] sm:text-xs font-extrabold leading-tight text-center text-[#4E2A1A]">
                          {item.shortName}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="w-full max-w-xl flex items-center gap-2.5 pt-1">
              <button
                onClick={() => {
                  soundEngine.playPop();
                  setStep('batter');
                }}
                aria-label="Back to Base Ingredients"
                className="storybook-btn flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl bg-[#FFFDF7] text-[#4E2A1A] shadow-[0_5px_0_#C79A6B] cursor-pointer"
              >
                <ArrowLeft className="w-7 h-7 stroke-[3]" />
              </button>
              <button
                onClick={startMixStep}
                className="storybook-btn btn-gold flex-1 rounded-[24px] py-3.5 sm:py-4 text-xl sm:text-2xl font-black text-white text-outline-brown tracking-wide cursor-pointer flex items-center justify-center gap-2"
              >
                <span>🌀</span>
                <span>LET'S MIX IT!</span>
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 3: FLUID SWIRL MIXING + RETRO OVEN ================= */}
        {step === 'bake' && (
          <div className="w-full flex-1 flex flex-col items-center justify-center gap-3 py-1">
            {!isOvenBaking ? (
              <FluidMixingBowl
                recipe={recipe}
                selectedMixins={selectedMixins}
                onReadyToBake={startOven}
              />
            ) : (
              <div className="flex flex-col items-center gap-4 animate-pop-in">
                <div className="rounded-full bg-[#FFE08A] border-4 border-[#4E2A1A] px-6 py-2 text-xl sm:text-2xl font-black text-[#4E2A1A] shadow-[0_5px_0_#B85D0E]">
                  🔥 Oven Magic in Progress...
                </div>
                <div className="mt-3 animate-oven-wobble">
                  <BakeryOvenArt
                    isBaking={true}
                    progress={ovenProgress}
                    className="w-60 h-60 sm:w-72 sm:h-72 drop-shadow-xl"
                  />
                </div>
                <div className="text-base sm:text-lg font-extrabold text-[#4E2A1A] bg-[#FFFDF7]/92 rounded-full px-5 py-1.5 border-2 border-[#4E2A1A] shadow">
                  {ovenProgress < 0.33
                    ? '🍫 Melting the chocolate...'
                    : ovenProgress < 0.68
                    ? '🎭 Crafting a totally suspicious disguise...'
                    : '🔔 Almost ready... get the cake knife!'}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= STEP 4: THEATRICAL 4-BEAT GRAND FINALE ================= */}
        {step === 'reveal' && (
          <div className="relative w-full flex-1 flex flex-col items-center justify-between gap-1.5 pt-1">
            {/* Confetti burst when sliced! */}
            {revealBeat === 'sliced' && (
              <div className="pointer-events-none fixed inset-x-0 top-12 z-30 flex justify-around overflow-hidden h-64">
                {CONFETTI_PIECES.map((c, idx) => (
                  <span
                    key={idx}
                    className="h-4 w-4 rounded-sm border-2 border-[#4E2A1A] animate-confetti"
                    style={{
                      position: 'absolute',
                      left: c.left,
                      backgroundColor: c.color,
                      animationDelay: c.delay,
                    }}
                  />
                ))}
              </div>
            )}

            {/* Top Showcase Banner */}
            <div className="relative w-full max-w-xl text-center animate-pop-in">
              <div className="rounded-[22px] border-4 border-[#4E2A1A] bg-gradient-to-b from-[#FF6B6B] to-[#D63636] px-4 py-1.5 sm:py-2 shadow-[0_5px_0_#7F1D1D] flex flex-wrap items-center justify-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-[#FFE875] text-outline-brown leading-tight">
                  {revealBeat === 'cloche' ? '✨ DRUMROLL PLEASE... ✨' : evaluatedDisguise.title}
                </h1>
                {revealBeat !== 'cloche' && discoveryFlags.isNewDisguise && (
                  <span className="rounded-full bg-[#4ADE80] border-2 border-[#4E2A1A] px-2.5 py-0.5 text-[11px] font-black text-[#14532D] shadow">
                    🌟 NEW DISGUISE!
                  </span>
                )}
              </div>
            </div>

            {/* Beat-specific Host / Chef's Tasting Card */}
            {revealBeat === 'cloche' ? (
              <p className="max-w-md text-center text-sm sm:text-base font-extrabold text-[#4E2A1A] bg-[#FFFDF7]/94 rounded-2xl px-4 py-1.5 border-2 border-[#4E2A1A] shadow-[0_3px_0_#C79A6B]">
                Something weird just came out of the oven. Ready to see what it disguised itself as?
              </p>
            ) : revealBeat !== 'sliced' ? (
              <p className="max-w-lg text-center text-sm sm:text-base font-extrabold text-[#4E2A1A] bg-[#FFFDF7]/94 rounded-2xl px-4 py-1.5 border-2 border-[#4E2A1A] shadow-[0_3px_0_#C79A6B] animate-pop-in">
                {evaluatedDisguise.blurb}
              </p>
            ) : (
              /* Stamped Chef's Tasting Verdict Card! */
              <div className="w-full max-w-xl rounded-3xl border-3 border-[#4E2A1A] bg-[#FFFDF7]/96 px-3.5 py-2 shadow-[0_5px_0_#C79A6B] flex flex-col items-center gap-1 animate-pop-in">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3].map((n) => (
                      <div
                        key={n}
                        className={`transition-transform duration-300 ${
                          n <= stampedStars ? 'scale-110' : 'scale-90 opacity-60'
                        }`}
                      >
                        <SmilingStarIcon
                          lit={n <= stampedStars}
                          size="w-8 h-8 sm:w-9 sm:h-9 drop-shadow"
                        />
                      </div>
                    ))}
                  </div>
                  <div
                    className="rounded-full border-3 border-[#4E2A1A] px-3.5 py-0.5 text-sm sm:text-base font-black text-white shadow-[0_3px_0_#4E2A1A]"
                    style={{ backgroundColor: evaluatedTexture.badgeColor }}
                  >
                    {evaluatedTexture.name}
                  </div>
                </div>

                <p className="text-center text-xs sm:text-sm font-extrabold text-[#4E2A1A]">
                  {evaluatedTexture.reactionLine}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  <span className="text-[11px] sm:text-xs font-bold text-[#7C4626]">
                    {evaluatedTexture.tasteNotes}
                  </span>
                  {evaluatedTexture.hints.map((h, i) => {
                    const ing = BASE_INGREDIENTS.find((b) => b.id === h.ingredient)!;
                    return (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 rounded-full bg-[#FFF6DC] border-2 border-[#4E2A1A] px-2 py-0.5 text-[11px] sm:text-xs font-extrabold text-[#4E2A1A]"
                      >
                        <span className={h.direction === 'more' ? 'text-[#16A34A]' : 'text-[#DC2626]'}>
                          {h.direction === 'more' ? '+ More' : '− Less'}
                        </span>
                        <BaseIngredientArt id={ing.id} className="w-4 h-4" />
                        <span>{ing.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Center Interactive Showcase Stage */}
            <DisguiseRevealStage
              disguise={evaluatedDisguise}
              texture={evaluatedTexture}
              beat={revealBeat}
              bites={bites}
              maxBites={MAX_BITES}
              onLiftCloche={handleLiftCloche}
              onFinishSlice={handleFinishSlice}
              onChomp={handleChomp}
            />

            {/* Persistent Saved-to-Book status pill */}
            {revealBeat === 'sliced' && (
              <button
                onClick={() => {
                  soundEngine.playPop();
                  setShowBook(true);
                }}
                className="flex items-center gap-2 rounded-full bg-[#FFFDF7] border-3 border-[#4E2A1A] px-3.5 py-0.5 text-xs sm:text-sm font-extrabold text-[#4E2A1A] shadow-[0_3px_0_#C79A6B] cursor-pointer hover:bg-[#FFF4D6]"
              >
                <BrownieBookIcon className="w-5 h-5" />
                <span>
                  Collected in Brownie Book: {discoveredCount} / {TOTAL_DISGUISES}
                </span>
              </button>
            )}

            {/* Bottom Controls tailored to each Beat */}
            <div className="w-full max-w-xl flex items-center gap-2.5">
              {revealBeat === 'cloche' ? (
                <button
                  onClick={handleLiftCloche}
                  className="w-full storybook-btn btn-gold rounded-[22px] py-3.5 text-xl sm:text-2xl font-black text-white text-outline-brown cursor-pointer"
                >
                  🎩 LIFT THE LID!
                </button>
              ) : revealBeat !== 'sliced' ? (
                <button
                  onClick={handleTriggerAnimatedSlice}
                  disabled={revealBeat === 'slicing'}
                  className="w-full storybook-btn btn-gold rounded-[22px] py-3.5 text-xl sm:text-2xl font-black text-white text-outline-brown cursor-pointer"
                >
                  {revealBeat === 'slicing' ? '🔪 SLICING...' : '🔪 SLICE IT OPEN!'}
                </button>
              ) : (
                <>
                  {bites < MAX_BITES ? (
                    <button
                      onClick={handleChomp}
                      className="flex-1 storybook-btn btn-purple rounded-[22px] py-3 text-lg sm:text-xl font-black text-white text-outline-brown cursor-pointer"
                    >
                      🍪 CHOMP! ({MAX_BITES - bites})
                    </button>
                  ) : (
                    <button
                      onClick={handleReplaySlice}
                      className="flex-1 storybook-btn btn-purple rounded-[22px] py-3 text-base sm:text-lg font-black text-white text-outline-brown cursor-pointer"
                    >
                      🔄 SLICE AGAIN
                    </button>
                  )}

                  {evaluatedTexture.stars < 3 && (
                    <button
                      onClick={handleFixThisRecipe}
                      className="flex-1 storybook-btn btn-gold rounded-[22px] py-3 text-base sm:text-lg font-black text-white text-outline-brown cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Wrench className="w-5 h-5 stroke-[2.8]" />
                      <span>FIX RECIPE</span>
                    </button>
                  )}

                  <button
                    onClick={handleFreshBake}
                    className="flex-1 storybook-btn btn-green rounded-[22px] py-3 text-base sm:text-lg font-black text-white text-outline-brown cursor-pointer"
                  >
                    ✨ NEW BAKE
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </main>

      {/* ===================== BROWNIE BOOK MODAL ===================== */}
      {showBook && (
        <BrownieBookModal
          book={book}
          onClose={() => setShowBook(false)}
          onPickRecipe={handlePickFromBook}
        />
      )}
    </div>
  );
}
