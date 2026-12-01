// ============================================================
//  Procedural pixel creatures. Cached, animated, and deliberately
//  ugly in the way a dark fantasy bestiary should be.
// ============================================================

import { CLASSES } from '../data/core.js';

const cache = new Map();

function canvas64() {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const g = c.getContext('2d');
  g.imageSmoothingEnabled = false;
  return [c, g];
}

function shadow(g, x = 32, y = 56, rx = 12, ry = 4, a = .3) {
  g.fillStyle = `rgba(0,0,0,${a})`;
  g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill();
}

function eye(g, x, y, color, size = 1) {
  g.fillStyle = color; g.fillRect(x, y, size, size);
}

function glow(g, x, y, r, color) {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, color); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
}

function humanoid(g, pal, o = {}) {
  const [base, mid, light] = pal;
  const bob = o.bob || 0;
  const x = 32, y = 56 - bob;
  const hood = o.hood, crown = o.crown, helm = o.helm, veil = o.veil;
  // legs
  g.fillStyle = o.legColor || '#19161a';
  g.fillRect(x - 7, y - 13, 5, 14); g.fillRect(x + 2, y - 13, 5, 14);
  g.fillStyle = o.bootColor || '#2b2424';
  g.fillRect(x - 8, y - 3, 7, 4); g.fillRect(x + 1, y - 3, 7, 4);
  // cloak / body
  g.fillStyle = base;
  g.fillRect(x - 10, y - 32, 20, 21);
  g.beginPath(); g.moveTo(x - 10, y - 14); g.lineTo(x - 14, y - 2); g.lineTo(x + 14, y - 2); g.lineTo(x + 10, y - 14); g.fill();
  g.fillStyle = mid;
  g.fillRect(x - 8, y - 30, 6, 17);
  g.fillRect(x - 2, y - 28, 9, 3);
  // arms
  g.fillStyle = mid;
  g.fillRect(x - 13, y - 30, 4, 13); g.fillRect(x + 9, y - 30, 4, 13);
  g.fillStyle = light;
  g.fillRect(x - 14, y - 18, 4, 3); g.fillRect(x + 10, y - 18, 4, 3);
  // head
  g.fillStyle = o.hood ? base : (o.skin || '#b8a08c');
  g.fillRect(x - 6, y - 41, 12, 11);
  if (hood) {
    g.fillStyle = mid; g.beginPath();
    g.moveTo(x - 9, y - 30); g.lineTo(x - 5, y - 44); g.lineTo(x + 5, y - 44); g.lineTo(x + 9, y - 30); g.fill();
    g.fillStyle = base; g.fillRect(x - 6, y - 37, 12, 8);
    g.fillStyle = '#070508'; g.fillRect(x - 5, y - 38, 10, 6);
  }
  if (veil) {
    g.fillStyle = 'rgba(225,215,230,.55)';
    g.fillRect(x - 10, y - 45, 20, 24); g.fillRect(x - 12, y - 25, 24, 7);
    g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x - 8, y - 44, 16, 2);
  }
  if (helm) {
    g.fillStyle = light; g.fillRect(x - 7, y - 42, 14, 8); g.fillRect(x - 1, y - 44, 2, 3);
    g.fillStyle = '#151318'; g.fillRect(x - 5, y - 38, 10, 2);
    g.fillStyle = o.eye || '#f0b45d'; g.fillRect(x - 4, y - 37, 2, 1); g.fillRect(x + 2, y - 37, 2, 1);
  } else if (crown) {
    g.fillStyle = '#c9a84b'; g.fillRect(x - 6, y - 44, 12, 3);
    g.fillRect(x - 6, y - 47, 2, 3); g.fillRect(x - 1, y - 49, 2, 5); g.fillRect(x + 4, y - 47, 2, 3);
  } else if (!hood) {
    g.fillStyle = '#121014'; g.fillRect(x - 4, y - 37, 2, 1); g.fillRect(x + 2, y - 37, 2, 1);
    g.fillStyle = o.eye || '#e7c77b'; g.fillRect(x - 4, y - 37, 1, 1); g.fillRect(x + 3, y - 37, 1, 1);
  }
  // weapon / prop
  if (o.weapon === 'sword') {
    g.fillStyle = '#6d6250'; g.fillRect(x + 14, y - 35, 2, 25);
    g.fillStyle = '#b8b0a0'; g.fillRect(x + 14, y - 40, 2, 10);
    g.fillStyle = '#4c4232'; g.fillRect(x + 12, y - 30, 6, 2);
  } else if (o.weapon === 'axe') {
    g.fillStyle = '#4a3b2a'; g.fillRect(x + 14, y - 34, 2, 26);
    g.fillStyle = '#9a917f'; g.beginPath(); g.moveTo(x + 16, y - 34); g.lineTo(x + 23, y - 30); g.lineTo(x + 17, y - 24); g.fill();
  } else if (o.weapon === 'staff') {
    g.fillStyle = '#4a3d31'; g.fillRect(x + 14, y - 44, 2, 37);
    g.fillStyle = o.eye || '#b47ee0'; g.fillRect(x + 12, y - 47, 6, 5);
    glow(g, x + 15, y - 44, 14, 'rgba(150,100,230,.2)');
  } else if (o.weapon === 'mace') {
    g.fillStyle = '#564a3b'; g.fillRect(x + 14, y - 31, 2, 24);
    g.fillStyle = '#a18f6b'; g.fillRect(x + 11, y - 37, 8, 7);
    g.fillStyle = '#d4c18d'; g.fillRect(x + 14, y - 39, 2, 2);
  } else if (o.weapon === 'daggers') {
    g.fillStyle = '#b9b3a4'; g.fillRect(x - 17, y - 25, 2, 9); g.fillRect(x + 15, y - 25, 2, 9);
    g.fillStyle = '#302729'; g.fillRect(x - 18, y - 17, 4, 2); g.fillRect(x + 14, y - 17, 4, 2);
  }
  if (o.shield) {
    g.fillStyle = '#4f5048'; g.fillRect(x - 19, y - 30, 6, 14);
    g.fillStyle = '#8b7d5d'; g.fillRect(x - 18, y - 28, 4, 10);
  }
  if (o.wings) {
    g.fillStyle = o.wingColor || 'rgba(230,225,210,.45)';
    g.beginPath(); g.moveTo(x - 9, y - 30); g.lineTo(x - 24, y - 45); g.lineTo(x - 17, y - 27); g.fill();
    g.beginPath(); g.moveTo(x + 9, y - 30); g.lineTo(x + 24, y - 45); g.lineTo(x + 17, y - 27); g.fill();
    g.fillStyle = 'rgba(255,255,255,.16)';
    g.fillRect(x - 21, y - 40, 8, 1); g.fillRect(x + 13, y - 40, 8, 1);
  }
  return { x, y };
}

