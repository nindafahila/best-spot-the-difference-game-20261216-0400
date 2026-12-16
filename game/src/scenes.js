// scenes.js — the four hand-drawn pictures of Twin Tides and the differences
// hidden in each. Every painter receives `alt(id)`: false for the morning
// picture, true for the later one where that detail has changed. The same
// painter draws both panels, so everything except the listed differences
// is identical by construction.

export const PANEL_W = 560;
export const PANEL_H = 420;

function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function rect(ctx, x, y, w, h, fill) {
  if (fill) ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}
function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function line(ctx, x1, y1, x2, y2, stroke, width = 2) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
}
function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  rect(ctx, 0, 0, PANEL_W, PANEL_H, g);
}
function cloud(ctx, x, y, s, fill) {
  ellipse(ctx, x, y, 34 * s, 15 * s, fill);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 11 * s, fill);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 12 * s, fill);
  ellipse(ctx, x + 2 * s, y - 9 * s, 22 * s, 13 * s, fill);
}
function gull(ctx, x, y, s, stroke) {
  ctx.beginPath();
  ctx.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = stroke; ctx.lineWidth = 2.4 * s; ctx.lineCap = 'round'; ctx.stroke();
}
function star(ctx, x, y, r, fill) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
function windowPane(ctx, x, y, w, h, lit) {
  rect(ctx, x - 2, y - 2, w + 4, h + 4, '#5b4632');
  rect(ctx, x, y, w, h, lit ? '#ffd970' : '#33505e');
  line(ctx, x + w / 2, y, x + w / 2, y + h, '#5b4632', 2);
  line(ctx, x, y + h / 2, x + w, y + h / 2, '#5b4632', 2);
}
function waves(ctx, y0, colour, count, seed) {
  ctx.strokeStyle = colour; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const x = ((i * 67 + seed * 31) % 540) + 8;
    const y = y0 + ((i * 29 + seed * 7) % 130);
    const w = 16 + ((i * 13) % 22);
    ctx.beginPath(); ctx.arc(x, y, w / 2, Math.PI * 1.08, Math.PI * 1.72); ctx.stroke();
  }
}

