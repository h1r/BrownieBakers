import { SPECIAL_ITEMS, SPECIAL_ITEM_MAP, SpecialItemDef } from './ingredients';

export interface DisguiseOutcome {
  /** Canonical sorted key: 'classic' | itemId | `${idA}+${idB}` */
  key: string;
  title: string;
  blurb: string;
  spokenReveal: string;
  /** Primary item forming the main disguised silhouette (null for classic brownie) */
  primaryItem: SpecialItemDef | null;
  /** Secondary item fused onto the primary via pattern coat, color accent, and topper/accessory */
  secondaryItem: SpecialItemDef | null;
  isMashup: boolean;
}

/**
 * Curated iconic cross-fandom and same-fandom hero mashup names for extra delight!
 * Keys are canonically sorted alphabetically (`id1+id2`).
 */
const CURATED_MASHUPS: Record<string, { title: string; blurb: string }> = {
  'marshall-helmet+peppa-boots': {
    title: "Marshall's Muddy Fire-Boot!",
    blurb: 'A splashy yellow puddle boot with a red fire siren — slice for gooey fudge!',
  },
  'chase-hat+george-dino': {
    title: 'Officer Mr. Dinosaur!',
    blurb: 'Grrr! Freeze! This police-hat dino is actually 100% chocolate brownie!',
  },
  'derpy-tiger+grinch-hat': {
    title: 'Grinchy Santa Derpy-Tiger!',
    blurb: 'Goofy blue tiger in a sneaky Santa hat — totally stuffed with chocolate!',
  },
  'crumpit-sleigh+rumi-sword': {
    title: "Rumi's Turbo Crumpit Sleigh-Blade!",
    blurb: 'Zooming off Mount Crumpit on a K-Pop magic sword — wait, it is cake!',
  },
  'huntrix-ramen+stinky-onion': {
    title: 'Stinky K-Pop Noodle Bomb!',
    blurb: 'Phew! Smelly onion cup noodles... psych! Sweet fudgy brownie inside!',
  },
  'grinch-heart+peppa-boots': {
    title: 'Heart-Glowing Muddy Boots!',
    blurb: 'Boots that grew three sizes bigger from splashing in chocolate puddles!',
  },
  'derpy-tiger+peppa-teddy': {
    title: 'Ultra-Cuddly Derpy Teddy!',
    blurb: 'Twice the plushie snuggles, 100% hidden chocolate brownie!',
  },
  'chase-hat+peppa-car': {
    title: "Chase's Beep-Beep Pig Cruiser!",
    blurb: 'Weee-ooo! Beep beep! A tiny red rescue car made completely of brownie!',
  },
  'huntrix-lightstick+skye-goggles': {
    title: "Skye's Pop-Star Jet-Stick!",
    blurb: 'Flying sky-high over a glowing K-Pop concert — slice to reveal fudge!',
  },
  'george-dino+stinky-onion': {
    title: 'Stinky-Breath Mr. Dinosaur!',
    blurb: 'Grrr! Phew! A smelly green dino hiding sweet chocolate layers!',
  },
  'daddy-glasses+grinch-hat': {
    title: 'Sneaky Expert Santa-Pig!',
    blurb: 'Daddy Pig borrowed the Grinch hat — and turned it into a brownie!',
  },
  'max-antler+rubble-scoop': {
    title: "Max's Reindeer Bulldozer!",
    blurb: 'Rubble on the double pulling the sleigh — made of solid fudge!',
  },
  'huntrix-lightstick+saja-lightstick': {
    title: 'Mega Battle-of-the-Bands Lightstick!',
    blurb: 'HUNTR/X meets Saja Boys in the ultimate neon chocolate concert brownie!',
  },
  'grinch-heart+rumi-sword': {
    title: 'Glowing Heart Tiger-Blade!',
    blurb: 'Powered by K-Pop magic and a heart three sizes bigger — slice for fudge!',
  },
  'derpy-tiger+george-dino': {
    title: 'Derpy Dino-Tiger Buddy!',
    blurb: 'Grrr! Rawr! The silliest blue-and-green plushie brownie ever baked!',
  },
  'marshall-helmet+crumpit-sleigh': {
    title: 'Fire-Truck Crumpit Sleigh!',
    blurb: 'Rescuing presents at top speed — surprise, it is gooey chocolate!',
  },
  'peppa-car+saja-lightstick': {
    title: 'Soda-Pop Concert Convertible!',
    blurb: 'Cruising with glowing neon lights and a trunk full of chocolate brownie!',
  },
  'max-antler+ryder-pup-pad': {
    title: 'Reindeer Rescue Pup-Pad!',
    blurb: 'Calling Adventure Bay and Whoville — this tablet is actually brownie!',
  },
  'peppa-teddy+grinch-hat': {
    title: 'Grinch-Mas Snuggle Teddy!',
    blurb: 'A fuzzy holiday teddy bear with a secret chocolate center!',
  },
  'huntrix-ramen+rubble-scoop': {
    title: 'Mega Digger Noodle Bucket!',
    blurb: 'Scooping giant noodles... wait, slice it! It is pure fudge brownie!',
  },
};

