// ============================================================
//  World layouts. Maps are generated deterministically, then the
//  critical route is carved so every quest object is reachable.
// ============================================================

import { TILE, SOLID, TS, renderZoneBase } from './art/tiles.js';

const rngSeed = (s) => {
  let a = s >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export const ZONES = {
  ashen_wood: {
    id: 'ashen_wood', name: 'Ashen Wood', subtitle: 'Where the last light drowned',
    theme: 'forest', level: 2, w: 56, h: 36, seed: 11, layout: 'forest',
    spawn: [28, 32], music: 'wood',
    exits: [
      { x: 52, y: 20, to: 'hollowmere', target: [3, 33], label: 'Road to Hollowmere' },
      { x: 4, y: 10, to: 'cinder_keep', target: [5, 31], label: 'Trail to Cinder Keep' },
      { x: 49, y: 4, to: 'temple', target: [25, 33], label: 'Path to the Veiled Temple', locked: 'temple_locked' },
    ],
    npcs: [
      { id: 'mara', x: 28, y: 27, name: 'Mara, the Lanternkeeper', role: 'LANTERNKEEPER' },
    ],
    features: [
      { type: 'shrine', x: 25, y: 28, label: 'Rest at the Last Lantern' },
      { type: 'rift', x: 28, y: 3, label: 'The Abyss Rift' },
      { type: 'ember_blossom', x: 9, y: 27, id: 'eb1' },
      { type: 'ember_blossom', x: 17, y: 11, id: 'eb2' },
      { type: 'ember_blossom', x: 43, y: 26, id: 'eb3' },
      { type: 'cache', x: 7, y: 5, id: 'wood_cache1', item: 'mirror_shard', label: 'A buried reliquary' },
      { type: 'cache', x: 48, y: 31, id: 'wood_cache2', item: 'greater_tonic', label: 'A poacher\'s cache' },
      { type: 'grave_lantern_spawn', x: 8, y: 17, label: 'A bobbing light' },
    ],
    chests: [
      { x: 14, y: 20, rarity: 'uncommon', table: 'wood_a' },
      { x: 39, y: 11, rarity: 'rare', table: 'wood_b' },
    ],
    encounters: [
      { id: 'thorn_husk', count: 6 }, { id: 'mournwolf', count: 4 }, { id: 'blight_moth', count: 3 },
    ],
    rares: [
      { id: 'hollow_stag', x: 44, y: 29 }, { id: 'grave_lantern', x: 8, y: 17 }, { id: 'mirror_wraith', x: 47, y: 16 },
    ],
    ambient: 'ash',
  },

  hollowmere: {
    id: 'hollowmere', name: 'Hollowmere', subtitle: 'The village that forgot how to die',
    theme: 'village', level: 4, w: 56, h: 36, seed: 27, layout: 'village',
    spawn: [28, 33], music: 'village',
    exits: [
      { x: 3, y: 33, to: 'ashen_wood', target: [51, 21], label: 'Back to Ashen Wood' },
      { x: 52, y: 33, to: 'cinder_keep', target: [5, 31], label: 'Road to Cinder Keep' },
      { x: 52, y: 5, to: 'temple', target: [25, 33], label: 'Pilgrim road to the Temple' },
    ],
    npcs: [
      { id: 'elowen', x: 16, y: 24, name: 'Sister Elowen', role: 'SISTER OF ASH' },
      { id: 'corin', x: 27, y: 19, name: 'Father Corin', role: 'LAST PRIEST' },
      { id: 'nyx', x: 43, y: 29, name: 'Nyx', role: 'THE QUIET DEBT' },
    ],
    features: [
      { type: 'shrine', x: 29, y: 30, label: 'A guttering wayside shrine' },
      { type: 'plague_house', x: 21, y: 8, label: 'The plague house', width: 8, height: 5 },
      { type: 'cache', x: 8, y: 10, id: 'hol_cache1', item: 'oath_of_embers', label: 'A knight\'s flooded cellar' },
      { type: 'cache', x: 48, y: 17, id: 'hol_cache2', item: 'saint_tears', label: 'A child\'s hiding place' },
    ],
    chests: [
      { x: 10, y: 29, rarity: 'uncommon', table: 'village_a' },
      { x: 49, y: 9, rarity: 'rare', table: 'village_b' },
    ],
    encounters: [
      { id: 'husk_villager', count: 5 }, { id: 'bell_wraith', count: 4 }, { id: 'plague_hound', count: 3 },
    ],
    rares: [{ id: 'penitent_knight', x: 46, y: 17 }, { id: 'grave_tyrant', x: 8, y: 6 }],
    ambient: 'ash',
  },

  cinder_keep: {
    id: 'cinder_keep', name: 'Cinder Keep', subtitle: 'The gate that burns without fuel',
    theme: 'keep', level: 7, w: 56, h: 36, seed: 41, layout: 'keep',
    spawn: [5, 31], music: 'keep',
    exits: [
      { x: 3, y: 32, to: 'hollowmere', target: [51, 32], label: 'Back to Hollowmere' },
      { x: 52, y: 30, to: 'temple', target: [25, 33], label: 'The old pilgrim road' },
    ],
    npcs: [{ id: 'kael', x: 15, y: 25, name: 'Ser Kael', role: 'THE LAST VOW' }],
    features: [
      { type: 'shrine', x: 12, y: 29, label: 'A cold watchfire' },
      { type: 'cache', x: 8, y: 8, id: 'keep_cache1', item: 'sister_locket', label: 'A collapsed barracks' },
      { type: 'cache', x: 38, y: 31, id: 'keep_cache2', item: 'oath_ring', label: 'A rusted footlocker' },
      { type: 'warden_gate', x: 46, y: 12, label: 'The Warden\'s Hall' },
    ],
    chests: [
      { x: 33, y: 27, rarity: 'rare', table: 'keep_a' },
      { x: 44, y: 4, rarity: 'epic', table: 'keep_b' },
    ],
    encounters: [
      { id: 'cinder_guard', count: 5 }, { id: 'iron_maiden', count: 3 }, { id: 'exile_sorcerer', count: 3 },
    ],
    rares: [{ id: 'gargoyle', x: 33, y: 10 }],
    latentBosses: [{ id: 'ash_warden', x: 46, y: 7, flag: 'warden_active' }],
    ambient: 'embers',
  },

  temple: {
    id: 'temple', name: 'Temple of the Veiled Sun', subtitle: 'A wedding that never happened',
    theme: 'temple', level: 9, w: 50, h: 36, seed: 53, layout: 'temple',
    spawn: [25, 33], music: 'temple',
    exits: [
      { x: 3, y: 33, to: 'hollowmere', target: [51, 4], label: 'Back to Hollowmere' },
    ],
    npcs: [{ id: 'elyra', x: 25, y: 14, name: 'Seeress Elyra', role: 'THE VEILED SUN' }],
    features: [
      { type: 'shrine', x: 21, y: 29, label: 'A font of still water' },
      { type: 'bride_gate', x: 25, y: 5, label: 'The Bride\'s Garden' },
      { type: 'cache', x: 6, y: 8, id: 'temple_cache1', item: 'veil_silk', label: 'A flooded vestry' },
      { type: 'cache', x: 44, y: 27, id: 'temple_cache2', item: 'seraph_wing', label: 'A reliquary of feathers' },
    ],
    chests: [
      { x: 9, y: 20, rarity: 'rare', table: 'temple_a' },
      { x: 41, y: 9, rarity: 'epic', table: 'temple_b' },
    ],
    encounters: [
      { id: 'veil_acolyte', count: 4 }, { id: 'stone_cherub', count: 4 }, { id: 'choir_horror', count: 2 },
    ],
    rares: [{ id: 'blind_seraph', x: 9, y: 6 }],
    latentBosses: [{ id: 'veiled_bride', x: 25, y: 6, flag: 'bride_active' }],
    ambient: 'motes',
  },

  caves: {
    id: 'caves', name: 'Mourning Caves', subtitle: 'The kingdom swallowed its own road',
    theme: 'cave', level: 11, w: 56, h: 36, seed: 67, layout: 'cave',
    spawn: [5, 18], music: 'cave',
    exits: [
      { x: 3, y: 18, to: 'temple', target: [25, 32], label: 'Climb back to the Temple' },
      { x: 53, y: 18, to: 'kingdom', target: [6, 30], label: 'The Sunken Stair' },
    ],
    npcs: [],
    features: [
      { type: 'shrine', x: 8, y: 22, label: 'A cairn of warm stones' },
      { type: 'cache', x: 17, y: 5, id: 'cave_cache1', item: 'stone_heart', label: 'A geode full of teeth' },
      { type: 'cache', x: 44, y: 30, id: 'cave_cache2', item: 'abyssal_tonic', label: 'A dead pilgrim\'s pack' },
    ],
    chests: [
      { x: 26, y: 8, rarity: 'rare', table: 'cave_a' },
      { x: 38, y: 26, rarity: 'epic', table: 'cave_b' },
    ],
    encounters: [
      { id: 'cave_lurker', count: 4 }, { id: 'drowned_choir', count: 4 }, { id: 'bone_stalker', count: 3 },
    ],
    rares: [{ id: 'sunken_knight', x: 46, y: 9 }, { id: 'forgotten_sentinel', x: 22, y: 28 }],
    ambient: 'drips',
  },

  kingdom: {
    id: 'kingdom', name: 'The Forgotten Kingdom', subtitle: 'A throne at the bottom of a grave',
    theme: 'kingdom', level: 13, w: 56, h: 36, seed: 79, layout: 'kingdom',
    spawn: [6, 30], music: 'kingdom',
    exits: [
      { x: 3, y: 30, to: 'caves', target: [52, 18], label: 'Back to the Mourning Caves' },
    ],
    npcs: [{ id: 'king', x: 45, y: 12, name: 'The Forgotten King', role: 'THE LAST CROWN' }],
    features: [
      { type: 'shrine', x: 9, y: 27, label: 'A broken throne-room brazier' },
      { type: 'king_throne', x: 45, y: 9, label: 'The Sunken Throne' },
      { type: 'cache', x: 8, y: 6, id: 'kingdom_cache1', item: 'aegis_of_the_unbroken', label: 'The royal crypt' },
      { type: 'cache', x: 49, y: 30, id: 'kingdom_cache2', item: 'kingsbane', label: 'A tomb nobody opened' },
    ],
    chests: [
      { x: 21, y: 26, rarity: 'epic', table: 'kingdom_a' },
      { x: 38, y: 6, rarity: 'epic', table: 'kingdom_b' },
    ],
    encounters: [
      { id: 'hollow_guard', count: 4 }, { id: 'throne_wraith', count: 4 },
    ],
    rares: [{ id: 'royal_revenant', x: 31, y: 18 }],
    latentBosses: [{ id: 'forgotten_king', x: 45, y: 9, flag: 'king_active' }],
    ambient: 'dust',
  },

  abyss1: {
    id: 'abyss1', name: 'The First Floor of the Abyss', subtitle: 'The Cathedral of the Unnamed',
    theme: 'abyss1', level: 16, w: 72, h: 48, seed: 101, layout: 'abyss1',
    spawn: [10, 43], music: 'abyss',
    exits: [],
    npcs: [{ id: 'scribe', x: 14, y: 39, name: 'The Scribe', role: 'RECORDER OF THE EATEN' }],
    features: [
      { type: 'candle', x: 9, y: 10, id: 'candle1', label: 'Penitent Candle — Eastern Chapel' },
      { type: 'candle', x: 50, y: 43, id: 'candle2', label: 'Penitent Candle — Beneath the Bell' },
      { type: 'candle', x: 66, y: 35, id: 'candle3', label: 'Penitent Candle — Flooded Reliquary' },
      { type: 'altar', x: 60, y: 14, label: 'The Altar of the Unnamed' },
      { type: 'cache', x: 5, y: 5, id: 'aby_cache1', item: 'crown_of_drowned', label: 'A drowned confessional' },
      { type: 'cache', x: 69, y: 44, id: 'aby_cache2', item: 'halo_of_broken_hymns', label: 'A reliquary that should have been sealed' },
      { type: 'cache', x: 36, y: 3, id: 'aby_cache3', item: 'scribe_page', label: 'A page in the rafters' },
      { type: 'cache', x: 42, y: 30, id: 'aby_cache4', item: 'eye_of_the_first_dawn', label: 'A reliquary with no saint' },
    ],
    chests: [
      { x: 28, y: 12, rarity: 'epic', table: 'abyss1_a' },
      { x: 57, y: 39, rarity: 'legendary', table: 'abyss1_b' },
      { x: 18, y: 30, rarity: 'rare', table: 'abyss1_c' },
    ],
    encounters: [
      { id: 'nave_crawler', count: 5 }, { id: 'candlekeeper', count: 4 }, { id: 'dread_chorus', count: 3 },
      { id: 'abyssal_penitent', count: 2 },
    ],
    rares: [
      { id: 'saint_of_teeth', x: 35, y: 39 }, { id: 'cathedral_bell', x: 56, y: 26 },
      { id: 'drowned_cardinal', x: 44, y: 8 },
    ],
    latentBosses: [{ id: 'hollow_saint', x: 64, y: 7, flag: 'saint_active' }],
    ambient: 'abyss',
    noExit: true,
  },

  abyss2: {
    id: 'abyss2', name: 'The Second Floor of the Abyss', subtitle: 'The Eye of the World',
    theme: 'abyss2', level: 22, w: 76, h: 50, seed: 127, layout: 'abyss2',
    spawn: [8, 45], music: 'abyss2',
    exits: [],
    npcs: [],
    features: [
      { type: 'obelisk', x: 15, y: 10, truth: 'salt', label: 'The Truth of Salt' },
      { type: 'obelisk', x: 64, y: 8, truth: 'bone', label: 'The Truth of Bone' },
      { type: 'obelisk', x: 15, y: 38, truth: 'names', label: 'The Truth of Names' },
      { type: 'eye_gate', x: 71, y: 13, label: 'The Eye of Calamity' },
      { type: 'cache', x: 4, y: 4, id: 'ab2_cache1', item: 'worldroot_bloom', label: 'A flower growing from a wound' },
      { type: 'cache', x: 71, y: 45, id: 'ab2_cache2', item: 'crown_of_the_blind_god', label: 'A blind king\'s reliquary' },
      { type: 'cache', x: 38, y: 3, id: 'ab2_cache3', item: 'the_thousandth_name', label: 'A name with no owner' },
    ],
    chests: [
      { x: 20, y: 30, rarity: 'legendary', table: 'abyss2_a' },
      { x: 55, y: 29, rarity: 'mythic', table: 'abyss2_b' },
    ],
    encounters: [
      { id: 'void_seer', count: 4 }, { id: 'tentacle_of_ignit', count: 5 }, { id: 'eye_cultist', count: 4 },
      { id: 'calamity_shard', count: 2 }, { id: 'ixian_echo', count: 2 },
    ],
    rares: [
      { id: 'unmade_knight', x: 30, y: 13 }, { id: 'calamity_shard', x: 66, y: 32 },
    ],
    calamities: [
      { id: 'gnawing_dark', x: 10, y: 12 }, { id: 'mother_of_static', x: 68, y: 45 }, { id: 'thousandth_name', x: 37, y: 5 },
    ],
    latentBosses: [{ id: 'herald_of_the_eye', x: 62, y: 42, flag: 'herald_active' }],
    ambient: 'abyss',
    noExit: true,
  },

  ignit_arena: {
    id: 'ignit_arena', name: 'The Eye of Calamity', subtitle: 'There is no floor beneath the world',
    theme: 'arena', level: 30, w: 40, h: 28, seed: 666, layout: 'arena',
    spawn: [20, 25], music: 'ignit',
    exits: [], npcs: [], features: [], chests: [], encounters: [], rares: [],
    latentBosses: [{ id: 'ignit', x: 20, y: 8, flag: 'ignit_active' }],
    ambient: 'void', noExit: true, final: true,
  },
};

// ------------------------------------------------------------------
//  Map generation helpers
// ------------------------------------------------------------------
function fill(map, x, y, w, h, tile) {
  for (let yy = Math.max(0, y); yy < Math.min(map.length, y + h); yy++)
    for (let xx = Math.max(0, x); xx < Math.min(map[0].length, x + w); xx++) map[yy][xx] = tile;
}
function clearDisc(map, cx, cy, radius, tile = TILE.GROUND) {
  for (let y = cy - radius; y <= cy + radius; y++) {
    for (let x = cx - radius; x <= cx + radius; x++) {
      if (x < 1 || y < 1 || y >= map.length - 1 || x >= map[0].length - 1) continue;
      if ((x - cx) ** 2 + (y - cy) ** 2 <= radius ** 2) map[y][x] = tile;
    }
  }
}
function carveLine(map, x1, y1, x2, y2, width = 1, tile = TILE.PATH) {
  const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
  for (let i = 0; i <= steps; i++) {
    const t = steps ? i / steps : 0;
    const x = Math.round(x1 + (x2 - x1) * t);
    const y = Math.round(y1 + (y2 - y1) * t);
    fill(map, x - width, y - width, width * 2 + 1, width * 2 + 1, tile);
  }
}

function forestMap(z, rand) {
  const { map } = z;
  fill(map, 0, 0, z.w, z.h, TILE.GROUND);
  fill(map, 0, 0, z.w, 2, TILE.TREE); fill(map, 0, z.h - 2, z.w, 2, TILE.TREE);
  fill(map, 0, 0, 2, z.h, TILE.TREE); fill(map, z.w - 2, 0, 2, z.h, TILE.TREE);
  // tree clusters
  for (let i = 0; i < 95; i++) {
    const x = 3 + rand() * (z.w - 6), y = 3 + rand() * (z.h - 6);
    const r = 1 + Math.floor(rand() * 2);
    for (let yy = -r; yy <= r; yy++) for (let xx = -r; xx <= r; xx++) {
      if (xx * xx + yy * yy <= r * r + 1) {
        const tx = Math.floor(x + xx), ty = Math.floor(y + yy);
        if (tx > 2 && tx < z.w - 3 && ty > 2 && ty < z.h - 3 && rand() > .25) map[ty][tx] = TILE.TREE;
      }
    }
  }
  // clearing / shrine
  clearDisc(map, 28, 29, 7, TILE.GROUND);
  clearDisc(map, 28, 31, 5, TILE.PATH);
  // pond
  clearDisc(map, 37, 29, 4, TILE.WATER);
  clearDisc(map, 37, 29, 2, TILE.WATER);
  clearDisc(map, 10, 17, 3, TILE.WATER);
  // pyres
  for (const [x, y] of [[9, 27], [17, 11], [43, 26]]) clearDisc(map, x, y, 2, TILE.ASH);
  // rubble / paths
  for (let i = 0; i < 40; i++) {
    const x = Math.floor(4 + rand() * (z.w - 8)), y = Math.floor(4 + rand() * (z.h - 8));
    if (map[y][x] === TILE.GROUND) map[y][x] = rand() > .55 ? TILE.RUBBLE : TILE.GROUND;
  }
}

function villageMap(z, rand) {
  const { map } = z;
  fill(map, 0, 0, z.w, z.h, TILE.GROUND);
  fill(map, 0, 0, z.w, 2, TILE.TREE); fill(map, 0, z.h - 2, z.w, 2, TILE.TREE);
  fill(map, 0, 0, 2, z.h, TILE.TREE); fill(map, z.w - 2, 0, 2, z.h, TILE.TREE);
  // main roads
  fill(map, 2, 27, z.w - 4, 4, TILE.PATH);
  fill(map, 26, 4, 5, z.h - 7, TILE.PATH);
  fill(map, 8, 15, 42, 3, TILE.PATH);
  // houses
  const houses = [[8, 20, 8, 6], [16, 12, 9, 6], [34, 13, 8, 6], [40, 23, 8, 6], [12, 5, 10, 6], [36, 4, 10, 7], [44, 30, 7, 5]];
  for (const [hx, hy, hw, hh] of houses) {
    fill(map, hx, hy, hw, hh, TILE.WALL);
    fill(map, hx + 1, hy + 1, hw - 2, hh - 2, TILE.GROUND);
    // door
    fill(map, hx + Math.floor(hw / 2), hy + hh - 1, 1, 1, TILE.PATH);
    z.houseRoofs = z.houseRoofs || [];
    z.houseRoofs.push([hx + hw / 2, (hy + hh) * TS - 6, hw * TS]);
  }
  // fences around fields
  for (let x = 6; x < 18; x += 3) map[32][x] = TILE.RUBBLE;
  // well / square
  clearDisc(map, 28, 29, 4, TILE.PATH);
  // plague house interior
  fill(map, 17, 4, 11, 9, TILE.WALL);
  fill(map, 18, 5, 9, 7, TILE.CARPET);
  fill(map, 21, 12, 2, 1, TILE.PATH);
  // scattered rubble and graves
  for (let i = 0; i < 38; i++) {
    const x = Math.floor(4 + rand() * (z.w - 8)), y = Math.floor(4 + rand() * (z.h - 8));
    if (map[y][x] === TILE.GROUND) map[y][x] = rand() > .7 ? TILE.RUBBLE : TILE.ASH;
  }
}

function keepMap(z, rand) {
  const { map } = z;
  fill(map, 0, 0, z.w, z.h, TILE.STONE);
  fill(map, 0, 0, z.w, 2, TILE.WALL); fill(map, 0, z.h - 2, z.w, 2, TILE.WALL);
  fill(map, 0, 0, 2, z.h, TILE.WALL); fill(map, z.w - 2, 0, 2, z.h, TILE.WALL);
  // outer collapsed rooms
  const rooms = [[9, 18, 10, 10], [25, 21, 10, 8], [37, 23, 9, 7], [11, 5, 9, 8], [28, 6, 10, 8], [41, 4, 12, 10]];
  for (const [x, y, w, h] of rooms) {
    fill(map, x, y, w, h, TILE.WALL);
    fill(map, x + 1, y + 1, w - 2, h - 2, TILE.STONE);
    // ruined gaps
    fill(map, x + Math.floor(w / 2), y, 2, 1, TILE.STONE);
    fill(map, x + Math.floor(w / 2), y + h - 1, 2, 2, TILE.STONE);
    if (rand() > .5) fill(map, x, y + Math.floor(h / 2), 1, 2, TILE.STONE);
  }
  // boss hall
  fill(map, 38, 3, 15, 12, TILE.WALL);
  fill(map, 39, 4, 13, 10, TILE.CARPET);
  fill(map, 42, 12, 2, 3, TILE.STONE);
  fill(map, 46, 13, 3, 2, TILE.STONE);
  // corridors
  fill(map, 2, 28, 36, 3, TILE.STONE);
  fill(map, 12, 25, 3, 7, TILE.STONE);
  fill(map, 27, 16, 3, 15, TILE.STONE);
  fill(map, 34, 9, 3, 13, TILE.STONE);
  fill(map, 38, 9, 12, 3, TILE.STONE);
  // rubble
  for (let i = 0; i < 38; i++) {
    const x = Math.floor(4 + rand() * (z.w - 8)), y = Math.floor(4 + rand() * (z.h - 8));
    if (map[y][x] === TILE.STONE) map[y][x] = rand() > .55 ? TILE.RUBBLE : TILE.ASH;
  }
}

function templeMap(z, rand) {
  const { map } = z;
  fill(map, 0, 0, z.w, z.h, TILE.STONE);
  fill(map, 0, 0, z.w, 2, TILE.WALL); fill(map, 0, z.h - 2, z.w, 2, TILE.WALL);
  fill(map, 0, 0, 2, z.h, TILE.WALL); fill(map, z.w - 2, 0, 2, z.h, TILE.WALL);
  // central aisle
  fill(map, 23, 2, 5, 32, TILE.CARPET);
  // side water fonts
  clearDisc(map, 10, 22, 4, TILE.WATER);
  clearDisc(map, 40, 22, 4, TILE.WATER);
  // colonnade
  for (let y = 6; y < 30; y += 4) {
    fill(map, 17, y, 2, 2, TILE.WALL);
    fill(map, 32, y, 2, 2, TILE.WALL);
  }
  // bride garden
  fill(map, 17, 2, 17, 7, TILE.WALL);
  fill(map, 18, 3, 15, 5, TILE.CARPET);
  fill(map, 24, 8, 3, 3, TILE.CARPET);
  // side chapels
  fill(map, 4, 5, 10, 10, TILE.WALL); fill(map, 5, 6, 8, 8, TILE.STONE);
  fill(map, 36, 5, 10, 10, TILE.WALL); fill(map, 37, 6, 8, 8, TILE.STONE);
  fill(map, 10, 5, 1, 3, TILE.STONE);
  fill(map, 37, 5, 1, 3, TILE.STONE);
  // rubble
  for (let i = 0; i < 25; i++) {
    const x = Math.floor(4 + rand() * (z.w - 8)), y = Math.floor(4 + rand() * (z.h - 8));
    if (map[y][x] === TILE.STONE) map[y][x] = TILE.RUBBLE;
  }
}

function caveMap(z, rand) {
  const { map } = z;
  fill(map, 0, 0, z.w, z.h, TILE.GROUND);
  fill(map, 0, 0, z.w, 2, TILE.WALL); fill(map, 0, z.h - 2, z.w, 2, TILE.WALL);
  fill(map, 0, 0, 2, z.h, TILE.WALL); fill(map, z.w - 2, 0, 2, z.h, TILE.WALL);
  for (let i = 0; i < 75; i++) {
    const x = 4 + rand() * (z.w - 8), y = 4 + rand() * (z.h - 8);
    const r = 1 + rand() * 2.8;
    for (let yy = -4; yy <= 4; yy++) for (let xx = -4; xx <= 4; xx++) {
      const tx = Math.round(x + xx), ty = Math.round(y + yy);
      if (tx < 3 || ty < 3 || tx >= z.w - 3 || ty >= z.h - 3) continue;
      if (xx * xx + yy * yy < r * r) map[ty][tx] = TILE.WALL;
    }
  }
  // water pools
  clearDisc(map, 26, 12, 4, TILE.WATER);
  clearDisc(map, 40, 26, 4, TILE.WATER);
  // clear route
  carveLine(map, 5, 18, 53, 18, 2, TILE.PATH);
  carveLine(map, 16, 18, 16, 7, 1, TILE.PATH);
  carveLine(map, 32, 18, 32, 29, 1, TILE.PATH);
  for (let i = 0; i < 55; i++) {
    const x = Math.floor(4 + rand() * (z.w - 8)), y = Math.floor(4 + rand() * (z.h - 8));
    if (map[y][x] === TILE.GROUND) map[y][x] = rand() > .62 ? TILE.RUBBLE : TILE.BONE;
  }
}

function kingdomMap(z, rand) {
  const { map } = z;
  fill(map, 0, 0, z.w, z.h, TILE.STONE);
  fill(map, 0, 0, z.w, 2, TILE.WALL); fill(map, 0, z.h - 2, z.w, 2, TILE.WALL);
  fill(map, 0, 0, 2, z.h, TILE.WALL); fill(map, z.w - 2, 0, 2, z.h, TILE.WALL);
  // grand hall
  fill(map, 4, 24, 48, 4, TILE.CARPET);
  fill(map, 24, 5, 5, 25, TILE.CARPET);
  // broken chasm
  fill(map, 2, 14, 22, 3, TILE.CHASM);
  fill(map, 36, 14, 18, 3, TILE.CHASM);
  fill(map, 24, 14, 5, 3, TILE.CARPET);
  // throne dais
  fill(map, 35, 3, 17, 11, TILE.WALL);
  fill(map, 36, 4, 15, 9, TILE.CARPET);
  fill(map, 41, 11, 4, 3, TILE.STONE);
  // columns
  for (let x = 8; x < 48; x += 6) {
    fill(map, x, 20, 1, 5, TILE.WALL);
    fill(map, x, 29, 1, 3, TILE.WALL);
  }
  // rubble
  for (let i = 0; i < 38; i++) {
    const x = Math.floor(4 + rand() * (z.w - 8)), y = Math.floor(4 + rand() * (z.h - 8));
    if (map[y][x] === TILE.STONE) map[y][x] = rand() > .55 ? TILE.RUBBLE : TILE.BONE;
  }
}

function abyss1Map(z, rand) {
  const { map } = z;
  fill(map, 0, 0, z.w, z.h, TILE.GROUND);
  fill(map, 0, 0, z.w, 2, TILE.WALL); fill(map, 0, z.h - 2, z.w, 2, TILE.WALL);
  fill(map, 0, 0, 2, z.h, TILE.WALL); fill(map, z.w - 2, 0, 2, z.h, TILE.WALL);
  // black water borders
  fill(map, 2, 2, z.w - 4, 4, TILE.WATER);
  fill(map, 2, z.h - 6, z.w - 4, 4, TILE.WATER);
  // main nave
  fill(map, 8, 12, 55, 26, TILE.STONE);
  fill(map, 31, 6, 8, 38, TILE.CARPET);
  // cathedral
  fill(map, 50, 5, 19, 17, TILE.WALL);
  fill(map, 51, 6, 17, 15, TILE.CARPET);
  fill(map, 56, 12, 7, 2, TILE.STONE);
  fill(map, 58, 14, 3, 2, TILE.CARPET);
  // side chapels (candles)
  fill(map, 4, 6, 10, 10, TILE.WALL); fill(map, 5, 7, 8, 8, TILE.CARPET);
  fill(map, 9, 15, 1, 3, TILE.STONE);
  fill(map, 44, 38, 14, 9, TILE.WALL); fill(map, 45, 39, 12, 7, TILE.CARPET);
  fill(map, 49, 37, 2, 2, TILE.STONE);
  fill(map, 60, 31, 10, 9, TILE.WALL); fill(map, 61, 32, 8, 7, TILE.CARPET);
  fill(map, 64, 30, 2, 2, TILE.STONE);
  // reliquary
  fill(map, 61, 3, 9, 8, TILE.WALL); fill(map, 62, 4, 7, 6, TILE.CARPET);
  // pillars
  for (let y = 10; y < 38; y += 6) {
    fill(map, 22, y, 2, 2, TILE.WALL); fill(map, 47, y, 2, 2, TILE.WALL);
    fill(map, 33, y, 2, 2, TILE.WALL);
  }
  // water channels
  fill(map, 16, 10, 2, 28, TILE.WATER);
  fill(map, 54, 22, 2, 16, TILE.WATER);
  // chasms
  clearDisc(map, 40, 33, 3, TILE.CHASM);
  clearDisc(map, 26, 8, 2, TILE.CHASM);
  // rubble
  for (let i = 0; i < 55; i++) {
    const x = Math.floor(4 + rand() * (z.w - 8)), y = Math.floor(4 + rand() * (z.h - 8));
    if (map[y][x] === TILE.STONE) map[y][x] = rand() > .6 ? TILE.RUBBLE : TILE.BONE;
  }
}

function abyss2Map(z, rand) {
  const { map } = z;
  fill(map, 0, 0, z.w, z.h, TILE.FLOOR2);
  fill(map, 0, 0, z.w, 2, TILE.WALL); fill(map, 0, z.h - 2, z.w, 2, TILE.WALL);
  fill(map, 0, 0, 2, z.h, TILE.WALL); fill(map, z.w - 2, 0, 2, z.h, TILE.WALL);
  // organic walls
  for (let i = 0; i < 70; i++) {
    const x = 4 + rand() * (z.w - 8), y = 4 + rand() * (z.h - 8);
    const r = 1 + rand() * 3.4;
    for (let yy = -5; yy <= 5; yy++) for (let xx = -5; xx <= 5; xx++) {
      const tx = Math.round(x + xx), ty = Math.round(y + yy);
      if (tx < 3 || ty < 3 || tx >= z.w - 3 || ty >= z.h - 3) continue;
      if (xx * xx + yy * yy < r * r && rand() > .12) map[ty][tx] = TILE.WALL;
    }
  }
  // chasm rivers
  carveLine(map, 3, 28, 72, 26, 3, TILE.CHASM);
  carveLine(map, 38, 3, 38, 46, 2, TILE.CHASM);
  // flesh bridges
  for (let i = 0; i < 9; i++) clearDisc(map, 10 + i * 7, 27, 2, TILE.PATH);
  for (let i = 0; i < 8; i++) clearDisc(map, 38, 6 + i * 5, 2, TILE.PATH);
  // arenas around truths / bosses
  for (const [x, y] of [[15, 10], [64, 8], [15, 38], [62, 42], [37, 5], [10, 12], [68, 45]]) clearDisc(map, x, y, 5, TILE.PATH);
  // eye gate dais
  clearDisc(map, 71, 13, 5, TILE.STONE);
  // rubble
  for (let i = 0; i < 45; i++) {
    const x = Math.floor(4 + rand() * (z.w - 8)), y = Math.floor(4 + rand() * (z.h - 8));
    if (map[y][x] === TILE.FLOOR2) map[y][x] = rand() > .55 ? TILE.RUBBLE : TILE.BONE;
  }
}

function arenaMap(z, rand) {
  const { map } = z;
  fill(map, 0, 0, z.w, z.h, TILE.VOID);
  const cx = z.w / 2, cy = z.h / 2 + 1;
  for (let y = 2; y < z.h - 2; y++) {
    for (let x = 2; x < z.w - 2; x++) {
      const d = ((x - cx) / (z.w * .45)) ** 2 + ((y - cy) / (z.h * .41)) ** 2;
      if (d <= 1) map[y][x] = TILE.STONE;
      else if (d <= 1.08) map[y][x] = TILE.CHASM;
    }
  }
  for (let r = 5; r < 16; r += 5) {
    for (let a = 0; a < Math.PI * 2; a += .1) {
      const x = Math.round(cx + Math.cos(a) * r * 1.25), y = Math.round(cy + Math.sin(a) * r * .9);
      if (x > 1 && y > 1 && x < z.w - 1 && y < z.h - 1) map[y][x] = TILE.CARPET;
    }
  }
  clearDisc(map, 20, 8, 4, TILE.PATH);
  clearDisc(map, 20, 24, 3, TILE.STONE);
}

// ------------------------------------------------------------------
//  Decor and object placement
// ------------------------------------------------------------------
function addDecor(z, rand) {
  const decor = [];
  const theme = z.theme;
  const isWalk = (x, y) => z.map[y]?.[x] !== undefined && !SOLID.has(z.map[y][x]);
  const near = (x, y, list, d = 3) => list.some(([a, b]) => Math.abs(a - x) < d && Math.abs(b - y) < d);
  const reserved = [
    z.spawn, ...z.exits.map(e => [e.x, e.y]), ...z.npcs.map(n => [n.x, n.y]),
    ...z.features.filter(f => f.x).map(f => [f.x, f.y]), ...z.chests.map(c => [c.x, c.y]),
  ];
  const poolByTheme = {
    forest: ['tree', 'deadTree', 'grave', 'bones', 'flowers', 'rock', 'deadTree', 'stump'],
    village: ['grave', 'bones', 'fence', 'flowers', 'rock', 'deadTree', 'well'],
    keep: ['bones', 'brazier', 'banner', 'rubble', 'chain', 'grave'],
    temple: ['pillar', 'statue', 'candle', 'bones', 'flowers'],
    cave: ['rock', 'crystal', 'mushroom', 'bones', 'web', 'stalagmite'],
    kingdom: ['pillar', 'statue', 'brazier', 'bones', 'chain', 'grave'],
    abyss1: ['pillar', 'candle', 'bones', 'altar', 'pew', 'web', 'chain', 'rune'],
    abyss2: ['flesh', 'tentacle', 'bones', 'rune', 'crystal', 'chain'],
    arena: ['rune', 'flesh', 'tentacle', 'bones'],
  };
  const pool = poolByTheme[theme] || poolByTheme.forest;
  const count = Math.floor(z.w * z.h / 28);
  for (let i = 0; i < count; i++) {
    const x = 3 + rand() * (z.w - 6), y = 3 + rand() * (z.h - 6);
    const tx = Math.floor(x), ty = Math.floor(y);
    if (!isWalk(tx, ty) || near(tx, ty, reserved, 2)) continue;
    const type = pool[Math.floor(rand() * pool.length)];
    decor.push({ type, x: x * TS, y: y * TS, seed: Math.floor(rand() * 9999), under: true });
  }
  // fixed mood pieces
  const fixed = {
    forest: [
      ['brazier', 28, 28.6], ['deadTree', 24, 30], ['deadTree', 32, 30], ['grave', 20, 26], ['bones', 35, 25],
    ],
    village: [
      ['well', 28, 29], ['brazier', 27.8, 27.2], ['banner', 26.5, 20], ['grave', 20, 20], ['fence', 10, 25],
    ],
    keep: [
      ['brazier', 14, 27], ['brazier', 43, 12], ['banner', 39, 6], ['banner', 50, 6], ['chain', 36, 8],
    ],
    temple: [
      ['altar', 25, 9], ['statue', 23.2, 4], ['statue', 26.8, 4], ['candle', 21, 10], ['candle', 29, 10],
    ],
    kingdom: [
      ['statue', 38, 6], ['statue', 49, 6], ['brazier', 43, 10], ['chain', 41, 4], ['banner', 45, 4],
    ],
    abyss1: [
      ['altar', 60, 15], ['candle', 58, 12], ['candle', 62, 12], ['pew', 28, 26], ['pew', 32, 28],
      ['pillar', 31, 18], ['pillar', 39, 18], ['web', 45, 36], ['tentacle', 38, 40],
    ],
    abyss2: [
      ['flesh', 30, 18], ['tentacle', 50, 34], ['rune', 40, 25], ['crystal', 60, 35], ['obelisk', 64, 7.6],
    ],
    arena: [
      ['rune', 20, 16], ['flesh', 13, 15], ['flesh', 27, 15], ['tentacle', 10, 20], ['tentacle', 30, 20],
    ],
  };
  for (const [type, x, y] of fixed[theme] || []) decor.push({ type, x: x * TS, y: y * TS, seed: 123, under: true });
  return decor;
}

// ------------------------------------------------------------------
//  Build final zone
// ------------------------------------------------------------------
export function buildZone(id, gameState) {
  const src = ZONES[id];
  if (!src) throw new Error('Unknown zone ' + id);
  const z = {
    ...src,
    map: Array.from({ length: src.h }, () => Array(src.w).fill(TILE.GROUND)),
    seed: src.seed,
  };
  const rand = rngSeed(src.seed);
  switch (src.layout) {
    case 'forest': forestMap(z, rand); break;
    case 'village': villageMap(z, rand); break;
    case 'keep': keepMap(z, rand); break;
    case 'temple': templeMap(z, rand); break;
    case 'cave': caveMap(z, rand); break;
    case 'kingdom': kingdomMap(z, rand); break;
    case 'abyss1': abyss1Map(z, rand); break;
    case 'abyss2': abyss2Map(z, rand); break;
    case 'arena': arenaMap(z, rand); break;
  }
  // carve every critical point to a hub so nothing is unreachable
  const hub = src.spawn;
  const anchors = [
    ...src.exits.map(e => [e.x, e.y]), ...src.npcs.map(n => [n.x, n.y]),
    ...src.features.filter(f => f.x).map(f => [f.x, f.y]),
    ...src.chests.map(c => [c.x, c.y]),
    ...(src.rares || []).map(r => [r.x, r.y]),
    ...(src.latentBosses || []).map(b => [b.x, b.y]),
    ...(src.calamities || []).map(c => [c.x, c.y]),
  ];
  // clear important spots first
  for (const [x, y] of [src.spawn, ...anchors]) clearDisc(z.map, x, y, 2, src.layout === 'forest' ? TILE.PATH : ['village'].includes(src.layout) ? TILE.PATH : TILE.STONE);
  // carve a nervous system of paths
  for (const [x, y] of anchors) {
    if (src.layout === 'cave' || src.layout === 'abyss2') carveLine(z.map, hub[0], hub[1], x, y, 1, TILE.PATH);
    else carveLine(z.map, hub[0], hub[1], x, y, 1, src.layout === 'forest' ? TILE.PATH : TILE.STONE);
  }
  // second pass: connect some anchors horizontally for loops
  for (let i = 0; i < anchors.length - 1; i += 2) {
    const a = anchors[i], b = anchors[i + 1];
    carveLine(z.map, a[0], a[1], b[0], b[1], 1, src.layout === 'cave' ? TILE.PATH : TILE.STONE);
  }
  clearDisc(z.map, src.spawn[0], src.spawn[1], 3, TILE.STONE);
  clearDisc(z.map, hub[0], hub[1], 2, TILE.STONE);
  // build walkable list
  z.walkable = [];
  for (let y = 1; y < z.h - 1; y++) for (let x = 1; x < z.w - 1; x++)
    if (!SOLID.has(z.map[y][x])) z.walkable.push([x, y]);
  if (!z.walkable.length) throw new Error('No walkable in ' + id);
  // decor
  z.decor = addDecor(z, rand);
  z.base = renderZoneBase(z);
  // entity list (generated at runtime by game)
  z.enemySpawns = [];
  z.objectStates = gameState?.zoneStates?.[id] || {};
  return z;
}

export function findWalkableNear(z, x, y, radius = 8) {
  for (let r = 0; r <= radius; r++) {
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      const tx = Math.round(x + dx), ty = Math.round(y + dy);
      if (tx < 1 || ty < 1 || tx >= z.w - 1 || ty >= z.h - 1) continue;
      if (!SOLID.has(z.map[ty][tx])) return [tx, ty];
    }
  }
  return [z.spawn[0], z.spawn[1]];
}

export function randomWalkable(z, rand, avoid = [], minDist = 8) {
  for (let i = 0; i < 500; i++) {
    const [x, y] = z.walkable[Math.floor(rand() * z.walkable.length)];
    if (avoid.some(([ax, ay]) => (ax - x) ** 2 + (ay - y) ** 2 < minDist * minDist)) continue;
    return [x, y];
  }
  return z.walkable[0];
}
