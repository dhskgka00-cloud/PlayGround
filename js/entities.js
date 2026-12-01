// ============================================================
//  Enemies: data-driven monsters with authored attack patterns.
//  The AI reads each bestiary entry's patterns, cadence and
//  resistances. Bosses add phases and summons.
// ============================================================

import { STATUS } from './data/index.js';

const TAU = Math.PI * 2;
const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class Enemy {
  constructor(game, id, def, x, y, opts = {}) {
    this.game = game;
    this.id = id;
    this.def = def;
    this.name = def.name;
    this.x = x; this.y = y;
    this.spawnX = x; this.spawnY = y;
    this.hp = def.hp; this.maxHp = def.hp;
    this.radius = def.radius || 12;
    this.scale = def.scale || 1;
    this.sprite = def.sprite || 'husk';
    this.palette = def.palette || ['#444', '#777', '#bbb'];
    this.level = def.level || 1;
    this.tier = def.tier || 'normal';
    this.boss = !!def.boss;
    this.calamity = !!def.calamity;
    this.optionalBoss = !!def.optionalBoss;
    this.xp = def.xp || 10;
    this.gold = def.gold || [1, 4];
    this.baseSpeed = def.speed || 36;
    this.atk = def.atk || 6;
    this.defense = def.def || 1;
    this.patterns = def.patterns || ['melee'];
    this.range = def.range || 34;
    this.attackCd = def.attackCd || 1.5;
    this.element = def.element || 'physical';
    this.weak = def.weak || [];
    this.resist = def.resist || [];
    this.aggroRange = def.aggro || 150;
    this.flying = !!def.flying;
    this.drops = def.drops || [];
    this.negotiable = def.negotiable || null;
    this.negotiated = false;
    this.spared = false;
    this.rare = !!opts.rare;
    this.summoned = !!opts.summoned;
    this.dormant = !!opts.dormant;
    this.aggroed = !!opts.aggroed;
    this.atkTimer = opts.aggroed ? .5 : rand(.7, 2.2);
    this.anim = rand(0, 10);
    this.wanderTimer = rand(.5, 2.5);
    this.wanderAngle = rand(0, TAU);
    this.hitFlash = 0;
    this.dead = false;
    this.phase = 0;
    this.invuln = 0;
    this.poisonStacks = 0;
    this.statuses = [];
    this.lastDamaged = 0;
    this.casting = 0;
    this.castPattern = null;
    this.summonCount = 0;
    this.contactCd = 0;
    this.spawnGrace = opts.aggroed ? 0 : .3;
  }

  get speedMult() {
    let m = 1;
    for (const s of this.statuses) {
      if (s.id === 'stun') return 0;
      if (s.id === 'slow') m = Math.min(m, .45);
      if (s.id === 'fear') m = Math.min(m, .65);
    }
    return m;
  }

  get damageTakenMult() {
    let m = 1;
    for (const s of this.statuses) if (s.id === 'mark') m = Math.max(m, 1.3);
    return m;
  }
}

export function hasStatus(e, id) { return e.statuses.some(s => s.id === id); }

export function addEnemyStatus(e, id, duration, power = 1) {
  const def = STATUS[id];
  if (!def) return;
  let s = e.statuses.find(v => v.id === id);
  if (!s) {
    s = { id, name: def.name, color: def.color, icon: def.icon, t: 0, tickTimer: 0, power, stacks: 0 };
    e.statuses.push(s);
  }
  s.t = Math.max(s.t, duration);
  s.power = Math.max(s.power || 0, power);
  if (id === 'poison') {
    s.stacks = Math.min(6, (s.stacks || 0) + 1);
    e.poisonStacks = s.stacks;
  }
}

