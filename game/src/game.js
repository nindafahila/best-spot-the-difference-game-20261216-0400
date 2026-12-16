// game.js — Twin Tides state and rules: the timer, score and combo, hints,
// wrong-click penalties, the keyboard lens, and drawing the found-rings
// over both pictures. Scenes themselves live in scenes.js.
import { LEVELS, PANEL_W, PANEL_H } from './scenes.js';
import { soundFound, soundWrong, soundHint, soundClear, soundTick, toggleMute } from './audio.js';

const $ = (id) => document.getElementById(id);
const els = {
  sceneName: $('scene-name'), remain: $('remain-count'), timeFill: $('time-fill'),
  timeText: $('time-text'), score: $('score-text'), combo: $('combo-text'),
  pips: $('found-pips'), message: $('message'), dots: $('level-dots'),
  hintBtn: $('hint-btn'), hintCount: $('hint-count'), pauseBtn: $('pause-btn'),
  soundBtn: $('sound-btn'), overlay: $('overlay'), cardTitle: $('card-title'),
  cardBody: $('card-body'), cardStars: $('card-stars'), cardBtn: $('card-btn'),
  panels: $('panels'),
};
const canvases = [$('panel-a'), $('panel-b')];
const contexts = canvases.map((c) => c.getContext('2d'));

