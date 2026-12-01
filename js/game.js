// ============================================================
//  THE END OF ABYSS — game runtime
//  Two lives. Five classes. A mouth at the bottom of the world.
// ============================================================

import {
  CLASSES, ABILITIES, SKILL_TREES, ITEMS, RARITIES, ELEMENTS,
  QUESTS, ACHIEVEMENTS, DIALOGUES, STORY_ENDING, ENEMIES, STATUS,
} from './data/index.js';
import { TILE, SOLID, TS } from './art/tiles.js';
import { ZONES, buildZone, findWalkableNear, randomWalkable } from './world.js';
import { Enemy, updateEnemies, updateCasting, addEnemyStatus, hasStatus } from './entities.js';
import { render } from './render.js';
import { audio } from './audio.js';

const W = 640, H = 360;
const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rnd = (a = 0, b = 1) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const dist2 = (ax, ay, bx, by) => (ax - bx) ** 2 + (ay - by) ** 2;

const RARITY_ORDER = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic'];

const LOOT_TABLES = {
  wood_a: [['ember_tonic', .55], ['ash_bread', .5], ['moonwater', .3], ['hunter_knife', .16], ['ember_charm', .12]],
  wood_b: [['greater_tonic', .5], ['wolf_fang', .35], ['bone_charm', .3], ['banshee_silk', .16], ['hollow_antler', .1]],
  village_a: [['ember_tonic', .6], ['antidote', .5], ['ash_bread', .35], ['militia_spear', .14], ['oath_ring', .12]],
  village_b: [['greater_tonic', .55], ['moonwater', .5], ['venom_sac', .25], ['huskweave', .2], ['censer_of_elowen', .07]],
  keep_a: [['greater_tonic', .6], ['void_salt', .25], ['cinder_cleaver', .18], ['oath_ring', .18], ['bone_charm', .16]],
  keep_b: [['cinder_plate', .35], ['ashen_reaver', .12], ['greater_tonic', .5], ['black_ichor', .25], ['grave_lantern', .06]],
  temple_a: [['saint_tears', .3], ['moonwater', .55], ['veilwood_staff', .15], ['banshee_silk', .18], ['third_eye_amulet', .06]],
  temple_b: [['sunwake_scepter', .18], ['veil_silk', .18], ['seraph_wing', .12], ['saint_tears', .5], ['mirror_shard', .12]],
  cave_a: [['abyssal_tonic', .25], ['greater_tonic', .55], ['stone_heart', .12], ['void_fang', .12], ['oath_of_embers', .1]],
  cave_b: [['stone_heart', .3], ['abyss_walker', .12], ['saint_tears', .45], ['heartseeker', .05], ['abyssal_tonic', .35]],
  kingdom_a: [['saint_tears', .5], ['kingsbane', .05], ['aegis_of_the_unbroken', .06], ['abyss_walker', .15], ['abyssal_tonic', .3]],
  kingdom_b: [['the_last_mercy', .05], ['seraph_wing', .2], ['crown_of_drowned', .2], ['saint_tears', .6], ['void_salt', .4]],
  abyss1_a: [['abyssal_tonic', .45], ['saint_tears', .4], ['abyss_walker', .18], ['choirbone_wand', .15], ['eye_of_the_first_dawn', .04]],
  abyss1_b: [['halo_of_broken_hymns', .18], ['starfall_grimoire', .18], ['mercy_of_the_veiled', .15], ['abyssal_tonic', .6], ['ignits_tear', .05]],
  abyss1_c: [['saint_tears', .4], ['third_eye_amulet', .18], ['mirror_shard', .2], ['abyssal_tonic', .35], ['candle_wax', .2]],
  abyss2_a: [['the_thousandth_name', .05], ['crown_of_the_blind_god', .1], ['worldroot_bloom', .08], ['abyssal_tonic', .7], ['ignits_tear', .15]],
  abyss2_b: [['the_thousandth_name', .18], ['ignits_tear', .35], ['crown_of_the_blind_god', .25], ['worldroot_bloom', .22], ['eye_of_the_first_dawn', .3]],
};

