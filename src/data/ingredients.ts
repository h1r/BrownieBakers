export type BaseIngredientId = 'eggs' | 'flour' | 'cocoa' | 'butter' | 'sugar';

export type BaseRecipe = Record<BaseIngredientId, number>;

export interface BaseIngredientDef {
  id: BaseIngredientId;
  name: string;
  idealMin: number;
  idealMax: number;
  idealTarget: number;
  accentColor: string;
  bgTint: string;
  quipsByCount: [string, string, string, string];
}

export const BASE_INGREDIENTS: BaseIngredientDef[] = [
  {
    id: 'eggs',
    name: 'Eggs',
    idealMin: 1,
    idealMax: 2,
    idealTarget: 2,
    accentColor: '#F59E0B',
    bgTint: '#FFF4D6',
    quipsByCount: [
      'No eggs—hope it holds together!',
      'Crack! One egg in the bowl.',
      'Two eggs! Classic baker move.',
      'Three eggs?! Bold breakfast energy.',
    ],
  },
  {
    id: 'flour',
    name: 'Flour',
    idealMin: 1,
    idealMax: 2,
    idealTarget: 2,
    accentColor: '#D97706',
    bgTint: '#FDF6E7',
    quipsByCount: [
      'Zero flour—prepare for chocolate soup!',
      'A light dusting of flour.',
      'Two scoops of flour. Looking legit!',
      'Three scoops?! That is basically cement.',
    ],
  },
  {
    id: 'cocoa',
    name: 'Cocoa',
    idealMin: 2,
    idealMax: 3,
    idealTarget: 2,
    accentColor: '#7C3F1C',
    bgTint: '#F5E6DC',
    quipsByCount: [
      'Zero cocoa?! In a BROWNIE game?!',
      'Just a tiny whisper of chocolate...',
      'Rich, dark, velvety cocoa!',
      'MAXIMUM CHOCOLATE CHAOS!',
    ],
  },
  {
    id: 'butter',
    name: 'Butter',
    idealMin: 1,
    idealMax: 2,
    idealTarget: 2,
    accentColor: '#EAB308',
    bgTint: '#FEF9D9',
    quipsByCount: [
      'No butter?! Things might get crunchy.',
      'One silky pat of golden butter.',
      'Two pats—rich and glossy!',
      'THREE pats?! Slippery floor warning!',
    ],
  },
  {
    id: 'sugar',
    name: 'Sugar',
    idealMin: 1,
    idealMax: 2,
    idealTarget: 2,
    accentColor: '#EC4899',
    bgTint: '#FCE7F3',
    quipsByCount: [
      'Zero sugar?! Brave. Very brave.',
      'A gentle sprinkle of sweetness.',
      'Sweet spot unlocked!',
      'SUGAR OVERLOAD! Vibrating already!',
    ],
  },
];

/** Start with an EMPTY bowl so every scoop genuinely builds the batter! */
export const EMPTY_BASE_RECIPE: BaseRecipe = {
  eggs: 0,
  flour: 0,
  cocoa: 0,
  butter: 0,
  sugar: 0,
};

export const DEFAULT_BASE_RECIPE: BaseRecipe = { ...EMPTY_BASE_RECIPE };

export type FandomId = 'paw-patrol' | 'peppa-pig' | 'kpop-hunters' | 'the-grinch';

export interface FandomDef {
  id: FandomId;
  name: string;
  shortName: string;
  tabBg: string;
  tabBorder: string;
  tabText: string;
  badgeColor: string;
  shelfBg: string;
}

