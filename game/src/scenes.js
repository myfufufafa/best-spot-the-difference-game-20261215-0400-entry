// scenes.js — the four twin pictures. Each scene is drawn twice from the
// same code; `variant` 1 flips exactly the ten listed differences, so the
// pair is near-identical by construction and every difference is fair.
import {
  rect, roundRect, circle, ring, line, poly, ellipse, text,
  gear, clockFace, pottedPlant, bookRow, sparkle, seeded,
} from './paint.js';

export const PANEL_W = 560;
export const PANEL_H = 420;

export const SCENES = [
  {
    id: 'atelier',
    name: "Scene 1 · The Clockmaker's Atelier",
    seconds: 150,
    differences: [
      { x: 138, y: 118, r: 44, label: 'the big clock tells a different time' },
      { x: 472, y: 92, r: 38, label: 'the moon changed phase' },
      { x: 322, y: 84, r: 40, label: 'the hanging gear lost teeth' },
      { x: 62, y: 196, r: 36, label: 'a jar on the shelf changed colour' },
      { x: 242, y: 178, r: 38, label: 'a book lost its gold band' },
      { x: 62, y: 286, r: 40, label: 'the desk lamp shade changed colour' },
      { x: 300, y: 316, r: 40, label: 'the wrench vanished from the bench' },
      { x: 492, y: 348, r: 42, label: "the cat's tail points the other way" },
      { x: 212, y: 386, r: 42, label: 'the rug gained a stripe' },
      { x: 404, y: 300, r: 38, label: 'the small clock lost its second hand' },
    ],
  },
  {
    id: 'greenhouse',
    name: 'Scene 2 · The Glass Greenhouse',
    seconds: 135,
    differences: [
      { x: 492, y: 66, r: 42, label: 'the sun lost two rays' },
      { x: 108, y: 128, r: 40, label: 'a hanging pot is missing' },
      { x: 300, y: 150, r: 42, label: 'the tall plant grew extra leaves' },
      { x: 448, y: 196, r: 38, label: 'the butterfly changed wing colour' },
      { x: 150, y: 262, r: 40, label: 'a flower changed colour' },
      { x: 306, y: 282, r: 40, label: 'the watering can lost its drops' },
      { x: 66, y: 330, r: 38, label: 'the thermometer rose' },
      { x: 250, y: 372, r: 42, label: 'a stepping stone cracked' },
      { x: 486, y: 330, r: 40, label: 'the bee lost a stripe' },
      { x: 196, y: 206, r: 38, label: 'a pot lost its painted stripe' },
    ],
  },
  {
    id: 'train',
    name: 'Scene 3 · The Night Train Cabin',
    seconds: 120,
    differences: [
      { x: 150, y: 140, r: 46, label: 'a star vanished from the window' },
      { x: 420, y: 74, r: 42, label: 'a suitcase changed colour' },
      { x: 512, y: 150, r: 38, label: 'the curtain lost its dots' },
      { x: 300, y: 262, r: 40, label: 'the tea stopped steaming' },
      { x: 120, y: 300, r: 42, label: 'the newspaper headline changed' },
      { x: 472, y: 238, r: 38, label: "the conductor's hat changed colour" },
      { x: 256, y: 340, r: 42, label: 'a seat button is missing' },
      { x: 356, y: 168, r: 38, label: 'the cabin lamp went dim' },
      { x: 392, y: 330, r: 38, label: 'the ticket vanished from the table' },
      { x: 64, y: 66, r: 38, label: 'the cabin clock tells a different time' },
    ],
  },
  {
    id: 'observatory',
    name: 'Scene 4 · The Observatory Deck',
    seconds: 105,
    differences: [
      { x: 120, y: 84, r: 44, label: 'a constellation star is missing' },
      { x: 452, y: 92, r: 44, label: 'the ringed planet lost its ring' },
      { x: 315, y: 215, r: 46, label: 'the telescope band changed colour' },
      { x: 92, y: 248, r: 42, label: 'the star chart line moved' },
      { x: 472, y: 262, r: 42, label: 'the globe continent changed shape' },
      { x: 238, y: 62, r: 42, label: 'the comet tail grew longer' },
      { x: 374, y: 322, r: 40, label: 'a moon phase changed' },
      { x: 154, y: 340, r: 40, label: 'a book on the crate changed colour' },
      { x: 512, y: 356, r: 38, label: 'a railing post is missing' },
      { x: 404, y: 160, r: 38, label: 'a bright star changed colour' },
    ],
  },
];

