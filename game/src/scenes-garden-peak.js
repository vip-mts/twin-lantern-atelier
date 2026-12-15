// Chapters 3-4: a glasshouse garden and a snowy observatory peak.

import {
  W, H, sky, circle, ellipse, rect, roundRect, poly, line, ring, text,
  cloud, bird, star, speckle, glow, lantern, tree, flower, windowPane, seeded,
} from './paint-kit.js';

function pottedPlant(ctx, x, y, s, leaf, bloom) {
  poly(ctx, [[x - 17 * s, y], [x + 17 * s, y], [x + 12 * s, y + 30 * s], [x - 12 * s, y + 30 * s]], '#b5543f');
  rect(ctx, x - 19 * s, y - 7 * s, 38 * s, 9 * s, '#c96a4a');
  for (let i = -2; i <= 2; i++) {
    ellipse(ctx, x + i * 11 * s, y - 26 * s - (2 - Math.abs(i)) * 8 * s, 9 * s, 17 * s, leaf, i * 0.45);
  }
  if (bloom) {
    flower(ctx, x - 12 * s, y - 38 * s, s, bloom);
    flower(ctx, x + 13 * s, y - 44 * s, s * 0.9, bloom);
    flower(ctx, x + 1 * s, y - 54 * s, s * 0.85, bloom);
  }
}

function butterfly(ctx, x, y, s, wing) {
  ellipse(ctx, x - 9 * s, y - 4 * s, 10 * s, 7 * s, wing, -0.6);
  ellipse(ctx, x + 9 * s, y - 4 * s, 10 * s, 7 * s, wing, 0.6);
  ellipse(ctx, x - 7 * s, y + 6 * s, 8 * s, 6 * s, wing, 0.5);
  ellipse(ctx, x + 7 * s, y + 6 * s, 8 * s, 6 * s, wing, -0.5);
  ellipse(ctx, x, y, 3 * s, 10 * s, '#3c3c46');
  line(ctx, x, y - 8 * s, x - 7 * s, y - 17 * s, '#3c3c46', 1.6 * s);
  line(ctx, x, y - 8 * s, x + 7 * s, y - 17 * s, '#3c3c46', 1.6 * s);
}

