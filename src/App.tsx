import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Lightbulb, RotateCcw, Sparkles, Volume2, VolumeX, Music } from 'lucide-react';
import {
  BASE_INGREDIENTS,
  BaseIngredientId,
  BaseRecipe,
  DEFAULT_BASE_RECIPE,
  FANDOMS,
  FandomId,
  SPECIAL_ITEMS,
  SPECIAL_ITEM_MAP,
} from './data/ingredients';
import { evaluateBrownieTexture, getBatterVisuals } from './data/textures';
import { resolveDisguise, TOTAL_DISGUISES } from './data/disguises';
import { AudioMode, soundEngine } from './utils/audio';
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
import { DisguiseRevealStage } from './components/DisguiseRevealStage';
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
  const [recipe, setRecipe] = useState<BaseRecipe>({ ...DEFAULT_BASE_RECIPE });
  const [selectedMixins, setSelectedMixins] = useState<string[]>([]);
  const [activeFandom, setActiveFandom] = useState<FandomId>('paw-patrol');
  const [showHint, setShowHint] = useState(false);
  const [audioMode, setAudioMode] = useState<AudioMode>('all');
  const [book, setBook] = useState<BrownieBookState>(() => loadBrownieBook());
  const [showBook, setShowBook] = useState(false);

  // Drop splash micro-animation
  const [dropFlash, setDropFlash] = useState<{ key: number; label: string; color: string } | null>(null);

  // Step 3: Stir & Oven state
  const [stirProgress, setStirProgress] = useState(0);
  const [stirAngle, setStirAngle] = useState(0);
  const [isOvenBaking, setIsOvenBaking] = useState(false);
  const [ovenProgress, setOvenProgress] = useState(0);
  const lastStirPosRef = useRef<{ x: number; y: number } | null>(null);
  const lastStirSoundRef = useRef<number>(0);

  // Step 4: Reveal state
  const [isSliced, setIsSliced] = useState(false);
  const [bites, setBites] = useState(0);
  const [discoveryFlags, setDiscoveryFlags] = useState<{ isNewDisguise: boolean; isNewTexture: boolean }>({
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

  const cycleAudioMode = () => {
    const next: AudioMode = audioMode === 'all' ? 'sfx' : audioMode === 'sfx' ? 'muted' : 'all';
    setAudioMode(next);
    soundEngine.setMode(next);
    if (next !== 'muted') {
      soundEngine.playPop();
    }
    if (next === 'all') {
      soundEngine.speak('Voice is on! Let us bake brownies!');
    }
  };

  const triggerDropFlash = (label: string, color: string) => {
    setDropFlash({ key: Date.now(), label, color });
  };

  useEffect(() => {
    if (!dropFlash) return;
    const t = window.setTimeout(() => setDropFlash(null), 920);
    return () => window.clearTimeout(t);
  }, [dropFlash]);

  const handleBaseTap = (id: BaseIngredientId) => {
    const def = BASE_INGREDIENTS.find((b) => b.id === id)!;
    const nextCount = (recipe[id] + 1) % 4; // 0 -> 1 -> 2 -> 3 -> 0
    setRecipe((prev) => ({ ...prev, [id]: nextCount }));
    soundEngine.playBaseIngredient(id, nextCount);
    triggerDropFlash(nextCount === 0 ? `No ${def.name}` : `+ ${def.name} (${nextCount})`, def.accentColor);
    const countWords = ['Zero', 'One', 'Two', 'Three'];
    soundEngine.speak(`${countWords[nextCount]} ${def.spokenName}!`);
  };

  const handleMixinTap = (itemId: string) => {
    const item = SPECIAL_ITEM_MAP[itemId];
    if (!item) return;

    if (selectedMixins.includes(itemId)) {
      // Remove if already picked
      setSelectedMixins((prev) => prev.filter((id) => id !== itemId));
      soundEngine.playPop();
      return;
    }

    setSelectedMixins((prev) => {
      if (prev.length >= 2) {
        // Effortlessly replace oldest pick so a 5-year-old never hits a dead-end!
        return [prev[1], itemId];
      }
      return [...prev, itemId];
    });
    soundEngine.playSpecialSplash(item.fandom);
    triggerDropFlash(item.shortName, item.primaryColor);
    soundEngine.speak(item.spokenDrop);
  };

  const handleRemoveMixin = (itemId: string) => {
    setSelectedMixins((prev) => prev.filter((id) => id !== itemId));
    soundEngine.playPop();
  };

  const handleSurpriseMe = () => {
    soundEngine.playDiceRoll();
    // 55% chance of balanced delicious recipe, 45% chance of wacky proportion surprise!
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

    // Pick 2 distinct random special items!
    const shuffled = [...SPECIAL_ITEMS].sort(() => Math.random() - 0.5);
    const chosen = [shuffled[0].id, shuffled[1].id];

    setRecipe(nextRecipe);
    setSelectedMixins(chosen);
    setActiveFandom(shuffled[0].fandom);
    if (step === 'reveal' || step === 'bake') {
      setStep('mixins');
      setIsSliced(false);
      setBites(0);
    }
    triggerDropFlash('Surprise Mix!', '#A66CFF');
    soundEngine.speak(`Surprise recipe! ${shuffled[0].name} and ${shuffled[1].name}!`);
  };

  const startBakeStep = () => {
    soundEngine.playPop();
    setStirProgress(0);
    setStirAngle(0);
    setIsOvenBaking(false);
    setOvenProgress(0);
    setStep('bake');
    soundEngine.speak('Swirl the bowl to mix your silly brownie batter!');
  };

  const startOven = useCallback(() => {
    if (isOvenBaking) return;
    setIsOvenBaking(true);
    setOvenProgress(0);
    soundEngine.playOvenStart();
    soundEngine.speak('Into the oven! Baking your surprise brownie!');
  }, [isOvenBaking]);

  // Run the joyful 2.4-second oven timer!
  useEffect(() => {
    if (step !== 'bake' || !isOvenBaking) return;
    const startTime = performance.now();
    const duration = 2300;
    let rafId = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - startTime) / duration);
      setOvenProgress(p);
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        soundEngine.playOvenDing();
        // Record discovery in Brownie Book!
        const result = saveDiscovery(book, evaluatedDisguise.key, evaluatedTexture.id, evaluatedTexture.stars);
        setBook(result.next);
        setDiscoveryFlags({
          isNewDisguise: result.isNewDisguise,
          isNewTexture: result.isNewTexture,
        });
        setIsSliced(false);
        setBites(0);
        setStep('reveal');
        window.setTimeout(() => {
          soundEngine.speak(evaluatedDisguise.spokenReveal);
        }, 280);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [step, isOvenBaking, book, evaluatedDisguise, evaluatedTexture]);

  const advanceStir = (amount: number) => {
    if (isOvenBaking) return;
    const now = performance.now();
    if (now - lastStirSoundRef.current > 180) {
      soundEngine.playStirSwish();
      lastStirSoundRef.current = now;
    }
    setStirAngle((a) => a + amount * 14);
    setStirProgress((prev) => {
      const next = Math.min(100, prev + amount);
      if (next >= 100 && prev < 100) {
        window.setTimeout(() => startOven(), 260);
      }
      return next;
    });
  };

  const handleSlice = () => {
    if (isSliced) return;
    setIsSliced(true);
    soundEngine.playSlice(evaluatedTexture.id);
    window.setTimeout(() => {
      soundEngine.playFanfare(evaluatedTexture.stars);
    }, 240);
    window.setTimeout(() => {
      soundEngine.speak(`It's a brownie! ${evaluatedTexture.spokenLine}`);
    }, 520);
  };

  const handleChomp = () => {
    if (!isSliced) {
      handleSlice();
      return;
    }
    if (bites >= MAX_BITES) return;
    const nextBites = bites + 1;
    setBites(nextBites);
    soundEngine.playChomp(evaluatedTexture.id);
    if (nextBites === MAX_BITES) {
      soundEngine.speak('All gone! Delicious! Let us bake another brownie!');
    }
  };

  const handleBakeAgain = () => {
    soundEngine.playPop();
    soundEngine.stopSpeech();
    setStep('batter');
    setRecipe({ ...DEFAULT_BASE_RECIPE });
    setSelectedMixins([]);
    setDropFlash(null);
    setIsSliced(false);
    setBites(0);
    setStirProgress(0);
    setIsOvenBaking(false);
    setOvenProgress(0);
  };

  const handlePickFromBook = (itemIds: string[]) => {
    setSelectedMixins(itemIds);
    if (itemIds[0] && SPECIAL_ITEM_MAP[itemIds[0]]) {
      setActiveFandom(SPECIAL_ITEM_MAP[itemIds[0]].fandom);
    }
    setStep('mixins');
    soundEngine.playPop();
  };

  const discoveredCount = Object.keys(book.disguises).length;

  return (
    <div
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-between bg-cover bg-center bg-fixed overflow-x-hidden"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(255,248,229,0.22) 0%, rgba(255,244,214,0.14) 55%, rgba(255,235,194,0.3) 100%), url('/assets/kitchen-bg.jpg')`,
      }}
    >
      {/* ===================== TOP BAR ===================== */}
      <header className="z-20 w-full max-w-4xl px-3 pt-2.5 pb-1 flex items-center justify-between gap-2">
        {/* Brownie Book Button */}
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

        {/* Surprise Me Dice Button */}
        <button
          onClick={handleSurpriseMe}
          className="storybook-btn flex items-center gap-1.5 rounded-full bg-[#FFFDF7] px-3.5 py-1.5 sm:px-5 sm:py-2 text-[#4E2A1A] shadow-[0_4px_0_#C79A6B] cursor-pointer hover:bg-[#FFF6DC]"
        >
          <SurpriseDiceIcon className="w-7 h-7 sm:w-8 sm:h-8" />
          <span className="text-sm sm:text-lg font-extrabold tracking-tight">SURPRISE ME!</span>
        </button>

        {/* Sound & Voice Toggle */}
        <button
          onClick={cycleAudioMode}
          aria-label={`Audio mode: ${audioMode}`}
          title={
            audioMode === 'all'
              ? 'Voice + Sounds On'
              : audioMode === 'sfx'
              ? 'Sounds Only (Voice Off)'
              : 'Muted'
          }
          className={`storybook-btn flex h-11 px-3 items-center gap-1 rounded-full cursor-pointer font-extrabold text-xs sm:text-sm ${
            audioMode === 'all'
              ? 'bg-[#FFE08A] text-[#4E2A1A] shadow-[0_4px_0_#C79A6B]'
              : audioMode === 'sfx'
              ? 'bg-[#BAE6FD] text-[#1E3A8A] shadow-[0_4px_0_#3B82F6]'
              : 'bg-[#E5E7EB] text-[#6B7280] shadow-[0_4px_0_#9CA3AF]'
          }`}
        >
          {audioMode === 'all' ? (
            <>
              <Volume2 className="w-5 h-5 stroke-[2.7]" />
              <span className="hidden sm:inline">Voice</span>
            </>
          ) : audioMode === 'sfx' ? (
            <>
              <Music className="w-5 h-5 stroke-[2.7]" />
              <span className="hidden sm:inline">SFX</span>
            </>
          ) : (
            <>
              <VolumeX className="w-5 h-5 stroke-[2.7]" />
              <span className="hidden sm:inline">Mute</span>
            </>
          )}
        </button>
      </header>

      {/* ===================== STEP PILLS ===================== */}
      <nav
        aria-label="Baking steps"
        className="z-20 flex items-center gap-1.5 sm:gap-2 px-3 py-1"
      >
        {(
          [
            { id: 'batter', icon: '🥣', label: 'Batter' },
            { id: 'mixins', icon: '✨', label: 'Secret Mix' },
            { id: 'bake', icon: '🔥', label: 'Bake' },
            { id: 'reveal', icon: '🍰', label: 'Slice!' },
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
              <span className={isCurrent ? 'inline' : 'hidden xs:inline sm:inline'}>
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
            {/* Title + Chef Hint Row */}
            <div className="w-full flex items-center justify-center gap-2 sm:gap-3">
              <div className="rounded-full bg-[#FFFDF7] border-3 border-[#4E2A1A] px-4 py-1 text-sm sm:text-lg font-extrabold shadow-[0_3px_0_#C79A6B]">
                🍫 Tap to Scoop Base Ingredients!
              </div>
              <button
                onClick={() => {
                  soundEngine.playPop();
                  setShowHint((v) => !v);
                  if (!showHint) {
                    soundEngine.speak('Chef hint on! Try lighting up the green target dots for a Perfect Fudgy brownie!');
                  }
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
                    {/* 0..3 Scoop Dots */}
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

            {/* Live Polka-Dot Mixing Bowl */}
            <div className="relative flex flex-col items-center my-1">
              {dropFlash && (
                <div
                  key={dropFlash.key}
                  className="pointer-events-none absolute -top-5 left-1/2 z-20 animate-chomp-word whitespace-nowrap rounded-full border-2 border-[#4E2A1A] px-3 py-0.5 text-sm sm:text-base font-black text-white shadow"
                  style={{ backgroundColor: dropFlash.color }}
                >
                  {dropFlash.label}
                </div>
              )}

              <MixingBowlArt
                batterColor={batter.color}
                swirlColor={batter.swirlColor}
                fillLevel={batter.fillLevel}
                sparkleCount={batter.sparkleCount}
                className="w-56 h-40 sm:w-72 sm:h-52 drop-shadow-md"
              />

              {/* Live batter status badge */}
              <div className="mt-1 flex items-center gap-2">
                <span className="rounded-full bg-[#FFFDF7]/95 border-2 border-[#4E2A1A] px-3.5 py-0.5 text-xs sm:text-sm font-extrabold text-[#4E2A1A]">
                  {batter.consistency === 'empty'
                    ? '🥣 Bowl is empty!'
                    : batter.consistency === 'runny'
                    ? '💧 Super splashy & runny!'
                    : batter.consistency === 'thick'
                    ? '🧱 Whoa, super thick!'
                    : '✨ Smooth chocolaty batter!'}
                </span>
                <button
                  onClick={() => {
                    soundEngine.playPop();
                    setRecipe({ eggs: 0, flour: 0, cocoa: 0, butter: 0, sugar: 0 });
                  }}
                  title="Empty Bowl"
                  className="rounded-full bg-[#FFFDF7] border-2 border-[#4E2A1A] p-1 text-[#7C4626] hover:bg-[#FFE4E6] cursor-pointer"
                  aria-label="Empty bowl"
                >
                  <RotateCcw className="w-4 h-4 stroke-[2.6]" />
                </button>
              </div>
            </div>

            {/* Big Next CTA */}
            <div className="w-full max-w-md pt-1">
              <button
                onClick={() => {
                  soundEngine.playPop();
                  setStep('mixins');
                  soundEngine.speak('Now pick up to two silly secret ingredients!');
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
            {/* Compact Mixing Bowl + 2 Glowing Secret Slots */}
            <div className="relative w-full max-w-xl flex flex-col items-center">
              {dropFlash && (
                <div
                  key={dropFlash.key}
                  className="pointer-events-none absolute top-8 left-1/2 z-30 animate-chomp-word whitespace-nowrap rounded-full border-2 border-[#4E2A1A] px-3 py-0.5 text-sm sm:text-base font-black text-white shadow"
                  style={{ backgroundColor: dropFlash.color }}
                >
                  {dropFlash.label}!
                </div>
              )}

              <div className="flex items-center justify-center gap-3 sm:gap-5 w-full">
                {/* Slot 1 */}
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

                {/* Center Mini Bowl */}
                <MixingBowlArt
                  batterColor={batter.color}
                  swirlColor={batter.swirlColor}
                  fillLevel={Math.max(0.25, batter.fillLevel)}
                  sparkleCount={batter.sparkleCount}
                  className="w-36 h-26 sm:w-48 sm:h-34 shrink-0"
                />

                {/* Slot 2 */}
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
            </div>

            {/* 4-Fandom Secret Mix-In Shelf Drawer */}
            <div className="w-full max-w-2xl">
              {/* 4 Colorful Show Tabs */}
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

              {/* Shelf Container with 5 Big Item Cards */}
              <div
                className="rounded-b-3xl rounded-tr-xl border-4 border-[#4E2A1A] p-2.5 sm:p-3.5 shadow-[0_6px_0_#9A6B46]"
                style={{
                  backgroundColor: FANDOMS.find((f) => f.id === activeFandom)?.shelfBg || '#FFFDF7',
                }}
              >
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="text-xs sm:text-sm font-extrabold text-[#4E2A1A]">
                    Pick up to 2 wacky mix-ins ({selectedMixins.length}/2):
                  </span>
                  {selectedMixins.length > 0 && (
                    <button
                      onClick={() => {
                        soundEngine.playPop();
                        setSelectedMixins([]);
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

            {/* Bottom Back + STIR & BAKE CTA */}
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
                onClick={startBakeStep}
                className="storybook-btn btn-gold flex-1 rounded-[24px] py-3.5 sm:py-4 text-xl sm:text-2xl font-black text-white text-outline-brown tracking-wide cursor-pointer flex items-center justify-center gap-2"
              >
                <span>🥣</span>
                <span>STIR & BAKE!</span>
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 3: SWIRL & OVEN BAKE ================= */}
        {step === 'bake' && (
          <div className="w-full flex-1 flex flex-col items-center justify-center gap-4 py-2">
            {!isOvenBaking ? (
              <>
                <div className="rounded-full bg-[#FFFDF7] border-4 border-[#4E2A1A] px-5 py-2 text-lg sm:text-2xl font-black text-[#4E2A1A] shadow-[0_5px_0_#C79A6B] text-center">
                  🌀 Swirl or Tap the Bowl to Mix!
                </div>

                {/* Interactive Swirl/Tap Mixing Zone */}
                <div
                  onClick={() => advanceStir(20)}
                  onPointerDown={(e) => {
                    lastStirPosRef.current = { x: e.clientX, y: e.clientY };
                  }}
                  onPointerMove={(e) => {
                    if (e.buttons === 0 && e.pointerType === 'mouse') return;
                    if (!lastStirPosRef.current) {
                      lastStirPosRef.current = { x: e.clientX, y: e.clientY };
                      return;
                    }
                    const dist = Math.hypot(
                      e.clientX - lastStirPosRef.current.x,
                      e.clientY - lastStirPosRef.current.y
                    );
                    if (dist > 18) {
                      lastStirPosRef.current = { x: e.clientX, y: e.clientY };
                      advanceStir(8);
                    }
                  }}
                  onPointerUp={() => {
                    lastStirPosRef.current = null;
                  }}
                  className="relative flex flex-col items-center justify-center p-4 rounded-full cursor-grab active:cursor-grabbing touch-none"
                >
                  <MixingBowlArt
                    batterColor={batter.color}
                    swirlColor={batter.swirlColor}
                    fillLevel={Math.max(0.35, batter.fillLevel)}
                    sparkleCount={batter.sparkleCount + 3}
                    stirAngle={stirAngle}
                    isStirring={true}
                    className="w-72 h-52 sm:w-80 sm:h-60 drop-shadow-lg transition-transform active:scale-95"
                  />

                  {/* Mix-in preview badges swirling around bowl */}
                  {selectedMixins.length > 0 && (
                    <div className="flex items-center gap-2 -mt-2">
                      {selectedMixins.map((id) => (
                        <div
                          key={id}
                          className="rounded-full bg-[#FFFDF7] border-3 border-[#4E2A1A] p-1.5 shadow animate-bounce"
                        >
                          <SpecialItemArt id={id} className="w-10 h-10" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Rainbow Swirl Progress Bar */}
                <div className="w-full max-w-sm">
                  <div className="h-8 w-full overflow-hidden rounded-full border-4 border-[#4E2A1A] bg-[#FFFDF7] p-1 shadow-[0_4px_0_#C79A6B]">
                    <div
                      className="h-full rounded-full transition-all duration-150"
                      style={{
                        width: `${Math.max(8, stirProgress)}%`,
                        background:
                          'linear-gradient(90deg, #FF7EB6 0%, #FFD84D 50%, #4ADE80 100%)',
                      }}
                    />
                  </div>
                </div>

                {/* Instant Bake Button too */}
                <button
                  onClick={startOven}
                  className="storybook-btn btn-green rounded-full px-8 py-3 text-lg sm:text-xl font-black text-white text-outline-brown cursor-pointer"
                >
                  🔥 BAKE IT NOW!
                </button>
              </>
            ) : (
              /* Retro Wobbly Oven Baking! */
              <div className="flex flex-col items-center gap-4 animate-pop-in">
                <div className="rounded-full bg-[#FFE08A] border-4 border-[#4E2A1A] px-6 py-2 text-xl sm:text-2xl font-black text-[#4E2A1A] shadow-[0_5px_0_#B85D0E]">
                  🔥 Baking Your Surprise Brownie...
                </div>
                <div className="mt-3 animate-oven-wobble">
                  <BakeryOvenArt isBaking={true} progress={ovenProgress} className="w-60 h-60 sm:w-72 sm:h-72 drop-shadow-xl" />
                </div>
                <div className="text-lg font-extrabold text-[#4E2A1A] bg-[#FFFDF7]/90 rounded-full px-4 py-1 border-2 border-[#4E2A1A]">
                  {ovenProgress < 0.35
                    ? '✨ Warming up the fudge...'
                    : ovenProgress < 0.72
                    ? '🎭 Putting on a silly disguise...'
                    : '🔔 Almost ready! DING!'}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= STEP 4: "IS IT BROWNIE?" REVEAL ================= */}
        {step === 'reveal' && (
          <div className="relative w-full flex-1 flex flex-col items-center justify-between gap-1.5 pt-1">
            {/* Festive Confetti Burst on Slice */}
            {isSliced && (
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

            {/* Festive Disguise Ribbon Banner */}
            <div className="relative w-full max-w-xl text-center animate-pop-in">
              <div className="rounded-[22px] border-4 border-[#4E2A1A] bg-gradient-to-b from-[#FF6B6B] to-[#D63636] px-4 py-1.5 sm:py-2 shadow-[0_5px_0_#7F1D1D] flex flex-wrap items-center justify-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-[#FFE875] text-outline-brown leading-tight">
                  {evaluatedDisguise.title}
                </h1>
                {discoveryFlags.isNewDisguise && (
                  <span className="rounded-full bg-[#4ADE80] border-2 border-[#4E2A1A] px-2.5 py-0.5 text-[11px] font-black text-[#14532D] shadow">
                    🌟 NEW!
                  </span>
                )}
              </div>
            </div>

            {/* After Slicing: Compact Smiling Star Competency Medal + Texture Verdict! */}
            {isSliced ? (
              <div className="w-full max-w-xl flex flex-col items-center gap-1 animate-pop-in">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3].map((n) => (
                      <SmilingStarIcon
                        key={n}
                        lit={n <= evaluatedTexture.stars}
                        size="w-9 h-9 sm:w-10 sm:h-10 drop-shadow"
                      />
                    ))}
                  </div>
                  <div
                    className="rounded-full border-3 border-[#4E2A1A] px-3.5 py-0.5 text-sm sm:text-base font-black text-white shadow-[0_3px_0_#4E2A1A]"
                    style={{ backgroundColor: evaluatedTexture.badgeColor }}
                  >
                    {evaluatedTexture.name}
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  <p className="text-center text-xs sm:text-sm font-extrabold text-[#4E2A1A] bg-[#FFFDF7]/92 rounded-full px-3 py-0.5 border-2 border-[#C79A6B]">
                    {evaluatedTexture.reactionLine}
                  </p>
                  {evaluatedTexture.hints.map((h, i) => {
                    const ing = BASE_INGREDIENTS.find((b) => b.id === h.ingredient)!;
                    return (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 rounded-full bg-[#FFFDF7] border-2 border-[#4E2A1A] px-2.5 py-0.5 text-xs font-extrabold text-[#4E2A1A]"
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
            ) : (
              <p className="max-w-md text-center text-sm sm:text-base font-extrabold text-[#4E2A1A] bg-[#FFFDF7]/92 rounded-2xl px-4 py-1 border-2 border-[#4E2A1A] shadow-[0_3px_0_#C79A6B]">
                {evaluatedDisguise.blurb}
              </p>
            )}

            {/* Center Interactive Cake Stand + Disguise + Slice & Chomp Stage */}
            <DisguiseRevealStage
              disguise={evaluatedDisguise}
              texture={evaluatedTexture}
              isSliced={isSliced}
              bites={bites}
              maxBites={MAX_BITES}
              onSlice={handleSlice}
              onChomp={handleChomp}
            />

            {/* Saved to Brownie Book Pill */}
            <button
              onClick={() => {
                soundEngine.playPop();
                setShowBook(true);
              }}
              className="flex items-center gap-2 rounded-full bg-[#FFFDF7] border-3 border-[#4E2A1A] px-3.5 py-0.5 text-xs sm:text-sm font-extrabold text-[#4E2A1A] shadow-[0_3px_0_#C79A6B] cursor-pointer hover:bg-[#FFF4D6]"
            >
              <BrownieBookIcon className="w-5 h-5" />
              <span>
                Saved to Brownie Book! {discoveredCount} / {TOTAL_DISGUISES}
              </span>
            </button>

            {/* Bottom Action Buttons */}
            <div className="w-full max-w-lg grid grid-cols-2 gap-3">
              {!isSliced ? (
                <button
                  onClick={handleSlice}
                  className="col-span-2 storybook-btn btn-gold rounded-[22px] py-3 sm:py-3.5 text-xl sm:text-2xl font-black text-white text-outline-brown cursor-pointer"
                >
                  🔪 SLICE IT OPEN!
                </button>
              ) : (
                <>
                  <button
                    onClick={handleChomp}
                    disabled={bites >= MAX_BITES}
                    className={`storybook-btn btn-purple rounded-[22px] py-3 sm:py-3.5 text-lg sm:text-2xl font-black text-white text-outline-brown cursor-pointer ${
                      bites >= MAX_BITES ? 'opacity-55 cursor-default' : ''
                    }`}
                  >
                    {bites >= MAX_BITES ? '😋 YUM!' : '🍪 CHOMP!'}
                  </button>
                  <button
                    onClick={handleBakeAgain}
                    className="storybook-btn btn-green rounded-[22px] py-3 sm:py-3.5 text-lg sm:text-2xl font-black text-white text-outline-brown cursor-pointer"
                  >
                    🥄 BAKE AGAIN!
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
