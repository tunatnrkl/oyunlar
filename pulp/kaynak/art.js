// Pulp! drawings: fruit, ant, balls, icons, tablecloth.
(function () {
'use strict';
const TAU = Math.PI * 2, INK = '#3b1428';
const E = (c, x, y, a, b, f, r = 0) => { c.beginPath(); c.ellipse(x, y, a, b, r, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } };
const P = (c, f, d) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } return p; };
const L = (c, s, w, d) => { c.strokeStyle = s; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke(new Path2D(d)); };
const O = (c, f, d, w = 3.4) => { const p = P(c, f, d); c.strokeStyle = INK; c.lineWidth = w; c.lineJoin = 'round'; c.stroke(p); return p; };
const OE = (c, f, x, y, a, b, r = 0, w = 3.4) => { E(c, x, y, a, b, f, r); c.strokeStyle = INK; c.lineWidth = w; c.stroke(); };
function face(c, y, s, mood) { // angry little eyes
  for (const d of [-1, 1]) { E(c, d * 7 * s, y, 5 * s, 5.8 * s, '#fff'); E(c, d * 5.6 * s, y + 1 * s, 2.6 * s, 3.2 * s, INK); }
  L(c, INK, 2.8 * s, `M${-13 * s} ${y - 8 * s}L${-3 * s} ${y - 4 * s}M${13 * s} ${y - 8 * s}L${3 * s} ${y - 4 * s}`);
  if (mood) { E(c, 0, y + 12 * s, 6 * s, 4.6 * s, INK); P(c, '#fff', `M${-4 * s} ${y + 8.6 * s}H${4 * s}L${2 * s} ${y + 11 * s}H${-2 * s}Z`); } else L(c, INK, 2.4 * s, `M${-4 * s} ${y + 11 * s}Q0 ${y + 7.6 * s} ${4 * s} ${y + 11 * s}`);
}
const shine = (c, x, y, a, b) => E(c, x, y, a, b, 'rgba(255,255,255,.55)', -.6);
// each drawn with its body about 32 units in radius
const ART = {
  berry(c) { O(c, '#ff3b5c', 'M0 32Q-32 10 -29 -10Q-26 -24 0 -20Q26 -24 29 -10Q32 10 0 32Z'); for (const [x, y] of [[-17, 6], [17, 6], [-9, 18], [9, 18], [0, 25], [-21, -5], [21, -5]]) E(c, x, y, 1.8, 2.8, '#ffd9a0'); O(c, '#4fb848', 'M0 -18L-20 -14L-13 -23L-22 -30L-6 -27L0 -36L6 -27L22 -30L13 -23L20 -14Z'); face(c, -3, 1); shine(c, -18, -11, 4, 2.6); },
  orange(c) { OE(c, '#ff9a1f', 0, 2, 30, 29); E(c, 4, 9, 22, 19, 'rgba(255,190,60,.55)'); O(c, '#4fb848', 'M2 -26Q8 -42 24 -36Q20 -24 2 -26Z'); shine(c, -17, -13, 6, 3.6); face(c, 0, 1.15); },
  blue(c) { OE(c, '#5b6cff', 0, 2, 29, 28); O(c, '#3a45c4', 'M0 -14L-7 -20L-14 -19L-10 -26L-12 -33L-3 -29L4 -34L6 -27L13 -24L7 -20Z', 2.6); face(c, 4, 1.3); shine(c, -19, -7, 5, 3); },
  lemon(c) { O(c, '#ffe02e', 'M-37 2Q-33 -4 -28 -8Q-18 -25 0 -25Q18 -25 28 -8Q33 -4 37 2Q33 7 28 11Q18 27 0 27Q-18 27 -28 11Q-33 7 -37 2Z'); shine(c, -14, -14, 7, 3.6); face(c, 0, 1.1, 1); },
  grapes(c) { L(c, '#7b4a2a', 5, 'M0 -24V-37'); O(c, '#4fb848', 'M2 -30Q14 -44 26 -34Q18 -22 2 -30Z'); for (const [x, y] of [[0, 25], [-11, 15], [11, 15], [-20, 2], [20, 2], [0, 7], [-15, -13], [15, -13], [0, -14]]) { OE(c, '#a24be0', x, y, 12.5, 12.5); shine(c, x - 4, y - 5, 3.5, 2.2); } face(c, 0, 1.05); },
  grape(c) { OE(c, '#a24be0', 0, 0, 29, 29, 0, 5); shine(c, -13, -14, 7, 4); face(c, 1, 1.5); },
  chili(c, t) { O(c, '#ff4a1c', 'M-18 -18Q0 -30 18 -18Q26 4 10 20Q2 31 -20 34Q-8 24 -14 10Q-24 -4 -18 -18Z'); O(c, '#4fb848', 'M-20 -16Q-14 -28 -2 -26Q0 -38 10 -38L7 -26Q18 -26 20 -16Q8 -21 0 -16Q-8 -21 -20 -16Z'); face(c, -3, 1, 1); shine(c, -14, 3, 3, 6); L(c, '#ffd21f', 4, 'M12 -39l5 -5M13 -36h7M8 -42v-6'); },
  kiwi(c) { OE(c, '#9a6b3c', 0, 0, 31, 29); L(c, '#7a5029', 2.4, 'M-25 -8l-5 -4M-20 -18l-4 -5M22 -18l5 -4M27 6l6 1M-28 8l-6 2M-14 25l-3 6M14 25l4 6M2 28v6'); E(c, 0, 1, 23, 21, '#8fd13a'); E(c, 0, 1, 11, 10, '#e6f5b4'); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; E(c, Math.cos(a) * 17, 1 + Math.sin(a) * 15, 1.6, 2.6, INK, a + 1.57); } face(c, 0, 1); },
  pine(c, big) { O(c, '#3f9e4a', 'M0 -14L-20 -30L-11 -29L-17 -43L-6 -35L0 -50L6 -35L17 -43L11 -29L20 -30Z'); O(c, '#ffc52e', 'M-24 4Q-25 -20 0 -21Q25 -20 24 4Q24 32 0 33Q-24 32 -24 4Z'); L(c, '#dc8f14', 2.4, 'M-20 -10L16 26M-23 6L2 31M-8 -20L23 10M20 -10L-16 26M23 6L-2 31M8 -20L-23 10'); face(c, 3, 1.15, big); if (big) { O(c, '#ffe773', 'M-20 -21L-23 -38L-11 -29L0 -41L11 -29L23 -38L20 -21Z'); E(c, 0, -26, 3.4, 3.4, '#ff3b5c'); } },
  coco(c, big) { OE(c, '#7b4a2a', 0, 0, 31, 31); L(c, '#a36a40', 2.6, 'M-22 -14Q-10 -26 4 -26M-26 6Q-24 18 -12 25M26 -4Q26 14 12 25M10 -20Q20 -17 24 -9'); L(c, '#5a3019', 2.6, 'M-8 27l-2 7M6 28l3 6M-29 -3l-6 -1M29 3l6 1'); face(c, -1, 1.3, big); if (big) { O(c, '#f4efe4', 'M-20 -23L-12 -14L-7 -24L0 -15L8 -24L13 -14L21 -23Q8 -37 -20 -23Z', 3); L(c, '#ff3b5c', 4, 'M-18 13l9 5M18 13l-9 5'); } },
  gold(c) { O(c, '#ffd21f', 'M0 -26Q12 -26 12 -12Q14 -2 23 5Q30 32 0 33Q-30 32 -23 5Q-14 -2 -12 -12Q-12 -26 0 -26Z'); P(c, '#fff0a0', 'M-6 -18Q-6 -2 -16 8Q-20 18 -14 25Q-24 20 -19 6Q-10 -2 -10 -14Z'); L(c, '#7b4a2a', 5, 'M0 -26Q0 -34 5 -38'); O(c, '#4fb848', 'M3 -31Q14 -44 24 -34Q16 -24 3 -31Z'); for (const d of [-1, 1]) { E(c, d * 7, 6, 6, 7, '#fff'); E(c, d * 7, 7, 3, 4, INK); } E(c, 0, 19, 3.6, 4.4, INK); },
  melon(c) { OE(c, '#2f9e4a', 0, 0, 32, 31, 0, 2.6); c.save(); E(c, 0, 0, 31, 30); c.clip(); L(c, '#1c6e35', 4.6, 'M-22 -28Q-34 0 -22 28M-8 -32Q-14 -20 -11 -8M8 -32Q14 -20 11 -8M22 -28Q34 0 22 28M-9 32Q-12 24 -10 20M9 32Q12 24 10 20'); c.restore(); shine(c, -15, -20, 6, 3); face(c, -1, 1.35, 1); },
  king(c) { ART.pine(c, 1); }, nut(c) { ART.coco(c, 1); },
  durian(c) { let d = ''; for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, r = i % 2 ? 27 : 36; d += (i ? 'L' : 'M') + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1); } O(c, '#a9c23a', d + 'Z', 2.4); for (const [x, y] of [[-14, -17], [0, -21], [14, -17], [-21, 2], [21, 2], [-15, 17], [15, 17]]) P(c, '#7f962a', `M${x - 4} ${y + 3}L${x} ${y - 5}L${x + 4} ${y + 3}Z`); for (const s of [-1, 1]) { E(c, s * 9, -2, 7, 7.6, '#fff36b'); E(c, s * 7.4, -1, 3, 4, INK); } L(c, INK, 4, 'M-19 -13L-4 -6M19 -13L4 -6'); O(c, INK, 'M-12 11Q0 6 12 11Q10 23 0 23Q-10 23 -12 11Z', 1); P(c, '#fff', 'M-10 11L-6 17L-3 10ZM10 11L6 17L3 10Z'); },
};
const BALL = {
  iron(c) { OE(c, '#5a5870', 0, 0, 30, 30); E(c, 3, 5, 23, 22, '#6e6c88'); shine(c, -12, -13, 8, 5); for (const [x, y] of [[14, -14], [-16, 10], [13, 14]]) E(c, x, y, 3, 3, '#45435a'); },
  bowl(c) { OE(c, '#1f7ae0', 0, 0, 30, 30); P(c, '#4ea2ff', 'M-28 4Q-10 -12 6 2T28 -4Q28 20 6 28Q-20 30 -28 4Z'); for (const [x, y] of [[4, -14], [13, -10], [6, -4]]) E(c, x, y, 3.6, 4, INK); shine(c, -13, -14, 7, 4); },
  yoyo(c) { OE(c, '#ff4f9a', 0, 0, 30, 30); OE(c, '#fff', 0, 0, 20, 20, 0, 2.4); P(c, '#ffb81f', 'M0 -14L4 -5L14 -4L6 3L9 13L0 7L-9 13L-6 3L-14 -4L-4 -5Z'); shine(c, -18, -17, 5, 3); },
  disco(c) { OE(c, '#c9d4f2', 0, 0, 30, 30); c.save(); E(c, 0, 0, 28.5, 28.5); c.clip(); const C = ['#ff8ad0', '#8ae6ff', '#fff', '#b79bff', '#e6ecff', '#a9b6e6']; for (let y = -3; y < 3; y++) for (let x = -3; x < 3; x++) { c.fillStyle = C[(x * 7 + y * 5 + 60) % 6]; c.fillRect(x * 10 + 1, y * 10 + 1, 8.4, 8.4); } c.restore(); },
  dice(c) { O(c, '#fff', 'M-20 -26H20Q26 -26 26 -20V20Q26 26 20 26H-20Q-26 26 -26 20V-20Q-26 -26 -20 -26Z'); for (const [x, y] of [[-13, -13], [13, -13], [0, 0], [-13, 13], [13, 13]]) E(c, x, y, 5, 5, '#ff3b5c'); },
  sun(c) { let d = ''; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, r = i % 2 ? 26 : 35; d += (i ? 'L' : 'M') + Math.cos(a) * r + ' ' + Math.sin(a) * r; } O(c, '#ff8a1f', d + 'Z'); E(c, 0, 0, 22, 22, '#ffd21f'); E(c, -7, -2, 2.6, 4, INK); E(c, 7, -2, 2.6, 4, INK); L(c, INK, 3, 'M-7 7Q0 14 7 7'); },
  twin(c) { OE(c, '#e8e3d2', 0, 0, 30, 30); for (const [x, y, r] of [[-10, -10, 6], [11, -4, 4.5], [-3, 12, 7], [14, 13, 3]]) E(c, x, y, r, r, '#c4bda6'); },
};
function ant(c, t, run, dir, hurt) { // seen from the side, about 22 units tall
  c.save(); c.scale(dir, 1); const w = run ? Math.sin(t * 26) * 7 : 0;
  L(c, INK, 4, `M-8 8L${-13 + w} 21M0 9L${0 - w} 22M7 8L${12 + w} 21`); OE(c, '#d8452f', -15, 2, 13, 10, -.25, 3); OE(c, '#d8452f', 0, 4, 9, 8, 0, 3); OE(c, '#ef5b3f', 13, -8, 14, 12.5, 0, 3);
  L(c, INK, 3, 'M9 -19Q6 -30 -1 -31M17 -20Q20 -30 27 -29'); E(c, -1, -31, 3, 3, INK); E(c, 27, -29, 3, 3, INK);
  O(c, '#ffd21f', 'M0 -14Q4 -25 14 -24Q25 -22 27 -12Q14 -17 0 -14Z', 3); // yellow hard hat
  if (hurt) L(c, INK, 3, 'M8 -10l6 6M14 -10l-6 6M19 -10l5 6M24 -10l-5 6'); else { E(c, 11, -7, 4.6, 5.4, '#fff'); E(c, 21, -7, 4.2, 5.2, '#fff'); E(c, 12.6, -6.4, 2.4, 3, INK); E(c, 22, -6.4, 2.4, 3, INK); L(c, INK, 2.2, 'M13 1Q17 4 21 1'); }
  c.restore();
}
const heart = (c, f = '#ff3b5c') => O(c, f, 'M0 26Q-32 4 -28 -12Q-22 -28 -7 -22Q-2 -20 0 -14Q2 -20 7 -22Q22 -28 28 -12Q32 4 0 26Z');
const bolt = (c, f = '#ffe02e', x = 0, y = 0, s = 1) => { c.save(); c.translate(x, y); c.scale(s, s); O(c, f, 'M6 -30L-18 6H-2L-8 30L18 -8H3Z'); c.restore(); };
const flame = (c, s = 1) => { c.save(); c.scale(s, s); O(c, '#ff6a1f', 'M0 30Q-26 26 -22 2Q-18 -8 -12 -14Q-10 -4 -4 -4Q-8 -22 8 -34Q8 -18 18 -8Q32 24 0 30Z'); P(c, '#ffd21f', 'M0 26Q-14 22 -11 8Q-6 2 -1 -2Q4 6 10 8Q16 22 0 26Z'); c.restore(); };
const burst = (c, f, r = 32, n = 9, q = .55) => { let d = ''; for (let i = 0; i < n * 2; i++) { const a = i / n / 2 * TAU - 1.57, k = i % 2 ? r * q : r; d += (i ? 'L' : 'M') + Math.cos(a) * k + ' ' + Math.sin(a) * k; } O(c, f, d + 'Z'); };
const sm = (c, x, y, s, f) => { c.save(); c.translate(x, y); c.scale(s, s); f(c); c.restore(); };
const ICON = {
  size: c => { sm(c, 0, 0, .95, BALL.iron); L(c, '#fff', 5, 'M-9 0H9M0 -9V9'); }, power: c => { O(c, '#8b8aa6', 'M-30 -10H30V10H-30Z'); O(c, '#5a5870', 'M-32 -22H-18V22H-32ZM18 -22H32V22H18Z'); },
  rope: c => { for (const [x, y] of [[-18, 18], [0, 0], [18, -18]]) { c.strokeStyle = INK; c.lineWidth = 13; c.beginPath(); c.ellipse(x, y, 13, 7, -.78, 0, TAU); c.stroke(); c.strokeStyle = '#c4c9e0'; c.lineWidth = 6.5; c.stroke(); } },
  spin: c => { c.lineCap = 'round'; for (const [w, s] of [[13, INK], [7, '#4ea2ff']]) { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.arc(0, 0, 23, .5, 5.2); c.stroke(); } O(c, '#4ea2ff', 'M4 -32L29 -20L8 -4Z'); }, ball: c => { sm(c, -13, 8, .62, BALL.iron); sm(c, 14, -9, .62, BALL.bowl); },
  feet: c => { O(c, '#ff4f9a', 'M-24 -22H-4L-2 -2Q8 2 24 4Q31 8 29 18H-24Z'); O(c, '#fff', 'M-26 17H31V25H-26Z'); L(c, '#fff', 4, 'M-2 -6L6 -10M4 -1L12 -5'); }, heart, mag: c => { O(c, '#ff3b5c', 'M-28 -24H-12V4Q-12 14 0 14Q12 14 12 4V-24H28V6Q26 30 0 30Q-26 30 -28 6Z'); O(c, '#fff', 'M-28 -24H-12V-12H-28ZM12 -24H28V-12H12Z'); },
  crit: c => { burst(c, '#ffd21f', 34, 10); c.fillStyle = INK; c.font = '26px "Lilita One",sans-serif'; c.textAlign = 'center'; c.fillText('x3', 0, 9); }, fire: flame, zap: c => bolt(c), ice: c => { for (const [w, s] of [[12, INK], [6, '#8ae6ff']]) L(c, s, w, 'M0 -28V28M-24 -14L24 14M24 -14L-24 14M-7 -25L0 -18L7 -25M-7 25L0 18L7 25'); },
  boom: c => { burst(c, '#ff8a1f', 35, 9); burst(c, '#ffe773', 20, 9); }, spit: c => { for (const [x, y, a] of [[0, -17, 0], [16, 12, 2.1], [-16, 12, -2.1]]) { c.save(); c.translate(x, y); c.rotate(a); O(c, '#5a3019', 'M0 -15Q11 2 7 10Q0 16 -7 10Q-11 2 0 -15Z'); c.restore(); } }, stomp: c => { for (const [r, f] of [[32, '#ffc9a0'], [22, '#ff9a5c'], [11, '#ff5b3f']]) OE(c, f, 0, 4, r, r * .72); },
  meteor: c => { flame(c, 1.15); sm(c, 0, 11, .5, BALL.iron); }, tesla: c => { sm(c, 0, 0, .9, BALL.disco); bolt(c, '#ffe02e', 0, 0, .95); }, chain: c => { burst(c, '#ff3b5c', 36, 12, .7); burst(c, '#ffd21f', 25, 9); burst(c, '#fff', 12, 7); }, hole: c => { OE(c, '#7a3bd1', 0, 0, 32, 32); E(c, 0, 0, 24, 24, '#4b1f8f'); E(c, 0, 0, 14, 14, '#170a2b'); L(c, '#d9b8ff', 3.4, 'M-22 -8Q-12 -26 8 -23M22 8Q12 26 -8 23'); },
  hp: heart, pow: c => ICON.power(c), luck: c => ART.gold(c), head: c => { O(c, '#ff4f9a', 'M-20 -30H22L12 -16L22 -2H-14V30H-20Z'); }, gift: c => { O(c, '#ff4f9a', 'M-26 -8H26V28H-26Z'); O(c, '#ff7ab8', 'M-30 -18H30V-4H-30Z'); O(c, '#ffd21f', 'M-6 -18H6V28H-6Z'); O(c, '#ffd21f', 'M0 -18Q-24 -20 -18 -32Q-6 -36 0 -18Q6 -36 18 -32Q24 -20 0 -18Z'); }, magnet: c => ICON.mag(c), sugar: c => { O(c, '#fff', 'M-22 -14L2 -26L24 -14V14L0 27L-22 14Z'); P(c, '#dfe6f5', 'M0 0L24 -14V14L0 27Z'); L(c, INK, 2.6, 'M-22 -14L0 0L24 -14M0 0V27'); },
};
let cache = {}, res = 2;
function spr(kind, r, white) { // cached fruit, at world radius r
  const k = kind + (white ? 'w' : ''); if (cache[k]) return cache[k];
  const s = r / 31, w = 112 * s, cv = document.createElement('canvas'); cv.width = cv.height = Math.ceil(w * res); const c = cv.getContext('2d'); c.scale(res * s, res * s); c.translate(56, 58); (ART[kind] || BALL[kind.slice(1)])(c);
  if (white) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = white === 2 ? 'rgba(120,215,255,.6)' : 'rgba(255,255,255,.8)'; c.fillRect(-60, -60, 120, 120); } cv.w = w; return cache[k] = cv;
}
function icon(cv, f, w = 72, dark) { const d = Math.min(3, devicePixelRatio || 1); cv.width = cv.height = w * d; cv.style.width = cv.style.height = w + 'px'; const c = cv.getContext('2d'); c.scale(w * d / 88, w * d / 88); c.translate(44, 46); f(c); if (dark) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(40,20,60,.75)'; c.fillRect(-60, -60, 120, 120); } }
function cloth(c, w, h) { c.fillStyle = '#e9fbf4'; c.fillRect(0, 0, w, h); const s = 58; c.fillStyle = 'rgba(77,203,178,.3)'; for (let x = -s / 2; x < w; x += s * 2) c.fillRect(x, 0, s, h); for (let y = -s / 2; y < h; y += s * 2) c.fillRect(0, y, w, s); }
function splat(c, x, y, r, col, seedy) {
  c.fillStyle = col; const n = 9 + Math.random() * 5 | 0, a0 = Math.random() * TAU; c.beginPath(); for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU, q = r * (.75 + Math.random() * .75), a1 = a0 + (i + .5) / n * TAU, b = r * .7; c.quadraticCurveTo(x + Math.cos(a) * q * 1.35, y + Math.sin(a) * q * 1.35, x + Math.cos(a1) * b, y + Math.sin(a1) * b); } c.closePath(); c.fill();
  for (let i = 0; i < 6; i++) { const a = Math.random() * TAU, q = r * (1.2 + Math.random() * 1.3), s = r * (.07 + Math.random() * .17); E(c, x + Math.cos(a) * q, y + Math.sin(a) * q, s, s * .8, col); }
  c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.ellipse(x - r * .25, y - r * .3, r * .28, r * .13, -.6, 0, TAU); c.fill();
  if (seedy) for (let i = 0; i < 4; i++) E(c, x + (Math.random() - .5) * r, y + (Math.random() - .5) * r, 1.6, 2.6, INK, Math.random() * 3);
}
window.Art = { INK, ART, BALL, ICON, ant, heart, spr, icon, cloth, splat, setRes(r) { res = r; cache = {}; }, E, L };
})();
