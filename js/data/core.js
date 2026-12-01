// ============================================================
//  THE END OF ABYSS — core content definitions
//  All content is original. No external assets are required.
// ============================================================

export const RARITIES = {
  common:    { name: 'Common',    color: '#aaa49a', glow: 'rgba(170,164,154,.22)' },
  uncommon:  { name: 'Uncommon',  color: '#67c985', glow: 'rgba(103,201,133,.30)' },
  rare:      { name: 'Rare',      color: '#5ba7e8', glow: 'rgba(91,167,232,.35)' },
  epic:      { name: 'Epic',      color: '#b174e8', glow: 'rgba(177,116,232,.42)' },
  legendary: { name: 'Legendary', color: '#e7a94e', glow: 'rgba(231,169,78,.50)' },
  mythic:    { name: 'Mythic',    color: '#f05a6f', glow: 'rgba(240,90,111,.58)' },
};

export const TIERS = {
  normal:   { name: 'Common',           color: '#c0bbb2', mult: 1.0 },
  enhanced: { name: 'Enhanced',         color: '#7fd08d', mult: 1.18 },
  elite:    { name: 'Elite',            color: '#bb7df0', mult: 1.55 },
  rare:     { name: 'Rare',             color: '#6eb6f2', mult: 1.35 },
  named:    { name: 'Named',            color: '#f0c56a', mult: 1.85 },
  boss:     { name: 'Boss',             color: '#f06464', mult: 2.8 },
  calamity: { name: 'Abyssal Calamity', color: '#ff4fa3', mult: 4.4 },
};

export const ELEMENTS = {
  physical: { name: 'Physical', color: '#d9d2c4', icon: '✦' },
  fire:     { name: 'Fire',     color: '#ef7b45', icon: '◉' },
  frost:    { name: 'Frost',    color: '#76c9e8', icon: '❄' },
  light:    { name: 'Light',    color: '#f2dda0', icon: '✧' },
  shadow:   { name: 'Shadow',   color: '#a77be0', icon: '☾' },
  poison:   { name: 'Poison',   color: '#88b94b', icon: '☠' },
  void:     { name: 'Void',     color: '#ec4f9a', icon: '◎' },
};

// Five playable classes. Attributes are intentionally lopsided:
// a class is a promise about how the game will feel.
export const CLASSES = {
  warrior: {
    id: 'warrior', name: 'Warrior', title: 'The Red Pilgrim',
    color: '#c75a43', accent: '#f0a36b', icon: 'warrior',
    weapon: 'Rusted Greatblade',
    lore: 'You were the first to walk into the smoke and the last to leave. The Abyss has taken everything you loved; you carry the axe because grief needs a shape.',
    style: 'Relentless melee pressure. Builds Wrath when struck, turning pain into killing power.',
    base: { hp: 15, atk: 14, def: 11, agi: 8, int: 5, luck: 6 },
    growth: { hp: 1.05, atk: 1.35, def: .9, agi: .45, int: .18, luck: .38 },
    attackType: 'melee', attackRange: 40, attackArc: 1.35, attackCd: .44,
    resource: 'Wrath', resourceColor: '#e05e45',
    abilities: ['rend', 'warcry', 'whirlwind', 'execution'],
    startingGear: ['rusted_greatblade', 'travel_cloak'],
    story: 'The smoke took your village. You remember the shape of the thing that smiled in it.',
  },
  knight: {
    id: 'knight', name: 'Knight', title: 'The Last Vow',
    color: '#c7b36b', accent: '#f1e0a2', icon: 'knight',
    weapon: 'Oathkeeper Spear',
    lore: 'Your order swore to hold the gate until dawn. Dawn never came. You are still holding it.',
    style: 'A wall that moves. Blocks a portion of all damage and punishes enemies that break against you.',
    base: { hp: 18, atk: 11, def: 17, agi: 7, int: 7, luck: 5 },
    growth: { hp: 1.28, atk: .95, def: 1.45, agi: .32, int: .28, luck: .28 },
    attackType: 'melee', attackRange: 42, attackArc: 1.6, attackCd: .58,
    resource: 'Vow', resourceColor: '#e8cf78',
    abilities: ['shieldbash', 'aegis', 'holylance', 'unbroken'],
    startingGear: ['oathkeeper_spear', 'travel_cloak'],
    story: 'Your shield bears seven names. Six are dead. The seventh is yours, and it is fading.',
  },
  mage: {
    id: 'mage', name: 'Mage', title: 'The Starless Scholar',
    color: '#7f8fdf', accent: '#b9c7ff', icon: 'mage',
    weapon: 'Ashwood Focus',
    lore: 'You read the forbidden ledgers and learned the sky was not empty. It was an eyelid. You have been waiting for it to open ever since.',
    style: 'Fragile artillery. Ranged bolts, area denial, and catastrophic spells paid for in mana.',
    base: { hp: 9, atk: 7, def: 6, agi: 8, int: 19, luck: 8 },
    growth: { hp: .46, atk: .52, def: .35, agi: .5, int: 1.8, luck: .55 },
    attackType: 'ranged', attackRange: 190, attackArc: 0, attackCd: .5,
    resource: 'Aether', resourceColor: '#8e9cf2',
    abilities: ['emberbolt', 'frostnova', 'voidrift', 'starfall'],
    startingGear: ['ashwood_focus', 'travel_cloak'],
    story: 'The constellations were never stars. They were teeth in a very old mouth.',
  },
  assassin: {
    id: 'assassin', name: 'Assassin', title: 'The Quiet Debt',
    color: '#8c6bb1', accent: '#d1a7f2', icon: 'assassin',
    weapon: 'Hollow Fang',
    lore: 'You killed for coin until a client paid you with a memory of your own death. Now you are trying to collect the rest of the debt.',
    style: 'Glass-cannon precision. Backstabs, poison, and critical strikes reward positioning and patience.',
    base: { hp: 10, atk: 13, def: 7, agi: 17, int: 6, luck: 12 },
    growth: { hp: .55, atk: 1.22, def: .38, agi: 1.6, int: .25, luck: .95 },
    attackType: 'melee', attackRange: 34, attackArc: 1.1, attackCd: .28,
    resource: 'Focus', resourceColor: '#b782e0',
    abilities: ['venomfang', 'shadowstep', 'knifefan', 'deathmark'],
    startingGear: ['hollow_fang', 'travel_cloak'],
    story: 'You have killed forty-one people. You remember every face except your own.',
  },
  cleric: {
    id: 'cleric', name: 'Cleric', title: 'The Hollow Hymn',
    color: '#c8a66e', accent: '#f6e2b0', icon: 'cleric',
    weapon: 'Reliquary Mace',
    lore: 'The cathedral taught you that light is a loan. You have spent your whole life paying interest in blood.',
    style: 'Attrition and restoration. Trade health for holy fire, then mend what remains.',
    base: { hp: 12, atk: 9, def: 11, agi: 8, int: 15, luck: 8 },
    growth: { hp: .78, atk: .75, def: .82, agi: .4, int: 1.35, luck: .55 },
    attackType: 'melee', attackRange: 38, attackArc: 1.25, attackCd: .5,
    resource: 'Grace', resourceColor: '#e7cd8b',
    abilities: ['smite', 'mend', 'sanctuary', 'judgment'],
    startingGear: ['reliquary_mace', 'travel_cloak'],
    story: 'You buried the last congregation yourself. The hymn you sang is still echoing somewhere below.',
  },
};

