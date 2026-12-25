import { TextureId } from '../data/textures';

export interface DiscoveredDisguiseRecord {
  key: string;
  bestStars: number;
  timesBaked: number;
  lastTextureId: TextureId;
  discoveredAt: number;
}

export interface BrownieBookState {
  disguises: Record<string, DiscoveredDisguiseRecord>;
  textures: Record<string, { timesBaked: number; discoveredAt: number }>;
  totalBaked: number;
}

const STORAGE_KEY = 'brownie-bakers-book-v1';

const EMPTY_BOOK: BrownieBookState = {
  disguises: {},
  textures: {},
  totalBaked: 0,
};

export function loadBrownieBook(): BrownieBookState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_BOOK;
    const parsed = JSON.parse(raw) as Partial<BrownieBookState>;
    return {
      disguises: parsed.disguises || {},
      textures: parsed.textures || {},
      totalBaked: parsed.totalBaked || 0,
    };
  } catch {
    return EMPTY_BOOK;
  }
}

export function saveDiscovery(
  current: BrownieBookState,
  disguiseKey: string,
  textureId: TextureId,
  stars: number
): { next: BrownieBookState; isNewDisguise: boolean; isNewTexture: boolean } {
  const now = Date.now();
  const prevDisguise = current.disguises[disguiseKey];
  const prevTexture = current.textures[textureId];

  const isNewDisguise = !prevDisguise;
  const isNewTexture = !prevTexture;

  const next: BrownieBookState = {
    totalBaked: current.totalBaked + 1,
    disguises: {
      ...current.disguises,
      [disguiseKey]: {
        key: disguiseKey,
        bestStars: Math.max(prevDisguise?.bestStars ?? 0, stars),
        timesBaked: (prevDisguise?.timesBaked ?? 0) + 1,
        lastTextureId: textureId,
        discoveredAt: prevDisguise?.discoveredAt ?? now,
      },
    },
    textures: {
      ...current.textures,
      [textureId]: {
        timesBaked: (prevTexture?.timesBaked ?? 0) + 1,
        discoveredAt: prevTexture?.discoveredAt ?? now,
      },
    },
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors in private browsing
  }

  return { next, isNewDisguise, isNewTexture };
}
