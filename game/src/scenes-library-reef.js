// Chapters 5-6: a lamplit library nook and a coral reef cove.

import {
  W, H, sky, circle, ellipse, rect, roundRect, poly, line, ring, text,
  star, speckle, glow, lantern, flower, seeded,
} from './paint-kit.js';

function bookRow(ctx, x, y, w, seed, skip = -1) {
  const rnd = seeded(seed);
  const cols = ['#c94f4f', '#2e7d8c', '#f2b134', '#7a4b9e', '#2e9e6b', '#b5543f', '#40618c', '#c96a8e'];
  let bx = x;
  let i = 0;
  while (bx < x + w - 14) {
    const bw = 13 + rnd() * 9;
    const bh = 44 + rnd() * 16;
    if (i !== skip) {
      rect(ctx, bx, y - bh, bw, bh, cols[Math.floor(rnd() * cols.length)]);
      rect(ctx, bx + 2, y - bh + 6, bw - 4, 3, 'rgba(255,240,200,0.75)');
      rect(ctx, bx + 2, y - 12, bw - 4, 3, 'rgba(255,240,200,0.55)');
    } else {
      rnd();
    }
    bx += bw + 2.5;
    i++;
  }
}

function shelfUnit(ctx, x, y, w, seed, skipRow = -1, skipIdx = -1) {
  rect(ctx, x - 6, y - 6, w + 12, 196, '#5e3f2a');
  rect(ctx, x, y, w, 184, '#3d2b20');
  for (let r = 0; r < 3; r++) {
    bookRow(ctx, x + 8, y + 58 + r * 60, w - 16, seed + r * 17, r === skipRow ? skipIdx : -1);
    rect(ctx, x, y + 58 + r * 60, w, 7, '#7a5236');
  }
}

