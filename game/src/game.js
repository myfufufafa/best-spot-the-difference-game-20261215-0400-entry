// game.js — state, input, timer and scoring for The Clockmaker's Twins.
// Scenes are data + drawing (scenes.js); this file runs the hunt.
import { SCENES, PANEL_W, PANEL_H, drawScene } from './scenes.js';
import {
  setMuted, isMuted, soundFound, soundWrong, soundHint,
  soundWin, soundLose, soundTick,
} from './audio.js';

const $ = (id) => document.getElementById(id);
const leftCanvas = $('panel-left');
const rightCanvas = $('panel-right');
const panels = [leftCanvas, rightCanvas];

const state = {
  sceneIndex: 0,
  found: new Set(),
  score: 0,
  streak: 0,
  hints: 3,
  timeLeft: SCENES[0].seconds,
  playing: true,
  unlocked: 1,
  completed: new Set(),
  hintAt: null,
  hintUntil: 0,
  wrongAt: null,
  wrongUntil: 0,
  ring: { x: PANEL_W / 2, y: PANEL_H / 2 },
  lastTickSecond: -1,
  shotMode: false,
};

function scene() {
  return SCENES[state.sceneIndex];
}

function remaining() {
  return scene().differences.length - state.found.size;
}

// Pure hit test, exported for the logic test: index of the unfound
// difference whose circle contains (x, y), or -1.
export function hitDifference(differences, found, x, y) {
  let best = -1;
  let bestDist = Infinity;
  differences.forEach((d, i) => {
    if (found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= Math.max(d.r, 34) && dist < bestDist) {
      best = i;
      bestDist = dist;
    }
  });
  return best;
}

// Pure scoring, exported for the logic test.
export function pointsFor(streak) {
  return 100 + Math.min(streak, 8) * 25;
}

export function starsFor(timeLeft, seconds, hintsUsed) {
  const frac = timeLeft / seconds;
  if (frac > 0.45 && hintsUsed === 0) return 3;
  if (frac > 0.2) return 2;
  return 1;
}

