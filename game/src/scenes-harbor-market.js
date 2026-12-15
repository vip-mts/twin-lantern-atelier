// Chapters 1-2: a dawn harbour and a lantern night market.
// paint(ctx, alt) draws the original when alt is false and the
// altered twin when alt is true; each named flip is one difference.

import {
  W, H, sky, circle, ellipse, rect, roundRect, poly, line, ring, text,
  cloud, bird, star, speckle, glow, lantern, flower, windowPane,
} from './paint-kit.js';

function boat(ctx, x, y, s, hull, sail, flag) {
  poly(ctx, [[x - 44 * s, y], [x + 44 * s, y], [x + 30 * s, y + 20 * s], [x - 28 * s, y + 20 * s]], hull);
  rect(ctx, x - 46 * s, y - 5 * s, 92 * s, 7 * s, '#7a4b32');
  line(ctx, x, y - 4 * s, x, y - 78 * s, '#5b3a29', 3.5 * s);
  poly(ctx, [[x + 4 * s, y - 74 * s], [x + 4 * s, y - 10 * s], [x + 38 * s, y - 12 * s]], sail);
  poly(ctx, [[x - 4 * s, y - 66 * s], [x - 4 * s, y - 12 * s], [x - 30 * s, y - 14 * s]], 'rgba(255,248,230,0.92)');
  poly(ctx, [[x, y - 78 * s], [x + 20 * s, y - 72 * s], [x, y - 66 * s]], flag);
  circle(ctx, x - 18 * s, y + 9 * s, 4.5 * s, '#ffe9b8');
  circle(ctx, x + 2 * s, y + 9 * s, 4.5 * s, '#ffe9b8');
  circle(ctx, x + 22 * s, y + 9 * s, 4.5 * s, '#ffe9b8');
}

