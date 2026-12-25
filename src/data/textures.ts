import { BaseIngredientId, BaseRecipe } from './ingredients';

export type TextureId =
  | 'perfect-fudgy'
  | 'chewy-corner'
  | 'fluffy-cloud'
  | 'lava-soup'
  | 'rock-brick'
  | 'sugar-bomb'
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
  spokenLine: string;
  badgeColor: string;
  badgeBorder: string;
  crumbFill: string;
  fudgeFill: string;
  crustFill: string;
  /** Clue shown in Brownie Book when undiscovered */
  discoveryClue: string;
  chompWord: string;
  hints: TextureHint[];
}

export const BROWNIE_TEXTURES: BrownieTextureDef[] = [
  {
    id: 'perfect-fudgy',
    name: 'Perfect Fudgy Masterpiece!',
    shortName: 'Perfect Fudgy',
    stars: 3,
    reactionLine: 'Gooey, rich, and melt-in-your-mouth amazing!',
    spokenLine: 'Three stars! Perfect Fudgy Masterpiece! Yummy!',
    badgeColor: '#F59E0B',
    badgeBorder: '#B45309',
    crumbFill: '#5C2C16',
    fudgeFill: '#3B1809',
    crustFill: '#7A3E1D',
    discoveryClue: 'Balanced scoops of everything (try 2 of each!)',
    chompWord: 'YUM!!',
    hints: [],
  },
  {
    id: 'chewy-corner',
    name: 'Chewy Corner-Piece Champ!',
    shortName: 'Chewy Corner',
    stars: 3,
    reactionLine: 'Crisp crackly edges and super chewy chocolate center!',
    spokenLine: 'Three stars! Chewy Corner-Piece Champion! So chewy!',
    badgeColor: '#D97706',
    badgeBorder: '#92400E',
    crumbFill: '#6B3418',
    fudgeFill: '#421C0B',
    crustFill: '#8F4C22',
    discoveryClue: 'Rich cocoa, butter & sugar with steady flour!',
    chompWord: 'CHEWY!!',
    hints: [],
  },
  {
    id: 'fluffy-cloud',
    name: 'Fluffy Cake-y Cloud!',
    shortName: 'Fluffy Cloud',
    stars: 2,
    reactionLine: 'Puffy, bouncy, and light like a chocolate cloud!',
    spokenLine: 'Two stars! Fluffy Cake-y Cloud Brownie! So bouncy!',
    badgeColor: '#38BDF8',
    badgeBorder: '#0284C7',
    crumbFill: '#8A5236',
    fudgeFill: '#6E3E26',
    crustFill: '#A36646',
    discoveryClue: 'Lots of eggs and flour together!',
    chompWord: 'POOF!!',
    hints: [{ ingredient: 'flour', direction: 'less' }],
  },
  {
    id: 'lava-soup',
    name: 'Gooey Lava Soup!',
    shortName: 'Lava Soup',
    stars: 2,
    reactionLine: 'Whoa! It is oozing everywhere — grab a spoon!',
    spokenLine: 'Whoa! Gooey Lava Soup! Slurp it up!',
    badgeColor: '#F97316',
    badgeBorder: '#C2410C',
    crumbFill: '#4A1F0E',
    fudgeFill: '#2E1106',
    crustFill: '#632B13',
    discoveryClue: 'Skip the flour for molten chocolate lava!',
    chompWord: 'SLURP!!',
    hints: [{ ingredient: 'flour', direction: 'more' }],
  },
  {
    id: 'sugar-bomb',
    name: 'Ultra Sugar Sparkle Bomb!',
    shortName: 'Sugar Bomb',
    stars: 2,
    reactionLine: 'Whoa, SO SWEET! Rainbow sugar sparkles everywhere!',
    spokenLine: 'Two stars! Ultra Sugar Sparkle Bomb! Super sweet!',
    badgeColor: '#EC4899',
    badgeBorder: '#BE185D',
    crumbFill: '#7D412A',
    fudgeFill: '#A8556F',
    crustFill: '#F472B6',
    discoveryClue: 'Max out the Sugar scoops!',
    chompWord: 'ZING!!',
    hints: [{ ingredient: 'sugar', direction: 'less' }],
  },
  {
    id: 'rock-brick',
    name: 'Brick-Hard Rock Brownie!',
    shortName: 'Rock Brick',
    stars: 1,
    reactionLine: 'CLINK! Careful, it is hard as a dinosaur fossil!',
    spokenLine: 'Oops! Brick-Hard Rock Brownie! Clink clank!',
    badgeColor: '#78716C',
    badgeBorder: '#44403C',
    crumbFill: '#6B5B53',
    fudgeFill: '#4F423C',
    crustFill: '#8C7A70',
    discoveryClue: 'Max Flour with barely any Butter or Eggs!',
    chompWord: 'CLINK!!',
    hints: [
      { ingredient: 'flour', direction: 'less' },
      { ingredient: 'butter', direction: 'more' },
    ],
  },
  {
    id: 'bitter-zing',
    name: 'Bitter Dark-Choco Zing!',
    shortName: 'Bitter Zing',
    stars: 1,
    reactionLine: 'WHOA! Pucker up — super strong dark cocoa with zero sugar!',
    spokenLine: 'Whoa! Bitter Dark-Choco Zing! Needs some sugar!',
    badgeColor: '#7C3AED',
    badgeBorder: '#4C1D95',
    crumbFill: '#2B130B',
    fudgeFill: '#1A0A05',
    crustFill: '#3D1B0F',
    discoveryClue: 'Lots of Cocoa with ZERO Sugar!',
    chompWord: 'WHOA!!',
    hints: [{ ingredient: 'sugar', direction: 'more' }],
  },
  {
    id: 'butter-slide',
    name: 'Slippery Butter Slide!',
    shortName: 'Butter Slide',
    stars: 1,
    reactionLine: 'Whoopsie! So buttery it is sliding off the stand!',
    spokenLine: 'Haha! Slippery Butter Slide! Catch that brownie!',
    badgeColor: '#EAB308',
    badgeBorder: '#A16207',
    crumbFill: '#9A6B2F',
    fudgeFill: '#EAB308',
    crustFill: '#CA8A04',
    discoveryClue: 'Max out the Butter scoops!',
    chompWord: 'SLIP!!',
    hints: [{ ingredient: 'butter', direction: 'less' }],
  },
  {
    id: 'eggy-omelette',
    name: 'Eggy Omelette Brownie!',
    shortName: 'Eggy Omelette',
    stars: 1,
    reactionLine: 'BOING! Did we bake breakfast?! It bounces like an omelette!',
    spokenLine: 'Boing! Eggy Omelette Brownie! Too many eggs!',
    badgeColor: '#FB923C',
    badgeBorder: '#C2410C',
    crumbFill: '#D4A13E',
    fudgeFill: '#B57B26',
    crustFill: '#EAB308',
    discoveryClue: 'Max Eggs with low Cocoa!',
    chompWord: 'BOING!!',
    hints: [
      { ingredient: 'eggs', direction: 'less' },
      { ingredient: 'cocoa', direction: 'more' },
    ],
  },
  {
    id: 'tiny-crumbly',
    name: 'Tiny Crumbly Dust Pile!',
    shortName: 'Crumbly Dust',
    stars: 1,
    reactionLine: 'Poof! Barely enough batter — it turned into giggling crumbs!',
    spokenLine: 'Poof! Tiny Crumbly Dust Pile! Add more scoops next time!',
    badgeColor: '#A8A29E',
    badgeBorder: '#57534E',
    crumbFill: '#8D674B',
    fudgeFill: '#6B4A33',
    crustFill: '#A68164',
    discoveryClue: 'Barely add any base ingredients at all!',
    chompWord: 'POOF!!',
    hints: [
      { ingredient: 'cocoa', direction: 'more' },
      { ingredient: 'flour', direction: 'more' },
    ],
  },
];

