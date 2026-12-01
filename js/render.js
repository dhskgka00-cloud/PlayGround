// ============================================================
//  Canvas presentation. Terrain, actors, blade arcs, calamity
//  light, and the small terrible things in between.
// ============================================================

import { THEMES, TS, drawDecor } from './art/tiles.js';
import {
  getEnemySprite, getPlayerSprite, getNpcSprite, drawChest, drawShrine,
  drawRift, drawCandle, drawObelisk, drawRuneCircle,
} from './art/sprites.js';
import { drawTitleScene, drawEndingScene } from './art/title.js';
import { ELEMENTS } from './data/index.js';

const W = 640, H = 360;
const TAU = Math.PI * 2;

function font(ctx, size, family = 'monospace') {
  ctx.font = `${size}px ${family}`;
}

function drawSprite(ctx, img, x, y, scale) {
  const w = 64 * scale;
  ctx.drawImage(img, x - w / 2, y - w * .875, w, w);
}

function tilePos(f) { return [f.x * TS + TS / 2, f.y * TS + TS / 2]; }

function chestKey(c) { return `${c.x},${c.y}`; }

export function render(game) {
  const ctx = game.ctx;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.imageSmoothingEnabled = false;
  if (game.state === 'title' || !game.player || !game.zone) {
    if (game.state === 'ending') drawEndingScene(ctx, W, H, game.time, game.endingColor || '#e8c987');
    else drawTitleScene(ctx, W, H, game.time);
    return;
  }
  drawWorld(game);
}

function drawWorld(game) {
  const ctx = game.ctx;
  const z = game.zone, p = game.player;
  const cam = game.camera;
  const shake = game.shake || 0;
  const sx = shake ? (Math.random() - .5) * shake : 0;
  const sy = shake ? (Math.random() - .5) * shake : 0;
  ctx.fillStyle = '#040307';
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.translate(-Math.round(cam.x) + sx, -Math.round(cam.y) + sy);

  // terrain
  ctx.drawImage(z.base, 0, 0);
  drawFeatureGround(game, ctx, z);
  drawExits(game, ctx, z);
  drawChests(game, ctx, z);
  drawHazards(game, ctx);
  drawNPCs(game, ctx, z);

  // actors sorted by feet
  const actors = [];
  for (const e of game.enemies) if (!e.dead) actors.push({ y: e.y, kind: 'enemy', e });
  actors.push({ y: p.y, kind: 'player' });
  actors.sort((a, b) => a.y - b.y);
  for (const a of actors) {
    if (a.kind === 'player') drawPlayer(game, ctx, p);
    else drawEnemy(game, ctx, a.e);
  }

  drawProjectiles(game, ctx);
  drawParticles(game, ctx);
  drawFloaters(game, ctx);
  drawInteractRing(game, ctx);
  ctx.restore();

  drawLighting(game, ctx);
  drawAmbient(game, ctx);
  drawBossBar(game, ctx);
  if (game.victoryTimer > 0) {
    ctx.fillStyle = `rgba(250,230,190,${Math.min(.18, game.victoryTimer * .05)})`;
    ctx.fillRect(0, 0, W, H);
  }
}

