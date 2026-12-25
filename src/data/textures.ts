import { BaseIngredientId, BaseRecipe } from './ingredients';

export type TextureId =
  | 'perfect-fudgy'
  | 'chewy-corner'
  | 'pale-blondie'
  | 'fluffy-cloud'
  | 'sugar-bomb'
  | 'lava-soup'
  | 'rock-brick'
  | 'bitter-zing'
  | 'butter-slide'
  | 'eggy-omelette'
  | 'tiny-crumbly';

export interface TextureHint {
  ingredient: BaseIngredientId;
  direction: 'more' | 'less';
}

export interface BrownieTextureDef {
  id: TextureId;
  name: string;
  shortName: string;
  stars: 1 | 2 | 3;
  reactionLine: string;
  tasteNotes: string;
  badgeColor: string;
  badgeBorder: string;
  crumbFill: string;
  fudgeFill: string;
  crustFill: string;
  discoveryClue: string;
  chompWords: string[];
  hints: TextureHint[];
}

export const BROWNIE_TEXTURES: BrownieTextureDef[] = [
  {
    id: 'perfect-fudgy',
    name: 'Goldilocks Fudge Masterpiece!',
    shortName: 'Perfect Fudgy',
    stars: 3,
    reactionLine: 'Rich, glossy, melt-in-your-mouth perfection. The judges are speechless.',
    tasteNotes: 'Nailed the balance! Glossy crust, dense fudgy center, zero flaws.',
    badgeColor: '#F59E0B',
    badgeBorder: '#B45309',
    crumbFill: '#5C2C16',
    fudgeFill: '#3B1809',
    crustFill: '#7A3E1D',
    discoveryClue: 'Balanced scoops of all 5 basics (try 2 of everything!).',
    chompWords: ['OH YES!', 'SO FUDGY!', 'MASTERPIECE!', 'MELTS!', 'CHEF KISS!', 'ALL GONE!'],
    hints: [],
  },
  {
    id: 'chewy-corner',
    name: 'Chewy Corner-Piece Legend!',
    shortName: 'Chewy Corner',
    stars: 3,
    reactionLine: 'Crackly caramelized edges and ridiculously chewy chocolate center!',
    tasteNotes: 'Extra butter & sugar locked in with steady flour—everyone fights for this slice!',
    badgeColor: '#D97706',
    badgeBorder: '#92400E',
    crumbFill: '#6B3418',
    fudgeFill: '#421C0B',
    crustFill: '#8F4C22',
    discoveryClue: 'All 5 basics, steady flour, plus extra rich butter or sugar!',
    chompWords: ['CRACKLE!', 'SO CHEWY!', 'CORNER KING!', 'CARAMEL!', 'UNREAL!', 'ALL GONE!'],
    hints: [],
  },
  {
    id: 'pale-blondie',
    name: 'Wait... You Baked a Blondie!',
    shortName: 'Secret Blondie',
    stars: 2,
    reactionLine: 'Honestly delicious—except it barely has any chocolate in it!',
    tasteNotes: 'Great dough balance, just way too shy on the cocoa powder.',
    badgeColor: '#D99B4E',
    badgeBorder: '#925B18',
    crumbFill: '#D4A36A',
    fudgeFill: '#B57D3F',
    crustFill: '#E5B97E',
    discoveryClue: 'Balanced dough, but only 1 tiny scoop of Cocoa.',
    chompWords: ['WAIT A SEC...', 'VANILLA?!', 'STILL GOOD!', 'NEEDS COCOA!', 'COOKIE BAR!', 'ALL GONE!'],
    hints: [{ ingredient: 'cocoa', direction: 'more' }],
  },
  {
    id: 'fluffy-cloud',
    name: 'Bouncy Sponge-Cake Cloud',
    shortName: 'Fluffy Cloud',
    stars: 2,
    reactionLine: 'Puffy, airy, and bouncy—you accidentally baked a birthday cake!',
    tasteNotes: 'Heavy flour and eggs lifted it into a fluffy sponge instead of dense fudge.',
    badgeColor: '#38BDF8',
    badgeBorder: '#0284C7',
    crumbFill: '#8A5236',
    fudgeFill: '#6E3E26',
    crustFill: '#A36646',
    discoveryClue: 'Load up on both Eggs and Flour together!',
    chompWords: ['POOF!', 'SO FLUFFY!', 'BOUNCY!', 'CAKE?!', 'CLOUDY!', 'ALL GONE!'],
    hints: [{ ingredient: 'flour', direction: 'less' }],
  },
  {
    id: 'sugar-bomb',
    name: 'Hyper-Glazed Candy Bomb',
    shortName: 'Sugar Bomb',
    stars: 2,
    reactionLine: 'Whoa—more sparkly sugar crystal than brownie. My teeth are vibrating!',
    tasteNotes: 'Max sugar overpowered the cocoa and turned the crust into crackling candy.',
    badgeColor: '#EC4899',
    badgeBorder: '#BE185D',
    crumbFill: '#7D412A',
    fudgeFill: '#A8556F',
    crustFill: '#F472B6',
    discoveryClue: 'Max out the Sugar scoops with light cocoa or flour!',
    chompWords: ['ZING!!', 'SO SWEET!', 'SPARKLY!', 'SUGAR RUSH!', 'ZOOM!', 'ALL GONE!'],
    hints: [
      { ingredient: 'sugar', direction: 'less' },
      { ingredient: 'cocoa', direction: 'more' },
    ],
  },
  {
    id: 'lava-soup',
    name: 'Molten Chocolate Soup',
    shortName: 'Lava Soup',
    stars: 1,
    reactionLine: 'Zero structure! Grab a straw—this brownie is officially a beverage.',
    tasteNotes: 'Without enough flour to hold the batter together, it baked into hot lava.',
    badgeColor: '#F97316',
    badgeBorder: '#C2410C',
    crumbFill: '#4A1F0E',
    fudgeFill: '#2E1106',
    crustFill: '#632B13',
    discoveryClue: 'Skip the Flour (or drown 1 scoop of flour in wet stuff!).',
    chompWords: ['SLURP!', 'GLUG!', 'TOO RUNNY!', 'GET A SPOON!', 'DRIPPY!', 'SLURPED DRY!'],
    hints: [{ ingredient: 'flour', direction: 'more' }],
  },
  {
    id: 'rock-brick',
    name: 'Fossilized Doorstop Brick',
    shortName: 'Rock Brick',
    stars: 1,
    reactionLine: 'CLINK!! Congratulations, you invented edible concrete. The knife wants to quit.',
    tasteNotes: 'Way too dry! Heavy flour without enough butter and eggs turned it to stone.',
    badgeColor: '#78716C',
    badgeBorder: '#44403C',
    crumbFill: '#6B5B53',
    fudgeFill: '#4F423C',
    crustFill: '#8C7A70',
    discoveryClue: 'Max Flour with barely any Butter or Eggs!',
    chompWords: ['CLINK!!', 'OW! HARD!', 'BONK!', 'CHISEL IT!', 'FOSSIL!', 'CRACKED IT!'],
    hints: [
      { ingredient: 'flour', direction: 'less' },
      { ingredient: 'butter', direction: 'more' },
    ],
  },
  {
    id: 'bitter-zing',
    name: '100% Unsweetened Shock!',
    shortName: 'Bitter Shock',
    stars: 1,
    reactionLine: 'Not a single grain of sugar?! Your eyebrows just jumped right off your face.',
    tasteNotes: 'Pure unsweetened cocoa hits like an espresso lightning bolt. Needs sugar!',
    badgeColor: '#7C3AED',
    badgeBorder: '#4C1D95',
    crumbFill: '#2B130B',
    fudgeFill: '#1A0A05',
    crustFill: '#3D1B0F',
    discoveryClue: 'Add Cocoa with ZERO Sugar!',
    chompWords: ['WHOA!!', 'SO BITTER!', 'PUCKER UP!', 'ZAP!!', 'NEEDS SUGAR!', 'SURVIVED IT!'],
    hints: [{ ingredient: 'sugar', direction: 'more' }],
  },
  {
    id: 'butter-slide',
    name: 'Slippery Butter Hockey Puck',
    shortName: 'Butter Slide',
    stars: 1,
    reactionLine: 'WHOOSH! It just hydroplaned straight across the cake stand. Catch it!',
    tasteNotes: 'Way too much butter (or missing egg binder) made a glossy grease slide.',
    badgeColor: '#EAB308',
    badgeBorder: '#A16207',
    crumbFill: '#9A6B2F',
    fudgeFill: '#EAB308',
    crustFill: '#CA8A04',
    discoveryClue: 'Max out Butter while skimping on Eggs or Flour!',
    chompWords: ['SLIP!!', 'WHOOSH!', 'SO GREASY!', 'CATCH IT!', 'ZOOM!', 'SLID AWAY!'],
    hints: [
      { ingredient: 'butter', direction: 'less' },
      { ingredient: 'eggs', direction: 'more' },
    ],
  },
  {
    id: 'eggy-omelette',
    name: 'Breakfast Omelette Impostor',
    shortName: 'Eggy Omelette',
    stars: 1,
    reactionLine: 'BOING!! Did we bake brunch?! It bounces like a spongy chocolate omelette.',
    tasteNotes: 'Zero cocoa or way too many eggs turned dessert into bouncy breakfast.',
    badgeColor: '#FB923C',
    badgeBorder: '#C2410C',
    crumbFill: '#D4A13E',
    fudgeFill: '#B57B26',
    crustFill: '#EAB308',
    discoveryClue: 'Zero Cocoa with Eggs, or max out the Eggs!',
    chompWords: ['BOING!!', 'SCRAMBLED?!', 'BRUNCH?!', 'RUBBERY!', 'SPROING!', 'ALL GONE!'],
    hints: [
      { ingredient: 'eggs', direction: 'less' },
      { ingredient: 'cocoa', direction: 'more' },
    ],
  },
  {
    id: 'tiny-crumbly',
    name: 'Cocoa Dust Bunny Pile',
    shortName: 'Dust Crumbs',
    stars: 1,
    reactionLine: 'POOF! Nothing held together—just a tiny pile of giggly chocolate dust.',
    tasteNotes: 'Barely any ingredients (or zero eggs AND zero butter to bind the dry powder!).',
    badgeColor: '#A8A29E',
    badgeBorder: '#57534E',
    crumbFill: '#8D674B',
    fudgeFill: '#6B4A33',
    crustFill: '#A68164',
    discoveryClue: 'Barely add anything, or skip both Eggs and Butter!',
    chompWords: ['POOF!', 'ACHOO!', 'DUSTY!', 'CRUMBS!', 'SNEEZE!', 'SWEPT UP!'],
    hints: [
      { ingredient: 'eggs', direction: 'more' },
      { ingredient: 'butter', direction: 'more' },
    ],
  },
];