// ------------------------------------------------------------ creatures
function drawCreature(g, kind, pal, frame) {
  const [base, mid, light] = pal;
  const t = frame * .7;
  const bob = Math.sin(t) > .4 ? 1 : 0;
  switch (kind) {
    case 'husk': {
      humanoid(g, pal, { bob, hood: true, eye: '#e3d07d', legColor: '#24301d', skin: '#5f6d44' });
      g.fillStyle = '#38452b'; g.fillRect(20, 19, 4, 3); g.fillRect(41, 26, 5, 2);
      g.fillStyle = '#6e7d4e'; g.fillRect(17, 30, 3, 9); g.fillRect(44, 33, 3, 7);
      break;
    }
    case 'villager': {
      humanoid(g, pal, { bob, skin: '#9f8a70', eye: '#9a4c43' });
      g.fillStyle = '#3e332d'; g.fillRect(24, 34, 3, 6); g.fillRect(37, 32, 3, 8);
      g.fillStyle = '#6d5a48'; g.fillRect(30, 30, 4, 3);
      break;
    }
    case 'knight': case 'guard': case 'penitent': case 'unmade': {
      humanoid(g, pal, { bob, helm: true, eye: kind === 'unmade' ? '#a77be0' : '#f0a45d', weapon: kind === 'unmade' ? 'sword' : 'sword', shield: kind !== 'unmade' });
      if (kind === 'penitent') {
        g.fillStyle = '#7b7270'; g.fillRect(23, 18, 18, 2);
        g.fillStyle = '#8c3f45'; g.fillRect(28, 20, 8, 2); g.fillRect(30, 22, 4, 10);
      }
      break;
    }
    case 'sister': case 'acolyte': case 'cardinal': case 'cultist': case 'seer': {
      humanoid(g, pal, { bob, hood: true, eye: kind === 'cultist' ? '#ff5b7c' : '#efcd7c', weapon: kind === 'seer' ? 'staff' : null });
      if (kind === 'cultist') {
        g.fillStyle = '#3a1724'; g.fillRect(22, 24, 20, 15);
        g.fillStyle = '#e05a7c'; g.fillRect(29, 30, 6, 3);
      }
      if (kind === 'cardinal') {
        g.fillStyle = '#9a3b4a'; g.fillRect(24, 17, 16, 3); g.fillRect(31, 15, 2, 3);
      }
      break;
    }
    case 'sorcerer': {
      humanoid(g, pal, { bob, hood: true, eye: '#c9724b', weapon: 'staff' });
      glow(g, 18, 35, 11, 'rgba(230,110,70,.18)');
      break;
    }
    case 'bride': {
      humanoid(g, pal, { bob, veil: true, eye: '#f3e4df' });
      g.strokeStyle = 'rgba(245,235,240,.35)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(32, 11); g.lineTo(22, 3); g.moveTo(32, 11); g.lineTo(43, 3); g.stroke();
      g.fillStyle = '#d9c4ce'; g.fillRect(30, 30, 4, 7);
      break;
    }
    case 'king': {
      humanoid(g, pal, { bob, crown: true, eye: '#f5d17b', skin: '#a89572', weapon: 'sword' });
      g.fillStyle = 'rgba(70,50,100,.35)'; g.fillRect(19, 13, 26, 32);
      g.fillStyle = '#6f5a33'; g.fillRect(24, 30, 16, 2); g.fillRect(28, 32, 8, 6);
      break;
    }
    case 'cherub': {
      humanoid(g, pal, { bob: bob + 1, wings: true, wingColor: 'rgba(210,200,170,.55)', skin: '#a89a7f' });
      break;
    }
    case 'seraph': {
      humanoid(g, pal, { bob: bob + 2, wings: true, wingColor: 'rgba(235,210,140,.55)', veil: true, eye: '#fff5c8' });
      g.fillStyle = 'rgba(245,220,150,.25)';
      g.beginPath(); g.moveTo(12, 30); g.lineTo(2, 22); g.lineTo(12, 39); g.fill();
      g.beginPath(); g.moveTo(52, 30); g.lineTo(62, 22); g.lineTo(52, 39); g.fill();
      break;
    }
    case 'wolf': {
      shadow(g, 32, 57, 15, 4);
      g.fillStyle = base; g.fillRect(18, 35, 28, 12); g.fillRect(38, 29, 10, 12);
      g.fillStyle = mid; g.fillRect(22, 37, 18, 5);
      g.fillStyle = base; g.fillRect(17, 44, 5, 13); g.fillRect(26, 45, 5, 12); g.fillRect(37, 44, 5, 12); g.fillRect(45, 44, 5, 12);
      g.fillStyle = '#2a2b2f'; g.fillRect(46, 40, 2, 5); g.fillRect(42, 42, 3, 3);
      g.fillStyle = light; g.fillRect(42, 32, 2, 2); eye(g, 43, 34, '#e5b04c');
      g.strokeStyle = base; g.lineWidth = 3; g.beginPath(); g.moveTo(19, 38); g.lineTo(9, 30); g.stroke();
      break;
    }
    case 'hound': {
      shadow(g, 32, 57, 15, 4);
      g.fillStyle = base; g.fillRect(17, 34, 29, 13); g.fillRect(39, 27, 11, 13);
      g.fillStyle = '#8b935c'; g.fillRect(22, 39, 6, 3); g.fillRect(31, 41, 6, 3);
      g.fillStyle = base; g.fillRect(17, 44, 4, 13); g.fillRect(25, 46, 4, 11); g.fillRect(37, 45, 4, 12); g.fillRect(46, 44, 4, 13);
      g.fillStyle = '#c1c780'; g.fillRect(41, 31, 2, 2); g.fillRect(47, 31, 2, 2);
      g.fillStyle = '#2d2f23'; g.fillRect(48, 36, 7, 3); g.fillRect(54, 34, 2, 4);
      g.strokeStyle = base; g.lineWidth = 3; g.beginPath(); g.moveTo(18, 37); g.lineTo(7, 28); g.stroke();
      break;
    }
    case 'stag': {
      shadow(g, 32, 57, 18, 5);
      g.fillStyle = base; g.fillRect(14, 35, 34, 12); g.fillRect(41, 29, 10, 13);
      g.fillStyle = mid; g.fillRect(19, 38, 20, 5);
      g.fillStyle = base; g.fillRect(16, 44, 4, 12); g.fillRect(25, 45, 4, 11); g.fillRect(38, 44, 4, 12); g.fillRect(46, 45, 4, 11);
      g.strokeStyle = '#b4a17a'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(45, 30); g.lineTo(41, 16); g.lineTo(36, 10); g.moveTo(41, 17); g.lineTo(34, 15);
      g.moveTo(48, 29); g.lineTo(52, 14); g.lineTo(58, 9); g.moveTo(52, 15); g.lineTo(59, 16); g.stroke();
      g.fillStyle = '#e5c873'; eye(g, 45, 32, '#f0d27b'); eye(g, 48, 32, '#f0d27b');
      break;
    }
    case 'moth': {
      shadow(g, 32, 54, 8, 2, .15);
      const flap = frame % 2 ? 5 : 0;
      g.fillStyle = 'rgba(170,140,80,.35)';
      g.beginPath(); g.moveTo(31, 34); g.lineTo(9, 20 - flap); g.lineTo(13, 44); g.fill();
      g.beginPath(); g.moveTo(33, 34); g.lineTo(55, 20 - flap); g.lineTo(51, 44); g.fill();
      g.fillStyle = mid;
      g.beginPath(); g.moveTo(31, 34); g.lineTo(18, 25 - flap); g.lineTo(23, 40); g.fill();
      g.beginPath(); g.moveTo(33, 34); g.lineTo(46, 25 - flap); g.lineTo(41, 40); g.fill();
      g.fillStyle = base; g.fillRect(30, 28, 4, 18);
      g.fillStyle = light; g.fillRect(31, 27, 2, 2); eye(g, 32, 27, '#e5d17b');
      break;
    }
    case 'lantern': {
      glow(g, 32, 33, 22, 'rgba(230,180,80,.2)');
      g.strokeStyle = '#6d6758'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(32, 14); g.lineTo(32, 23); g.stroke();
      g.fillStyle = '#3a3531'; g.fillRect(24, 23, 16, 20);
      g.fillStyle = '#6a6252'; g.fillRect(24, 23, 16, 3); g.fillRect(24, 40, 16, 3);
      const fl = frame % 2 ? 2 : 0;
      g.fillStyle = '#f2b75c'; g.fillRect(30 - fl / 2, 29 - fl, 5, 9 + fl);
      g.fillStyle = '#ffe3a0'; g.fillRect(31, 31, 2, 5);
      break;
    }
    case 'wraith': case 'mirror': case 'choir': {
      const float = Math.sin(t) * 2;
      g.fillStyle = base;
      g.beginPath(); g.moveTo(24, 22 + float); g.lineTo(20, 48 + float); g.lineTo(26, 55 + float);
      g.lineTo(32, 50 + float); g.lineTo(38, 55 + float); g.lineTo(44, 48 + float); g.lineTo(40, 22 + float); g.fill();
      g.fillStyle = mid; g.fillRect(26, 22 + float, 12, 22);
      g.fillStyle = light;
      g.beginPath(); g.moveTo(25, 22 + float); g.lineTo(32, 10 + float); g.lineTo(39, 22 + float); g.fill();
      eye(g, 28, 26 + float, kind === 'mirror' ? '#cfd6ff' : '#b8e3de', 2);
      eye(g, 34, 26 + float, kind === 'mirror' ? '#cfd6ff' : '#b8e3de', 2);
      if (kind === 'choir') {
        g.fillStyle = '#1b1822'; g.fillRect(28, 35 + float, 8, 5);
        g.fillStyle = '#d8b5c8'; g.fillRect(29, 36 + float, 1, 2); g.fillRect(32, 36 + float, 1, 2); g.fillRect(35, 36 + float, 1, 2);
      }
      if (kind === 'mirror') {
        g.fillStyle = 'rgba(200,210,255,.18)'; g.fillRect(23, 18 + float, 18, 34);
        g.strokeStyle = 'rgba(220,225,255,.35)'; g.strokeRect(23, 18 + float, 18, 34);
      }
      break;
    }
    case 'echo': {
      const float = Math.sin(t) * 2;
      glow(g, 32, 30, 28, 'rgba(160,100,240,.14)');
      for (let i = 0; i < 3; i++) {
        g.strokeStyle = `rgba(${170 - i * 30},${110 + i * 20},240,${.16 + i * .07})`;
        g.lineWidth = 2;
        g.beginPath(); g.arc(32, 33 + float, 12 + i * 6, 0, 7); g.stroke();
      }
      g.fillStyle = base; g.fillRect(26, 24 + float, 12, 22);
      g.fillStyle = light; g.fillRect(29, 30 + float, 6, 2);
      g.fillStyle = '#e7d8ff'; g.fillRect(30, 32 + float, 1, 1); g.fillRect(34, 32 + float, 1, 1);
      break;
    }
    case 'maiden': {
      shadow(g, 32, 57, 13, 4);
      g.fillStyle = base; g.fillRect(22, 23, 20, 30);
      g.fillStyle = mid; g.fillRect(25, 25, 5, 25);
      g.fillStyle = '#1b1a20'; g.fillRect(29, 30, 8, 8);
      g.fillStyle = light; g.fillRect(27, 22, 10, 3); g.fillRect(23, 37, 18, 2);
      g.fillStyle = '#9b3f4a'; g.fillRect(30, 43, 2, 7);
      g.fillStyle = '#8b8378'; g.fillRect(20, 30, 3, 17); g.fillRect(41, 30, 3, 17);
      break;
    }
    case 'gargoyle': {
      shadow(g, 32, 57, 15, 4);
      g.fillStyle = base; g.fillRect(25, 28, 14, 24);
      g.fillStyle = mid; g.fillRect(27, 31, 4, 18);
      g.fillStyle = base;
      g.beginPath(); g.moveTo(25, 29); g.lineTo(8, 17); g.lineTo(17, 42); g.fill();
      g.beginPath(); g.moveTo(39, 29); g.lineTo(56, 17); g.lineTo(47, 42); g.fill();
      g.fillStyle = light; g.fillRect(26, 20, 12, 9);
      g.fillStyle = '#211a1a'; g.fillRect(28, 23, 2, 2); g.fillRect(34, 23, 2, 2);
      g.fillStyle = base; g.fillRect(23, 49, 5, 7); g.fillRect(36, 49, 5, 7);
      break;
    }
    case 'sentinel': {
      shadow(g, 32, 57, 15, 4);
      g.fillStyle = base; g.fillRect(22, 22, 20, 30);
      g.fillStyle = mid; g.fillRect(24, 24, 5, 24);
      g.fillStyle = light; g.fillRect(25, 23, 14, 3); g.fillRect(21, 33, 22, 3);
      g.fillStyle = '#88744c'; g.fillRect(29, 16, 6, 7);
      g.fillStyle = '#e6c87a'; g.fillRect(30, 18, 2, 2);
      g.fillStyle = '#4d4738'; g.fillRect(18, 30, 4, 20); g.fillRect(42, 30, 4, 20);
      g.fillStyle = '#2b2820'; g.fillRect(23, 52, 7, 4); g.fillRect(34, 52, 7, 4);
      break;
    }
    case 'horror': {
      shadow(g, 32, 56, 16, 4);
      g.fillStyle = base;
      g.beginPath(); g.ellipse(32, 37, 17, 15, 0, 0, 7); g.fill();
      g.fillStyle = mid; g.beginPath(); g.ellipse(32, 34, 12, 11, 0, 0, 7); g.fill();
      for (let i = 0; i < 5; i++) {
        const dx = 18 + i * 7, dy = 26 + (i % 2) * 11;
        eye(g, dx, dy, '#e7d477', 2);
      }
      g.fillStyle = '#1a1216'; g.fillRect(26, 42, 12, 5);
      g.fillStyle = '#d9c9a5'; for (let i = 0; i < 5; i++) g.fillRect(27 + i * 2, 42, 1, 2);
      g.strokeStyle = base; g.lineWidth = 4;
      g.beginPath(); g.moveTo(20, 40); g.lineTo(9, 49); g.moveTo(44, 40); g.lineTo(55, 49); g.stroke();
      break;
    }
    case 'teeth': {
      shadow(g, 32, 57, 15, 4);
      g.fillStyle = base; g.fillRect(24, 27, 16, 25);
      g.fillStyle = light; g.fillRect(20, 16, 24, 14);
      g.fillStyle = '#20161b';
      for (let i = 0; i < 6; i++) g.fillRect(21 + i * 4, 18, 2, 5);
      for (let i = 0; i < 5; i++) g.fillRect(23 + i * 4, 25, 2, 4);
      g.fillStyle = '#f5e3c1'; g.fillRect(22, 37, 3, 8); g.fillRect(28, 40, 2, 7); g.fillRect(35, 38, 3, 9); g.fillRect(41, 41, 2, 6);
      g.fillStyle = '#a23f4e'; g.fillRect(25, 34, 14, 3);
      break;
    }
    case 'crawler': case 'lurker': {
      shadow(g, 32, 57, 17, 4);
      g.fillStyle = base;
      g.beginPath(); g.ellipse(32, 40, 14, 10, 0, 0, 7); g.fill();
      g.fillStyle = mid; g.beginPath(); g.ellipse(32, 38, 9, 7, 0, 0, 7); g.fill();
      g.strokeStyle = base; g.lineWidth = 3;
      for (let i = 0; i < 4; i++) {
        const sx = 20 + i * 8;
        g.beginPath(); g.moveTo(sx, 42); g.lineTo(sx - 10 + i * 3, 53); g.stroke();
        g.beginPath(); g.moveTo(sx, 38); g.lineTo(sx - 12 + i * 3, 29); g.stroke();
      }
      eye(g, 26, 36, '#d6c06f', 2); eye(g, 35, 36, '#d6c06f', 2);
      g.fillStyle = '#1a1416'; g.fillRect(28, 43, 8, 2);
      break;
    }
    case 'stalker': {
      shadow(g, 32, 57, 12, 4);
      g.fillStyle = '#9e957b'; g.fillRect(28, 18, 8, 12); g.fillRect(30, 30, 4, 16);
      g.fillRect(22, 32, 5, 2); g.fillRect(37, 34, 6, 2);
      g.fillStyle = '#c4b993'; g.fillRect(27, 16, 10, 5);
      g.fillStyle = '#181316'; g.fillRect(28, 20, 2, 2); g.fillRect(34, 20, 2, 2);
      g.fillStyle = base; g.fillRect(25, 44, 5, 12); g.fillRect(34, 44, 5, 12);
      g.fillStyle = '#7e6c4d'; g.fillRect(18, 30, 2, 15); g.fillRect(44, 30, 2, 15);
      g.fillStyle = '#b6a77f'; g.fillRect(20, 28, 24, 2); g.fillRect(20, 42, 24, 2);
      break;
    }
    case 'bell': {
      const sway = Math.sin(t) * 2;
      g.strokeStyle = '#6d5b3e'; g.lineWidth = 2; g.beginPath(); g.moveTo(32, 6); g.lineTo(32 + sway, 18); g.stroke();
      g.fillStyle = base;
      g.beginPath(); g.moveTo(32 + sway, 18); g.lineTo(16 + sway, 49); g.lineTo(48 + sway, 49); g.fill();
      g.fillStyle = mid; g.fillRect(27 + sway, 19, 4, 28);
      g.fillStyle = light; g.fillRect(19 + sway, 47, 26, 3);
      g.fillStyle = '#241e18'; g.fillRect(30 + sway, 35, 4, 6);
      eye(g, 30 + sway, 27, '#efcf7a'); eye(g, 34 + sway, 27, '#efcf7a');
      break;
    }
    case 'tentacle': {
      shadow(g, 32, 57, 14, 4);
      g.strokeStyle = base; g.lineWidth = 12; g.lineCap = 'round';
      g.beginPath(); g.moveTo(28, 56); g.quadraticCurveTo(15, 34, 32, 20); g.stroke();
      g.strokeStyle = mid; g.lineWidth = 6; g.stroke();
      g.strokeStyle = light; g.lineWidth = 2;
      g.beginPath(); g.moveTo(30, 52); g.quadraticCurveTo(20, 34, 32, 23); g.stroke();
      for (let i = 0; i < 3; i++) {
        g.fillStyle = '#e8d9dc'; g.fillRect(26 + i * 4, 46 - i * 9, 2, 2);
      }
      break;
    }
    case 'shard': {
      glock(g, 32, 33, 26, 'rgba(240,80,150,.18)');
      g.fillStyle = base;
      g.beginPath(); g.moveTo(32, 10); g.lineTo(48, 34); g.lineTo(37, 52); g.lineTo(22, 38); g.fill();
      g.fillStyle = mid;
      g.beginPath(); g.moveTo(32, 16); g.lineTo(41, 34); g.lineTo(32, 45); g.lineTo(27, 33); g.fill();
      g.fillStyle = '#ffd2e5'; g.fillRect(31, 24, 2, 8); eye(g, 31, 28, '#fff2b0');
      break;
    }
    case 'calamity': {
      glock(g, 32, 32, 30, 'rgba(240,50,140,.2)');
      const w = 18 + Math.sin(t) * 2;
      g.fillStyle = base;
      g.beginPath(); g.ellipse(32, 35, w, 17, Math.sin(t * .3) * .2, 0, 7); g.fill();
      g.fillStyle = mid;
      g.beginPath(); g.ellipse(32, 32, w * .65, 11, 0, 0, 7); g.fill();
      for (let i = 0; i < 7; i++) {
        const a = i / 7 * Math.PI * 2 + t * .5;
        const ex = 32 + Math.cos(a) * 19, ey = 33 + Math.sin(a) * 10;
        g.fillStyle = '#170b16'; g.fillRect(ex - 2, ey - 2, 4, 4);
        eye(g, ex - 1, ey - 1, '#ffb84d', 2);
      }
      g.fillStyle = '#0f060d'; g.fillRect(24, 40, 16, 7);
      for (let i = 0; i < 6; i++) { g.fillStyle = '#f0e0c0'; g.fillRect(25 + i * 2, 40, 1, 3); }
      break;
    }
    case 'herald': {
      shadow(g, 32, 58, 20, 5);
      glock(g, 32, 28, 32, 'rgba(240,80,140,.16)');
      g.fillStyle = base;
      g.beginPath(); g.moveTo(32, 7); g.lineTo(20, 51); g.lineTo(44, 51); g.fill();
      g.fillStyle = mid; g.fillRect(26, 20, 12, 30);
      g.fillStyle = light; g.fillRect(16, 24, 32, 3);
      g.fillStyle = '#180a12'; g.fillRect(24, 16, 16, 12);
      for (let i = 0; i < 3; i++) { eye(g, 26 + i * 5, 20, '#ffd06e', 2); }
      g.strokeStyle = base; g.lineWidth = 3;
      g.beginPath(); g.moveTo(22, 34); g.lineTo(8, 25); g.moveTo(42, 34); g.lineTo(56, 25); g.stroke();
      break;
    }
    case 'saint': {
      shadow(g, 32, 58, 20, 5);
      glock(g, 32, 28, 34, 'rgba(220,180,255,.16)');
      g.fillStyle = base;
      g.beginPath(); g.moveTo(32, 8); g.lineTo(15, 55); g.lineTo(49, 55); g.fill();
      g.fillStyle = mid; g.fillRect(25, 18, 14, 34);
      g.fillStyle = 'rgba(240,225,255,.55)';
      g.beginPath(); g.arc(32, 10, 10, 0, 7); g.fill();
      g.fillStyle = '#1a0e1a'; g.beginPath(); g.arc(32, 10, 7, 0, 7); g.fill();
      eye(g, 29, 10, '#fff0b0', 2); eye(g, 34, 10, '#fff0b0', 2);
      g.fillStyle = light; g.fillRect(20, 40, 24, 2);
      g.fillStyle = '#e2cfe8'; g.fillRect(23, 30, 3, 10); g.fillRect(38, 30, 3, 10);
      break;
    }
    case 'candlekeeper': {
      humanoid(g, pal, { bob, hood: true, eye: '#f0c66d', weapon: 'staff' });
      g.fillStyle = '#f2b95c'; g.fillRect(17, 38, 2, 4); g.fillRect(46, 36, 2, 4); g.fillRect(23, 14, 2, 3);
      glow(g, 18, 40, 10, 'rgba(250,180,70,.25)'); glow(g, 47, 38, 9, 'rgba(250,180,70,.2)');
      break;
    }
    case 'sorcerer2': break;
    case 'eye': {
      const pulse = Math.sin(t * .7) * .06 + 1;
      g.save(); g.translate(32, 36); g.scale(pulse, pulse);
      glow(g, 0, 0, 31, 'rgba(255,70,140,.2)');
      // tentacles
      g.strokeStyle = base; g.lineWidth = 5; g.lineCap = 'round';
      for (let i = 0; i < 8; i++) {
        const a = i / 8 * Math.PI * 2 + Math.sin(t * .2 + i) * .15;
        g.beginPath(); g.moveTo(Math.cos(a) * 12, Math.sin(a) * 8);
        g.quadraticCurveTo(Math.cos(a) * 26, Math.sin(a) * 23, Math.cos(a) * 36 + Math.sin(t + i) * 4, Math.sin(a) * 30);
        g.stroke();
      }
      // sclera
      g.fillStyle = '#d9cfc0'; g.beginPath(); g.ellipse(0, 0, 24, 17, 0, 0, 7); g.fill();
      g.fillStyle = '#b14a63'; g.beginPath(); g.ellipse(0, 0, 20, 14, 0, 0, 7); g.fill();
      g.fillStyle = '#5d1630'; g.beginPath(); g.ellipse(0, 0, 13, 10, 0, 0, 7); g.fill();
      g.fillStyle = '#ffd071'; g.beginPath(); g.ellipse(0, 0, 6, 6, 0, 0, 7); g.fill();
      g.fillStyle = '#12040a'; g.fillRect(-1, -9, 2, 18);
      // pupils around
      for (let i = 0; i < 10; i++) {
        const a = i / 10 * Math.PI * 2;
        g.fillStyle = '#180812'; g.beginPath(); g.arc(Math.cos(a) * 26, Math.sin(a) * 18, 2, 0, 7); g.fill();
        g.fillStyle = '#ff8fb5'; g.fillRect(Math.cos(a) * 26, Math.sin(a) * 18, 1, 1);
      }
      g.restore();
      break;
    }
    default: {
      humanoid(g, pal, { bob, hood: true, eye: '#e0b85c' });
      break;
    }
  }
}