// ---------------------------------------------------------------- harbour
function paintHarbour(ctx, alt) {
  skyGradient(ctx, [[0, '#f7c873'], [0.45, '#f9e0ae'], [0.62, '#bfe0dd'], [1, '#7fb8bd']]);
  circle(ctx, 84, 74, 34, '#fff3c4');
  circle(ctx, 84, 74, 27, '#ffd970');
  cloud(ctx, 150, 52, 0.9, 'rgba(255,250,238,.92)');
  if (!alt('cloud')) cloud(ctx, 268, 44, 0.72, 'rgba(255,250,238,.9)');
  cloud(ctx, 420, 66, 0.8, 'rgba(255,244,224,.85)');
  gull(ctx, 196, 108, 1, '#46626e');
  gull(ctx, 238, 88, 0.75, '#46626e');
  if (!alt('gull')) gull(ctx, 338, 62, 1.15, '#39525e');
  gull(ctx, 452, 118, 0.7, '#46626e');

  // headland and lighthouse
  poly(ctx, [[408, 268], [560, 236], [560, 420], [452, 420], [420, 330]], '#6d8a72');
  poly(ctx, [[436, 300], [560, 272], [560, 420], [470, 420]], '#58755f');
  for (const [x, y, r] of [[486, 330, 26], [528, 366, 32], [462, 384, 22]]) {
    ellipse(ctx, x, y, r, r * 0.55, '#7d8b84');
  }
  rect(ctx, 460, 118, 38, 132, '#f4ead2');
  rect(ctx, 460, 146, 38, 24, alt('stripe') ? '#274b73' : '#d94f30');
  rect(ctx, 460, 196, 38, 24, '#d94f30');
  rect(ctx, 464, 102, 30, 20, '#33424f');
  rect(ctx, 468, 105, 22, 14, alt('lamp') ? '#42525c' : '#ffe89a');
  poly(ctx, [[458, 104], [500, 104], [479, 82]], '#33424f');
  circle(ctx, 479, 80, 4, '#33424f');
  if (!alt('lamp')) {
    const beam = ctx.createRadialGradient(479, 110, 4, 479, 110, 62);
    beam.addColorStop(0, 'rgba(255,232,154,.75)');
    beam.addColorStop(1, 'rgba(255,232,154,0)');
    circle(ctx, 479, 110, 62, beam);
  }
  windowPane(ctx, 472, 226, 14, 18, true);

  // harbour houses
  const houses = [
    { x: 214, w: 62, h: 66, wall: '#f2d8a7', roof: '#b4552f' },
    { x: 282, w: 70, h: 78, wall: '#f7ead0', roof: alt('roof') ? '#3e5f7a' : '#c25e35' },
    { x: 358, w: 56, h: 58, wall: '#eec9a0', roof: '#a44a2c' },
  ];
  for (const hs of houses) {
    rect(ctx, hs.x, 268 - hs.h, hs.w, hs.h, hs.wall);
    poly(ctx, [[hs.x - 6, 268 - hs.h], [hs.x + hs.w + 6, 268 - hs.h], [hs.x + hs.w / 2, 268 - hs.h - 30]], hs.roof);
  }
  rect(ctx, 330, 158, 12, 26, '#8a6a4f');
  ellipse(ctx, 338, 148, 9, 6, 'rgba(255,255,255,.75)');
  ellipse(ctx, 348, 136, 12, 7, 'rgba(255,255,255,.6)');
  windowPane(ctx, 232, 222, 16, 20, !alt('window'));
  windowPane(ctx, 296, 212, 16, 20, true);
  windowPane(ctx, 322, 212, 16, 20, false);
  windowPane(ctx, 374, 228, 15, 19, true);
  rect(ctx, 300, 238, 18, 30, '#7a4a2b');
  circle(ctx, 314, 254, 2.5, '#ffd970');
  // flag on the tall house
  line(ctx, 386, 214, 386, 158, '#5b4632', 3);
  poly(ctx, [[386, 158], [386, 176], [414, 167]], alt('flag') ? '#2e8b8b' : '#e4572e');

  // sea
  const sea = ctx.createLinearGradient(0, 268, 0, 420);
  sea.addColorStop(0, '#5fa8ad'); sea.addColorStop(1, '#2e6f7e');
  rect(ctx, 0, 268, PANEL_W, 152, sea);
  ellipse(ctx, 84, 292, 44, 6, 'rgba(255,217,112,.5)');
  ellipse(ctx, 84, 312, 30, 5, 'rgba(255,217,112,.38)');
  ellipse(ctx, 84, 334, 38, 5, 'rgba(255,217,112,.3)');
  waves(ctx, 282, 'rgba(230,248,246,.55)', 26, 3);

  // big fishing boat
  line(ctx, 150, 196, 150, 322, '#5b4632', 5);
  poly(ctx, [[156, 204], [156, 306], [224, 306]], alt('sail') ? '#1f7a8c' : '#d94f30');
  poly(ctx, [[144, 216], [144, 306], [92, 306]], '#fdf3d8');
  poly(ctx, [[84, 318], [236, 318], [212, 350], [108, 350]], '#7a4a2b');
  rect(ctx, 84, 312, 152, 9, '#96603a');
  circle(ctx, 128, 334, 7, '#f4ead2'); circle(ctx, 162, 334, 7, '#f4ead2'); circle(ctx, 196, 334, 7, '#f4ead2');
  line(ctx, 150, 196, 92, 314, 'rgba(70,50,35,.6)', 1.6);
  line(ctx, 150, 196, 228, 314, 'rgba(70,50,35,.6)', 1.6);
  poly(ctx, [[150, 196], [150, 210], [172, 203]], '#f2b33d');

  // small boat
  line(ctx, 398, 292, 398, 342, '#5b4632', 4);
  poly(ctx, [[403, 298], [403, 340], [442, 340]], '#fdf3d8');
  poly(ctx, [[362, 346], [448, 346], [432, 368], [378, 368]], alt('hull') ? '#2e8b57' : '#274b73');
  rect(ctx, 362, 341, 86, 7, '#96603a');

  // buoy, crates and quay
  ellipse(ctx, 308, 388, 26, 6, 'rgba(255,255,255,.35)');
  poly(ctx, [[294, 388], [322, 388], [314, 360], [302, 360]], alt('buoy') ? '#2e9e5b' : '#e4572e');
  rect(ctx, 299, 370, 18, 7, '#fdf3d8');
  circle(ctx, 308, 356, 5, '#ffd970');
  poly(ctx, [[0, 420], [0, 384], [150, 384], [176, 420]], '#8a7a63');
  rect(ctx, 18, 348, 38, 36, '#b07a45');
  rect(ctx, 60, 356, 34, 28, '#96603a');
  if (!alt('crates')) rect(ctx, 28, 316, 32, 32, '#c08a52');
  line(ctx, 18, 348, 56, 384, '#7a4a2b', 3); line(ctx, 56, 348, 18, 384, '#7a4a2b', 3);
  ellipse(ctx, 122, 372, 15, 17, '#7a4a2b');
  rect(ctx, 108, 362, 28, 5, '#5b4632'); rect(ctx, 108, 378, 28, 5, '#5b4632');
  // lantern string over the quay
  ctx.beginPath(); ctx.moveTo(196, 262); ctx.quadraticCurveTo(300, 292, 414, 262);
  ctx.strokeStyle = 'rgba(70,50,35,.7)'; ctx.lineWidth = 2; ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const t = i / 6, x = 196 + 218 * t, y = 262 + 30 * 2 * t * (1 - t) + 8;
    circle(ctx, x, y, 5, i % 2 ? '#f2b33d' : '#e4572e');
  }
}