// ---------------------------------------------------------------- atelier
function drawAtelier(g, v) {
  rect(g, 0, 0, PANEL_W, PANEL_H, '#274b4f');
  for (let i = 0; i < 8; i++) rect(g, i * 72, 0, 3, 330, 'rgba(0,0,0,0.16)');
  rect(g, 0, 330, PANEL_W, 90, '#5d3d27');
  for (let i = 0; i < 6; i++) line(g, 0, 344 + i * 14, PANEL_W, 344 + i * 14, 2, 'rgba(0,0,0,0.22)');
  // window with night sky (difference 2: moon phase)
  roundRect(g, 404, 36, 128, 150, 10, '#10222e');
  for (let i = 0; i < 22; i++) {
    const sx = 414 + seeded(i + 3) * 108;
    const sy = 46 + seeded(i + 40) * 128;
    circle(g, sx, sy, seeded(i + 80) > 0.7 ? 2.4 : 1.4, '#cfe6ef');
  }
  circle(g, 472, 92, 26, '#f4e3b2');
  if (v === 1) circle(g, 484, 84, 22, '#10222e');
  rect(g, 464, 36, 6, 150, '#7a5230');
  rect(g, 404, 106, 128, 6, '#7a5230');
  ring(g, 468, 111, 76, 8, '#7a5230');
  // big clock (difference 1: time)
  clockFace(g, 138, 118, 64, v ? 5.6 : 2.2, v ? 0.5 : 3.4, '#8a5a2b', '#f7ecd2', '#33302a');
  text(g, 'XII', 138, 76, 15, '#8a5a2b');
  // hanging gears (difference 3: teeth)
  line(g, 322, 0, 322, 46, 3, '#1c3438');
  gear(g, 322, 84, 38, v ? 7 : 11, '#c9973f', '#274b4f');
  line(g, 372, 0, 372, 30, 3, '#1c3438');
  gear(g, 372, 56, 24, 9, '#a9713a', '#274b4f');
  // shelf: jars and books (differences 4 and 5)
  rect(g, 36, 226, 300, 10, '#7a5230');
  const jarCols = ['#b5523c', '#3f7f8c', '#c9973f', '#6d8f4e'];
  for (let i = 0; i < 4; i++) {
    const jx = 62 + i * 48;
    const col = i === 0 && v === 1 ? '#7d4f9e' : jarCols[i];
    roundRect(g, jx - 16, 178, 32, 48, 7, col);
    rect(g, jx - 11, 168, 22, 11, '#4a3520');
    circle(g, jx - 6, 194, 5, 'rgba(255,255,255,0.4)');
  }
  // books at x 238.. : one spine loses its gold band in variant 1
  let bx = 222;
  const bookCols = ['#7d3b34', '#33526b', '#5d6e35', '#8a5a2b'];
  for (let i = 0; i < 4; i++) {
    const bw = 17;
    const bh = 52 + (i % 2) * 8;
    rect(g, bx, 226 - bh, bw, bh, bookCols[i]);
    if (!(v === 1 && i === 1)) rect(g, bx + 2, 226 - bh + 9, bw - 4, 4, '#e8c877');
    rect(g, bx + 2, 226 - 12, bw - 4, 3, 'rgba(255,244,214,0.6)');
    bx += bw + 3;
  }
  // workbench, lamp (difference 6), wrench (7), small clock (10)
  rect(g, 28, 322, 470, 14, '#7a5230');
  rect(g, 44, 336, 14, 62, '#5d3d27');
  rect(g, 462, 336, 14, 62, '#5d3d27');
  line(g, 62, 322, 62, 296, 6, '#2e2a24');
  poly(g, [[34, 296], [90, 296], [76, 262], [48, 262]], v ? '#3f7f8c' : '#b5523c');
  circle(g, 62, 300, 7, '#ffe9a8');
  ellipse(g, 120, 322, 74, 7, 'rgba(255,214,130,0.20)');
  gear(g, 150, 306, 17, 9, '#c9973f', '#7a5230');
  gear(g, 196, 310, 13, 8, '#a9713a', '#7a5230');
  roundRect(g, 222, 300, 52, 20, 5, '#33526b');
  text(g, 'PARTS', 248, 310, 11, '#e8ddc2');
  if (v === 0) {
    line(g, 282, 318, 318, 306, 8, '#9aa5ad');
    ring(g, 322, 304, 10, 7, '#9aa5ad');
  }
  clockFace(g, 404, 300, 24, 1.1, 4.2, '#5d3d27', '#f7ecd2', '#33302a');
  if (v === 0) line(g, 404, 300, 404 + 14, 300 - 12, 2.5, '#b5523c');
  // rug (difference 9: extra stripe) and cat (difference 8: tail)
  roundRect(g, 96, 368, 250, 40, 18, '#7d3b34');
  const stripes = v ? 5 : 4;
  for (let i = 0; i < stripes; i++) {
    rect(g, 116 + i * (v ? 46 : 58), 374, 9, 28, '#e8c877');
  }
  ellipse(g, 452, 366, 38, 20, '#2e2a24');
  circle(g, 420, 350, 17, '#2e2a24');
  poly(g, [[408, 340], [414, 324], [422, 338]], '#2e2a24');
  poly(g, [[424, 338], [434, 326], [436, 342]], '#2e2a24');
  circle(g, 415, 349, 2.6, '#e8c877');
  circle(g, 427, 349, 2.6, '#e8c877');
  if (v === 0) {
    g.strokeStyle = '#2e2a24'; g.lineWidth = 9; g.lineCap = 'round';
    g.beginPath(); g.moveTo(486, 362); g.quadraticCurveTo(516, 348, 508, 316); g.stroke();
  } else {
    g.strokeStyle = '#2e2a24'; g.lineWidth = 9; g.lineCap = 'round';
    g.beginPath(); g.moveTo(486, 370); g.quadraticCurveTo(520, 384, 534, 362); g.stroke();
  }
  circle(g, 420, 366, 5, '#c9973f');
}

