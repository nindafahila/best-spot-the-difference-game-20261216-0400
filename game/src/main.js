// main.js — boot Twin Tides, and stage the four screenshot scenes.
// ?shot=cover|market|observatory|greenhouse renders a real mid-hunt moment
// of that picture (found-rings, counter and timer included) so the entry's
// screenshots are honest renders of the game itself.
import { LEVELS } from './scenes.js';
import { state, startLevel, showIntro, bindInput, frame, draw, updateHud } from './game.js';

const SHOTS = {
  cover: {
    level: 0, found: ['sail', 'lamp', 'gull', 'flag', 'buoy'],
    score: 650, combo: 3, secondsLeft: 107, hintsLeft: 3,
    message: 'The buoy turned green. +150 — 6 to go.',
  },
  market: {
    level: 1, found: ['clock', 'awning', 'apples', 'cat'],
    score: 1180, combo: 2, secondsLeft: 96, hintsLeft: 2, hint: 'lantern',
    message: 'The golden ring is hiding a difference. −40 points.',
  },
  observatory: {
    level: 2, found: ['moon', 'comet', 'telescope', 'door', 'owl', 'signpost', 'lamp'],
    score: 2140, combo: 4, secondsLeft: 58, hintsLeft: 1, lens: { x: 446, y: 118 },
    message: 'The owl left its branch. +175 — 5 to go.',
  },
  greenhouse: {
    level: 3,
    found: ['sunflower', 'basket', 'bird', 'butterfly', 'thermometer', 'leaf', 'frog', 'snail', 'crack'],
    score: 3260, combo: 5, secondsLeft: 74, hintsLeft: 2,
    message: 'A pane of glass cracked. +200 — 3 to go.',
  },
};

function stageShot(name) {
  const shot = SHOTS[name];
  startLevel(shot.level, false);
  state.found = new Set(shot.found);
  state.score = shot.score;
  state.combo = shot.combo;
  state.secondsLeft = shot.secondsLeft;
  state.hintsLeft = shot.hintsLeft;
  if (shot.hint) {
    state.hintId = shot.hint;
    state.hintUntil = performance.now() + 60000;
  }
  if (shot.lens) state.lens = { ...shot.lens, visible: true };
  document.getElementById('message').textContent = shot.message;
  updateHud();
  draw();
}

bindInput();
const shotName = new URLSearchParams(location.search).get('shot');
if (shotName && SHOTS[shotName]) stageShot(shotName);
else showIntro();
requestAnimationFrame(frame);

// A tiny handle for play-testing in the console; harmless in the game.
window.twinTides = { state, LEVELS, startLevel };