const RARITY_GOLD = { common: [4, 12], uncommon: [12, 28], rare: [25, 60], epic: [55, 110], legendary: [110, 220], mythic: [220, 420] };

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.ui = null;
    this.audio = audio;
    this.state = 'title';
    this.time = 0;
    this.playTime = 0;
    this.lastHud = 0;
    this.lastTs = 0;
    this.keys = {};
    this.mouse = { x: W / 2, y: H / 2, worldX: 0, worldY: 0, down: false, active: false, lastMove: 0 };
    this.touchMove = { x: 0, y: 0 };
    this.camera = { x: 0, y: 0 };
    this.shake = 0;
    this.player = null;
    this.zone = null;
    this.enemies = [];
    this.projectiles = [];
    this.hazards = [];
    this.particles = [];
    this.floaters = [];
    this.interactTarget = null;
    this.currentDialogue = null;
    this.shop = null;
    this.logs = [];
    this.flags = {};
    this.quests = {};
    this.achievements = {};
    this.bestiary = {};
    this.relations = { mara: 0, elowen: 0, corin: 0, nyx: 0, kael: 0, elyra: 0, king: 0, scribe: 0 };
    this.zoneStates = {};
    this.baseInsight = 0;
    this.insight = 0;
    this.nextUid = 1;
    this.lastSafe = { zone: 'ashen_wood', tile: [25, 28] };
    this.victoryTimer = 0;
    this.endingColor = '#e8c987';
    this._fadeTimer = 0;
    this._travelLock = 0;
    this._pendingZone = null;
    this._pendingPos = null;
    this._initInput();
    this.resize();
  }

  init() {
    if (this.state === 'title') this.audio.music('title');
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    // The internal resolution stays fixed for crisp pixel work; CSS fills the screen.
    this.canvas.width = W;
    this.canvas.height = H;
    this.ctx.imageSmoothingEnabled = false;
  }

  unlockAudio() {
    this.audio.init();
    if (this.state === 'title') this.audio.music('title');
    else if (this.zone) this.audio.music(this.zone.music);
  }

  // ---------------------------------------------------------- run lifecycle
  wipeRunData() {
    this.player = null;
    this.zone = null;
    this.enemies = [];
    this.projectiles = [];
    this.hazards = [];
    this.particles = [];
    this.floaters = [];
    this.interactTarget = null;
    this.currentDialogue = null;
    this.shop = null;
    this.logs = [];
    this.flags = {};
    this.quests = {};
    this.achievements = {};
    this.bestiary = {};
    this.relations = { mara: 0, elowen: 0, corin: 0, nyx: 0, kael: 0, elyra: 0, king: 0, scribe: 0 };
    this.zoneStates = {};
    this.baseInsight = 0;
    this.insight = 0;
    this.nextUid = 1;
    this.playTime = 0;
    this.victoryTimer = 0;
    this.lastSafe = { zone: 'ashen_wood', tile: [25, 28] };
  }

  startRun(classId, name) {
    if (!CLASSES[classId]) classId = 'warrior';
    this.wipeRunData();
    this.state = 'playing';
    this.createPlayer(classId, name);
    this.ui.showHUD();
    this.ui.hideDeath();
    if (this.ui.hideEnding) this.ui.hideEnding();
    this.log(`<span class="good">${this.player.name}</span> descends. Two ember lives remain.`, 'log');
    this.loadZone('ashen_wood', [28, 31]);
    this.audio.init();
    this.audio.music('wood');
    this.ui.updateHUD();
    setTimeout(() => {
      if (this.state === 'playing' && this.player && !this.flags.intro_done) this.openDialogue('intro');
    }, 650);
    this.addParticles(this.player.x, this.player.y, 24, '#e2a45c', 80, 1.2);
  }

  createPlayer(classId, name) {
    const cls = CLASSES[classId];
    const p = {
      classId, name: (name || 'The Hollowmarked').slice(0, 18),
      level: 1, xp: 0, xpNext: 80,
      hp: 100, mp: 30, hpGhost: 100,
      lives: 2, flask: 3, flaskMax: 3,
      gold: 0, attrPoints: 0, skillPoints: 0,
      attrs: { ...cls.base },
      skillRanks: {},
      inventory: [], equipment: { weapon: null, armor: null, trinket: null },
      abilityCd: {},
      buffs: [], statuses: [],
      x: 0, y: 0, vx: 0, vy: 0, facing: 1, aim: 0,
      radius: 8, anim: 0, attackAnim: 0, attackAnimMax: .2, attackArc: 0, attackRange: 0,
      attackCdLeft: 0, heavyCdLeft: 0, dodgeCd: 0, dodgeT: 0, dashVx: 0, dashVy: 0,
      invuln: 0, hitFlash: 0, castAnim: 0, castColor: null,
      sneaking: false, smokeT: 0, inSanctuary: 0,
      secondWindCd: 0, permanentHpMod: 0,
      stats: null, dead: false,
    };
    this.player = p;
    this.nextUid = 1;
    p.inventory = [];
    for (const id of cls.startingGear) {
      const uid = this.addItem(id, 1, { silent: true });
      if (uid) this.equipItem(uid, true);
    }
    this.addItem('ember_tonic', 2, { silent: true });
    this.addItem('ash_bread', 1, { silent: true });
    this.recalcStats();
    p.hp = p.stats.maxHp; p.mp = p.stats.maxMp; p.hpGhost = p.hp;
    return p;
  }

  returnToTitle() {
    this.wipeRunData();
    this.state = 'title';
    this.ui.showTitle();
    this.audio.init();
    this.audio.music('title', true);
  }

  // ---------------------------------------------------------- derived stats
  recalcStats() {
    const p = this.player;
    if (!p) return;
    const cls = CLASSES[p.classId];
    const attrs = { ...p.attrs };
    const eff = {};
    const addEff = (obj) => {
      for (const [k, v] of Object.entries(obj || {})) {
        if (typeof v === 'number') eff[k] = (eff[k] || 0) + v;
        else if (v) eff[k] = v;
      }
    };
    // Skill vows
    for (const [id, rank] of Object.entries(p.skillRanks)) {
      if (!rank) continue;
      const node = this.findSkill(id);
      if (node) addEff(node.effects);
    }
    // Equipment
    const eqIds = [];
    for (const slot of ['weapon', 'armor', 'trinket']) {
      const it = p.equipment[slot];
      if (!it) continue;
      const def = ITEMS[it.id];
      if (!def) continue;
      eqIds.push(it.id);
      for (const [k, v] of Object.entries(def.stats || {})) attrs[k] = (attrs[k] || 0) + v;
      addEff(def.effects);
    }
    // Curses
    let maxHpPenalty = 0;
    if (eqIds.includes('widows_grin')) maxHpPenalty += 20;
    if (eqIds.includes('eye_of_the_first_dawn')) maxHpPenalty += .15;
    const defPenalty = eqIds.includes('crown_of_drowned') ? .08 : 0;

    let maxHp = (38 + attrs.hp * 7 + p.level * 3) * (1 + (eff.hpPct || 0));
    maxHp *= (1 + p.permanentHpMod);
    maxHp = Math.max(20, maxHp - maxHpPenalty * (maxHpPenalty < 1 ? maxHp : 1));
    let maxMp = (20 + attrs.int * 3 + p.level * 2) * (1 + (eff.mpPct || 0));
    const attack = (5 + attrs.atk * 1.55 + p.level * .45) * (1 + (eff.atkPct || 0));
    const defense = Math.max(0, attrs.def * 1.05 * (1 + (eff.defPct || 0)) * (1 - defPenalty));
    const crit = clamp(.03 + attrs.luck * .0035 + (eff.crit || 0), 0, .75);
    const critMult = 1.5 + (eff.critDmg || 0);
    const dodge = clamp(attrs.agi * .0022 + (eff.dodge || 0), 0, .42);
    const dmgReduce = clamp((eff.dmgReduce || 0) + attrs.def * .0011, 0, .7);
    const moveSpeed = (94 + attrs.agi * .6) * (1 + (eff.movePct || 0));
    p.stats = {
      maxHp: Math.round(maxHp), maxMp: Math.round(maxMp), attack, defense, crit, critMult,
      dodge, dmgReduce, lifesteal: eff.lifesteal || 0, cdr: clamp(eff.cdr || 0, 0, .5),
      moveSpeed, regen: eff.regen || 0, mpRegen: eff.mpRegen || 0,
      healPct: eff.healPct || 0, potionBoost: eff.potionBoost || 0,
      bleedChance: eff.bleedChance || 0, poisonChance: eff.poisonChance || 0,
      spellPct: eff.spellPct || 0, lightPct: eff.lightPct || 0, firePct: eff.firePct || 0,
      frostPct: eff.frostPct || 0, poisonPct: eff.poisonPct || 0, voidPct: eff.voidPct || 0,
      execute: eff.execute || 0, secondWind: eff.secondWind || 0, backstab: eff.backstab || 0,
      reflect: eff.reflect || 0, holyAura: eff.holyAura || 0, insight: eff.insight || 0,
      attrs, effects: eff,
    };
    this.insight = this.baseInsight + (eff.insight || 0);
    p.hp = Math.min(p.hp, p.stats.maxHp);
    p.mp = Math.min(p.mp, p.stats.maxMp);
  }

  findSkill(id) {
    for (const tree of Object.values(SKILL_TREES)) {
      const n = tree.nodes.find(v => v.id === id);
      if (n) return n;
    }
    return null;
  }

  // ---------------------------------------------------------- inventory
  addItem(id, qty = 1, opts = {}) {
    const def = ITEMS[id];
    if (!def) { console.warn('Unknown item', id); return null; }
    const p = this.player;
    if (!p) return null;
    if (def.stack) {
      const existing = p.inventory.find(i => i.id === id && i.qty < 99);
      if (existing) {
        const add = Math.min(qty, 99 - existing.qty);
        existing.qty += add; qty -= add;
        if (qty <= 0) {
          if (!opts.silent) this.ui.toast(`${def.name} ×${add}`, 'small');
          return existing.uid;
        }
      }
    }
    let uid = null;
    while (qty > 0) {
      if (p.inventory.length >= 30) {
        if (!opts.silent) { this.ui.toast('Your pack is full.', 'small'); this.audio.sfx('error'); }
        return uid;
      }
      const amount = def.stack ? Math.min(qty, 99) : 1;
      const it = { id, uid: this.nextUid++, qty: amount };
      p.inventory.push(it);
      uid = it.uid;
      qty -= amount;
    }
    if (!opts.silent) {
      this.ui.toast(`Found ${def.name}${qty > 1 ? ' ×' + qty : ''}`, 'small');
      this.audio.sfx('pickup');
      this.log(`Found <span class="gold">${def.name}</span>.`);
    }
    return uid;
  }

  countItem(id) {
    if (!this.player) return 0;
    return this.player.inventory.filter(i => i.id === id).reduce((n, i) => n + i.qty, 0);
  }

  removeItem(id, qty = 1) {
    const p = this.player;
    if (!p) return false;
    if (this.countItem(id) < qty) return false;
    for (const it of [...p.inventory]) {
      if (it.id !== id) continue;
      const take = Math.min(it.qty, qty);
      it.qty -= take; qty -= take;
      if (it.qty <= 0) p.inventory = p.inventory.filter(v => v !== it);
      if (qty <= 0) break;
    }
    return true;
  }

  equipItem(uid, silent = false) {
    const p = this.player;
    const idx = p.inventory.findIndex(i => i.uid === uid);
    if (idx < 0) return false;
    const it = p.inventory[idx];
    const def = ITEMS[it.id];
    if (!def || !['weapon', 'armor', 'trinket'].includes(def.type)) return false;
    if (def.classes && !def.classes.includes(p.classId)) {
      if (!silent) { this.ui.toast(`${def.name} rejects your oath.`, 'small'); this.audio.sfx('error'); }
      return false;
    }
    p.inventory.splice(idx, 1);
    const old = p.equipment[def.slot];
    p.equipment[def.slot] = it;
    if (old) p.inventory.push(old);
    this.recalcStats();
    if (['legendary', 'mythic'].includes(def.rarity)) this.unlockAchievement('collector');
    if (!silent) {
      this.ui.toast(`Equipped ${def.name}.`, 'small');
      this.audio.sfx('menu');
      this.ui.renderModal();
    }
    return true;
  }

  unequip(slot) {
    const p = this.player;
    const it = p.equipment[slot];
    if (!it) return;
    if (p.inventory.length >= 30) { this.ui.toast('Your pack is full.', 'small'); return; }
    p.equipment[slot] = null;
    p.inventory.push(it);
    this.recalcStats();
    this.audio.sfx('menu');
    this.ui.renderModal();
  }

  useItem(uid) {
    const p = this.player;
    const it = p.inventory.find(i => i.uid === uid);
    if (!it) return;
    const def = ITEMS[it.id];
    if (!def || def.type !== 'consumable') return;
    const use = def.use || {};
    if (use.heal) this.healPlayer(use.heal, true);
    if (use.mana) {
      p.mp = Math.min(p.stats.maxMp, p.mp + use.mana);
      this.addFloaters(p.x, p.y - 30, `+${use.mana} MP`, '#7f9fe0');
    }
    if (use.cleanse) {
      p.statuses = [];
      p.buffs = p.buffs.filter(b => !['ichor', 'voidsalt'].includes(b.id));
      this.ui.toast('Ailments cleansed.', 'small');
    }
    if (use.madness) this.applyPlayerStatus('madness', use.madness);
    if (use.buff) {
      const buffs = {
        ichor: { name: 'Black Ichor', t: use.duration || 12, effects: { atkPct: .4 } },
        voidsalt: { name: 'Void Salt', t: 20, effects: { atkPct: .25 } },
      };
      const b = buffs[use.buff];
      if (b) this.applyPlayerBuff({ id: use.buff, ...b });
    }
    if (use.permanentHp) {
      p.permanentHpMod += use.permanentHp;
      this.recalcStats();
      this.ui.toast('Something in you is permanently less.', 'small');
    }
    if (use.smoke) {
      p.smokeT = 4;
      p.invuln = Math.max(p.invuln, .4);
      this.addParticles(p.x, p.y, 22, '#9b96a0', 60, .9);
      this.ui.toast('You vanish into the smoke.', 'small');
    }
    it.qty -= 1;
    if (it.qty <= 0) p.inventory = p.inventory.filter(v => v !== it);
    this.audio.sfx('flask');
    this.recalcStats();
    this.ui.renderModal();
  }

  sellItem(uid) {
    const p = this.player;
    const idx = p.inventory.findIndex(i => i.uid === uid);
    if (idx < 0) return;
    const it = p.inventory[idx], def = ITEMS[it.id];
    if (!def || def.type === 'quest') return;
    const value = Math.max(1, Math.floor((def.value || 0) * .4));
    const qty = it.qty || 1;
    p.gold += value * qty;
    p.inventory.splice(idx, 1);
    this.audio.sfx('pickup');
    this.ui.toast(`Sold for ◈${value * qty}.`, 'small');
    this.ui.renderModal();
  }

  dropItem(uid) {
    const p = this.player;
    const idx = p.inventory.findIndex(i => i.uid === uid);
    if (idx < 0) return;
    const it = p.inventory[idx], def = ITEMS[it.id];
    if (!def || def.type === 'quest') return;
    p.inventory.splice(idx, 1);
    this.addParticles(p.x, p.y, 6, '#887e6e', 40, .5);
    this.ui.renderModal();
  }

  allocateAttr(attr) {
    const p = this.player;
    if (!p || p.attrPoints <= 0 || !['hp', 'atk', 'def', 'agi', 'int', 'luck'].includes(attr)) return;
    p.attrPoints--;
    p.attrs[attr]++;
    this.recalcStats();
    this.audio.sfx('level');
    this.ui.renderModal();
  }

  learnSkill(id) {
    const p = this.player;
    if (!p) return;
    if (p.skillRanks[id]) return;
    const node = this.findSkill(id);
    if (!node) return;
    if (p.level < node.level) { this.ui.toast(`Requires level ${node.level}.`, 'small'); return; }
    if (node.req && !p.skillRanks[node.req]) { this.ui.toast('A prior vow is required.', 'small'); return; }
    if (p.skillPoints <= 0) { this.ui.toast('No vow points remain.', 'small'); this.audio.sfx('error'); return; }
    p.skillPoints--;
    p.skillRanks[id] = 1;
    this.recalcStats();
    this.audio.sfx('level');
    this.ui.toast(`Vow learned: ${node.name}.`, 'small');
    this.ui.renderModal();
  }

  // ---------------------------------------------------------- xp & levels
  addXp(amount) {
    const p = this.player;
    if (!p || p.level >= 60) return;
    p.xp += amount;
    let leveled = false;
    while (p.level < 60 && p.xp >= p.xpNext) {
      p.xp -= p.xpNext;
      p.level++;
      p.attrPoints += 2;
      p.skillPoints += 1;
      p.xpNext = Math.round(80 * Math.pow(p.level, 1.45));
      leveled = true;
      if (p.level === 20) this.unlockAchievement('level_20');
      if (p.level >= 60) { p.xp = 0; p.xpNext = 999999; this.unlockAchievement('max_level'); }
    }
    if (leveled) {
      this.recalcStats();
      p.hp = Math.min(p.stats.maxHp, p.hp + p.stats.maxHp * .25);
      p.mp = Math.min(p.stats.maxMp, p.mp + p.stats.maxMp * .25);
      this.audio.sfx('level');
      this.ui.toast(`Level ${p.level}. Two attributes and one vow point granted.`, '');
      this.addFloaters(p.x, p.y - 40, 'LEVEL UP', '#f0d28a', true);
      this.ui.flash('#e2a45c', .16);
      this.addParticles(p.x, p.y, 26, '#f0d28a', 90, 1.1);
    }
  }

  addGold(n) {
    if (!this.player || !n) return;
    this.player.gold += Math.max(0, Math.round(n));
  }

  // ---------------------------------------------------------- zones
  loadZone(id, tilePos) {
    const src = ZONES[id];
    if (!src) return;
    if (!this.zoneStates[id]) this.zoneStates[id] = {};
    const z = buildZone(id, { zoneStates: this.zoneStates });
    z.objectStates = this.zoneStates[id];
    this.zone = z;
    this.enemies = [];
    this.projectiles = [];
    this.hazards = [];
    this.particles = [];
    this.floaters = [];
    this.interactTarget = null;
    this._travelLock = .8;
    const tp = tilePos || z.spawn;
    const [sx, sy] = findWalkableNear(z, tp[0], tp[1], 6);
    const p = this.player;
    p.x = sx * TS + TS / 2;
    p.y = sy * TS + TS / 2;
    p.vx = p.vy = 0; p.dashVx = p.dashVy = 0;
    p.attackAnim = 0; p.castAnim = 0; p.invuln = .6;
    p.hpGhost = p.hp;
    this.camera.x = clamp(p.x - W / 2, 0, Math.max(0, z.w * TS - W));
    this.camera.y = clamp(p.y - H / 2, 0, Math.max(0, z.h * TS - H));
    this.spawnZoneEnemies();
    if (this.audio.ctx) this.audio.music(z.music, true);
    this.ui.fade(0, 320);
    this.onEnterZone(id);
    this.ui.updateHUD();
  }

  spawnZoneEnemies() {
    const z = this.zone;
    const p = this.player;
    const st = z.objectStates;
    const rand = () => Math.random();
    const avoid = [[p.x / TS, p.y / TS]];
    // Common encounters
    const total = (z.encounters || []).reduce((n, e) => n + e.count, 0);
    let made = 0;
    for (const enc of z.encounters || []) {
      for (let i = 0; i < enc.count; i++) {
        if (made++ > 30) break;
        const pos = randomWalkable(z, rand, avoid, 8);
        const def = ENEMIES[enc.id];
        if (!def) continue;
        this.spawnEnemyAt(enc.id, pos[0] * TS + TS / 2 + rnd(-6, 6), pos[1] * TS + TS / 2 + rnd(-6, 6), {});
      }
    }
    // Rares
    const rareKilled = st.rareKilled ||= [];
    for (const r of z.rares || []) {
      if (rareKilled.includes(r.id)) continue;
      this.spawnEnemyAt(r.id, r.x * TS + TS / 2, r.y * TS + TS / 2, { rare: true });
    }
    // Latent bosses
    const bossKilled = st.bossKilled ||= [];
    for (const b of z.latentBosses || []) {
      if (bossKilled.includes(b.id)) continue;
      const always = ['hollow_saint', 'herald_of_the_eye', 'ignit'];
      if (!always.includes(b.id) && !this.flags[b.flag]) continue;
      const e = this.spawnEnemyAt(b.id, b.x * TS + TS / 2, b.y * TS + TS / 2, { boss: true, dormant: b.id === 'ignit' });
      if (b.id === 'ignit') this.bossRef = e;
      if (b.id === 'herald_of_the_eye') this.heraldRef = e;
    }
    // Optional calamities
    const calamityKilled = st.calamityKilled ||= [];
    for (const c of z.calamities || []) {
      if (calamityKilled.includes(c.id)) continue;
      this.spawnEnemyAt(c.id, c.x * TS + TS / 2, c.y * TS + TS / 2, { boss: true });
    }
  }

  spawnEnemyAt(id, x, y, opts = {}) {
    const def = ENEMIES[id];
    if (!def) return null;
    const e = new Enemy(this, id, def, x, y, opts);
    if (opts.hpScale) {
      e.maxHp = Math.max(8, Math.round(def.hp * opts.hpScale));
      e.hp = e.maxHp;
    }
    if (opts.aggroed) e.aggroed = true;
    this.enemies.push(e);
    return e;
  }

  spawnBoss(id, opts = {}) {
    const def = ENEMIES[id];
    if (!def) return null;
    const existing = this.enemies.find(e => e.id === id && !e.dead);
    if (existing) { existing.aggroed = true; existing.dormant = false; return existing; }
    const p = this.player;
    const x = opts.x ?? (p.x + Math.cos(p.aim) * 70);
    const y = opts.y ?? (p.y + Math.sin(p.aim) * 70);
    const e = this.spawnEnemyAt(id, x, y, { boss: true, aggroed: opts.aggroed !== false, dormant: false });
    if (id === 'ignit') this.bossRef = e;
    if (id === 'herald_of_the_eye') this.heraldRef = e;
    this.audio.music('boss', true);
    this.ui.flash('#b84747', .22);
    this.shake = 7;
    this.log(`<span class="bad">${def.name}</span> has been roused.`);
    return e;
  }

  summonMinion(e) {
    const z = this.zone;
    const source = (z.encounters || [])[0]?.id || (z.rares || [])[0]?.id;
    if (!source) return;
    const a = rnd(0, TAU), r = rnd(40, 90);
    const nx = e.x + Math.cos(a) * r, ny = e.y + Math.sin(a) * r;
    if (!this.canStand(nx, ny, 8)) return;
    const m = this.spawnEnemyAt(source, nx, ny, { summoned: true, aggroed: true, hpScale: .45 });
    if (m) {
      m.name = 'Summoned ' + m.name;
      m.xp = Math.round(m.xp * .2);
      this.addParticles(nx, ny, 10, '#b174e8', 50, .6);
    }
  }

  onEnterZone(id) {
    const p = this.player;
    const z = this.zone;
    this.flags['entered_' + id] = true;
    if (id === 'ashen_wood') {
      this.ui.toast('Ashen Wood. The last light drowned here.', 'small');
    } else if (id === 'hollowmere') {
      this.ui.toast('Hollowmere. The village that forgot how to die.', 'small');
      if (this.quests.main_1 && !this.flags.met_corin) {
        this.setQuestObjective('main_1', 1, true);
      }
    } else if (id === 'cinder_keep') {
      this.ui.toast('Cinder Keep. The gate burns without fuel.', 'small');
    } else if (id === 'temple') {
      this.ui.toast('The Veiled Temple. A wedding that never happened.', 'small');
    } else if (id === 'caves') {
      this.ui.toast('Mourning Caves. The kingdom swallowed its own road.', 'small');
      if (!this.quests.main_5 && this.quests.main_4) this.startQuest('main_5');
    } else if (id === 'kingdom') {
      this.ui.toast('The Forgotten Kingdom. A throne at the bottom of a grave.', 'small');
      if (!this.quests.main_5 && this.quests.main_4) this.startQuest('main_5');
    } else if (id === 'abyss1') {
      this.flags.abyss_entered = true;
      this.unlockAchievement('first_descent');
      if (!this.quests.main_7) this.startQuest('main_7');
      this.ui.toast('The Abyss. Light three candles. Pay the altar\'s price.', '');
      this.audio.sfx('abyss');
      this.audio.music('abyss', true);
    } else if (id === 'abyss2') {
      this.flags.entered_abyss2 = true;
      if (!this.quests.main_8) this.startQuest('main_8');
      if (!this.quests.side_truths) this.startQuest('side_truths');
      this.ui.toast('The second floor. There is no door back.', '');
      this.audio.sfx('abyss');
      this.audio.music('abyss2', true);
    } else if (id === 'ignit_arena') {
      this.audio.music('ignit', true);
      this.audio.sfx('bossphase');
      this.ui.flash('#ec4f9a', .3);
      this.shake = 10;
      setTimeout(() => {
        if (this.state === 'playing' && this.zone?.id === 'ignit_arena') this.openDialogue('ignit');
      }, 900);
    }
  }
}