function gLock(g, x, y, r, color) { glow(g, x, y, r, color); }
function glock(g, x, y, r, color) { glow(g, x, y, r, color); }

export function getEnemySprite(kind, palette, frame = 0) {
  const key = `${kind}|${palette.join(',')}|${frame}`;
  if (cache.has(key)) return cache.get(key);
  const [c, g] = canvas64();
  drawCreature(g, kind, palette, frame);
  cache.set(key, c);
  return c;
}

// Player: authored per class so the five walks read differently.
export function getPlayerSprite(classId, frame = 0, attacking = false) {
  const key = `player|${classId}|${frame}|${attacking}`;
  if (cache.has(key)) return cache.get(key);
  const [c, g] = canvas64();
  const cls = CLASSES[classId] || CLASSES.warrior;
  const p = [cls.color, cls.accent, '#e8ddc6'];
  const bob = frame % 2 ? 1 : 0;
  const attackOffset = attacking ? 4 : 0;
  if (classId === 'mage') {
    humanoid(g, ['#3a3d5c', '#6570a4', cls.accent], { bob, hood: true, eye: cls.accent, weapon: 'staff' });
    g.fillStyle = 'rgba(140,150,240,.18)'; g.fillRect(23, 17, 18, 8);
  } else if (classId === 'knight') {
    humanoid(g, ['#4d4a3e', cls.accent, '#e5d39c'], { bob, helm: true, eye: cls.accent, weapon: 'sword', shield: true });
  } else if (classId === 'warrior') {
    humanoid(g, ['#4d2f2b', cls.color, cls.accent], { bob, skin: '#a8836e', eye: cls.accent, weapon: 'axe' });
    g.fillStyle = cls.accent; g.fillRect(24, 18, 16, 2);
  } else if (classId === 'assassin') {
    humanoid(g, ['#2f2839', cls.color, cls.accent], { bob, hood: true, eye: cls.accent, weapon: 'daggers' });
    g.fillStyle = 'rgba(180,120,230,.18)'; g.fillRect(19, 23, 26, 22);
  } else if (classId === 'cleric') {
    humanoid(g, ['#4e4031', cls.color, cls.accent], { bob, hood: true, eye: cls.accent, weapon: 'mace' });
    glow(g, 32, 24, 18, 'rgba(240,215,140,.14)');
  }
  // attack glint
  if (attacking) {
    g.fillStyle = 'rgba(255,240,200,.55)';
    g.fillRect(45, 19 - attackOffset, 2, 12);
  }
  cache.set(key, c);
  return c;
}

