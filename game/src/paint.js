// paint.js — tiny canvas primitives every scene is built from.
// One job: shapes. No game state lives here.

export function rect(g, x, y, w, h, fill) {
  g.fillStyle = fill;
  g.fillRect(x, y, w, h);
}

export function roundRect(g, x, y, w, h, r, fill) {
  g.fillStyle = fill;
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
}

export function circle(g, x, y, r, fill) {
  g.fillStyle = fill;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
}

export function ring(g, x, y, r, width, stroke) {
  g.strokeStyle = stroke;
  g.lineWidth = width;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.stroke();
}

export function line(g, x1, y1, x2, y2, width, stroke) {
  g.strokeStyle = stroke;
  g.lineWidth = width;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.stroke();
}

export function poly(g, points, fill) {
  g.fillStyle = fill;
  g.beginPath();
  g.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) g.lineTo(points[i][0], points[i][1]);
  g.closePath();
  g.fill();
}

export function ellipse(g, x, y, rx, ry, fill, rot = 0) {
  g.fillStyle = fill;
  g.beginPath();
  g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  g.fill();
}

export function text(g, str, x, y, size, fill, align = 'center', weight = '700') {
  g.fillStyle = fill;
  g.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  g.textAlign = align;
  g.textBaseline = 'middle';
  g.fillText(str, x, y);
}

// A toothed gear: rim, teeth, hub and spokes. `teeth` is a difference knob.
export function gear(g, x, y, r, teeth, body, hub) {
  g.fillStyle = body;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    g.save();
    g.translate(x, y);
    g.rotate(a);
    g.fillRect(r * 0.78, -r * 0.13, r * 0.34, r * 0.26);
    g.restore();
  }
  circle(g, x, y, r * 0.86, body);
  circle(g, x, y, r * 0.58, hub);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.4;
    circle(g, x + Math.cos(a) * r * 0.4, y + Math.sin(a) * r * 0.4, r * 0.13, body);
  }
  circle(g, x, y, r * 0.18, body);
}

// A wall clock. hour/min are angles in radians from twelve, clockwise.
export function clockFace(g, x, y, r, hourAngle, minAngle, rim, face, hand) {
  circle(g, x, y, r, rim);
  circle(g, x, y, r * 0.88, face);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const big = i % 3 === 0;
    line(
      g,
      x + Math.sin(a) * r * (big ? 0.68 : 0.76),
      y - Math.cos(a) * r * (big ? 0.68 : 0.76),
      x + Math.sin(a) * r * 0.82,
      y - Math.cos(a) * r * 0.82,
      big ? 4 : 2,
      hand,
    );
  }
  line(g, x, y, x + Math.sin(hourAngle) * r * 0.48, y - Math.cos(hourAngle) * r * 0.48, 6, hand);
  line(g, x, y, x + Math.sin(minAngle) * r * 0.72, y - Math.cos(minAngle) * r * 0.72, 4, hand);
  circle(g, x, y, r * 0.09, rim);
}

// A potted plant: pot, soil, and `leaves` fanned leaves.
export function pottedPlant(g, x, y, s, pot, leaf, leaves = 7) {
  poly(g, [[x - 22 * s, y], [x + 22 * s, y], [x + 16 * s, y + 34 * s], [x - 16 * s, y + 34 * s]], pot);
  rect(g, x - 24 * s, y - 6 * s, 48 * s, 9 * s, pot);
  for (let i = 0; i < leaves; i++) {
    const t = leaves === 1 ? 0.5 : i / (leaves - 1);
    const a = -Math.PI / 2 + (t - 0.5) * 1.7;
    const len = (38 + (i % 3) * 9) * s;
    const tipX = x + Math.cos(a) * len;
    const tipY = y - 4 * s + Math.sin(a) * len;
    line(g, x, y - 2 * s, tipX, tipY, 3 * s, leaf);
    ellipse(g, tipX, tipY, 11 * s, 5.5 * s, leaf, a);
  }
}

// A row of book spines with deterministic heights and colours.
export function bookRow(g, x, yBase, count, palette, seed = 0) {
  let cx = x;
  for (let i = 0; i < count; i++) {
    const w = 13 + ((i * 7 + seed) % 4) * 3;
    const h = 44 + ((i * 11 + seed * 3) % 5) * 7;
    rect(g, cx, yBase - h, w, h, palette[(i + seed) % palette.length]);
    rect(g, cx + 2, yBase - h + 6, w - 4, 3, 'rgba(255,244,214,0.75)');
    cx += w + 2;
  }
  return cx;
}

// A five-point star sparkle (four-point diamond reads better at thumbnail size).
export function sparkle(g, x, y, r, fill) {
  poly(g, [[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28],
           [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28]], fill);
}

// Deterministic pseudo-random in [0,1) from an integer seed. Scenes never
// call Math.random, so both panels always share the same base picture.
export function seeded(n) {
  let v = (n * 2654435761) % 4294967296;
  v = (v ^ (v >> 13)) % 4294967296;
  v = (v * 1274126177) % 4294967296;
  return ((v ^ (v >> 16)) >>> 0) / 4294967296;
}
