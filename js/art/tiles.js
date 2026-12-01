// ============================================================
//  Pixel tile art. Everything is generated — no external assets.
// ============================================================

export const TILE = {
  VOID: 0, GROUND: 1, WALL: 2, WATER: 3, TREE: 4, RUBBLE: 5,
  PATH: 6, STONE: 7, CARPET: 8, BONE: 9, CHASM: 10, ASH: 11,
  FLOOR2: 12,
};

export const SOLID = new Set([TILE.VOID, TILE.WALL, TILE.WATER, TILE.TREE, TILE.RUBBLE, TILE.CHASM]);
export const TS = 16;

export const THEMES = {
  forest: {
    base: '#26301f', alt: '#2c3624', path: '#4b4232', pathAlt: '#544a37',
    wall: '#131a12', wallTop: '#38452d', liquid: '#1b3030', fog: '#0a100c',
    minimap: '#30402a', minimapWall: '#131a12', light: '#e0a459',
  },
  village: {
    base: '#302d27', alt: '#38342b', path: '#514b3e', pathAlt: '#5c5445',
    wall: '#211e1a', wallTop: '#4a4135', liquid: '#202e33', fog: '#100e0b',
    minimap: '#4b4232', minimapWall: '#211e1a', light: '#e0a459',
  },
  keep: {
    base: '#2f2b29', alt: '#383230', path: '#47403c', pathAlt: '#514944',
    wall: '#1b1817', wallTop: '#51443b', liquid: '#1d1111', fog: '#0e0a09',
    minimap: '#3d3734', minimapWall: '#1b1817', light: '#e88850',
  },
  temple: {
    base: '#343330', alt: '#3d3c38', path: '#4b4a45', pathAlt: '#585752',
    wall: '#201f1e', wallTop: '#6d6553', liquid: '#1b2c34', fog: '#0e0d0b',
    minimap: '#47443d', minimapWall: '#201f1e', light: '#e8d18a',
  },
  cave: {
    base: '#292525', alt: '#312c2b', path: '#3b3533', pathAlt: '#443c39',
    wall: '#151212', wallTop: '#473d39', liquid: '#15222a', fog: '#080707',
    minimap: '#38312f', minimapWall: '#151212', light: '#d7a266',
  },
  kingdom: {
    base: '#2b2a25', alt: '#343229', path: '#4a463b', pathAlt: '#585344',
    wall: '#181713', wallTop: '#685e45', liquid: '#182126', fog: '#0b0a07',
    minimap: '#454033', minimapWall: '#181713', light: '#e2c276',
  },
  abyss1: {
    base: '#1b1922', alt: '#211e2b', path: '#302b3b', pathAlt: '#3b3448',
    wall: '#0d0b12', wallTop: '#453d57', liquid: '#0e0d1d', fog: '#050409',
    minimap: '#2a2636', minimapWall: '#0d0b12', light: '#b47ee0',
  },
  abyss2: {
    base: '#1d101b', alt: '#25131f', path: '#3a1d32', pathAlt: '#4a2440',
    wall: '#0d060b', wallTop: '#572542', liquid: '#140614', fog: '#060206',
    minimap: '#321626', minimapWall: '#0d060b', light: '#ec4f9a',
  },
  arena: {
    base: '#130b13', alt: '#180d17', path: '#2c1428', pathAlt: '#391a34',
    wall: '#050305', wallTop: '#3f1c39', liquid: '#09030a', fog: '#030103',
    minimap: '#241020', minimapWall: '#050305', light: '#ec4f9a',
  },
};

