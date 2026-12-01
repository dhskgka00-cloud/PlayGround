// ============================================================
//  DOM interface. The game owns the truth; the UI only listens.
// ============================================================

import { CLASSES, ABILITIES, SKILL_TREES, ITEMS, RARITIES, TIERS, ELEMENTS, QUESTS, ACHIEVEMENTS, ENEMIES, RESIST_LABEL } from './data/index.js';
import { getPlayerSprite, getPortrait } from './art/sprites.js';
import { drawMiniMap, TS } from './art/tiles.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n) => Math.round(n).toLocaleString('en-US');

function itemStats(stats = {}) {
  const names = { hp: 'HP', mp: 'MP', atk: 'ATK', def: 'DEF', agi: 'AGI', int: 'INT', luck: 'LUCK' };
  return Object.entries(stats).filter(([, n]) => n).map(([k, n]) => `${n > 0 ? '+' : ''}${n} ${names[k] || k.toUpperCase()}`).join(' · ');
}

function effectLabels(effects = {}) {
  const L = {
    atkPct: v => `+${Math.round(v * 100)}% attack`, defPct: v => `+${Math.round(v * 100)}% defence`,
    hpPct: v => `+${Math.round(v * 100)}% max health`, mpPct: v => `+${Math.round(v * 100)}% max mana`,
    crit: v => `+${Math.round(v * 100)}% critical chance`, critDmg: v => `+${Math.round(v * 100)}% critical damage`,
    lifesteal: v => `${Math.round(v * 100)}% lifesteal`, dodge: v => `+${Math.round(v * 100)}% dodge`,
    cdr: v => `−${Math.round(v * 100)}% cooldowns`, movePct: v => `${v > 0 ? '+' : ''}${Math.round(v * 100)}% movement`,
    dmgReduce: v => `${Math.round(v * 100)}% damage reduction`, reflect: v => `${Math.round(v * 100)}% damage reflected`,
    movePct: v => `${v > 0 ? '+' : ''}${Math.round(v * 100)}% movement speed`,
    atk: v => `+${v} attack`, def: v => `+${v} defence`, regen: v => `+${v} health regen`,
    healPct: v => `+${Math.round(v * 100)}% healing`, potionBoost: v => `+${Math.round(v * 100)}% flask healing`,
    mpRegen: v => `+${v} mana regeneration`, insight: v => `+${v} insight`,
    bleedChance: v => `${Math.round(v * 100)}% bleed chance`, poisonChance: v => `${Math.round(v * 100)}% poison chance`,
    spellPct: v => `+${Math.round(v * 100)}% spell damage`, lightPct: v => `+${Math.round(v * 100)}% holy damage`,
    firePct: v => `+${Math.round(v * 100)}% fire damage`, frostPct: v => `+${Math.round(v * 100)}% frost damage`,
    poisonPct: v => `+${Math.round(v * 100)}% poison damage`, voidPct: v => `+${Math.round(v * 100)}% void damage`,
    execute: v => `+${Math.round(v * 100)}% damage to wounded enemies`,
    secondWind: v => `Once per 90s, survive a fatal blow`,
    holyAura: () => 'A holy aura burns nearby abyssal creatures',
  };
  return Object.entries(effects).filter(([k, v]) => v && L[k]).map(([k, v]) => L[k](v));
}

export class UI {
  constructor(game) {
    this.game = game;
    this.selectedClass = 'warrior';
    this.invSelected = null;
    this.modalTab = 'inventory';
    this.shopItems = null;
    this.toastTimer = null;
    this.dialogue = null;
    this.lastAbilityBuild = null;
    this.screen = 'title';
    this.touch = false;
    this.joystick = null;
    this.cache();
    this.bind();
    this.enableTouch();
    this.showTitle();
  }

  cache() {
    this.el = {
      title: $('title-screen'), classScreen: $('class-screen'), help: $('help-screen'),
      hud: $('hud'), dialogue: $('dialogue'), modal: $('modal'), death: $('death-screen'),
      ending: $('ending-screen'), pause: $('pause-screen'), interaction: $('interaction'),
      toasts: $('toasts'), log: $('combat-log'), flash: $('flash'), fade: $('film-fade'),
      tooltip: $('tooltip'), touch: $('touch-controls'),
      hpFill: $('hp-fill'), hpGhost: $('hp-ghost'), hpText: $('hp-text'), mpFill: $('mp-fill'), mpText: $('mp-text'),
      xpFill: $('xp-fill'), level: $('hud-level'), name: $('hud-name'), cls: $('hud-class'),
      lives: $('lives'), flask: $('flask-count'), gold: $('gold-count'),
      zone: $('zone-name'), zoneSub: $('zone-sub'), objective: $('objective'),
      mapZone: $('map-zone'), mapLives: $('map-lives'), mapThreat: $('map-threat'), mapClock: $('map-clock'),
      minimap: $('minimap'), abilityBar: $('ability-bar'), statusEffects: $('status-effects'),
      buildClass: $('build-class'), buildWeapon: $('build-weapon'), buildThreat: $('build-threat'),
      modalTitle: $('modal-title'), modalTabs: $('modal-tabs'), modalContent: $('modal-content'),
      modalEyebrow: $('modal-eyebrow'), dialogueName: $('dialogue-name'), dialogueTag: $('dialogue-tag'),
      dialogueText: $('dialogue-text'), dialogueChoices: $('dialogue-choices'), dialoguePortrait: $('dialogue-portrait'),
      hudPortrait: $('hud-portrait'), classGrid: $('class-grid'), playerName: $('player-name'),
      pauseStats: $('pause-stats'), interactionText: $('interaction-text'),
      deathTitle: $('death-title'), deathText: $('death-text'), deathEyebrow: $('death-eyebrow'),
      deathStats: $('death-stats'), deathBtn: $('death-btn'),
      endingTitle: $('ending-title'), endingSubtitle: $('ending-subtitle'), endingText: $('ending-text'),
      endingSummary: $('ending-summary'), endingBtn: $('ending-btn'),
      audioBtn: $('btn-audio'), rotate: $('rotate-warning'),
    };
  }