export function paintLibrary(ctx, alt) {
  sky(ctx, '#3a2c44', '#4a3550', '#5e4258');
  // panelled wall + arched window with moon
  for (let x = 0; x < W; x += 70) line(ctx, x, 0, x, 330, 'rgba(20,12,26,0.35)', 3);
  ctx.beginPath();
  ctx.moveTo(228, 196);
  ctx.lineTo(228, 92);
  ctx.arc(280, 92, 52, Math.PI, 0);
  ctx.lineTo(332, 196);
  ctx.closePath();
  ctx.fillStyle = '#1d2c4e';
  ctx.fill();
  ctx.strokeStyle = '#7a5236';
  ctx.lineWidth = 8;
  ctx.stroke();
  speckle(ctx, 55, 40, 40, 190, '#ffffff', 1.2);
  circle(ctx, 306, 78, 17, '#f2ecd8');
  circle(ctx, 299, 72, 14, '#1d2c4e');
  line(ctx, 280, 42, 280, 196, '#7a5236', 5);
  line(ctx, 228, 128, 332, 128, '#7a5236', 5);
  if (!alt) star(ctx, 252, 70, 5, '#ffe9a8'); // diff: window star
  // curtains
  poly(ctx, [[222, 40], [252, 40], [240, 200], [222, 200]], alt ? '#2e7d8c' : '#8e3b52'); // diff: curtain colour
  poly(ctx, [[308, 40], [338, 40], [338, 200], [320, 200]], alt ? '#2e7d8c' : '#8e3b52');
  rect(ctx, 216, 34, 128, 8, '#c9a24b');
  circle(ctx, 214, 38, 6, '#c9a24b');
  circle(ctx, 346, 38, 6, '#c9a24b');
  // shelves (one book vanishes from the left unit in the twin)
  shelfUnit(ctx, 18, 54, 168, 11, alt ? 1 : -1, 4); // diff: missing book
  shelfUnit(ctx, 374, 54, 168, 23);
  // floor + rug
  poly(ctx, [[0, 330], [560, 330], [560, 420], [0, 420]], '#6e4a33');
  for (let x = 10; x < W; x += 62) line(ctx, x, 332, x - 16, 420, 'rgba(50,30,16,0.45)', 3);
  ellipse(ctx, 280, 384, 168, 30, '#8e3b52');
  ellipse(ctx, 280, 384, 142, 23, '#a84a63');
  ellipse(ctx, 280, 384, 104, 15, '#c96a7e');
  // armchair + reader cat
  roundRect(ctx, 96, 262, 96, 84, 20, '#2e6e6a');
  roundRect(ctx, 108, 240, 72, 56, 18, '#35857f');
  roundRect(ctx, 86, 296, 30, 52, 13, '#2a625e');
  roundRect(ctx, 172, 296, 30, 52, 13, '#2a625e');
  roundRect(ctx, 112, 306, 64, 30, 10, '#3f9a92');
  rect(ctx, 104, 346, 10, 20, '#5b3a29');
  rect(ctx, 176, 346, 10, 20, '#5b3a29');
  ellipse(ctx, 144, 306, 26, 15, '#f2a65a');
  circle(ctx, 168, 294, 13, '#f2a65a');
  poly(ctx, [[158, 286], [160, 274], [167, 284]], '#f2a65a');
  poly(ctx, [[170, 284], [177, 273], [179, 286]], '#f2a65a');
  line(ctx, 160, 294, 165, 294, '#7a4b20', 2);
  line(ctx, 171, 294, 176, 294, '#7a4b20', 2);
  for (const dx of [-14, -4, 6]) line(ctx, 144 + dx, 294, 144 + dx, 316, 'rgba(160,90,30,0.6)', 4);
  if (alt) { // diff: spectacles on the cat
    ring(ctx, 162, 294, 6, '#333', 2);
    ring(ctx, 174, 294, 6, '#333', 2);
    line(ctx, 168, 294, 168, 294, '#333', 2);
  }
  // open book on chair arm
  poly(ctx, [[182, 292], [206, 286], [206, 302], [182, 308]], '#fff6e0');
  poly(ctx, [[206, 286], [228, 292], [228, 308], [206, 302]], '#f2e3c9');
  line(ctx, 206, 286, 206, 302, '#c9b48a', 2);
  // floor lamp
  line(ctx, 252, 352, 252, 258, '#8a6a34', 5);
  ellipse(ctx, 252, 356, 20, 6, '#8a6a34');
  glow(ctx, 252, 238, 74, 'rgba(255,205,110,0.4)');
  poly(ctx, [[228, 258], [276, 258], [264, 218], [240, 218]], alt ? '#7fb2e8' : '#ffb85c'); // diff: shade colour
  // side table, teapot, cup, globe
  rect(ctx, 300, 320, 92, 10, '#7a5236');
  rect(ctx, 308, 330, 9, 40, '#5e3f2a');
  rect(ctx, 376, 330, 9, 40, '#5e3f2a');
  ellipse(ctx, 330, 306, 20, 15, '#c94f4f');
  poly(ctx, [[348, 300], [364, 292], [350, 310]], '#c94f4f');
  ctx.beginPath();
  ctx.arc(312, 304, 11, Math.PI * 0.6, Math.PI * 1.6);
  ctx.strokeStyle = '#c94f4f';
  ctx.lineWidth = 5;
  ctx.stroke();
  circle(ctx, 330, 290, 5, '#8e2f2f');
  if (!alt) { // diff: steam curls
    ctx.strokeStyle = 'rgba(255,246,230,0.8)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(330, 282);
    ctx.quadraticCurveTo(322, 268, 330, 256);
    ctx.quadraticCurveTo(338, 246, 332, 236);
    ctx.stroke();
  }
  roundRect(ctx, 366, 308, 20, 13, 4, '#fff6e0');
  ellipse(ctx, 376, 308, 10, 3.5, '#7a4b32');
  // globe on stand right
  line(ctx, 470, 352, 470, 322, '#8a6a34', 5);
  ellipse(ctx, 470, 356, 24, 6, '#8a6a34');
  circle(ctx, 470, 288, 34, '#7fb2d8');
  ellipse(ctx, 456, 276, 16, 11, '#7cb86a', -0.4);
  ellipse(ctx, 486, 298, 13, 9, '#8fbf7a', 0.4);
  ellipse(ctx, 476, 268, 9, 6, '#7cb86a');
  ctx.beginPath();
  ctx.arc(470, 288, 38, Math.PI * 0.15, Math.PI * 1.25);
  ctx.strokeStyle = '#c9a24b';
  ctx.lineWidth = 4;
  ctx.stroke();
  if (alt) star(ctx, 470, 240, 8, '#ffd166'); // diff: star above globe
  // ladder, plant, stacked books, wall frame
  line(ctx, 404, 338, 436, 150, '#8a5a38', 6);
  line(ctx, 436, 338, 464, 150, '#8a5a38', 6);
  for (let i = 0; i < 6; i++) line(ctx, 408 + i * 5, 312 - i * 30, 440 + i * 5, 312 - i * 30, '#a87448', 5);
  rect(ctx, 24, 262, 54, 40, '#c9a24b');
  rect(ctx, 29, 267, 44, 30, '#2c4470');
  circle(ctx, 62, 278, 7, '#f2ecd8');
  poly(ctx, [[29, 297], [46, 282], [60, 297]], '#4c6c96');
  poly(ctx, [[48, 297], [62, 286], [73, 297]], '#5e7fa8');
  if (!alt) { // diff: plant by the chair
    poly(ctx, [[214, 352], [242, 352], [237, 378], [219, 378]], '#b5543f');
    for (let i = -2; i <= 2; i++) ellipse(ctx, 228 + i * 9, 332 - (2 - Math.abs(i)) * 6, 7, 15, '#3f9e5e', i * 0.45);
    flower(ctx, 220, 322, 0.7, '#ff8fb0');
    flower(ctx, 238, 326, 0.7, '#ffd166');
  }
  // book stack on floor
  const stackCols = alt ? ['#2e7d8c', '#c94f4f', '#f2b134', '#7a4b9e'] : ['#2e7d8c', '#c94f4f', '#f2b134'];
  stackCols.forEach((c, i) => roundRect(ctx, 492 - i * 3, 392 - i * 15, 52, 14, 3, c)); // diff: extra book
  lantern(ctx, 52, 356, 0.75, '#ffb85c');
  text(ctx, alt ? 'QUIET' : 'READ', 280, 222, 14, '#e8d8b0'); // diff: wall word
}

