import { SPECIAL_ITEMS, SPECIAL_ITEM_MAP, SpecialItemDef } from './ingredients';

export interface DisguiseOutcome {
  /** Canonical sorted key: 'classic' | itemId | `${idA}+${idB}` */
  key: string;
  title: string;
  blurb: string;
  knockQuip: string;
  primaryItem: SpecialItemDef | null;
  secondaryItem: SpecialItemDef | null;
  isMashup: boolean;
}

/**
 * Curated iconic mashup names & razor-sharp host banter!
 */
const CURATED_MASHUPS: Record<string, { title: string; blurb: string; knockQuip: string }> = {
  'marshall-helmet+peppa-boots': {
    title: "Marshall's Muddy Fire-Boot",
    blurb: 'A dalmatian-spotted yellow rain boot with a fire siren. Somehow passes safety inspection.',
    knockQuip: 'Clunk! Feels like fireproof rubber... why is chocolate oozing out the cuff?!',
  },
  'chase-hat+george-dino': {
    title: 'Officer Mr. Dinosaur',
    blurb: 'Grrr! You have the right to remain delicious. Anything you bake can be eaten immediately.',
    knockQuip: 'A toy dino wearing a badge? Tap all you want—only the knife proves it is cake!',
  },
  'derpy-tiger+grinch-hat': {
    title: 'Grinchy Santa Derpy-Tiger',
    blurb: 'Came down Mount Crumpit to steal the snacks, forgot why, and became a brownie instead.',
    knockQuip: 'Huge blank eyes. Fluffy red hat. Zero chance that is a real tiger... right?',
  },
  'crumpit-sleigh+rumi-sword': {
    title: "Rumi's Turbo Crumpit Sleigh-Blade",
    blurb: 'Slices through holiday traffic AND demon energy. Powered entirely by cocoa butter.',
    knockQuip: 'That is either an enchanted holiday vehicle or the wildest brownie ever baked.',
  },
  'huntrix-ramen+stinky-onion': {
    title: 'Stinky K-Pop Noodle Bomb',
    blurb: 'Backstage ramen meets Mount Crumpit onion. Looks questionable. Secretly tastes like heaven.',
    knockQuip: 'Wait—take a sniff! No onion tears at all, just warm chocolate fudge!',
  },
  'grinch-heart+peppa-boots': {
    title: 'Three-Sizes-Bigger Muddy Boots',
    blurb: 'These boots grew three sizes from splashing in pure chocolate fudge puddles.',
    knockQuip: 'Glowing, muddy, and way too heavy to be hollow...',
  },
  'derpy-tiger+peppa-teddy': {
    title: 'Maximum-Cuddle Derpy Teddy',
    blurb: 'Double the plushie cuteness, zero actual stuffing—just wall-to-wall brownie.',
    knockQuip: 'Soft like a stuffed animal... wait, stuffed animals do not leave fudge on your finger!',
  },
  'chase-hat+peppa-car': {
    title: "Chase's Beep-Beep Pig Cruiser",
    blurb: 'Pull over! This suspiciously delicious red convertible is speeding straight for dessert.',
    knockQuip: 'Beep-beep! Solid metal fender? Let the cake server be the judge.',
  },
  'huntrix-lightstick+skye-goggles': {
    title: "Skye's VIP Concert Jet-Stick",
    blurb: 'Front-row seats from 10,000 feet in the air. Do not eat the batteries (they are chocolate).',
    knockQuip: 'Shining brighter than a stadium encore—dare you to cut it in half!',
  },
  'george-dino+stinky-onion': {
    title: 'Stinky-Breath Mr. Dinosaur',
    blurb: 'Grrr! Nobody tell George his favorite dinosaur smells faintly like a Whoville onion.',
    knockQuip: 'A suspiciously glossy green dino. Slice him open to check for fudge!',
  },
  'daddy-glasses+grinch-hat': {
    title: 'Sneaky Expert Santa-Pig',
    blurb: '"Ho ho ho, I am a bit of an expert at disguising brownies!"',
    knockQuip: 'Careful, Daddy Pig insists those glasses are completely real.',
  },
  'max-antler+rubble-scoop': {
    title: "Max's Reindeer Bulldozer",
    blurb: 'Why pull a tiny wooden sleigh when you can plow snow with a giant chocolate digger?',
    knockQuip: 'Clank! Heavy-duty holiday machinery... or is it secretly soft inside?',
  },
  'huntrix-lightstick+saja-lightstick': {
    title: 'Battle-of-the-Bands Mega-Stick',
    blurb: 'HUNTR/X and Saja Boys finally agreed on one thing: brownies rule.',
    knockQuip: 'Two rival concert lightsticks fused into one suspiciously edible masterpiece.',
  },
  'grinch-heart+rumi-sword': {
    title: 'Glowing Heart Tiger-Blade',
    blurb: 'The rarest legendary weapon in the bakery—strictly for slicing into dessert.',
    knockQuip: 'It hums with golden sparkles... and smells like fresh-baked cocoa.',
  },
  'derpy-tiger+george-dino': {
    title: 'Derpy Dino-Tiger Besties',
    blurb: 'One roars, one stares blankly, both are 100% disguised chocolate brownie.',
    knockQuip: 'Double plushie trouble! Swipe the knife to expose the chocolate.',
  },
  'marshall-helmet+crumpit-sleigh': {
    title: 'Fire-Rescue Crumpit Sleigh',
    blurb: 'Sliding down Mount Crumpit with flashing sirens and a sack full of secret fudge.',
    knockQuip: 'Emergency holiday delivery! Wait—why is the sleigh roof squishy?',
  },
  'peppa-car+saja-lightstick': {
    title: 'Soda-Pop Concert Convertible',
    blurb: 'Top down, neon lightsticks up, trunk packed with warm chocolate chunks.',
    knockQuip: 'That paint job looks suspiciously like glossy fondant...',
  },
  'max-antler+ryder-pup-pad': {
    title: 'Reindeer Rescue Pup-Pad',
    blurb: 'Direct hotline between Adventure Bay and Mount Crumpit. Zero battery, maximum fudge.',
    knockQuip: 'Tap the screen all day—it is definitely chocolate underneath!',
  },
  'peppa-teddy+grinch-hat': {
    title: 'Grinch-Mas Snuggle Teddy',
    blurb: 'A cozy teddy bear wearing a stolen Santa hat and hiding a serious brownie secret.',
    knockQuip: 'Too cute to cut? Not when there is chocolate inside!',
  },
  'huntrix-ramen+rubble-scoop': {
    title: 'Bulldozer Ramen Bucket',
    blurb: 'When a regular noodle cup is way too small for a construction-sized appetite.',
    knockQuip: 'Steaming noodles in a digger bucket... wait, slice it to see the truth!',
  },
};