// ------------------------------------------------------------- greenhouse
function drawGreenhouse(g, v) {
  rect(g, 0, 0, PANEL_W, PANEL_H, '#bfe0d8');
  // glass panes
  for (let i = 0; i <= 7; i++) line(g, i * 80, 0, i * 80 - 60, 300, 4, 'rgba(70,120,110,0.45)');
  for (let i = 0; i < 4; i++) line(g, 0, 60 + i * 72, PANEL_W, 60 + i * 72, 4, 'rgba(70,120,110,0.35)');
  rect(g, 0, 318, PANEL_W, 102, '#7d9b5e');
  // sun (difference 1: rays)
  const rays = v ? 6 : 8;
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2 + 0.3;
    line(g, 492 + Math.cos(a) * 30, 66 + Math.sin(a) * 30,
         492 + Math.cos(a) * 44, 66 + Math.sin(a) * 44, 6, '#e8a83c');
  }
  circle(g, 492, 66, 27, '#f6c453');
  circle(g, 484, 60, 3.4, '#8a5a2b');
  circle(g, 500, 60, 3.4, '#8a5a2b');
  g.strokeStyle = '#8a5a2b'; g.lineWidth = 3;
  g.beginPath(); g.arc(492, 68, 11, 0.25, Math.PI - 0.25); g.stroke();
  // hanging pots (difference 2: one missing)
  const hang = [[108, 128], [206, 96], [404, 108]];
  hang.forEach(([hx, hy], i) => {
    if (v === 1 && i === 0) { line(g, hx, 0, hx, hy - 34, 3, '#5d6e35'); return; }
    line(g, hx, 0, hx, hy - 30, 3, '#5d6e35');
    pottedPlant(g, hx, hy, 0.85, '#b5523c', '#3e7d46', 6);
  });
  // tall centre plant (difference 3: leaves)
  pottedPlant(g, 300, 236, 1.7, '#8a5a2b', '#2f6e3e', v ? 11 : 7);
  // butterfly (difference 4: wing colour)
  const wing = v ? '#7d4f9e' : '#e07b39';
  ellipse(g, 434, 188, 17, 11, wing, -0.6);
  ellipse(g, 462, 188, 17, 11, wing, 0.6);
  ellipse(g, 436, 204, 13, 9, wing, 0.5);
  ellipse(g, 460, 204, 13, 9, wing, -0.5);
  ellipse(g, 448, 196, 5, 15, '#33302a');
  line(g, 448, 184, 438, 170, 2.5, '#33302a');
  line(g, 448, 184, 458, 170, 2.5, '#33302a');
  // flower bed (difference 5: one flower colour)
  rect(g, 36, 288, 240, 34, '#5d4630');
  for (let i = 0; i < 8; i++) {
    const fx = 58 + i * 30;
    line(g, fx, 292, fx, 268, 4, '#2f6e3e');
    const col = i === 3 ? (v ? '#3f7fbf' : '#d94f70') : ['#e8c877', '#d94f70', '#f2f0e4', '#e07b39'][i % 4];
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(g, fx + Math.cos(a) * 8, 262 + Math.sin(a) * 8, 7, col);
    }
    circle(g, fx, 262, 5, '#8a5a2b');
  }
  // shelf pots (difference 10: painted stripe)
  rect(g, 140, 238, 150, 9, '#7a5230');
  pottedPlant(g, 196, 206, 0.95, '#3f7f8c', '#3e7d46', 6);
  if (v === 0) rect(g, 176, 218, 40, 6, '#f2f0e4');
  pottedPlant(g, 258, 210, 0.8, '#b5523c', '#4c8a52', 5);
  // watering can (difference 6: drops)
  roundRect(g, 336, 272, 58, 40, 8, '#3f7f8c');
  poly(g, [[336, 282], [308, 262], [316, 254], [340, 270]], '#3f7f8c');
  g.strokeStyle = '#2c5a63'; g.lineWidth = 7;
  g.beginPath(); g.arc(398, 290, 17, -1.2, 1.2); g.stroke();
  if (v === 0) {
    for (let i = 0; i < 4; i++) ellipse(g, 300 - i * 4, 268 + i * 12, 4, 6, '#5aa7c7');
  }
  // thermometer (difference 7: level)
  roundRect(g, 54, 296, 22, 72, 10, '#f2f0e4');
  const level = v ? 30 : 52;
  rect(g, 61, 296 + level, 8, 64 - level, '#c0392b');
  circle(g, 65, 360, 10, '#c0392b');
  for (let i = 0; i < 5; i++) line(g, 70, 304 + i * 12, 76, 304 + i * 12, 2, '#8a8a7a');
  // stepping stones (difference 8: crack)
  const stones = [[150, 376], [250, 372], [352, 378], [452, 374]];
  stones.forEach(([sx, sy], i) => {
    ellipse(g, sx, sy, 42, 17, '#a8a294');
    ellipse(g, sx - 8, sy - 4, 30, 11, '#bcb6a6');
    if (v === 1 && i === 1) {
      line(g, sx - 26, sy - 8, sx - 6, sy + 2, 3, '#6e6a5e');
      line(g, sx - 6, sy + 2, sx + 14, sy - 6, 3, '#6e6a5e');
      line(g, sx - 6, sy + 2, sx + 4, sy + 12, 3, '#6e6a5e');
    }
  });
  // bee (difference 9: stripes)
  ellipse(g, 486, 330, 24, 17, '#f6c453');
  const beeStripes = v ? 1 : 2;
  for (let i = 0; i < beeStripes; i++) rect(g, 478 + i * 15, 315, 8, 30, '#33302a');
  ellipse(g, 478, 308, 15, 8, 'rgba(230,245,250,0.85)', -0.5);
  circle(g, 464, 326, 3.4, '#33302a');
  g.strokeStyle = 'rgba(90,110,80,0.6)'; g.lineWidth = 2.5; g.setLineDash([5, 6]);
  g.beginPath(); g.moveTo(430, 352); g.quadraticCurveTo(462, 368, 486, 350); g.stroke();
  g.setLineDash([]);
}