export function getNpcSprite(id) {
  const key = `npc|${id}`;
  if (cache.has(key)) return cache.get(key);
  const [c, g] = canvas64();
  switch (id) {
    case 'mara':
      humanoid(g, ['#493a2e', '#8b6b43', '#e0b96e'], { hood: true, eye: '#f2c46a', weapon: 'staff' });
      g.fillStyle = '#e3a54e'; g.fillRect(21, 38, 3, 3); g.fillStyle = 'rgba(240,180,80,.25)'; g.beginPath(); g.arc(30, 37, 15, 0, 7); g.fill();
      break;
    case 'elowen':
      humanoid(g, ['#4f3b3d', '#9b7674', '#e1c5ae'], { hood: true, eye: '#f0d6ba' });
      g.fillStyle = '#b45a5c'; g.fillRect(25, 31, 14, 2);
      break;
    case 'corin':
      humanoid(g, ['#2e2d32', '#5c5963', '#c9bfa6'], { hood: true, eye: '#cabf95' });
      g.fillStyle = '#a08a5e'; g.fillRect(30, 34, 4, 8);
      break;
    case 'nyx':
      humanoid(g, ['#352b45', '#695079', '#c09ad6'], { hood: true, eye: '#d6a8f0', weapon: 'daggers' });
      g.fillStyle = '#1b1326'; g.fillRect(22, 22, 20, 20);
      eye(g, 27, 28, '#f0b9ff'); eye(g, 35, 28, '#f0b9ff');
      break;
    case 'kael':
      humanoid(g, ['#3f403b', '#77776c', '#c7c1a8'], { helm: true, eye: '#e2ba6a', weapon: 'sword', shield: true });
      break;
    case 'elyra':
      humanoid(g, ['#45435a', '#7a7394', '#d6c7e2'], { veil: true, eye: '#f7edc2', weapon: 'staff' });
      g.fillStyle = 'rgba(190,180,240,.18)'; g.beginPath(); g.arc(32, 26, 22, 0, 7); g.fill();
      break;
    case 'scribe':
      humanoid(g, ['#2e2935', '#5a4d68', '#bca9ca'], { hood: true, eye: '#d9c7ff' });
      g.fillStyle = '#d8ceb7'; g.fillRect(20, 36, 10, 7); g.fillStyle = '#8c7a5d'; g.fillRect(20, 36, 10, 1);
      break;
    case 'king':
      humanoid(g, ['#443a2d', '#836d43', '#e0be74'], { crown: true, eye: '#f5d17b', skin: '#a89572' });
      break;
    case 'ignit': {
      drawCreature(g, 'eye', ['#3c1630', '#8f2c55', '#ffcf6b'], 0);
      break;
    }
    default:
      humanoid(g, ['#3b3530', '#6f6255', '#c9b795'], { hood: true, eye: '#e0ba74' });
  }
  cache.set(key, c);
  return c;
}