export function updateEnemies(game, dt) {
  const p = game.player;
  if (!p) return;
  for (const e of game.enemies) {
    if (e.dead) continue;
    e.anim += dt;
    e.hitFlash = Math.max(0, e.hitFlash - dt * 4);
    e.invuln = Math.max(0, e.invuln - dt);
    e.contactCd = Math.max(0, e.contactCd - dt);
    e.atkTimer -= dt;
    if (e.spawnGrace > 0) { e.spawnGrace -= dt; continue; }
    updateStatuses(game, e, dt);
    if (e.dead) continue;
    if (e.dormant) continue;
    const dx = p.x - e.x, dy = p.y - e.y;
    const dist = Math.hypot(dx, dy) || 1;
    // Smoke bombs and stealth make enemies lose their target.
    const unseen = p.smokeT > 0 || (p.sneaking && dist > e.aggroRange * .55 && !e.aggroed);
    if (!e.aggroed && !unseen && dist < e.aggroRange) {
      e.aggroed = true;
      if (!e.boss && !e.rare && Math.random() < .25) game.audio.sfx('roar');
    }
    // Bosses do not leash. Everyone else eventually returns home.
    if (e.aggroed && !e.boss && !e.rare && dist > e.aggroRange * 2.6 && Math.abs(e.x - e.spawnX) + Math.abs(e.y - e.spawnY) > 90) {
      e.aggroed = false;
    }
    if (unseen) e.aggroed = false;

    // A stunned enemy can still be pushed but cannot act.
    const canAct = e.speedMult > 0;
    if (!e.aggroed) {
      if (canAct) wander(game, e, dt);
      continue;
    }
    // Boss phase checks (Ignit has three phases; other bosses gain one).
    checkPhases(game, e);

    // Attack if in range; otherwise close the distance or strafe.
    const ranged = ['bolt', 'volley', 'beam', 'ring', 'spore', 'fear', 'hook', 'teleport', 'clone', 'phase'].some(k => e.patterns.includes(k));
    const desired = ranged ? Math.max(e.range * .65, 70) : e.range * .78;
    if (canAct) {
      if (e.atkTimer <= 0 && (dist < e.range * 1.3 || (ranged && dist < e.range * 1.7))) {
        performAttack(game, e, dist);
      } else if (dist > desired) {
        moveToward(game, e, p.x, p.y, dt);
      } else if (ranged && dist < desired * .55) {
        moveToward(game, e, e.x - dx, e.y - dy, dt, .7);
      } else if (ranged) {
        strafe(game, e, dt);
      }
    }
    // Contact damage for clinging horrors.
    if (dist < e.radius + p.radius + 2 && e.contactCd <= 0 && !e.patterns.includes('melee')) {
      e.contactCd = 1.1;
      game.damagePlayer(e.atk * .45, e.element, e);
    }
  }
  // Soft separation so packs do not occupy one pixel.
  for (let i = 0; i < game.enemies.length; i++) {
    const a = game.enemies[i];
    if (a.dead) continue;
    for (let j = i + 1; j < game.enemies.length; j++) {
      const b = game.enemies[j];
      if (b.dead) continue;
      const dx = b.x - a.x, dy = b.y - a.y;
      const d2 = dx * dx + dy * dy;
      const min = (a.radius + b.radius) * .75;
      if (d2 > 0 && d2 < min * min) {
        const d = Math.sqrt(d2);
        const push = (min - d) * .5;
        const nx = dx / d, ny = dy / d;
        a.x -= nx * push; a.y -= ny * push;
        b.x += nx * push; b.y += ny * push;
      }
    }
  }
}

function updateStatuses(game, e, dt) {
  for (const s of [...e.statuses]) {
    s.t -= dt;
    if (s.t <= 0) {
      e.statuses = e.statuses.filter(v => v !== s);
      continue;
    }
    if (['bleed', 'poison', 'burn'].includes(s.id)) {
      s.tickTimer = (s.tickTimer || 0) - dt;
      if (s.tickTimer <= 0) {
        const def = STATUS[s.id];
        s.tickTimer = def.tick;
        const base = Math.max(2, game.stats.attack * (def.dmg || .04) * (s.id === 'poison' ? 1 + (s.stacks || 1) * .25 : 1));
        game.damageEnemy(e, base * s.power, { element: s.id === 'burn' ? 'fire' : 'physical', silent: true, noCrit: true, dot: true });
        game.addParticles(e.x, e.y - e.radius, 2, s.id === 'burn' ? '#ef7b45' : s.id === 'poison' ? '#8fc052' : '#d04c4c', 30, .4);
      }
    }
  }
}

function checkPhases(game, e) {
  if (!e.boss) return;
  const pct = e.hp / e.maxHp;
  if (e.def.finalBoss) {
    if (pct < .66 && e.phase < 1) { e.phase = 1; game.bossPhase(e, 1); }
    if (pct < .33 && e.phase < 2) { e.phase = 2; game.bossPhase(e, 2); }
  } else if (pct < .5 && e.phase < 1) {
    e.phase = 1;
    game.bossPhase(e, 1);
  }
}