// ------------------------------------------------------------------ train
function drawTrain(g, v) {
  rect(g, 0, 0, PANEL_W, PANEL_H, '#3a2f3f');
  for (let i = 0; i < 8; i++) rect(g, i * 72, 0, 3, 420, 'rgba(0,0,0,0.18)');
  rect(g, 0, 372, PANEL_W, 48, '#2a2130');
  // cabin clock (difference 10)
  clockFace(g, 64, 66, 34, v ? 4.4 : 0.8, v ? 1.2 : 5.0, '#8a5a2b', '#f7ecd2', '#33302a');
  // window: night hills and stars (difference 1: a star)
  roundRect(g, 56, 116, 208, 150, 16, '#14202e');
  for (let i = 0; i < 26; i++) {
    if (v === 1 && i === 5) continue;
    const sx = 66 + seeded(i + 7) * 188;
    const sy = 126 + seeded(i + 60) * 84;
    if (i === 5) sparkle(g, 150, 140, 11, '#ffe9a8');
    else circle(g, sx, sy, seeded(i) > 0.75 ? 2.6 : 1.5, '#cfe6ef');
  }
  circle(g, 222, 146, 17, '#f4e3b2');
  poly(g, [[56, 266], [56, 224], [130, 196], [196, 228], [264, 208], [264, 266]], '#1e3340');
  poly(g, [[56, 266], [120, 238], [190, 252], [264, 236], [264, 266]], '#16262f');
  ring(g, 160, 191, 104, 10, '#7a5230');
  // luggage rack + suitcases (difference 2)
  rect(g, 330, 108, 204, 8, '#7a5230');
  const cases = [[372, '#7d3b34'], [420, v ? '#3f7f8c' : '#b5523c'], [478, '#5d6e35']];
  cases.forEach(([cx, col], i) => {
    roundRect(g, cx - 26, 58, 52, 50, 7, col);
    rect(g, cx - 26, 80, 52, 6, 'rgba(0,0,0,0.28)');
    rect(g, cx - 4, 58, 8, 50, 'rgba(255,244,214,0.5)');
    if (i === 1) text(g, 'PARIS', cx, 96, 10, '#f2e8d0');
  });
  // curtain (difference 3: dots) at the right edge
  rect(g, 488, 116, 52, 176, '#7d3b34');
  for (let i = 0; i < 5; i++) rect(g, 494 + i * 10, 116, 4, 176, 'rgba(0,0,0,0.25)');
  if (v === 0) {
    for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) {
      circle(g, 500 + c * 16, 136 + r * 28, 3.6, '#e8c877');
    }
  }
  // cabin lamp (difference 8: dim)
  line(g, 356, 116, 356, 148, 4, '#241c2a');
  poly(g, [[332, 176], [380, 176], [366, 148], [346, 148]], v ? '#6e6a5e' : '#e8a83c');
  circle(g, 356, 180, 8, v ? '#8a8578' : '#ffe9a8');
  if (v === 0) ellipse(g, 356, 196, 56, 20, 'rgba(255,214,130,0.22)');
  // conductor hat on a hook (difference 6)
  circle(g, 472, 214, 5, '#c9973f');
  ellipse(g, 472, 246, 34, 10, v ? '#33526b' : '#7d3b34');
  roundRect(g, 448, 216, 48, 28, 8, v ? '#33526b' : '#7d3b34');
  rect(g, 448, 236, 48, 7, '#e8c877');
  // table, tea (difference 4: steam), ticket (9)
  rect(g, 252, 318, 190, 12, '#7a5230');
  rect(g, 270, 330, 12, 52, '#5d3d27');
  rect(g, 412, 330, 12, 52, '#5d3d27');
  ellipse(g, 300, 316, 30, 7, '#d8d2c2');
  roundRect(g, 282, 288, 36, 28, 6, '#f2f0e4');
  rect(g, 282, 298, 36, 6, '#b5523c');
  g.strokeStyle = '#d8d2c2'; g.lineWidth = 5;
  g.beginPath(); g.arc(324, 302, 10, -1.2, 1.2); g.stroke();
  if (v === 0) {
    g.strokeStyle = 'rgba(230,240,245,0.85)'; g.lineWidth = 4; g.lineCap = 'round';
    for (const dx of [-9, 0, 9]) {
      g.beginPath();
      g.moveTo(300 + dx, 282);
      g.quadraticCurveTo(292 + dx, 268, 300 + dx, 254);
      g.quadraticCurveTo(308 + dx, 242, 300 + dx, 232);
      g.stroke();
    }
  }
  if (v === 0) {
    g.save();
    g.translate(392, 330);
    g.rotate(-0.18);
    roundRect(g, -30, -13, 60, 26, 4, '#f2e8d0');
    text(g, 'TICKET', 0, -3, 11, '#7d3b34');
    text(g, 'No 42', 0, 8, 10, '#7d3b34');
    g.restore();
  }
  // newspaper on the seat (difference 5: headline)
  g.save();
  g.translate(120, 300);
  g.rotate(-0.07);
  rect(g, -46, -34, 92, 68, '#e9e2cf');
  rect(g, -46, -34, 92, 4, '#c9bfa4');
  text(g, v ? 'RAIN LATE' : 'NIGHT MAIL', 0, -18, 15, '#33302a');
  for (let i = 0; i < 4; i++) rect(g, -38, -4 + i * 10, 76 - (i % 2) * 18, 4, '#9a927c');
  g.restore();
  // seats with buttons (difference 7)
  for (const sx of [70, 196]) {
    roundRect(g, sx, 322, 118, 66, 14, '#5d3a4a');
    roundRect(g, sx + 8, 330, 102, 34, 10, '#6e4658');
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
      if (v === 1 && sx === 196 && r === 0 && c === 1) continue;
      circle(g, sx + 30 + c * 30, 340 + r * 16, 4.5, '#e8c877');
    }
  }
  // sleeping passenger silhouette on the left seat
  circle(g, 104, 306, 17, '#241c2a');
  ellipse(g, 104, 340, 26, 22, '#241c2a');
  text(g, 'z', 132, 288, 17, '#cfe6ef');
  text(g, 'z', 146, 272, 13, '#cfe6ef');
}

