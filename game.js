(() => {
  const $ = (id) => document.getElementById(id);
  const track = $('beatTrack');
  const cells = [];
  for (let i = 0; i < 8; i++) {
    const cell = document.createElement('div');
    cell.className = 'beat-cell';
    cell.innerHTML = `<span class="beat-index">0${i + 1}</span><span class="hit-mark"></span>`;
    track.appendChild(cell);
    cells.push(cell);
  }

  const ui = {
    pad: $('tapPad'), padKicker: $('padKicker'), padMain: $('padMain'),
    phase: $('phaseLabel'), round: $('roundLabel'), caption: $('sequenceCaption'),
    message: $('stageMessage'), orb: $('beatOrb'), orbWord: $('orbWord'),
    score: $('scoreValue'), streak: $('streakValue'), best: $('bestScore'),
    tempo: $('tempoLabel'), countdown: $('countdown'), soundToggle: $('soundToggle'),
    soundLabel: $('soundLabel'), toast: $('toast')
  };

  const state = {
    phase: 'ready', round: 1, score: 0, streak: 0, best: 0,
    pattern: [], tempo: 96, stepMs: 60000 / 96, inputStart: 0,
    results: [], soundOn: true, audio: null, timers: [], toastTimer: null
  };

  try { state.best = Number(localStorage.getItem('echoBeatBest')) || 0; } catch (_) {}
  ui.best.textContent = String(state.best).padStart(4, '0');

  function updateScore() {
    ui.score.textContent = String(state.score).padStart(4, '0');
    ui.streak.textContent = String(state.streak);
  }

  function clearTimers() {
    state.timers.forEach(clearTimeout);
    state.timers = [];
  }

  function later(fn, delay) {
    const id = setTimeout(fn, delay);
    state.timers.push(id);
    return id;
  }

  function ensureAudio() {
    if (!state.soundOn) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!state.audio) state.audio = new AudioContext();
    if (state.audio.state === 'suspended') state.audio.resume();
  }

  function tone(frequency, duration, type = 'sine', volume = 0.06, endFrequency = null) {
    if (!state.soundOn) return;
    ensureAudio();
    if (!state.audio) return;
    const ctx = state.audio;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);
    if (endFrequency) osc.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + .015);
  }

  function soundBeat(index, isHit) {
    if (isHit) {
      tone(index % 2 ? 520 : 660, .19, 'sine', .085, 350);
      tone(112, .11, 'triangle', .05, 55);
    } else {
      tone(index % 4 === 0 ? 190 : 145, .045, 'sine', .022, 90);
    }
  }

  function soundTap() { tone(490, .11, 'triangle', .06, 260); }
  function soundGood() { tone(740, .13, 'sine', .055, 980); }
  function soundBad() { tone(180, .17, 'triangle', .045, 120); }

  function showToast(text) {
    ui.toast.textContent = text;
    ui.toast.classList.add('show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => ui.toast.classList.remove('show'), 1500);
  }

  function pulseOrb(kind = '') {
    ui.orb.classList.remove('pulse', 'good', 'miss');
    void ui.orb.offsetWidth;
    ui.orb.classList.add('pulse');
    if (kind) ui.orb.classList.add(kind);
    later(() => ui.orb.classList.remove('pulse', 'good', 'miss'), 230);
  }

  function makePattern() {
    const density = Math.min(5, 3 + Math.floor((state.round - 1) / 2));
    const pattern = new Set([0]);
    while (pattern.size < density) {
      const slot = 1 + Math.floor(Math.random() * 7);
      pattern.add(slot);
    }
    state.pattern = [...pattern].sort((a, b) => a - b);
    state.results = Array(8).fill(null);
  }

  function drawPattern() {
    cells.forEach((cell, index) => {
      cell.classList.remove('current', 'hit-correct', 'hit-wrong', 'has-hit');
      if (state.pattern.includes(index)) cell.classList.add('has-hit');
    });
  }

  function resetTrackResults() {
    cells.forEach(cell => cell.classList.remove('hit-correct', 'hit-wrong', 'current'));
    state.results = Array(8).fill(null);
  }

  function beginRound() {
    clearTimers();
    state.phase = 'demo';
    state.tempo = Math.min(120, 96 + Math.floor((state.round - 1) / 2) * 3);
    state.stepMs = 60000 / state.tempo;
    makePattern();
    drawPattern();
    ui.round.textContent = `ROUND ${String(state.round).padStart(2, '0')} · WATCH CLOSE`;
    ui.phase.textContent = 'WATCH THE RHYTHM';
    ui.tempo.textContent = `${state.tempo} BPM`;
    ui.caption.textContent = '8 BEATS · WATCH THE GLOW';
    ui.message.textContent = 'Listen closely. Your turn is coming.';
    ui.orbWord.textContent = 'LISTEN';
    ui.padKicker.textContent = 'PATTERN IN PROGRESS';
    ui.padMain.innerHTML = 'WATCH & LISTEN <span class="pad-arrow">◉</span>';
    ui.pad.classList.remove('pressed');
    resetTrackResults();

    const lead = 430;
    later(() => {
      if (state.phase !== 'demo') return;
      for (let i = 0; i < 8; i++) {
        later(() => {
          if (state.phase !== 'demo') return;
          cells.forEach(cell => cell.classList.remove('current'));
          cells[i].classList.add('current');
          const hit = state.pattern.includes(i);
          soundBeat(i, hit);
          pulseOrb(hit ? 'good' : '');
          ui.orbWord.textContent = hit ? 'THUMP' : 'TICK';
          ui.message.textContent = hit ? 'Catch that beat…' : 'Stay in the groove…';
        }, i * state.stepMs);
      }
      later(startInput, 8 * state.stepMs + 160);
    }, lead);
  }

  function startInput() {
    if (state.phase !== 'demo') return;
    state.phase = 'input';
    resetTrackResults();
    cells.forEach(cell => cell.classList.remove('has-hit'));
    ui.phase.textContent = 'YOUR TURN';
    ui.caption.textContent = '8 BEATS · PLAY FROM MEMORY';
    ui.message.textContent = 'Match the glow. Find your flow.';
    ui.orbWord.textContent = 'ECHO';
    ui.padKicker.textContent = 'YOUR TURN · FOLLOW THE MAP';
    ui.padMain.innerHTML = 'TAP THE RHYTHM <span class="pad-arrow">↗</span>';
    ui.orb.classList.remove('good', 'miss');
    state.inputStart = performance.now() + 260;
    later(() => {
      if (state.phase !== 'input') return;
      ui.message.textContent = 'Ready… here we go.';
      for (let i = 0; i < 8; i++) {
        later(() => {
          if (state.phase !== 'input') return;
          cells.forEach(cell => cell.classList.remove('current'));
          cells[i].classList.add('current');
          soundBeat(i, false);
          pulseOrb();
          ui.orbWord.textContent = String(i + 1).padStart(2, '0');
          if (i === 7) ui.message.textContent = 'Last beat. Make it count!';
        }, i * state.stepMs);
      }
      later(finishRound, 8 * state.stepMs + 140);
    }, 260);
  }

  function recordTap() {
    if (state.phase === 'ready') {
      ensureAudio();
      beginRound();
      return;
    }
    if (state.phase !== 'input') return;
    const now = performance.now();
    const relative = now - state.inputStart;
    if (relative < -state.stepMs * .25 || relative > state.stepMs * 8 + state.stepMs * .4) return;
    const slot = Math.round(relative / state.stepMs);
    if (slot < 0 || slot > 7) return;
    const offset = Math.abs(relative - slot * state.stepMs);
    if (offset > state.stepMs * .38) {
      soundBad();
      showToast('A little off the grid — keep going!');
      state.streak = 0;
      updateScore();
      return;
    }

    soundTap();
    ui.pad.classList.add('pressed');
    later(() => ui.pad.classList.remove('pressed'), 100);
    if (state.results[slot] !== null) {
      showToast('One tap per beat — stay with it!');
      return;
    }

    const expected = state.pattern.includes(slot);
    state.results[slot] = { expected, offset };
    if (expected) {
      const ratio = offset / (state.stepMs * .38);
      const points = ratio < .16 ? 100 : ratio < .42 ? 80 : 55;
      state.streak++;
      state.score += points + (state.streak > 1 ? Math.min(25, state.streak * 2) : 0);
      cells[slot].classList.add('hit-correct');
      pulseOrb('good');
      soundGood();
      ui.message.textContent = state.streak > 2 ? `${state.streak} in a row! You're locked in.` : 'Nice one. Keep that feeling.';
      showToast(ratio < .16 ? 'Nailed it! +100' : `On beat! +${points}`);
    } else {
      state.streak = 0;
      cells[slot].classList.add('hit-wrong');
      pulseOrb('miss');
      soundBad();
      ui.message.textContent = 'No hit there — reset and ride on.';
      showToast('No hit on that beat. Keep going!');
    }
    updateScore();
  }

  function finishRound() {
    if (state.phase !== 'input') return;
    state.phase = 'result';
    cells.forEach(cell => cell.classList.remove('current'));
    let correct = 0;
    let misses = 0;
    state.pattern.forEach(slot => {
      if (state.results[slot]?.expected) correct++;
      else misses++;
    });
    const wrong = state.results.filter((result, slot) => result && !state.pattern.includes(slot)).length;
    const accuracy = Math.round((correct / state.pattern.length) * 100);
    if (state.streak > 0) state.streak = Math.max(0, state.streak - misses);
    if (accuracy === 100 && wrong === 0) {
      state.score += 150;
      ui.orbWord.textContent = 'PERFECT';
      ui.message.textContent = 'A perfect echo. You are the beat.';
      ui.phase.textContent = 'PERFECT ROUND';
      ui.padKicker.textContent = 'FLAWLESS · BONUS +150';
      ui.padMain.innerHTML = 'THAT WAS CLEAN <span class="pad-arrow">✦</span>';
      tone(660, .22, 'sine', .06, 990);
    } else {
      ui.orbWord.textContent = accuracy >= 60 ? 'NICE' : 'AGAIN';
      ui.message.textContent = `${correct} of ${state.pattern.length} hits · ${accuracy}% accuracy${wrong ? ` · ${wrong} extra` : ''}`;
      ui.phase.textContent = accuracy >= 60 ? 'GROOVE FOUND' : 'KEEP PRACTICING';
      ui.padKicker.textContent = accuracy >= 60 ? `SOLID ECHO · ${accuracy}% ACCURACY` : `${accuracy}% ACCURACY · YOU'VE GOT THIS`;
      ui.padMain.innerHTML = 'NEXT ROUND <span class="pad-arrow">↗</span>';
    }
    updateScore();
    if (state.score > state.best) {
      state.best = state.score;
      ui.best.textContent = String(state.best).padStart(4, '0');
      try { localStorage.setItem('echoBeatBest', String(state.best)); } catch (_) {}
    }
    ui.round.textContent = `ROUND ${String(state.round).padStart(2, '0')} · ${correct}/${state.pattern.length} HITS`;
    later(() => {
      state.round++;
      beginRound();
    }, 2200);
  }

  ui.pad.addEventListener('click', recordTap);
  window.addEventListener('keydown', (event) => {
    if (event.code === 'Space' || event.code === 'Enter') {
      event.preventDefault();
      if (event.repeat) return;
      recordTap();
    } else if (event.key.toLowerCase() === 'm') {
      toggleSound();
    }
  });

  function toggleSound() {
    state.soundOn = !state.soundOn;
    document.body.classList.toggle('is-muted', !state.soundOn);
    ui.soundLabel.textContent = state.soundOn ? 'SOUND ON' : 'SOUND OFF';
    ui.soundToggle.setAttribute('aria-label', state.soundOn ? 'Mute sound' : 'Turn sound on');
    if (state.soundOn) ensureAudio();
  }
  ui.soundToggle.addEventListener('click', toggleSound);

  updateScore();
})();