function drawFeatureGround(game, ctx, z) {
  const st = z.objectStates || {};
  const collected = st.collected || [];
  const candles = st.candles || [];
  const truths = st.truths || [];
  for (const f of z.features || []) {
    const [x, y] = tilePos(f);
    switch (f.type) {
      case 'shrine':
        drawShrine(ctx, x, y, game.time);
        break;
      case 'rift':
        drawRift(ctx, x, y, game.time);
        break;
      case 'candle':
        drawCandle(ctx, x, y, candles.includes(f.id), game.time);
        break;
      case 'altar':
        drawDecor(ctx, 'altar', x, y, 11, z.theme, game.time);
        drawRuneCircle(ctx, x, y + 2, 30, 'rgba(240,190,110,.5)', game.time, true);
        break;
      case 'obelisk':
        drawObelisk(ctx, x, y, truths.includes(f.truth), game.time);
        break;
      case 'plague_house':
        drawDecor(ctx, 'house', x - 16, y + 8, 7, z.theme, game.time);
        drawDecor(ctx, 'house', x + 40, y + 8, 8, z.theme, game.time);
        break;
      case 'warden_gate':
      case 'bride_gate':
      case 'king_throne':
      case 'eye_gate': {
        const active = f.type === 'warden_gate' ? game.flags.warden_active : f.type === 'bride_gate' ? game.flags.bride_active : f.type === 'eye_gate' ? game.flags.herald_dead : false;
        portal(ctx, x, y, f.type === 'eye_gate' ? '#ec4f9a' : '#b174e8', game.time, active);
        break;
      }
      case 'ember_blossom':
        if (!collected.includes(f.id)) {
          const pulse = .5 + Math.sin(game.time * 3 + x) * .25;
          ctx.fillStyle = `rgba(230,120,70,${.12 + pulse * .12})`;
          ctx.beginPath(); ctx.arc(x, y - 5, 15, 0, TAU); ctx.fill();
          ctx.fillStyle = '#7a3b2e'; ctx.fillRect(x - 1, y - 5, 2, 6);
          ctx.fillStyle = '#e2694f'; ctx.fillRect(x - 4, y - 9, 3, 3); ctx.fillRect(x + 2, y - 10, 3, 3); ctx.fillRect(x - 1, y - 12, 3, 3);
          ctx.fillStyle = '#f5c06a'; ctx.fillRect(x, y - 10, 1, 1);
        }
        break;
      case 'cache':
        if (!collected.includes(f.id)) drawChest(ctx, x, y, false, game.time, '#b174e8');
        break;
      case 'grave_lantern_spawn':
        break;
      default:
        drawRuneCircle(ctx, x, y, 12, 'rgba(190,150,100,.32)', game.time, true);
        break;
    }
  }
}

function portal(ctx, x, y, color, time, open) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,.42)';
  ctx.beginPath(); ctx.ellipse(0, 2, 22, 7, 0, 0, TAU); ctx.fill();
  const pulse = .16 + Math.sin(time * 2.2) * .06;
  ctx.fillStyle = color.replace(')', `,${pulse})`).replace('#', 'rgba(');
  // draw solid dark arch first
  ctx.fillStyle = '#0b0710';
  ctx.beginPath(); ctx.ellipse(0, -14, 17, 26, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = open ? color : 'rgba(120,100,120,.35)';
  ctx.globalAlpha = open ? .75 : .35;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(0, -14, 17, 26, 0, 0, TAU); ctx.stroke();
  if (open) {
    for (let i = 0; i < 7; i++) {
      const a = time * .8 + i / 7 * TAU;
      ctx.fillStyle = color;
      ctx.globalAlpha = .3 + (i % 3) * .15;
      ctx.fillRect(Math.cos(a) * 12, -14 + Math.sin(a) * 19, 1, 2);
    }
  }
  ctx.restore();
}