export function getPortrait(id) {
  const key = `portrait|${id}`;
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas');
  c.width = 96; c.height = 96;
  const g = c.getContext('2d');
  g.imageSmoothingEnabled = false;
  // background
  const gr = g.createLinearGradient(0, 0, 0, 96);
  gr.addColorStop(0, '#141019'); gr.addColorStop(1, '#07060a');
  g.fillStyle = gr; g.fillRect(0, 0, 96, 96);
  g.fillStyle = 'rgba(255,255,255,.025)';
  for (let i = 0; i < 30; i++) g.fillRect((i * 37) % 96, (i * 53) % 96, 1, 1);
  if (id === 'ignit') {
    glow(g, 48, 48, 48, 'rgba(240,70,130,.3)');
    g.save(); g.translate(48, 48); g.scale(1.6, 1.6);
    drawCreature(g, 'eye', ['#3c1630', '#8f2c55', '#ffcf6b'], 0);
    g.restore();
    cache.set(key, c); return c;
  }
  if (id === 'altar') {
    g.fillStyle = '#3d3541'; g.fillRect(18, 55, 60, 30);
    g.fillStyle = '#64536b'; g.fillRect(24, 49, 48, 8);
    g.fillStyle = '#f0b55f'; g.fillRect(42, 39, 12, 10);
    glow(g, 48, 44, 34, 'rgba(240,180,90,.25)');
    cache.set(key, c); return c;
  }
  const palettes = {
    mara: ['#493a2e', '#8b6b43', '#e0b96e'], elowen: ['#4f3b3d', '#9b7674', '#e1c5ae'],
    corin: ['#2e2d32', '#5c5963', '#c9bfa6'], nyx: ['#352b45', '#695079', '#c09ad6'],
    kael: ['#3f403b', '#77776c', '#c7c1a8'], elyra: ['#45435a', '#7a7394', '#d6c7e2'],
    scribe: ['#2e2935', '#5a4d68', '#bca9ca'], king: ['#443a2d', '#836d43', '#e0be74'],
  };
  const p = palettes[id] || palettes.mara;
  const opts = { hood: !['kael'].includes(id), helm: id === 'kael', crown: id === 'king', veil: id === 'elyra' };
  // draw larger ambient head-and-shoulders
  g.save(); g.translate(48, 78); g.scale(1.55, 1.55); g.translate(-32, -56);
  humanoid(g, p, opts);
  g.restore();
  // frame
  g.strokeStyle = 'rgba(190,160,110,.35)'; g.strokeRect(2, 2, 92, 92);
  g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, 0, 96, 6);
  cache.set(key, c);
  return c;
}