  bind() {
    $('btn-new').addEventListener('click', () => this.game.unlockAudio() || this.showClassSelect());
    $('btn-help').addEventListener('click', () => this.showHelp(true));
    $('btn-audio').addEventListener('click', () => this.toggleAudio());
    $('btn-enter').addEventListener('click', () => this.confirmClass());
    $('help-close').addEventListener('click', () => this.hideHelp());
    $('modal-close').addEventListener('click', () => this.game.closeModal());
    $('modal').addEventListener('mousedown', (e) => { if (e.target.id === 'modal') this.game.closeModal(); });
    this.el.modalTabs.addEventListener('click', (e) => {
      const b = e.target.closest('.tab-btn'); if (!b) return;
      this.game.openModal(b.dataset.tab);
    });
    this.el.modalContent.addEventListener('click', (e) => this.handleModalClick(e));
    this.el.dialogueChoices.addEventListener('click', (e) => {
      const b = e.target.closest('.dialogue-choice'); if (!b) return;
      this.game.chooseDialogue(Number(b.dataset.index));
    });
    $('pause-resume').addEventListener('click', () => this.game.resumeGame());
    $('pause-help').addEventListener('click', () => { this.el.pause.classList.add('hidden'); this.showHelp(true); });
    $('pause-title').addEventListener('click', () => {
      if (confirm('Abandon this pilgrimage? All progress will be lost.')) this.game.returnToTitle();
    });
    this.el.deathBtn.addEventListener('click', () => this.game.handleDeathButton());
    this.el.endingBtn.addEventListener('click', () => this.game.returnToTitle());
    this.el.playerName.addEventListener('input', () => this.updateClassButton());
    this.el.playerName.addEventListener('keydown', (e) => { if (e.key === 'Enter') this.confirmClass(); });
    // tooltip follow
    document.addEventListener('mousemove', (e) => {
      if (this.el.tooltip.classList.contains('hidden')) return;
      const w = this.el.tooltip.offsetWidth, h = this.el.tooltip.offsetHeight;
      this.el.tooltip.style.left = Math.min(window.innerWidth - w - 10, e.clientX + 16) + 'px';
      this.el.tooltip.style.top = Math.max(8, Math.min(window.innerHeight - h - 10, e.clientY + 16)) + 'px';
    });
    window.addEventListener('resize', () => this.onResize());
    this.onResize();
  }

  onResize() {
    const portrait = window.innerHeight > window.innerWidth;
    if (this.touch && portrait) this.el.rotate.classList.remove('hidden');
    else this.el.rotate.classList.add('hidden');
  }