// ------------------------------------------------------------ observatory
function drawObservatory(g, v) {
  rect(g, 0, 0, PANEL_W, PANEL_H, '#131c33');
  for (let i = 0; i < 90; i++) {
    const sx = seeded(i + 11) * PANEL_W;
    const sy = seeded(i + 130) * 300;
    circle(g, sx, sy, seeded(i + 200) > 0.85 ? 2.4 : 1.3, '#cfe0f2');
  }
  // constellation (difference 1: a star) with connecting lines
  const con = [[70, 60], [104, 44], [120, 84], [150, 66], [176, 100], [140, 124]];
  g.strokeStyle = 'rgba(160,190,230,0.55)'; g.lineWidth = 2;
  g.beginPath();
  con.forEach(([cx, cy], i) => { if (i === 0) g.moveTo(cx, cy); else g.lineTo(cx, cy); });
  g.stroke();
  con.forEach(([cx, cy], i) => {
    if (v === 1 && i === 2) return;
    sparkle(g, cx, cy, i === 2 ? 11 : 8, '#ffe9a8');
  });
  // comet (difference 6: tail length)
  const tail = v ? 108 : 62;
  for (let i = 0; i < 5; i++) {
    line(g, 238, 62, 238 - tail, 62 - tail * 0.42 + i * 7, 5 - i * 0.7,
         `rgba(150,210,240,${0.75 - i * 0.13})`);
  }
  circle(g, 238, 62, 10, '#eaf6ff');
  circle(g, 238, 62, 5, '#9fd0ee');
  // ringed planet (difference 2: ring)
  circle(g, 452, 92, 34, '#d9a05b');
  ellipse(g, 452, 82, 34, 9, 'rgba(160,100,50,0.5)');
  ellipse(g, 452, 104, 32, 8, 'rgba(255,230,190,0.45)');
  circle(g, 438, 96, 8, 'rgba(180,90,60,0.65)');
  if (v === 0) {
    g.strokeStyle = '#e8c877'; g.lineWidth = 7;
    g.beginPath(); g.ellipse(452, 92, 58, 17, -0.32, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = 'rgba(232,200,119,0.5)'; g.lineWidth = 4;
    g.beginPath(); g.ellipse(452, 92, 70, 21, -0.32, 0, Math.PI * 2); g.stroke();
  }
  // bright star (difference 10: colour)
  sparkle(g, 404, 160, 14, v ? '#f2a0b5' : '#ffe9a8');
  // dome slit and telescope (difference 3: band colour)
  poly(g, [[196, 300], [236, 150], [330, 150], [368, 300]], '#232f4d');
  poly(g, [[248, 300], [268, 150], [300, 150], [316, 300]], '#0d1526');
  g.save();
  g.translate(300, 226);
  g.rotate(-0.62);
  roundRect(g, -118, -21, 236, 42, 18, '#8a6a3b');
  roundRect(g, -118, -21, 54, 42, 18, '#6e522c');
  rect(g, 6, -21, 26, 42, v ? '#3f7f8c' : '#b5523c');
  circle(g, 118, 0, 21, '#5d4630');
  circle(g, 118, 0, 14, '#bfe0f2');
  g.restore();
  line(g, 300, 248, 262, 330, 11, '#4a3a28');
  line(g, 300, 248, 340, 330, 11, '#4a3a28');
  line(g, 300, 248, 300, 334, 11, '#4a3a28');
  circle(g, 300, 248, 13, '#6e522c');
  // star chart board (difference 4: plotted line)
  roundRect(g, 34, 196, 118, 104, 8, '#e9e2cf');
  rect(g, 34, 196, 118, 22, '#7d3b34');
  text(g, 'STAR CHART', 93, 207, 13, '#f2e8d0');
  for (let i = 0; i < 4; i++) line(g, 44, 232 + i * 16, 142, 232 + i * 16, 1.6, '#c9bfa4');
  g.strokeStyle = '#33526b'; g.lineWidth = 3.4; g.lineCap = 'round';
  g.beginPath();
  if (v === 0) { g.moveTo(46, 282); g.lineTo(76, 252); g.lineTo(104, 264); g.lineTo(140, 232); }
  else { g.moveTo(46, 238); g.lineTo(76, 268); g.lineTo(104, 250); g.lineTo(140, 286); }
  g.stroke();
  circle(g, 46, v ? 238 : 282, 4.5, '#b5523c');
  // globe (difference 5: continent)
  line(g, 472, 306, 472, 330, 7, '#4a3a28');
  ellipse(g, 472, 334, 30, 7, '#4a3a28');
  circle(g, 472, 262, 42, '#3f7fbf');
  if (v === 0) {
    ellipse(g, 456, 248, 19, 13, '#6d9b4e', 0.5);
    ellipse(g, 488, 282, 14, 18, '#6d9b4e', -0.4);
  } else {
    ellipse(g, 490, 244, 17, 12, '#6d9b4e', -0.5);
    ellipse(g, 452, 286, 15, 16, '#6d9b4e', 0.4);
  }
  ring(g, 472, 262, 42, 3, '#8a6a3b');
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 2;
  g.beginPath(); g.ellipse(472, 262, 20, 42, 0, 0, Math.PI * 2); g.stroke();
  line(g, 430, 262, 514, 262, 2, 'rgba(255,255,255,0.35)');
  // deck, moon-phase strip (difference 7), crate of books (8), railing (9)
  rect(g, 0, 336, PANEL_W, 84, '#2c2438');
  for (let i = 0; i < 5; i++) line(g, 0, 350 + i * 15, PANEL_W, 350 + i * 15, 2, 'rgba(0,0,0,0.3)');
  roundRect(g, 286, 300, 140, 44, 8, '#1b2440');
  for (let i = 0; i < 4; i++) {
    const mx = 310 + i * 32;
    circle(g, mx, 322, 12, '#f4e3b2');
    const shadow = i === 2 && v === 1 ? 4 : [16, 9, 0, -9][i];
    if (shadow !== 0) circle(g, mx + shadow, 322, 11, '#1b2440');
  }
  rect(g, 84, 344, 132, 12, '#7a5230');
  rect(g, 92, 356, 116, 40, '#5d3d27');
  let bx = 100;
  const crateCols = ['#33526b', '#7d3b34', v ? '#3f7f8c' : '#c9973f', '#5d6e35'];
  for (let i = 0; i < 4; i++) {
    rect(g, bx, 356 - 30, 22, 30, crateCols[i]);
    rect(g, bx + 3, 356 - 24, 16, 3.4, 'rgba(255,244,214,0.75)');
    bx += 27;
  }
  for (let i = 0; i < 7; i++) {
    if (v === 1 && i === 6) continue;
    const rx = 392 + i * 20;
    rect(g, rx, 330, 7, 58, '#8a6a3b');
    circle(g, rx + 3.5, 328, 6, '#a9713a');
  }
  rect(g, 386, 344, 140, 7, '#8a6a3b');
}

const DRAWERS = {
  atelier: drawAtelier,
  greenhouse: drawGreenhouse,
  train: drawTrain,
  observatory: drawObservatory,
};

// Draw one panel of a scene. variant 0 = left picture, 1 = right picture.
export function drawScene(g, sceneId, variant) {
  g.save();
  g.beginPath();
  g.rect(0, 0, PANEL_W, PANEL_H);
  g.clip();
  DRAWERS[sceneId](g, variant);
  g.restore();
}