function hash(x, y, s = 0) {
  let h = x * 374761393 + y * 668265263 + s * 2147483647;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function px(ctx, x, y, c) { ctx.fillStyle = c; ctx.fillRect(x, y, 1, 1); }

// Draw a 16×16 ground tile. Variants seeded by world coordinates.
export function drawGroundTile(ctx, themeName, tile, vx, vy, seed) {
  const th = THEMES[themeName] || THEMES.forest;
  const r = (n) => hash(vx, vy, seed + n);
  switch (tile) {
    case TILE.WATER: {
      ctx.fillStyle = th.liquid; ctx.fillRect(0, 0, TS, TS);
      for (let i = 0; i < 7; i++) {
        const x = Math.floor(r(i) * 14), y = Math.floor(r(i + 10) * 14);
        ctx.fillStyle = 'rgba(130,190,200,.10)'; ctx.fillRect(x, y, 2 + (i % 3), 1);
      }
      break;
    }
    case TILE.CHASM: {
      ctx.fillStyle = '#050308'; ctx.fillRect(0, 0, TS, TS);
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = `rgba(${120 + (i % 2) * 60},30,${90 + i * 8},.16)`;
        ctx.fillRect(Math.floor(r(i) * 15), Math.floor(r(i + 3) * 15), 1, 1);
      }
      break;
    }
    case TILE.WALL: {
      ctx.fillStyle = th.wall; ctx.fillRect(0, 0, TS, TS);
      ctx.fillStyle = th.wallTop; ctx.fillRect(0, 0, TS, 3 + (r(1) > .65 ? 2 : 0));
      ctx.fillStyle = 'rgba(0,0,0,.28)';
      for (let i = 0; i < 4; i++) {
        const x = Math.floor(r(i + 2) * 12), y = 5 + Math.floor(r(i + 8) * 9);
        ctx.fillRect(x, y, 1 + Math.floor(r(i + 4) * 3), 1);
      }
      // block seams
      ctx.fillStyle = 'rgba(0,0,0,.22)';
      if (r(5) > .5) ctx.fillRect(0, 8, TS, 1);
      if (r(6) > .6) ctx.fillRect(7, 0, 1, TS);
      break;
    }
    case TILE.TREE: {
      drawGroundTile(ctx, themeName, TILE.GROUND, vx, vy, seed + 30);
      ctx.fillStyle = '#21160f'; ctx.fillRect(7, 8, 3, 7);
      ctx.fillStyle = '#172016'; ctx.fillRect(2, 2, 12, 9);
      ctx.fillStyle = '#243120'; ctx.fillRect(4, 0, 8, 3); ctx.fillRect(0, 4, 4, 6); ctx.fillRect(12, 4, 3, 6);
      ctx.fillStyle = '#33422b';
      ctx.fillRect(3, 2, 3, 2); ctx.fillRect(9, 4, 3, 2); ctx.fillRect(5, 7, 3, 2);
      break;
    }
    case TILE.RUBBLE: {
      drawGroundTile(ctx, themeName, TILE.GROUND, vx, vy, seed + 40);
      ctx.fillStyle = '#4e4a43'; ctx.fillRect(3, 7, 6, 3); ctx.fillRect(10, 9, 4, 4);
      ctx.fillStyle = '#332f2b'; ctx.fillRect(5, 10, 8, 3);
      ctx.fillStyle = '#666055'; ctx.fillRect(4, 6, 2, 1); ctx.fillRect(11, 8, 1, 1);
      break;
    }
    case TILE.PATH: {
      ctx.fillStyle = th.path; ctx.fillRect(0, 0, TS, TS);
      for (let i = 0; i < 10; i++) {
        const x = Math.floor(r(i) * 15), y = Math.floor(r(i + 12) * 15);
        ctx.fillStyle = r(i + 20) > .5 ? th.pathAlt : 'rgba(0,0,0,.13)';
        ctx.fillRect(x, y, 1 + Math.floor(r(i + 3) * 2), 1);
      }
      break;
    }
    case TILE.STONE: {
      ctx.fillStyle = th.base; ctx.fillRect(0, 0, TS, TS);
      ctx.fillStyle = 'rgba(255,255,255,.035)';
      if (r(1) > .5) ctx.fillRect(0, 7, TS, 1);
      if (r(2) > .5) ctx.fillRect(7, 0, 1, TS);
      ctx.fillStyle = 'rgba(0,0,0,.12)';
      for (let i = 0; i < 3; i++) ctx.fillRect(Math.floor(r(i + 3) * 15), Math.floor(r(i + 8) * 15), 2, 1);
      break;
    }
    case TILE.CARPET: {
      ctx.fillStyle = '#4a1f28'; ctx.fillRect(0, 0, TS, TS);
      ctx.fillStyle = '#6c2b36'; ctx.fillRect(1, 0, 14, 16);
      ctx.fillStyle = '#8f443e'; ctx.fillRect(2, 2, 12, 1); ctx.fillRect(2, 13, 12, 1);
      ctx.fillStyle = '#b08b53'; ctx.fillRect(7, 6, 2, 2); ctx.fillRect(3, 8, 1, 1); ctx.fillRect(12, 8, 1, 1);
      break;
    }
    case TILE.BONE: {
      drawGroundTile(ctx, themeName, TILE.GROUND, vx, vy, seed + 50);
      ctx.fillStyle = '#b8ae90'; ctx.fillRect(5, 6, 5, 1); ctx.fillRect(4, 5, 1, 3);
      ctx.fillStyle = '#8a8068'; ctx.fillRect(6, 11, 4, 2);
      break;
    }
    case TILE.ASH: {
      ctx.fillStyle = '#3a352f'; ctx.fillRect(0, 0, TS, TS);
      for (let i = 0; i < 14; i++) {
        ctx.fillStyle = r(i) > .6 ? '#554d42' : '#2d2924';
        ctx.fillRect(Math.floor(r(i + 2) * 15), Math.floor(r(i + 9) * 15), 1, 1);
      }
      break;
    }
    case TILE.FLOOR2: {
      ctx.fillStyle = '#2a1224'; ctx.fillRect(0, 0, TS, TS);
      ctx.fillStyle = 'rgba(220,60,120,.13)'; ctx.fillRect(2, 3, 2, 9);
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(0, 8, 16, 1);
      break;
    }
    default: {
      ctx.fillStyle = r(0) > .5 ? th.base : th.alt;
      ctx.fillRect(0, 0, TS, TS);
      if (themeName === 'forest' || themeName === 'village') {
        for (let i = 0; i < 4; i++) {
          ctx.fillStyle = r(i) > .55 ? 'rgba(95,120,65,.25)' : 'rgba(0,0,0,.12)';
          ctx.fillRect(Math.floor(r(i + 5) * 15), Math.floor(r(i + 8) * 15), 1, 2);
        }
      } else if (themeName === 'abyss2' || themeName === 'arena') {
        for (let i = 0; i < 3; i++) {
          ctx.fillStyle = 'rgba(255,90,150,.09)';
          ctx.fillRect(Math.floor(r(i) * 14), Math.floor(r(i + 7) * 14), 2, 1);
        }
      }
    }
  }
}