function drawPanel(canvas, variant, now) {
  const g = canvas.getContext('2d');
  drawScene(g, scene().id, variant);
  // Found markers: brass ring + number badge on BOTH pictures.
  let n = 0;
  scene().differences.forEach((d, i) => {
    if (!state.found.has(i)) return;
    n += 1;
    g.strokeStyle = '#ffe9a8';
    g.lineWidth = 5;
    g.beginPath();
    g.arc(d.x, d.y, d.r * 0.82, 0, Math.PI * 2);
    g.stroke();
    g.strokeStyle = '#b5523c';
    g.lineWidth = 2.5;
    g.beginPath();
    g.arc(d.x, d.y, d.r * 0.82 + 4, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = '#b5523c';
    g.beginPath();
    g.arc(d.x + d.r * 0.62, d.y - d.r * 0.62, 13, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#fff6dd';
    g.font = '700 15px Georgia, serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(String(n), d.x + d.r * 0.62, d.y - d.r * 0.62 + 1);
  });
  // Hint: a breathing ring around one unfound difference.
  if (state.hintAt && now < state.hintUntil) {
    const pulse = 1 + Math.sin(now / 160) * 0.16;
    g.strokeStyle = 'rgba(127,208,138,0.95)';
    g.lineWidth = 5;
    g.setLineDash([10, 7]);
    g.beginPath();
    g.arc(state.hintAt.x, state.hintAt.y, state.hintAt.r * pulse, 0, Math.PI * 2);
    g.stroke();
    g.setLineDash([]);
  }
  // Wrong click: red X where the player guessed.
  if (state.wrongAt && now < state.wrongUntil && state.wrongAt.variant === variant) {
    const { x, y } = state.wrongAt;
    g.strokeStyle = '#ff6b5a';
    g.lineWidth = 6;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x - 15, y - 15); g.lineTo(x + 15, y + 15);
    g.moveTo(x + 15, y - 15); g.lineTo(x - 15, y + 15);
    g.stroke();
  }
  // Keyboard brass ring, mirrored on both panels.
  g.strokeStyle = 'rgba(246,217,138,0.9)';
  g.lineWidth = 3;
  g.beginPath();
  g.arc(state.ring.x, state.ring.y, 20, 0, Math.PI * 2);
  g.stroke();
  g.beginPath();
  g.arc(state.ring.x, state.ring.y, 3, 0, Math.PI * 2);
  g.fillStyle = 'rgba(246,217,138,0.9)';
  g.fill();
}

function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function refreshHud() {
  $('scene-name').textContent = scene().name;
  $('left-count').textContent = String(remaining());
  $('found-dots').textContent =
    '●'.repeat(state.found.size) + '○'.repeat(remaining());
  $('timer').textContent = fmtTime(state.timeLeft);
  $('timer').classList.toggle('low', state.timeLeft <= 20 && state.playing);
  const bar = $('timer-bar');
  bar.style.width = `${Math.max(0, (state.timeLeft / scene().seconds) * 100)}%`;
  bar.classList.toggle('low', state.timeLeft <= 20);
  $('score').textContent = String(state.score);
  $('streak').textContent = state.streak > 1 ? `streak ×${state.streak} — bonus!` : 'streak ×1';
  $('hints-left').textContent = String(state.hints);
  $('hint-btn').disabled = state.hints <= 0 || !state.playing || remaining() === 0;
  document.querySelectorAll('#scene-tabs button').forEach((btn, i) => {
    btn.classList.toggle('active', i === state.sceneIndex);
    btn.classList.toggle('done', state.completed.has(i));
    btn.disabled = i >= state.unlocked;
    btn.textContent = `${i + 1}. ${SCENES[i].name.split('· ')[1]}${state.completed.has(i) ? ' ✓' : ''}`;
  });
}

function say(msg) {
  $('message').textContent = msg;
}

function startScene(index, keepScore = true) {
  state.sceneIndex = index;
  state.found = new Set();
  state.streak = 0;
  state.hints = 3;
  state.hintsUsed = 0;
  state.timeLeft = scene().seconds;
  state.playing = true;
  state.hintAt = null;
  state.wrongAt = null;
  state.ring = { x: PANEL_W / 2, y: PANEL_H / 2 };
  if (!keepScore) state.score = 0;
  $('overlay').hidden = true;
  say(`Find all 10 differences in ${scene().name.split('· ')[1]} before the clock runs out. A wrong click costs 5 seconds.`);
  refreshHud();
}

function endScene(won) {
  state.playing = false;
  const overlay = $('overlay');
  if (won) {
    const bonus = Math.ceil(state.timeLeft) * 5;
    state.score += bonus;
    state.completed.add(state.sceneIndex);
    state.unlocked = Math.max(state.unlocked, Math.min(SCENES.length, state.sceneIndex + 2));
    const stars = starsFor(state.timeLeft, scene().seconds, state.hintsUsed || 0);
    const last = state.sceneIndex === SCENES.length - 1;
    $('overlay-title').textContent = last ? 'All four twins solved!' : 'Scene complete!';
    $('overlay-text').textContent =
      `Every difference found with ${fmtTime(state.timeLeft)} to spare (+${bonus} time bonus). Score ${state.score}.`;
    $('overlay-stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    $('overlay-btn').textContent = last ? 'Play again from Scene 1' : 'Next scene';
    soundWin();
  } else {
    $('overlay-title').textContent = 'The clock ran out';
    $('overlay-text').textContent =
      `${remaining()} difference${remaining() === 1 ? '' : 's'} stayed hidden in ${scene().name.split('· ')[1]}. Score ${state.score}.`;
    $('overlay-stars').textContent = '';
    $('overlay-btn').textContent = 'Try this scene again';
    soundLose();
  }
  overlay.hidden = false;
  refreshHud();
}

function mark(x, y, variant) {
  if (!state.playing || state.shotMode) return;
  const idx = hitDifference(scene().differences, state.found, x, y);
  if (idx >= 0) {
    state.found.add(idx);
    state.streak += 1;
    const pts = pointsFor(state.streak - 1);
    state.score += pts;
    if (state.hintAt === scene().differences[idx]) state.hintAt = null;
    soundFound(state.streak);
    say(`Found it — ${scene().differences[idx].label}. +${pts} points, ${remaining()} left.`);
    if (remaining() === 0) endScene(true);
  } else {
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongAt = { x, y, variant };
    state.wrongUntil = performance.now() + 650;
    soundWrong();
    const wrap = panels[variant].parentElement;
    wrap.classList.remove('shake');
    void wrap.offsetWidth;
    wrap.classList.add('shake');
    say('Not there — minus 5 seconds. Study the twin again.');
    if (state.timeLeft <= 0) endScene(false);
  }
  refreshHud();
}

function useHint() {
  if (!state.playing || state.hints <= 0 || remaining() === 0) return;
  const open = scene().differences.filter((_, i) => !state.found.has(i));
  state.hintAt = open[Math.floor(Math.random() * open.length)];
  state.hintUntil = performance.now() + 2600;
  state.hints -= 1;
  state.hintsUsed = (state.hintsUsed || 0) + 1;
  state.score = Math.max(0, state.score - 50);
  soundHint();
  say('The green ring breathes around one hidden difference. (−50 points)');
  refreshHud();
}

panels.forEach((canvas, variant) => {
  canvas.addEventListener('click', (ev) => {
    const r = canvas.getBoundingClientRect();
    const x = ((ev.clientX - r.left) / r.width) * PANEL_W;
    const y = ((ev.clientY - r.top) / r.height) * PANEL_H;
    state.ring = { x, y };
    mark(x, y, variant);
  });
  canvas.addEventListener('mousemove', (ev) => {
    const r = canvas.getBoundingClientRect();
    state.ring = {
      x: ((ev.clientX - r.left) / r.width) * PANEL_W,
      y: ((ev.clientY - r.top) / r.height) * PANEL_H,
    };
  });
});

document.addEventListener('keydown', (ev) => {
  const step = ev.shiftKey ? 6 : 18;
  if (ev.key === 'ArrowLeft') state.ring.x = Math.max(0, state.ring.x - step);
  else if (ev.key === 'ArrowRight') state.ring.x = Math.min(PANEL_W, state.ring.x + step);
  else if (ev.key === 'ArrowUp') state.ring.y = Math.max(0, state.ring.y - step);
  else if (ev.key === 'ArrowDown') state.ring.y = Math.min(PANEL_H, state.ring.y + step);
  else if (ev.key === 'Enter' || ev.key === ' ') mark(state.ring.x, state.ring.y, 1);
  else if (ev.key === 'h' || ev.key === 'H') useHint();
  else if (ev.key === 'r' || ev.key === 'R') startScene(state.sceneIndex);
  else if (ev.key === 'm' || ev.key === 'M') toggleMute();
  else if (['1', '2', '3', '4'].includes(ev.key)) {
    const i = Number(ev.key) - 1;
    if (i < state.unlocked) startScene(i);
  } else return;
  if (ev.key.startsWith('Arrow') || ev.key === ' ') ev.preventDefault();
});

function toggleMute() {
  setMuted(!isMuted());
  $('mute-btn').textContent = isMuted() ? 'Muted (M)' : 'Sound (M)';
}

$('hint-btn').addEventListener('click', useHint);
$('restart-btn').addEventListener('click', () => startScene(state.sceneIndex));
$('mute-btn').addEventListener('click', toggleMute);
$('overlay-btn').addEventListener('click', () => {
  if (state.completed.has(state.sceneIndex) && state.sceneIndex < SCENES.length - 1) {
    startScene(state.sceneIndex + 1);
  } else if (state.sceneIndex === SCENES.length - 1 && state.completed.has(state.sceneIndex)) {
    state.completed.clear();
    state.unlocked = 1;
    startScene(0, false);
  } else {
    startScene(state.sceneIndex);
  }
});

const tabs = $('scene-tabs');
SCENES.forEach((s, i) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.addEventListener('click', () => { if (i < state.unlocked) startScene(i); });
  tabs.appendChild(btn);
});

// Screenshot poses: ?shot=1..4 freezes a mid-hunt frame of that scene —
// several markers found, several still hidden, counter and clock visible.
// These are real renders of the game's own code, posed through its state.
function applyShot(n) {
  state.shotMode = true;
  state.unlocked = SCENES.length;
  startScene(n - 1, false);
  state.shotMode = true;
  const preFound = [3, 4, 3, 5][n - 1];
  for (let i = 0; i < preFound; i++) state.found.add(i * 2);
  state.score = [450, 1250, 2100, 3200][n - 1];
  state.streak = 3;
  state.hints = 2;
  state.timeLeft = scene().seconds * [0.62, 0.55, 0.48, 0.4][n - 1];
  state.ring = { x: PANEL_W / 2, y: PANEL_H / 2 };
  state.hintAt = scene().differences[preFound * 2 - 1];
  state.hintUntil = performance.now() + 60000;
  say(`${remaining()} differences still hidden — markers show the ${state.found.size} already found.`);
  refreshHud();
}

const shotParam = new URLSearchParams(location.search).get('shot');
if (shotParam && /^[1-4]$/.test(shotParam)) applyShot(Number(shotParam));
else startScene(0, false);

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.playing && !state.shotMode) {
    state.timeLeft -= dt;
    const sec = Math.ceil(state.timeLeft);
    if (sec <= 10 && sec > 0 && sec !== state.lastTickSecond) {
      state.lastTickSecond = sec;
      soundTick();
      if (sec === 10) say(`Ten seconds left — ${remaining()} still hidden. A hint costs 50 points.`);
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      endScene(false);
    }
    refreshHud();
  }
  drawPanel(leftCanvas, 0, now);
  drawPanel(rightCanvas, 1, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
