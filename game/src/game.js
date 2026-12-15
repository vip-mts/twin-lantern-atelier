// The Twin Lantern Atelier — game state, input, markers and screens.
// Two canvases show the same painting; the right one is the altered
// twin. Clicking either panel at a difference rings it on both.

import { CHAPTERS } from './chapters.js';
import { W, H } from './paint-kit.js';
import { sound, toggleMute } from './audio.js';

const $ = (id) => document.getElementById(id);
const panels = [$('panel-a'), $('panel-b')];
const ctxs = panels.map((c) => c.getContext('2d'));
const lens = $('lens');
const lensCtx = lens.getContext('2d');

const state = {
  chapter: 0,
  found: new Set(),
  score: 0,
  streak: 0,
  mistakes: 0,
  hintsLeft: 3,
  timeLeft: 0,
  timeTotal: 0,
  playing: false,
  paused: false,
  lensOn: false,
  hintSpot: null,
  hintUntil: 0,
  ripples: [],
  cursor: { x: W / 2, y: H / 2, panel: 0, shown: false },
  lastTickSecond: -1,
  stars: JSON.parse(localStorage.getItem('twin-lantern-stars') || '{}'),
};

const chapter = () => CHAPTERS[state.chapter];
const remaining = () => chapter().diffs.length - state.found.size;

function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function setMessage(msg) {
  $('message').textContent = msg;
}

function refreshHud() {
  $('hud-left').textContent = remaining();
  $('hud-time').textContent = fmtTime(state.timeLeft);
  $('hud-score').textContent = state.score;
  $('hud-streak').textContent = `×${1 + Math.min(state.streak, 5)}`;
  $('hint-count').textContent = state.hintsLeft;
  $('mistakes').textContent = `Mistakes: ${state.mistakes}`;
  $('chapter-line').textContent =
    `${chapter().place} · ${chapter().title} — ${chapter().blurb}`;
  $('time-fill').style.width =
    `${Math.max(0, Math.min(100, (state.timeLeft / state.timeTotal) * 100))}%`;
  $('hud-time').parentElement.classList.toggle('danger', state.playing && state.timeLeft <= 20);
  const dots = $('progress-dots');
  dots.innerHTML = '';
  chapter().diffs.forEach((diff) => {
    const dot = document.createElement('i');
    if (state.found.has(diff.id)) dot.className = 'found';
    dots.appendChild(dot);
  });
  $('btn-hint').disabled = !state.playing || state.hintsLeft <= 0;
}

function drawMarker(ctx, diff, now) {
  const pulse = 1 + Math.sin(now / 260) * 0.05;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, diff.r * 0.78 * pulse, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(20,60,40,0.55)';
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, diff.r * 0.78 * pulse, 0, Math.PI * 2);
  ctx.strokeStyle = '#37e08b';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(diff.x + diff.r * 0.55, diff.y - diff.r * 0.55, 11, 0, Math.PI * 2);
  ctx.fillStyle = '#1f9e5e';
  ctx.fill();
  ctx.strokeStyle = '#eafff2';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(diff.x + diff.r * 0.55 - 5, diff.y - diff.r * 0.55);
  ctx.lineTo(diff.x + diff.r * 0.55 - 1.5, diff.y - diff.r * 0.55 + 4);
  ctx.lineTo(diff.x + diff.r * 0.55 + 5.5, diff.y - diff.r * 0.55 - 4.5);
  ctx.stroke();
}