// Draw a decoration at world pixel position.
export function drawDecor(ctx, type, x, y, seed, theme, time = 0) {
  const r = (n) => hash(Math.floor(x), Math.floor(y), seed + n);
  ctx.save();
  switch (type) {
    case 'tree': {
      ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(x + 2, y + 3, 13, 5, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#2b1c12'; ctx.fillRect(x - 2, y - 16, 4, 20);
      ctx.fillStyle = '#172018'; ctx.beginPath(); ctx.arc(x, y - 22, 15, 0, 7); ctx.fill();
      ctx.fillStyle = '#23301f'; ctx.beginPath(); ctx.arc(x - 5, y - 25, 10, 0, 7); ctx.fill();
      ctx.fillStyle = '#33412b'; ctx.fillRect(x - 7, y - 29, 5, 4); ctx.fillRect(x + 2, y - 25, 4, 3); ctx.fillRect(x - 11, y - 22, 3, 3);
      break;
    }
    case 'deadTree': {
      ctx.strokeStyle = '#2a2119'; ctx.lineWidth = 3; ctx.beginPath();
      ctx.moveTo(x, y); ctx.lineTo(x - 2, y - 16); ctx.lineTo(x - 9, y - 26); ctx.moveTo(x - 2, y - 16); ctx.lineTo(x + 7, y - 25);
      ctx.moveTo(x - 2, y - 8); ctx.lineTo(x + 5, y - 15); ctx.stroke(); break;
    }
    case 'grave': {
      ctx.fillStyle = '#49443d'; ctx.fillRect(x - 5, y - 9, 10, 10); ctx.fillRect(x - 3, y - 12, 6, 3);
      ctx.fillStyle = '#6b665d'; ctx.fillRect(x - 4, y - 9, 2, 9);
      ctx.fillStyle = '#25231f'; ctx.fillRect(x - 3, y - 6, 6, 1); ctx.fillRect(x - 1, y - 8, 1, 5);
      break;
    }
    case 'pillar': {
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(x - 9, y + 2, 20, 4);
      ctx.fillStyle = '#4b4740'; ctx.fillRect(x - 6, y - 26, 12, 28);
      ctx.fillStyle = '#676157'; ctx.fillRect(x - 6, y - 26, 3, 28);
      ctx.fillStyle = '#2f2c27'; ctx.fillRect(x + 2, y - 26, 3, 28);
      ctx.fillStyle = '#6b665b'; ctx.fillRect(x - 8, y - 29, 16, 5);
      break;
    }
    case 'statue': {
      ctx.fillStyle = '#413e38'; ctx.fillRect(x - 7, y - 10, 14, 11);
      ctx.fillStyle = '#777063'; ctx.fillRect(x - 4, y - 25, 8, 16);
      ctx.fillStyle = '#5a5460'; ctx.fillRect(x - 6, y - 27, 12, 4);
      ctx.fillStyle = '#29251f'; ctx.fillRect(x - 2, y - 22, 1, 2); ctx.fillRect(x + 2, y - 22, 1, 2);
      ctx.fillStyle = '#8e856f'; ctx.fillRect(x - 9, y - 21, 4, 3); ctx.fillRect(x + 6, y - 18, 4, 3);
      break;
    }
    case 'brazier': {
      const flick = Math.sin(time * 8 + seed) * 2;
      ctx.fillStyle = '#332d27'; ctx.fillRect(x - 4, y - 9, 8, 4); ctx.fillRect(x - 1, y - 6, 2, 8);
      ctx.fillStyle = 'rgba(255,154,64,.18)'; ctx.beginPath(); ctx.arc(x, y - 13, 16, 0, 7); ctx.fill();
      ctx.fillStyle = '#e38b3d'; ctx.beginPath(); ctx.moveTo(x - 3, y - 9); ctx.lineTo(x + flick, y - 20); ctx.lineTo(x + 4, y - 9); ctx.fill();
      ctx.fillStyle = '#ffd47b'; ctx.beginPath(); ctx.moveTo(x - 1, y - 9); ctx.lineTo(x + flick / 2, y - 16); ctx.lineTo(x + 2, y - 9); ctx.fill();
      break;
    }
    case 'candle': {
      const flick = Math.sin(time * 11 + seed) * 1;
      ctx.fillStyle = '#d8c9aa'; ctx.fillRect(x - 1, y - 7, 3, 7);
      ctx.fillStyle = 'rgba(255,220,120,.18)'; ctx.beginPath(); ctx.arc(x + .5, y - 10, 14, 0, 7); ctx.fill();
      ctx.fillStyle = '#ffcf72'; ctx.fillRect(x + flick, y - 11, 1, 3);
      break;
    }
    case 'bones': {
      ctx.fillStyle = '#a99f83'; ctx.fillRect(x - 6, y - 2, 8, 1); ctx.fillRect(x + 3, y - 4, 1, 4);
      ctx.fillRect(x - 4, y + 1, 6, 1); ctx.fillStyle = '#c7bda0'; ctx.fillRect(x + 4, y - 3, 2, 2);
      break;
    }
    case 'crystal': {
      const pulse = .5 + Math.sin(time * 2 + seed) * .2;
      ctx.fillStyle = `rgba(160,110,240,${.15 + pulse * .1})`; ctx.beginPath(); ctx.arc(x, y - 8, 15, 0, 7); ctx.fill();
      ctx.fillStyle = '#6f4b9b'; ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x, y - 17); ctx.lineTo(x + 5, y); ctx.fill();
      ctx.fillStyle = '#ad8ce3'; ctx.beginPath(); ctx.moveTo(x - 1, y - 2); ctx.lineTo(x, y - 15); ctx.lineTo(x + 2, y - 2); ctx.fill();
      break;
    }
    case 'mushroom': {
      ctx.fillStyle = '#5b4f63'; ctx.fillRect(x - 1, y - 4, 2, 5);
      ctx.fillStyle = '#7c5d83'; ctx.beginPath(); ctx.ellipse(x, y - 5, 5, 3, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#bb8ec2'; ctx.fillRect(x - 3, y - 6, 2, 1);
      break;
    }
    case 'banner': {
      ctx.fillStyle = '#33292a'; ctx.fillRect(x - 8, y - 36, 16, 3);
      ctx.fillStyle = '#4c1e28'; ctx.fillRect(x - 6, y - 33, 12, 22);
      ctx.fillStyle = '#8e5b3d'; ctx.fillRect(x - 5, y - 28, 10, 2); ctx.fillRect(x - 2, y - 24, 4, 7);
      break;
    }
    case 'pew': {
      ctx.fillStyle = '#2b1d16'; ctx.fillRect(x - 15, y - 8, 30, 4);
      ctx.fillStyle = '#4b3425'; ctx.fillRect(x - 15, y - 8, 30, 1);
      ctx.fillStyle = '#201510'; ctx.fillRect(x - 13, y - 4, 3, 6); ctx.fillRect(x + 10, y - 4, 3, 6);
      break;
    }
    case 'altar': {
      ctx.fillStyle = '#3a3339'; ctx.fillRect(x - 18, y - 12, 36, 14);
      ctx.fillStyle = '#5e5260'; ctx.fillRect(x - 18, y - 15, 36, 4);
      ctx.fillStyle = '#9c7d52'; ctx.fillRect(x - 4, y - 21, 8, 6);
      ctx.fillStyle = 'rgba(255,190,100,.2)'; ctx.beginPath(); ctx.arc(x, y - 18, 22, 0, 7); ctx.fill();
      break;
    }
    case 'obelisk': {
      ctx.fillStyle = '#2d2931'; ctx.fillRect(x - 7, y - 34, 14, 36);
      ctx.fillStyle = '#4d4656'; ctx.fillRect(x - 7, y - 34, 4, 36);
      ctx.fillStyle = '#b786e6'; ctx.fillRect(x - 1, y - 28, 2, 18); ctx.fillRect(x - 4, y - 23, 8, 2);
      break;
    }
    case 'web': {
      ctx.strokeStyle = 'rgba(190,190,200,.18)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x - 12, y - 16); ctx.lineTo(x + 10, y); ctx.moveTo(x - 2, y - 18); ctx.lineTo(x + 4, y + 2); ctx.moveTo(x - 14, y - 2); ctx.lineTo(x + 8, y - 14); ctx.stroke();
      break;
    }
    case 'flesh': {
      ctx.fillStyle = '#381927'; ctx.beginPath(); ctx.ellipse(x, y, 17, 9, .3, 0, 7); ctx.fill();
      ctx.fillStyle = '#5e2639'; ctx.fillRect(x - 10, y - 2, 9, 2); ctx.fillRect(x + 3, y + 2, 7, 1);
      break;
    }
    case 'tentacle': {
      ctx.strokeStyle = '#4d1930'; ctx.lineWidth = 5; ctx.beginPath();
      ctx.moveTo(x - 14, y); ctx.quadraticCurveTo(x - 4, y - 18, x + 5, y - 10); ctx.stroke();
      ctx.strokeStyle = '#8b2f50'; ctx.lineWidth = 2; ctx.stroke();
      break;
    }
    case 'chain': {
      ctx.strokeStyle = '#514b50'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - 36); ctx.lineTo(x, y - 8); ctx.stroke();
      ctx.fillStyle = '#5c5558'; ctx.fillRect(x - 3, y - 8, 6, 3);
      break;
    }
    case 'runes': {
      ctx.fillStyle = 'rgba(190,120,255,.35)'; ctx.fillRect(x - 9, y - 2, 2, 2); ctx.fillRect(x + 2, y - 6, 2, 2);
      ctx.fillRect(x + 7, y + 1, 2, 2); ctx.fillRect(x - 3, y + 3, 2, 2);
      break;
    }
    case 'wreck': {
      ctx.fillStyle = '#2a2118'; ctx.fillRect(x - 18, y - 8, 30, 6); ctx.fillRect(x + 2, y - 19, 4, 12);
      ctx.fillStyle = '#453625'; ctx.fillRect(x - 12, y - 5, 18, 2);
      break;
    }
    case 'rock': {
      ctx.fillStyle = '#39332e'; ctx.beginPath(); ctx.ellipse(x, y - 4, 9, 7, .2, 0, 7); ctx.fill();
      ctx.fillStyle = '#554c42'; ctx.fillRect(x - 5, y - 9, 5, 2);
      break;
    }
    case 'flowers': {
      ctx.fillStyle = '#6a3344'; ctx.fillRect(x - 5, y - 3, 1, 3); ctx.fillRect(x + 2, y - 4, 1, 4); ctx.fillRect(x + 7, y - 2, 1, 2);
      ctx.fillStyle = '#c46a7d'; ctx.fillRect(x - 6, y - 4, 3, 1); ctx.fillRect(x + 1, y - 5, 3, 1); ctx.fillRect(x + 6, y - 3, 3, 1);
      break;
    }
    case 'fence': {
      ctx.fillStyle = '#3b2d22'; ctx.fillRect(x - 14, y - 8, 28, 2); ctx.fillRect(x - 12, y - 4, 24, 1);
      ctx.fillRect(x - 11, y - 12, 3, 12); ctx.fillRect(x + 8, y - 12, 3, 12);
      break;
    }
    case 'well': {
      ctx.fillStyle = '#3a3530'; ctx.fillRect(x - 10, y - 10, 20, 12);
      ctx.fillStyle = '#1b2628'; ctx.fillRect(x - 7, y - 7, 14, 6);
      ctx.fillStyle = '#5a5145'; ctx.fillRect(x - 11, y - 12, 22, 3);
      break;
    }
    case 'house': {
      ctx.fillStyle = '#2a221d'; ctx.fillRect(x - 18, y - 24, 36, 25);
      ctx.fillStyle = '#4b3527'; ctx.beginPath(); ctx.moveTo(x - 22, y - 24); ctx.lineTo(x, y - 38); ctx.lineTo(x + 22, y - 24); ctx.fill();
      ctx.fillStyle = '#17110e'; ctx.fillRect(x - 5, y - 14, 10, 15);
      ctx.fillStyle = '#c08a4b'; ctx.fillRect(x - 13, y - 16, 5, 5); ctx.fillRect(x + 8, y - 16, 5, 5);
      break;
    }
    case 'sconce': {
      ctx.fillStyle = 'rgba(240,170,90,.2)'; ctx.beginPath(); ctx.arc(x, y - 18, 20, 0, 7); ctx.fill();
      ctx.fillStyle = '#4c3c2f'; ctx.fillRect(x - 2, y - 20, 4, 6);
      ctx.fillStyle = '#f2b55c'; ctx.fillRect(x - 1, y - 24, 2, 4);
      break;
    }
    default: break;
  }
  ctx.restore();
}

