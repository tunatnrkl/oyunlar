// Pulp! game rules. No drawing or sound; runs in the browser and in Node.
(function (root) {
'use strict';
const TAU = Math.PI * 2, hyp = Math.hypot, R = Math.random, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const WIN = 240;

// hp, speed, radius, seeds, score, juice colour, first seen (s), spawn weight
const FRUIT = {
  berry:  { hp: 1,   sp: 62,  r: 17, xp: 1, pt: 10,  c: '#ff3b5c', at: 0,   w: 10 },
  orange: { hp: 2.4, sp: 52,  r: 23, xp: 2, pt: 20,  c: '#ff9a1f', at: 18,  w: 8 },
  blue:   { hp: .8,  sp: 105, r: 13, xp: 1, pt: 12,  c: '#5b6cff', at: 32,  w: 7 },
  lemon:  { hp: 2.6, sp: 48,  r: 20, xp: 2, pt: 30,  c: '#ffe02e', at: 50,  w: 5 },
  grapes: { hp: 4,   sp: 42,  r: 27, xp: 2, pt: 35,  c: '#a24be0', at: 72,  w: 4 },
  chili:  { hp: 1.5, sp: 74,  r: 18, xp: 1, pt: 25,  c: '#ff4a1c', at: 88,  w: 4 },
  kiwi:   { hp: 7,   sp: 46,  r: 26, xp: 4, pt: 50,  c: '#8fd13a', at: 110, w: 5 },
  pine:   { hp: 9,   sp: 34,  r: 28, xp: 5, pt: 70,  c: '#ffc52e', at: 135, w: 3 },
  coco:   { hp: 16,  sp: 40,  r: 30, xp: 7, pt: 100, c: '#f4efe4', at: 165, w: 3 },
  grape:  { hp: .6,  sp: 90,  r: 11, xp: 1, pt: 8,   c: '#a24be0', at: 1e9, w: 0 },
  gold:   { hp: 5,   sp: 150, r: 22, xp: 12, pt: 500, c: '#ffd21f', at: 1e9, w: 0 },
  melon:  { hp: 48,  sp: 46,  r: 66, xp: 14, pt: 1000, c: '#ff4d6a', at: 1e9, w: 0, boss: 'Big Melon' },
  king:   { hp: 250, sp: 34,  r: 66, xp: 22, pt: 2000, c: '#ffc52e', at: 1e9, w: 0, boss: 'Pineapple King' },
  nut:    { hp: 700, sp: 44,  r: 68, xp: 30, pt: 3000, c: '#f4efe4', at: 1e9, w: 0, boss: 'Mad Coconut' },
  durian: { hp: 2100, sp: 40,  r: 84, xp: 60, pt: 8000, c: '#c9e04a', at: 1e9, w: 0, boss: 'Durian the Terrible' },
};
const BOSSES = [[55, 'melon'], [115, 'king'], [175, 'nut'], [WIN, 'durian']];
// The first three bosses can come in any order, so strength and reward belong to the slot, not the fruit.
const SLOT = [{ hp: 48, xp: 14, pt: 1000, shots: 5 }, { hp: 250, xp: 22, pt: 2000, shots: 9 }, { hp: 700, xp: 30, pt: 3000, shots: 9 }];
const NAME = { berry: 'a strawberry', orange: 'an orange', blue: 'a blueberry', lemon: 'a lemon', grapes: 'a bunch of grapes', grape: 'a grape', chili: 'a chili', kiwi: 'a kiwi', pine: 'a pineapple', coco: 'a coconut', melon: 'Big Melon', king: 'Pineapple King', nut: 'Mad Coconut', durian: 'Durian the Terrible' };

const UP = {
  size:  { n: 'Bigger Ball',   d: 'Ball grows 22%',              max: 4 },
  power: { n: 'Heavy Metal',   d: '+35% damage',                 max: 5 },
  rope:  { n: 'Long Chain',    d: 'Reach grows 20%',             max: 3 },
  spin:  { n: 'Whirlwind',     d: 'Ball spins faster by itself', max: 3 },
  ball:  { n: 'Extra Ball',    d: 'Swing one more ball',         max: 2, rare: 1 },
  feet:  { n: 'Quick Feet',    d: 'Run 15% faster',              max: 3 },
  heart: { n: 'Big Heart',     d: '+1 heart, heal fully',        max: 3 },
  mag:   { n: 'Seed Magnet',   d: 'Pull seeds from far away',    max: 2 },
  crit:  { n: 'Bonk!',         d: '+15% chance of triple damage', max: 3 },
  fire:  { n: 'Hot Sauce',     d: 'Ball leaves a trail of fire', max: 3 },
  zap:   { n: 'Static Shock',  d: 'Hits zap nearby fruit',       max: 3 },
  ice:   { n: 'Brain Freeze',  d: 'Hits freeze fruit',           max: 2 },
  boom:  { n: 'Fizzy Pop',     d: 'Smashed fruit may explode',   max: 3 },
  spit:  { n: 'Seed Spitter',  d: 'Smashed fruit shoot seeds',   max: 3 },
  stomp: { n: 'Stomp',         d: 'Shockwave every 4 seconds',   max: 3 },
  // fusions: appear when both parents are ready
  meteor:{ n: 'Meteor',        d: 'Fire trail turns huge and deadly', max: 1, need: { fire: 2, size: 2 } },
  tesla: { n: 'Tesla Coil',    d: 'Lightning strikes nonstop',        max: 1, need: { zap: 2, spin: 1 } },
  chain: { n: 'Chain Reaction',d: 'Every explosion is twice as big',  max: 1, need: { boom: 2, crit: 1 } },
  hole:  { n: 'Black Hole',    d: 'Ball sucks in all nearby fruit',   max: 1, need: { ice: 1, mag: 1 } },
};
const BALLS = {
  iron:  { n: 'Old Iron',    d: 'The classic wrecking ball.',            cost: 0 },
  bowl:  { n: 'Bowling Ball',d: 'Bigger and heavier, but slower.',       cost: 150, size: 1.3, pow: 1.35, spin: .8 },
  yoyo:  { n: 'Yo-yo',       d: 'Small, long string, wild speed.',       cost: 300, size: .85, spin: 1.45, rope: 1.25 },
  disco: { n: 'Disco Ball',  d: 'Starts with Static Shock.',             cost: 500, up: 'zap' },
  dice:  { n: 'Lucky Die',   d: 'Every hit rolls 1 to 6 for damage.',    cost: 800, dice: 1 },
  sun:   { n: 'Tiny Sun',    d: 'Starts with Hot Sauce.',                cost: 1200, up: 'fire', pow: 1.1 },
  twin:  { n: 'Twin Moons',  d: 'Starts with two smaller balls.',        cost: 1800, up: 'ball', size: .85 },
};
const PERM = {
  hp:   { n: 'Tough shell', d: '+1 heart',           cost: [120, 400] },
  pow:  { n: 'Strong arms', d: '+10% damage',        cost: [60, 120, 220, 380, 600] },
  luck: { n: 'Lucky legs',  d: 'More golden pears',  cost: [80, 200, 420] },
  head: { n: 'Head start',  d: 'Begin with a free upgrade', cost: [200, 700] },
};

function newGame(o) {
  const b = BALLS[o.ball] || BALLS.iron, P = o.perm || {};
  const S = { t: 0, W: o.W, H: o.H, B: b, perm: P, up: {}, lvl: 1, xp: 0, need: 5, pend: 0, score: 0, kills: 0, combo: 0, comboT: 0, best: 0, fz: 0, fzNeed: 45, fzT: 0, fzN: 0,
    hx: o.W / 2, hy: o.H / 2, tx: o.W / 2, ty: o.H / 2, vx: 0, vy: 0, hp: 0, maxHp: 3 + (P.hp || 0), inv: 0, balls: [], en: [], seeds: [], fires: [], shots: [], spits: [], items: [], ev: [], q: [],
    spawn: 0, ring: 24, bossI: 0, boss: 0, stompT: 0, teslaT: 0, over: null, won: false, sugar: 0, golds: 0, bosses: 0, fused: 0, id: 1, tut: !!o.tut, goldT: 20 + R() * 22, order: ['melon', 'king', 'nut'], by: null, intro: o.tut ? 0 : 2, spice: o.spice || 0 };
  S.hp = S.maxHp;
  if (o.shuffle) for (let i = 2; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [S.order[i], S.order[j]] = [S.order[j], S.order[i]]; }
  if (b.up) S.up[b.up] = 1;
  setBalls(S);
  const n = o.tut ? 4 : 6;
  for (let i = 0; i < n; i++) { const a = i / n * TAU + .6; const e = add(S, 'berry', S.hx + Math.cos(a) * 165, S.hy + Math.sin(a) * 165); e.still = o.tut ? 1e9 : 1.2; }
  return S;
}
function setBalls(S) { const n = 1 + (S.up.ball || 0); while (S.balls.length < n) { const a = S.balls.length * TAU / n; S.balls.push({ x: S.hx + Math.cos(a) * 90, y: S.hy + Math.sin(a) * 90, vx: -Math.sin(a) * 300, vy: Math.cos(a) * 300, i: S.balls.length, f: 0 }); } }
const lv = (S, k) => S.up[k] || 0;
const ballR = S => 25 * (S.B.size || 1) * Math.pow(1.22, lv(S, 'size')) * (S.fzT > 0 ? 1.6 : 1);
const ropeL = (S, i) => 118 * (S.B.rope || 1) * Math.pow(1.2, lv(S, 'rope')) * [1, .72, 1.3][i];
const power = S => (S.B.pow || 1) * (1 + .35 * lv(S, 'power')) * (1 + .1 * (S.perm.pow || 0)) * (S.fzT > 0 ? 2.2 : 1);
const magR = S => S.fzT > 0 ? 2000 : 85 * Math.pow(1.9, lv(S, 'mag'));
function add(S, k, x, y, hpM) {
  const F = FRUIT[k], late = Math.max(0, S.t - WIN), hot = 1 + .2 * S.spice;
  const m = hpM || (F.boss ? Math.pow(1.02, late) : (1 + Math.pow(S.t / 62, 2)) * Math.pow(1.022, late)) * hot;
  const e = { id: S.id++, k, x, y, vx: 0, vy: 0, r: F.r, hp: F.hp * m, max: F.hp * m, cd: [0, 0, 0], flash: 0, ice: 0, a: R() * TAU, t: 0, st: 0, still: 0, kx: 0, ky: 0, fly: 0, ch: 0 };
  S.en.push(e); return e;
}
function edge(S) { const m = 36, p = R() * 2 * (S.W + S.H); return p < S.W ? [p, -m] : p < 2 * S.W ? [p - S.W, S.H + m] : p < 2 * S.W + S.H ? [-m, p - 2 * S.W] : [S.W + m, p - 2 * S.W - S.H]; }
function hurtE(S, e, d, o = {}) {
  if (e.dead) return;
  e.hp -= d; e.flash = .1;
  S.ev.push({ e: 'hit', x: e.x, y: e.y, d, crit: o.crit, by: o.by, k: e.k, big: FRUIT[e.k].boss, die: o.die });
  if (e.hp <= 0) kill(S, e);
}
function kill(S, e) {
  e.dead = 1; const F = FRUIT[e.k];
  S.kills++; S.combo++; S.comboT = 2.2; S.best = Math.max(S.best, S.combo);
  const mult = Math.min(20, 1 + Math.floor(S.combo / 10)); const pts = (e.slot ? e.slot.pt : F.pt) * mult; S.score += pts;
  S.ev.push({ e: 'kill', k: e.k, x: e.x, y: e.y, r: e.r, c: F.c, pts, combo: S.combo, boss: F.boss });
  if (S.fzT <= 0 && ++S.fz >= S.fzNeed) { S.fz = 0; S.fzN++; S.fzNeed = 45 + S.fzN * 25; S.fzT = 6; S.ev.push({ e: 'frenzy' }); for (const o of S.en) { const d = hyp(o.x - S.hx, o.y - S.hy) || 1; if (o !== e && !o.dead && d < 2000) { o.kx += (o.x - S.hx) / d * 400; o.ky += (o.y - S.hy) / d * 400; S.q.push({ t: .08 + d / 2500, x: o.x, y: o.y, r: 30, d: 2 + S.t / 40 }); } } }
  let xp = e.slot ? e.slot.xp : F.xp, n = F.boss ? 14 : Math.min(4, xp); const each = xp / n;
  for (let i = 0; i < n; i++) { const a = R() * TAU, v = 60 + R() * (F.boss ? 300 : 110); S.seeds.push({ x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, v: each, t: 0 }); }
  if (S.seeds.length > 220) { const s = S.seeds.shift(); S.seeds[0].v += s.v; }
  if (e.k === 'grapes') for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, g = add(S, 'grape', e.x + Math.cos(a) * 14, e.y + Math.sin(a) * 14); g.kx = Math.cos(a) * 240; g.ky = Math.sin(a) * 240; }
  if (e.k === 'melon') for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, g = add(S, 'berry', e.x + Math.cos(a) * 40, e.y + Math.sin(a) * 40); g.kx = Math.cos(a) * 320; g.ky = Math.sin(a) * 320; }
  if (e.k === 'chili') S.q.push({ t: .06, x: e.x, y: e.y, r: 105, d: 5 });
  const bm = lv(S, 'boom'); if (bm && e.k !== 'chili' && R() < .1 + .1 * bm) S.q.push({ t: .07, x: e.x, y: e.y, r: 62 + 10 * bm, d: 1.5 + bm * power(S) });
  const sp = lv(S, 'spit'); if (sp && S.spits.length < 90) { const a0 = R() * TAU; for (let i = 0; i < sp + 1; i++) { const a = a0 + i / (sp + 1) * TAU; S.spits.push({ x: e.x, y: e.y, vx: Math.cos(a) * 430, vy: Math.sin(a) * 430, t: .55, d: .9 * power(S), from: e.id }); } }
  if (e.k === 'gold') { S.golds++; S.sugar += 15; }
  if (F.boss) {
    S.bosses++; S.boss = 0; S.sugar += 15 * Math.min(6, S.bosses); S.items.push({ k: 'gift', x: clamp(e.x, 60, S.W - 60), y: clamp(e.y, 60, S.H - 60), t: 0 });
    if (e.k === 'durian' && !S.won) { S.won = true; S.ev.push({ e: 'won' }); }
  } else if (R() < .004 && S.hp < S.maxHp && !S.items.some(i => i.k === 'heart')) S.items.push({ k: 'heart', x: e.x, y: e.y, t: 0 });
  else if (R() < .003) S.items.push({ k: 'magnet', x: e.x, y: e.y, t: 0 });
}
function blast(S, x, y, r, d, by) {
  if (S.up.chain && by === 'boom') r *= 1.6, d *= 2;
  S.ev.push({ e: 'boom', x, y, r, by });
  for (const e of S.en) if (!e.dead && hyp(e.x - x, e.y - y) < r + e.r) { const a = Math.atan2(e.y - y, e.x - x), F = FRUIT[e.k]; if (!F.boss) { e.kx += Math.cos(a) * 260; e.ky += Math.sin(a) * 260; } hurtE(S, e, d, { by }); }
}
function zap(S, x, y, n, d, not) {
  let px = x, py = y; const hit = { [not]: 1 };
  for (let i = 0; i < n; i++) { let b = null, bd = 190; for (const e of S.en) if (!e.dead && !hit[e.id]) { const q = hyp(e.x - px, e.y - py) - e.r; if (q < bd) { bd = q; b = e; } } if (!b) break; hit[b.id] = 1; S.ev.push({ e: 'zap', x: px, y: py, x1: b.x, y1: b.y }); px = b.x; py = b.y; hurtE(S, b, d, { by: 'zap' }); }
}
// a fruit knocked away by the ball bowls over the fruit it runs into, and so on down the line
function bowl(S, a, b) {
  if (b.fly > a.fly) [a, b] = [b, a];
  const v = hyp(a.kx, a.ky); if (v < 230 || b.fly > 0 || a.dead || b.dead || b.k === 'gold') return;
  const d = power(S) * 1 * Math.min(2, v / 260), ch = a.ch + 1; a.fly = 0; if (!FRUIT[b.k].boss) { b.kx += a.kx * .85; b.ky += a.ky * .85; b.fly = .3; b.ch = ch; } a.kx *= .3; a.ky *= .3;
  S.ev.push({ e: 'bowl', x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, n: ch }); hurtE(S, b, d, { by: 'bowl' }); hurtE(S, a, d * .6, { by: 'bowl' });
}
function ouch(S, by) {
  if (S.inv > 0 || S.fzT > 0 || S.over) return;
  S.hp--; S.by = by; S.inv = 1.0; S.combo >>= 1; if (S.combo) S.comboT = 2.2; S.ev.push({ e: 'ouch' }); if (S.hp === 1 && S.fzT <= 0) S.fz = Math.max(S.fz, Math.round(S.fzNeed * .7));
  for (const e of S.en) { const d = hyp(e.x - S.hx, e.y - S.hy); if (d < 210 && !FRUIT[e.k].boss) { e.kx += (e.x - S.hx) / (d || 1) * 460; e.ky += (e.y - S.hy) / (d || 1) * 460; } }
  if (S.hp <= 0) { S.over = 'dead'; S.ev.push({ e: 'dead' }); }
}
function step(S, dt) {
  if (S.over) return;
  if (!S.tut) S.t += dt; S.inv = Math.max(0, S.inv - dt);
  if (S.comboT > 0 && S.fzT <= 0 && (S.comboT -= dt) <= 0) { if (S.combo >= 10) S.ev.push({ e: 'comboend', n: S.combo }); S.combo = 0; }
  if (S.fzT > 0 && (S.fzT -= dt) <= 0) { S.inv = Math.max(S.inv, .8); S.ev.push({ e: 'fzend' }); }
  // hero follows the target
  const dx = S.tx - S.hx, dy = S.ty - S.hy, dd = hyp(dx, dy), ms = 430 * (1 + .15 * lv(S, 'feet')), sp = Math.min(ms, dd * 14), k = 1 - Math.exp(-dt * 22);
  S.vx += ((dd ? dx / dd * sp : 0) - S.vx) * k; S.vy += ((dd ? dy / dd * sp : 0) - S.vy) * k;
  S.hx = clamp(S.hx + S.vx * dt, 18, S.W - 18); S.hy = clamp(S.hy + S.vy * dt, 18, S.H - 18);
  // balls
  const br = ballR(S), pw = power(S), fz = S.fzT > 0;
  for (const b of S.balls) {
    const L = ropeL(S, b.i);
    for (let s = 0; s < 2; s++) {
      const h = dt / 2, rx = b.x - S.hx, ry = b.y - S.hy, d = hyp(rx, ry) || 1, ux = rx / d, uy = ry / d;
      if (d > L) { const rv = (b.vx - S.vx) * ux + (b.vy - S.vy) * uy, f = (d - L) * 260 + Math.max(0, rv) * 14; b.vx -= ux * f * h; b.vy -= uy * f * h; }
      const sgn = (rx * (b.vy - S.vy) - ry * (b.vx - S.vx)) >= 0 ? 1 : -1, tv = ((b.vy - S.vy) * ux - (b.vx - S.vx) * uy) * sgn;
      const want = L * 3.1 * (S.B.spin || 1) * (1 + .3 * lv(S, 'spin')) * (fz ? 1.7 : 1);
      if (tv < want) { b.vx += -uy * sgn * 1500 * h; b.vy += ux * sgn * 1500 * h; }
      const v = hyp(b.vx, b.vy), mx = 1500; if (v > mx) { b.vx *= mx / v; b.vy *= mx / v; }
      const dr = Math.exp(-h * .55); b.vx *= dr; b.vy *= dr; b.x += b.vx * h; b.y += b.vy * h;
    }
    b.sp = hyp(b.vx, b.vy);
    const fl = lv(S, 'fire'); if (fl && (b.f -= dt) <= 0) { b.f = .07; S.fires.push({ x: b.x, y: b.y, r: (S.up.meteor ? 1.5 : .85) * br, t: .7 + .35 * fl, d: (S.up.meteor ? 5 : 1.5) * fl * (1 + .15 * lv(S, 'power')) }); if (S.fires.length > 120) S.fires.shift(); }
  }
  if (S.up.stomp && (S.stompT += dt) > 4) { S.stompT = 0; blast(S, S.hx, S.hy, 95 + 28 * S.up.stomp, 1.6 * S.up.stomp * (1 + S.t / 200), 'stomp'); }
  if (S.up.tesla && (S.teslaT += dt) > .28) { S.teslaT = 0; for (const b of S.balls) zap(S, b.x, b.y, 2, 1.8 * pw, -1); }
  // enemies
  for (const e of S.en) {
    const F = FRUIT[e.k]; e.t += dt; e.flash -= dt; e.ice -= dt; e.still -= dt; e.fly -= dt;
    let ax = S.hx - e.x, ay = S.hy - e.y, d = hyp(ax, ay) || 1; ax /= d; ay /= d; let v = F.sp * (1 + Math.min(.9, Math.max(0, S.t - 30) / 200)) * (1 + .08 * S.spice);
    if (e.k === 'lemon' || e.k === 'melon' || e.k === 'nut' || e.k === 'durian') { // wind up, then dash
      const per = e.k === 'lemon' ? 3 : 3.8, w = .7, q = (e.t + e.id % 3 * .5) % per;
      if (q > per - w - .45 && q < per - .45) { e.st = 1; v = 0; e.ax = ax; e.ay = ay; } else if (q >= per - .45) { e.st = 2; v = e.k === 'lemon' ? 460 : 520; if (e.ax != null) { ax = e.ax; ay = e.ay; } } else e.st = 0;
    }
    if ((e.k === 'pine' || e.k === 'king' || e.k === 'durian') && e.ice <= 0) {
      const per = e.k === 'pine' ? 3.4 : 2.7, was = e.t - dt; if (Math.floor(e.t / per) > Math.floor(was / per) && e.x > 0 && e.x < S.W && e.y > 0 && e.y < S.H) {
        const n = e.k === 'pine' ? 1 : e.k === 'king' ? (e.slot ? e.slot.shots : 9) : 12, a0 = Math.atan2(ay, ax); for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU; S.shots.push({ x: e.x, y: e.y, vx: Math.cos(a) * 175, vy: Math.sin(a) * 175, t: 6, a, k: e.k }); } S.ev.push({ e: 'shoot' });
      }
    }
    if (e.k === 'gold') { if (e.t > 9) { ax = e.x > S.W / 2 ? 1 : -1; ay = 0; } else if (e.t < 1.2) { ax = S.W / 2 - e.x; ay = S.H / 2 - e.y; const q = hyp(ax, ay) || 1; ax /= q; ay /= q; } else { const wob = Math.sin(e.t * 2.2) * 1.3, c = Math.cos(wob), s = Math.sin(wob), nx = -ax * c + ay * s, ny = -ax * s - ay * c; ax = nx + (S.W / 2 - e.x) / S.W * 2.6; ay = ny + (S.H / 2 - e.y) / S.H * 2.6; } if (e.t > 13) { e.dead = 1; continue; } }
    if (e.ice > 0) v *= F.boss ? .6 : .12; if (e.still > 0) v = 0;
    if (S.up.hole) for (const b of S.balls) { const q = hyp(b.x - e.x, b.y - e.y); if (q < 210 && !F.boss) { e.kx += (b.x - e.x) / q * 900 * dt; e.ky += (b.y - e.y) / q * 900 * dt; } }
    const kd = Math.exp(-dt * 5); e.kx *= kd; e.ky *= kd; e.x += (ax * v + e.kx) * dt; e.y += (ay * v + e.ky) * dt; e.dir = ax < 0 ? -1 : 1; if (v) e.a += dt * v / F.r * .5 * e.dir;
    for (const b of S.balls) {
      if ((e.cd[b.i] -= dt) > 0) continue; const q = hyp(b.x - e.x, b.y - e.y); if (q > br + e.r) continue;
      const sp = Math.max(hyp(b.vx, b.vy), 120), nx = (e.x - b.x) / (q || 1), ny = (e.y - b.y) / (q || 1); e.cd[b.i] = .2;
      let dm = pw * (.55 + sp / 480), crit = R() < .15 * lv(S, 'crit'), die = 0; if (S.B.dice) { die = 1 + Math.floor(R() * 6); dm *= die / 2.6; } if (crit) dm *= 3;
      const kb = F.boss ? 30 : 220 + sp * .32; e.kx += nx * kb; e.ky += ny * kb; if (!F.boss) { e.fly = .4; e.ch = 0; } if (lv(S, 'ice')) e.ice = Math.max(e.ice, .8 * lv(S, 'ice'));
      const x = e.x, y = e.y; hurtE(S, e, dm, { crit, by: 'ball', die }); if (lv(S, 'zap')) zap(S, x, y, lv(S, 'zap') + 1, .7 * pw, e.id);
      if (!e.dead) { const vn = b.vx * nx + b.vy * ny; if (vn > 0 && !fz) { const c = F.boss ? 1.1 : .45; b.vx -= nx * vn * c; b.vy -= ny * vn * c; } }
    }
    if (!e.dead && hyp(e.x - S.hx, e.y - S.hy) < e.r * .82 + 13 && e.k !== 'gold' && e.ice <= 0) { if (!S.tut) ouch(S, e.k); }
  }
  // fire, burning in ticks
  for (const f of S.fires) { f.t -= dt; }
  S.fireT = (S.fireT || 0) + dt; if (S.fires.length && S.fireT > .22) { const h = S.fireT; S.fireT = 0; for (const e of S.en) { if (e.dead) continue; let d = 0; for (const f of S.fires) if (hyp(f.x - e.x, f.y - e.y) < f.r + e.r * .7) d = Math.max(d, f.d); if (d) hurtE(S, e, d * h * 2, { by: 'fire' }); } }
  S.fires = S.fires.filter(f => f.t > 0);
  for (const q of S.q) if ((q.t -= dt) <= 0) { q.done = 1; blast(S, q.x, q.y, q.r, q.d, 'boom'); } S.q = S.q.filter(q => !q.done);
  for (const s of S.spits) { s.x += s.vx * dt; s.y += s.vy * dt; s.t -= dt; for (const e of S.en) if (!e.dead && e.id !== s.from && hyp(e.x - s.x, e.y - s.y) < e.r + 5) { hurtE(S, e, s.d, { by: 'spit' }); s.t = 0; break; } } S.spits = S.spits.filter(s => s.t > 0);
  for (const s of S.shots) { s.x += s.vx * dt; s.y += s.vy * dt; s.t -= dt; if (hyp(s.x - S.hx, s.y - S.hy) < 19) { ouch(S, s.k); s.t = 0; } for (const b of S.balls) if (hyp(s.x - b.x, s.y - b.y) < br + 8) { s.t = 0; S.ev.push({ e: 'block', x: s.x, y: s.y }); } } S.shots = S.shots.filter(s => s.t > 0 && s.x > -40 && s.y > -40 && s.x < S.W + 40 && s.y < S.H + 40);
  // keep fruit from stacking
  const E = S.en; for (let i = 0; i < E.length; i++) for (let j = i + 1; j < E.length; j++) { const a = E[i], b = E[j], x = b.x - a.x, y = b.y - a.y, m = (a.r + b.r) * .86; if (x > m || x < -m || y > m || y < -m) continue; const d = hyp(x, y) || 1; if (d < m) { if (a.fly > 0 || b.fly > 0) bowl(S, a, b); const p = (m - d) / d * .3, wa = b.r / (a.r + b.r); a.x -= x * p * wa; a.y -= y * p * wa; b.x += x * p * (1 - wa); b.y += y * p * (1 - wa); } }
  S.en = S.en.filter(e => !e.dead);
  // seeds and items
  const mr = magR(S); let got = 0;
  for (const s of S.seeds) { s.t += dt; const x = S.hx - s.x, y = S.hy - s.y, d = hyp(x, y) || 1; if (s.pull || (s.t > .25 && d < mr)) { s.pull = (s.pull || 160) + 1500 * dt; s.x += x / d * s.pull * dt; s.y += y / d * s.pull * dt; } else { const q = Math.exp(-dt * 5); s.vx *= q; s.vy *= q; s.x = clamp(s.x + s.vx * dt, 14, S.W - 14); s.y = clamp(s.y + s.vy * dt, 14, S.H - 14); } if (d < 22 + (s.pull || 0) * dt) { s.got = 1; got += s.v; } }
  if (got) { S.seeds = S.seeds.filter(s => !s.got); S.xp += got; S.ev.push({ e: 'seed', n: got }); while (S.xp >= S.need) { S.xp -= S.need; S.lvl++; S.pend++; S.need = Math.round(6 + S.lvl * 7 + S.lvl * S.lvl * .25); S.ev.push({ e: 'level' }); } }
  for (const i of S.items) { i.t += dt; if (hyp(i.x - S.hx, i.y - S.hy) < 44) { i.got = 1; if (i.k === 'heart') S.hp = Math.min(S.maxHp, S.hp + 1); if (i.k === 'magnet') for (const s of S.seeds) s.pull = 300; S.ev.push({ e: 'item', k: i.k, x: i.x, y: i.y }); } } S.items = S.items.filter(i => !i.got);
  if (S.tut) { if (!S.en.length) { S.tut = false; S.ev.push({ e: 'tutdone' }); } return; }
  // spawning
  if (S.bossI < BOSSES.length ? S.t >= BOSSES[S.bossI][0] : S.t >= WIN + (S.bossI - 3) * 45) { const slot = SLOT[S.bossI], kinds = BOSSES.map(b => b[1]), i = slot ? kinds.indexOf(S.order[S.bossI]) : S.bossI === 3 ? 3 : Math.floor(R() * 4), k = kinds[i], hm = slot ? slot.hp / FRUIT[k].hp : S.bossI > 3 ? [44, 8, 3, 1][i] * Math.pow(1.02, S.t - WIN) : 0; S.bossI++; S.boss = add(S, k, S.hx < S.W / 2 ? S.W + 70 : -70, S.H / 2, hm).id; S.en[S.en.length - 1].slot = slot; S.ev.push({ e: 'boss', k }); }
  if (S.en.length < 130) {
    const rate = 1.5 + S.t / 22 + Math.pow(S.t / 130, 3) + Math.max(0, S.t - WIN) / 12, wave = .75 + .5 * Math.sin(S.t * .32 - 1); S.spawn += rate * wave * dt * (S.boss ? .55 : 1);
    while (S.spawn > 1) { S.spawn--; const c = Object.keys(FRUIT).filter(k => FRUIT[k].at <= S.t && FRUIT[k].w); let w = 0; const W = k => FRUIT[k].w * (S.t - FRUIT[k].at < 15 && FRUIT[k].at ? 2.2 : 1) * (k === 'berry' ? Math.max(.25, 1 - S.t / 200) : 1); for (const k of c) w += W(k); let r = R() * w, k = c[0]; for (const q of c) if ((r -= W(q)) <= 0) { k = q; break; } const p = edge(S); if (k === 'blue') for (let i = 0; i < 4; i++) add(S, k, p[0] + (R() - .5) * 60, p[1] + (R() - .5) * 60); else add(S, k, p[0], p[1]); }
    if (S.t > S.ring) { S.ring += 26; const k = S.t < 60 ? 'berry' : S.t < 120 ? 'orange' : S.t < 180 ? 'chili' : 'kiwi', n = 12 + (S.t / 16 | 0), rr = Math.min(330, hyp(S.W, S.H) * .33); S.ev.push({ e: 'ring' }); for (let i = 0; i < n; i++) { const a = i / n * TAU, e = add(S, k, S.hx + Math.cos(a) * rr, S.hy + Math.sin(a) * rr); e.still = .9; } }
    if (S.t > S.goldT) { S.goldT += (38 + R() * 30) / (1 + .35 * (S.perm.luck || 0)); const p = edge(S); add(S, 'gold', p[0], p[1]); S.ev.push({ e: 'gold' }); }
  }
}
function avail(S) { return Object.keys(UP).filter(k => { const u = UP[k]; return (S.up[k] || 0) < u.max && (!u.need || Object.entries(u.need).every(([p, n]) => (S.up[p] || 0) >= n)); }); }
function cards(S, n = 3) {
  const a = avail(S), out = a.filter(k => UP[k].need).slice(0, 1), pool = a.filter(k => !UP[k].need);
  while (out.length < n && pool.length) { let w = 0; const W = k => UP[k].rare ? .45 : k === 'heart' && S.hp === S.maxHp ? .5 : S.up[k] ? 1.25 : 1; for (const k of pool) w += W(k); let r = R() * w, i = 0; while (i < pool.length - 1 && (r -= W(pool[i])) > 0) i++; out.push(pool.splice(i, 1)[0]); }
  return out;
}
function take(S, k) { S.up[k] = (S.up[k] || 0) + 1; if (UP[k].need) S.fused++; if (k === 'heart') { S.maxHp++; S.hp = S.maxHp; } if (k === 'ball') setBalls(S); }
const giftSize = () => { const r = R(); return r < .06 ? 5 : r < .32 ? 3 : 1; };
function gift(S, n = giftSize()) { const out = []; for (let i = 0; i < n; i++) { const c = cards(S, 1); if (!c.length) break; take(S, c[0]); out.push(c[0]); } return out; }
const payout = S => Math.round((S.sugar + S.kills / 12 + S.t / 5) * (1 + .25 * S.spice));
root.Pulp = { WIN, FRUIT, BOSSES, UP, BALLS, PERM, NAME, newGame, step, cards, take, gift, giftSize, ballR, ropeL, payout, magR };
})(typeof window !== 'undefined' ? window : globalThis);