export function paintHarbour(ctx, alt) {
  sky(ctx, '#8fd0e8', '#f7d9a8', '#f9e8c9');
  glow(ctx, 452, 74, 90, 'rgba(255,214,130,0.55)');
  circle(ctx, 452, 74, 30, '#ffd97a');
  circle(ctx, 452, 74, 24, '#ffe9a8');
  cloud(ctx, 96, 58, 1, 'rgba(255,255,255,0.92)');
  cloud(ctx, 262, 40, 0.75, 'rgba(255,255,255,0.85)');
  cloud(ctx, 382, 104, 0.6, 'rgba(255,244,220,0.8)');
  bird(ctx, 150, 96, 1, '#3d5a73');
  bird(ctx, 196, 76, 0.8, '#3d5a73');
  if (!alt) bird(ctx, 322, 66, 0.9, '#3d5a73'); // diff: gull gone
  // distant headland + cottages
  poly(ctx, [[0, 196], [120, 150], [238, 186], [300, 210], [0, 226]], '#7fae8e');
  poly(ctx, [[0, 210], [150, 178], [300, 214], [300, 232], [0, 236]], '#679c7c');
  for (const [x, y, c] of [[52, 176, '#fff3dd'], [104, 164, '#ffe3c2'], [158, 180, '#fff3dd']]) {
    rect(ctx, x, y, 30, 22, c);
    poly(ctx, [[x - 4, y], [x + 15, y - 14], [x + 34, y]], '#b5543f');
    windowPane(ctx, x + 10, y + 6, 10, 12, false);
  }
  // lighthouse on the right rocks
  poly(ctx, [[452, 252], [560, 226], [560, 300], [446, 300]], '#8a7a68');
  poly(ctx, [[466, 252], [520, 240], [548, 268], [480, 282]], '#776755');
  for (let i = 0; i < 4; i++) {
    const y = 196 - i * 34;
    const wdt = 40 - i * 4;
    poly(ctx, [[498 - wdt / 2, y], [498 + wdt / 2, y], [498 + wdt / 2 - 2, y - 34], [498 - wdt / 2 + 2, y - 34]],
      i % 2 === 0 ? '#f6f0e2' : '#c94f4f');
  }
  rect(ctx, 480, 52, 36, 10, '#4a3428');
  windowPane(ctx, 487, 62, 22, 20, alt); // diff: lamp lit in twin
  poly(ctx, [[476, 52], [498, 32], [520, 52]], '#4a3428');
  circle(ctx, 498, 30, 4, '#c94f4f');
  windowPane(ctx, 490, 128, 16, 20, false);
  rect(ctx, 489, 216, 18, 34, '#5b3a29');
  circle(ctx, 503, 234, 2.4, '#ffd166');
  // sea
  const sea = ctx.createLinearGradient(0, 232, 0, H);
  sea.addColorStop(0, '#3f9db8');
  sea.addColorStop(1, '#1f6f8e');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 232, W, H - 232);
  speckle(ctx, 41, 130, 244, 404, '#cdeef7', 2.2);
  for (let i = 0; i < 9; i++) {
    const y = 252 + i * 18;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 14) ctx.lineTo(x, y + Math.sin(x / 34 + i * 1.7) * 2.4);
    ctx.strokeStyle = 'rgba(220,245,252,0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ellipse(ctx, 452, 262, 52, 7, 'rgba(255,220,150,0.4)');
  // boats
  boat(ctx, 128, 300, 1.05, alt ? '#7a4b9e' : '#2e7d8c', '#fff6e0', '#e4572e'); // diff: hull colour
  boat(ctx, 330, 322, 0.82, '#b5543f', '#ffe9c9', alt ? '#2e9e6b' : '#f2b134'); // diff: flag colour
  boat(ctx, 238, 262, 0.5, '#40618c', '#ffffff', '#c94f4f');
  // buoy + reflection
  poly(ctx, [[420, 336], [438, 336], [434, 356], [424, 356]], '#e4572e');
  rect(ctx, 420, 344, 18, 5, '#fff3dd');
  circle(ctx, 429, 330, 5, alt ? '#ffd166' : '#c94f4f'); // diff: buoy light
  ellipse(ctx, 429, 364, 18, 4, 'rgba(255,255,255,0.35)');
  // foreground quay
  poly(ctx, [[0, 384], [560, 368], [560, 420], [0, 420]], '#9c7b5e');
  poly(ctx, [[0, 384], [560, 368], [560, 380], [0, 396]], '#b08a68');
  for (let x = 18; x < W; x += 56) line(ctx, x, 392, x - 8, 418, 'rgba(90,62,40,0.45)', 2);
  // crates, barrels, rope, cat
  for (const [x, y] of [[36, 348], [76, 354], [56, 322]]) {
    rect(ctx, x, y, 38, 34, '#c99a63');
    rect(ctx, x, y, 38, 6, '#a87c4c');
    line(ctx, x, y + 34, x + 38, y, '#a87c4c', 3);
    line(ctx, x, y, x + 38, y + 34, '#a87c4c', 3);
  }
  if (!alt) { // diff: fish basket missing in twin
    poly(ctx, [[128, 366], [164, 366], [158, 390], [134, 390]], '#8a5a38');
    ellipse(ctx, 146, 364, 20, 7, '#6e452a');
    ellipse(ctx, 140, 360, 11, 5, '#bcd8e2', -0.4);
    ellipse(ctx, 154, 359, 11, 5, '#9fc6d6', 0.4);
  }
  for (const x of [486, 516]) {
    roundRect(ctx, x, 344, 26, 40, 7, '#8a5a38');
    rect(ctx, x, 354, 26, 5, '#5b3a29');
    rect(ctx, x, 372, 26, 5, '#5b3a29');
  }
  ring(ctx, 210, 388, 17, '#d9b380', 5);
  ring(ctx, 210, 388, 10, '#c4a06e', 4);
  // harbour cat on a crate
  ellipse(ctx, 95, 314, 15, 10, '#3c3c46');
  circle(ctx, 108, 303, 9, '#3c3c46');
  poly(ctx, [[101, 298], [103, 288], [108, 296]], '#3c3c46');
  poly(ctx, [[110, 296], [115, 287], [117, 297]], '#3c3c46');
  circle(ctx, 105, 302, 1.8, '#ffd166');
  circle(ctx, 112, 302, 1.8, '#ffd166');
  ctx.beginPath();
  ctx.arc(78, 308, 13, Math.PI * 0.7, Math.PI * 1.7);
  ctx.strokeStyle = '#3c3c46';
  ctx.lineWidth = 5;
  ctx.stroke();
  // signpost
  rect(ctx, 268, 330, 6, 56, '#6b4630');
  roundRect(ctx, 232, 318, 84, 24, 5, '#7a4b32');
  text(ctx, alt ? 'PIER 9' : 'PIER 6', 274, 331, 15, '#ffe9b8'); // diff: sign number
  // bunting between masts of quay lamps
  line(ctx, 180, 330, 420, 322, 'rgba(90,62,40,0.7)', 2);
  const bunt = ['#e4572e', '#f2b134', '#2e9e6b', '#3f7fbf', '#c94f8e'];
  for (let i = 0; i < 9; i++) {
    if (alt && i === 7) continue; // diff: one pennant missing
    const x = 192 + i * 27;
    const y = 329 - i * 0.9 + Math.sin(i / 8 * Math.PI) * 7;
    poly(ctx, [[x, y], [x + 16, y - 1], [x + 8, y + 15]], bunt[i % bunt.length]);
  }
  rect(ctx, 176, 328, 7, 58, '#4a3428');
  rect(ctx, 418, 320, 7, 62, '#4a3428');
  lantern(ctx, 179, 318, 0.8, '#ffb85c');
  lantern(ctx, 421, 310, 0.8, '#ffb85c');
  flower(ctx, 30, 404, 0.9, '#e88bb0');
  flower(ctx, 528, 402, 0.9, '#f2b134');
  flower(ctx, 352, 406, 0.8, '#e88bb0');
}

