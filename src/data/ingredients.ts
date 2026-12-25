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
  spokenName: string;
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
    spokenName: 'Eggs',
  },
  {
    id: 'flour',
    name: 'Flour',
    idealMin: 1,
    idealMax: 2,
    idealTarget: 2,
    accentColor: '#D97706',
    bgTint: '#FDF6E7',
    spokenName: 'Flour',
  },
  {
    id: 'cocoa',
    name: 'Cocoa',
    idealMin: 2,
    idealMax: 3,
    idealTarget: 2,
    accentColor: '#7C3F1C',
    bgTint: '#F5E6DC',
    spokenName: 'Cocoa',
  },
  {
    id: 'butter',
    name: 'Butter',
    idealMin: 1,
    idealMax: 2,
    idealTarget: 2,
    accentColor: '#EAB308',
    bgTint: '#FEF9D9',
    spokenName: 'Butter',
  },
  {
    id: 'sugar',
    name: 'Sugar',
    idealMin: 1,
    idealMax: 2,
    idealTarget: 2,
    accentColor: '#EC4899',
    bgTint: '#FCE7F3',
    spokenName: 'Sugar',
  },
];

export const DEFAULT_BASE_RECIPE: BaseRecipe = {
  eggs: 2,
  flour: 2,
  cocoa: 2,
  butter: 2,
  sugar: 2,
};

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
  spokenDrop: string;
  soloTitle: string;
  soloBlurb: string;
  prefixWord: string;
  nounWord: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  crumbColor: string;
  patternType: PatternType;
  auraType: AuraType;
  /** Where item B attaches when fused as a topper/accessory onto item A */
  attachMode: 'top' | 'front' | 'side';
}

export const SPECIAL_ITEMS: SpecialItemDef[] = [
  // ================= PAW PATROL (5) =================
  {
    id: 'chase-hat',
    fandom: 'paw-patrol',
    name: "Chase's Police Hat",
    shortName: 'Police Hat',
    spokenDrop: "Chase's Police Hat! Chase is on the brownie case!",
    soloTitle: "Chase's Police-Cap Brownie!",
    soloBlurb: 'Looks like a shiny blue officer cap — slice it to bust the chocolate!',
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
    spokenDrop: "Marshall's Fire Helmet! Fired up for brownies!",
    soloTitle: "Marshall's Fire-Helmet Brownie!",
    soloBlurb: 'A glossy red rescue helmet — totally packed with gooey fudge!',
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
    spokenDrop: "Skye's Goggles! Let's take to the sky!",
    soloTitle: "Skye's Pilot-Goggles Brownie!",
    soloBlurb: 'Pink aviator goggles ready for takeoff — with sweet chocolate inside!',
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
    spokenDrop: "Rubble's Digger Scoop! Rubble on the double!",
    soloTitle: "Rubble's Digger-Scoop Brownie!",
    soloBlurb: 'A heavy-duty yellow digger bucket built out of solid chocolate fudge!',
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
    spokenDrop: "Ryder's Pup Pad! Calling all brownie bakers!",
    soloTitle: "Ryder's Pup-Pad Brownie!",
    soloBlurb: 'Looks like a high-tech rescue tablet — surprise, it is delicious cake!',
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
    spokenDrop: "Peppa's Muddy Boots! Splish splash in muddy puddles!",
    soloTitle: "Peppa's Muddy-Boot Brownie!",
    soloBlurb: 'Bright yellow puddle boots — and the mud is actually chocolate fudge!',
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
    spokenDrop: "George's Mr. Dinosaur! Grrr, dine-saw!",
    soloTitle: "Mr. Dinosaur's Secret Brownie!",
    soloBlurb: 'Grrr! A cute green toy dino hiding a mega fudgy surprise inside!',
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
    spokenDrop: "Peppa's Teddy! So soft and snuggles!",
    soloTitle: "Peppa's Snuggle-Teddy Brownie!",
    soloBlurb: 'Too cute to slice — wait, it is actually a warm chocolate brownie!',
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
    spokenDrop: "Daddy Pig's Glasses! Now I can see the brownies!",
    soloTitle: "Daddy Pig's Spectacle Brownie!",
    soloBlurb: 'I am a bit of an expert at baking brownies... slice to see!',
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
    spokenDrop: 'Red Family Car! Beep beep, off to the bakery!',
    soloTitle: 'Peppa Red-Car Brownie!',
    soloBlurb: 'Beep beep! Drive this bouncy red car straight onto your cake stand!',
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
    spokenDrop: "Rumi's Four Tiger Sword! How it's done!",
    soloTitle: "Rumi's Tiger-Sword Brownie!",
    soloBlurb: 'A shimmering lavender pop-star blade — secretly solid chocolate fudge!',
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
    spokenDrop: 'Huntrix Lightstick! Put your lightsticks in the air!',
    soloTitle: 'HUNTR/X Concert-Lightstick Brownie!',
    soloBlurb: 'Glowing purple concert magic on the outside, rich brownie on the inside!',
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
    spokenDrop: 'Derpy Tiger! The cutest goofy blue tiger!',
    soloTitle: 'Derpy Blue-Tiger Brownie!',
    soloBlurb: 'Big goofy eyes, fuzzy blue stripes, and 100% chocolate brownie inside!',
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
    spokenDrop: 'Huntrix Ramen Cup! Snack time before the concert!',
    soloTitle: 'HUNTR/X Ramen-Cup Brownie!',
    soloBlurb: 'Steaming backstage cup noodles... wait, slice it! It is brownie!',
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
    spokenDrop: 'Saja Boys Lightstick! Soda Pop concert glow!',
    soloTitle: 'Saja-Boys Lightstick Brownie!',
    soloBlurb: 'Electric cyan-and-pink concert glow hiding a mega chocolaty beat!',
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
    spokenDrop: "Grinch's Santa Hat! Sneaky green holiday fun!",
    soloTitle: "Grinch's Santa-Hat Brownie!",
    soloBlurb: 'Fluffy red hat with a peek of fuzzy green fur — packed with sweet fudge!',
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
    spokenDrop: "Max's Antler! Good boy, Max!",
    soloTitle: "Max's Reindeer-Antler Brownie!",
    soloBlurb: 'One wobbly antler tied with a red bow — and delicious brownie underneath!',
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
    spokenDrop: 'Mount Crumpit Sleigh! Whoosh down the mountain!',
    soloTitle: 'Mount Crumpit Sleigh Brownie!',
    soloBlurb: 'Zooming straight from Whoville with a giant sack of hidden chocolate!',
    prefixWord: 'Turbo-Sleigh',
    nounWord: 'Crumpit Sleigh',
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
    spokenDrop: "Grinch's Growing Heart! It grew three sizes today!",
    soloTitle: 'Three-Sizes-Bigger Heart Brownie!',
    soloBlurb: 'A glowing giant heart bursting with warm, gooey chocolate love!',
    prefixWord: 'Big-Heart',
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
    spokenDrop: 'Stinky Onion! Phew! Smelly onion in the brownies!',
    soloTitle: 'Grinch Stinky-Onion Brownie!',
    soloBlurb: 'Phew!! Looks like a crunchy stinky onion — surprise, it tastes like chocolate!',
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