// Each ability is authored to feel distinct. Types are consumed by the
// combat resolver in game.js.
export const ABILITIES = {
  // ---------------------------------------------------- Warrior
  rend: {
    name: 'Rend', icon: '🩸', cost: 9, cd: 3.4, level: 1, type: 'cone',
    element: 'physical', power: 1.75, range: 62, arc: 1.4,
    desc: 'A brutal arc that causes bleeding. Bleeding enemies take damage over time.',
    effect: 'bleed',
  },
  warcry: {
    name: 'War Cry', icon: '🔥', cost: 18, cd: 14, level: 3, type: 'buff',
    element: 'physical', duration: 8,
    desc: 'Scream defiance. +35% attack and +15% speed for 8 seconds. Terrifies weak enemies.',
    effect: 'warcry',
  },
  whirlwind: {
    name: 'Whirlwind', icon: '🌀', cost: 24, cd: 8, level: 6, type: 'aoe',
    element: 'physical', power: 1.35, range: 74, hits: 3,
    desc: 'Three spinning strikes around you. Each hit can stagger.',
    effect: 'stagger',
  },
  execution: {
    name: 'Execution', icon: '🪓', cost: 34, cd: 18, level: 10, type: 'strike',
    element: 'physical', power: 3.6, range: 72,
    desc: 'A single annihilating blow. Deals triple damage to targets below 30% health.',
    effect: 'execute',
  },
  // ---------------------------------------------------- Knight
  shieldbash: {
    name: 'Shield Bash', icon: '🛡', cost: 10, cd: 4.2, level: 1, type: 'cone',
    element: 'physical', power: 1.1, range: 46, arc: 1.5,
    desc: 'Slam your shield forward, stunning enemies for 1.3 seconds.',
    effect: 'stun',
  },
  aegis: {
    name: 'Aegis', icon: '◈', cost: 20, cd: 15, level: 3, type: 'buff',
    element: 'light', duration: 6,
    desc: 'A sunlit barrier absorbs damage and reflects a portion of it. +60% damage reduction.',
    effect: 'aegis',
  },
  holylance: {
    name: 'Holy Lance', icon: '✧', cost: 22, cd: 7, level: 6, type: 'projectile',
    element: 'light', power: 2.1, speed: 270, pierce: 2,
    desc: 'Hurl a spear of pale light that pierces up to three enemies.',
    effect: 'pierce',
  },
  unbroken: {
    name: 'Unbroken', icon: '☀', cost: 40, cd: 28, level: 10, type: 'buff',
    element: 'light', duration: 4,
    desc: 'Become invulnerable for 1.5 seconds and restore 22% of maximum health.',
    effect: 'unbroken',
  },
  // ---------------------------------------------------- Mage
  emberbolt: {
    name: 'Ember Bolt', icon: '✹', cost: 7, cd: 1.1, level: 1, type: 'projectile',
    element: 'fire', power: 1.5, speed: 320,
    desc: 'A dart of living fire. Cheap, fast, and it burns.',
    effect: 'burn',
  },
  frostnova: {
    name: 'Frost Nova', icon: '❄', cost: 20, cd: 7, level: 3, type: 'nova',
    element: 'frost', power: 1.35, range: 105,
    desc: 'A ring of killing cold. Slows enemies by 55% for 3 seconds.',
    effect: 'slow',
  },
  voidrift: {
    name: 'Void Rift', icon: '◎', cost: 30, cd: 12, level: 6, type: 'rift',
    element: 'void', power: 2.0, range: 120,
    desc: 'Tear a hole in space. Pulls enemies inward and damages them repeatedly.',
    effect: 'pull',
  },
  starfall: {
    name: 'Starfall', icon: '★', cost: 46, cd: 22, level: 10, type: 'meteors',
    element: 'fire', power: 2.8, count: 5,
    desc: 'Call down five falling stars. Each impact scorches a wide area.',
    effect: 'burn',
  },
  // ---------------------------------------------------- Assassin
  venomfang: {
    name: 'Venom Fang', icon: '☠', cost: 8, cd: 3.2, level: 1, type: 'strike',
    element: 'poison', power: 1.5, range: 46,
    desc: 'A poisoned thrust. Applies stacking poison and marks the target.',
    effect: 'poison',
  },
  shadowstep: {
    name: 'Shadow Step', icon: '➶', cost: 15, cd: 5, level: 3, type: 'dash',
    element: 'shadow', power: .9, distance: 105,
    desc: 'Slip through shadows to strike from behind. Your next hit is a guaranteed critical.',
    effect: 'backstab',
  },
  knifefan: {
    name: 'Fan of Knives', icon: '✶', cost: 20, cd: 6, level: 6, type: 'fan',
    element: 'physical', power: .95, count: 7, speed: 290,
    desc: 'Throw seven blades in a wide arc. Each can critically strike.',
    effect: 'fan',
  },
  deathmark: {
    name: "Death's Mark", icon: '⌖', cost: 28, cd: 16, level: 10, type: 'mark',
    element: 'shadow', power: 1.2, duration: 8,
    desc: 'Brand a target. All damage against it is critical, and its death restores health.',
    effect: 'deathmark',
  },
  // ---------------------------------------------------- Cleric
  smite: {
    name: 'Smite', icon: '✧', cost: 8, cd: 2.6, level: 1, type: 'strike',
    element: 'light', power: 1.5, range: 52,
    desc: 'Call a column of pale fire. Extra damage against undead and abyssal foes.',
    effect: 'smite',
  },
  mend: {
    name: 'Mend', icon: '✚', cost: 24, cd: 8, level: 3, type: 'heal',
    element: 'light', power: 2.6,
    desc: 'Restore health. The amount grows with intelligence and missing health.',
    effect: 'heal',
  },
  sanctuary: {
    name: 'Sanctuary', icon: '◌', cost: 30, cd: 18, level: 6, type: 'zone',
    element: 'light', duration: 6, range: 70,
    desc: 'Consecrate the ground. Regenerate health and reduce damage while inside.',
    effect: 'sanctuary',
  },
  judgment: {
    name: 'Judgment', icon: '☀', cost: 40, cd: 20, level: 10, type: 'pillar',
    element: 'light', power: 3.2, range: 110,
    desc: 'The sky answers. A pillar of light falls on the marked ground and detonates.',
    effect: 'judgment',
  },
};

// Status effects. Durations in seconds.
export const STATUS = {
  bleed:   { name: 'Bleeding', color: '#d04c4c', icon: '🩸', tick: .55, dmg: .055 },
  poison:  { name: 'Poisoned', color: '#8fc052', icon: '☠', tick: .8, dmg: .04 },
  burn:    { name: 'Burning', color: '#ef7b45', icon: '🔥', tick: .45, dmg: .045 },
  slow:    { name: 'Chilled', color: '#76c9e8', icon: '❄', speed: .45 },
  stun:    { name: 'Stunned', color: '#e8d78c', icon: '✸', speed: 0 },
  fear:    { name: 'Terrified', color: '#9a6ec2', icon: '!', speed: .65 },
  mark:    { name: 'Doomed', color: '#f05a6f', icon: '⌖', taken: 1.3 },
  weaken:  { name: 'Weakened', color: '#9d9588', icon: '↓', atk: .75 },
  madness: { name: 'Madness', color: '#ec4f9a', icon: '◎', speed: .85 },
};