export const TEXTURE_MAP: Record<TextureId, BrownieTextureDef> = Object.fromEntries(
  BROWNIE_TEXTURES.map((t) => [t.id, t])
) as Record<TextureId, BrownieTextureDef>;

/**
 * 100% HONEST BAKING PHYSICS EVALUATOR across all 1,024 base ingredient combinations.
 * Guarantee: ANY recipe missing an ingredient (0 eggs, 0 flour, 0 cocoa, 0 butter, or 0 sugar)
 * or severely unbalanced will NEVER be rated Perfect Fudgy or Chewy Corner!
 */
export function evaluateBrownieTexture(recipe: BaseRecipe): BrownieTextureDef {
  const { eggs, flour, cocoa, butter, sugar } = recipe;
  const total = eggs + flour + cocoa + butter + sugar;

  // 1. Almost empty bowl OR zero wet ingredients (no eggs & no butter) -> Dust Crumbs
  if (total <= 4 || (eggs === 0 && butter === 0)) {
    return TEXTURE_MAP['tiny-crumbly'];
  }

  // 2. Zero flour OR extreme wet-to-flour ratio -> Molten Chocolate Soup
  if (flour === 0 || (flour === 1 && eggs + butter >= 5)) {
    return TEXTURE_MAP['lava-soup'];
  }

  // 3. Zero sugar with any cocoa -> 100% Unsweetened Bitter Shock
  if (sugar === 0 && cocoa >= 1) {
    return TEXTURE_MAP['bitter-zing'];
  }

  // 4. Zero cocoa -> Breakfast Omelette (if eggs present) or Butter Slide (if buttery) or Dust
  if (cocoa === 0) {
    if (eggs >= 1) return TEXTURE_MAP['eggy-omelette'];
    if (butter >= 2) return TEXTURE_MAP['butter-slide'];
    return TEXTURE_MAP['tiny-crumbly'];
  }

  // 5. Zero eggs (no binder!) -> never perfect; physically maps to butter slide, brick, or dust
  if (eggs === 0) {
    if (flour >= 2 && butter <= 1) return TEXTURE_MAP['rock-brick'];
    if (butter >= 2) return TEXTURE_MAP['butter-slide'];
    return TEXTURE_MAP['tiny-crumbly'];
  }

  // 6. Zero butter (no fat!) -> dry concrete brick or crumbly dust
  if (butter === 0) {
    if (flour >= 2) return TEXTURE_MAP['rock-brick'];
    return TEXTURE_MAP['tiny-crumbly'];
  }

  // --- From here down, ALL 5 base ingredients are >= 1! ---

  // 7. Max flour with low fat/moisture -> Fossilized Doorstop Brick
  if (flour === 3 && eggs + butter <= 3) {
    return TEXTURE_MAP['rock-brick'];
  }

  // 8. Max butter with weak dry/sweet structure -> Slippery Butter Hockey Puck
  if (butter === 3 && (flour <= 1 || cocoa <= 1 || sugar <= 1)) {
    return TEXTURE_MAP['butter-slide'];
  }

  // 9. Max eggs without heavy cocoa/butter balance -> Breakfast Omelette Impostor
  if (eggs === 3 && (cocoa <= 1 || (flour <= 2 && butter <= 2))) {
    return TEXTURE_MAP['eggy-omelette'];
  }

  // 10. Max sugar overpowering cocoa or structure -> Hyper-Glazed Candy Bomb
  if (sugar === 3 && (cocoa <= 1 || flour <= 1 || butter <= 1)) {
    return TEXTURE_MAP['sugar-bomb'];
  }

  // 11. Heavy flour + eggs -> Bouncy Sponge-Cake Cloud (too cakey!)
  if (flour === 3 || eggs === 3 || eggs + flour >= 5) {
    return TEXTURE_MAP['fluffy-cloud'];
  }

  // 12. Only 1 scoop of cocoa in otherwise balanced dough -> Secret Vanilla Blondie!
  if (cocoa === 1) {
    return TEXTURE_MAP['pale-blondie'];
  }

  // 13. Extra-rich butter/sugar with balanced flour=2, eggs=1..2, cocoa=2..3 -> Chewy Corner-Piece Legend! (3★)
  if (
    flour === 2 &&
    cocoa >= 2 &&
    butter >= 2 &&
    sugar >= 2 &&
    (butter === 3 || sugar === 3)
  ) {
    return TEXTURE_MAP['chewy-corner'];
  }

  // 14. Remaining balanced Goldilocks zone (eggs 1-2, flour 1-2, cocoa 2-3, butter 1-2, sugar 1-2) -> Perfect Fudgy! (3★)
  return TEXTURE_MAP['perfect-fudgy'];
}

