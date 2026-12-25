import React, { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { ALL_DISGUISE_KEYS, resolveDisguise, TOTAL_DISGUISES } from '../data/disguises';
import { FANDOMS, FandomId } from '../data/ingredients';
import { BROWNIE_TEXTURES } from '../data/textures';
import { BrownieBookState } from '../utils/storage';
import { ClassicBrownieArt, SmilingStarIcon } from './art/BaseAndPropArt';
import { SpecialItemArt } from './art/SpecialItemArt';

interface BrownieBookModalProps {
  book: BrownieBookState;
  onClose: () => void;
  onPickRecipe?: (itemIds: string[]) => void;
}

export const BrownieBookModal: React.FC<BrownieBookModalProps> = ({
  book,
  onClose,
  onPickRecipe,
}) => {
  const [tab, setTab] = useState<'disguises' | 'textures'>('disguises');
  const [filter, setFilter] = useState<'found' | 'all' | FandomId>('found');

  const discoveredDisguiseCount = Object.keys(book.disguises).length;
  const discoveredTextureCount = Object.keys(book.textures).length;

  const filteredKeys = useMemo(() => {
    const keys = ALL_DISGUISE_KEYS.filter((key) => {
      if (filter === 'found') return Boolean(book.disguises[key]);
      if (filter === 'all') return true;
      const d = resolveDisguise(key === 'classic' ? [] : key.split('+'));
      return d.primaryItem?.fandom === filter || d.secondaryItem?.fandom === filter;
    });
    // Sort discovered items to the top so kids immediately see their prizes!
    return keys.sort((a, b) => {
      const aFound = book.disguises[a] ? 1 : 0;
      const bFound = book.disguises[b] ? 1 : 0;
      if (bFound !== aFound) return bFound - aFound;
      return (book.disguises[b]?.discoveredAt || 0) - (book.disguises[a]?.discoveredAt || 0);
    });
  }, [book.disguises, filter]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="My Brownie Book"
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[28px] border-4 border-[#4E2A1A] bg-[#FFF8E7] shadow-[0_10px_0_#4E2A1A]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b-4 border-[#4E2A1A] bg-[#FFDF8E] px-4 py-3 sm:px-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#4E2A1A] tracking-tight">
              📖 My Brownie Book
            </h2>
            <p className="text-xs sm:text-sm font-bold text-[#7C4626]">
              Total Baked: {book.totalBaked} • Disguises: {discoveredDisguiseCount}/{TOTAL_DISGUISES} • Textures: {discoveredTextureCount}/{BROWNIE_TEXTURES.length}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Brownie Book"
            className="storybook-btn flex h-11 w-11 items-center justify-center rounded-full bg-[#FF7B7B] text-white shadow-[0_4px_0_#9E2A2A] cursor-pointer"
          >
            <X className="h-6 w-6 stroke-[3]" />
          </button>
        </div>

        {/* Main Switch Tabs */}
        <div className="flex gap-2 bg-[#FCEAC1] px-4 pt-3 pb-2 border-b-2 border-[#E3C68E]">
          <button
            onClick={() => setTab('disguises')}
            className={`storybook-btn flex-1 rounded-2xl py-2.5 text-base sm:text-lg font-extrabold cursor-pointer ${
              tab === 'disguises'
                ? 'bg-[#A66CFF] text-white shadow-[0_4px_0_#5B21B6]'
                : 'bg-[#FFFDF7] text-[#4E2A1A] shadow-[0_3px_0_#C79A6B]'
            }`}
          >
            🎭 Disguises ({discoveredDisguiseCount}/{TOTAL_DISGUISES})
          </button>
          <button
            onClick={() => setTab('textures')}
            className={`storybook-btn flex-1 rounded-2xl py-2.5 text-base sm:text-lg font-extrabold cursor-pointer ${
              tab === 'textures'
                ? 'bg-[#FFA822] text-white shadow-[0_4px_0_#B45309]'
                : 'bg-[#FFFDF7] text-[#4E2A1A] shadow-[0_3px_0_#C79A6B]'
            }`}
          >
            ⭐ Textures ({discoveredTextureCount}/{BROWNIE_TEXTURES.length})
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          {tab === 'disguises' ? (
            <>
              {/* Filter pills */}
              <div className="mb-4 flex flex-wrap gap-2">
                {[
                  { id: 'found' as const, label: `Unlocked (${discoveredDisguiseCount})` },
                  { id: 'all' as const, label: `All (${TOTAL_DISGUISES})` },
                  ...FANDOMS.map((f) => ({ id: f.id, label: f.shortName })),
                ].map((pill) => (
                  <button
                    key={pill.id}
                    onClick={() => setFilter(pill.id)}
                    className={`rounded-full border-2 border-[#4E2A1A] px-3 py-1 text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                      filter === pill.id
                        ? 'bg-[#4E2A1A] text-white'
                        : 'bg-[#FFFDF7] text-[#4E2A1A] hover:bg-[#FFEBB8]'
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>

              {filteredKeys.length === 0 ? (
                <div className="rounded-3xl border-3 border-dashed border-[#C79A6B] bg-[#FFFDF7] p-8 text-center">
                  <p className="text-xl font-extrabold text-[#4E2A1A]">No brownies found here yet!</p>
                  <p className="mt-1 text-sm font-bold text-[#7C4626]">
                    Mix silly ingredients and bake to unlock surprise brownies!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {filteredKeys.slice(0, 90).map((key) => {
                    const record = book.disguises[key];
                    const ids = key === 'classic' ? [] : key.split('+');
                    const disguise = resolveDisguise(ids);
                    const unlocked = Boolean(record);

                    return (
                      <div
                        key={key}
                        onClick={() => {
                          if (unlocked && onPickRecipe) {
                            onPickRecipe(ids);
                            onClose();
                          }
                        }}
                        className={`flex flex-col items-center rounded-2xl border-3 p-3 text-center transition ${
                          unlocked
                            ? 'border-[#4E2A1A] bg-[#FFFDF7] shadow-[0_4px_0_#D8B185] cursor-pointer hover:-translate-y-0.5'
                            : 'border-[#D9C2A3] bg-[#F4E8D1]/70 opacity-75'
                        }`}
                      >
                        <div className="relative flex h-16 w-20 items-center justify-center">
                          {unlocked ? (
                            disguise.primaryItem ? (
                              <>
                                <SpecialItemArt id={disguise.primaryItem.id} className="w-14 h-14" />
                                {disguise.secondaryItem && (
                                  <div className="absolute -right-1 -bottom-1 rounded-full bg-white border-2 border-[#4E2A1A] p-0.5 shadow">
                                    <SpecialItemArt id={disguise.secondaryItem.id} className="w-8 h-8" />
                                  </div>
                                )}
                              </>
                            ) : (
                              <ClassicBrownieArt className="w-14 h-14" />
                            )
                          ) : (
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#DEC9A8] text-2xl font-black text-[#8F7050]">
                              ?
                            </div>
                          )}
                        </div>
                        <div className="mt-1.5 text-xs sm:text-sm font-extrabold leading-tight text-[#4E2A1A]">
                          {unlocked ? disguise.title : 'Secret Mashup'}
                        </div>
                        {unlocked ? (
                          <div className="mt-1 flex items-center gap-0.5">
                            {[1, 2, 3].map((n) => (
                              <SmilingStarIcon key={n} lit={n <= record.bestStars} size="w-5 h-5" />
                            ))}
                          </div>
                        ) : (
                          <div className="mt-1 text-[11px] font-bold text-[#8C6440]">
                            {disguise.primaryItem
                              ? disguise.secondaryItem
                                ? `${disguise.primaryItem.shortName} + ???`
                                : `Try ${disguise.primaryItem.shortName}`
                              : 'Classic bake'}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
              {filteredKeys.length > 90 && (
                <p className="mt-3 text-center text-xs font-bold text-[#7C4626]">
                  Showing first 90 of {filteredKeys.length} — use the show tabs above to browse more!
                </p>
              )}
            </>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BROWNIE_TEXTURES.map((tex) => {
                const unlocked = Boolean(book.textures[tex.id]);
                return (
                  <div
                    key={tex.id}
                    className={`flex items-center gap-3 rounded-2xl border-3 p-3.5 ${
                      unlocked
                        ? 'border-[#4E2A1A] bg-[#FFFDF7] shadow-[0_4px_0_#D8B185]'
                        : 'border-[#D9C2A3] bg-[#F4E8D1]/70'
                    }`}
                  >
                    <div
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-3 border-[#4E2A1A] text-2xl font-black text-white shadow-inner"
                      style={{ backgroundColor: unlocked ? tex.badgeColor : '#C7B299' }}
                    >
                      {unlocked ? `${tex.stars}★` : '?'}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-base font-extrabold text-[#4E2A1A] leading-tight">
                        {unlocked ? tex.name : 'Mystery Texture'}
                      </div>
                      <p className="mt-0.5 text-xs font-bold text-[#7C4626]">
                        {unlocked ? tex.reactionLine : `Clue: ${tex.discoveryClue}`}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