function stall(ctx, x, y, w, awning, goods) {
  rect(ctx, x, y + 44, w, 86, '#6e4a33');
  rect(ctx, x + 6, y + 58, w - 12, 66, '#3d2b3f');
  for (let i = 0; i < 6; i++) {
    poly(ctx, [[x - 6 + i * (w + 12) / 6, y + 46], [x - 6 + (i + 1) * (w + 12) / 6, y + 46],
      [x + 4 + (i + 0.5) * (w - 8) / 6, y]], i % 2 ? '#fff3dd' : awning);
  }
  rect(ctx, x - 4, y + 42, w + 8, 8, awning);
  roundRect(ctx, x + w / 2 - 44, y + 20, 88, 27, 9, 'rgba(36,22,48,0.88)');
  goods(x, y);
  rect(ctx, x - 2, y + 122, w + 4, 10, '#8a5a38');
}

export function paintMarket(ctx, alt) {
  sky(ctx, '#241b3f', '#4a2c5e', '#7a3b5e');
  speckle(ctx, 7, 90, 8, 150, '#ffffff', 1.3);
  circle(ctx, 486, 58, 26, '#f7ead0');
  circle(ctx, 476, 50, 22, '#3a2760');
  star(ctx, 70, 44, 6, '#ffe9a8');
  star(ctx, 180, 30, 4.5, '#ffe9a8');
  if (!alt) star(ctx, 330, 52, 5.5, '#ffe9a8'); // diff: star gone
  // rooftops silhouette
  poly(ctx, [[0, 150], [70, 118], [140, 150], [210, 112], [290, 150], [370, 120], [450, 150], [560, 126], [560, 210], [0, 210]], '#2e2148');
  windowPane(ctx, 44, 158, 18, 24, true);
  windowPane(ctx, 120, 166, 18, 24, alt); // diff: window lights up
  windowPane(ctx, 248, 156, 18, 24, true);
  windowPane(ctx, 392, 162, 18, 24, false);
  windowPane(ctx, 500, 154, 18, 24, true);
  // lantern strings
  for (const [y0, sag] of [[86, 34], [128, 26]]) {
    ctx.beginPath();
    for (let x = -10; x <= W + 10; x += 12) {
      const y = y0 + Math.sin((x + 10) / (W + 20) * Math.PI) * sag;
      if (x === -10) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(20,12,30,0.8)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
  const lampCols = ['#ff8a5c', '#ffd166', '#ff6b9d', '#7fd1c0', '#ffb85c'];
  for (let i = 0; i < 7; i++) {
    const x = 46 + i * 78;
    const y = 92 + Math.sin((x + 10) / 580 * Math.PI) * 34;
    lantern(ctx, x, y + 22, 0.95, lampCols[i % lampCols.length]);
  }
  for (let i = 0; i < 6; i++) {
    if (alt && i === 2) continue; // diff: lantern missing
    const x = 84 + i * 82;
    const y = 132 + Math.sin((x + 10) / 580 * Math.PI) * 26;
    lantern(ctx, x, y + 18, 0.7, lampCols[(i + 2) % lampCols.length]);
  }
  // ground
  poly(ctx, [[0, 330], [560, 330], [560, 420], [0, 420]], '#4a3350');
  for (let i = 0; i < 26; i++) {
    const rndX = (i * 83) % 540 + 10;
    ellipse(ctx, rndX, 348 + (i % 4) * 18, 26, 7, 'rgba(255,220,180,0.10)');
  }
  // three stalls
  stall(ctx, 18, 196, 150, '#c94f4f', (x, y) => {
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
      circle(ctx, x + 24 + c * 26, y + 78 + r * 20, 10,
        ['#f28c38', '#e4572e', '#f2b134', '#d94f70'][(r + c) % 4]);
      circle(ctx, x + 20 + c * 26, y + 74 + r * 20, 3, 'rgba(255,255,255,0.45)');
    }
    text(ctx, 'FRUIT', x + 75, y + 34, 15, '#ffe9b8');
  });
  stall(ctx, 205, 186, 150, alt ? '#2e7d8c' : '#7a4b9e', (x, y) => { // diff: awning colour
    for (let i = 0; i < 4; i++) {
      const jx = x + 26 + i * 34;
      roundRect(ctx, jx - 11, y + 74, 22, 40, 6, ['#ffd166', '#ff8a5c', '#7fd1c0', '#ff6b9d'][i]);
      rect(ctx, jx - 8, y + 66, 16, 9, '#8a5a38');
      circle(ctx, jx, y + 92, 6, 'rgba(255,255,255,0.5)');
    }
    text(ctx, alt ? 'SPICE' : 'SWEETS', x + 75, y + 34, 15, '#ffe9b8'); // diff: stall sign
  });
  stall(ctx, 392, 196, 150, '#2e9e6b', (x, y) => {
    for (let i = 0; i < 3; i++) {
      const px = x + 32 + i * 44;
      poly(ctx, [[px - 15, y + 112], [px + 15, y + 112], [px + 10, y + 88], [px - 10, y + 88]], '#b5543f');
      circle(ctx, px, y + 76, 15, '#3f9e5e');
      circle(ctx, px - 11, y + 84, 10, '#35854f');
      circle(ctx, px + 11, y + 84, 10, '#35854f');
      flower(ctx, px - 6, y + 70, 0.8, '#ff8fb0');
      flower(ctx, px + 8, y + 80, 0.7, '#ffd166');
    }
    text(ctx, 'PLANTS', x + 75, y + 34, 15, '#ffe9b8');
  });
  // cat on the fruit stall counter, dog by plants
  ellipse(ctx, 150, 318, 16, 10, '#f2e3c9');
  circle(ctx, 164, 308, 9, '#f2e3c9');
  poly(ctx, [[157, 302], [159, 292], [164, 300]], '#f2e3c9');
  poly(ctx, [[166, 300], [171, 291], [173, 301]], '#f2e3c9');
  circle(ctx, 161, 307, 1.8, '#333');
  circle(ctx, 168, 307, 1.8, '#333');
  if (!alt) { // diff: collar bell
    ring(ctx, 160, 316, 6, '#c94f4f', 3);
    circle(ctx, 160, 323, 3.5, '#ffd166');
  }
  ellipse(ctx, 478, 368, 24, 15, '#c98d5e');
  circle(ctx, 502, 354, 12, '#c98d5e');
  ellipse(ctx, 496, 342, 6, 11, '#a87448', 0.4);
  circle(ctx, 506, 352, 2, '#333');
  if (alt) ring(ctx, 494, 364, 9, '#2e9e6b', 4); // diff: dog collar
  ellipse(ctx, 514, 359, 7, 5, '#e8c39a');
  rect(ctx, 458, 378, 8, 20, '#b57f52');
  rect(ctx, 488, 378, 8, 20, '#b57f52');
  ctx.beginPath();
  ctx.arc(452, 356, 14, Math.PI * 0.9, Math.PI * 1.9);
  ctx.strokeStyle = '#c98d5e';
  ctx.lineWidth = 6;
  ctx.stroke();
  // crates + guitar case + string lights on ground
  rect(ctx, 196, 352, 42, 36, '#8a5a38');
  line(ctx, 196, 352, 238, 388, '#6e452a', 3);
  line(ctx, 238, 352, 196, 388, '#6e452a', 3);
  if (alt) circle(ctx, 217, 344, 13, '#f28c38'); // diff: pumpkin appears
  ellipse(ctx, 316, 378, 34, 15, '#5e3a5e', -0.25);
  rect(ctx, 338, 356, 30, 9, '#5e3a5e');
  circle(ctx, 308, 376, 9, '#2e2148');
  for (let i = 0; i < 8; i++) circle(ctx, 30 + i * 72, 408, 4, lampCols[i % lampCols.length]);
  speckle(ctx, 99, 60, 336, 416, '#ffe9c9', 1.4);
}