// Pre-render terrain plus static decor. Returns an offscreen canvas.
export function renderZoneBase(zone) {
  const th = THEMES[zone.theme] || THEMES.forest;
  const c = document.createElement('canvas');
  c.width = zone.w * TS; c.height = zone.h * TS;
  const g = c.getContext('2d');
  g.imageSmoothingEnabled = false;
  for (let y = 0; y < zone.h; y++) {
    for (let x = 0; x < zone.w; x++) {
      const t = zone.map[y][x];
      g.save(); g.translate(x * TS, y * TS);
      drawGroundTile(g, zone.theme, t, x, y, zone.seed || 1);
      g.restore();
    }
  }
  // wall depth shadow
  for (let y = 0; y < zone.h; y++) {
    for (let x = 0; x < zone.w; x++) {
      if (zone.map[y][x] !== TILE.WALL) continue;
      if (y + 1 < zone.h && zone.map[y + 1][x] !== TILE.WALL) {
        g.fillStyle = 'rgba(0,0,0,.28)';
        g.fillRect(x * TS, (y + 1) * TS, TS, 4);
      }
    }
  }
  for (const d of zone.decor || []) {
    if (d.under) drawDecor(g, d.type, d.x, d.y, d.seed || zone.seed, zone.theme, 0);
  }
  // subtle grime
  g.fillStyle = 'rgba(0,0,0,.035)';
  for (let i = 0; i < zone.w * zone.h * .5; i++) {
    const x = Math.floor(hash(i, zone.seed, 2) * c.width);
    const y = Math.floor(hash(i, zone.seed, 7) * c.height);
    g.fillRect(x, y, 1, 1);
  }
  return c;
}