function drawExits(game, ctx, z) {
  if (z.noExit) return;
  for (const e of z.exits || []) {
    const [x, y] = tilePos(e);
    const locked = e.locked && game.flags[e.locked];
    const pulse = .45 + Math.sin(game.time * 2 + x) * .15;
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = 'rgba(0,0,0,.4)';
    ctx.beginPath(); ctx.ellipse(0, 3, 15, 5, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = locked ? 'rgba(140,110,110,.3)' : `rgba(91,167,232,${pulse})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(0, 0, 10, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 7, 0, TAU); ctx.stroke();
    ctx.fillStyle = locked ? 'rgba(120,90,90,.3)' : `rgba(120,190,240,${pulse * .5})`;
    ctx.beginPath(); ctx.arc(0, 0, 4, 0, TAU); ctx.fill();
    if (locked) {
      ctx.fillStyle = '#b8a06a'; ctx.fillRect(-1, -3, 2, 4);
    }
    ctx.restore();
  }
}

function drawChests(game, ctx, z) {
  const st = z.objectStates || {};
  const opened = st.openedChests || [];
  for (const c of z.chests || []) {
    const [x, y] = tilePos(c);
    const rarity = { uncommon: '#67c985', rare: '#5ba7e8', epic: '#b174e8', legendary: '#e7a94e', mythic: '#f05a6f' }[c.rarity] || '#e8c987';
    drawChest(ctx, x, y, opened.includes(chestKey(c)), game.time, rarity);
  }
}

function drawNPCs(game, ctx, z) {
  for (const n of z.npcs || []) {
    const [x, y] = tilePos(n);
    const spr = getNpcSprite(n.id);
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.beginPath(); ctx.ellipse(x, y + 2, 13, 4, 0, 0, TAU); ctx.fill();
    drawSprite(ctx, spr, x, y + 2, .62);
    // gentle quest marker
    const q = game.npcHasQuest(n.id);
    if (q) {
      const bob = Math.sin(game.time * 3 + x) * 2;
      ctx.fillStyle = q === 'turnin' ? '#8fce8c' : '#e7c56b';
      ctx.globalAlpha = .9;
      ctx.fillRect(x - 1, y - 38 + bob, 2, 7);
      ctx.fillRect(x - 1, y - 39 + bob, 2, 2);
      ctx.globalAlpha = 1;
    }
  }
}

function drawEnemy(game, ctx, e) {
  const spr = getEnemySprite(e.sprite, e.palette, Math.floor(e.anim * 2.2));
  const scale = (e.scale || 1) * .6;
  const w = 64 * scale;
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,.34)';
  ctx.beginPath(); ctx.ellipse(e.x, e.y + 2, e.radius * .95, e.radius * .33, 0, 0, TAU); ctx.fill();
  if (e.boss || e.calamity) {
    const col = e.calamity ? 'rgba(240,80,150,' : e.def.finalBoss ? 'rgba(255,190,90,' : 'rgba(190,90,220,';
    const pulse = .12 + Math.sin(game.time * 2) * .04;
    ctx.fillStyle = col + pulse + ')';
    ctx.beginPath(); ctx.arc(e.x, e.y - w * .22, w * .7, 0, TAU); ctx.fill();
  }
  if (e.hitFlash > 0) { ctx.globalAlpha = .72 + e.hitFlash * .28; }
  drawSprite(ctx, spr, e.x, e.y + 2, scale);
  ctx.globalAlpha = 1;
  if (e.hitFlash > 0) {
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = e.hitFlash * .35;
    drawSprite(ctx, spr, e.x, e.y + 2, scale);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
  // status icons
  if (e.statuses.length) {
    let ox = e.x - Math.min(3, e.statuses.length) * 5;
    for (const s of e.statuses.slice(0, 4)) {
      ctx.fillStyle = s.color; ctx.globalAlpha = s.id === 'stun' ? .9 : .7;
      ctx.fillRect(ox, e.y - w * .95, 4, 4); ox += 5;
    }
    ctx.globalAlpha = 1;
  }
  // health bar
  if (e.hp < e.maxHp || e.boss || e.aggroed) {
    const bw = Math.max(18, Math.min(70, e.radius * 3.2));
    const bx = e.x - bw / 2, by = e.y - w * .93;
    ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.fillRect(bx, by, bw, 3);
    ctx.fillStyle = e.boss ? '#d8564f' : '#a5383f';
    ctx.fillRect(bx + 1, by + 1, (bw - 2) * Math.max(0, e.hp / e.maxHp), 1);
    if (e.boss) {
      ctx.strokeStyle = 'rgba(240,200,130,.4)'; ctx.lineWidth = 1; ctx.strokeRect(bx - 1, by - 1, bw + 2, 5);
    }
  }
  if (e.casting > 0) {
    ctx.strokeStyle = 'rgba(240,170,90,.65)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(e.x, e.y - w * .15, w * .55, 0, TAU * (1 - e.casting / .55)); ctx.stroke();
  }
  ctx.restore();
}

function drawPlayer(game, ctx, p) {
  const attacking = p.attackAnim > 0 || p.castAnim > 0;
  const frame = Math.floor(p.anim) % 4;
  const spr = getPlayerSprite(p.classId, frame, attacking);
  const scale = .68;
  ctx.save();
  if (p.invuln > 0 && Math.floor(game.time * 18) % 2 === 0) ctx.globalAlpha = .55;
  ctx.fillStyle = 'rgba(0,0,0,.4)';
  ctx.beginPath(); ctx.ellipse(p.x, p.y + 2, 13, 4, 0, 0, TAU); ctx.fill();
  drawSprite(ctx, spr, p.x, p.y + 2, scale);
  ctx.globalAlpha = 1;
  // aim indicator
  ctx.strokeStyle = 'rgba(240,220,180,.22)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(p.x, p.y - 8); ctx.lineTo(p.x + Math.cos(p.aim) * 22, p.y - 8 + Math.sin(p.aim) * 22); ctx.stroke();
  // blade arc
  if (p.attackAnim > 0) {
    const total = p.attackAnimMax || .2;
    const t = 1 - p.attackAnim / total;
    const arc = p.attackArc || 1.2;
    ctx.strokeStyle = p.attackColor || 'rgba(255,235,190,.72)';
    ctx.globalAlpha = .4 + (1 - t) * .5;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(p.x, p.y - 8, p.attackRange || 38, p.aim - arc / 2 + arc * t, p.aim - arc / 2 + arc * (t + .35));
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  if (p.castAnim > 0) {
    const col = p.castColor || '#b47ee0';
    drawRuneCircle(ctx, p.x, p.y - 8, 20 + Math.sin(game.time * 12) * 2, col, game.time, true);
  }
  // flasks / status sparks
  if (p.statuses.length) {
    let ox = p.x - p.statuses.length * 2.5;
    for (const s of p.statuses.slice(0, 5)) {
      ctx.fillStyle = s.color; ctx.fillRect(ox, p.y - 46, 3, 3); ox += 5;
    }
  }
  ctx.restore();
}

function drawHazards(game, ctx) {
  for (const h of game.hazards) {
    const t = 1 - h.life / h.maxLife;
    ctx.save();
    if (h.type === 'rift') {
      ctx.strokeStyle = h.color || 'rgba(190,120,240,.7)';
      for (let i = 0; i < 3; i++) {
        ctx.globalAlpha = .2 + i * .15;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(h.x, h.y, h.r * (.4 + i * .2), h.r * (.5 + i * .2), game.time + i, 0, TAU); ctx.stroke();
      }
    } else if (h.type === 'sanctuary') {
      ctx.fillStyle = `rgba(240,210,140,${.05 + Math.sin(game.time * 2) * .02})`;
      ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, TAU); ctx.fill();
      drawRuneCircle(ctx, h.x, h.y, h.r, 'rgba(240,210,140,.35)', game.time, true);
    } else if (h.type === 'burst') {
      ctx.fillStyle = h.color || 'rgba(200,80,120,.5)';
      ctx.globalAlpha = .18 + t * .35;
      ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, TAU); ctx.fill();
    } else if (h.type === 'cloud') {
      ctx.fillStyle = h.color || 'rgba(140,190,80,.4)';
      ctx.globalAlpha = .10 + Math.sin(game.time * 4) * .04;
      ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, TAU); ctx.fill();
    } else if (h.type === 'spikes' || h.type === 'meteor') {
      ctx.strokeStyle = h.color || '#c46a7d';
      ctx.globalAlpha = .35 + t * .4;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(h.x, h.y, h.r * (h.armed ? 1 : .5 + t * .5), 0, TAU); ctx.stroke();
      if (h.armed) {
        ctx.fillStyle = h.color || '#c46a7d';
        for (let i = 0; i < 7; i++) {
          const a = i / 7 * TAU + (h.seed || 0);
          ctx.fillRect(h.x + Math.cos(a) * h.r * .6 - 1, h.y + Math.sin(a) * h.r * .6 - 1, 2, 5);
        }
      }
    } else if (h.type === 'wave') {
      ctx.strokeStyle = h.color || '#e08a58';
      ctx.globalAlpha = .55;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, TAU); ctx.stroke();
    } else if (h.type === 'beam') {
      ctx.strokeStyle = h.armed ? (h.color || 'rgba(240,120,160,.9)') : 'rgba(240,140,160,.28)';
      ctx.lineWidth = h.armed ? 5 : 1;
      ctx.globalAlpha = h.armed ? .75 : .45;
      ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.lineTo(h.x2, h.y2); ctx.stroke();
    }
    ctx.restore();
  }
}

function drawProjectiles(game, ctx) {
  for (const p of game.projectiles) {
    const col = p.color || (p.hostile ? '#ec4f9a' : (ELEMENTS[p.element]?.color || '#e8c987'));
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = col; ctx.globalAlpha = .14;
    ctx.beginPath(); ctx.arc(p.x, p.y, (p.radius || 4) * 3.2, 0, TAU); ctx.fill();
    ctx.globalAlpha = .85;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.radius || 4, 0, TAU); ctx.fill();
    ctx.globalAlpha = 1;
    if (p.vx || p.vy) {
      ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.globalAlpha = .5;
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * .018, p.y - p.vy * .018); ctx.stroke();
    }
    ctx.restore();
  }
}

function drawParticles(game, ctx) {
  for (const p of game.particles) {
    const a = Math.max(0, p.life / p.maxLife);
    ctx.globalAlpha = a;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.size || 1.5, p.size || 1.5);
  }
  ctx.globalAlpha = 1;
}

function drawFloaters(game, ctx) {
  ctx.textAlign = 'center';
  for (const f of game.floaters) {
    const a = Math.max(0, f.life / f.maxLife);
    font(ctx, f.big ? 12 : 9, 'monospace');
    ctx.globalAlpha = a;
    ctx.fillStyle = '#07050a';
    ctx.fillText(f.text, f.x + 1, f.y + 1);
    ctx.fillStyle = f.color || '#f0e2c8';
    ctx.fillText(f.text, f.x, f.y);
  }
  ctx.globalAlpha = 1;
  ctx.textAlign = 'left';
}

function drawInteractRing(game, ctx) {
  const t = game.interactTarget;
  if (!t || !t.x) return;
  const pulse = .4 + Math.sin(game.time * 4) * .2;
  ctx.save();
  ctx.strokeStyle = `rgba(240,205,135,${pulse})`;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.ellipse(t.x, t.y + 2, 16, 5, 0, 0, TAU); ctx.stroke();
  ctx.restore();
}

function drawLighting(game, ctx) {
  const z = game.zone, p = game.player;
  const cam = game.camera;
  const px = p.x - cam.x, py = p.y - cam.y;
  const theme = THEMES[z.theme] || THEMES.forest;
  const isAbyss = z.theme.startsWith('abyss') || z.theme === 'arena';
  const dark = isAbyss ? .78 : z.theme === 'cave' ? .72 : .58;
  const grd = ctx.createRadialGradient(px, py - 6, 30, px, py - 6, Math.max(W, H) * .72);
  grd.addColorStop(0, 'rgba(0,0,0,0)');
  grd.addColorStop(.28, `rgba(4,3,8,${dark * .10})`);
  grd.addColorStop(.62, `rgba(4,3,8,${dark * .42})`);
  grd.addColorStop(1, isAbyss ? `rgba(16,4,16,${dark})` : `rgba(3,2,5,${dark})`);
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, W, H);
  // subtle colour wash from biome
  ctx.globalAlpha = .035;
  ctx.fillStyle = theme.light;
  ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = 1;
}

function drawAmbient(game, ctx) {
  const t = game.time;
  const isAbyss = game.zone.theme.startsWith('abyss') || game.zone.theme === 'arena';
  for (let i = 0; i < 44; i++) {
    const x = (i * 79 + t * (7 + i % 5)) % W;
    const y = (i * 53 + Math.sin(t * .5 + i) * 20 + t * (2 + i % 3)) % H;
    const a = .05 + (i % 5) * .02;
    ctx.fillStyle = isAbyss ? `rgba(240,90,150,${a})` : `rgba(220,180,130,${a})`;
    ctx.fillRect(x, y, i % 4 === 0 ? 2 : 1, 1);
  }
}

function drawBossBar(game, ctx) {
  const boss = game.enemies.find(e => (e.boss || e.calamity) && !e.dead && e.aggroed);
  if (!boss) return;
  const w = 320, x = (W - w) / 2, y = 58;
  ctx.save();
  ctx.fillStyle = 'rgba(4,3,8,.72)';
  ctx.fillRect(x - 2, y - 2, w + 4, 22);
  ctx.strokeStyle = 'rgba(213,185,138,.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x - 2, y - 2, w + 4, 22);
  font(ctx, 9, 'monospace');
  ctx.textAlign = 'center';
  ctx.fillStyle = boss.calamity ? '#ff8fbb' : '#e7c98e';
  ctx.fillText(boss.name.toUpperCase(), W / 2, y + 8);
  ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.fillRect(x, y + 11, w, 5);
  const pct = Math.max(0, boss.hp / boss.maxHp);
  const grd = ctx.createLinearGradient(x, 0, x + w, 0);
  grd.addColorStop(0, '#6e1f28'); grd.addColorStop(.6, '#b84747'); grd.addColorStop(1, '#e06a5e');
  ctx.fillStyle = grd; ctx.fillRect(x + 1, y + 12, (w - 2) * pct, 3);
  ctx.fillStyle = 'rgba(255,240,210,.5)';
  ctx.fillRect(x + 1, y + 12, (w - 2) * pct, 1);
  ctx.restore();
  ctx.textAlign = 'left';
}