// Simple particle-ish sprite for projectiles / indicators.
export function drawRuneCircle(ctx, x, y, r, color, time = 0, dash = false) {
  ctx.save(); ctx.translate(x, y);
  ctx.strokeStyle = color; ctx.globalAlpha = .75; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke();
  ctx.globalAlpha = .35; ctx.setLineDash(dash ? [3, 4] : []);
  ctx.beginPath(); ctx.arc(0, 0, r - 4, time, time + 4.4); ctx.stroke();
  ctx.setLineDash([]);
  for (let i = 0; i < 6; i++) {
    const a = time * .4 + i / 6 * Math.PI * 2;
    ctx.fillStyle = color; ctx.globalAlpha = .6;
    ctx.fillRect(Math.cos(a) * r - 1, Math.sin(a) * r - 1, 2, 2);
  }
  ctx.restore();
}

export function drawChest(ctx, x, y, opened, time, rarity = '#e8c987') {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 3, 12, 4, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#3a2a1d'; ctx.fillRect(-10, -9, 20, 11);
  ctx.fillStyle = '#57402a'; ctx.fillRect(-10, -10, 20, 3);
  ctx.fillStyle = '#9c8454'; ctx.fillRect(-2, -7, 4, 6); ctx.fillRect(-10, -3, 20, 1);
  if (!opened) {
    ctx.fillStyle = rarity; ctx.globalAlpha = .18 + Math.sin(time * 2) * .05;
    ctx.beginPath(); ctx.arc(0, -6, 13, 0, 7); ctx.fill();
  } else {
    ctx.fillStyle = '#1a120c'; ctx.fillRect(-8, -9, 16, 3);
  }
  ctx.restore();
}