export const FANDOMS: FandomDef[] = [
  {
    id: 'paw-patrol',
    name: 'Paw Patrol',
    shortName: 'Paw Patrol',
    tabBg: '#4DA6FF',
    tabBorder: '#246EB9',
    tabText: '#FFFFFF',
    badgeColor: '#2E86DE',
    shelfBg: '#EBF5FF',
  },
  {
    id: 'peppa-pig',
    name: 'Peppa Pig',
    shortName: 'Peppa Pig',
    tabBg: '#FF7EB6',
    tabBorder: '#C7437B',
    tabText: '#FFFFFF',
    badgeColor: '#E84393',
    shelfBg: '#FFF0F6',
  },
  {
    id: 'kpop-hunters',
    name: 'K-Pop Demon Hunters',
    shortName: 'K-Pop Hunters',
    tabBg: '#A66CFF',
    tabBorder: '#6932C7',
    tabText: '#FFFFFF',
    badgeColor: '#8C44FF',
    shelfBg: '#F4EEFF',
  },
  {
    id: 'the-grinch',
    name: 'The Grinch',
    shortName: 'The Grinch',
    tabBg: '#63D44F',
    tabBorder: '#2F8A21',
    tabText: '#FFFFFF',
    badgeColor: '#3EB02C',
    shelfBg: '#EEFCEB',
  },
];

export type PatternType =
  | 'pawprints'
  | 'dalmatian'
  | 'clouds'
  | 'hazard-stripes'
  | 'paw-tech'
  | 'mud-splats'
  | 'dino-scales'
  | 'plush-hearts'
  | 'polka-rings'
  | 'racing-stripes'
  | 'tiger-runes'
  | 'neon-stars'
  | 'blue-tiger-stripes'
  | 'noodle-swirls'
  | 'crown-sparkles'
  | 'santa-fluff'
  | 'festive-ribbons'
  | 'candy-stripes'
  | 'glowing-hearts'
  | 'stink-swirls';

export type AuraType =
  | 'stars'
  | 'siren'
  | 'clouds'
  | 'sparks'
  | 'mud'
  | 'music'
  | 'hearts'
  | 'snowflakes'
  | 'stink'
  | 'steam';

export interface SpecialItemDef {
  id: string;
  fandom: FandomId;
  name: string;
  shortName: string;
  dropQuip: string;
  soloTitle: string;
  soloBlurb: string;
  knockQuip: string;
  prefixWord: string;
  nounWord: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  crumbColor: string;
  patternType: PatternType;
  auraType: AuraType;
  attachMode: 'top' | 'front' | 'side';
}