export function paintGlasshouse(ctx, alt) {
  sky(ctx, '#bfe6d8', '#e8f6df', '#f7efce');
  glow(ctx, 84, 66, 80, 'rgba(255,230,150,0.5)');
  circle(ctx, 84, 66, 27, '#ffd97a');
  cloud(ctx, 300, 52, 0.8, 'rgba(255,255,255,0.9)');
  cloud(ctx, 470, 84, 0.65, 'rgba(255,255,255,0.85)');
  // glass dome arcs
  ctx.strokeStyle = 'rgba(90,140,140,0.55)';
  ctx.lineWidth = 4;
  for (const r of [150, 215, 280]) {
    ctx.beginPath();
    ctx.arc(280, 330, r, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    line(ctx, 280, 330, 280 + Math.cos(a) * 280, 330 + Math.sin(a) * 280, 'rgba(90,140,140,0.4)', 3);
  }
  circle(ctx, 280, 44, 9, '#5a8c8c');
  // hanging baskets
  for (const [x, y] of [[120, 128], [280, 96], [440, 128]]) {
    line(ctx, x, y - 52, x, y - 12, '#7a6a4a', 2.5);
    poly(ctx, [[x - 26, y], [x + 26, y], [x + 16, y + 20], [x - 16, y + 20]], '#8a5a38');
    circle(ctx, x - 14, y - 8, 14, '#4e9e5e');
    circle(ctx, x + 14, y - 8, 14, '#439153');
    circle(ctx, x, y - 18, 16, '#57ab68');
    flower(ctx, x - 10, y - 14, 0.8, '#ff8fb0');
    flower(ctx, x + 12, y - 10, 0.8, '#ffd166');
  }
  // back hedge + fountain
  poly(ctx, [[0, 300], [560, 300], [560, 420], [0, 420]], '#8fbf7a');
  for (let x = 16; x < W; x += 44) circle(ctx, x, 302, 26, x % 88 ? '#6fae5e' : '#7cb86a');
  ellipse(ctx, 280, 356, 86, 22, '#cbb98f');
  ellipse(ctx, 280, 350, 78, 18, '#7fc8d8');
  ellipse(ctx, 280, 348, 62, 13, '#a5dcea');
  rect(ctx, 272, 300, 16, 44, '#b8a67e');
  ellipse(ctx, 280, 302, 30, 9, '#cbb98f');
  ellipse(ctx, 280, 300, 24, 7, '#8fd0e0');
  circle(ctx, 280, 286, 8, '#cbb98f');
  ctx.strokeStyle = 'rgba(140,210,235,0.85)';
  ctx.lineWidth = 3;
  for (const dx of [-34, -17, 0, 17, 34]) {
    ctx.beginPath();
    ctx.moveTo(280, 282);
    ctx.quadraticCurveTo(280 + dx, 268, 280 + dx * 1.5, 300);
    ctx.stroke();
  }
  if (!alt) { // diff: frog on fountain rim
    ellipse(ctx, 338, 340, 11, 8, '#4e9e5e');
    circle(ctx, 332, 332, 4.5, '#4e9e5e');
    circle(ctx, 343, 332, 4.5, '#4e9e5e');
    circle(ctx, 332, 331, 1.8, '#223');
    circle(ctx, 343, 331, 1.8, '#223');
  }
  // stone path
  poly(ctx, [[252, 420], [308, 420], [292, 366], [268, 366]], '#d8c9a3');
  for (let i = 0; i < 4; i++) ellipse(ctx, 280, 378 + i * 12, 15 - i, 5, '#c4b28a');
  // plants row
  pottedPlant(ctx, 58, 344, 1.15, '#3f9e5e', '#ff8fb0');
  pottedPlant(ctx, 138, 356, 0.95, '#35854f', alt ? '#7fb2e8' : '#ffd166'); // diff: bloom colour
  pottedPlant(ctx, 428, 356, 0.95, '#3f9e5e', '#c99ae8');
  pottedPlant(ctx, 506, 344, 1.15, '#2f7d4a', '#ff8a5c');
  tree(ctx, 196, 352, 0.95, '#57ab68');
  tree(ctx, 368, 352, 0.95, '#4e9e5e');
  // apples on left tree: count changes
  const apples = alt ? [[178, 282], [214, 276], [196, 300]] : [[178, 282], [214, 276], [196, 300], [186, 262], [210, 300]];
  for (const [x, y] of apples) { circle(ctx, x, y, 6, '#d94f4f'); circle(ctx, x - 2, y - 2, 2, '#ffb3a3'); }
  for (const [x, y] of [[350, 284], [386, 278], [368, 302]]) { circle(ctx, x, y, 6, '#f2b134'); }
  // butterflies + bee
  butterfly(ctx, 150, 196, 1, alt ? '#7fb2e8' : '#ff9d5c'); // diff: butterfly colour
  butterfly(ctx, 420, 210, 0.8, '#c99ae8');
  if (!alt) butterfly(ctx, 310, 168, 0.7, '#ff8fb0'); // diff: third butterfly
  ellipse(ctx, 96, 250, 9, 7, '#ffd166');
  rect(ctx, 92, 244, 4, 12, '#3c3c46');
  rect(ctx, 99, 244, 4, 12, '#3c3c46');
  ellipse(ctx, 94, 240, 7, 4, 'rgba(255,255,255,0.8)', -0.5);
  // bench, watering can, sign, tools
  rect(ctx, 36, 392, 92, 9, '#8a5a38');
  rect(ctx, 36, 376, 92, 8, '#a87448');
  rect(ctx, 44, 401, 8, 16, '#6e452a');
  rect(ctx, 112, 401, 8, 16, '#6e452a');
  if (alt) { // diff: book appears on bench
    roundRect(ctx, 66, 382, 30, 10, 2, '#7a4b9e');
    rect(ctx, 79, 382, 3, 10, '#fff3dd');
  }
  poly(ctx, [[452, 388], [486, 388], [482, 414], [456, 414]], alt ? '#c94f4f' : '#2e7d8c'); // diff: can colour
  line(ctx, 452, 394, 430, 380, alt ? '#c94f4f' : '#2e7d8c', 7);
  circle(ctx, 428, 378, 6, '#8a8a96');
  ctx.beginPath();
  ctx.arc(469, 386, 13, Math.PI, Math.PI * 2);
  ctx.strokeStyle = '#5a5a66';
  ctx.lineWidth = 4;
  ctx.stroke();
  rect(ctx, 150, 392, 5, 26, '#6b4630');
  roundRect(ctx, 116, 376, 74, 22, 5, '#7a4b32');
  text(ctx, alt ? 'FERNS' : 'ROSES', 153, 388, 13, '#ffe9b8'); // diff: sign word
  const rnd = seeded(5);
  for (let i = 0; i < 34; i++) {
    flower(ctx, 14 + rnd() * 532, 404 + rnd() * 12, 0.55 + rnd() * 0.4,
      ['#ff8fb0', '#ffd166', '#ffffff', '#c99ae8'][i % 4]);
  }
  speckle(ctx, 21, 70, 320, 416, '#3f7d4a', 1.6);
}

function pine(ctx, x, y, s, snow = true) {
  rect(ctx, x - 4 * s, y - 16 * s, 8 * s, 18 * s, '#5b3a29');
  for (let i = 0; i < 3; i++) {
    const wdt = (46 - i * 11) * s;
    const ty = y - 14 * s - i * 30 * s;
    poly(ctx, [[x - wdt / 2, ty], [x + wdt / 2, ty], [x, ty - 42 * s]], i % 2 ? '#2f6e4f' : '#357a57');
    if (snow) poly(ctx, [[x - wdt / 4, ty - 20 * s], [x + wdt / 4, ty - 20 * s], [x, ty - 42 * s]], 'rgba(240,248,255,0.85)');
  }
}

export function paintObservatory(ctx, alt) {
  sky(ctx, '#16264d', '#2c4470', '#5e7fa8');
  speckle(ctx, 31, 120, 6, 190, '#ffffff', 1.4);
  // aurora ribbons
  for (const [col, off] of [['rgba(110,255,190,0.20)', 0], ['rgba(150,180,255,0.16)', 26]]) {
    ctx.beginPath();
    ctx.moveTo(-10, 92 + off);
    for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 78 + off + Math.sin(x / 74 + off) * 22);
    for (let x = W; x >= 0; x -= 20) ctx.lineTo(x, 118 + off + Math.sin(x / 74 + off) * 22);
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
  }
  circle(ctx, 78, 62, 24, '#f2ecd8');
  circle(ctx, 68, 54, 5, '#d8d0b8');
  circle(ctx, 88, 72, 4, '#d8d0b8');
  star(ctx, 210, 44, 6, '#ffe9a8');
  star(ctx, 452, 40, 5, '#ffe9a8');
  if (alt) star(ctx, 330, 96, 7, '#ffe9a8'); // diff: bright star appears
  // mountains
  poly(ctx, [[0, 268], [110, 150], [220, 268]], '#5e7fa8');
  poly(ctx, [[84, 182], [110, 150], [138, 184], [122, 176], [108, 188], [96, 174]], '#eef6ff');
  poly(ctx, [[150, 282], [300, 138], [450, 282]], '#4c6c96');
  poly(ctx, [[262, 176], [300, 138], [340, 178], [318, 166], [300, 182], [282, 164]], '#eef6ff');
  poly(ctx, [[380, 272], [486, 172], [560, 240], [560, 290], [380, 290]], '#5e7fa8');
  poly(ctx, [[458, 198], [486, 172], [514, 200], [496, 190], [484, 202], [472, 188]], '#eef6ff');
  // snow field
  poly(ctx, [[0, 282], [560, 262], [560, 420], [0, 420]], '#e8f2fb');
  poly(ctx, [[0, 330], [200, 312], [420, 330], [560, 318], [560, 420], [0, 420]], '#dbeaf8');
  speckle(ctx, 77, 90, 290, 414, '#ffffff', 1.8);
  // observatory dome + cottage
  rect(ctx, 330, 252, 118, 84, '#8a7a8e');
  rect(ctx, 330, 252, 118, 10, '#77687e');
  for (let x = 344; x < 448; x += 22) line(ctx, x, 262, x, 336, 'rgba(60,44,70,0.35)', 2);
  ctx.beginPath();
  ctx.arc(389, 254, 62, Math.PI, Math.PI * 2);
  ctx.fillStyle = '#c8d6e2';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(389, 254, 62, Math.PI, Math.PI * 2);
  ctx.strokeStyle = '#8fa6ba';
  ctx.lineWidth = 4;
  ctx.stroke();
  // telescope slit + tube angle changes
  const ang = alt ? -0.95 : -0.55; // diff: telescope raised
  ctx.save();
  ctx.translate(389, 238);
  ctx.rotate(ang);
  roundRect(ctx, -9, -96, 18, 96, 7, '#e8b34b');
  roundRect(ctx, -12, -108, 24, 20, 6, '#c94f4f');
  circle(ctx, 0, -98, 7, '#bfe6f2');
  ctx.restore();
  rect(ctx, 374, 292, 30, 44, '#5b3a29');
  circle(ctx, 398, 314, 2.6, '#ffd166');
  windowPane(ctx, 340, 276, 20, 24, true);
  windowPane(ctx, 418, 276, 20, 24, !alt); // diff: window goes dark
  // cottage left
  rect(ctx, 64, 272, 104, 66, '#a87448');
  for (let y = 284; y < 338; y += 13) line(ctx, 64, y, 168, y, 'rgba(90,55,30,0.4)', 2);
  poly(ctx, [[52, 274], [116, 232], [180, 274]], '#7a4b32');
  poly(ctx, [[52, 274], [116, 232], [180, 274], [168, 274], [116, 242], [64, 274]], '#eef6ff');
  rect(ctx, 140, 238, 16, 30, '#8a8a96');
  if (!alt) { // diff: chimney smoke
    circle(ctx, 148, 228, 8, 'rgba(240,246,252,0.85)');
    circle(ctx, 156, 212, 11, 'rgba(240,246,252,0.7)');
    circle(ctx, 168, 194, 14, 'rgba(240,246,252,0.5)');
  }
  windowPane(ctx, 78, 288, 22, 26, true);
  windowPane(ctx, 128, 288, 22, 26, true);
  rect(ctx, 104, 300, 24, 38, alt ? '#2e7d8c' : '#c94f4f'); // diff: door colour
  // pines
  pine(ctx, 34, 356, 1.1);
  pine(ctx, 206, 348, 0.95);
  pine(ctx, 262, 366, 1.2);
  pine(ctx, 492, 352, 1.05);
  pine(ctx, 536, 380, 1.3);
  if (!alt) pine(ctx, 452, 330, 0.7); // diff: small pine missing
  // snowman
  circle(ctx, 150, 386, 24, '#ffffff');
  circle(ctx, 150, 350, 17, '#ffffff');
  circle(ctx, 150, 324, 12, '#ffffff');
  circle(ctx, 146, 322, 1.8, '#223');
  circle(ctx, 154, 322, 1.8, '#223');
  poly(ctx, [[150, 326], [166, 330], [150, 332]], '#f28c38');
  rect(ctx, 136, 334, 28, 7, '#c94f4f');
  rect(ctx, 144, 341, 9, 20, '#c94f4f');
  circle(ctx, 150, 348, 2.4, '#223');
  circle(ctx, 150, 358, 2.4, '#223');
  line(ctx, 134, 348, 112, 332, '#7a4b32', 4);
  line(ctx, 166, 348, alt ? 190 : 188, alt ? 330 : 362, '#7a4b32', 4); // diff: arm raised
  // sled, lantern, footprints, fox
  poly(ctx, [[300, 392], [366, 392], [356, 404], [308, 404]], '#b5543f');
  line(ctx, 300, 406, 372, 406, '#7a4b32', 4);
  line(ctx, 366, 392, 380, 384, '#7a4b32', 4);
  lantern(ctx, 282, 372, 0.85, '#ffb85c');
  for (let i = 0; i < 6; i++) ellipse(ctx, 196 + i * 17, 402 - (i % 2) * 7, 6, 3.4, 'rgba(150,180,210,0.6)', 0.4);
  ellipse(ctx, 470, 398, 22, 12, '#e07b39');
  circle(ctx, 492, 388, 10, '#e07b39');
  poly(ctx, [[485, 381], [486, 370], [492, 379]], '#e07b39');
  poly(ctx, [[494, 379], [499, 369], [501, 380]], '#e07b39');
  ellipse(ctx, 500, 393, 7, 5, '#fff3dd');
  circle(ctx, 494, 386, 1.8, '#223');
  poly(ctx, [[450, 394], [424, 384], [430, 404], [452, 406]], '#e07b39');
  poly(ctx, [[424, 384], [414, 390], [430, 404]], '#fff3dd');
  rect(ctx, 458, 406, 7, 12, '#c9642c');
  rect(ctx, 482, 406, 7, 12, '#c9642c');
  // sign
  rect(ctx, 226, 300, 6, 44, '#6b4630');
  roundRect(ctx, 192, 286, 76, 22, 5, '#7a4b32');
  text(ctx, alt ? 'PEAK 8' : 'PEAK 5', 230, 298, 13, '#ffe9b8'); // diff: sign number
}
