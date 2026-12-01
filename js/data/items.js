// ============================================================
//  Items. Rarities run Common → Mythic. Every weapon and armour
//  has authored flavour and a real mechanical effect.
// ============================================================

export const ITEMS = {
  // ------------------------------------------------ consumables
  ember_tonic: {
    name: 'Ember Tonic', type: 'consumable', rarity: 'common', value: 24, stack: true,
    icon: '🧪', desc: 'A bitter red draught. Restores 55 health.',
    use: { heal: 55 }, flavour: 'Bottled warmth from a fire that should have died.',
  },
  greater_tonic: {
    name: 'Greater Ember Tonic', type: 'consumable', rarity: 'uncommon', value: 60, stack: true,
    icon: '🧪', desc: 'Restores 140 health.', use: { heal: 140 },
    flavour: 'The glass is warm. Something inside is breathing.',
  },
  abyssal_tonic: {
    name: 'Abyssal Tonic', type: 'consumable', rarity: 'rare', value: 130, stack: true,
    icon: '⚗', desc: 'Restores 320 health. Causes 3 madness.', use: { heal: 320, madness: 3 },
    flavour: 'It tastes like remembering a name that was never yours.',
  },
  moonwater: {
    name: 'Moonwater', type: 'consumable', rarity: 'uncommon', value: 45, stack: true,
    icon: '💧', desc: 'Restores 55 mana.', use: { mana: 55 },
    flavour: 'Drawn from a well that only reflects a sky no one has seen.',
  },
  ash_bread: {
    name: 'Ash Bread', type: 'consumable', rarity: 'common', value: 10, stack: true,
    icon: '🍞', desc: 'Restores 25 health. The crust is mostly soot.', use: { heal: 25 },
  },
  black_ichor: {
    name: 'Black Ichor', type: 'consumable', rarity: 'rare', value: 75, stack: true,
    icon: '🖤', desc: 'Gain +40% damage for 12s, but lose 8% max health for the rest of the run.',
    use: { buff: 'ichor', duration: 12, permanentHp: -0.08 },
    flavour: 'Do not ask what it was before it was bottled.',
  },
  saint_tears: {
    name: "Saint's Tears", type: 'consumable', rarity: 'epic', value: 160, stack: true,
    icon: '💧', desc: 'Restores 180 health and cleanses all ailments.', use: { heal: 180, cleanse: true },
    flavour: 'They are not tears. They are the memory of crying.',
  },
  void_salt: {
    name: 'Void Salt', type: 'consumable', rarity: 'rare', value: 55, stack: true,
    icon: '✦', desc: 'Coat your weapon. +25% damage for 20s.', use: { buff: 'voidsalt' },
  },
  smoke_bomb: {
    name: 'Choking Veil', type: 'consumable', rarity: 'uncommon', value: 40, stack: true,
    icon: '💨', desc: 'Vanish in smoke. Enemies lose track of you for 4s.', use: { smoke: true },
  },
  antidote: {
    name: 'Bitter Root', type: 'consumable', rarity: 'common', value: 18, stack: true,
    icon: '🌿', desc: 'Cures poison and bleeding.', use: { cleanse: true },
  },

  // ------------------------------------------------ common gear
  rusted_greatblade: {
    name: 'Rusted Greatblade', type: 'weapon', slot: 'weapon', rarity: 'common', value: 18,
    classes: ['warrior'], icon: '⚔', stats: { atk: 4 },
    desc: 'A chipped slab of iron. It has killed more than its wielder knows.',
  },
  oathkeeper_spear: {
    name: 'Oathkeeper Spear', type: 'weapon', slot: 'weapon', rarity: 'common', value: 18,
    classes: ['knight'], icon: '🗡', stats: { atk: 4, def: 1 },
    desc: 'The haft is wrapped in a vow written in a dead language.',
  },
  ashwood_focus: {
    name: 'Ashwood Focus', type: 'weapon', slot: 'weapon', rarity: 'common', value: 18,
    classes: ['mage'], icon: '🪄', stats: { atk: 2, int: 3 },
    desc: 'A knot of grey wood that hums when the sky is watching.',
  },
  hollow_fang: {
    name: 'Hollow Fang', type: 'weapon', slot: 'weapon', rarity: 'common', value: 18,
    classes: ['assassin'], icon: '🔪', stats: { atk: 3, agi: 1 },
    desc: 'It was a tooth once. It remembers the throat it came from.',
  },
  reliquary_mace: {
    name: 'Reliquary Mace', type: 'weapon', slot: 'weapon', rarity: 'common', value: 18,
    classes: ['cleric'], icon: '🔨', stats: { atk: 3, int: 2 },
    desc: 'The head contains a finger bone of someone almost holy.',
  },
  travel_cloak: {
    name: 'Pilgrim Cloak', type: 'armor', slot: 'armor', rarity: 'common', value: 15,
    icon: '🧥', stats: { def: 2, hp: 5 },
    desc: 'Waxed canvas and old prayers. It has kept worse things out.',
  },
  hunter_knife: {
    name: 'Hunter Knife', type: 'weapon', slot: 'weapon', rarity: 'common', value: 12,
    classes: ['assassin', 'warrior'], icon: '🔪', stats: { atk: 3, luck: 1 },
    desc: 'For skinning rabbits and, when necessary, their owners.',
  },
  militia_spear: {
    name: 'Militia Spear', type: 'weapon', slot: 'weapon', rarity: 'common', value: 15,
    classes: ['knight', 'warrior'], icon: '🗡', stats: { atk: 5 },
    desc: 'Standard issue. The militia lasted four hours.',
  },
  ember_charm: {
    name: 'Ember Charm', type: 'trinket', slot: 'trinket', rarity: 'common', value: 20,
    icon: '🔶', stats: { luck: 1 }, desc: '+1 luck. A coal that never cools.',
  },
  wolf_fang: {
    name: 'Mournwolf Fang', type: 'trinket', slot: 'trinket', rarity: 'uncommon', value: 38,
    icon: '🦷', stats: { atk: 2, agi: 1 }, effects: { crit: .02 },
    desc: 'Still wet. Wounds made by it are slow to close.',
  },
  bone_charm: {
    name: 'Bone Charm', type: 'trinket', slot: 'trinket', rarity: 'uncommon', value: 34,
    icon: '🦴', stats: { def: 2, hp: 10 }, desc: 'A knucklebone on a leather cord. It points toward graves.',
  },

  // ------------------------------------------------ uncommon gear
  cinder_cleaver: {
    name: 'Cinder Cleaver', type: 'weapon', slot: 'weapon', rarity: 'uncommon', value: 70,
    classes: ['warrior'], icon: '🪓', stats: { atk: 9 }, effects: { bleedChance: .12 },
    desc: 'Heavy enough to split a shield. Its edge glows when blood is near.',
  },
  gravesong_blade: {
    name: 'Gravesong Blade', type: 'weapon', slot: 'weapon', rarity: 'uncommon', value: 78,
    classes: ['knight'], icon: '🗡', stats: { atk: 7, def: 2, int: 1 },
    desc: 'When it strikes, the dead hum a note only you can hear.',
  },
  hollow_point: {
    name: 'Hollow Point', type: 'weapon', slot: 'weapon', rarity: 'uncommon', value: 76,
    classes: ['assassin'], icon: '🗡', stats: { atk: 7, agi: 3 }, effects: { crit: .03 },
    desc: 'A needle of black glass. It leaves no wound, only an absence.',
  },
  veilwood_staff: {
    name: 'Veilwood Staff', type: 'weapon', slot: 'weapon', rarity: 'uncommon', value: 80,
    classes: ['mage'], icon: '🪄', stats: { atk: 4, int: 6 }, effects: { mpRegen: 1 },
    desc: 'The grain moves when you are not looking directly at it.',
  },
  reliquary_warhammer: {
    name: 'Reliquary Warhammer', type: 'weapon', slot: 'weapon', rarity: 'uncommon', value: 82,
    classes: ['cleric'], icon: '🔨', stats: { atk: 6, int: 3 }, effects: { healPct: .12 },
    desc: 'Every dent is a psalm.',
  },
  huskweave: {
    name: 'Huskweave', type: 'armor', slot: 'armor', rarity: 'uncommon', value: 62,
    icon: '🧥', stats: { def: 5, hp: 12 }, desc: 'Woven from the fibres of something that used to be a person.',
  },
  banshee_silk: {
    name: "Banshee's Silk", type: 'armor', slot: 'armor', rarity: 'uncommon', value: 74,
    icon: '🧵', stats: { def: 3, agi: 4, int: 2 }, effects: { dodge: .03 },
    desc: 'It weighs less than a sigh.',
  },
  oath_ring: {
    name: 'Oath Ring', type: 'trinket', slot: 'trinket', rarity: 'uncommon', value: 66,
    icon: '💍', stats: { def: 2, luck: 3 }, effects: { dmgReduce: .03 },
    desc: 'The name inside has been scratched away.',
  },
  hollow_antler: {
    name: 'Hollow Antler', type: 'trinket', slot: 'trinket', rarity: 'rare', value: 120,
    icon: '🦌', stats: { atk: 4, agi: 4 }, effects: { movePct: .06 },
    desc: 'It still grows. You can hear it at night.',
  },
  venom_sac: {
    name: 'Venom Sac', type: 'trinket', slot: 'trinket', rarity: 'uncommon', value: 42,
    icon: '🫧', stats: { luck: 2 }, effects: { poisonChance: .18 }, desc: 'Handle with prayer.',
  },
  grave_lantern: {
    name: 'Grave Lantern', type: 'trinket', slot: 'trinket', rarity: 'rare', value: 135,
    icon: '🏮', stats: { luck: 5, int: 2 }, effects: { insight: 1, goldFind: .15 },
    desc: 'It lights only the path to something that wants to be found.',
  },

  // ------------------------------------------------ rare gear
  widows_grin: {
    name: "Widow's Grin", type: 'weapon', slot: 'weapon', rarity: 'rare', value: 180,
    classes: ['assassin', 'warrior'], icon: '🔪', stats: { atk: 14, luck: 4 },
    effects: { crit: .06, lifesteal: .05 }, cursed: true, curse: '−20 maximum health while worn.',
    desc: 'A curved blade that smiles when it drinks. It will not let you put it down gently.',
  },
  ashen_reaver: {
    name: 'Ashen Reaver', type: 'weapon', slot: 'weapon', rarity: 'rare', value: 190,
    classes: ['warrior'], icon: '🪓', stats: { atk: 14, def: 2 }, effects: { atkPct: .08, bleedChance: .15 },
    desc: 'Forged from the Warden\'s ruined crown. The smoke follows it.',
  },
  oath_of_embers: {
    name: 'Oath of Embers', type: 'weapon', slot: 'weapon', rarity: 'rare', value: 195,
    classes: ['knight'], icon: '🗡', stats: { atk: 11, def: 5 }, effects: { dmgReduce: .05 },
    desc: 'A blade sworn to a fire that never asked for loyalty.',
  },
  nightglass_fang: {
    name: 'Nightglass Fang', type: 'weapon', slot: 'weapon', rarity: 'rare', value: 188,
    classes: ['assassin'], icon: '🗡', stats: { atk: 12, agi: 6 }, effects: { crit: .08 },
    desc: 'It is always exactly as sharp as the thought of murder.',
  },
  choirbone_wand: {
    name: 'Choirbone Wand', type: 'weapon', slot: 'weapon', rarity: 'rare', value: 200,
    classes: ['mage', 'cleric'], icon: '🪄', stats: { atk: 8, int: 9 }, effects: { spellPct: .08 },
    desc: 'A rib carved with a hymn. It sings when you cast.',
  },
  sunwake_scepter: {
    name: 'Sunwake Scepter', type: 'weapon', slot: 'weapon', rarity: 'rare', value: 205,
    classes: ['cleric'], icon: '☀', stats: { atk: 10, int: 8, luck: 4 }, effects: { healPct: .15 },
    desc: 'A piece of a dawn that never arrived.',
  },
  cinder_plate: {
    name: 'Cinder Plate', type: 'armor', slot: 'armor', rarity: 'rare', value: 170,
    icon: '🛡', stats: { def: 10, hp: 20 }, effects: { dmgReduce: .04, movePct: -.03 },
    desc: 'Heavy, black, and warm. The metal remembers being a cathedral bell.',
  },
  veil_silk: {
    name: 'Veil Silk', type: 'armor', slot: 'armor', rarity: 'epic', value: 280,
    icon: '🧵', stats: { def: 8, agi: 5, int: 5, luck: 3 }, effects: { dodge: .05 },
    desc: 'Cut from the shroud of the Veiled Bride. It does not cast a shadow.',
  },
  crown_of_drowned: {
    name: 'Crown of the Drowned', type: 'trinket', slot: 'trinket', rarity: 'rare', value: 175,
    icon: '👑', stats: { int: 5, luck: 4 }, effects: { mpRegen: 1, insight: 1 }, cursed: true,
    curse: 'You hear the Choir. −8% defense.',
    desc: 'A circlet of black coral. Everyone who wore it is still singing.',
  },
  third_eye_amulet: {
    name: 'Third Eye Amulet', type: 'trinket', slot: 'trinket', rarity: 'epic', value: 300,
    icon: '👁', stats: { int: 7, luck: 4 }, effects: { insight: 2, cdr: .06 },
    desc: 'It opens when you sleep. You have stopped closing your own eye to match.',
  },
  censer_of_elowen: {
    name: "Elowen's Censer", type: 'trinket', slot: 'trinket', rarity: 'rare', value: 190,
    icon: '🕯', stats: { int: 4, luck: 3 }, effects: { healPct: .18, regen: 1, insight: 1 },
    desc: 'Ash still falls from it. It smells like a decision you cannot take back.',
  },
  abyssal_penitent_blade: {
    name: 'Abyssal Penitent Blade', type: 'weapon', slot: 'weapon', rarity: 'epic', value: 465,
    classes: ['warrior', 'knight', 'assassin'], icon: '🗡', stats: { atk: 21, agi: 4 },
    effects: { lifesteal: .1, bleedChance: .2 }, cursed: true,
    curse: 'Every kill costs 3% of maximum health. It remembers being a person.',
    desc: 'The blade is still warm. It is still praying. It does not know to whom.',
  },
  grave_tyrant_heart: {
    name: 'Grave Tyrant Heart', type: 'trinket', slot: 'trinket', rarity: 'rare', value: 160,
    icon: '🫀', stats: { hp: 35, atk: 4 }, effects: { lifesteal: .04 }, cursed: true,
    curse: 'Slowly drains health outside of combat.',
    desc: 'It beats once every hour. You have begun to keep time with it.',
  },

  // ------------------------------------------------ epic gear
  heartseeker: {
    name: 'Heartseeker', type: 'weapon', slot: 'weapon', rarity: 'epic', value: 460,
    classes: ['assassin'], icon: '🗡', stats: { atk: 19, agi: 7, luck: 5 },
    effects: { crit: .12, critDmg: .25, critExecute: .08 },
    desc: 'A blade that does not aim for the body, but for the idea of the body.',
  },
  bulwark_of_the_last: {
    name: 'Bulwark of the Last', type: 'weapon', slot: 'weapon', rarity: 'epic', value: 470,
    classes: ['knight'], icon: '🛡', stats: { atk: 14, def: 11, hp: 25 },
    effects: { reflect: .12, dmgReduce: .06 },
    desc: 'The last door of a fortress that no longer exists.',
  },
  starfall_grimoire: {
    name: 'Starfall Grimoire', type: 'weapon', slot: 'weapon', rarity: 'epic', value: 480,
    classes: ['mage'], icon: '📖', stats: { atk: 10, int: 13 }, effects: { spellPct: .12, mpRegen: 2 },
    desc: 'The pages are written in light that has not reached us yet.',
  },
  mercy_of_the_veiled: {
    name: 'Mercy of the Veiled', type: 'weapon', slot: 'weapon', rarity: 'epic', value: 475,
    classes: ['cleric'], icon: '☀', stats: { atk: 13, int: 10, luck: 7 }, effects: { healPct: .2, lightPct: .15 },
    desc: 'It was made to end suffering. It is very good at its work.',
  },
  reaver_of_the_deep: {
    name: 'Reaver of the Deep', type: 'weapon', slot: 'weapon', rarity: 'epic', value: 485,
    classes: ['warrior'], icon: '🪓', stats: { atk: 22, hp: 20 }, effects: { lifesteal: .08, bleedChance: .25 },
    desc: 'Pulled from the ribcage of something that had no name for pain.',
  },
  abyss_walker: {
    name: 'Abyss Walker Coat', type: 'armor', slot: 'armor', rarity: 'epic', value: 420,
    icon: '🧥', stats: { def: 12, hp: 30, agi: 5 }, effects: { dmgReduce: .06, movePct: .05 },
    desc: 'It was stitched from the dark between stars. It still remembers the cold.',
  },
  halo_of_broken_hymns: {
    name: 'Halo of Broken Hymns', type: 'armor', slot: 'armor', rarity: 'mythic', value: 900,
    icon: '😇', stats: { def: 18, hp: 50, int: 8 }, effects: { healPct: .25, dmgReduce: .1, holyAura: 1 },
    desc: 'A ring of shattered stained glass. The saint who wore it is still singing inside.',
  },
  seraph_wing: {
    name: 'Seraph Wing', type: 'trinket', slot: 'trinket', rarity: 'epic', value: 390,
    icon: '🪶', stats: { agi: 6, int: 4, luck: 6 }, effects: { dodge: .1, movePct: .08 },
    desc: 'It twitches toward danger before you see it.',
  },
  mirror_shard: {
    name: 'Mirror Shard', type: 'trinket', slot: 'trinket', rarity: 'rare', value: 210,
    icon: '🪞', stats: { luck: 6, int: 4 }, effects: { dodge: .06, reflect: .08 },
    desc: 'Your reflection blinks a half-second late.',
  },
  stone_heart: {
    name: 'Stone Heart', type: 'trinket', slot: 'trinket', rarity: 'epic', value: 370,
    icon: '🪨', stats: { hp: 45, def: 8 }, effects: { dmgReduce: .07, movePct: -.04 },
    desc: 'It is warm. You wish it were not.',
  },

  // ------------------------------------------------ legendary gear
  kingsbane: {
    name: 'Kingsbane', type: 'weapon', slot: 'weapon', rarity: 'legendary', value: 950,
    classes: ['warrior', 'knight'], icon: '⚔', stats: { atk: 28, def: 6, hp: 20 },
    effects: { atkPct: .12, execute: .2, bleedChance: .25 },
    desc: 'The blade that ended the Forgotten King. It remembers every throne it has unmade.',
  },
  aegis_of_the_unbroken: {
    name: 'Aegis of the Unbroken', type: 'armor', slot: 'armor', rarity: 'legendary', value: 920,
    icon: '🛡', stats: { def: 20, hp: 55 }, effects: { dmgReduce: .12, reflect: .15 },
    desc: 'No army has ever broken through it. No army has ever survived it.',
  },
  eye_of_the_first_dawn: {
    name: 'Eye of the First Dawn', type: 'weapon', slot: 'weapon', rarity: 'legendary', value: 980,
    classes: ['mage', 'cleric'], icon: '👁', stats: { atk: 16, int: 19, luck: 6 },
    effects: { spellPct: .18, mpRegen: 3, cdr: .1 }, cursed: true,
    curse: 'Insight demands a price: −15% maximum health.',
    desc: 'It watched the first sunrise and has been trying to look away ever since.',
  },
  the_last_mercy: {
    name: 'The Last Mercy', type: 'weapon', slot: 'weapon', rarity: 'legendary', value: 960,
    classes: ['cleric', 'knight'], icon: '☀', stats: { atk: 23, int: 10, luck: 10 },
    effects: { healPct: .3, lifesteal: .08, lightPct: .2 },
    desc: 'A blade shaped like a prayer. It ends pain by ending the one who feels it.',
  },
  shadow_of_the_unmade: {
    name: 'Shadow of the Unmade', type: 'weapon', slot: 'weapon', rarity: 'legendary', value: 970,
    classes: ['assassin'], icon: '🌑', stats: { atk: 29, agi: 9, luck: 8 },
    effects: { crit: .15, critDmg: .4, dodge: .08 },
    desc: 'A knife made from the absence left when a god was deleted.',
  },
  crown_of_the_blind_god: {
    name: 'Crown of the Blind God', type: 'trinket', slot: 'trinket', rarity: 'mythic', value: 1400,
    icon: '👑', stats: { hp: 40, atk: 12, def: 12, agi: 8, int: 12, luck: 12 },
    effects: { dmgReduce: .1, spellPct: .15, crit: .08, insight: 3 }, cursed: true,
    curse: 'The god looks through you. −20% healing received.',
    desc: 'A blind crown for a blind god. It sees everything except mercy.',
  },
  the_thousandth_name: {
    name: 'The Thousandth Name', type: 'weapon', slot: 'weapon', rarity: 'mythic', value: 1500,
    classes: ['assassin', 'warrior', 'mage', 'cleric', 'knight'], icon: '🗝',
    stats: { atk: 34, int: 10, luck: 10 }, effects: { crit: .2, critDmg: .5, cdr: .15 },
    desc: 'Every name it has ever been. None of them are yours.',
  },
  worldroot_bloom: {
    name: 'Worldroot Bloom', type: 'trinket', slot: 'trinket', rarity: 'mythic', value: 1450,
    icon: '🌺', stats: { hp: 60, int: 12, luck: 10 }, effects: { regen: 3, healPct: .3, insight: 2 },
    desc: 'The world is a wound. This is the flower that grows from it.',
  },
  ignits_tear: {
    name: "Ignit's Tear", type: 'trinket', slot: 'trinket', rarity: 'mythic', value: 1600,
    icon: '💧', stats: { atk: 15, int: 15, luck: 10 }, effects: { spellPct: .25, voidPct: .25, cdr: .1 },
    desc: 'A god cried once. This is what was left in the crater.',
  },

  // ------------------------------------------------ quest & material
  ash_sigil: { name: 'Ash Sigil', type: 'quest', rarity: 'rare', value: 0, icon: '◈', desc: 'A blackened seal pulled from the Warden\'s chest. One of the three keys to the Abyss.' },
  moon_sigil: { name: 'Moon Sigil', type: 'quest', rarity: 'rare', value: 0, icon: '◈', desc: 'Cold to the touch. It reflects a moon that is not there.' },
  sun_sigil: { name: 'Sun Sigil', type: 'quest', rarity: 'rare', value: 0, icon: '◈', desc: 'The last warm thing in the world.' },
  ember_blossom: { name: 'Ember Blossom', type: 'material', rarity: 'uncommon', value: 15, stack: true, icon: '🌹', desc: 'A flower that grows only where something burned to death.' },
  sister_locket: { name: "Kael's Locket", type: 'quest', rarity: 'uncommon', value: 0, icon: '📿', desc: 'A cheap tin locket. Inside: a portrait of a girl who looks nothing like Kael.' },
  scribe_page: { name: 'Page of the Unnamed', type: 'quest', rarity: 'epic', value: 0, icon: '📜', desc: 'A page torn from a book that has not been written yet.' },
  thorn_splinter: { name: 'Thorn Splinter', type: 'material', rarity: 'common', value: 4, stack: true, icon: '🌿', desc: 'It moves when you are not watching.' },
  bell_clapper: { name: 'Bell Clapper', type: 'material', rarity: 'uncommon', value: 12, stack: true, icon: '🔔', desc: 'Still ringing, very faintly.' },
  charred_bone: { name: 'Charred Bone', type: 'material', rarity: 'common', value: 6, stack: true, icon: '🦴', desc: 'Warm. Always warm.' },
  drowned_pearl: { name: 'Drowned Pearl', type: 'material', rarity: 'rare', value: 40, stack: true, icon: '⚪', desc: 'It contains a tiny, perfect scream.' },
  plague_heart: { name: 'Plague Heart', type: 'material', rarity: 'rare', value: 55, stack: true, icon: '🫀', desc: 'Do not open. Do not listen. Do not keep.' },
  eye_ichor: { name: 'Eye Ichor', type: 'material', rarity: 'legendary', value: 140, stack: true, icon: '🫧', desc: 'It watches you from inside the bottle.' },
  void_fang: { name: 'Void Fang', type: 'trinket', slot: 'trinket', rarity: 'epic', value: 330, icon: '🦷', stats: { atk: 7, agi: 5 }, effects: { crit: .07, dodge: .04 }, desc: 'A tooth from something that should not have had a mouth.' },
  sentinel_core: { name: 'Sentinel Core', type: 'trinket', slot: 'trinket', rarity: 'rare', value: 220, icon: '⚙', stats: { def: 7, hp: 20 }, effects: { dmgReduce: .05 }, desc: 'A dead machine that still dreams of guarding a door.' },
  cherub_wing: { name: 'Cherub Wing', type: 'material', rarity: 'uncommon', value: 30, stack: true, icon: '🪶', desc: 'Soft, white, and slightly sticky. Best not to think about it.' },
  spectre_silk: { name: 'Spectre Silk', type: 'material', rarity: 'rare', value: 45, stack: true, icon: '🧵', desc: 'It cannot be cut. It cannot be burned. It can be worn.' },
  candle_wax: { name: 'Black Candle Wax', type: 'material', rarity: 'rare', value: 60, stack: true, icon: '🕯', desc: 'The wick is still lit. It sheds darkness instead of light.' },
};