export const SPECIAL_ITEMS: SpecialItemDef[] = [
  // ================= PAW PATROL (5) =================
  {
    id: 'chase-hat',
    fandom: 'paw-patrol',
    name: "Chase's Police Hat",
    shortName: 'Police Hat',
    dropQuip: 'That brownie is officially under arrest for looking too good.',
    soloTitle: "Chase's Police-Cap Brownie",
    soloBlurb: 'Looks like Chase left his officer cap on the cake stand—until the knife goes straight through it.',
    knockQuip: 'Sounds like stiff police fabric... wait, why does it smell like chocolate?',
    prefixWord: 'Officer',
    nounWord: 'Police Cap',
    primaryColor: '#2563EB',
    secondaryColor: '#FACC15',
    accentColor: '#1E3A8A',
    crumbColor: '#60A5FA',
    patternType: 'pawprints',
    auraType: 'siren',
    attachMode: 'top',
  },
  {
    id: 'marshall-helmet',
    fandom: 'paw-patrol',
    name: "Marshall's Fire Helmet",
    shortName: 'Fire Helmet',
    dropQuip: 'Hopefully we do not need the fire hose for the oven.',
    soloTitle: "Marshall's Fire-Helmet Brownie",
    soloBlurb: 'Shiny red safety gear on the outside. Zero actual head protection on the inside.',
    knockQuip: 'Hard glossy plastic... or is it secretly soft fudge?!',
    prefixWord: 'Fired-Up',
    nounWord: 'Fire Helmet',
    primaryColor: '#EF4444',
    secondaryColor: '#FDE047',
    accentColor: '#FFFFFF',
    crumbColor: '#F87171',
    patternType: 'dalmatian',
    auraType: 'siren',
    attachMode: 'top',
  },
  {
    id: 'skye-goggles',
    fandom: 'paw-patrol',
    name: "Skye's Goggles",
    shortName: "Skye's Goggles",
    dropQuip: 'Cleared for takeoff. Expect mild chocolate turbulence.',
    soloTitle: "Skye's Pilot-Goggles Brownie",
    soloBlurb: 'Ready for high-altitude rescue missions—just do not wear them near a warm oven.',
    knockQuip: 'Tink-tink! Those lenses look real... dare you to slice them.',
    prefixWord: 'Sky-High',
    nounWord: 'Pilot Goggles',
    primaryColor: '#F472B6',
    secondaryColor: '#BAE6FD',
    accentColor: '#DB2777',
    crumbColor: '#F9A8D4',
    patternType: 'clouds',
    auraType: 'clouds',
    attachMode: 'front',
  },
  {
    id: 'rubble-scoop',
    fandom: 'paw-patrol',
    name: "Rubble's Digger Scoop",
    shortName: 'Digger Scoop',
    dropQuip: 'Construction rule #1: always lick the digger bucket.',
    soloTitle: "Rubble's Digger-Scoop Brownie",
    soloBlurb: 'Heavy-duty steel construction gear—except it melts if you stare at it too long.',
    knockQuip: 'Looks like solid steel. Only one way to find out...',
    prefixWord: 'Bulldozer',
    nounWord: 'Digger Scoop',
    primaryColor: '#FACC15',
    secondaryColor: '#1F2937',
    accentColor: '#F59E0B',
    crumbColor: '#FDE047',
    patternType: 'hazard-stripes',
    auraType: 'sparks',
    attachMode: 'side',
  },
  {
    id: 'ryder-pup-pad',
    fandom: 'paw-patrol',
    name: "Ryder's Pup Pad",
    shortName: 'Pup Pad',
    dropQuip: 'Wait—did you just drop the high-tech tablet in the batter?!',
    soloTitle: "Ryder's Pup-Pad Brownie",
    soloBlurb: 'No Wi-Fi signal, zero apps, 100% edible. Ryder is going to have questions.',
    knockQuip: 'The screen will not turn on... because it is frosting!',
    prefixWord: 'Pup-Pad',
    nounWord: 'Rescue Tablet',
    primaryColor: '#3B82F6',
    secondaryColor: '#EF4444',
    accentColor: '#93C5FD',
    crumbColor: '#38BDF8',
    patternType: 'paw-tech',
    auraType: 'stars',
    attachMode: 'front',
  },

  // ================= PEPPA PIG (5) =================
  {
    id: 'peppa-boots',
    fandom: 'peppa-pig',
    name: "Peppa's Muddy Boots",
    shortName: 'Muddy Boots',
    dropQuip: 'Good news: that mud is actually fudge. Probably.',
    soloTitle: "Peppa's Muddy-Boot Brownie",
    soloBlurb: 'Fresh out of a puddle and straight onto a fancy cake stand. Do NOT put your foot in this.',
    knockQuip: 'Squeaky rubber boot... or sneaky chocolate cake?',
    prefixWord: 'Muddy',
    nounWord: 'Rain Boot',
    primaryColor: '#FACC15',
    secondaryColor: '#92400E',
    accentColor: '#F97316',
    crumbColor: '#FDE047',
    patternType: 'mud-splats',
    auraType: 'mud',
    attachMode: 'side',
  },
  {
    id: 'george-dino',
    fandom: 'peppa-pig',
    name: "George's Mr. Dinosaur",
    shortName: 'Mr. Dinosaur',
    dropQuip: 'Dine-saw! (He looks mildly concerned about the oven.)',
    soloTitle: "George's Mr. Dinosaur Brownie",
    soloBlurb: 'Grrr! A fierce green dinosaur who is trying very hard not to look delicious.',
    knockQuip: 'Grrr! Wait—a real plastic dinosaur does not smell like fudge!',
    prefixWord: 'Dino-Roar',
    nounWord: 'Mr. Dinosaur',
    primaryColor: '#22C55E',
    secondaryColor: '#86EFAC',
    accentColor: '#15803D',
    crumbColor: '#4ADE80',
    patternType: 'dino-scales',
    auraType: 'stars',
    attachMode: 'side',
  },
  {
    id: 'peppa-teddy',
    fandom: 'peppa-pig',
    name: "Peppa's Teddy",
    shortName: "Peppa's Teddy",
    dropQuip: 'Shhh—Teddy thinks this is a very warm chocolate bubble bath.',
    soloTitle: "Peppa's Snuggle-Teddy Brownie",
    soloBlurb: 'Way too adorable to slice... and yet here we are holding a cake server.',
    knockQuip: 'Soft, fuzzy, suspiciously warm... is Teddy cake?!',
    prefixWord: 'Cuddly',
    nounWord: 'Teddy Bear',
    primaryColor: '#C2824F',
    secondaryColor: '#F43F5E',
    accentColor: '#FDE68A',
    crumbColor: '#FBBF24',
    patternType: 'plush-hearts',
    auraType: 'hearts',
    attachMode: 'top',
  },
  {
    id: 'daddy-glasses',
    fandom: 'peppa-pig',
    name: "Daddy Pig's Glasses",
    shortName: "Daddy's Glasses",
    dropQuip: '"I am a bit of an expert at baking—wait, where are my glasses?"',
    soloTitle: "Daddy Pig's Spectacle Brownie",
    soloBlurb: 'Daddy Pig spent twenty minutes looking for these. Turns out they were in the oven.',
    knockQuip: 'Crystal clear lenses... wait, they are slightly squishy!',
    prefixWord: 'Expert',
    nounWord: 'Pig Glasses',
    primaryColor: '#374151',
    secondaryColor: '#BAE6FD',
    accentColor: '#F472B6',
    crumbColor: '#93C5FD',
    patternType: 'polka-rings',
    auraType: 'stars',
    attachMode: 'front',
  },
  {
    id: 'peppa-car',
    fandom: 'peppa-pig',
    name: 'Red Family Car',
    shortName: 'Red Car',
    dropQuip: 'Put it in park! Actually, drive it straight into the batter.',
    soloTitle: "Peppa's Red-Car Brownie",
    soloBlurb: 'Beep beep! Zero miles per gallon, four chocolate wheels, and an engine made of fudge.',
    knockQuip: 'Honk-honk! Wait, the windshield just dented like cake!',
    prefixWord: 'Beep-Beep',
    nounWord: 'Red Car',
    primaryColor: '#EF4444',
    secondaryColor: '#93C5FD',
    accentColor: '#FACC15',
    crumbColor: '#FCA5A5',
    patternType: 'racing-stripes',
    auraType: 'clouds',
    attachMode: 'side',
  },

  // ================= K-POP DEMON HUNTERS (5) =================
  {
    id: 'rumi-sword',
    fandom: 'kpop-hunters',
    name: "Rumi's Four Tiger Sword",
    shortName: "Rumi's Sword",
    dropQuip: 'Demon-slaying blade meets dessert prep. Honestly iconic.',
    soloTitle: "Rumi's Four-Tiger Sword Brownie",
    soloBlurb: 'Forged in shimmering K-Pop starlight—and 350 degrees of convection heat.',
    knockQuip: 'Glowing magical steel... wait, can you slice a sword with a cake knife?',
    prefixWord: 'Tiger-Blade',
    nounWord: 'Magic Sword',
    primaryColor: '#A855F7',
    secondaryColor: '#FDE047',
    accentColor: '#E9D5FF',
    crumbColor: '#C084FC',
    patternType: 'tiger-runes',
    auraType: 'sparks',
    attachMode: 'side',
  },
  {
    id: 'huntrix-lightstick',
    fandom: 'kpop-hunters',
    name: 'HUNTR/X Lightstick',
    shortName: 'HUNTR/X Stick',
    dropQuip: 'The mixing bowl now has a sold-out world tour.',
    soloTitle: 'HUNTR/X Lightstick Brownie',
    soloBlurb: 'Wave it in the air for the encore—just do not swing it too hard or fudge goes flying.',
    knockQuip: 'Glowing concert merch... or the fanciest dessert backstage?',
    prefixWord: 'Superstar',
    nounWord: 'Lightstick',
    primaryColor: '#9333EA',
    secondaryColor: '#FDE047',
    accentColor: '#F472B6',
    crumbColor: '#E879F9',
    patternType: 'neon-stars',
    auraType: 'music',
    attachMode: 'top',
  },
  {
    id: 'derpy-tiger',
    fandom: 'kpop-hunters',
    name: 'Derpy Tiger',
    shortName: 'Derpy Tiger',
    dropQuip: 'Zero thoughts behind those giant eyes. Just pure chocolate vibes.',
    soloTitle: 'Derpy Tiger Brownie',
    soloBlurb: 'Staring blankly into the middle distance while secretly being made of rich dark chocolate.',
    knockQuip: 'He just blinked... no wait, that is definitely frosting.',
    prefixWord: 'Derpy',
    nounWord: 'Blue Tiger',
    primaryColor: '#38BDF8',
    secondaryColor: '#1E3A8A',
    accentColor: '#FDE047',
    crumbColor: '#38BDF8',
    patternType: 'blue-tiger-stripes',
    auraType: 'stars',
    attachMode: 'top',
  },
  {
    id: 'huntrix-ramen',
    fandom: 'kpop-hunters',
    name: 'HUNTR/X Ramen Cup',
    shortName: 'Ramen Cup',
    dropQuip: 'Spicy backstage noodles in a brownie? Fearless chef energy.',
    soloTitle: 'HUNTR/X Ramen-Cup Brownie',
    soloBlurb: 'Looks like hot cup noodles—plot twist: zero broth, 100% secret chocolate cake.',
    knockQuip: 'Wait... why is there chocolate steam coming off this ramen cup?!',
    prefixWord: 'Noodle-Pop',
    nounWord: 'Ramen Cup',
    primaryColor: '#F97316',
    secondaryColor: '#FDE047',
    accentColor: '#EC4899',
    crumbColor: '#FDBA74',
    patternType: 'noodle-swirls',
    auraType: 'steam',
    attachMode: 'side',
  },
  {
    id: 'saja-lightstick',
    fandom: 'kpop-hunters',
    name: 'Saja Boys Lightstick',
    shortName: 'Saja Stick',
    dropQuip: 'Hold on, the batter just started doing synchronized choreography.',
    soloTitle: 'Saja Boys Lightstick Brownie',
    soloBlurb: 'Too bright to look away, too suspiciously fudgy to be real concert gear.',
    knockQuip: 'Neon glow checked. Solid plastic? Let us test it with the knife.',
    prefixWord: 'Soda-Pop',
    nounWord: 'Saja Lightstick',
    primaryColor: '#06B6D4',
    secondaryColor: '#EC4899',
    accentColor: '#FDE047',
    crumbColor: '#22D3EE',
    patternType: 'crown-sparkles',
    auraType: 'music',
    attachMode: 'top',
  },

  // ================= THE GRINCH (5) =================
  {
    id: 'grinch-hat',
    fandom: 'the-grinch',
    name: "Grinch's Santa Hat",
    shortName: 'Santa Hat',
    dropQuip: 'Smells faintly like Mount Crumpit and holiday mischief.',
    soloTitle: "Grinch's Santa-Hat Brownie",
    soloBlurb: 'He tried to steal dessert from Whoville—and accidentally became dessert himself.',
    knockQuip: 'Fluffy red velvet... with a suspiciously chocolaty crunch.',
    prefixWord: 'Grinchy',
    nounWord: 'Santa Hat',
    primaryColor: '#DC2626',
    secondaryColor: '#4ADE80',
    accentColor: '#FFFFFF',
    crumbColor: '#4ADE80',
    patternType: 'santa-fluff',
    auraType: 'snowflakes',
    attachMode: 'top',
  },
  {
    id: 'max-antler',
    fandom: 'the-grinch',
    name: "Max's Antler",
    shortName: "Max's Antler",
    dropQuip: 'Max did NOT sign up to be a baking ingredient, yet here we are.',
    soloTitle: "Max's Antler Brownie",
    soloBlurb: 'One wobbly reindeer antler tied with a red bow—and zero dogs were baked in this kitchen.',
    knockQuip: 'Woodland branch or sculpted chocolate? Slice to expose the truth!',
    prefixWord: 'Antlered',
    nounWord: 'Reindeer Crown',
    primaryColor: '#A16207',
    secondaryColor: '#EF4444',
    accentColor: '#86EFAC',
    crumbColor: '#D97706',
    patternType: 'festive-ribbons',
    auraType: 'snowflakes',
    attachMode: 'top',
  },
  {
    id: 'crumpit-sleigh',
    fandom: 'the-grinch',
    name: 'Mount Crumpit Sleigh',
    shortName: 'Crumpit Sleigh',
    dropQuip: 'How did an entire wooden sleigh even fit inside a mixing bowl?!',
    soloTitle: 'Mount Crumpit Sleigh Brownie',
    soloBlurb: 'Loaded to the brim with stolen Whoville presents—every single one of them is fudge.',
    knockQuip: 'Solid oak runners? Let us see what the cake knife says about that.',
    prefixWord: 'Crumpit',
    nounWord: 'Mountain Sleigh',
    primaryColor: '#B91C1C',
    secondaryColor: '#FACC15',
    accentColor: '#22C55E',
    crumbColor: '#86EFAC',
    patternType: 'candy-stripes',
    auraType: 'snowflakes',
    attachMode: 'side',
  },
  {
    id: 'grinch-heart',
    fandom: 'the-grinch',
    name: "Grinch's Growing Heart",
    shortName: 'Growing Heart',
    dropQuip: 'Warning: this brownie may grow three sizes in the oven.',
    soloTitle: 'Three-Sizes-Bigger Heart Brownie',
    soloBlurb: 'Started out two sizes too small, came out of the oven practically bursting with chocolate.',
    knockQuip: 'It is glowing! And somehow radiating warm bakery aromas.',
    prefixWord: 'Three-Sizes',
    nounWord: 'Glowing Heart',
    primaryColor: '#F43F5E',
    secondaryColor: '#FDE047',
    accentColor: '#4ADE80',
    crumbColor: '#FB7185',
    patternType: 'glowing-hearts',
    auraType: 'hearts',
    attachMode: 'front',
  },
  {
    id: 'stinky-onion',
    fandom: 'the-grinch',
    name: 'Stinky Onion',
    shortName: 'Stinky Onion',
    dropQuip: 'Oh no. You actually put a whole stinky onion in the brownies. Respect.',
    soloTitle: 'Grinch Stinky-Onion Brownie',
    soloBlurb: 'Looks like the Grinch’s favorite midnight snack—plot twist, zero tears, pure chocolate!',
    knockQuip: 'Phew! Wait... lean closer. It actually smells like bakery fudge?!',
    prefixWord: 'Stinky',
    nounWord: 'Crunch Onion',
    primaryColor: '#9333EA',
    secondaryColor: '#84CC16',
    accentColor: '#D9F99D',
    crumbColor: '#A3E635',
    patternType: 'stink-swirls',
    auraType: 'stink',
    attachMode: 'side',
  },
];

export const SPECIAL_ITEM_MAP: Record<string, SpecialItemDef> = Object.fromEntries(
  SPECIAL_ITEMS.map((item) => [item.id, item])
);