export const TEXTURE_MAP: Record<TextureId, BrownieTextureDef> = Object.fromEntries(
  BROWNIE_TEXTURES.map((t) => [t.id, t])
) as Record<TextureId, BrownieTextureDef>;

/**
 * Deterministically evaluates the 5 base ingredient proportions (each 0..3)
 * into one of the 10 distinct brownie texture & competency outcomes.
 */
export function evaluateBrownieTexture(recipe: BaseRecipe): BrownieTextureDef {
  const { eggs, flour, cocoa, butter, sugar } = recipe;
  const total = eggs + flour + cocoa + butter + sugar;

  // 1. Barely any base ingredients -> Tiny Crumbly Dust Pile
  if (total <= 4) {
    return TEXTURE_MAP['tiny-crumbly'];
  }

  // 2. Max flour & too dry -> Brick-Hard Rock Brownie
  if (flour === 3 && butter + eggs <= 2) {
    return TEXTURE_MAP['rock-brick'];
  }

  // 3. No flour or super runny wet ratio -> Gooey Lava Soup
  if (flour === 0 || (flour === 1 && butter + eggs >= 5)) {
    return TEXTURE_MAP['lava-soup'];
  }

  // 4. Zero sugar with cocoa -> Bitter Dark-Choco Zing!
  if (sugar === 0 && cocoa >= 2) {
    return TEXTURE_MAP['bitter-zing'];
  }

  // 5. Max eggs & low cocoa -> Eggy Omelette Brownie
  if (eggs === 3 && cocoa <= 1) {
    return TEXTURE_MAP['eggy-omelette'];
  }

  // 6. Max butter & not balanced into chewy corner -> Slippery Butter Slide
  if (butter === 3 && (flour <= 1 || cocoa <= 1 || sugar <= 1)) {
    return TEXTURE_MAP['butter-slide'];
  }

  // 7. Max sugar with low cocoa -> Ultra Sugar Sparkle Bomb
  if (sugar === 3 && cocoa <= 1) {
    return TEXTURE_MAP['sugar-bomb'];
  }

  // 8. High eggs + high flour -> Fluffy Cake-y Cloud
  if (eggs + flour >= 5 && butter <= 2) {
    return TEXTURE_MAP['fluffy-cloud'];
  }

  // 9. Extra-rich chewy corner-piece zone (3 stars!)
  if (
    cocoa >= 2 &&
    flour >= 1 &&
    flour <= 2 &&
    eggs >= 1 &&
    eggs <= 2 &&
    butter >= 2 &&
    sugar >= 2 &&
    (butter === 3 || sugar === 3 || cocoa === 3)
  ) {
    return TEXTURE_MAP['chewy-corner'];
  }

  // 10. Goldilocks Perfect Fudgy Masterpiece! (3 stars!)
  if (
    eggs >= 1 &&
    eggs <= 2 &&
    flour >= 1 &&
    flour <= 2 &&
    cocoa >= 2 &&
    butter >= 1 &&
    butter <= 2 &&
    sugar >= 1 &&
    sugar <= 2
  ) {
    return TEXTURE_MAP['perfect-fudgy'];
  }

  // Edge-case tie-breakers so every single combination lands on the most logical funny texture
  if (sugar === 3) return TEXTURE_MAP['sugar-bomb'];
  if (butter === 3) return TEXTURE_MAP['butter-slide'];
  if (flour === 3) return TEXTURE_MAP['rock-brick'];
  if (eggs === 3) return TEXTURE_MAP['eggy-omelette'];
  if (cocoa === 0) return TEXTURE_MAP['eggy-omelette'];
  if (sugar === 0) return TEXTURE_MAP['bitter-zing'];

  return TEXTURE_MAP['perfect-fudgy'];
}

/**
 * Computes visual batter properties for the live mixing bowl in Step 1 & Step 3.
 */
export function getBatterVisuals(recipe: BaseRecipe) {
  const { eggs, flour, cocoa, butter, sugar } = recipe;
  const total = eggs + flour + cocoa + butter + sugar;

  // Fill level: 0..1
  const fillLevel = Math.min(1, total / 12);

  // Color shifts from pale egg-butter cream to rich deep chocolate
  let color = '#E9D5B5';
  let swirlColor = '#F5E6CC';
  if (cocoa === 0) {
    color = eggs > butter ? '#F3D27A' : '#EFE0B9';
    swirlColor = '#FFF5D6';
  } else if (cocoa === 1) {
    color = '#A66C46';
    swirlColor = '#C48A62';
  } else if (cocoa === 2) {
    color = '#6D381C';
    swirlColor = '#8E4F2C';
  } else {
    color = '#431E0C';
    swirlColor = '#663117';
  }

  // Viscosity label for subtle visual feedback
  const wet = eggs + butter;
  const dry = flour + cocoa;
  const consistency: 'empty' | 'runny' | 'thick' | 'just-right' =
    total === 0
      ? 'empty'
      : wet - dry >= 2
      ? 'runny'
      : dry - wet >= 2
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