// ----------------------------------------------------------------- market
function awning(ctx, x, y, w, colourA, colourB) {
  const stripes = 7, sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    poly(ctx, [[x + i * sw, y], [x + (i + 1) * sw, y], [x + (i + 1) * sw - 4, y + 34], [x + i * sw - 4, y + 34]],
      i % 2 ? colourA : colourB);
    circle(ctx, x + i * sw + sw / 2 - 4, y + 34, sw / 2, i % 2 ? colourA : colourB);
  }
}
function fruitPile(ctx, x, y, colour, rows = 3) {
  for (let r = 0; r < rows; r++) {
    for (let i = 0; i < rows - r + 2; i++) {
      circle(ctx, x + i * 17 + r * 8, y - r * 14, 9, colour);
      circle(ctx, x + i * 17 + r * 8 - 3, y - r * 14 - 3, 3, 'rgba(255,255,255,.55)');
    }
  }
}
function paintMarket(ctx, alt) {
  skyGradient(ctx, [[0, '#8fd0e8'], [0.5, '#cdeef2'], [1, '#f7e8c3']]);
  circle(ctx, 512, 52, 26, '#ffd970');
  cloud(ctx, 96, 48, 0.8, 'rgba(255,255,255,.95)');
  cloud(ctx, 330, 36, 0.65, 'rgba(255,255,255,.9)');
  // back buildings and clock tower
  rect(ctx, 0, 108, 150, 170, '#e8b98a');
  rect(ctx, 410, 96, 150, 182, '#dfa878');
  poly(ctx, [[-8, 108], [158, 108], [75, 66]], '#a44a2c');
  poly(ctx, [[402, 96], [568, 96], [485, 54]], '#8f3f26');
  rect(ctx, 238, 58, 74, 220, '#f0d3a0');
  poly(ctx, [[230, 58], [320, 58], [275, 14]], '#3e5f7a');
  circle(ctx, 275, 104, 27, '#fdf6df');
  ctx.beginPath(); ctx.arc(275, 104, 27, 0, Math.PI * 2);
  ctx.strokeStyle = '#5b4632'; ctx.lineWidth = 4; ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    circle(ctx, 275 + Math.cos(a) * 21, 104 + Math.sin(a) * 21, 2, '#5b4632');
  }
  line(ctx, 275, 104, 275, 86, '#33424f', 4);
  if (alt('clock')) line(ctx, 275, 104, 262, 116, '#33424f', 4);
  else line(ctx, 275, 104, 290, 112, '#33424f', 4);
  windowPane(ctx, 36, 140, 24, 32, false);
  windowPane(ctx, 92, 140, 24, 32, true);
  windowPane(ctx, 448, 132, 24, 32, true);
  windowPane(ctx, 500, 132, 24, 32, false);
  windowPane(ctx, 260, 168, 30, 40, false);
  if (!alt('flowers')) {
    rect(ctx, 30, 176, 38, 10, '#7a4a2b');
    for (let i = 0; i < 5; i++) circle(ctx, 36 + i * 8, 172, 5, i % 2 ? '#e4572e' : '#f2b33d');
  }
  // bunting across the square
  ctx.beginPath(); ctx.moveTo(0, 128); ctx.quadraticCurveTo(140, 168, 238, 140);
  ctx.strokeStyle = 'rgba(70,50,35,.65)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(312, 140); ctx.quadraticCurveTo(430, 172, 560, 124);
  ctx.stroke();
  const bunt = ['#e4572e', '#f2b33d', '#2e8b8b', '#d94f7a'];
  for (let i = 0; i < 8; i++) {
    const t = (i + 0.5) / 8, x = 238 * t, y = 128 + 52 * t * (1 - t) + 12 * t;
    poly(ctx, [[x - 8, y], [x + 8, y], [x, y + 17]],
      i === 4 && alt('bunting') ? '#7a4fd9' : bunt[i % 4]);
  }
  for (let i = 0; i < 8; i++) {
    const t = (i + 0.5) / 8, x = 312 + 248 * t, y = 140 + 56 * t * (1 - t) - 16 * t;
    poly(ctx, [[x - 8, y], [x + 8, y], [x, y + 17]], bunt[(i + 2) % 4]);
  }
  // cobbled square
  rect(ctx, 0, 278, PANEL_W, 142, '#c9b18c');
  ctx.strokeStyle = 'rgba(120,95,64,.5)'; ctx.lineWidth = 2;
  for (let r = 0; r < 4; r++) {
    ctx.beginPath(); ctx.moveTo(0, 306 + r * 30); ctx.lineTo(560, 298 + r * 32); ctx.stroke();
    for (let i = 0; i < 9; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 66 + (r % 2) * 30, 282 + r * 30);
      ctx.lineTo(i * 66 + (r % 2) * 30 - 8, 312 + r * 30);
      ctx.stroke();
    }
  }
  // left stall: fruit
  rect(ctx, 26, 252, 8, 96, '#7a4a2b'); rect(ctx, 168, 252, 8, 96, '#7a4a2b');
  awning(ctx, 14, 196, 176, '#fdf3d8', alt('awning') ? '#2e8b8b' : '#d94f30');
  rect(ctx, 20, 300, 164, 16, '#96603a');
  rect(ctx, 20, 316, 164, 34, '#7a4a2b');
  fruitPile(ctx, 36, 292, alt('apples') ? '#7ab648' : '#d93a2b');
  fruitPile(ctx, 112, 292, '#f28c28');
  // middle stall: bread and jars
  rect(ctx, 216, 262, 8, 92, '#7a4a2b'); rect(ctx, 344, 262, 8, 92, '#7a4a2b');
  awning(ctx, 204, 208, 160, '#fdf3d8', '#2e8b57');
  rect(ctx, 210, 308, 148, 15, '#96603a');
  rect(ctx, 210, 323, 148, 32, '#7a4a2b');
  const loaves = alt('bread') ? 3 : 4;
  for (let i = 0; i < loaves; i++) {
    ellipse(ctx, 228 + i * 27, 298, 14, 9, '#d99a4e');
    line(ctx, 221 + i * 27, 294, 228 + i * 27, 290, '#b07a35', 2);
    line(ctx, 230 + i * 27, 294, 237 + i * 27, 290, '#b07a35', 2);
  }
  // preserve jars on a little shelf above the bread
  rect(ctx, 216, 272, 72, 6, '#7a4a2b');
  const jars = alt('jars') ? 2 : 3;
  for (let i = 0; i < jars; i++) {
    rect(ctx, 222 + i * 22, 248, 16, 24, i % 2 ? '#c94f6d' : '#e8a13a');
    rect(ctx, 222 + i * 22, 244, 16, 6, '#7a4a2b');
    circle(ctx, 230 + i * 22, 260, 4, 'rgba(255,255,255,.5)');
  }
  // hanging sign with a sun / moon
  line(ctx, 322, 240, 322, 252, '#5b4632', 3);
  rect(ctx, 296, 252, 52, 34, '#5b4632');
  rect(ctx, 300, 256, 44, 26, '#fdf3d8');
  if (alt('sign')) {
    circle(ctx, 322, 269, 9, '#3e5f7a');
    circle(ctx, 327, 266, 8, '#fdf3d8');
  } else {
    circle(ctx, 322, 269, 8, '#f2b33d');
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      line(ctx, 322 + Math.cos(a) * 10, 269 + Math.sin(a) * 10,
        322 + Math.cos(a) * 13, 269 + Math.sin(a) * 13, '#e4572e', 2);
    }
  }
  // right stall: cloth and umbrella
  rect(ctx, 392, 252, 8, 96, '#7a4a2b'); rect(ctx, 528, 252, 8, 96, '#7a4a2b');
  awning(ctx, 380, 196, 168, '#fdf3d8', '#7a4fd9');
  rect(ctx, 386, 300, 156, 16, '#96603a');
  rect(ctx, 386, 316, 156, 34, '#7a4a2b');
  const cloth = ['#d94f7a', '#2e8b8b', '#f2b33d', '#4a7fc9'];
  for (let i = 0; i < 4; i++) rect(ctx, 398 + i * 36, 264, 30, 38, cloth[i]);
  line(ctx, 496, 196, 496, 262, '#5b4632', 3);
  poly(ctx, [[462, 210], [530, 210], [496, 178]], alt('umbrella') ? '#d94f30' : '#f2b33d');
  // lanterns on a string, one may vanish
  ctx.beginPath(); ctx.moveTo(120, 176); ctx.quadraticCurveTo(280, 214, 440, 176);
  ctx.strokeStyle = 'rgba(70,50,35,.6)'; ctx.lineWidth = 2; ctx.stroke();
  for (let i = 0; i < 7; i++) {
    if (i === 3 && alt('lantern')) continue;
    const t = i / 6, x = 120 + 320 * t, y = 176 + 76 * t * (1 - t);
    ellipse(ctx, x, y + 12, 9, 12, i % 2 ? '#e4572e' : '#f2b33d');
    rect(ctx, x - 5, y - 2, 10, 4, '#5b4632');
  }
  // cat on a crate, bicycle wheel, sacks
  rect(ctx, 96, 362, 52, 40, '#b07a45');
  line(ctx, 96, 362, 148, 402, '#7a4a2b', 3); line(ctx, 148, 362, 96, 402, '#7a4a2b', 3);
  const cat = alt('cat') ? '#8a8f98' : '#e07b39';
  ellipse(ctx, 122, 350, 20, 13, cat);
  circle(ctx, 140, 338, 11, cat);
  poly(ctx, [[132, 332], [134, 320], [140, 330]], cat);
  poly(ctx, [[142, 330], [148, 320], [150, 332]], cat);
  ctx.beginPath(); ctx.arc(100, 344, 14, Math.PI * 0.4, Math.PI * 1.5);
  ctx.strokeStyle = cat; ctx.lineWidth = 6; ctx.stroke();
  circle(ctx, 137, 337, 1.8, '#22303a'); circle(ctx, 144, 337, 1.8, '#22303a');
  ctx.beginPath(); ctx.arc(472, 378, 26, 0, Math.PI * 2);
  ctx.strokeStyle = '#33424f'; ctx.lineWidth = 4; ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    line(ctx, 472, 378, 472 + Math.cos(a) * 24, 378 + Math.sin(a) * 24, '#7d8b94', 2);
  }
  ellipse(ctx, 196, 386, 20, 16, '#c9a86a');
  ellipse(ctx, 372, 388, 18, 15, '#b8945a');
}

