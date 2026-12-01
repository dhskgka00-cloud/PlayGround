// ============================================================
//  Title / ending backdrop. A very old eye, and the small things
//  that dare to stand in front of it.
// ============================================================

function rnd(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

export function drawTitleScene(ctx, w, h, t) {
  const horizon = h * .68;
  const r = rnd(1337);
  // sky
  let grd = ctx.createLinearGradient(0, 0, 0, h);
  grd.addColorStop(0, '#08060d'); grd.addColorStop(.45, '#160d19'); grd.addColorStop(1, '#060407');
  ctx.fillStyle = grd; ctx.fillRect(0, 0, w, h);
  // distant stars
  for (let i = 0; i < 110; i++) {
    const x = r() * w, y = r() * h * .6;
    const tw = .15 + Math.sin(t * 1.5 + i) * .1;
    ctx.fillStyle = `rgba(220,210,190,${Math.max(0, tw)})`;
    ctx.fillRect(x, y, 1, 1);
  }
  // bruised eclipse
  const cx = w * .66, cy = h * .40, rad = Math.min(w, h) * .28;
  const aura = ctx.createRadialGradient(cx, cy, rad * .2, cx, cy, rad * 2.2);
  aura.addColorStop(0, 'rgba(120,30,60,.20)');
  aura.addColorStop(.45, 'rgba(80,18,40,.09)');
  aura.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = aura; ctx.fillRect(cx - rad * 2.4, cy - rad * 2.4, rad * 4.8, rad * 4.8);
  // slow drifting cloudbands
  ctx.save();
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = `rgba(${24 + i * 2},${15 + i},${30 + i * 2},.15)`;
    ctx.beginPath();
    const yy = h * .18 + i * h * .055 + Math.sin(t * .07 + i) * 6;
    ctx.ellipse((w * .18 + i * 90 + t * 3) % (w + 300) - 150, yy, 180, 18, -.04, 0, 7);
    ctx.fill();
  }
  ctx.restore();
  // giant eye
  ctx.save();
  ctx.translate(cx, cy);
  const blink = (Math.sin(t * .23) > .985) ? .1 : 1;
  ctx.scale(1, blink);
  // tentacles behind
  ctx.lineCap = 'round';
  for (let i = 0; i < 11; i++) {
    const a = -Math.PI * .9 + i / 10 * Math.PI * 1.8;
    const sw = Math.sin(t * .4 + i * 1.7) * 14;
    ctx.strokeStyle = i % 2 ? '#2c0e22' : '#3d122c';
    ctx.lineWidth = 8 - (i % 3) * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * rad * .5, Math.sin(a) * rad * .42);
    ctx.bezierCurveTo(
      Math.cos(a) * rad * 1.1 + sw, Math.sin(a) * rad * .9,
      Math.cos(a) * rad * 1.5 - sw, Math.sin(a) * rad * 1.4,
      Math.cos(a) * rad * 1.9 + sw * .4, Math.sin(a) * rad * 1.5
    );
    ctx.stroke();
  }
  // sclera
  const sx = rad * .78, sy = rad * .42;
  ctx.fillStyle = '#b8aa97';
  ctx.beginPath(); ctx.ellipse(0, 0, sx, sy, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#8f7b70';
  ctx.beginPath(); ctx.ellipse(0, sy * .4, sx * .9, sy * .5, 0, 0, 7); ctx.fill();
  // veins
  ctx.strokeStyle = 'rgba(90,20,30,.35)'; ctx.lineWidth = 1;
  for (let i = 0; i < 14; i++) {
    const a = r() * 7, l = 20 + r() * 40;
    ctx.beginPath(); ctx.moveTo(Math.cos(a) * 12, Math.sin(a) * 8); ctx.lineTo(Math.cos(a) * l, Math.sin(a) * l * .55); ctx.stroke();
  }
  // iris
  ctx.fillStyle = '#8b2345'; ctx.beginPath(); ctx.arc(0, 0, sy * .82, 0, 7); ctx.fill();
  ctx.fillStyle = '#5d122f'; ctx.beginPath(); ctx.arc(0, 0, sy * .63, 0, 7); ctx.fill();
  const pupilW = sy * .13 + Math.sin(t * .8) * 1.5;
  ctx.fillStyle = '#0b0408';
  ctx.beginPath(); ctx.ellipse(0, 0, pupilW, sy * .64, 0, 0, 7); ctx.fill();
  // highlights
  ctx.fillStyle = 'rgba(255,205,130,.55)';
  ctx.fillRect(-sy * .5, -sy * .35, 4, 2); ctx.fillRect(sy * .4, sy * .3, 2, 1);
  ctx.strokeStyle = 'rgba(255,100,120,.25)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 0, sy * .84, 0, 7); ctx.stroke();
  ctx.restore();
  // eyelid rim
  ctx.strokeStyle = 'rgba(20,8,16,.9)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(cx, cy, rad * .79, rad * .40 * (Math.sin(t * .23) > .985 ? .1 : 1), 0, 0, 7); ctx.stroke();

  // ruined spires
  ctx.fillStyle = '#060408';
  ctx.beginPath(); ctx.moveTo(0, horizon + 30);
  for (let x = 0; x <= w; x += 26) {
    const n = r();
    const hgt = 18 + n * 55 + (n > .82 ? 40 : 0);
    ctx.lineTo(x, horizon - hgt); ctx.lineTo(x + 12, horizon - hgt * .65);
    ctx.lineTo(x + 18, horizon); ctx.lineTo(x + 26, horizon);
  }
  ctx.lineTo(w, horizon + 30); ctx.closePath(); ctx.fill();
  // foreground ridge
  ctx.fillStyle = '#050307';
  ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, h * .85);
  for (let x = 0; x <= w; x += 30) ctx.lineTo(x, h * .86 + Math.sin(x * .03) * 5);
  ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
  // small pilgrim silhouette
  const px = w * .23, py = h * .86;
  ctx.save(); ctx.translate(px, py);
  ctx.fillStyle = '#0a0710';
  ctx.fillRect(-2, -20, 5, 18);
  ctx.fillRect(-4, -16, 9, 9);
  ctx.fillRect(-6, -8, 12, 7);
  ctx.fillRect(4, -24, 1, 24);
  ctx.fillRect(3, -25, 3, 2);
  ctx.fillStyle = 'rgba(240,150,70,.75)'; ctx.fillRect(-1, -17, 1, 2);
  ctx.restore();
  // ash motes
  for (let i = 0; i < 60; i++) {
    const x = (r() * w + t * (6 + i % 7)) % w;
    const y = (r() * h * .7 + t * (3 + i % 3)) % (h * .8);
    ctx.fillStyle = `rgba(${180 + (i % 4) * 15},${130 + (i % 5) * 10},110,${.10 + (i % 6) * .03})`;
    ctx.fillRect(x, y, 1, 1);
  }
  // fog
  for (let i = 0; i < 5; i++) {
    const fg = ctx.createRadialGradient(w * .2 + i * w * .2, h * .74, 0, w * .2 + i * w * .2, h * .74, w * .25);
    fg.addColorStop(0, 'rgba(20,18,26,.08)'); fg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = fg; ctx.fillRect(0, h * .6, w, h * .4);
  }
  // vignette
  const vg = ctx.createRadialGradient(w / 2, h / 2, h * .25, w / 2, h / 2, h * .8);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.82)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, w, h);
}