export function drawShrine(ctx, x, y, time) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 3, 22, 6, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#382f25'; ctx.fillRect(-14, -8, 28, 11);
  ctx.fillStyle = '#5a4730'; ctx.fillRect(-10, -12, 20, 5);
  ctx.fillStyle = '#7a5c33'; ctx.fillRect(-2, -30, 5, 19);
  const g = .16 + Math.sin(time * 3) * .06;
  ctx.fillStyle = `rgba(240,170,70,${g})`; ctx.beginPath(); ctx.arc(0, -34, 28, 0, 7); ctx.fill();
  ctx.fillStyle = '#f3b65b'; ctx.fillRect(-2, -39, 5, 9);
  ctx.fillStyle = '#ffe3a1'; ctx.fillRect(0, -42, 2, 5);
  ctx.restore();
}

export function drawRift(ctx, x, y, time) {
  ctx.save(); ctx.translate(x, y);
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = `rgba(${160 + i * 30},${40 + i * 20},${120 + i * 20},${.15 + i * .06})`;
    ctx.lineWidth = 2 + i;
    ctx.beginPath(); ctx.ellipse(0, 0, 18 + i * 7 + Math.sin(time * 2 + i) * 2, 28 + i * 8, .2, 0, 7); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(12,4,12,.85)'; ctx.beginPath(); ctx.ellipse(0, 0, 17, 27, .2, 0, 7); ctx.fill();
  for (let i = 0; i < 8; i++) {
    const a = time + i / 8 * 7;
    ctx.fillStyle = 'rgba(240,110,180,.65)'; ctx.fillRect(Math.cos(a) * 14, Math.sin(a) * 22, 1, 2);
  }
  ctx.restore();
}