// ------------------------------------------------------------ observatory
function pine(ctx, x, y, s, colour) {
  rect(ctx, x - 4 * s, y - 18 * s, 8 * s, 20 * s, '#4a3524');
  poly(ctx, [[x - 30 * s, y - 14 * s], [x + 30 * s, y - 14 * s], [x, y - 66 * s]], colour);
  poly(ctx, [[x - 24 * s, y - 44 * s], [x + 24 * s, y - 44 * s], [x, y - 92 * s]], colour);
  poly(ctx, [[x - 17 * s, y - 72 * s], [x + 17 * s, y - 72 * s], [x, y - 112 * s]], colour);
}
function paintObservatory(ctx, alt) {
  skyGradient(ctx, [[0, '#0d1b33'], [0.55, '#1c3355'], [0.8, '#33506e'], [1, '#486a7a']]);
  // fixed star field (same in both panels)
  for (let i = 0; i < 90; i++) {
    const x = (i * 83 + 37) % 552 + 4;
    const y = (i * 47 + 19) % 230 + 6;
    const r = i % 7 === 0 ? 2.2 : 1.2;
    circle(ctx, x, y, r, i % 5 === 0 ? '#ffe9a8' : 'rgba(240,248,255,.9)');
  }
  // constellation, one star may appear
  const cons = [[392, 62], [420, 84], [446, 70], [470, 96], [498, 82]];
  ctx.beginPath();
  cons.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = 'rgba(180,215,255,.45)'; ctx.lineWidth = 1.6; ctx.stroke();
  for (const [x, y] of cons) star(ctx, x, y, 6, '#eaf4ff');
  if (alt('constellation')) star(ctx, 446, 118, 7, '#ffe9a8');
  // moon
  circle(ctx, 92, 72, 34, '#f6ecd0');
  circle(ctx, 80, 62, 6, '#e2d3ac'); circle(ctx, 102, 86, 5, '#e2d3ac'); circle(ctx, 96, 52, 4, '#e2d3ac');
  if (alt('moon')) circle(ctx, 116, 60, 30, '#14263f');
  // comet
  if (!alt('comet')) {
    const tail = ctx.createLinearGradient(300, 40, 392, 92);
    tail.addColorStop(0, 'rgba(190,235,255,0)');
    tail.addColorStop(1, 'rgba(190,235,255,.85)');
    poly(ctx, [[296, 34], [392, 88], [388, 100], [300, 52]], tail);
    circle(ctx, 392, 94, 7, '#eaf8ff');
    circle(ctx, 392, 94, 3.5, '#ffffff');
  }
  // hills
  poly(ctx, [[0, 300], [150, 258], [330, 292], [560, 252], [560, 420], [0, 420]], '#1d3a34');
  poly(ctx, [[0, 348], [210, 312], [420, 344], [560, 322], [560, 420], [0, 420]], '#16302a');
  // observatory building and dome
  rect(ctx, 120, 252, 190, 108, '#d9c9a8');
  rect(ctx, 120, 252, 190, 14, '#b39b72');
  ctx.beginPath(); ctx.arc(215, 254, 96, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#7fa3b8'; ctx.fill();
  ctx.beginPath(); ctx.arc(215, 254, 96, Math.PI, 0);
  ctx.strokeStyle = '#55798e'; ctx.lineWidth = 3; ctx.stroke();
  for (const a of [0.35, 0.7, 1.05, 1.4, 1.75, 2.1, 2.45, 2.8]) {
    line(ctx, 215, 254, 215 + Math.cos(Math.PI + a) * 94, 254 + Math.sin(Math.PI + a) * 94,
      'rgba(85,121,142,.55)', 2);
  }
  // open dome slit with the telescope pointing out of it
  poly(ctx, [[238, 254], [264, 254], [254, 164], [230, 168]], '#0d1b33');
  ctx.save();
  ctx.translate(248, 212); ctx.rotate(0.62);
  rect(ctx, -9, -58, 18, 72, alt('telescope') ? '#c94f6d' : '#d9a441');
  rect(ctx, -12, -66, 24, 12, '#33424f');
  rect(ctx, -5, 12, 10, 18, '#33424f');
  ctx.restore();
  star(ctx, 215, 148, 11, alt('finial') ? '#7fd4ff' : '#ffd970');
  line(ctx, 215, 159, 215, 168, '#55798e', 3);
  windowPane(ctx, 142, 288, 24, 32, !alt('window'));
  windowPane(ctx, 262, 288, 24, 32, true);
  rect(ctx, 196, 300, 38, 60, alt('door') ? '#2e8b57' : '#7a3b2e');
  circle(ctx, 226, 332, 3.5, '#ffd970');
  ellipse(ctx, 215, 300, 30, 8, '#b39b72');
  // path and lamps
  poly(ctx, [[198, 420], [234, 420], [224, 360], [208, 360]], '#8a7a5c');
  for (const [x, y] of [[176, 386], [258, 386]]) {
    line(ctx, x, y, x, y - 34, '#22303a', 4);
    circle(ctx, x, y - 42, 8, x < 200 && alt('lamp') ? '#7fd4ff' : '#ffd970');
    const glow = ctx.createRadialGradient(x, y - 42, 2, x, y - 42, 30);
    glow.addColorStop(0, 'rgba(255,217,112,.5)'); glow.addColorStop(1, 'rgba(255,217,112,0)');
    circle(ctx, x, y - 42, 30, glow);
  }
  // pines, owl, fox, fence, signpost
  pine(ctx, 52, 368, 1.15, '#1e4a3a');
  pine(ctx, 96, 392, 0.85, '#27604a');
  pine(ctx, 452, 376, 1.25, '#1e4a3a');
  pine(ctx, 516, 396, 0.95, '#27604a');
  pine(ctx, 372, 362, 0.8, '#1e4a3a');
  line(ctx, 408, 300, 472, 282, '#4a3524', 7);
  if (!alt('owl')) {
    ellipse(ctx, 442, 264, 15, 19, '#a9743f');
    ellipse(ctx, 442, 270, 10, 13, '#e8d3ac');
    circle(ctx, 436, 254, 6, '#fdf6df'); circle(ctx, 448, 254, 6, '#fdf6df');
    circle(ctx, 436, 254, 2.6, '#22303a'); circle(ctx, 448, 254, 2.6, '#22303a');
    poly(ctx, [[438, 260], [446, 260], [442, 266]], '#e4572e');
    poly(ctx, [[430, 248], [434, 238], [438, 248]], '#8a5a2e');
    poly(ctx, [[446, 248], [450, 238], [454, 248]], '#8a5a2e');
  }
  // fox under the pines
  ellipse(ctx, 470, 398, 26, 13, '#d97b36');
  circle(ctx, 496, 388, 12, '#d97b36');
  poly(ctx, [[488, 380], [490, 368], [497, 378]], '#b85c24');
  poly(ctx, [[498, 378], [504, 368], [506, 380]], '#b85c24');
  ellipse(ctx, 503, 394, 8, 5, '#fdf3d8');
  circle(ctx, 494, 386, 2, '#22303a');
  ctx.beginPath(); ctx.moveTo(446, 392);
  ctx.quadraticCurveTo(420, 384, 424, 404);
  ctx.quadraticCurveTo(438, 414, 452, 406);
  ctx.closePath(); ctx.fillStyle = '#d97b36'; ctx.fill();
  if (!alt('foxtail')) ellipse(ctx, 428, 400, 9, 7, '#fdf3d8');
  rect(ctx, 456, 406, 6, 12, '#8a4a24'); rect(ctx, 484, 406, 6, 12, '#8a4a24');
  // fence
  for (let i = 0; i < 6; i++) {
    rect(ctx, 318 + i * 26, 384, 7, 30, '#6d5136');
    poly(ctx, [[318 + i * 26, 384], [325 + i * 26, 384], [321.5 + i * 26, 376]], '#6d5136');
  }
  rect(ctx, 314, 392, 140, 6, '#7d5f40');
  rect(ctx, 314, 404, 140, 6, '#7d5f40');
  // signpost, arrow may flip
  line(ctx, 92, 420, 92, 344, '#5b4632', 6);
  if (alt('signpost')) poly(ctx, [[58, 352], [118, 352], [118, 372], [58, 372], [44, 362]], '#8a6a45');
  else poly(ctx, [[66, 352], [126, 352], [140, 362], [126, 372], [66, 372]], '#8a6a45');
  star(ctx, 92, 362, 7, '#ffd970');
  // mushrooms by the path
  const caps = alt('mushrooms') ? 2 : 3;
  for (let i = 0; i < caps; i++) {
    const x = 286 + i * 22, y = 408 - (i % 2) * 6;
    rect(ctx, x - 3, y, 6, 10, '#f0e2c4');
    ctx.beginPath(); ctx.arc(x, y, 10, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#c94f4f'; ctx.fill();
    circle(ctx, x - 4, y - 5, 2, '#fdf6df'); circle(ctx, x + 4, y - 3, 1.6, '#fdf6df');
  }
}

// ------------------------------------------------------------- greenhouse
function leafPlant(ctx, x, y, s, colour) {
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.42;
    ellipse(ctx, x + Math.cos(a) * 20 * s, y + Math.sin(a) * 22 * s,
      16 * s, 7 * s, colour, a);
  }
  line(ctx, x, y + 16 * s, x, y - 6 * s, '#2e6b3e', 4 * s);
}
function paintGreenhouse(ctx, alt) {
  skyGradient(ctx, [[0, '#a8c8c0'], [0.6, '#cfe4d2'], [1, '#e9efd2']]);
  // rain outside the glass
  ctx.strokeStyle = 'rgba(240,250,255,.65)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const x = (i * 71 + 23) % 556 + 2;
    const y = (i * 53 + 11) % 300;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 17); ctx.stroke();
  }
  // glasshouse frame: arches and panes
  ctx.strokeStyle = '#3d5a4c'; ctx.lineWidth = 6;
  for (const inset of [14, 92, 170]) {
    ctx.beginPath();
    ctx.moveTo(inset, 420); ctx.lineTo(inset, 190);
    ctx.quadraticCurveTo(280, 6, 560 - inset, 190);
    ctx.lineTo(560 - inset, 420); ctx.stroke();
  }
  ctx.lineWidth = 4;
  for (const y of [150, 232, 316]) {
    ctx.beginPath(); ctx.moveTo(14, y); ctx.lineTo(546, y); ctx.stroke();
  }
  line(ctx, 280, 52, 280, 420, '#3d5a4c', 5);
  if (alt('crack')) {
    ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 2;
    const cx = 502, cy = 66;
    for (const a of [0.3, 1.2, 2.2, 3.4, 4.4, 5.5]) {
      line(ctx, cx, cy, cx + Math.cos(a) * 26, cy + Math.sin(a) * 26, 'rgba(255,255,255,.9)', 2);
    }
    ctx.beginPath(); ctx.arc(cx, cy, 13, 0, Math.PI * 2); ctx.stroke();
  }
  // soil floor and stone path
  rect(ctx, 0, 356, PANEL_W, 64, '#5d4630');
  for (let i = 0; i < 7; i++) ellipse(ctx, 250 + (i % 2) * 34, 372 + i * 7, 24, 7, '#9a8f7a');
  // back shelf with pots
  rect(ctx, 40, 252, 200, 10, '#7a5a3a');
  rect(ctx, 330, 252, 190, 10, '#7a5a3a');
  const potAt = (x, y, colour, stripe) => {
    poly(ctx, [[x - 17, y], [x + 17, y], [x + 12, y + 28], [x - 12, y + 28]], colour);
    rect(ctx, x - 19, y - 6, 38, 8, colour);
    if (stripe) rect(ctx, x - 15, y + 10, 30, 6, '#fdf3d8');
  };
  leafPlant(ctx, 76, 218, 0.95, '#3f9e57');
  potAt(76, 246, '#c96a3f', false);
  leafPlant(ctx, 140, 222, 0.8, '#57b06a');
  potAt(140, 246, '#b85c36', alt('potstripe'));
  // sunflower, tall at the back
  line(ctx, 206, 252, 206, 158, '#2e6b3e', 5);
  ellipse(ctx, 188, 216, 17, 7, '#3f9e57', -0.6);
  ellipse(ctx, 224, 196, 17, 7, '#57b06a', 0.6);
  const petals = alt('sunflower') ? 8 : 12;
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2;
    ellipse(ctx, 206 + Math.cos(a) * 24, 140 + Math.sin(a) * 24, 13, 6,
      alt('sunflower') ? '#e8862e' : '#f7c948', a);
  }
  circle(ctx, 206, 140, 17, '#7a4a21');
  for (let i = 0; i < 9; i++) circle(ctx, 196 + (i % 3) * 10, 130 + Math.floor(i / 3) * 10, 2.2, '#5d3714');
  // hanging baskets
  for (const [x, flowers] of [[118, true], [442, !alt('basket')]]) {
    line(ctx, x, 84, x, 128, '#3d5a4c', 3);
    ctx.beginPath(); ctx.arc(x, 128, 30, 0, Math.PI); ctx.closePath();
    ctx.fillStyle = '#8a6a45'; ctx.fill();
    leafPlant(ctx, x, 118, 0.75, '#3f9e57');
    if (flowers) {
      for (let i = 0; i < 6; i++) {
        circle(ctx, x - 22 + i * 9, 112 + (i % 2) * 8, 5, i % 2 ? '#d94f7a' : '#f2b33d');
      }
    }
  }
  // bird on the ridge beam
  if (!alt('bird')) {
    ellipse(ctx, 330, 96, 15, 10, '#4a7fc9', -0.25);
    circle(ctx, 344, 86, 8, '#5b93d9');
    poly(ctx, [[351, 84], [362, 88], [351, 92]], '#f2b33d');
    poly(ctx, [[316, 100], [298, 112], [318, 110]], '#335f96');
    circle(ctx, 346, 84, 2, '#14202e');
    line(ctx, 330, 106, 330, 116, '#5b4632', 2);
    line(ctx, 338, 105, 338, 116, '#5b4632', 2);
  }
  // right shelf: herbs and a thermometer
  leafPlant(ctx, 372, 220, 0.85, '#2e8b57');
  potAt(372, 246, '#c96a3f', false);
  leafPlant(ctx, 470, 218, 0.95, '#57b06a');
  potAt(470, 246, '#a44a2c', false);
  rect(ctx, 414, 168, 16, 72, '#fdf6df');
  ctx.strokeStyle = '#3d5a4c'; ctx.lineWidth = 3; ctx.strokeRect(414, 168, 16, 72);
  const mercury = alt('thermometer') ? 26 : 52;
  rect(ctx, 419, 240 - mercury, 6, mercury, '#d93a2b');
  circle(ctx, 422, 246, 9, '#d93a2b');
  for (let i = 0; i < 5; i++) line(ctx, 414, 180 + i * 13, 420, 180 + i * 13, '#3d5a4c', 2);
  // front row: big leaves, mushroom cluster, tools
  leafPlant(ctx, 70, 322, 1.35, '#2e8b57');
  potAt(70, 352, '#b85c36', false);
  if (!alt('leaf')) ellipse(ctx, 116, 300, 24, 10, '#3f9e57', -0.5);
  const shrooms = alt('mushrooms') ? 2 : 4;
  for (let i = 0; i < shrooms; i++) {
    const x = 150 + i * 24, y = 392 - (i % 2) * 8;
    rect(ctx, x - 4, y, 8, 14, '#f0e2c4');
    ctx.beginPath(); ctx.arc(x, y, 13, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#c94f4f'; ctx.fill();
    circle(ctx, x - 5, y - 6, 2.4, '#fdf6df'); circle(ctx, x + 5, y - 4, 2, '#fdf6df');
  }
  // watering can
  const can = alt('wateringcan') ? '#d94f30' : '#2e8b8b';
  rect(ctx, 452, 330, 52, 40, can);
  poly(ctx, [[452, 336], [420, 314], [428, 306], [452, 322]], can);
  circle(ctx, 424, 310, 8, can);
  ctx.beginPath(); ctx.arc(478, 330, 20, Math.PI, 0);
  ctx.strokeStyle = can; ctx.lineWidth = 7; ctx.stroke();
  rect(ctx, 452, 344, 52, 7, 'rgba(255,255,255,.35)');
  // pond with frog and lily
  ellipse(ctx, 330, 392, 86, 24, '#4a90a4');
  ellipse(ctx, 330, 388, 74, 18, '#5fa8bd');
  ellipse(ctx, 288, 390, 22, 9, '#3f9e57');
  circle(ctx, 288, 384, 6, '#d94f7a');
  ellipse(ctx, 378, 398, 18, 8, '#57b06a');
  if (!alt('frog')) {
    ellipse(ctx, 338, 382, 15, 10, '#57b06a');
    circle(ctx, 330, 372, 6, '#57b06a'); circle(ctx, 346, 372, 6, '#57b06a');
    circle(ctx, 330, 371, 2.6, '#14202e'); circle(ctx, 346, 371, 2.6, '#14202e');
    ctx.beginPath(); ctx.arc(338, 382, 7, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.strokeStyle = '#2e6b3e'; ctx.lineWidth = 2; ctx.stroke();
  }
  // butterfly and snail
  const wing = alt('butterfly') ? '#7a4fd9' : '#f28c28';
  ellipse(ctx, 252, 118, 15, 10, wing, -0.6);
  ellipse(ctx, 282, 118, 15, 10, wing, 0.6);
  ellipse(ctx, 255, 134, 11, 8, wing, 0.5);
  ellipse(ctx, 279, 134, 11, 8, wing, -0.5);
  ellipse(ctx, 267, 126, 4, 13, '#33424f');
  line(ctx, 267, 114, 256, 100, '#33424f', 2);
  line(ctx, 267, 114, 278, 100, '#33424f', 2);
  ellipse(ctx, 512, 402, 22, 10, '#c9b18c');
  circle(ctx, 500, 390, 15, alt('snail') ? '#4a7fc9' : '#d94f7a');
  ctx.beginPath(); ctx.arc(500, 390, 9, 0, Math.PI * 1.6);
  ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(500, 390, 4, 0, Math.PI * 1.8); ctx.stroke();
  line(ctx, 530, 396, 538, 382, '#c9b18c', 3);
  line(ctx, 524, 397, 528, 382, '#c9b18c', 3);
  circle(ctx, 538, 380, 3, '#33424f'); circle(ctx, 528, 380, 3, '#33424f');
}

// ------------------------------------------------------------- the levels
// x/y is where a player clicks (either panel), r the generous click radius
// and the size of the ring drawn once found. `what` is the wording the game
// uses when the difference is found, so a find also teaches the eye.
export const LEVELS = [
  {
    id: 'harbour', name: '1 · Harbour Dawn', paint: paintHarbour, seconds: 150,
    intro: 'Dawn at the harbour. Eleven things changed while the boats were out.',
    diffs: [
      { id: 'sail', x: 186, y: 258, r: 40, what: 'The big sail changed colour' },
      { id: 'lamp', x: 479, y: 110, r: 30, what: 'The lighthouse lamp went out' },
      { id: 'stripe', x: 479, y: 158, r: 28, what: 'A lighthouse stripe turned navy' },
      { id: 'gull', x: 338, y: 62, r: 28, what: 'One gull flew away' },
      { id: 'cloud', x: 268, y: 44, r: 34, what: 'A small cloud drifted off' },
      { id: 'roof', x: 317, y: 178, r: 36, what: 'The tall house got a slate roof' },
      { id: 'window', x: 240, y: 232, r: 24, what: 'A harbour window went dark' },
      { id: 'flag', x: 398, y: 167, r: 26, what: 'The flag changed colour' },
      { id: 'hull', x: 405, y: 355, r: 32, what: 'The little boat was repainted' },
      { id: 'buoy', x: 308, y: 374, r: 28, what: 'The buoy turned green' },
      { id: 'crates', x: 44, y: 332, r: 30, what: 'A crate was carried away' },
    ],
  },
  {
    id: 'market', name: '2 · Market Noon', paint: paintMarket, seconds: 160,
    intro: 'Noon in the square. The stalls have been busy — spot what moved.',
    diffs: [
      { id: 'clock', x: 275, y: 104, r: 32, what: 'The clock tells a different time' },
      { id: 'flowers', x: 49, y: 172, r: 28, what: 'The window flowers are gone' },
      { id: 'bunting', x: 134, y: 152, r: 26, what: 'One bunting flag turned violet' },
      { id: 'awning', x: 102, y: 216, r: 38, what: 'The fruit stall awning changed' },
      { id: 'apples', x: 62, y: 276, r: 34, what: 'The apples are green now' },
      { id: 'bread', x: 309, y: 298, r: 26, what: 'A loaf of bread was sold' },
      { id: 'jars', x: 274, y: 258, r: 26, what: 'A preserve jar left the shelf' },
      { id: 'sign', x: 322, y: 269, r: 28, what: 'The sign shows a moon, not a sun' },
      { id: 'umbrella', x: 496, y: 196, r: 34, what: 'The umbrella changed colour' },
      { id: 'lantern', x: 280, y: 207, r: 28, what: 'A lantern vanished from the string' },
      { id: 'cat', x: 128, y: 342, r: 32, what: 'The market cat changed colour' },
    ],
  },
  {
    id: 'observatory', name: '3 · Observatory Night', paint: paintObservatory, seconds: 170,
    intro: 'Night at the observatory. Twelve quiet changes under the stars.',
    diffs: [
      { id: 'moon', x: 92, y: 72, r: 38, what: 'The moon waned to a crescent' },
      { id: 'comet', x: 392, y: 94, r: 30, what: 'The comet has passed' },
      { id: 'constellation', x: 446, y: 118, r: 26, what: 'A new star joined the constellation' },
      { id: 'finial', x: 215, y: 148, r: 24, what: 'The dome star turned ice-blue' },
      { id: 'telescope', x: 266, y: 190, r: 34, what: 'The telescope was repainted rose' },
      { id: 'window', x: 154, y: 304, r: 28, what: 'An observatory window went dark' },
      { id: 'door', x: 215, y: 332, r: 30, what: 'The door turned green' },
      { id: 'lamp', x: 176, y: 344, r: 26, what: 'A path lamp burns blue' },
      { id: 'owl', x: 442, y: 260, r: 30, what: 'The owl left its branch' },
      { id: 'foxtail', x: 430, y: 400, r: 26, what: 'The fox lost its white tail-tip' },
      { id: 'signpost', x: 92, y: 362, r: 30, what: 'The signpost points the other way' },
      { id: 'mushrooms', x: 330, y: 406, r: 26, what: 'A mushroom was picked' },
    ],
  },
  {
    id: 'greenhouse', name: '4 · Greenhouse Rain', paint: paintGreenhouse, seconds: 180,
    intro: 'Rain on the glass. The greenhouse keeper rearranged twelve things.',
    diffs: [
      { id: 'crack', x: 502, y: 66, r: 30, what: 'A pane of glass cracked' },
      { id: 'sunflower', x: 206, y: 140, r: 38, what: 'The sunflower lost petals' },
      { id: 'basket', x: 442, y: 116, r: 34, what: 'The hanging basket lost its flowers' },
      { id: 'bird', x: 336, y: 94, r: 30, what: 'The little bird flew off' },
      { id: 'butterfly', x: 267, y: 124, r: 30, what: 'The butterfly turned violet' },
      { id: 'thermometer', x: 422, y: 206, r: 30, what: 'The thermometer fell' },
      { id: 'potstripe', x: 140, y: 258, r: 26, what: 'A pot gained a white stripe' },
      { id: 'leaf', x: 116, y: 300, r: 28, what: 'A big leaf was snipped away' },
      { id: 'mushrooms', x: 210, y: 390, r: 28, what: 'Two mushrooms were picked' },
      { id: 'wateringcan', x: 478, y: 342, r: 34, what: 'The watering can turned red' },
      { id: 'frog', x: 338, y: 380, r: 28, what: 'The frog dived under' },
      { id: 'snail', x: 500, y: 390, r: 28, what: 'The snail shell turned blue' },
    ],
  },
];