function fish(ctx, x, y, s, body, fin, flip = 1) {
  ellipse(ctx, x, y, 22 * s, 11 * s, body);
  poly(ctx, [[x - 20 * s * flip, y], [x - 36 * s * flip, y - 12 * s], [x - 36 * s * flip, y + 12 * s]], fin);
  poly(ctx, [[x - 2 * s, y - 10 * s], [x + 8 * s, y - 18 * s], [x + 12 * s, y - 8 * s]], fin);
  circle(ctx, x + 13 * s * flip, y - 2 * s, 3 * s, '#17323e');
  circle(ctx, x + 14 * s * flip, y - 3 * s, 1.2 * s, '#fff');
  ctx.beginPath();
  ctx.arc(x + 4 * s * flip, y, 8 * s, -1.1, 1.1, flip < 0);
  ctx.strokeStyle = 'rgba(20,50,60,0.35)';
  ctx.lineWidth = 2 * s;
  ctx.stroke();
}

function coral(ctx, x, y, s, col) {
  ctx.strokeStyle = col;
  ctx.lineCap = 'round';
  for (const [dx, dy, wdt] of [[0, -44, 9], [-18, -32, 7], [18, -36, 7], [-30, -18, 6], [30, -20, 6]]) {
    ctx.lineWidth = wdt * s;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + dx * s * 0.4, y + dy * s * 0.6, x + dx * s, y + dy * s);
    ctx.stroke();
    circle(ctx, x + dx * s, y + dy * s, wdt * s * 0.55, col);
  }
}