/**
 * Computes visual batter properties for the live bowl & fluid mixing simulation.
 */
export function getBatterVisuals(recipe: BaseRecipe) {
  const { eggs, flour, cocoa, butter, sugar } = recipe;
  const total = eggs + flour + cocoa + butter + sugar;

  const fillLevel = Math.min(1, total / 11);

  let color = '#E9D5B5';
  let swirlColor = '#F5E6CC';
  if (cocoa === 0) {
    color = eggs > butter ? '#F3D27A' : '#EFE0B9';
    swirlColor = '#FFF5D6';
  } else if (cocoa === 1) {
    color = '#B0754D';
    swirlColor = '#CE966E';
  } else if (cocoa === 2) {
    color = '#6D381C';
    swirlColor = '#8E4F2C';
  } else {
    color = '#3E1A09';
    swirlColor = '#663117';
  }

  const wet = eggs + butter;
  const dry = flour + cocoa;
  const consistency: 'empty' | 'runny' | 'thick' | 'just-right' =
    total === 0
      ? 'empty'
      : flour === 0 || wet - dry >= 2
      ? 'runny'
      : (eggs === 0 && butter === 0) || dry - wet >= 2
      ? 'thick'
      : 'just-right';

  return {
    total,
    fillLevel,
    color,
    swirlColor,
    consistency,
    sparkleCount: sugar * 3,
    glossiness: Math.min(1, 0.25 + butter * 0.25),
  };
}