  enableTouch() {
    this.touch = ('ontouchstart' in window) || matchMedia('(pointer: coarse)').matches;
    if (!this.touch) return;
    this.el.touch.classList.remove('hidden');
    this.buildTouchAbilities();
    const joy = $('joystick'), knob = $('joystick-knob');
    let id = null;
    const set = (e) => {
      const r = joy.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
      const max = r.width / 2 - 20;
      const d = Math.hypot(x, y) || 1;
      const nx = x / Math.max(d, max), ny = y / Math.max(d, max);
      this.game.touchMove = { x: nx, y: ny };
      knob.style.transform = `translate(calc(-50% + ${nx * max}px), calc(-50% + ${ny * max}px))`;
    };
    joy.addEventListener('pointerdown', (e) => { id = e.pointerId; joy.setPointerCapture(id); set(e); });
    joy.addEventListener('pointermove', (e) => { if (id === e.pointerId) set(e); });
    const up = (e) => { if (id === e.pointerId) { id = null; this.game.touchMove = { x: 0, y: 0 }; knob.style.transform = 'translate(-50%,-50%)'; } };
    joy.addEventListener('pointerup', up); joy.addEventListener('pointercancel', up);
    document.querySelectorAll('.touch-actions button').forEach(b => {
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); this.game.touchAction(b.dataset.action); });
    });
    this.onResize();
  }

  buildTouchAbilities() {
    const wrap = $('touch-abilities');
    wrap.innerHTML = [0, 1, 2, 3].map(i => `<button data-ability="${i}">${i + 1}</button>`).join('');
    wrap.querySelectorAll('button').forEach(b => b.addEventListener('pointerdown', (e) => {
      e.preventDefault(); this.game.triggerAbility(Number(b.dataset.ability));
    }));
  }

  showTitle() {
    this.screen = 'title';
    this.el.title.classList.remove('hidden');
    this.el.classScreen.classList.add('hidden');
    this.el.help.classList.add('hidden');
    this.el.hud.classList.add('hidden');
    this.el.dialogue.classList.add('hidden');
    this.el.modal.classList.add('hidden');
    this.el.death.classList.add('hidden');
    this.el.ending.classList.add('hidden');
    this.el.pause.classList.add('hidden');
    this.el.interaction.classList.add('hidden');
    this.el.toasts.innerHTML = '';
    this.el.log.innerHTML = '';
    this.el.audioBtn.textContent = `SOUND: ${this.game.audio.muted ? 'OFF' : 'ON'}`;
    this.hideTooltip();
  }

  unlockAudio() { this.game.unlockAudio(); }

  toggleAudio() {
    this.game.unlockAudio();
    this.game.audio.toggleMute();
    this.el.audioBtn.textContent = `SOUND: ${this.game.audio.muted ? 'OFF' : 'ON'}`;
    this.game.ui.toast(this.game.audio.muted ? 'Sound muted.' : 'Sound restored.', 'small');
  }

  showHelp(fromTitle = false) {
    this.el.help.classList.remove('hidden');
    if (fromTitle) this.el.title.classList.add('hidden');
  }
  hideHelp() {
    this.el.help.classList.add('hidden');
    if (this.game.state === 'title' || this.screen === 'title') this.el.title.classList.remove('hidden');
    else if (this.game.state === 'paused') this.el.pause.classList.remove('hidden');
  }

  showClassSelect() {
    this.screen = 'class';
    this.game.unlockAudio();
    this.el.title.classList.add('hidden');
    this.el.classScreen.classList.remove('hidden');
    this.buildClassCards();
    this.updateClassButton();
  }

  buildClassCards() {
    this.el.classGrid.innerHTML = Object.values(CLASSES).map(c => `
      <div class="class-card ${c.id === this.selectedClass ? 'selected' : ''}" data-class="${c.id}">
        <div class="cc-icon"><canvas width="64" height="64" data-portrait="${c.id}"></canvas></div>
        <h3>${c.name}</h3>
        <div class="cc-title">${c.title}</div>
        <div class="cc-style">${c.style}</div>
        <div class="cc-stats">
          <span>HP <b>${c.base.hp}</b></span><span>ATK <b>${c.base.atk}</b></span>
          <span>DEF <b>${c.base.def}</b></span><span>AGI <b>${c.base.agi}</b></span>
          <span>INT <b>${c.base.int}</b></span><span>LUCK <b>${c.base.luck}</b></span>
        </div>
        <div class="cc-abilities">${c.abilities.map(a => `<span>${ABILITIES[a].name}</span>`).join('')}</div>
      </div>`).join('');
    this.el.classGrid.querySelectorAll('.class-card').forEach(card => {
      card.addEventListener('click', () => { this.selectedClass = card.dataset.class; this.buildClassCards(); this.game.audio.sfx('menu'); });
    });
    this.el.classGrid.querySelectorAll('canvas').forEach(cv => {
      const id = cv.dataset.portrait;
      const ctx = cv.getContext('2d'); ctx.imageSmoothingEnabled = false;
      ctx.save(); ctx.translate(2, 4); ctx.scale(1, 1);
      ctx.drawImage(getPlayerSprite(id, 0, false), 4, 2, 58, 58);
      ctx.restore();
    });
  }

  updateClassButton() {
    const b = $('btn-enter');
    if (b) b.disabled = !this.selectedClass || !this.el.playerName.value.trim();
  }

  confirmClass() {
    const name = this.el.playerName.value.trim() || 'The Hollowmarked';
    this.game.startRun(this.selectedClass, name);
  }

  showHUD() {
    this.el.hud.classList.remove('hidden');
    this.el.classScreen.classList.add('hidden');
    this.el.title.classList.add('hidden');
    this.el.help.classList.add('hidden');
    this.screen = 'game';
  }

  hideHUD() { this.el.hud.classList.add('hidden'); }

  setPortrait(canvas, source, isPlayer = false) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#08070b'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    const img = isPlayer ? getPlayerSprite(source, 0, false) : getPortrait(source);
    const scale = Math.max(canvas.width / 64, canvas.height / 64);
    const w = 64 * scale, h = 64 * scale;
    ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    ctx.strokeStyle = 'rgba(213,185,138,.18)'; ctx.strokeRect(1, 1, canvas.width - 2, canvas.height - 2);
  }

  updateHUD() {
    const g = this.game, p = g.player;
    if (!p || !g.stats) return;
    const s = g.stats;
    this.el.name.textContent = p.name;
    this.el.cls.textContent = CLASSES[p.classId].name.toUpperCase();
    this.el.level.textContent = p.level;
    this.el.hpFill.style.width = `${Math.max(0, p.hp / s.maxHp * 100)}%`;
    this.el.hpGhost.style.width = `${Math.max(0, (p.hpGhost ?? p.hp) / s.maxHp * 100)}%`;
    this.el.hpText.textContent = `${Math.ceil(p.hp)} / ${Math.round(s.maxHp)}`;
    this.el.mpFill.style.width = `${Math.max(0, p.mp / s.maxMp * 100)}%`;
    this.el.mpText.textContent = `${Math.ceil(p.mp)} / ${Math.round(s.maxMp)}`;
    this.el.xpFill.style.width = `${Math.min(100, p.xp / p.xpNext * 100)}%`;
    this.el.lives.innerHTML = Array.from({ length: 2 }, (_, i) => `<i class="ember-pip ${i < p.lives ? '' : 'dead'}"></i>`).join('');
    this.el.flask.textContent = p.flask;
    this.el.gold.textContent = fmt(p.gold);
    this.el.zone.textContent = g.zone?.name || '';
    this.el.zoneSub.textContent = g.zone?.subtitle || '';
    const obj = g.getObjectiveText();
    this.el.objective.textContent = obj;
    this.el.objective.style.display = obj ? '' : 'none';
    this.el.mapZone.textContent = (g.zone?.name || '').toUpperCase();
    this.el.mapLives.textContent = p.lives >= 2 ? 'II' : p.lives === 1 ? 'I' : '—';
    this.el.mapThreat.textContent = `Dread: ${g.getThreatLabel()}`;
    this.el.mapClock.textContent = g.zone?.noExit ? 'Below' : (Math.floor(g.playTime / 60) % 2 ? 'Late' : 'Night');
    this.el.buildClass.textContent = CLASSES[p.classId].name.toUpperCase();
    const w = p.equipment.weapon ? ITEMS[p.equipment.weapon.id] : null;
    this.el.buildWeapon.textContent = w ? w.name : 'Unarmed';
    this.el.buildThreat.textContent = g.getThreatLabel();
    this.setPortrait(this.el.hudPortrait, p.classId, true);
    // status chips
    const chips = [];
    for (const b of p.buffs || []) chips.push(`<span class="effect-chip good">${b.name} ${Math.ceil(b.t)}s</span>`);
    for (const st of p.statuses || []) chips.push(`<span class="effect-chip bad">${st.name} ${Math.ceil(st.t)}s</span>`);
    if (p.sneaking) chips.push('<span class="effect-chip">Sneaking</span>');
    this.el.statusEffects.innerHTML = chips.join('');
    this.buildAbilityBar();
    this.updateAbilityCooldowns();
    // minimap
    if (g.zone) drawMiniMap(this.el.minimap, g.zone, p, g.getMapMarks());
    this.el.log.innerHTML = g.logs.slice(-7).map(l => `<div class="log-line">${l}</div>`).join('');
  }

  buildAbilityBar() {
    const g = this.game, p = g.player;
    if (!p) return;
    const key = `${p.classId}|${p.level}|${p.flask}/${p.flaskMax}`;
    if (key === this.lastAbilityBuild) return;
    this.lastAbilityBuild = key;
    const cls = CLASSES[p.classId];
    const abilities = cls.abilities.map((id, i) => {
      const a = ABILITIES[id];
      const unlocked = p.level >= a.level;
      return `<div class="ability ${unlocked ? '' : 'locked'}" data-ab="${i}" title="${esc(a.desc)}">
        <span class="ab-key">${i + 1}</span>
        <span class="ab-icon">${a.icon}</span>
        <span class="ab-name">${a.name}</span>
        <span class="ab-cost">${a.cost}</span>
        ${unlocked ? '' : `<div class="ab-cd">LV${a.level}</div>`}
      </div>`;
    }).join('');
    const dots = Array.from({ length: p.flaskMax }, (_, i) => `<i class="${i < p.flask ? 'on' : ''}"></i>`).join('');
    const flask = `<div class="ability flask" data-flask="1" title="Ember Flask — restores health. Refills at shrines.">
      <span class="ab-key">Q</span><span class="ab-icon">🜂</span><span class="ab-name">Ember Flask</span>
      <span class="charge-dots">${dots}</span></div>`;
    this.el.abilityBar.innerHTML = abilities + flask;
    this.el.abilityBar.querySelectorAll('[data-ab]').forEach(el => el.addEventListener('click', () => g.triggerAbility(Number(el.dataset.ab))));
    this.el.abilityBar.querySelector('[data-flask]').addEventListener('click', () => g.useFlask());
  }

  updateAbilityCooldowns() {
    const g = this.game, p = g.player;
    if (!p) return;
    this.el.abilityBar.querySelectorAll('[data-ab]').forEach(el => {
      const i = Number(el.dataset.ab);
      const id = CLASSES[p.classId].abilities[i];
      const a = ABILITIES[id];
      const cd = p.abilityCd?.[id] || 0;
      let overlay = el.querySelector('.ab-cd');
      if (cd > 0) {
        if (!overlay) { overlay = document.createElement('div'); overlay.className = 'ab-cd'; el.appendChild(overlay); }
        overlay.textContent = cd.toFixed(1);
      } else if (overlay && p.level >= a.level) overlay.remove();
      el.classList.toggle('no-mana', p.mp < a.cost);
    });
    const flaskEl = this.el.abilityBar.querySelector('[data-flask]');
    if (flaskEl) flaskEl.querySelectorAll('.charge-dots i').forEach((d, i) => d.classList.toggle('on', i < p.flask));
  }

  log(html) {
    this.game.logs.push(html);
    if (this.game.logs.length > 40) this.game.logs.shift();
  }

  toast(text, type = '', small = '') {
    const d = document.createElement('div');
    d.className = `toast ${type}`;
    d.innerHTML = `${esc(text)}${small ? `<small>${esc(small)}</small>` : ''}`;
    this.el.toasts.appendChild(d);
    setTimeout(() => { d.style.transition = 'opacity .45s'; d.style.opacity = '0'; setTimeout(() => d.remove(), 500); }, 2900);
  }

  showInteraction(text) {
    if (!text) { this.el.interaction.classList.add('hidden'); return; }
    this.el.interaction.classList.remove('hidden');
    this.el.interactionText.textContent = text;
  }

  // ---------------------------------------------------------- dialogue
  showDialogue(dialogue) {
    if (!dialogue) return;
    this.dialogue = dialogue;
    this.el.dialogue.classList.remove('hidden');
    this.el.dialogueName.textContent = dialogue.speaker || 'The Abyss';
    this.el.dialogueTag.textContent = dialogue.tag || 'VOICE IN THE DARK';
    this.el.dialoguePortrait.width = 96; this.el.dialoguePortrait.height = 96;
    this.setPortrait(this.el.dialoguePortrait, dialogue.portrait || 'none', false);
    this.renderDialogueNode();
  }

  renderDialogueNode() {
    const d = this.dialogue;
    if (!d) return;
    const node = d.nodes[d.node];
    if (!node) { this.hideDialogue(); return; }
    this.el.dialogueText.innerHTML = esc(node.text).replace(/\n/g, '<br>');
    const choices = (node.choices || []).filter(c => this.game.checkCond(c.cond));
    this.el.dialogueChoices.innerHTML = choices.length
      ? choices.map((c, i) => `<button class="dialogue-choice" data-index="${node.choices.indexOf(c)}">
          <span class="num">${i + 1}</span><span>${esc(c.text)}</span>
        </button>`).join('')
      : `<button class="dialogue-choice" data-index="0"><span class="num">1</span><span>Continue.</span></button>`;
    // renumber correctly
    this.el.dialogueChoices.querySelectorAll('.dialogue-choice').forEach((b, i) => {
      b.querySelector('.num').textContent = i + 1;
    });
    this.game.audio.sfx('dialogue');
  }

  hideDialogue() {
    this.el.dialogue.classList.add('hidden');
    this.dialogue = null;
  }

  // ---------------------------------------------------------- modal
  openModal(tab = 'inventory') {
    const g = this.game;
    if (!g.player) return;
    this.modalTab = tab;
    this.el.modal.classList.remove('hidden');
    this.el.modalTitle.textContent = ({
      inventory: 'Pilgrim\'s Pack', character: 'The Hollowmarked', skills: 'Vows & Abilities',
      quests: 'Quest Ledger', map: 'The Drowned World', bestiary: 'Bestiary of the Abyss',
      journal: 'Chronicle & Achievements', shop: g.shop?.name || 'Wares',
    })[tab] || 'Record';
    this.el.modalEyebrow.textContent = tab === 'shop' ? 'A DEBT INCURRED' : 'PILGRIM\'S RECORD';
    if (tab === 'shop') this.el.modalTabs.innerHTML = `<button class="tab-btn" data-tab="inventory">BACK</button>`;
    else {
      const tabs = [['inventory', 'Pack'], ['character', 'Character'], ['skills', 'Vows'], ['quests', 'Quests'], ['map', 'Map'], ['bestiary', 'Bestiary'], ['journal', 'Journal']];
      this.el.modalTabs.innerHTML = tabs.map(([id, label]) => `<button class="tab-btn ${id === tab ? 'active' : ''}" data-tab="${id}">${label}</button>`).join('');
    }
    this.renderModal();
    g.audio.sfx('menu');
  }

  closeModal() {
    this.el.modal.classList.add('hidden');
    this.game.shop = null;
    this.hideTooltip();
    if (this.game.state === 'menu') this.game.state = 'playing';
    this.game.ui.lastAbilityBuild = null;
  }

  renderModal() {
    const g = this.game;
    const c = this.el.modalContent;
    switch (this.modalTab) {
      case 'inventory': c.innerHTML = this.invHTML(); this.bindInventory(); break;
      case 'character': c.innerHTML = this.characterHTML(); break;
      case 'skills': c.innerHTML = this.skillsHTML(); break;
      case 'quests': c.innerHTML = this.questsHTML(); break;
      case 'map': c.innerHTML = this.mapHTML(); requestAnimationFrame(() => this.drawBigMap()); break;
      case 'bestiary': c.innerHTML = this.bestiaryHTML(); break;
      case 'journal': c.innerHTML = this.journalHTML(); break;
      case 'shop': c.innerHTML = this.shopHTML(); this.bindShop(); break;
    }
  }

  invHTML() {
    const g = this.game, p = g.player;
    const slots = Array.from({ length: 30 }, (_, i) => {
      const it = p.inventory[i];
      if (!it) return `<div class="inv-slot"></div>`;
      const def = ITEMS[it.id];
      const rar = RARITIES[def.rarity] || RARITIES.common;
      return `<div class="inv-slot ${this.invSelected === it.uid ? 'selected' : ''}" data-uid="${it.uid}" data-hover="${it.id}">
        <span class="rarity-dot" style="background:${rar.color}"></span>${def.icon || '·'}${it.qty > 1 ? `<span class="qty">${it.qty}</span>` : ''}</div>`;
    }).join('');
    const eq = ['weapon', 'armor', 'trinket'].map(slot => {
      const item = p.equipment[slot];
      const def = item ? ITEMS[item.id] : null;
      return `<div class="equip-slot" data-eq="${slot}" data-hover="${def ? item.id : ''}">
        <div class="es-icon">${def ? def.icon : '·'}</div>
        <div><div class="es-label">${slot}</div><div class="es-name" style="${def ? 'color:' + RARITIES[def.rarity].color : ''}">${def ? esc(def.name) : 'Empty'}</div></div>
      </div>`;
    }).join('');
    const sel = p.inventory.find(i => i.uid === this.invSelected);
    const selDef = sel ? ITEMS[sel.id] : null;
    const detail = selDef ? this.itemDetailHTML(sel, selDef) : `<div class="detail-card"><div class="dc-name">Select an item</div><div class="dc-flavor">Every object in the Abyss was taken from someone. Usually recently.</div></div>`;
    return `<div class="inv-layout">
      <div><h3>Pack <span style="font-family:var(--mono);font-size:8px;color:var(--muted);letter-spacing:.12em">${p.inventory.length}/30</span></h3>
        <div class="inv-grid">${slots}</div>
        <div class="detail-card">${detail}</div>
      </div>
      <div>
        <h3>Equipped</h3>
        <div class="equip-panel">${eq}</div>
        <div style="margin-top:20px;font-size:10.5px;line-height:1.7;color:#887e6e;border-top:1px solid rgba(255,255,255,.06);padding-top:12px">
          <div style="display:flex;justify-content:space-between"><span>Gold</span><b style="color:var(--gold)">◈ ${fmt(p.gold)}</b></div>
          <div style="display:flex;justify-content:space-between"><span>Ember Flask</span><b>${p.flask} / ${p.flaskMax}</b></div>
          <div style="display:flex;justify-content:space-between"><span>Lives</span><b>${p.lives} / 2</b></div>
          <div style="display:flex;justify-content:space-between"><span>Insight</span><b>${g.insight || 0}</b></div>
        </div>
      </div>
    </div>`;
  }

  itemDetailHTML(it, def) {
    const rar = RARITIES[def.rarity] || RARITIES.common;
    const classReq = def.classes ? `<div class="dc-meta" style="color:${CLASSES[it.classId] ? '' : ''}">${def.classes.map(c => CLASSES[c].name).join(' / ')}</div>` : '';
    const effects = effectLabels(def.effects || {});
    const canUse = def.type === 'consumable';
    const canEquip = ['weapon', 'armor', 'trinket'].includes(def.type);
    return `<div class="dc-name" style="color:${rar.color}">${esc(def.name)}</div>
      <div class="dc-meta">${rar.name} · ${def.type}${def.slot ? ' · ' + def.slot : ''}</div>
      ${classReq}
      ${def.stats ? `<div class="dc-stats">${itemStats(def.stats)}</div>` : ''}
      ${effects.length ? `<div class="dc-effects">${effects.map(e => '✦ ' + e).join('<br>')}</div>` : ''}
      ${def.cursed ? `<div class="dc-effects" style="color:#d4776a">☠ Cursed: ${esc(def.curse || 'It does not want to be removed.')}</div>` : ''}
      <div class="dc-flavor">${esc(def.desc || '')}${def.flavour ? '<br><br><i>' + esc(def.flavour) + '</i>' : ''}</div>
      <div class="dc-actions">
        ${canUse ? `<button class="mini-btn" data-use="${it.uid}">Use</button>` : ''}
        ${canEquip ? `<button class="mini-btn" data-equip="${it.uid}">Equip</button>` : ''}
        <button class="mini-btn" data-sell="${it.uid}">Sell ◈${Math.floor((def.value || 0) * .4)}</button>
        ${def.type !== 'quest' ? `<button class="mini-btn danger" data-drop="${it.uid}">Drop</button>` : ''}
      </div>`;
  }

  bindInventory() {
    const c = this.el.modalContent;
    c.querySelectorAll('.inv-slot[data-uid]').forEach(el => {
      el.addEventListener('click', () => { this.invSelected = Number(el.dataset.uid); this.renderModal(); });
      el.addEventListener('mouseenter', () => this.showItemTooltip(Number(el.dataset.uid)));
      el.addEventListener('mouseleave', () => this.hideTooltip());
    });
    c.querySelectorAll('.equip-slot[data-eq]').forEach(el => {
      el.addEventListener('click', () => this.game.unequip(el.dataset.eq));
      if (el.dataset.hover) {
        el.addEventListener('mouseenter', () => this.showItemTooltipById(el.dataset.hover));
        el.addEventListener('mouseleave', () => this.hideTooltip());
      }
    });
    c.querySelectorAll('[data-use]').forEach(b => b.addEventListener('click', () => this.game.useItem(Number(b.dataset.use))));
    c.querySelectorAll('[data-equip]').forEach(b => b.addEventListener('click', () => this.game.equipItem(Number(b.dataset.equip))));
    c.querySelectorAll('[data-sell]').forEach(b => b.addEventListener('click', () => this.game.sellItem(Number(b.dataset.sell))));
    c.querySelectorAll('[data-drop]').forEach(b => b.addEventListener('click', () => this.game.dropItem(Number(b.dataset.drop))));
  }

  handleModalClick(e) {
    if (this.modalTab === 'skills') {
      const node = e.target.closest('[data-skill]');
      if (node) this.game.learnSkill(node.dataset.skill);
    }
    if (this.modalTab === 'character') {
      const btn = e.target.closest('[data-attr]');
      if (btn) this.game.allocateAttr(btn.dataset.attr);
    }
    if (this.modalTab === 'shop') {
      const buy = e.target.closest('[data-buy]');
      if (buy) this.game.buyItem(buy.dataset.buy);
    }
  }

  characterHTML() {
    const g = this.game, p = g.player, s = g.stats;
    const attrs = [
      ['hp', 'Health', 'HP'], ['atk', 'Attack', 'ATK'], ['def', 'Defence', 'DEF'],
      ['agi', 'Agility', 'AGI'], ['int', 'Intelligence', 'INT'], ['luck', 'Luck', 'LUCK'],
    ];
    return `<div class="big-stats">
      <div class="big-stat"><span>Level</span><b>${p.level} <small style="font-size:9px;color:var(--muted)">/ 60</small></b></div>
      <div class="big-stat"><span>Experience</span><b>${fmt(p.xp)}<small style="font-size:8px;color:var(--muted)"> / ${fmt(p.xpNext)}</small></b></div>
      <div class="big-stat"><span>Attack</span><b>${Math.round(s.attack)}</b></div>
      <div class="big-stat"><span>Defence</span><b>${Math.round(s.defense)}</b></div>
    </div>
    <div class="attr-points">ATTRIBUTE POINTS: ${p.attrPoints} <span style="color:var(--muted);margin-left:12px">Each point is permanent for this life.</span></div>
    <div class="stat-grid">
      ${attrs.map(([k, label]) => `<div class="stat-row"><span>${label} <small style="color:var(--muted);font-size:8px">${k.toUpperCase()}</small></span><span><b>${Math.round(s.attrs[k])}</b> ${p.attrPoints > 0 ? `<button class="plus" data-attr="${k}">+</button>` : ''}</span></div>`).join('')}
    </div>
    <h4>Derived</h4>
    <div class="stat-grid">
      <div class="stat-row"><span>Max Health</span><b>${Math.round(s.maxHp)}</b></div>
      <div class="stat-row"><span>Max Mana</span><b>${Math.round(s.maxMp)}</b></div>
      <div class="stat-row"><span>Critical Chance</span><b>${Math.round(s.crit * 100)}%</b></div>
      <div class="stat-row"><span>Critical Damage</span><b>${Math.round(s.critMult * 100)}%</b></div>
      <div class="stat-row"><span>Dodge</span><b>${Math.round(s.dodge * 100)}%</b></div>
      <div class="stat-row"><span>Damage Reduction</span><b>${Math.round(s.dmgReduce * 100)}%</b></div>
      <div class="stat-row"><span>Lifesteal</span><b>${Math.round(s.lifesteal * 100)}%</b></div>
      <div class="stat-row"><span>Cooldown Reduction</span><b>${Math.round(s.cdr * 100)}%</b></div>
    </div>
    <h4>Oath</h4>
    <div class="chronicle"><p>${esc(CLASSES[p.classId].lore)}</p><p class="quote">${esc(CLASSES[p.classId].story)}</p></div>`;
  }

  skillsHTML() {
    const g = this.game, p = g.player, cls = CLASSES[p.classId], tree = SKILL_TREES[p.classId];
    const abilityCards = cls.abilities.map((id, i) => {
      const a = ABILITIES[id];
      const unlocked = p.level >= a.level;
      return `<div class="skill-node ${unlocked ? 'owned' : 'locked'}" style="margin:0">
        <div class="sn-icon">${a.icon}</div>
        <div><div class="sn-name">${a.name} ${unlocked ? '' : `<span style="color:#8f6659;font-size:9px">(Level ${a.level})</span>`}</div>
        <div class="sn-desc">${esc(a.desc)} <span style="color:#6f89b5">${a.cost} mana · ${a.cd}s</span></div></div>
        <span class="sn-owned">${i + 1}</span>
      </div>`;
    }).join('');
    const branches = tree.branches.map((br, bi) => {
      const nodes = tree.nodes.filter(n => n.branch === bi).map(n => {
        const owned = !!p.skillRanks[n.id];
        const reqOk = !n.req || p.skillRanks[n.req];
        const can = !owned && reqOk && p.skillPoints > 0 && p.level >= n.level;
        return `<div class="skill-node ${owned ? 'owned' : can ? 'available' : 'locked'}" data-skill="${n.id}">
          <div class="sn-icon">${n.icon}</div>
          <div><div class="sn-name">${n.name}</div><div class="sn-desc">${esc(n.desc)}</div></div>
          ${!owned && !reqOk ? `<span class="sn-req">REQUIRES ${tree.nodes.find(r => r.id === n.req)?.name || ''}</span>` : ''}
          ${!owned && p.level < n.level ? `<span class="sn-req">LV ${n.level}</span>` : ''}
          ${owned ? `<span class="sn-owned">LEARNED</span>` : ''}
        </div>`;
      }).join('');
      return `<div class="tree-branch"><div class="branch-head"><span class="bi">${br.icon}</span><div><b>${br.name}</b><small>${br.desc}</small></div></div>${nodes}</div>`;
    }).join('');
    return `<div class="skill-top"><div><h3>${cls.name} Vows</h3><div style="font-size:10px;color:#887e6e">Abilities unlock with level. Vow points are earned every level and cannot be refunded.</div></div>
      <div class="skill-points">VOW POINTS: ${p.skillPoints}</div></div>
      <h4>Abilities</h4><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">${abilityCards}</div>
      <h4>Vow Tree</h4><div class="tree-grid">${branches}</div>`;
  }

  questsHTML() {
    const g = this.game;
    const order = Object.entries(g.quests).sort((a, b) => (a[1].state === 'done' ? 1 : 0) - (b[1].state === 'done' ? 1 : 0));
    if (!order.length) return `<div class="chronicle"><p style="color:#807666">No quests yet. Speak to Mara at the Last Lantern.</p></div>`;
    return `<div class="quest-list">${order.map(([id, q]) => {
      const def = QUESTS[id]; if (!def) return '';
      const done = q.state === 'done';
      return `<div class="quest-entry ${def.type} ${done ? 'done' : ''}">
        <h4>${esc(def.name)} <span>${done ? 'COMPLETE' : def.type.toUpperCase()}</span></h4>
        <p>${esc(def.summary)}</p>
        ${(q.objectives || []).map(o => `<div class="quest-obj ${o.done ? 'done' : ''}"><span class="qmark"></span>${esc(o.text)}</div>`).join('')}
        ${def.reward ? `<div class="quest-reward">REWARD · ${def.reward.xp ? def.reward.xp + ' XP ' : ''}${def.reward.gold ? '◈' + def.reward.gold : ''}${def.reward.item ? ' · ' + ITEMS[def.reward.item]?.name : ''}${def.reward.flask ? ' · +1 Flask' : ''}</div>` : ''}
      </div>`;
    }).join('')}</div>`;
  }

  mapHTML() {
    const g = this.game;
    return `<div class="world-map-wrap">
      <canvas id="world-map" width="720" height="405"></canvas>
      <div>
        <h3>${esc(g.zone.name)}</h3>
        <p style="font-size:10.5px;line-height:1.6;color:#918674">${esc(g.zone.subtitle)}</p>
        <div class="map-legend" style="margin-top:16px">
          <div><b style="color:#e8c987">●</b> Shrine / safe light</div>
          <div><b style="color:#5ba7e8">●</b> Passage</div>
          <div><b style="color:#e7a94e">●</b> Quest object</div>
          <div><b style="color:#b174e8">●</b> Secret cache</div>
          <div><b style="color:#f05a6f">●</b> Boss / calamity</div>
          <div><b style="color:#67c985">●</b> NPC</div>
        </div>
        <p style="font-size:9.5px;line-height:1.6;color:#6e655a;margin-top:18px">The map only shows what you have seen. The Abyss does not appreciate being measured.</p>
      </div>
    </div>`;
  }

  drawBigMap() {
    const g = this.game; if (!g.zone) return;
    const cvs = $('world-map'); if (!cvs) return;
    const ctx = cvs.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#050409'; ctx.fillRect(0, 0, cvs.width, cvs.height);
    const z = g.zone;
    const scale = Math.min(cvs.width / (z.w * TS), cvs.height / (z.h * TS));
    const ox = (cvs.width - z.w * TS * scale) / 2, oy = (cvs.height - z.h * TS * scale) / 2;
    ctx.save(); ctx.translate(ox, oy); ctx.scale(scale, scale);
    ctx.drawImage(z.base, 0, 0);
    ctx.fillStyle = 'rgba(4,4,10,.48)'; ctx.fillRect(0, 0, z.w * TS, z.h * TS);
    for (const m of g.getMapMarks(true)) {
      ctx.fillStyle = m.color; ctx.beginPath(); ctx.arc(m.x * TS + 8, m.y * TS + 8, 5, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.lineWidth = 1; ctx.stroke();
    }
    ctx.fillStyle = '#fff4d0'; ctx.beginPath(); ctx.arc(g.player.x, g.player.y, 6, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,240,190,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(g.player.x, g.player.y, 11, 0, 7); ctx.stroke();
    ctx.restore();
  }

  bestiaryHTML() {
    const g = this.game;
    const list = Object.values(ENEMIES).sort((a, b) => a.level - b.level || a.name.localeCompare(b.name));
    return `<div style="margin-bottom:12px;font-size:10px;color:#807666">${Object.keys(g.bestiary).length} / ${list.length} creatures recorded. Weaknesses are only revealed after a kill.</div>
      <div class="bestiary-grid">${list.map(e => {
        const b = g.bestiary[e.id];
        const tier = TIERS[e.tier];
        if (!b) return `<div class="beast-card unknown"><h4>???</h4><div class="bc-meta">Unrecorded</div></div>`;
        return `<div class="beast-card">
          <h4 style="color:${tier.color}">${esc(e.name)}</h4>
          <div class="bc-meta">LV ${e.level} · ${tier.name}${b.kills ? ' · ' + b.kills + ' slain' : ''}</div>
          <div class="bc-tags"><b>Weak:</b> ${b.kills ? RESIST_LABEL(e.weak) : 'unknown'}<br><b>Resists:</b> ${b.kills ? RESIST_LABEL(e.resist) : 'unknown'}<br><b>Attacks:</b> ${e.patterns.join(', ')}</div>
          <div class="bc-lore">${b.kills ? esc(e.lore) : 'Kill it to learn what it was.'}</div>
        </div>`;
      }).join('')}</div>`;
  }

  journalHTML() {
    const g = this.game;
    const choices = [];
    if (g.flags.el_choice_burn) choices.push('You burned the plague house. Elowen called it mercy. Corin never did.');
    if (g.flags.el_choice_save) choices.push('You entered the plague house and saved what could be saved. It was not much.');
    if (g.flags.ritual_accepted) choices.push('You let Elyra open your third eye. You cannot remember what she took.');
    if (g.flags.ritual_refused) choices.push('You refused the Seeress. You faced the Bride with both eyes open.');
    if (g.flags.king_freed) choices.push('You freed the Forgotten King. Somewhere, a dead man is walking.');
    if (g.flags.king_bargain) choices.push('You bargained with the Forgotten King. He gave you the crown and a warning.');
    if (g.flags.king_fight) choices.push('You took the Sun Sigil from the King\'s corpse.');
    if (g.flags.altar_name) choices.push('You fed your true name to the cathedral. The surface still welcomed you.');
    if (g.flags.altar_memory) choices.push('You fed a cherished memory to the cathedral. You cannot remember whose face it was.');
    if (g.flags.scribe_sacrificed) choices.push('You fed the Scribe\'s name to the cathedral. Somewhere, a pen has stopped.');
    if (g.flags.escaped_abyss) choices.push('You escaped the first floor of the Abyss. Both Ember Lives were restored.');
    const ach = Object.values(ACHIEVEMENTS);
    const done = ach.filter(a => g.achievements[a.id]).length;
    return `<div class="journal-cols">
      <div>
        <h3>The Chronicle</h3>
        <div class="chronicle">${choices.length ? choices.map(c => `<p>${esc(c)}</p>`).join('') : '<p>Nothing has been written yet. That is its own kind of mercy.</p>'}
        <p class="quote">“The Abyss is not a place. It is a mouth.”</p></div>
        <h4>Companions</h4>
        <div class="stat-grid">${Object.entries(g.relations).map(([k, v]) => `<div class="stat-row"><span>${k[0].toUpperCase() + k.slice(1)}</span><b style="color:${v > 0 ? '#89b98a' : v < 0 ? '#c9756a' : '#b7a88e'}">${v > 0 ? 'Trusts you' : v < 0 ? 'Resents you' : 'Neutral'} (${v})</b></div>`).join('')}</div>
      </div>
      <div>
        <h3>Achievements <span style="font-family:var(--mono);font-size:8px;color:var(--muted)">${done}/${ach.length}</span></h3>
        <div class="ach-grid">${ach.map(a => `<div class="ach ${g.achievements[a.id] ? 'done' : ''}"><span class="ai">${a.icon}</span><div><b>${esc(a.name)}</b><span>${esc(a.desc)}</span></div></div>`).join('')}</div>
        <p style="font-family:var(--mono);font-size:8px;line-height:1.7;color:#774f4a;margin-top:18px">All achievements exist only for this life. Death in the Abyss erases them without a trace.</p>
      </div>
    </div>`;
  }

  shopHTML() {
    const g = this.game;
    if (!g.shop) return '';
    return `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
      <div style="font-size:10.5px;color:#918674">${esc(g.shop.flavor || '')}</div>
      <div style="font-family:var(--mono);font-size:12px;color:var(--gold)">◈ ${fmt(g.player.gold)}</div>
    </div>
    <div style="display:flex;flex-direction:column;gap:6px">${g.shop.items.map(it => {
      const def = ITEMS[it.id];
      const rar = RARITIES[def.rarity];
      return `<div style="display:flex;align-items:center;gap:12px;padding:9px 12px;background:rgba(0,0,0,.23);border:1px solid rgba(255,255,255,.05)">
        <div style="font-size:20px">${def.icon}</div>
        <div style="flex:1"><div style="color:${rar.color};font-size:12px">${esc(def.name)}</div><div style="font-size:9px;color:#807666">${esc(def.desc || def.flavour || '')}</div></div>
        <div style="font-family:var(--mono);font-size:10px;color:${g.player.gold >= it.price ? 'var(--gold)' : '#a1534b'}">◈ ${it.price}</div>
        <button class="mini-btn" data-buy="${it.id}" ${g.player.gold < it.price || it.stock === 0 ? 'disabled style="opacity:.35"' : ''}>${it.stock === 0 ? 'SOLD OUT' : 'BUY'}</button>
      </div>`;
    }).join('')}</div>`;
  }

  bindShop() {
    this.el.modalContent.querySelectorAll('[data-buy]').forEach(b => b.addEventListener('click', () => this.game.buyItem(b.dataset.buy)));
  }

  showItemTooltip(uid) {
    const it = this.game.player.inventory.find(i => i.uid === uid);
    if (!it) return;
    this.showItemTooltipById(it.id);
  }

  showItemTooltipById(id) {
    const def = ITEMS[id]; if (!def) return;
    const rar = RARITIES[def.rarity] || RARITIES.common;
    const effects = effectLabels(def.effects || {});
    this.el.tooltip.innerHTML = `<div class="tt-name" style="color:${rar.color}">${esc(def.name)}</div>
      <div class="tt-type">${rar.name} · ${def.type}</div>
      ${def.stats ? `<div class="tt-stat">${itemStats(def.stats)}</div>` : ''}
      ${effects.length ? `<div class="tt-effect">${effects.map(e => '✦ ' + e).join('<br>')}</div>` : ''}
      ${def.cursed ? `<div class="tt-curse">☠ ${esc(def.curse || 'Cursed.')}</div>` : ''}
      <div class="tt-desc">${esc(def.desc || '')}</div>`;
    this.el.tooltip.classList.remove('hidden');
  }

  hideTooltip() { this.el.tooltip.classList.add('hidden'); this.el.tooltip.innerHTML = ''; }

  // ---------------------------------------------------------- screens
  showDeath(data) {
    this.game.ui.showHUD();
    this.el.death.classList.remove('hidden');
    this.el.death.classList.toggle('purge', !!data.purge);
    this.el.deathEyebrow.textContent = data.eyebrow || 'THE EMBER FADES';
    this.el.deathTitle.textContent = data.title || 'YOU DIED';
    this.el.deathTitle.classList.toggle('abyss', !!data.purge);
    this.el.deathText.textContent = data.text || '';
    this.el.deathStats.innerHTML = (data.stats || []).map(s => `<div>${esc(s)}</div>`).join('');
    this.el.deathBtn.textContent = data.button || 'RISE AT THE LANTERN';
    this.el.deathBtn.dataset.mode = data.mode || 'respawn';
  }

  hideDeath() { this.el.death.classList.add('hidden'); this.el.death.classList.remove('purge'); }

  showEnding(data) {
    this.hideHUD();
    this.el.death.classList.add('hidden');
    this.el.ending.classList.remove('hidden');
    this.el.endingSubtitle.textContent = data.subtitle || 'ENDING';
    this.el.endingTitle.textContent = data.title;
    this.el.endingTitle.style.color = data.color || '#eadbc0';
    this.el.endingText.innerHTML = data.text.map(p => `<p>${esc(p)}</p>`).join('');
    this.el.endingSummary.innerHTML = data.summary || '';
    this.el.endingBtn.textContent = 'RETURN TO TITLE';
  }

  hideEnding() { this.el.ending.classList.add('hidden'); }

  showPause() {
    const g = this.game;
    this.el.pause.classList.remove('hidden');
    this.el.pauseStats.innerHTML = `LEVEL ${g.player.level} · ${CLASSES[g.player.classId].name.toUpperCase()}<br>${esc(g.zone.name)}<br>LIVES ${g.player.lives}/2 · FLASK ${g.player.flask}/${g.player.flaskMax}<br>GOLD ◈${fmt(g.player.gold)} · INSIGHT ${g.insight}`;
  }
  hidePause() { this.el.pause.classList.add('hidden'); }

  fade(to, duration = 400) {
    this.el.fade.style.transition = `opacity ${duration}ms ease`;
    this.el.fade.style.opacity = to;
  }

  flash(color = '#fff', alpha = .4) {
    this.el.flash.style.background = color;
    this.el.flash.style.transition = 'none';
    this.el.flash.style.opacity = alpha;
    requestAnimationFrame(() => {
      this.el.flash.style.transition = 'opacity .18s ease';
      this.el.flash.style.opacity = 0;
    });
  }
}