export function drawEndingScene(ctx, w, h, t, color = '#e8c987') {
  const grd = ctx.createLinearGradient(0, 0, 0, h);
  grd.addColorStop(0, '#05040a'); grd.addColorStop(.6, '#0d0a10'); grd.addColorStop(1, '#030203');
  ctx.fillStyle = grd; ctx.fillRect(0, 0, w, h);
  const r = rnd(99);
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = `rgba(240,225,190,${.05 + r() * .1})`;
    ctx.fillRect(r() * w, r() * h * .8, 1, 1);
  }
  const cx = w * .5, cy = h * .35;
  const aura = ctx.createRadialGradient(cx, cy, 0, cx, cy, h * .5);
  aura.addColorStop(0, color.replace(')', ',.16)').replace('rgb', 'rgba'));
  aura.addColorStop(.4, 'rgba(80,40,40,.05)'); aura.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = aura; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = color; ctx.globalAlpha = .5; ctx.lineWidth = 2;
  const rr = h * .12 + Math.sin(t * .7) * 2;
  ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, rr * .6, t * .2, t * .2 + 4.2); ctx.stroke();
  ctx.globalAlpha = .2;
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * 7 + t * .05;
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); ctx.lineTo(cx + Math.cos(a) * h, cy + Math.sin(a) * h); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  const vg = ctx.createRadialGradient(w / 2, h / 2, h * .1, w / 2, h / 2, h * .85);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.85)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, w, h);
}