export function paintReef(ctx, alt) {
  sky(ctx, '#7fd4e8', '#3fa8c8', '#1f6f9e');
  // sun rays through water
  for (let i = 0; i < 5; i++) {
    poly(ctx, [[40 + i * 110, 0], [86 + i * 110, 0], [140 + i * 110, 300], [70 + i * 110, 300]],
      'rgba(255,246,200,0.13)');
  }
  ellipse(ctx, 280, 6, 300, 26, 'rgba(255,255,255,0.35)');
  speckle(ctx, 63, 90, 30, 330, '#dff6fc', 1.6);
  // distant reef silhouettes
  poly(ctx, [[0, 320], [90, 262], [190, 320]], 'rgba(30,90,120,0.55)');
  poly(ctx, [[370, 322], [470, 258], [560, 318]], 'rgba(30,90,120,0.55)');
  // sandy floor
  poly(ctx, [[0, 344], [180, 326], [380, 340], [560, 330], [560, 420], [0, 420]], '#f2dfae');
  poly(ctx, [[0, 376], [220, 360], [460, 376], [560, 368], [560, 420], [0, 420]], '#e8d096');
  speckle(ctx, 88, 80, 350, 414, '#c9a86a', 1.5);
  // rocks
  ellipse(ctx, 84, 348, 62, 30, '#7a8a96');
  ellipse(ctx, 70, 334, 40, 22, '#8fa2ae');
  ellipse(ctx, 486, 350, 66, 32, '#7a8a96');
  ellipse(ctx, 502, 334, 42, 22, '#8fa2ae');
  ellipse(ctx, 280, 362, 52, 20, '#8fa2ae');
  // corals + anemones + seaweed
  coral(ctx, 70, 344, 1.1, '#ff8a7a');
  coral(ctx, 500, 346, 1.15, alt ? '#c99ae8' : '#ff7a9d'); // diff: coral colour
  coral(ctx, 168, 372, 0.8, '#ffb85c');
  coral(ctx, 402, 374, 0.8, '#ff8a7a');
  for (const [x, y, c] of [[128, 366, '#7fd1c0'], [452, 368, '#ffd166'], [322, 382, '#ff8fb0']]) {
    for (let i = 0; i < 9; i++) {
      const a = Math.PI + (i / 8) * Math.PI;
      line(ctx, x, y, x + Math.cos(a) * 17, y + Math.sin(a) * 17, c, 4);
      circle(ctx, x + Math.cos(a) * 17, y + Math.sin(a) * 17, 3.4, c);
    }
    ellipse(ctx, x, y + 3, 15, 8, c);
  }
  for (const x of [24, 44, 524, 544]) {
    ctx.beginPath();
    ctx.moveTo(x, 396);
    for (let y = 396; y > 286; y -= 16) ctx.lineTo(x + Math.sin(y / 26 + x) * 9, y);
    ctx.strokeStyle = '#2e9e6b';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
  // turtle
  ellipse(ctx, 392, 150, 46, 30, '#5e9e6a');
  ellipse(ctx, 392, 146, 36, 23, '#7cb86a');
  for (const [dx, dy] of [[-18, -6], [0, -12], [18, -6], [-9, 8], [11, 8]]) {
    poly(ctx, [[392 + dx - 10, 146 + dy], [392 + dx, 146 + dy - 8], [392 + dx + 10, 146 + dy],
      [392 + dx + 6, 146 + dy + 8], [392 + dx - 6, 146 + dy + 8]], '#4e8a58');
  }
  circle(ctx, 446, 142, 13, '#8fbf7a');
  circle(ctx, 450, 138, 2.4, '#17323e');
  ellipse(ctx, 362, 182, 17, 8, '#7cb86a', 0.7);
  ellipse(ctx, 424, 180, 17, 8, '#7cb86a', -0.7);
  ellipse(ctx, 352, 128, 15, 7, '#8fbf7a', -0.6);
  if (alt) flower(ctx, 392, 116, 1, '#ff8fb0'); // diff: flower on shell
  // fish school
  fish(ctx, 120, 110, 1, '#ffb85c', '#f28c38');
  fish(ctx, 196, 146, 0.8, '#ff8fb0', '#e86a9d');
  fish(ctx, 92, 190, 0.75, '#7fd1c0', '#4aa894');
  fish(ctx, 268, 92, 0.9, alt ? '#c99ae8' : '#ffd166', '#e8a83e'); // diff: fish colour
  fish(ctx, 470, 226, 0.85, '#7fb2e8', '#4a7fc9', -1);
  if (!alt) fish(ctx, 330, 210, 0.7, '#ff9d5c', '#e87a38'); // diff: fish missing
  // seahorse
  ctx.strokeStyle = '#f2b134';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(500, 128);
  ctx.quadraticCurveTo(478, 150, 492, 176);
  ctx.quadraticCurveTo(504, 198, 486, 208);
  ctx.stroke();
  circle(ctx, 504, 122, 11, '#f2b134');
  rect(ctx, 512, 118, 16, 7, '#f2b134');
  circle(ctx, 506, 119, 2.2, '#17323e');
  poly(ctx, [[496, 112], [488, 98], [504, 106]], '#e88a2e');
  ellipse(ctx, 484, 158, 12, 7, 'rgba(255,220,150,0.8)', -0.7);
  // octopus in a pot
  poly(ctx, [[216, 356], [264, 356], [256, 394], [224, 394]], '#b5543f');
  rect(ctx, 212, 348, 56, 11, '#c96a4a');
  ellipse(ctx, 240, 332, 24, 21, '#c97ab8');
  circle(ctx, 231, 330, 3.4, '#33203a');
  circle(ctx, 249, 330, 3.4, '#33203a');
  ctx.beginPath();
  ctx.arc(240, 338, 7, 0.2, Math.PI - 0.2);
  ctx.strokeStyle = '#33203a';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  for (const dx of [-22, -8, 8, 22]) {
    ctx.beginPath();
    ctx.moveTo(240 + dx, 348);
    ctx.quadraticCurveTo(240 + dx * 1.5, 362, 240 + dx * 1.3, 372);
    ctx.strokeStyle = '#c97ab8';
    ctx.lineWidth = 8;
    ctx.stroke();
  }
  if (alt) { // diff: bow on octopus
    poly(ctx, [[240, 312], [224, 302], [226, 320]], '#ffd166');
    poly(ctx, [[240, 312], [256, 302], [254, 320]], '#ffd166');
    circle(ctx, 240, 312, 5, '#f2b134');
  }
  // treasure chest, starfish, shells, bubbles
  roundRect(ctx, 96, 382, 58, 32, 5, '#7a4b32');
  ctx.beginPath();
  ctx.arc(125, 384, 29, Math.PI, Math.PI * 2);
  ctx.fillStyle = '#8a5a38';
  ctx.fill();
  rect(ctx, 118, 356, 14, 58, '#c9a24b');
  circle(ctx, 125, 390, 7, '#ffd166');
  if (!alt) { // diff: gold coins spill
    circle(ctx, 160, 410, 7, '#ffd166');
    circle(ctx, 174, 414, 6, '#f2b134');
    circle(ctx, 150, 416, 5.5, '#ffe9a8');
  }
  star(ctx, 356, 402, 15, '#ff9d5c');
  circle(ctx, 356, 402, 3, '#e87a38');
  star(ctx, 64, 404, 11, alt ? '#7fd1c0' : '#ff8fb0'); // diff: starfish colour
  for (const [x, y] of [[196, 408], [430, 410], [516, 402]]) {
    ctx.beginPath();
    ctx.arc(x, y, 12, Math.PI, Math.PI * 2);
    ctx.fillStyle = '#ffe3ec';
    ctx.fill();
    for (let i = -2; i <= 2; i++) line(ctx, x, y, x + i * 5, y - 11, '#e8a8c0', 2);
  }
  const bubbleCols = alt ? 5 : 8; // diff: bubble count
  for (let i = 0; i < bubbleCols; i++) {
    const x = 150 + (i % 3) * 13;
    const y = 268 - i * 24;
    ring(ctx, x, y, 5 + (i % 3) * 2, 'rgba(240,252,255,0.85)', 2);
    circle(ctx, x - 2, y - 2, 1.6, 'rgba(255,255,255,0.9)');
  }
  for (let i = 0; i < 6; i++) ring(ctx, 462 + (i % 2) * 12, 300 - i * 22, 4 + (i % 3) * 1.6, 'rgba(240,252,255,0.7)', 2);
}