function wander(game, e, dt) {
  e.wanderTimer -= dt;
  if (e.wanderTimer <= 0) {
    e.wanderTimer = rand(1.2, 3.6);
    e.wanderAngle = rand(0, TAU);
  }
  const nx = e.x + Math.cos(e.wanderAngle) * e.baseSpeed * .28 * dt;
  const ny = e.y + Math.sin(e.wanderAngle) * e.baseSpeed * .28 * dt;
  if (game.canStand(nx, ny, e.radius * .35)) { e.x = nx; e.y = ny; }
  else e.wanderAngle += 1.7;
}

function moveToward(game, e, tx, ty, dt) {
  const dx = tx - e.x, dy = ty - e.y;
  const d = Math.hypot(dx, dy) || 1;
  const sp = e.baseSpeed * e.speedMult * dt;
  let nx = e.x + dx / d * sp, ny = e.y + dy / d * sp;
  if (e.flying) {
    // Flying enemies pass over low obstacles but not walls.
    if (game.canFly(nx, ny)) { e.x = nx; e.y = ny; return; }
  }
  if (game.canStand(nx, ny, e.radius * .38)) { e.x = nx; e.y = ny; return; }
  if (game.canStand(nx, e.y, e.radius * .38)) { e.x = nx; return; }
  if (game.canStand(e.x, ny, e.radius * .38)) { e.y = ny; }
}

function strafe(game, e, dt) {
  const p = game.player;
  const a = Math.atan2(p.y - e.y, p.x - e.x) + Math.PI / 2 * (Math.sin(e.anim * .7) > 0 ? 1 : -1);
  moveToward(game, e, e.x + Math.cos(a) * 40, e.y + Math.sin(a) * 40, dt * .55);
}

function performAttack(game, e, dist) {
  if (e.casting > 0) return;
  let pool = e.patterns;
  if (e.def.finalBoss) {
    if (e.phase === 0) pool = ['ring', 'spikes', 'volley', 'beam'];
    else if (e.phase === 1) pool = ['beam', 'summon', 'groundWave', 'ring', 'volley'];
    else pool = ['beam', 'volley', 'spikes', 'summon', 'ring', 'charge', 'drain'];
  }
  const pattern = pool[Math.floor(Math.random() * pool.length)];
  const heavy = ['beam', 'charge', 'groundWave', 'spikes', 'summon', 'slam', 'cleave', 'phase'].includes(pattern);
  e.atkTimer = e.attackCd * (heavy ? rand(.95, 1.3) : rand(.7, 1.05));
  if (e.boss) e.atkTimer *= .82;
  game.audio.sfx(pattern === 'summon' ? 'gate' : heavy ? 'swing' : 'hit');
  if (heavy) {
    e.casting = e.def.finalBoss ? .45 : .55;
    e.castPattern = pattern;
    return;
  }
  runPattern(game, e, pattern);
}

export function updateCasting(game, e, dt) {
  if (e.casting <= 0) return;
  e.casting -= dt;
  if (e.casting <= 0 && e.castPattern) {
    const pattern = e.castPattern;
    e.castPattern = null;
    runPattern(game, e, pattern);
  }
}