const MASHUP_BLURB_TEMPLATES = [
  (p: SpecialItemDef, s: SpecialItemDef) =>
    `Nobody asked for ${p.name} fused with ${s.name}—and yet it somehow looks straight off "Is It Cake?".`,
  (p: SpecialItemDef, s: SpecialItemDef) =>
    `Looks 100% like ${p.name} wearing ${s.name}. Spoiler alert: the whole thing is secretly brownie.`,
  (p: SpecialItemDef, s: SpecialItemDef) =>
    `The oven just combined ${p.name} and ${s.name} into a museum-grade decoy. Time for the knife test!`,
  (p: SpecialItemDef, s: SpecialItemDef) =>
    `Wait a second—how did ${s.name} end up fused onto ${p.name}?! Slice it open before anyone notices.`,
];

const MASHUP_KNOCK_TEMPLATES = [
  (p: SpecialItemDef, s: SpecialItemDef) =>
    `Knock knock! Feels weirdly solid for a ${s.prefixWord.toLowerCase()} ${p.nounWord.toLowerCase()}...`,
  (p: SpecialItemDef, _s: SpecialItemDef) =>
    `Hold on—why does this ${p.nounWord.toLowerCase()} smell like warm bakery fudge?!`,
  (_p: SpecialItemDef, s: SpecialItemDef) =>
    `Suspiciously glossy! Only a clean slice will prove it isn't actually ${s.name}.`,
];

function deterministicHash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function getDisguiseKey(selectedIds: string[]): string {
  const unique = Array.from(new Set(selectedIds.filter((id) => Boolean(SPECIAL_ITEM_MAP[id]))));
  if (unique.length === 0) return 'classic';
  if (unique.length === 1) return unique[0];
  const sorted = [unique[0], unique[1]].sort();
  return `${sorted[0]}+${sorted[1]}`;
}

export function resolveDisguise(selectedIds: string[]): DisguiseOutcome {
  const key = getDisguiseKey(selectedIds);

  if (key === 'classic') {
    return {
      key: 'classic',
      title: 'Classic Bakery Brownie',
      blurb: 'No wild disguises today—just pure, honest, high-stakes chocolate brownie baking.',
      knockQuip: 'Pure glossy chocolate crust! Slice right down the middle to judge your recipe.',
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
      knockQuip: item.knockQuip,
      primaryItem: item,
      secondaryItem: null,
      isMashup: false,
    };
  }

  const [idA, idB] = key.split('+');
  const itemA = SPECIAL_ITEM_MAP[idA];
  const itemB = SPECIAL_ITEM_MAP[idB];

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
  const hash = deterministicHash(key);
  const title = curated ? curated.title : `${secondary.prefixWord} ${primary.nounWord}`;
  const blurb = curated
    ? curated.blurb
    : MASHUP_BLURB_TEMPLATES[hash % MASHUP_BLURB_TEMPLATES.length](primary, secondary);
  const knockQuip = curated
    ? curated.knockQuip
    : MASHUP_KNOCK_TEMPLATES[hash % MASHUP_KNOCK_TEMPLATES.length](primary, secondary);

  return {
    key,
    title,
    blurb,
    knockQuip,
    primaryItem: primary,
    secondaryItem: secondary,
    isMashup: true,
  };
}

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