/**
 * Generates the canonical sorted key for 0, 1, or 2 special item IDs.
 */
export function getDisguiseKey(selectedIds: string[]): string {
  const unique = Array.from(new Set(selectedIds.filter((id) => Boolean(SPECIAL_ITEM_MAP[id]))));
  if (unique.length === 0) return 'classic';
  if (unique.length === 1) return unique[0];
  const sorted = [unique[0], unique[1]].sort();
  return `${sorted[0]}+${sorted[1]}`;
}

/**
 * Resolves ANY combination of 0, 1, or 2 special items into a unique DisguiseOutcome.
 * Total unique outcomes = 1 (classic) + 20 (solo) + 190 (pairs) = 211!
 */
export function resolveDisguise(selectedIds: string[]): DisguiseOutcome {
  const key = getDisguiseKey(selectedIds);

  if (key === 'classic') {
    return {
      key: 'classic',
      title: 'Classic Bakery Brownie!',
      blurb: 'Pure glossy chocolate fudge — slice it open and take a giant bite!',
      spokenReveal: 'Ta-da! Classic Bakery Brownie! Swipe to slice it open!',
      primaryItem: null,
      secondaryItem: null,
      isMashup: false,
    };
  }

  if (!key.includes('+')) {
    const item = SPECIAL_ITEM_MAP[key];
    return {
      key,
      title: item.soloTitle,
      blurb: item.soloBlurb,
      spokenReveal: `Surprise! It looks like ${item.name}! Wait, is it brownie? Slice it open!`,
      primaryItem: item,
      secondaryItem: null,
      isMashup: false,
    };
  }

  const [idA, idB] = key.split('+');
  const itemA = SPECIAL_ITEM_MAP[idA];
  const itemB = SPECIAL_ITEM_MAP[idB];

  // Choose which item is the main body vs topper/accessory so combos look super natural!
  // Items with attachMode === 'top' or 'front' make awesome toppers/accessories on 'side' bodies.
  let primary = itemA;
  let secondary = itemB;
  if (itemA.attachMode === 'top' && itemB.attachMode !== 'top') {
    primary = itemB;
    secondary = itemA;
  } else if (itemA.attachMode === 'front' && itemB.attachMode === 'side') {
    primary = itemB;
    secondary = itemA;
  }

  const curated = CURATED_MASHUPS[key];
  const title = curated ? curated.title : `${secondary.prefixWord} ${primary.nounWord}!`;
  const blurb = curated
    ? curated.blurb
    : `A wild mashup of ${primary.name} and ${secondary.name} — slice it open to see the secret brownie inside!`;

  return {
    key,
    title,
    blurb,
    spokenReveal: `Whoa! Surprise! It is a ${title} Is it really brownie? Slice it open!`,
    primaryItem: primary,
    secondaryItem: secondary,
    isMashup: true,
  };
}

/**
 * Enumerates all 211 possible DisguiseOutcome keys for the Brownie Book!
 */
export const ALL_DISGUISE_KEYS: string[] = (() => {
  const keys: string[] = ['classic'];
  for (const item of SPECIAL_ITEMS) {
    keys.push(item.id);
  }
  for (let i = 0; i < SPECIAL_ITEMS.length; i++) {
    for (let j = i + 1; j < SPECIAL_ITEMS.length; j++) {
      const sorted = [SPECIAL_ITEMS[i].id, SPECIAL_ITEMS[j].id].sort();
      keys.push(`${sorted[0]}+${sorted[1]}`);
    }
  }
  return keys;
})();

export const TOTAL_DISGUISES = ALL_DISGUISE_KEYS.length; // 211
