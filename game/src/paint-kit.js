// Shared drawing helpers for the six hand-painted scenes.
// Every scene is drawn twice from the same code; the altered copy
// flips a handful of named details, so the pair stays near-identical.

export const W = 560;
export const H = 420;

export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function sky(ctx, top, mid, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, top);
  g.addColorStop(0.55, mid);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function ring(ctx, x, y, r, stroke, width = 3) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function text(ctx, str, x, y, size, fill, align = 'center', weight = 700) {
  ctx.fillStyle = fill;
  ctx.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

export function cloud(ctx, x, y, s, fill) {
  ellipse(ctx, x, y, 34 * s, 13 * s, fill);
  ellipse(ctx, x - 22 * s, y + 4 * s, 22 * s, 10 * s, fill);
  ellipse(ctx, x + 24 * s, y + 4 * s, 24 * s, 11 * s, fill);
  ellipse(ctx, x + 2 * s, y - 8 * s, 20 * s, 12 * s, fill);
}

export function bird(ctx, x, y, s, stroke) {
  ctx.beginPath();
  ctx.arc(x - 7 * s, y, 7 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 7 * s, y, 7 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2 * s;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function star(ctx, x, y, r, fill) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function speckle(ctx, seed, count, y0, y1, fill, maxR = 1.6) {
  const rnd = seeded(seed);
  ctx.fillStyle = fill;
  for (let i = 0; i < count; i++) {
    const x = rnd() * W;
    const y = y0 + rnd() * (y1 - y0);
    ctx.globalAlpha = 0.12 + rnd() * 0.3;
    ctx.beginPath();
    ctx.arc(x, y, 0.6 + rnd() * maxR, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function glow(ctx, x, y, r, fill) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, fill);
  g.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function lantern(ctx, x, y, s, body, cap = '#5b3a29') {
  glow(ctx, x, y, 34 * s, 'rgba(255,205,110,0.35)');
  line(ctx, x, y - 26 * s, x, y - 12 * s, cap, 2 * s);
  ellipse(ctx, x, y, 13 * s, 16 * s, body);
  ellipse(ctx, x, y, 7 * s, 16 * s, 'rgba(255,255,255,0.22)');
  rect(ctx, x - 7 * s, y - 18 * s, 14 * s, 5 * s, cap);
  rect(ctx, x - 7 * s, y + 13 * s, 14 * s, 5 * s, cap);
  line(ctx, x, y + 18 * s, x, y + 27 * s, '#c94f4f', 2.5 * s);
}

export function tree(ctx, x, y, s, leaf, trunk = '#6b4630') {
  rect(ctx, x - 4 * s, y - 34 * s, 8 * s, 36 * s, trunk);
  circle(ctx, x, y - 58 * s, 30 * s, leaf);
  circle(ctx, x - 24 * s, y - 42 * s, 21 * s, leaf);
  circle(ctx, x + 24 * s, y - 42 * s, 22 * s, leaf);
  circle(ctx, x - 10 * s, y - 70 * s, 16 * s, 'rgba(255,255,255,0.16)');
}

export function flower(ctx, x, y, s, petal, centre = '#ffd166') {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    circle(ctx, x + Math.cos(a) * 5 * s, y + Math.sin(a) * 5 * s, 4.2 * s, petal);
  }
  circle(ctx, x, y, 3.4 * s, centre);
}

export function windowPane(ctx, x, y, w, h, lit, frame = '#4a3428') {
  rect(ctx, x - 2, y - 2, w + 4, h + 4, frame);
  rect(ctx, x, y, w, h, lit ? '#ffd98a' : '#33455e');
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2);
  if (lit) glow(ctx, x + w / 2, y + h / 2, w * 1.1, 'rgba(255,205,110,0.28)');
}