export function drawCandle(ctx, x, y, lit, time) {
  ctx.save(); ctx.translate(x, y);
  if (lit) {
    ctx.fillStyle = 'rgba(255,220,150,.14)'; ctx.beginPath(); ctx.arc(0, -14, 28, 0, 7); ctx.fill();
  }
  ctx.fillStyle = '#d5c8aa'; ctx.fillRect(-3, -12, 6, 12);
  ctx.fillStyle = '#9d8f74'; ctx.fillRect(-4, -13, 8, 2);
  if (lit) {
    const f = Math.sin(time * 9) * 1;
    ctx.fillStyle = '#f5b95a'; ctx.beginPath(); ctx.moveTo(-2, -13); ctx.lineTo(0 + f, -22); ctx.lineTo(3, -13); ctx.fill();
    ctx.fillStyle = '#ffe3a0'; ctx.fillRect(0, -18, 1, 4);
  } else {
    ctx.fillStyle = '#3b3432'; ctx.fillRect(-1, -14, 2, 3);
  }
  ctx.restore();
}

export function drawObelisk(ctx, x, y, read, time) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 3, 16, 5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#2b2830'; ctx.fillRect(-10, -47, 20, 49);
  ctx.fillStyle = '#4a4652'; ctx.fillRect(-10, -47, 5, 49);
  const col = read ? 'rgba(140,220,170,.5)' : 'rgba(190,120,255,.45)';
  ctx.fillStyle = col; ctx.fillRect(-1, -40, 2, 26); ctx.fillRect(-6, -31, 12, 2);
  ctx.fillStyle = read ? 'rgba(150,240,190,.12)' : 'rgba(190,120,255,.12)';
  ctx.beginPath(); ctx.arc(0, -34, 20, 0, 7); ctx.fill();
  ctx.restore();
}