export const state = {
  levelIndex: 0, found: new Set(), hintsLeft: 3, hintId: null, hintUntil: 0,
  score: 0, combo: 0, mistakes: 0, secondsLeft: 0, secondsTotal: 0,
  running: false, paused: false, finished: false,
  lens: { x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  ripples: [], lastTickSecond: -1, starsTotal: 0,
};

function level() { return LEVELS[state.levelIndex]; }
function remaining() { return level().diffs.length - state.found.size; }

export function startLevel(index, keepScore = true) {
  state.levelIndex = index;
  state.found = new Set();
  state.hintsLeft = 3;
  state.hintId = null;
  state.combo = 0;
  state.mistakes = 0;
  state.secondsTotal = level().seconds;
  state.secondsLeft = level().seconds;
  state.running = true;
  state.paused = false;
  state.finished = false;
  state.ripples = [];
  if (!keepScore) { state.score = 0; state.starsTotal = 0; }
  els.sceneName.textContent = level().name;
  els.overlay.hidden = true;
  say(level().intro);
  buildDots();
  updateHud();
  draw();
}

function buildDots() {
  els.dots.innerHTML = '';
  LEVELS.forEach((lv, i) => {
    const li = document.createElement('li');
    li.textContent = String(i + 1);
    li.title = lv.name;
    if (i < state.levelIndex) li.className = 'done';
    if (i === state.levelIndex) li.className = 'now';
    els.dots.appendChild(li);
  });
}

function say(text) { els.message.textContent = text; }

function formatTime(s) {
  const whole = Math.max(0, Math.ceil(s));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

export function updateHud() {
  els.remain.textContent = String(remaining());
  els.timeText.textContent = formatTime(state.secondsLeft);
  const frac = state.secondsTotal ? state.secondsLeft / state.secondsTotal : 0;
  els.timeFill.style.width = `${Math.max(0, Math.min(1, frac)) * 100}%`;
  els.timeFill.className = state.secondsLeft <= 20 && state.running ? 'low' : '';
  els.score.textContent = String(state.score);
  els.combo.textContent = state.combo >= 2 ? `combo ×${state.combo}` : '';
  els.pips.textContent = level().diffs.map((d) => (state.found.has(d.id) ? '●' : '○')).join('');
  els.hintCount.textContent = String(state.hintsLeft);
  els.hintBtn.disabled = state.hintsLeft <= 0 || !state.running || state.paused;
  els.pauseBtn.textContent = state.paused ? 'Resume (P)' : 'Pause (P)';
}

// ------------------------------------------------------------ drawing
function drawRing(ctx, diff, now) {
  const pulse = 1 + Math.sin(now / 260) * 0.05;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, diff.r * pulse, 0, Math.PI * 2);
  ctx.strokeStyle = '#e4572e'; ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, diff.r * pulse + 4, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(253,246,223,.9)'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath();
  ctx.arc(diff.x + diff.r * 0.72, diff.y - diff.r * 0.72, 11, 0, Math.PI * 2);
  ctx.fillStyle = '#37b58a'; ctx.fill();
  ctx.strokeStyle = '#fdf6df'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(diff.x + diff.r * 0.72 - 5, diff.y - diff.r * 0.72);
  ctx.lineTo(diff.x + diff.r * 0.72 - 1.5, diff.y - diff.r * 0.72 + 4);
  ctx.lineTo(diff.x + diff.r * 0.72 + 5.5, diff.y - diff.r * 0.72 - 4.5);
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.stroke();
}

function drawHintRing(ctx, diff, now) {
  const phase = (now % 900) / 900;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, 26 + phase * 46, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(242,179,61,${0.95 - phase * 0.8})`;
  ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, 30, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(242,179,61,.85)';
  ctx.setLineDash([8, 7]); ctx.lineWidth = 3; ctx.stroke(); ctx.setLineDash([]);
}

function drawLens(ctx) {
  const { x, y } = state.lens;
  ctx.beginPath(); ctx.arc(x, y, 30, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(253,246,223,.95)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, 34, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(20,32,46,.55)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 42, y); ctx.lineTo(x - 18, y);
  ctx.moveTo(x + 18, y); ctx.lineTo(x + 42, y);
  ctx.moveTo(x, y - 42); ctx.lineTo(x, y - 18);
  ctx.moveTo(x, y + 18); ctx.lineTo(x, y + 42);
  ctx.strokeStyle = 'rgba(253,246,223,.8)'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2);
  ctx.fillStyle = '#e4572e'; ctx.fill();
}

export function draw(now = performance.now()) {
  const lv = level();
  contexts.forEach((ctx, side) => {
    ctx.clearRect(0, 0, PANEL_W, PANEL_H);
    lv.paint(ctx, (id) => side === 1);
    for (const diff of lv.diffs) {
      if (state.found.has(diff.id)) drawRing(ctx, diff, now);
    }
    if (state.hintId && now < state.hintUntil) {
      const diff = lv.diffs.find((d) => d.id === state.hintId);
      if (diff) drawHintRing(ctx, diff, now);
    }
    for (const ripple of state.ripples) {
      const age = (now - ripple.at) / 550;
      if (age < 0 || age > 1) continue;
      ctx.beginPath();
      ctx.arc(ripple.x, ripple.y, 8 + age * 30, 0, Math.PI * 2);
      ctx.strokeStyle = ripple.good
        ? `rgba(55,181,138,${1 - age})` : `rgba(217,58,43,${1 - age})`;
      ctx.lineWidth = 4; ctx.stroke();
      if (!ripple.good) {
        ctx.beginPath();
        ctx.moveTo(ripple.x - 9, ripple.y - 9); ctx.lineTo(ripple.x + 9, ripple.y + 9);
        ctx.moveTo(ripple.x + 9, ripple.y - 9); ctx.lineTo(ripple.x - 9, ripple.y + 9);
        ctx.strokeStyle = `rgba(217,58,43,${1 - age})`; ctx.lineWidth = 4; ctx.stroke();
      }
    }
    if (state.lens.visible && state.running && !state.paused) drawLens(ctx);
    if (state.paused) {
      ctx.fillStyle = 'rgba(10,23,34,.55)';
      ctx.fillRect(0, 0, PANEL_W, PANEL_H);
    }
  });
}

// -------------------------------------------------------------- rules
export function tryMark(x, y) {
  if (!state.running || state.paused || state.finished) return;
  const unfound = level().diffs.filter((d) => !state.found.has(d.id));
  let best = null, bestDist = Infinity;
  for (const diff of unfound) {
    const dist = Math.hypot(diff.x - x, diff.y - y);
    if (dist <= Math.max(diff.r, 26) && dist < bestDist) { best = diff; bestDist = dist; }
  }
  const now = performance.now();
  if (best) {
    state.found.add(best.id);
    state.combo += 1;
    const gained = 100 + (state.combo - 1) * 25;
    state.score += gained;
    if (state.hintId === best.id) state.hintId = null;
    state.ripples.push({ x: best.x, y: best.y, at: now, good: true });
    soundFound(state.combo);
    say(`${best.what}. +${gained} — ${remaining()} to go.`);
    if (remaining() === 0) { updateHud(); draw(); clearLevel(); return; }
  } else {
    state.combo = 0;
    state.mistakes += 1;
    state.secondsLeft = Math.max(0, state.secondsLeft - 5);
    state.ripples.push({ x, y, at: now, good: false });
    soundWrong();
    els.panels.classList.remove('shake');
    void els.panels.offsetWidth;
    els.panels.classList.add('shake');
    say('Not a difference — 5 seconds gone. Look for colour, count and missing things.');
    if (state.secondsLeft <= 0) { updateHud(); draw(); timeUp(); return; }
  }
  updateHud();
  draw();
}

export function useHint() {
  if (!state.running || state.paused || state.hintsLeft <= 0) return;
  const unfound = level().diffs.filter((d) => !state.found.has(d.id));
  if (!unfound.length) return;
  const diff = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.hintId = diff.id;
  state.hintUntil = performance.now() + 2600;
  state.score = Math.max(0, state.score - 40);
  soundHint();
  say('The golden ring is hiding a difference. −40 points.');
  updateHud();
  draw();
}

function starsForLevel() {
  if (state.mistakes === 0 && state.hintsLeft === 3) return 3;
  if (state.mistakes <= 3) return 2;
  return 1;
}

function showCard(title, body, stars, buttonText, onClick) {
  els.cardTitle.textContent = title;
  els.cardBody.innerHTML = body;
  els.cardStars.textContent = stars ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '';
  els.cardBtn.textContent = buttonText;
  els.cardBtn.onclick = onClick;
  els.overlay.hidden = false;
}

function clearLevel() {
  state.running = false;
  state.finished = true;
  const timeBonus = Math.ceil(state.secondsLeft) * 2;
  state.score += timeBonus;
  const stars = starsForLevel();
  state.starsTotal += stars;
  soundClear();
  updateHud();
  const last = state.levelIndex >= LEVELS.length - 1;
  if (last) {
    showCard('Both tides matched!',
      `Every picture is whole again.<br>Final score <b>${state.score}</b> · ` +
      `${state.starsTotal} of ${LEVELS.length * 3} stars.`,
      stars, 'Play again', () => startLevel(0, false));
  } else {
    showCard(`${level().name.split('· ')[1]} cleared!`,
      `All ${level().diffs.length} differences found with ${formatTime(state.secondsLeft)} to spare ` +
      `(+${timeBonus} time bonus).<br>Score <b>${state.score}</b>.`,
      stars, `Next: ${LEVELS[state.levelIndex + 1].name.split('· ')[1]}`,
      () => startLevel(state.levelIndex + 1));
  }
}

function timeUp() {
  state.running = false;
  state.finished = true;
  soundWrong();
  showCard('The tide came in…',
    `Time ran out with <b>${remaining()}</b> difference${remaining() === 1 ? '' : 's'} still hiding ` +
    `in ${level().name.split('· ')[1]}.<br>Score <b>${state.score}</b>.`,
    0, 'Try this picture again', () => startLevel(state.levelIndex));
}

export function togglePause() {
  if (!state.running) return;
  state.paused = !state.paused;
  say(state.paused ? 'Paused. The pictures wait for you.' : level().intro);
  updateHud();
  draw();
}

export function showIntro() {
  state.levelIndex = 0;
  state.secondsTotal = LEVELS[0].seconds;
  state.secondsLeft = LEVELS[0].seconds;
  els.sceneName.textContent = LEVELS[0].name;
  buildDots();
  updateHud();
  draw();
  showCard('Twin Tides',
    'Two pictures of the same place, taken a little apart in time.<br>' +
    'Click every difference in either picture before the tide-clock runs out.<br>' +
    'Wrong clicks cost 5 seconds · hints cost 40 points · combos pay extra.',
    0, 'Start the hunt', () => startLevel(0, false));
}

// -------------------------------------------------------------- input
function panelPoint(canvas, event) {
  const box = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - box.left) / box.width) * PANEL_W,
    y: ((event.clientY - box.top) / box.height) * PANEL_H,
  };
}

export function bindInput() {
  canvases.forEach((canvas) => {
    canvas.addEventListener('pointerdown', (event) => {
      const point = panelPoint(canvas, event);
      state.lens = { ...point, visible: false };
      tryMark(point.x, point.y);
    });
  });
  els.hintBtn.addEventListener('click', useHint);
  els.pauseBtn.addEventListener('click', togglePause);
  els.soundBtn.addEventListener('click', () => {
    els.soundBtn.textContent = toggleMute() ? 'Muted (M)' : 'Sound (M)';
  });
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    const step = event.shiftKey ? 42 : 16;
    if (key.startsWith('arrow')) {
      event.preventDefault();
      state.lens.visible = true;
      if (key === 'arrowleft') state.lens.x -= step;
      if (key === 'arrowright') state.lens.x += step;
      if (key === 'arrowup') state.lens.y -= step;
      if (key === 'arrowdown') state.lens.y += step;
      state.lens.x = Math.max(0, Math.min(PANEL_W, state.lens.x));
      state.lens.y = Math.max(0, Math.min(PANEL_H, state.lens.y));
      draw();
    } else if (key === 'enter' || key === ' ') {
      event.preventDefault();
      if (state.lens.visible) tryMark(state.lens.x, state.lens.y);
    } else if (key === 'h') useHint();
    else if (key === 'p') togglePause();
    else if (key === 'm') els.soundBtn.click();
  });
}

// --------------------------------------------------------------- loop
let lastFrame = performance.now();
export function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.running && !state.paused) {
    state.secondsLeft -= dt;
    const whole = Math.ceil(state.secondsLeft);
    if (whole <= 10 && whole > 0 && whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      soundTick();
    }
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      updateHud();
      draw(now);
      timeUp();
    } else {
      updateHud();
      draw(now);
    }
  } else if (state.ripples.length || state.hintId) {
    draw(now);
  }
  state.ripples = state.ripples.filter((r) => now - r.at < 600);
  requestAnimationFrame(frame);
}