function draw(now = performance.now()) {
  const ch = chapter();
  ctxs.forEach((ctx, i) => {
    ctx.clearRect(0, 0, W, H);
    ch.paint(ctx, i === 1);
    for (const diff of ch.diffs) {
      if (state.found.has(diff.id)) drawMarker(ctx, diff, now);
    }
    if (state.hintSpot && now < state.hintUntil) {
      const d = state.hintSpot;
      const phase = (now % 900) / 900;
      ctx.beginPath();
      ctx.arc(d.x, d.y, 14 + phase * 44, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255,209,102,${1 - phase})`;
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(d.x, d.y, 10, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r * 0.85, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,209,102,0.95)';
      ctx.lineWidth = 4;
      ctx.setLineDash([9, 7]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    for (const ripple of state.ripples) {
      const age = (now - ripple.at) / 650;
      if (age >= 1) continue;
      ctx.beginPath();
      ctx.arc(ripple.x, ripple.y, 8 + age * 46, 0, Math.PI * 2);
      ctx.strokeStyle = ripple.good
        ? `rgba(55,224,139,${1 - age})`
        : `rgba(255,90,90,${1 - age})`;
      ctx.lineWidth = 4.5;
      ctx.stroke();
      if (!ripple.good) {
        ctx.strokeStyle = `rgba(255,90,90,${1 - age})`;
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(ripple.x - 11, ripple.y - 11);
        ctx.lineTo(ripple.x + 11, ripple.y + 11);
        ctx.moveTo(ripple.x + 11, ripple.y - 11);
        ctx.lineTo(ripple.x - 11, ripple.y + 11);
        ctx.stroke();
      }
    }
    if (state.cursor.shown && state.cursor.panel === i && state.playing) {
      ctx.beginPath();
      ctx.arc(state.cursor.x, state.cursor.y, 26, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.setLineDash([7, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(state.cursor.x, state.cursor.y, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    }
    if (state.paused) {
      ctx.fillStyle = 'rgba(24,16,40,0.72)';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#ffe9b8';
      ctx.font = '700 44px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('Paused', W / 2, H / 2 - 8);
      ctx.font = 'italic 20px Georgia, serif';
      ctx.fillStyle = '#e8dcf5';
      ctx.fillText('The twins wait patiently…', W / 2, H / 2 + 30);
    }
  });
  state.ripples = state.ripples.filter((r) => now - r.at < 700);
}

function startChapter(index) {
  state.chapter = index;
  state.found = new Set();
  state.score = 0;
  state.streak = 0;
  state.mistakes = 0;
  state.hintsLeft = chapter().hints;
  state.timeTotal = chapter().time;
  state.timeLeft = chapter().time;
  state.playing = true;
  state.paused = false;
  state.hintSpot = null;
  state.ripples = [];
  state.lastTickSecond = -1;
  hideOverlay();
  setMessage(`Find all ${chapter().diffs.length} differences. Click either picture — wrong clicks cost 5 seconds.`);
  refreshHud();
  draw();
}

function endChapter(won) {
  state.playing = false;
  const ch = chapter();
  let timeBonus = 0;
  let stars = 0;
  if (won) {
    timeBonus = Math.round(state.timeLeft) * 5;
    state.score += timeBonus;
    stars = 1 + (state.mistakes <= 3 ? 1 : 0) + (state.hintsLeft >= 2 && state.timeLeft > 40 ? 1 : 0);
    if ((state.stars[ch.id] || 0) < stars) {
      state.stars[ch.id] = stars;
      localStorage.setItem('twin-lantern-stars', JSON.stringify(state.stars));
    }
    sound.win();
  } else {
    sound.lose();
  }
  refreshHud();
  draw();
  const next = state.chapter + 1;
  showOverlay({
    title: won ? `${ch.title} — solved!` : 'Time up!',
    sub: won
      ? `Every difference ringed. ${remaining() === 0 ? 'The twins match again.' : ''}`
      : `${remaining()} difference${remaining() === 1 ? '' : 's'} stayed hidden in ${ch.title}.`,
    body: `
      ${won ? `<div class="big-stars">${'★'.repeat(stars)}<span class="dim">${'★'.repeat(3 - stars)}</span></div>` : ''}
      <table class="score-table">
        <tr><td>Differences found</td><td>${state.found.size} / ${ch.diffs.length}</td></tr>
        <tr><td>Mistakes</td><td>${state.mistakes}</td></tr>
        <tr><td>Hints left</td><td>${state.hintsLeft}</td></tr>
        ${won ? `<tr><td>Time bonus</td><td>+${timeBonus}</td></tr>` : ''}
        <tr><td>Final score</td><td>${state.score}</td></tr>
      </table>`,
    actions: [
      ...(won && next < CHAPTERS.length
        ? [{ label: `Next: ${CHAPTERS[next].title} →`, fn: () => startChapter(next) }]
        : []),
      { label: won ? 'Play again' : 'Try again', fn: () => startChapter(state.chapter) },
      { label: 'All chapters', fn: showChapters },
    ],
  });
}

function mark(x, y) {
  if (!state.playing || state.paused) return;
  const ch = chapter();
  let best = null;
  let bestDist = Infinity;
  for (const diff of ch.diffs) {
    if (state.found.has(diff.id)) continue;
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r && dist < bestDist) {
      best = diff;
      bestDist = dist;
    }
  }
  if (best) {
    state.found.add(best.id);
    state.streak += 1;
    const gained = 100 + Math.min(state.streak - 1, 5) * 25;
    state.score += gained;
    if (state.hintSpot && state.hintSpot.id === best.id) state.hintSpot = null;
    state.ripples.push({ x: best.x, y: best.y, at: performance.now(), good: true });
    sound.found(state.streak);
    setMessage(remaining() > 0
      ? `Found: ${best.label}. +${gained} — ${remaining()} still to find.`
      : `Found: ${best.label}. That was the last one!`);
    refreshHud();
    draw();
    if (remaining() === 0) setTimeout(() => endChapter(true), 650);
  } else {
    state.mistakes += 1;
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.ripples.push({ x, y, at: performance.now(), good: false });
    sound.miss();
    setMessage('Not a difference — 5 seconds gone. Compare the twins slowly.');
    refreshHud();
    draw();
    if (state.timeLeft <= 0) endChapter(false);
  }
}

function useHint() {
  if (!state.playing || state.paused || state.hintsLeft <= 0) return;
  const left = chapter().diffs.filter((d) => !state.found.has(d.id));
  if (!left.length) return;
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - 40);
  state.hintSpot = left[Math.floor(Math.random() * left.length)];
  state.hintUntil = performance.now() + 2600;
  sound.hint();
  setMessage('The lantern glows around one hiding place… (−40)');
  refreshHud();
  draw();
}

function togglePause() {
  if (!state.playing) return;
  state.paused = !state.paused;
  $('btn-pause').textContent = state.paused ? 'Resume' : 'Pause';
  setMessage(state.paused ? 'Paused. No peeking — the paintings are covered.' : 'Back to the hunt!');
  draw();
}

// ---- overlay screens -------------------------------------------------

function showOverlay({ title, sub, body = '', grid = false, actions = [] }) {
  $('overlay-title').textContent = title;
  $('overlay-sub').innerHTML = sub;
  $('overlay-card').style.width = grid ? '' : 'min(660px, 96vw)';
  const gridEl = $('chapter-grid');
  gridEl.innerHTML = grid ? '' : body;
  gridEl.style.display = grid ? 'grid' : 'block';
  const actionsEl = $('overlay-actions');
  actionsEl.innerHTML = '';
  for (const action of actions) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = action.label;
    btn.addEventListener('click', () => { sound.click(); action.fn(); });
    actionsEl.appendChild(btn);
  }
  $('overlay').hidden = false;
  return gridEl;
}

function hideOverlay() {
  $('overlay').hidden = true;
}

function showChapters() {
  state.playing = false;
  const gridEl = showOverlay({
    title: 'The Twin Lantern Atelier',
    sub: 'Six painted places, each with a twin that is <b>almost</b> the same. ' +
      'Ring every difference before the lantern burns down. ' +
      'Click either picture, use the lens for close work, and keep your streak alive.',
    grid: true,
    actions: [{ label: 'Start chapter 1', fn: () => startChapter(0) }],
  });
  CHAPTERS.forEach((ch, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'chapter-card';
    const thumb = document.createElement('canvas');
    thumb.width = W;
    thumb.height = H;
    ch.paint(thumb.getContext('2d'), false);
    const stars = state.stars[ch.id] || 0;
    card.appendChild(thumb);
    const h = document.createElement('h3');
    h.textContent = `${i + 1}. ${ch.title}`;
    const p = document.createElement('p');
    p.textContent = `${ch.diffs.length} differences · ${fmtTime(ch.time)} · ${ch.blurb}`;
    const s = document.createElement('div');
    s.className = 'stars';
    s.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    card.append(h, p, s);
    card.addEventListener('click', () => { sound.click(); startChapter(i); });
    gridEl.appendChild(card);
  });
}

// ---- input -----------------------------------------------------------

function panelPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

panels.forEach((canvas, i) => {
  canvas.addEventListener('click', (event) => {
    const p = panelPoint(event, canvas);
    mark(p.x, p.y);
  });
  canvas.addEventListener('mousemove', (event) => {
    const p = panelPoint(event, canvas);
    state.cursor = { x: p.x, y: p.y, panel: i, shown: false };
    if (state.lensOn && state.playing && !state.paused) showLens(event, canvas, p);
  });
  canvas.addEventListener('mouseleave', () => { lens.hidden = true; });
  canvas.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 6 : 18;
    state.cursor.shown = true;
    state.cursor.panel = i;
    if (event.key === 'ArrowLeft') state.cursor.x = Math.max(0, state.cursor.x - step);
    else if (event.key === 'ArrowRight') state.cursor.x = Math.min(W, state.cursor.x + step);
    else if (event.key === 'ArrowUp') state.cursor.y = Math.max(0, state.cursor.y - step);
    else if (event.key === 'ArrowDown') state.cursor.y = Math.min(H, state.cursor.y + step);
    else if (event.key === 'Enter' || event.key === ' ') mark(state.cursor.x, state.cursor.y);
    else return;
    event.preventDefault();
    draw();
  });
});

function showLens(event, canvas, p) {
  const stage = $('stage').getBoundingClientRect();
  lens.hidden = false;
  lens.style.left = `${event.clientX - stage.left - 95}px`;
  lens.style.top = `${event.clientY - stage.top - 95}px`;
  const zoom = 2.1;
  const srcW = 190 / zoom;
  lensCtx.clearRect(0, 0, 190, 190);
  lensCtx.drawImage(canvas, p.x - srcW / 2, p.y - srcW / 2, srcW, srcW, 0, 0, 190, 190);
  lensCtx.beginPath();
  lensCtx.arc(95, 95, 4, 0, Math.PI * 2);
  lensCtx.fillStyle = 'rgba(255,209,102,0.9)';
  lensCtx.fill();
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'h' || event.key === 'H') useHint();
  else if (event.key === 'p' || event.key === 'P') togglePause();
  else if (event.key === 'l' || event.key === 'L') $('btn-lens').click();
});

$('btn-hint').addEventListener('click', useHint);
$('btn-pause').addEventListener('click', togglePause);
$('btn-map').addEventListener('click', () => { sound.click(); showChapters(); });
$('btn-lens').addEventListener('click', () => {
  state.lensOn = !state.lensOn;
  $('btn-lens').setAttribute('aria-pressed', String(state.lensOn));
  if (!state.lensOn) lens.hidden = true;
  setMessage(state.lensOn ? 'Lens on: hover a painting to magnify it.' : 'Lens off.');
});
$('btn-sound').addEventListener('click', (event) => {
  event.target.textContent = toggleMute() ? 'Sound off' : 'Sound on';
});

// ---- clock -----------------------------------------------------------

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.playing && !state.paused) {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      if (whole <= 10 && whole > 0) sound.tick();
      refreshHud();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      refreshHud();
      endChapter(false);
    }
  }
  if (state.playing) draw(now);
  requestAnimationFrame(frame);
}

// ---- screenshot presets (?shot=cover|map|hint|win) -------------------

function applyShot(shot) {
  if (shot === 'map') {
    startChapter(0);
    showChapters();
    return;
  }
  if (shot === 'hint') {
    startChapter(1);
    ['star', 'window', 'bell', 'collar'].forEach((id) => state.found.add(id));
    state.score = 475;
    state.streak = 3;
    state.timeLeft = 118;
    state.hintsLeft = 2;
    state.hintSpot = chapter().diffs.find((d) => d.id === 'pumpkin');
    state.hintUntil = performance.now() + 60000;
    state.lensOn = true;
    $('btn-lens').setAttribute('aria-pressed', 'true');
    setMessage('The lantern glows around one hiding place… 4 still to find.');
    refreshHud();
    draw();
    return;
  }
  if (shot === 'win') {
    startChapter(5);
    chapter().diffs.forEach((d) => state.found.add(d.id));
    state.score = 1050;
    state.streak = 8;
    state.mistakes = 1;
    state.hintsLeft = 2;
    state.timeLeft = 74;
    refreshHud();
    draw();
    endChapter(true);
    return;
  }
  // cover: mid-hunt in the glasshouse, four ringed, four still hiding
  startChapter(2);
  ['butterfly', 'third', 'apples', 'frog'].forEach((id) => state.found.add(id));
  state.score = 550;
  state.streak = 4;
  state.timeLeft = 132;
  setMessage('Found: The fountain frog hopped away. +175 — 4 still to find.');
  refreshHud();
  draw();
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) applyShot(shot);
else {
  startChapter(0);
  showChapters();
}
requestAnimationFrame(frame);