function runPattern(game, e, pattern) {
  const p = game.player;
  const dx = p.x - e.x, dy = p.y - e.y;
  const dist = Math.hypot(dx, dy) || 1;
  const ang = Math.atan2(dy, dx);
  switch (pattern) {
    case 'melee':
    case 'cleave':
    case 'sweep':
      if (dist < e.range * (pattern === 'melee' ? 1.25 : 1.6)) {
        game.damagePlayer(e.atk * (pattern === 'melee' ? 1 : .85), e.element, e);
        game.addParticles(p.x, p.y - 8, 5, '#d05b4f', 60, .4);
      }
      break;
    case 'lunge':
    case 'charge':
    case 'dive':
    case 'ambush': {
      const leap = pattern === 'dive' ? 90 : 72;
      const nx = e.x + Math.cos(ang) * leap, ny = e.y + Math.sin(ang) * leap;
      if (game.canStand(nx, ny, e.radius * .35)) { e.x = nx; e.y = ny; }
      if (dist < 70) game.damagePlayer(e.atk * 1.05, e.element, e);
      game.addParticles(e.x, e.y, 8, '#8a7b67', 70, .45);
      break;
    }
    case 'bolt':
      game.spawnEnemyProjectile(e, ang, 1, e.atk * .9, e.element, { speed: 190, color: '#e6a45c' });
      break;
    case 'volley': {
      const n = e.def.finalBoss ? 7 : 5;
      for (let i = 0; i < n; i++) game.spawnEnemyProjectile(e, ang + (i - (n - 1) / 2) * .17, 1, e.atk * .55, e.element, { speed: 210, color: '#ef6f9f' });
      break;
    }
    case 'ring': {
      const n = e.boss ? 16 : 10;
      for (let i = 0; i < n; i++) game.spawnEnemyProjectile(e, i / n * TAU + e.anim * .2, 1, e.atk * .58, e.element, { speed: 150, color: '#c47ae8' });
      break;
    }
    case 'poisonNova':
    case 'bleedNova': {
      game.spawnHazard({ x: e.x, y: e.y, r: e.boss ? 120 : 78, life: .3, hostile: true, type: 'burst', color: pattern === 'poisonNova' ? '#8fc052' : '#d04c4c', damage: e.atk * .9, element: pattern === 'poisonNova' ? 'poison' : 'physical', source: e });
      break;
    }
    case 'spore':
      game.spawnHazard({ x: p.x, y: p.y, r: 42, life: 3, hostile: true, type: 'cloud', color: '#8fc052', damage: e.atk * .25, element: 'poison', tick: .6, source: e });
      break;
    case 'fear':
      game.applyPlayerStatus('fear', 2.5);
      game.ui.flash('#4a2c62', .14);
      break;
    case 'teleport':
    case 'clone': {
      const a = rand(0, TAU), r = rand(70, 130);
      const nx = p.x + Math.cos(a) * r, ny = p.y + Math.sin(a) * r;
      if (game.canStand(nx, ny, e.radius * .4)) { e.x = nx; e.y = ny; }
      if (pattern === 'clone' && e.summonCount < 2 && game.enemies.length < 42) {
        e.summonCount++;
        const clone = game.spawnEnemyAt(e.id, e.x + rand(-20, 20), e.y + rand(-20, 20), { summoned: true, aggroed: true, hpScale: .28 });
        if (clone) {
          clone.tier = 'enhanced';
          clone.name = e.name + ' (Echo)';
          clone.xp = Math.round(e.xp * .15);
        }
      }
      break;
    }
    case 'grab':
    case 'hook':
      game.pullPlayer(e, pattern === 'hook' ? 110 : 70);
      game.damagePlayer(e.atk * .7, e.element, e);
      break;
    case 'slam':
      game.spawnHazard({ x: p.x, y: p.y, r: e.boss ? 80 : 48, life: .55, hostile: true, type: 'spikes', color: '#c46a7d', damage: e.atk * 1.1, element: 'physical', source: e });
      break;
    case 'spikes': {
      const n = e.boss ? 4 : 2;
      for (let i = 0; i < n; i++) {
        const a = rand(0, TAU), r = rand(30, e.boss ? 150 : 80);
        game.spawnHazard({ x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r, r: 34, life: .75, hostile: true, type: 'spikes', color: '#c46a7d', damage: e.atk * .85, element: 'physical', source: e });
      }
      break;
    }
    case 'groundWave':
      game.spawnHazard({ x: e.x, y: e.y, r: 36, life: 1.2, hostile: true, type: 'wave', color: '#e08a58', damage: e.atk * 1.1, element: e.element, source: e, vx: Math.cos(ang) * 155, vy: Math.sin(ang) * 155, traveled: 0, maxTravel: e.boss ? 380 : 240 });
      break;
    case 'beam':
      game.spawnBeam(e, ang, e.atk * (e.def.finalBoss ? 1.1 : .95), e.element);
      break;
    case 'summon':
      if (game.enemies.length < 40) {
        const n = e.boss ? (e.def.finalBoss ? 3 : 2) : 1;
        for (let i = 0; i < n; i++) game.summonMinion(e);
      }
      break;
    case 'drain': {
      const dmg = game.damagePlayer(e.atk * .8, e.element, e);
      e.hp = Math.min(e.maxHp, e.hp + (dmg || e.atk) * .6);
      game.addFloaters(e.x, e.y - e.radius, 'DRAIN', '#c47ae8');
      break;
    }
    case 'shieldBash':
      if (dist < e.range * 1.4) {
        game.damagePlayer(e.atk * .8, 'physical', e);
        game.applyPlayerStatus('stun', .9);
      }
      break;
    case 'phase':
      performAttack(game, e, dist);
      break;
    default:
      if (dist < e.range) game.damagePlayer(e.atk * .7, e.element, e);
      break;
  }
}