// Animated decals and lights are drawn per frame by the game.
export function drawMiniMap(canvas, zone, player, marks = []) {
  const ctx = canvas.getContext('2d');
  const th = THEMES[zone.theme] || THEMES.forest;
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(4,4,8,.55)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const sx = canvas.width / zone.w, sy = canvas.height / zone.h;
  for (let y = 0; y < zone.h; y++) {
    for (let x = 0; x < zone.w; x++) {
      const t = zone.map[y][x];
      if (t === TILE.VOID || t === TILE.WALL || t === TILE.TREE || t === TILE.RUBBLE) {
        ctx.fillStyle = th.minimapWall; ctx.fillRect(x * sx, y * sy, Math.ceil(sx), Math.ceil(sy));
      } else if (t === TILE.WATER || t === TILE.CHASM) {
        ctx.fillStyle = t === TILE.CHASM ? '#1d0c1b' : '#183034';
        ctx.fillRect(x * sx, y * sy, Math.ceil(sx), Math.ceil(sy));
      } else if (t === TILE.CARPET) {
        ctx.fillStyle = '#55232e'; ctx.fillRect(x * sx, y * sy, Math.ceil(sx), Math.ceil(sy));
      } else {
        ctx.fillStyle = th.minimap; ctx.fillRect(x * sx, y * sy, Math.ceil(sx), Math.ceil(sy));
      }
    }
  }
  for (const m of marks) {
    if (m.hidden) continue;
    ctx.fillStyle = m.color || '#e8c987';
    const rx = m.x * sx, ry = m.y * sy;
    ctx.fillRect(rx - 1, ry - 1, 3, 3);
  }
  if (player) {
    ctx.fillStyle = '#fff3cf';
    ctx.fillRect(player.x / TS * sx - 1.5, player.y / TS * sy - 1.5, 4, 4);
    ctx.strokeStyle = 'rgba(255,240,190,.5)';
    ctx.strokeRect(player.x / TS * sx - 3, player.y / TS * sy - 3, 7, 7);
  }
}
