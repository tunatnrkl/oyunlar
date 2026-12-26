/* AUDIT LOG
   1) Stabilite: kart/giysi ekranında sayfa kapanınca geçilen sıra kayboluyordu → devam noktası sıra bitince yazılıyor. Neden: S.run yalnızca sıra başında yazılıyordu.
   2) TÜR: ip çizerek yakalama + tur içi kart seçimli puan oyunu. Hamle: hangi motifleri tek ilmeğe almak. Tur: bir kilim (~90 sn, sıralar alt aşama).
      Baskı: azalan yumak + sıra hedefi. Patlama: sıra dolması, Golden Thread, giysi. Kayıp: ip bitmesi, güve kesiği, sipariş dışı ilmek.
      Clutch: ip bitince çizilen ilmek siliniyordu → "son dikiş" (yumağın %14'ü / 2,5 sn) + %15 altında sıra geçince kutlama ve nadir 4. kart. Düşük ipten kurtulma %30/38/34 → 35/46/48 (acemi/orta/usta). TUTULDU.
      Clutch (yalnız düşük ipte fazla ip ve yazı): fark yok. GERİ ALINDI, tekrar deneme.
      Gerilim: ip devri (%45; %30 + sipariş %16), hedef artışı (her sıra hafif/sert, yalnız 1-3, 1-4, 2-4): fark yok ya da acemi 1-2 sıra geriye düştü. HEPSİ GERİ ALINDI.
      Zero friction: "One more loop" telefonda ekran dışındaydı (y=857/760) → düğme sırası alta yapışık. 4 ekran boyunda görünür. TUTULDU.
      Stabilite: giysi ekranında 1-4 tuşu eski kartı yeniden alıyordu → tuş yalnızca kart ekranı görünürken çalışıyor. Neden: ekran değil, yalnızca mod denetleniyordu.
*/
/* İLMEK: kaçan kilim motiflerini iple yakalama oyunu. */
{
'use strict';
const $ = id => document.getElementById(id);
const TAU = Math.PI * 2, rnd = Math.random;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const fmt = n => Math.round(n).toLocaleString('en-US');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* ---------- Kayıt ---------- */
const KEY = 'ilmek.v1';
const S = Object.assign({ best: 0, bestRow: 0, bestLoop: 0, xp: 0, won: 0, same6: 0, kilims: [], mute: 0, tut: 0, loom: 0, run: null, daily: null }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } };

/* ---------- Motifler ---------- */
const mir = rows => rows.map(r => r + [...r.slice(0, -1)].reverse().join(''));
const vmir = rows => rows.concat(rows.slice(0, -1).reverse());
const KINDS = [
  { id: 'koc', ad: 'Ram', c: '#f6e7c6', a: '#c8452f', v: 5, eye: [4, 5.4, 6], say: 'Plods along, then suddenly charges.',
    m: mir(['.1111.', '11..1.', '1.1..1', '1.1.11', '11.111', '.11111', '...111', '..1121', '..1111', '...111', '..1.1.']) },
  { id: 'yildiz', ad: 'Star', c: '#f7b733', a: '#8c1c28', v: 5, eye: [4, 5, 6], say: 'Circles the same spot forever.',
    m: mir(vmir(['.....1', '....11', '.11.11', '.11111', '..1121', '111111'])) },
  { id: 'kus', ad: 'Bird', c: '#7fd0dd', a: '#19365e', v: 6, eye: [7, 1.4, 7], say: 'Fast, and flies with its flock.',
    m: ['......111..', '.....11111.', '1....111122', '11...1111..', '1111.1111..', '.111222111.', '..11122211.', '..11112111.', '...111111..', '....2..2...', '...22.22...'] },
  { id: 'el', ad: 'Dancer', c: '#78cf8f', a: '#17473f', v: 6, eye: [4, 1.6, 6], say: 'Dances with motifs of other kinds.',
    m: mir(['....11', '...111', '...111', '....11', '.11111', '11..11', '1...11', '11.111', '.11111', '..1221', '.11111']) },
  { id: 'goz', ad: 'Eye', c: '#6f9bff', a: '#f6e7c6', v: 7, eye: [5, 5, 5], say: 'Sits and stares. Blinks to a new spot.',
    m: mir(vmir(['.....1', '....11', '...111', '..1122', '.11222', '112222'])) },
  { id: 'ejder', ad: 'Dragon', c: '#dba3f2', a: '#4b1d5c', v: 10, eye: [3.2, 1.6, 5.4], say: 'Slithers away. Worth a lot.',
    m: ['..111111...', '.11111111..', '.111111111.', '.11....121.', '.1111......', '..1112111..', '.....11111.', '.11.....11.', '.121...111.', '..11111111.', '...111111..'] },
  { id: 'muska', ad: 'Amulet', c: '#fff3d6', a: '#e2482f', v: 6, eye: [4, 6, 6], say: 'Fits any loop: counts as same and as different.',
    m: mir(['.....1', '....11', '....12', '...112', '...122', '..1122', '..1111', '.12121', '.11111', '122222', '111111']) },
  { id: 'anka', ad: 'Phoenix', c: '#ffd23f', a: '#e2482f', v: 25, eye: [4, 2, 6], say: 'A rare visitor. Catch it to refill your yarn.',
    m: mir(['..1..1', '...111', '1...11', '12..11', '122111', '.12211', '1.1221', '.1.122', '..1.12', '.1.1.2', '1.1.1.']) },
  { id: 'gift', ad: 'Bundle', c: '#ff7f6b', a: '#fff3d6', v: 8, eye: [4, 7, 6], say: 'Fits any loop. Nobody knows what is inside.',
    m: mir(['.22...', '2..2.2', '.22222', '...222', '.11112', '111112', '111112', '222222', '111112', '111112', '.11112']) }
];
const JOKER = 6, ANKA = 7, GIFT = 8;
const MOTH = [mir(['11..2', '1111.', '11112', '.1112', '..112', '.1112', '.11.2']), mir(['....2', '.11..', '..112', '..112', '...12', '..112', '..1.2'])];

/* Bir haritayı dokuma dikişleriyle çizer. */
function stitch(g, map, col, x, y, p, out) {
  const H = map.length, W = map[0].length;
  if (out) { g.fillStyle = out; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) if (map[j][i] !== '.') g.fillRect(x + (i - 1) * p, y + (j - 1) * p, p * 3, p * 3); }
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const c = map[j][i]; if (c === '.') continue;
    const X = x + i * p, Y = y + j * p;
    g.fillStyle = col[c]; g.fillRect(X, Y, p + .3, p + .3);
    if (p >= 3) { g.fillStyle = (i + j) & 1 ? '#0000001c' : '#ffffff20'; g.fillRect(X, Y + p * .55, p, p * .45); }
  }
}
const spr = {};
function makeSprites(px) {
  const mk = (map, col, out) => { const c = document.createElement('canvas'); c.width = (map[0].length + 2) * px; c.height = (map.length + 2) * px; stitch(c.getContext('2d'), map, col, px, px, px, out); return c; };
  KINDS.forEach((k, i) => { spr[i] = mk(k.m, { 1: k.c, 2: k.a }, '#260d12'); 
    const b = spr[i], o = document.createElement('canvas'), h = Math.max(2, px * .8 | 0); o.width = b.width; o.height = b.height; const x = o.getContext('2d');
    for (const [a, q] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) x.drawImage(b, a * h, q * h);
    x.globalCompositeOperation = 'source-in'; x.fillStyle = '#ffd23f'; x.fillRect(0, 0, o.width, o.height); x.globalCompositeOperation = 'source-over'; x.drawImage(b, 0, 0); spr['g' + i] = o; });
  spr.m0 = mk(MOTH[0], { 1: '#e6d8c2', 2: '#6b5140' }, '#120708'); spr.m1 = mk(MOTH[1], { 1: '#e6d8c2', 2: '#6b5140' }, '#120708');
}

/* ---------- Tezgâhlar ---------- */
const LOOMS = [
  { ad: 'Uşak', g: '#96202b', d: '#7d1722', l: '#a92b34', tx: 'Madder red. The classic loom, pure skill.', ok: () => true },
  { ad: 'Konya', g: '#1f3a6e', d: '#182e5a', l: '#28477f', tx: 'Amulets from the start, but 15% less yarn.', need: 'reach row 5', ok: () => S.bestRow >= 5, start: ['muska'], yarn: .85 },
  { ad: 'Bergama', g: '#17564c', d: '#10463e', l: '#1f665a', tx: 'Swarming with moths. Each one you loop adds multiplier.', need: 'reach row 8', ok: () => S.bestRow >= 8, start: ['kelebek'], moth: 1.8 },
  { ad: 'Hereke', g: '#4e2460', d: '#401b50', l: '#5e2f72', tx: 'Silk: 40% less yarn, every loop scores double.', need: 'catch 6 matching motifs in one loop', ok: () => S.same6, yarn: .6, f: 2 },
  { ad: 'Yörük', g: '#33292a', d: '#271e1f', l: '#40353a', tx: 'No edges, motifs drift across. Start with two charms.', need: 'finish a kilim', ok: () => S.won, wrap: 1, picks: 2 }
];

/* ---------- Çeyiz kartları (r: 0 sık, 1 seyrek, 2 nadir; lock: açılış sırası) ---------- */
const I = (a, b, c, ...r) => ({ 1: a, 2: b, 3: c, m: mir(r) });
const CH = {
  uzun: { ad: "Long Wool", r: 0, max: 5, tx: "Your yarn grows by 20%.", i: I('#f6e7c6', '#c8452f', '', '..111', '.1121', '11211', '12112', '11121', '11211', '12112', '.1121', '..111') },
  es: { ad: "Henna", r: 0, max: 3, tx: "Match loops get +1 multiplier.", i: I('#d9622b', '#f6e7c6', '', '..1.1', '..1.1', '1.1.1', '1.111', '11121', '.1222', '.1121', '..111', '..111') },
  alaca: { ad: "Rainbow", r: 0, max: 3, tx: "Medley loops get +1 multiplier.", i: I('#e2482f', '#f7b733', '#7fd0dd', '..111', '.1122', '11223', '12233', '1223.', '123..', '123..', '123..', '.....') },
  genis: { ad: "Wide Lasso", r: 0, max: 3, tx: "Loops with 5 or more motifs get +30 value.", i: I('#f7b733', '#8c1c28', '', '.1111', '11...', '1..2.', '1.22.', '1..2.', '1....', '11...', '.1111', '....1') },
  sik: { ad: "Tight Weave", r: 0, max: 3, tx: "Short loops (under 6 yarn) get +2 multiplier.", i: I('#78cf8f', '#17473f', '', '12121', '21212', '12121', '21212', '12121', '21212', '12121', '21212', '12121') },
  kalabalik: { ad: "Big Herd", r: 0, max: 2, tx: "3 more motifs roam the field.", i: I('#f6e7c6', '#c8452f', '', '.1...', '111..', '.1..1', '...11', '1..12', '11..1', '1....', '....1', '...11') },
  lavanta: { ad: "Lavender", r: 0, max: 2, tx: "Moths are slower and rarer.", i: I('#b98cf0', '#78cf8f', '', '....1', '...11', '....1', '...11', '1...1', '11.12', '.2..2', '..2.2', '...22') },
  sabir: { ad: "Patience Stone", r: 0, max: 1, tx: "Yarn unravels 75% slower while you wait.", i: I('#9fb3c4', '#4c6076', '', '.....', '..111', '.1111', '11121', '11211', '12111', '11112', '.1121', '..111') },
  tatli: { ad: 'Sweet Talk', r: 0, max: 1, tx: 'A mistake halves your order streak instead of ending it.', i: I('#fff3d6', '#e2482f', '', '.1111', '11111', '112.1', '12222', '12222', '11222', '11112', '.1111', '..11.') },
  kaval: { ad: "Shepherd's Flute", r: 0, max: 2, tx: "While you draw, nearby motifs walk into your loop.", i: I('#d08a3c', '#3a1a10', '', '....1', '....1', '....2', '....1', '....2', '....1', '....2', '...11', '...11') },
  muska: { ad: "Amulet", r: 1, max: 2, tx: "2 amulets roam the field. They fit any loop.", i: { m: KINDS[6].m, 1: '#fff3d6', 2: '#e2482f' } },
  son: { ad: "Last Thread", r: 1, max: 1, tx: "Loops score double when your yarn is below a quarter.", i: I('#f6e7c6', '#e2482f', '', '....1', '....1', '....1', '...12', '..122', '..122', '...12', '....1', '.....') },
  nefes: { ad: "Deep Breath", r: 1, max: 2, tx: "Each extra loop in one breath gives +1 more multiplier.", i: I('#7fd0dd', '#f6e7c6', '', '.111.', '1...1', '1.2.1', '1...1', '.111.', '1...1', '1.2.1', '1...1', '.111.') },
  nazar: { ad: "Evil Eye Bead", r: 1, max: 2, tx: "The first 2 moths each row cannot cut your yarn.", i: I('#2f62d9', '#f6e7c6', '#101a33', '..111', '.1111', '11122', '11222', '11223', '11222', '11122', '.1111', '..111') },
  bereket: { ad: "Abundance", r: 2, max: 2, tx: "Golden motifs appear far more often. They are worth 4 times as much.", i: I('#ffd23f', '#a1640c', '', '....1', '...11', '1..12', '11.11', '.1112', '1.111', '11112', '.1111', '....2') },
  tutumlu: { ad: "Thrifty Hands", r: 1, max: 1, lock: 1, tx: "Loops with 4 or more motifs give back half their yarn.", i: I('#78cf8f', '#f6e7c6', '', '..111', '.1...', '1..22', '1.222', '1.222', '1..22', '.1..1', '..111', '....1') },
  yalniz: { ad: "Lone Wolf", r: 1, max: 1, lock: 2, tx: "Single-motif loops count ×6 and are never punished.", i: I('#9fb3c4', '#f7b733', '', '1....', '11..1', '11111', '11111', '12111', '11111', '.1111', '..111', '...11') },
  kelebek: { ad: "Moth Hunter", r: 1, max: 2, lock: 3, tx: "Every moth inside a loop gives +2 multiplier.", i: { m: MOTH[0], 1: '#f7b733', 2: '#3a1a10' } },
  ilk: { ad: "First Knot", r: 1, max: 1, lock: 4, tx: "The first loop of each row scores triple.", i: I('#e2482f', '#f7b733', '', '1....', '11...', '.11.1', '..112', '..122', '..112', '.11.1', '11...', '1....') },
  pazar: { ad: "Bazaar", r: 1, max: 1, lock: 5, tx: "Tangled loops are never punished and multiply by half their motif count.", i: I('#c8452f', '#f6e7c6', '', '11111', '12121', '12121', '.1.1.', '.1...', '.1.22', '.1.22', '.1111', '.1...') },
  maya: { ad: "Sourdough", r: 1, max: 1, lock: 6, tx: "After a Match loop, 3 more of that kind appear.", i: I('#e9c48c', '#a3622a', '', '.....', '...11', '..121', '.1112', '11211', '12112', '11121', '.1111', '.....') },
  ayna: { ad: "Mirror", r: 1, max: 1, lock: 7, tx: "Every 4th loop scores double.", i: I('#a9e3e8', '#f7b733', '', '..222', '.2111', '21111', '21111', '21111', '.2111', '..222', '....2', '....2') },
  tutulma: { ad: "Eclipse", r: 1, max: 1, lock: 8, tx: "The field slows by a third while you draw.", i: I('#f7b733', '#4b1d5c', '', '..111', '.1122', '11222', '12222', '12222', '12222', '11222', '.1122', '..111') },
  hafiza: { ad: "Muscle Memory", r: 2, max: 1, lock: 9, tx: "Every kind you catch gains +1 value for the rest of the kilim.", i: I('#f58f6a', '#8c1c28', '', '..1.1', '..1.1', '..111', '1.112', '11121', '.1112', '.1111', '..111', '..222') },
  sirma: { ad: "Gold Brocade", r: 2, max: 1, lock: 10, tx: "Each motif past the 3rd in a loop gives +1 more multiplier.", i: I('#ffd23f', '#a1640c', '', '1.1.1', '.1.1.', '11111', '12121', '11111', '.1.1.', '1.1.1', '.....', '1.1.1') },
  mekik: { ad: "Iron Shuttle", r: 2, max: 1, lock: 11, tx: "Moths that touch your yarn die and give the loop +1 multiplier.", i: I('#c5ced8', '#5a6b7d', '', '....1', '...11', '..112', '..122', '..122', '..122', '..112', '...11', '....1') },
  ikiz: { ad: "Twin Cradle", r: 2, max: 1, lock: 12, tx: "Two-motif loops count ×5 and are never punished.", i: I('#f58fa0', '#f6e7c6', '', '.11..', '1221.', '1221.', '.11..', '1111.', '11111', '.1111', '1...1', '.111.') }
};
KINDS.slice(0, 6).forEach((k, i) => CH['boya' + i] = { ad: k.ad + ' Dye', r: 0, max: 9, kind: i, tx: k.ad + ' motifs gain +6 value.', i: { m: k.m, 1: k.c, 2: k.a } });
const LOCKS = Object.keys(CH).filter(k => CH[k].lock).sort((a, b) => CH[a].lock - CH[b].lock);
const XPER = 4; // kaç sırada bir yeni kart açılır
const openLocks = () => Math.min(LOCKS.length, Math.floor(S.xp / XPER));
const RC = ['#5b2a26', '#1f3a6e', '#a1640c'], RN = ['Common', 'Uncommon', 'Rare'];

/* ---------- Nakışlı (özel) sıralar ---------- */
const EV = {
  ruzgar: { ad: 'Wind', tx: 'A wind drags the motifs around.' },
  guve: { ad: 'Moth night', tx: 'Moths arrive in swarms.' },
  mum: { ad: 'Candlelight', tx: 'Only the area around your yarn is lit.' },
  kisa: { ad: 'Short yarn', tx: '40% less yarn, loops score double.' },
  goc: { ad: 'Migration', tx: 'Every motif flows the same way.' },
  bayram: { ad: 'Festival', tx: 'A crowded field, lots of gold, a higher target.' }
};
const ROWS = 12;
const TARGET = [0, 110, 170, 260, 380, 560, 800, 1120, 1550, 2100, 2850, 3800, 5000];
const target = r => r <= ROWS ? TARGET[r] : Math.round(5000 * Math.pow(1.42, r - ROWS) / 10) * 10;

/* ---------- Oyun durumu ---------- */
let G = null, W = 900, H = 600, mode = 'title', sc = 1, dpr = 1, time = 0, stop = 0, shake = 0, slow = 0;
const M = 34; // tarla kenar payı
let ptr = { x: 0, y: 0 }, path = [], used = 0, drawing = false, fx = [], parts = [], prev = null;
const has = id => (G && G.ch[id]) || 0;
const loom = () => LOOMS[G ? G.loom : S.loom];

function newRun(l, daily) {
  const seed = daily ? +daily.replace(/-/g, '') * 7919 : (rnd() * 2 ** 31) | 0;
  G = { loom: l, daily: daily || null, seed, row: 0, total: 0, ch: {}, mem: [0, 0, 0, 0, 0, 0, 0, 0], woven: [], bestLoop: 0, rer: worn(2) ? 3 : 2, heat: worn(1) ? .25 : 0, xp0: S.xp, cnt: [0, 0, 0, 0, 0, 0, 0, 0], evs: [], endless: false };
  const r = mulberry(seed), pool = Object.keys(EV);
  for (let i = 0; i < 30; i++) { if (i % 6 === 0) pool.sort(() => r() - .5); G.evs.push(pool[i % 6]); }
  G.kinds = [0, 1, 2, 3, 4, 5].map(k => [r() + (k === 5 ? 1 : 0), k]).sort((a, b) => a[0] - b[0]).map(a => a[1]);
  if (!S.tut) G.kinds = [0, 1, 2, 3, 4, 5];
  (LOOMS[l].start || []).forEach(c => G.ch[c] = 1);
  G.freePicks = (LOOMS[l].picks || 0) + (worn(5) ? 1 : 0);
  if (G.freePicks) showPick(); else startRow();
}
const kindCount = r => r <= 2 ? 3 : r <= 4 ? 4 : r <= 7 ? 5 : 6;
const eventOf = r => r >= 3 && r % 3 === 0 ? G.evs[(r / 3 - 1) % 30] : null;

function startRow() {
  G.row++; G.ev = eventOf(G.row);
  G.score = 0; G.shown = 0; G.target = target(G.row); if (G.ev === 'bayram') G.target = Math.round(G.target * 1.35 / 10) * 10;
  G.max = 6000 * (1 + .2 * has('uzun')) * (1 + (worn(0) ? .04 : 0) + (worn(3) ? .04 : 0) + .01 * clamp(S.made - 6, 0, 12)) * (loom().yarn || 1) * (G.ev === 'kisa' ? .6 : 1);
  G.grace = 1; G.clutch = 0; G.yarn = G.max; G.ms = []; G.moths = []; G.n = 0; G.loops = []; G.chain = 0; G.fever = 0; G.streak = G.streak || 0; G.oops = 0; G.forgive = worn(4) ? 1 : 0; G.boost = 1; G.tG = 5 + rnd() * 22; G.gift = G.row > 1 && rnd() < .7; G.tF = .6; G.shield = 2 * has('nazar');
  G.tM = G.row === 1 ? 999 : 5; G.tS = 0; G.tJ = 0; G.tA = 8 + rnd() * 30; G.anka = rnd() < .4; G.wind = rnd() * TAU; G.t = 0; G.burn = 0; G.seen3 = 0;
  if (S.tut < 1) { for (const [k, x, y] of [[0, .4, .45], [0, .52, .5], [0, .46, .62], [1, .75, .3], [2, .2, .25], [1, .8, .7], [2, .2, .78]]) { const m = addMotif(k, x * W, y * H); m.gold = 0; } G.tS = 6; G.anka = false; }
  else for (let i = 0; i < quota(); i++) addMotif();
  path = []; drawing = false; prev = null; fx = []; mode = 'play'; slow = 0;
  fx.push({ t: 0, d: 1.5, ban: G.ev ? EV[G.ev].ad : 'Row ' + G.row, sub: G.ev ? EV[G.ev].tx : 'Target ' + fmt(G.target) });
  G.pick = 0; S.run = JSON.parse(JSON.stringify({ ...G, ms: 0, moths: 0, loops: 0, row: G.row - 1 })); save();
  show(null); newOrders(); drawKnit(); makeGround(); hud(); drawCharms(); hint();
}
/* Siparişler: hep iki müşteri bekler. Uyan ilmek ödül, uymayan ilmek ceza getirir.
   t: 'x' tam bu motifler, 'm' en az n aynı, 'd' en az n farklı */
function makeOrder(not) {
  const ks = G.kinds.slice(0, kindCount(G.row)), t = rnd();
  let o; if (t < .56 || not && not.t !== 'x') { const n = G.row < 3 ? 2 + (rnd() < .5) : G.row < 8 ? 3 : 3 + (rnd() < .45); o = { t: 'x', ks: Array.from({ length: n }, () => ks[(rnd() * ks.length) | 0]).sort() }; }
  else if (t < .8) o = { t: 'm', n: G.row < 6 ? 3 : 3 + (rnd() < .5) }; else o = { t: 'd', n: Math.min(ks.length, G.row < 6 ? 3 : 4) };
  return not && JSON.stringify(o) === JSON.stringify(not) ? makeOrder(not) : o;
}
function newOrders() { G.ods = []; if (S.tut > 0) { G.ods[0] = makeOrder(); G.ods[1] = makeOrder(G.ods[0]); } drawOrders(); }
const fills = (o, real, n, eq, df) => { if (o.t === 'm') return eq && n >= o.n; if (o.t === 'd') return df && n >= o.n; if (n !== o.ks.length) return false; const c = o.ks.slice(); return real.every(k => { const i = c.indexOf(k); if (i < 0) return false; c.splice(i, 1); return true; }); };
const ordMul = () => 3 + .5 * Math.min(6, G.streak || 0);
function drawOrders(fresh) {
  const el = $('order'); el.hidden = !G.ods || !G.ods.length; el.textContent = ''; if (el.hidden) return;
  G.ods.forEach((o, i) => { const d = document.createElement('div'); if (fresh === undefined || fresh === i) d.className = 'new'; if (o.t === 'x') o.ks.forEach(k => d.append(icon({ m: KINDS[k].m, 1: KINDS[k].c, 2: KINDS[k].a }))); else { const b = document.createElement('b'); b.textContent = o.n + '+ ' + (o.t === 'm' ? 'alike' : 'different'); d.append(b); } el.append(d); });
}
let tagKey = '';
function tagState() {
  const on = drawing && prev && prev.e.n, e = on ? prev.e : null, ks = on ? prev.ms.filter(m => m.k < 6).map(m => m.k).sort() : [], key = on ? [e.oi, e.pen, e.near, ks].join('|') : ''; if (key === tagKey) return; tagKey = key;
  [...$('order').children].forEach((d, i) => { const o = G.ods && G.ods[i]; if (!o) return; d.classList.toggle('hit', !!e && e.oi === i); d.classList.toggle('no', !!e && e.pen); const left = ks.slice(); if (o.t === 'x') [...d.children].forEach((c, j) => { const q = left.indexOf(o.ks[j]); if (q >= 0) left.splice(q, 1); c.classList.toggle('got', q >= 0); }); });
}
/* ---------- Amaç: arkadaşlarını kışa hazırla ---------- */
const GAR = [
  { ad: 'scarf', need: 8, perk: '4% more yarn, forever', m: mir(['...111111', '..1111111', '..11.....', '..1111111', '...111111', '...1111..', '...1111..', '...1111..', '...1111..', '...1111..', '...1111..', '...1111..', '...1.1...']) },
  { ad: 'beanie', need: 10, perk: 'every kilim starts with the gold bar a quarter full', m: mir(['.......11', '......111', '.......11', '....11111', '...111111', '..1111111', '..1111111', '.11111111', '.11111111', '.11111111', '111111111', '111111111', '111111111']) },
  { ad: 'socks', need: 12, perk: 'one extra redraw in every kilim', m: mir(['..11111..', '..11111..', '..11111..', '..11111..', '..11111..', '..11111..', '..11111..', '..11111..', '.111111..', '1111111..', '1111111..', '111111...']) },
  { ad: 'T-shirt', need: 14, perk: '4% more yarn, forever', m: mir(['...111...', '..111111.', '.11111111', '111111111', '111111111', '111.11111', '.1..11111', '....11111', '....11111', '....11111', '....11111', '....11111', '....11111']) },
  { ad: 'mittens', need: 16, perk: 'the first mistake in each row is forgiven', m: mir(['...1111..', '..111111.', '..111111.', '..111111.', '..111111.', '1.111111.', '11111111.', '.1111111.', '..111111.', '...11111.', '...11111.', '...11111.']) },
  { ad: 'sweater', need: 20, perk: 'pick a free charm before every kilim', m: mir(['.....1111', '.....1111', '...111111', '..1111111', '.11111111', '.11111111', '111.11111', '111.11111', '111.11111', '111.11111', '111.11111', '11..11111', '....11111', '....11111']) }
];
const PALS = [{ ad: 'Pamuk the ram', c: '#f6e7c6', d: '#a9896b', e: 'horn' }, { ad: 'Boncuk the bird', c: '#7fd0dd', d: '#f7b733', e: 'beak' }, { ad: 'Tarçın the fox', c: '#e8833a', d: '#fff3d6', e: 'ear' }, { ad: 'Duman the dragon', c: '#dba3f2', d: '#78cf8f', e: 'spike' }];
if (typeof S.made !== 'number') { S.made = 0; S.lines = []; S.ward = []; if (S.tut > 1) S.tut = 1; }
const gar = i => GAR[i % 6], pal = i => PALS[Math.floor(i / 6) % 4], need = i => Math.round(gar(i).need * (1 + .35 * Math.floor(i / 6))), worn = i => S.made > i;
/* Örülen her sıra, siparişteki motifin rengini alır; giysiler bu yüzden hep farklı çıkar. */
function drawGar(cv, i, lines, p = 6) {
  const m = gar(i).m, h = m.length, n = need(i), c = cv.getContext('2d'); cv.width = 19 * p; cv.height = 16 * p; const oy = (16 - h) / 2 | 0;
  c.fillStyle = '#260d12'; m.forEach((q, y) => [...q].forEach((v, x) => { if (v === '1') c.fillRect(x * p, (y + oy - 1) * p, p * 3, p * 3); }));
  m.forEach((q, y) => { const l = Math.floor((h - 1 - y + .5) / h * n), k = lines[l]; [...q].forEach((v, x) => { if (v !== '1') return; const X = (x + 1) * p, Y = (y + oy) * p; c.fillStyle = k === undefined ? ((x + y) & 1 ? '#6b4640' : '#59352f') : KINDS[k].c; c.fillRect(X, Y, p, p); if (k !== undefined) { c.fillStyle = (x & 1) ? '#00000026' : '#ffffff26'; c.fillRect(X, Y, p, p / 2); } }); });
}
function drawPal(cv, i, made, p = 8, t = 0) {
  const P = PALS[i % 4], c = cv.getContext('2d'), a = i * 6; cv.width = 21 * p; cv.height = 27 * p; const has2 = j => made > a + j, col = (j, y) => { const l = S.ward[a + j] || [0]; return KINDS[l[y % l.length]].c; };
  const cold = [0, 1, 2, 3, 4, 5].filter(j => !has2(j)).length, sh = cold > 2 && !calm ? Math.sin(t * 40) * p * .12 * cold / 6 : 0; c.translate(2 * p + sh, 2 * p);
  const R = []; const b = (x, y, w, h, f) => { for (let j = 0; j < h; j++) R.push([x, y + j, w, typeof f === 'function' ? f(j) : f]); };
  if (P.e === 'horn') { b(1, 4, 3, 1, P.d); b(0, 5, 2, 3, P.d); b(1, 8, 2, 1, P.d); b(13, 4, 3, 1, P.d); b(15, 5, 2, 3, P.d); b(14, 8, 2, 1, P.d); }
  if (P.e === 'ear') { b(3, 0, 3, 3, P.c); b(11, 0, 3, 3, P.c); b(14, 15, 3, 3, P.c); b(15, 13, 2, 2, P.d); }
  if (P.e === 'spike') { b(8, 0, 1, 1, P.d); b(7, 1, 3, 2, P.d); b(14, 16, 2, 2, P.c); b(16, 14, 1, 3, P.d); }
  if (P.e === 'beak') { b(7, 1, 1, 2, P.c); b(9, 0, 1, 3, P.c); }
  b(5, 2, 7, 1, P.c); b(4, 3, 9, 7, P.c); b(5, 10, 7, 1, P.c); b(4, 11, 9, 8, P.c); b(2, 12, 2, 6, P.c); b(13, 12, 2, 6, P.c); b(5, 19, 3, 4, P.c); b(9, 19, 3, 4, P.c); b(5, 22, 3, 1, P.d); b(9, 22, 3, 1, P.d);
  if (has2(3)) { b(4, 11, 9, 7, j => col(3, j)); b(2, 12, 2, 2, j => col(3, j + 1)); b(13, 12, 2, 2, j => col(3, j + 1)); }
  if (has2(5)) { b(4, 11, 9, 8, j => col(5, j)); b(2, 12, 2, 5, j => col(5, j + 1)); b(13, 12, 2, 5, j => col(5, j + 1)); }
  if (has2(2)) { b(5, 20, 3, 3, j => col(2, j)); b(9, 20, 3, 3, j => col(2, j)); } if (has2(4)) { b(1, 16, 3, 3, j => col(4, j)); b(13, 16, 3, 3, j => col(4, j)); }
  if (has2(0)) { b(3, 10, 11, 2, j => col(0, j)); b(10, 12, 2, 5, j => col(0, j + 2)); } if (has2(1)) { b(8, -2, 1, 2, col(1, 0)); b(6, 0, 5, 1, col(1, 1)); b(5, 1, 7, 1, col(1, 2)); b(4, 2, 9, 1, col(1, 3)); b(3, 3, 11, 1, col(1, 4)); }
  c.fillStyle = '#260d12'; R.forEach(([x, y, w]) => c.fillRect((x - 1) * p, (y - 1) * p, (w + 2) * p, 3 * p)); R.forEach(([x, y, w, f]) => { c.fillStyle = f; c.fillRect(x * p, y * p, w * p, p); c.fillStyle = '#00000014'; for (let k = y & 1; k < w; k += 2) c.fillRect((x + k) * p, y * p, p, p); });
  const e = (x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x * p, y * p, w * p, h * p); }; e(5, 5, 2, 2, '#fff'); e(10, 5, 2, 2, '#fff'); e(6, 5.6, 1, 1.4, '#260d12'); e(10, 5.6, 1, 1.4, '#260d12');
  if (P.e === 'beak') e(7, 7, 3, 1.6, P.d); else { e(7.5, 7.4, 2, 1, '#8c3a34'); if (cold < 3) { e(6.5, 8.6, 1, .7, '#260d12'); e(9.5, 8.6, 1, .7, '#260d12'); e(7.4, 9, 2.2, .7, '#260d12'); } else e(7, 9, 3, .6, '#260d12'); }
}
function drawKnit(cls) { const el = $('knit'); el.hidden = mode === 'title' || !G || !G.ods || !G.ods.length; drawGar($('kc'), S.made, S.lines); el.classList.toggle('torn', !!G && !!G.mend); $('kt').textContent = S.lines.length + '/' + need(S.made); if (cls) { el.className = ''; void el.offsetWidth; el.className = cls + (G.mend ? ' torn' : ''); } }
function knit(k, n) {
  for (let i = 0; i < n; i++) S.lines.push(k);
  if (S.lines.length >= need(S.made)) { S.ward[S.made] = S.lines.slice(0, need(S.made)); say('The ' + gar(S.made).ad + ' is finished!', 'Something warm for ' + pal(S.made).ad, 1.8); G.fin = (G.fin || []).concat(S.made); S.made++; S.lines = []; S.safe = 0; S.xp += 5; setTimeout(() => sfx('fever'), 500); }
  save(); drawKnit('up');
}
/* Sipariş dışı ilmeğin cezası: ip gider, örgü bir sıra sökülür, seri biter. */
function punish(x, y) {
  if (G.forgive) { G.forgive = 0; fx.push({ t: 0, d: 1.4, txt: 'Mittens forgave that one', x: clamp(x, 170, W - 170), y: y + 50 }); return; }
  const lost = G.streak >= 2 && !has('tatli') ? 'Streak lost! ' : ''; G.streak = has('tatli') ? G.streak >> 1 : 0; G.oops = .45;
  const un = S.lines.length > (S.safe || 0); if (un) { const k = S.lines.pop(); G.mend = 1; for (let i = 0; i < 14; i++) parts.push({ x: W - 70, y: 40, vx: -rnd() * 200, vy: rnd() * 120, t: 0, d: .9, c: KINDS[k].c, s: 5, r: rnd() * 6 }); }
  save(); drawKnit('down'); shake = calm ? 0 : 9; fx.push({ t: 0, d: 1.5, txt: lost + (un ? 'A row unraveled' : 'Not ordered'), bad: 1, x: clamp(x, 190, W - 190), y: clamp(y + 62, 90, H - 50) }); sfx('bad'); drawOrders(-1);
}
/* Her an en az bir sipariş tarladaki motiflerle yapılabilir olmalı; değilse eksikler gelir. */
const lacks = o => { const c = [0, 0, 0, 0, 0, 0]; G.ms.forEach(m => { if (m.k < 6 && !m.gone) c[m.k]++; }); const out = [], ks = G.kinds.slice(0, kindCount(G.row));
  if (o.t === 'x') o.ks.forEach(k => { if (c[k]-- <= 0) out.push(k); }); else if (o.t === 'm') { const b = ks.reduce((a, k) => c[k] > c[a] ? k : a, ks[0]); for (let i = c[b]; i < o.n; i++) out.push(b); } else { const z = ks.filter(k => !c[k]); while (ks.length - z.length + out.length < o.n) out.push(z[out.length]); } return out; };
function supply() {
  if (!G.ods || !G.ods.length) return; const need = G.ods.map(lacks).sort((a, b) => a.length - b.length)[0];
  need.forEach(k => { const o = G.ods.find(o => o.ks && o.ks.includes(k)), near = o && G.ms.find(m => o.ks.includes(m.k)), a = rnd() * TAU; near ? addMotif(k, clamp(near.x + Math.cos(a) * 95, 70, W - 70), clamp(near.y + Math.sin(a) * 95, 90, H - 70)) : addMotif(k); });
}
const quota = () => 14 + 3 * has('kalabalik') + (G.ev === 'bayram' ? 6 : 0);

function addMotif(k, x, y) {
  if (k === undefined) { const ks = G.kinds.slice(0, kindCount(G.row)); k = ks[(rnd() * ks.length) | 0]; const w = (G.ods || []).flatMap(o => o.ks || []); if (w.length && rnd() < .45) k = w[(rnd() * w.length) | 0]; }
  let tries = 0;
  if (x === undefined) do { x = M + 20 + rnd() * (W - 2 * M - 40); y = M + 20 + rnd() * (H - 2 * M - 40); } while (++tries < 8 && (G.ms.some(m => Math.hypot(m.x - x, m.y - y) < 60) || path.some(p => Math.hypot(p.x - x, p.y - y) < 60)));
  const gold = k < 6 && rnd() < .025 + .11 * has('bereket') + (G.ev === 'bayram' ? .1 : 0);
  const m = { k, x, y, a: rnd() * TAU, vx: 0, vy: 0, age: 0, ph: rnd() * 9, gold, cx: x, cy: y, or: 34 + rnd() * 40, od: rnd() < .5 ? -1 : 1, t: 2 + rnd() * 4, bl: rnd() * 4, hit: 0 };
  G.ms.push(m); return m;
}

/* ---------- Puanlama ---------- */
const val = m => (KINDS[m.k].v + (m.k < 6 ? 6 * has('boya' + m.k) : 0) + (G.mem[m.k] || 0)) * (m.gold ? 4 : 1);
function evalLoop(ms, moths, len) {
  const n = ms.length, wild = m => m.k >= JOKER, real = ms.filter(m => !wild(m)).map(m => m.k), set = new Set(real);
  const eq = set.size <= 1, df = set.size === real.length;
  let base = ms.reduce((s, m) => s + val(m), 0), mult = 1, type = n ? 'Single' : '';
  if (n >= 5) base += 30 * has('genis');
  if (n >= 2) {
    if (eq || df) {
      const useEq = eq && (!df || has('es') >= has('alaca'));
      type = useEq ? 'Match' : 'Medley'; mult = n + (useEq ? has('es') : has('alaca'));
      if (has('sirma')) mult += Math.max(0, n - 3);
    } else { type = 'Tangle'; mult = has('pazar') ? Math.max(1, Math.ceil(n / 2)) : 1; }
    if (n === 2 && has('ikiz')) mult = Math.max(mult, 5);
  } else if (n && has('yalniz')) mult = 6;
  if (n && len < 600) mult += 2 * has('sik');
  mult += G.chain * (1 + has('nefes')) + moths * 2 * has('kelebek') + G.burn;
  let f = loom().f || 1; const oi = (G.ods || []).findIndex(o => fills(o, real, n, eq, df)), ord = oi >= 0;
  const free = G.fever || !real.length || !G.ods || !G.ods.length || (n === 1 && has('yalniz')) || (n === 2 && has('ikiz')) || (n > 1 && !eq && !df && has('pazar'));
  let xi = -1; if (!ord && !free && n > 2) xi = ms.findIndex(q => { if (wild(q)) return false; const rest = ms.filter(m => m !== q && !wild(m)).map(m => m.k), u = new Set(rest); return G.ods.some(o => fills(o, rest, n - 1, u.size <= 1, u.size === rest.length)); });
  const near = xi >= 0, pen = !ord && !free && !near; if (near) type = 'Almost'; if (ord) { f *= ordMul(); type = 'Order'; } if (pen) f *= .25;
  f *= G.boost || 1; if (G.fever) f *= 2;
  if (G.ev === 'kisa') f *= 2;
  if (has('son') && G.yarn < G.max * .25) f *= 2;
  if (has('ilk') && G.n === 0) f *= 3;
  if (has('ayna') && G.n % 4 === 3) f *= 2;
  return { n, type, ord, oi, pen, near, extra: near ? ms[xi] : null, eq: n > 1 && eq, df: n > 1 && df, base, mult, f, good: !pen && !near && n >= 2 && type !== 'Tangle', score: Math.round(base * mult * f) };
}

/* ---------- İp ---------- */
const plen = p => { let l = 0; for (let i = 1; i < p.length; i++) l += Math.hypot(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y); return l; };
function pip(m, P) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a.y > m.y) !== (b.y > m.y) && m.x < (b.x - a.x) * (m.y - a.y) / (b.y - a.y) + a.x) c = !c; } return c; }
function cross(a, b, c, d) { const r = (b.x - a.x) * (d.y - c.y) - (b.y - a.y) * (d.x - c.x); if (!r) return null; const t = ((c.x - a.x) * (d.y - c.y) - (c.y - a.y) * (d.x - c.x)) / r, u = ((c.x - a.x) * (b.y - a.y) - (c.y - a.y) * (b.x - a.x)) / r; return t > 0 && t < 1 && u > 0 && u < 1 ? { x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) } : null; }

function down(x, y) { if (mode !== 'play' || G.yarn <= 0) return; drawing = true; path = [{ x, y }]; used = 0; G.chain = 0; G.burn = 0; ptr = { x, y }; tone(0, .25); }
function move(x, y) {
  x = clamp(x, 6, W - 6); y = clamp(y, 6, H - 6); ptr = { x, y };
  if (!drawing) return;
  let l = path[path.length - 1], d = Math.hypot(x - l.x, y - l.y);
  while (d >= 7 && drawing) {
    const s = Math.min(d, 14), p = { x: l.x + (x - l.x) / d * s, y: l.y + (y - l.y) / d * s };
    addPoint(p); if (!path.length) return;
    l = path[path.length - 1]; const nd = Math.hypot(x - l.x, y - l.y); if (nd >= d) break; d = nd;
  }
}
function addPoint(p) {
  const l = path[path.length - 1], d = Math.hypot(p.x - l.x, p.y - l.y);
  if (!G.fever) G.yarn -= d; used += d;
  for (let i = 0; i < path.length - 4; i++) {
    const X = cross(path[i], path[i + 1], l, p);
    if (X) {
      const poly = [X, ...path.slice(i + 1)];
      if (tieLoop(poly)) path = [X, p]; else path = [...path.slice(0, i + 1), X, p];
      return;
    }
  }
  path.push(p);
  if (G.yarn <= 0) { G.yarn = 0; lastStitch(d); }
}
function lastStitch(d) { if (G.grace === 1) { say('Last stitch!', 'Close this loop now', 1); sfx('card'); } G.grace -= d / (G.max * .14); if (G.grace <= 0) up(); }
const gapOK = () => { const a = path[0], b = path[path.length - 1], g = Math.hypot(a.x - b.x, a.y - b.y), l = plen(path); return l > 90 && g <= Math.max(60, l * .42); };
function up() {
  if (!drawing) return; drawing = false; prev = null;
  if (path.length > 5 && gapOK()) { if (!tieLoop(path.slice())) dropRope(); }
  else if (path.length > 2) dropRope();
  path = []; G.chain = 0; G.burn = 0;
}
function dropRope() { if (!G.fever) G.yarn = Math.min(G.max, G.yarn + plen(path) * .5); fx.push({ t: 0, d: .4, drop: path.slice() }); }

function tieLoop(poly) {
  const ms = G.ms.filter(m => m.age > .2 && pip(m, poly)), mo = G.moths.filter(m => pip(m, poly));
  if (!ms.length && !mo.length) return false;
  const len = plen(poly), e = evalLoop(ms, mo.length, len);
  let cx = 0, cy = 0; poly.forEach(p => { cx += p.x; cy += p.y; }); cx /= poly.length; cy /= poly.length;
  G.ms = G.ms.filter(m => !ms.includes(m)); G.moths = G.moths.filter(m => !mo.includes(m));
  fx.push({ t: 0, d: .42, tie: poly, ms: ms.map(m => ({ k: m.k, x: m.x, y: m.y, gold: m.gold })), mo: mo.map(m => ({ x: m.x, y: m.y })), cx, cy, e });
  G.burn = 0;
  if (!ms.length) { sfx('puff'); return true; }
  G.n++; G.score += e.score; G.total += e.score;
  G.loops.push({ k: ms.map(m => m.k).slice(0, 8), s: e.score }); ms.forEach(m => { G.cnt[m.k]++; });
  if (has('hafiza')) new Set(ms.map(m => m.k)).forEach(k => G.mem[k]++);
  if (e.n >= 2 && !e.pen && !e.near) G.chain++;
  if (e.score > G.bestLoop) G.bestLoop = e.score;
  if (e.eq && e.n >= 6) S.same6 = 1;
  if (has('tutumlu') && e.n >= 4) G.yarn = Math.min(G.max, G.yarn + len / 2);
  if (ms.some(m => m.k === ANKA)) { G.yarn = Math.min(G.max, G.yarn + G.max * .4); say('Phoenix!', 'Your yarn is refilled'); }
  if (has('maya') && e.eq) { const k = ms.find(m => m.k < 6); if (k) for (let i = 0; i < 3; i++) addMotif(k.k, clamp(cx + (rnd() - .5) * 200, 60, W - 60), clamp(cy + (rnd() - .5) * 200, 60, H - 60)); }
  if (e.ord) { G.yarn = Math.min(G.max, G.yarn + G.max * .1); G.streak++; const k = (ms.find(m => m.k < 6) || { k: 0 }).k; G.ods[e.oi] = makeOrder(G.ods[1 - e.oi]); drawOrders(e.oi); if (G.mend) { G.mend = 0; fx.push({ t: 0, d: 1.5, txt: 'Mended!', x: W - 130, y: 120, big: 1 }); knit(k, 1); } knit(k, G.streak >= 4 ? 2 : 1); }
  else if (e.pen) punish(cx, cy);
  else if (e.near) { fx.push({ t: 0, d: 1.4, txt: 'Almost! One ' + KINDS[e.extra.k].ad.toLowerCase() + ' too many', x: clamp(cx, 210, W - 210), y: clamp(cy + 62, 90, H - 50), big: 1 }); tone(6, .3); }
  G.boost = 1; heatUp(e); rewards(ms, mo, e);
  const big = e.score / G.target;
  stop = calm ? 0 : .05 + Math.min(.12, big * .15); shake = calm ? 0 : Math.min(16, 3 + big * 22);
  chord(e.n, G.chain, e.good); hud();
  if (S.tut < 4 && (S.tut === 0 || (S.tut === 3 ? G.chain > 1 || ++G.seen3 > 5 : e.ord))) { S.tut++; if (S.tut === 1) { newOrders(); drawKnit(); G.tS = 0; } hint(); }
  if (G.score >= G.target && mode === 'play') {
    if (G.yarn < G.max * .15) { G.clutch = 1; fx = fx.filter(f => !f.top); say('Saved by a thread!', 'A rare card is waiting', 1.7); puff(cx, cy, '#ffd23f', 60); puff(cx, cy, '#fff8e6', 30); shake = calm ? 0 : 18; setTimeout(() => sfx('fever'), 120); } mode = 'rowdone'; drawing = false; path = []; prev = null; slow = 1; G.wait = 1.7; setTimeout(() => sfx('win'), 350); }
  return true;
}

/* Üst bant duyuruları sıraya girer, ilmek puanının üstüne binmez. */
function say(ban, sub, d = 1.3) { const wait = fx.reduce((m, f) => f.top ? Math.max(m, f.d - f.t) : m, 0); fx.push({ t: -wait, d, ban, sub, top: 1 }); }
function heatUp(e) {
  if (G.fever) { if (e.good) G.fever = Math.min(8, G.fever + .7); return; }
  if (e.good) G.heat += .08 + .045 * e.n + (e.ord ? .15 : 0) + .05 * Math.max(0, G.chain - 1);
  if (G.heat >= 1) startFever();
}
function startFever() { G.heat = 0; G.fever = 7; fx = fx.filter(f => !f.top); say('Golden Thread!', 'Free yarn, double score, no mistakes'); sfx('fever'); quest('fever', 1); }
/* Bohça: içinden ne çıkacağı belli olmaz, ama hep iyi bir şeydir. */
function openGift(x, y) {
  const o = [['Extra yarn', () => { G.yarn = Math.min(G.max, G.yarn + G.max * .3); }], ['Next loop ×3', () => { G.boost = 3; }], ['Gold rush', () => G.ms.filter(m => m.k < 6 && !m.gold).slice(0, 6).forEach(m => { m.gold = 1; puff(m.x, m.y, '#ffd23f', 6); })], ['+1 redraw', () => { G.rer++; }], ['Golden Thread', () => { if (G.fever) G.fever = 8; else startFever(); }]];
  const [n, f] = o[(rnd() * (o.length - .4)) | 0]; if (n !== 'Golden Thread') say('Bundle!', n, 1.5); f(); puff(x, y, '#ff7f6b', 22); puff(x, y, '#ffd23f', 16); sfx('win');
}
function rewards(ms, mo, e) {
  if (ms.some(m => m.k === GIFT)) { const m = ms.find(m => m.k === GIFT); openGift(m.x, m.y); quest('gift', 1); }
  if (S.best > 300 && G.total > S.best && !G.rec) { G.rec = 1; say('New record!', 'You have never woven this much'); }
  if (e.score > S.bestLoop) { e.pb = S.bestLoop >= 40; S.bestLoop = e.score; }
  if (e.ord) quest('order', 1); if (mo.length) quest('moth', mo.length); quest('chain', G.chain, 1); quest('big', e.score, 1);
  if (e.df) quest('medley', e.n, 1); if (e.eq) quest('match', e.n, 1);
  const g = ms.filter(m => m.gold).length; if (g) quest('gold', g); for (let k = 0; k < 6; k++) { const n = ms.filter(m => m.k === k).length; if (n) quest('k' + k, n); }
}
/* ---------- Görevler: hep üç tane açık, süresiz, cezasız ---------- */
const QS = { fever: ['Trigger the Golden Thread', [2, 4]], gift: ['Open bundles', [2, 4]], order: ['Complete orders', [3, 6, 10]], moth: ['Loop moths', [5, 10]], chain: ['Tie loops in one breath', [2, 3, 4]], big: ['Score in a single loop', [200, 500, 1000, 2000]], medley: ['Catch different motifs in one loop', [4, 5]], match: ['Catch matching motifs in one loop', [4, 5, 6]], gold: ['Catch golden motifs', [4, 8]], thrift: ['Clear rows with half your yarn left', [3, 6]], row: ['Reach row', [4, 7, 10, 12]] };
KINDS.slice(0, 6).forEach((k, i) => QS['k' + i] = ['Catch ' + k.ad.toLowerCase() + 's', [20, 40]]);
const QX = 3;
function newQuest() { const ks = Object.keys(QS).filter(k => !S.q.some(q => q.k === k) && k !== S.lastQ), k = ks[(rnd() * ks.length) | 0], t = QS[k][1]; return { k, n: 0, t: t[Math.min(t.length - 1, (rnd() * (1 + S.qd / 5)) | 0)] }; }
if (!Array.isArray(S.q)) { S.q = [{ k: 'order', n: 0, t: 3 }, { k: 'match', n: 0, t: 4 }, { k: 'fever', n: 0, t: 2 }]; S.qd = 0; }
function quest(k, n, best) { const i = S.q.findIndex(q => q.k === k); if (i < 0) return; const q = S.q[i]; q.n = best ? Math.max(q.n, n) : q.n + n; if (q.n >= q.t) { S.xp += QX; S.qd++; S.lastQ = k; say('Quest done, +' + QX + ' stars', QS[k][0]); setTimeout(() => sfx('win'), 500); S.q[i] = newQuest(); } }
const questHTML = () => S.q.map(q => `<li><span>${QS[q.k][0]}</span><b>${fmt(Math.min(q.n, q.t))} / ${fmt(q.t)}</b><i style="width:${Math.min(100, q.n / q.t * 100)}%"></i></li>`).join('');
const RANKS = ['Apprentice', 'Spinner', 'Dyer', 'Weaver', 'Pattern Keeper', 'Master Weaver', 'Loom Whisperer', 'Living Legend'];
const level = () => Math.floor(S.xp / 6) + 1, rank = () => `${RANKS[Math.min(RANKS.length - 1, Math.floor((level() - 1) / 3))]}, level ${level()}`;

function cut(i, m) {
  if (G.fever) { G.moths = G.moths.filter(q => q !== m); puff(m.x, m.y, '#ffd23f', 14); sfx('puff'); return; }
  if (G.shield > 0) { G.shield--; G.moths = G.moths.filter(q => q !== m); puff(m.x, m.y, '#6f9bff', 14); fx.push({ t: 0, d: .9, txt: 'Bead saved you', x: m.x, y: m.y - 20 }); sfx('puff'); return; }
  if (has('mekik')) { G.moths = G.moths.filter(q => q !== m); G.burn++; puff(m.x, m.y, '#c5ced8', 14); sfx('puff'); return; }
  fx.push({ t: 0, d: .45, drop: path.slice(0, i + 2) }); path = path.slice(i + 1); m.full = 3.5; G.heat = Math.max(0, G.heat - .15); shake = calm ? 0 : 6; puff(m.x, m.y, '#f4e6c9', 12);
  fx.push({ t: 0, d: .8, txt: 'Moth cut!', x: m.x, y: m.y - 20 }); sfx('snip');
}
const puff = (x, y, c, n) => { for (let i = 0; i < n; i++) { const a = rnd() * TAU, v = 60 + rnd() * 190; parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, d: .4 + rnd() * .5, c, s: 3 + rnd() * 4, r: rnd() * TAU }); } };

/* ---------- Benzetim ---------- */
function step(dt) {
  time += dt;
  if (stop > 0) { stop -= dt; return; }
  shake *= Math.pow(.0015, dt);
  for (const f of fx) { f.t += dt; if (f.tie && f.t >= f.d && !f.done) tieDone(f); }
  fx = fx.filter(f => f.t < f.d);
  punch *= Math.pow(.002, dt);
  for (const p of parts) { p.t += dt; if (p.fly && p.t > p.fly) { const dx = W / 2 - p.x, dy = -10 - p.y, d = Math.hypot(dx, dy) || 1, v = 500 + (p.t - p.fly) * 2600; p.vx = dx / d * v; p.vy = dy / d * v; if (d < 45) { p.t = p.d; pulse = 1; if (p.i % 3 === 0) tone(4 + (p.i / 3 | 0) % 10, .09); } } p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .95; p.vy = p.vy * .95 + 5; }
  parts = parts.filter(p => p.t < p.d);
  if (!G || !G.ms) return;
  G.shown += (G.score - G.shown) * Math.min(1, dt * 6);
  if (mode === 'rowdone' || mode === 'faildone') { if ((G.wait -= dt) <= 0) mode === 'rowdone' ? rowDone() : finish(false); }
  let q = dt; if (slow) q *= .25; else if (drawing && has('tutulma')) q *= .66;
  G.t += q; if (G.oops > 0) G.oops = Math.max(0, G.oops - dt);
  moveMotifs(q);
  if (mode === 'play') {
    if (G.fever) { G.fever = Math.max(0, G.fever - dt); if (rnd() < dt * 26) parts.push({ x: rnd() * W, y: H + 5, vx: 0, vy: -260 - rnd() * 260, t: 0, d: 1.1, c: '#ffd23f', s: 4, r: rnd() * 6 }); } else if (S.tut >= 1) G.yarn -= 42 * dt * (has('sabir') && !drawing ? .25 : 1);
    spawn(dt); moveMoths(q);
    if (drawing) { prev = null; if (path.length > 5 && gapOK()) { const ms = G.ms.filter(m => m.age > .2 && pip(m, path)), mo = G.moths.filter(m => pip(m, path)); if (ms.length || mo.length) prev = { ms, e: evalLoop(ms, mo.length, plen(path)) }; } }
    if (G.yarn <= 0 && drawing && mode === 'play') G.grace -= dt / 2.5;
  if (G.yarn <= 0 && !(drawing && G.grace > 0 && mode === 'play')) { G.yarn = 0; if (drawing) up(); if (mode === 'play') { if (G.score < G.target) { mode = 'faildone'; G.wait = 1.6; sfx('lose'); fx.push({ t: 0, d: 1.6, ban: 'Out of yarn', sub: 'Only ' + fmt(G.target - G.score) + ' to go' }); } } }
  }
}
function tieDone(f) {
  f.done = 1; const e = f.e;
  if (!e.n) { puff(f.cx, f.cy, '#b9a78f', 12); return; }
  f.ms.forEach(m => puff(f.cx, f.cy, m.gold ? '#ffd23f' : KINDS[m.k].c, 5));
  const r = e.score / G.target;
  const w = e.pb ? 'Your best loop ever!' : e.ord ? 'Order filled! Extra yarn' : r > .9 ? 'Masterpiece!' : r > .55 ? 'Magnificent!' : r > .33 ? 'Beautiful!' : r > .2 ? 'Nice!' : '';
  fx.push({ t: 0, d: 1.25 + Math.min(.6, r), pop: e, x: clamp(f.cx, 110, W - 110), y: clamp(f.cy, 90, H - 60), w, ch: G.chain });
  const n = Math.min(26, 6 + e.n * 3); for (let i = 0; i < n; i++) { const m = f.ms[i % f.ms.length], a = rnd() * TAU, v = 120 + rnd() * 240; parts.push({ x: f.cx, y: f.cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, d: 1.3, c: m.gold ? '#ffd23f' : KINDS[m.k].c, s: 5, r: rnd() * TAU, fly: .22 + i * .018, i }); }
  if (!calm) punch = Math.min(.06, .012 + r * .05);
}
let punch = 0;
let pulse = 0;
function spawn(dt) {
  if ((G.tF = (G.tF || 0) - dt) <= 0) { G.tF = .4; supply(); }
  const live = G.ms.filter(m => m.k < 6).length;
  if (live < quota() && (G.tS -= dt) <= 0) { addMotif(); G.tS = live < quota() - 5 ? .18 : .5; }
  if (has('muska') && G.ms.filter(m => m.k === JOKER).length < 2 * has('muska') && (G.tJ -= dt) <= 0) { addMotif(JOKER); G.tJ = 4; }
  if (G.anka && G.row > 1 && (G.tA -= dt) <= 0) { G.anka = false; const m = addMotif(ANKA, M, H * (.3 + rnd() * .4)); m.a = 0; sfx('anka'); }
  if (G.gift && (G.tG -= dt) <= 0) { G.gift = false; addMotif(GIFT); sfx('card'); }
  const night = (loom().moth || 1) * (G.ev === 'guve' ? 2.4 : 1);
  const cap = Math.min(9, Math.ceil((.6 + G.row * .33 + G.t / 45) * night)) - has('lavanta');
  if ((G.tM -= dt * night * (1 - .35 * has('lavanta'))) <= 0 && G.moths.length < cap) {
    G.tM = Math.max(3.2, 9 - G.row * .45); const s = (rnd() * 4) | 0;
    G.moths.push({ x: s === 0 ? -20 : s === 1 ? W + 20 : rnd() * W, y: s === 2 ? -20 : s === 3 ? H + 20 : rnd() * H, a: rnd() * TAU, full: 0, ph: rnd() * 9 });
  }
}
function moveMotifs(dt) {
  const sp = 1 + Math.min(.6, G.row * .03), wrap = loom().wrap || G.ev === 'goc';
  let gx = 0, gy = 0, gl = 0;
  if (drawing && path.length > 6 && has('kaval')) { path.forEach(p => { gx += p.x; gy += p.y; }); gx /= path.length; gy /= path.length; gl = 1; }
  if (G.ev === 'ruzgar') G.wind += dt * .35;
  for (const m of G.ms) {
    m.age += dt; m.hit = Math.max(0, m.hit - dt * 4); m.t -= dt; m.bl -= dt; if (m.bl < -.14) m.bl = 1.5 + rnd() * 4;
    let vx = 0, vy = 0, s = 0;
    switch (m.k) {
      case 0: if (m.t < 0) { m.t = 3 + rnd() * 4; m.run = .8; m.a += (rnd() - .5) * 2.4; } m.run = Math.max(0, (m.run || 0) - dt); s = m.run > 0 ? 170 : 26; break;
      case 1: { m.a += dt * m.od * 1.25; const tx = m.cx + Math.cos(m.a) * m.or, ty = m.cy + Math.sin(m.a) * m.or; vx = (tx - m.x) * 3; vy = (ty - m.y) * 3; const l = Math.hypot(vx, vy); if (l > 90) { vx *= 90 / l; vy *= 90 / l; } break; }
      case 2: { m.a += Math.sin(time * 1.3 + m.ph) * dt * 1.6; let ax = 0, ay = 0; for (const o of G.ms) if (o.k === 2 && o !== m) { const d = Math.hypot(o.x - m.x, o.y - m.y); if (d < 260 && d > 48) { ax += (o.x - m.x) / d; ay += (o.y - m.y) / d; } } if (ax || ay) turn(m, Math.atan2(ay, ax), dt * 1.3); s = 82; break; }
      case 3: { let b = null, bd = 230; for (const o of G.ms) if (o.k !== 3 && o.k < 7) { const d = Math.hypot(o.x - m.x, o.y - m.y); if (d < bd) { bd = d; b = o; } } if (b) { turn(m, Math.atan2(b.y - m.y, b.x - m.x) + (bd < 70 ? 1.5 : 0), dt * 3); } s = 44; break; }
      case 4: if (m.t < 0 && !drawing) { if (!m.shut) { m.shut = 1; m.t = .55; } else { m.shut = 0; m.t = 4 + rnd() * 4; puff(m.x, m.y, '#6f9bff', 5); const a = rnd() * TAU; m.x = clamp(m.x + Math.cos(a) * 130, M + 20, W - M - 20); m.y = clamp(m.y + Math.sin(a) * 130, M + 20, H - M - 20); m.age = .1; } } s = 0; break;
      case 5: m.a += Math.cos(time * 2.4 + m.ph) * dt * 2.6; s = 105; break;
      case 6: m.a += Math.sin(time + m.ph) * dt; s = 30; break;
      case 8: m.a += Math.sin(time * 1.4 + m.ph) * dt * 2; s = 58; break;
      case 7: m.a = Math.sin(time * 1.7) * .9; s = 125; break;
    }
    if (s) { vx = Math.cos(m.a) * s; vy = Math.sin(m.a) * s; }
    if (G.ev === 'ruzgar') { vx += Math.cos(G.wind) * 62; vy += Math.sin(G.wind) * 62; if (m.k === 1) { m.cx += Math.cos(G.wind) * 62 * dt; m.cy += Math.sin(G.wind) * 62 * dt; } }
    if (wrap) { const w = G.ev === 'goc' ? 88 : 34; if (m.k !== ANKA) { vx = vx * .5 + w; vy *= .6; if (m.k === 1) m.cx += w * dt; } }
    if (gl) { const d = Math.hypot(gx - m.x, gy - m.y); if (d < 210 && d > 20) { vx += (gx - m.x) / d * 55 * has('kaval'); vy += (gy - m.y) / d * 55 * has('kaval'); } }
    // hafif itişme
    for (const o of G.ms) if (o !== m) { const dx = m.x - o.x, dy = m.y - o.y, d = dx * dx + dy * dy; if (d < 1700 && d > 1) { const l = Math.sqrt(d); vx += dx / l * 34; vy += dy / l * 34; } }
    m.vx += (vx * sp - m.vx) * Math.min(1, dt * 7); m.vy += (vy * sp - m.vy) * Math.min(1, dt * 7);
    m.x += m.vx * dt; m.y += m.vy * dt;
    if (path.length > 1) fence(m);
    if (m.k === ANKA) { if (m.x > W + 30) m.gone = 1; m.y = clamp(m.y, M, H - M); continue; }
    const lo = M + 16, hx = W - M - 16, hy = H - M - 16;
    if (wrap) { if (m.x > W + 24) { m.x = -20; m.cx = -20; m.age = Math.max(m.age, .3); } if (m.x < -26) m.x = W + 20; }
    else { if (m.x < lo) { m.x = lo; m.a = Math.PI - m.a; m.cx = Math.max(m.cx, lo + 30); } if (m.x > hx) { m.x = hx; m.a = Math.PI - m.a; m.cx = Math.min(m.cx, hx - 30); } }
    const ly = lo + 26; if (m.y < ly) { m.y = ly; m.a = -m.a; m.cy = Math.max(m.cy, ly + 30); } if (m.y > hy) { m.y = hy; m.a = -m.a; m.cy = Math.min(m.cy, hy - 30); }
  }
  G.ms = G.ms.filter(m => !m.gone);
}
const turn = (m, a, k) => { let d = (a - m.a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; m.a += clamp(d, -k, k); };
/* İp bir çittir: motifler ona çarpıp seker. */
function fence(m) {
  const R = 17;
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1], b = path[i]; if (Math.abs(a.x - m.x) > 40 || Math.abs(a.y - m.y) > 40) continue;
    const dx = b.x - a.x, dy = b.y - a.y, l2 = dx * dx + dy * dy || 1, t = clamp(((m.x - a.x) * dx + (m.y - a.y) * dy) / l2, 0, 1);
    const nx = m.x - a.x - dx * t, ny = m.y - a.y - dy * t, d = Math.hypot(nx, ny) || .01;
    if (d < R) {
      const ux = nx / d, uy = ny / d; m.x += ux * (R - d); m.y += uy * (R - d);
      const v = m.vx * ux + m.vy * uy; if (v < 0) { m.vx -= 1.8 * v * ux; m.vy -= 1.8 * v * uy; m.a = Math.atan2(m.vy, m.vx); }
      if (m.k === 1) { m.cx += ux * 4; m.cy += uy * 4; }
      if (!m.hit) { m.hit = 1; b.w = 1; tone((m.k * 2 + 3) % 8, .16); }
    }
  }
}
function moveMoths(dt) {
  const v = (62 + G.row * 3) * (1 - .35 * has('lavanta'));
  for (const m of G.moths.slice()) {
    m.full = Math.max(0, m.full - dt); let ta = m.a + Math.sin(time * 2 + m.ph) * .8, best = 300, bi = -1;
    if (drawing && !m.full) for (let i = 0; i < path.length; i += 1) { const d = Math.hypot(path[i].x - m.x, path[i].y - m.y); if (d < best) { best = d; bi = i; } }
    if (bi >= 0) ta = Math.atan2(path[bi].y - m.y, path[bi].x - m.x) + Math.sin(time * 6 + m.ph) * .7;
    if (m.x < M || m.x > W - M || m.y < M || m.y > H - M) ta = Math.atan2(H / 2 - m.y, W / 2 - m.x);
    turn(m, ta, dt * 4); const s = v * (bi >= 0 ? 1 : .6);
    m.x += Math.cos(m.a) * s * dt; m.y += Math.sin(m.a) * s * dt;
    if (bi >= 0 && best < 12 && path.length > 3) cut(Math.min(bi, path.length - 3), m);
  }
}

/* ---------- Çizim ---------- */
const cv = $('cv'), g = cv.getContext('2d');
let ground = null, night = document.createElement('canvas');
function resize() {
  const b = $('field').getBoundingClientRect(); if (b.width < 20 || b.height < 20) return;
  dpr = Math.min(2, devicePixelRatio || 1); cv.width = b.width * dpr; cv.height = b.height * dpr;
  const asp = clamp(b.width / b.height, .5, 2.4), oW = W, oH = H; H = Math.sqrt(540000 / asp); W = H * b.width / b.height; sc = cv.height / H;
  if (G && G.ms) for (const m of G.ms) { m.x *= W / oW; m.cx *= W / oW; m.y *= H / oH; m.cy *= H / oH; }
  makeSprites(Math.max(2, Math.round(4.5 * sc))); makeGround();
}
function makeGround() {
  const L = loom(); ground = document.createElement('canvas'); ground.width = cv.width; ground.height = cv.height;
  document.documentElement.style.setProperty('--ground', L.g);
  const c = ground.getContext('2d'), u = Math.max(3, Math.round(6 * sc));
  c.fillStyle = L.g; c.fillRect(0, 0, ground.width, ground.height);
  const nx = Math.ceil(ground.width / u), ny = Math.ceil(ground.height / u), mx = nx >> 1, my = ny >> 1;
  // göbek madalyonu: basamaklı baklavalar
  const R = Math.min(nx, ny * 1.4) * .46;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const d = Math.floor(Math.abs(i - mx) / 2) * 2 + Math.floor(Math.abs(j - my) / 2) * 2 * 1.4, k = Math.floor((R - d) / 4);
    let col = null; if (k >= 0) col = [L.l, null, L.d, L.d, null, L.l][k % 6];
    else { const e = (Math.floor(Math.abs(i - mx) / 2) + Math.floor(Math.abs(j - my) / 2)) % 22; if (e === 0) col = L.d; }
    if (col) { c.fillStyle = col; c.fillRect(i * u, j * u, u, u); }
  }
  // atkı dokusu
  const t = document.createElement('canvas'), q = Math.max(4, Math.round(5 * sc)); t.width = q * 2; t.height = q * 2; const tc = t.getContext('2d');
  tc.fillStyle = '#00000018'; tc.fillRect(0, 0, q, 1.5); tc.fillRect(q, q, q, 1.5); tc.fillStyle = '#ffffff0b'; tc.fillRect(0, q - 1, q, 1); tc.fillRect(q, q * 2 - 1, q, 1); tc.fillStyle = '#00000012'; tc.fillRect(0, 0, 1, q * 2); tc.fillRect(q, 0, 1, q * 2);
  c.fillStyle = c.createPattern(t, 'repeat'); c.fillRect(0, 0, ground.width, ground.height);
  // kenarlara doğru gölge: ortadaki motifler öne çıkar
  const vg = c.createRadialGradient(ground.width / 2, ground.height / 2, Math.min(ground.width, ground.height) * .3, ground.width / 2, ground.height / 2, Math.max(ground.width, ground.height) * .62); vg.addColorStop(0, '#0000'); vg.addColorStop(1, '#14020a70'); c.fillStyle = vg; c.fillRect(0, 0, ground.width, ground.height);
  // bordür
  const tri = (x, y, h, col) => { c.fillStyle = col; for (let r = 0; r < 4; r++) { const w = 7 - r * 2; h ? c.fillRect(x + r * u, y, w * u, (r + 1) * u) : c.fillRect(x, y + r * u, (r + 1) * u, w * u); } };
  const cols = ['#f4e6c9', '#f4b431', '#7fd0dd', '#e2482f', '#78cf8f'];
  c.fillStyle = '#260d12'; c.fillRect(0, 0, ground.width, u * 5); c.fillRect(0, ground.height - u * 5, ground.width, u * 5); c.fillRect(0, 0, u * 5, ground.height); c.fillRect(ground.width - u * 5, 0, u * 5, ground.height);
  const wn = Math.round(ground.width / (u * 8)), hn = Math.round(ground.height / (u * 8));
  for (let i = 0; i < wn; i++) { const x = i * ground.width / wn; for (const f of [0, 1]) { c.save(); if (f) { c.translate(0, ground.height); c.scale(1, -1); } tri(x, 0, 1, cols[i % 5]); c.restore(); } }
  for (let i = 1; i < hn - 1; i++) { const y = i * ground.height / hn; for (const f of [0, 1]) { c.save(); if (f) { c.translate(ground.width, 0); c.scale(-1, 1); } tri(0, y, 0, cols[i % 5]); c.restore(); } }
}
function rope(P, closed, w = 7, c1 = '#f7ead0', c2 = '#b98d5a') {
  if (P.length < 2) return; const tr = () => { g.beginPath(); g.moveTo(P[0].x, P[0].y); for (let i = 1; i < P.length - 1; i++) { const a = P[i], b = P[i + 1]; g.quadraticCurveTo(a.x, a.y, (a.x + b.x) / 2, (a.y + b.y) / 2); } const l = P[P.length - 1]; g.lineTo(l.x, l.y); if (closed) g.closePath(); };
  g.lineJoin = g.lineCap = 'round'; g.save(); g.translate(2, 5); g.strokeStyle = '#0000004d'; g.lineWidth = w; tr(); g.stroke(); g.restore();
  g.strokeStyle = '#3a1713'; g.lineWidth = w + 3; tr(); g.stroke(); g.strokeStyle = c1; g.lineWidth = w; tr(); g.stroke();
  g.lineCap = 'butt'; g.setLineDash([3, 6]); g.strokeStyle = c2; g.lineWidth = w * .62; tr(); g.stroke(); g.setLineDash([]);
}
function drawMotif(m, x, y, s, glow) {
  const im = spr[(m.gold || m.k >= ANKA || glow ? 'g' : '') + m.k], w = 13 * 4.5 * s, k = KINDS[m.k], u = 4.5 * s;
  const ph = time * 7 + (m.ph || 0), mv = Math.hypot(m.vx || 0, m.vy || 0), hop = m.k === 4 ? 0 : Math.abs(Math.sin(ph)) * Math.min(5, mv * .07), sq = 1 + (m.hit || 0) * .18, ti = m.k === 4 ? 0 : Math.sin(ph) * Math.min(.14, mv * .002);
  g.fillStyle = '#00000040'; g.beginPath(); g.ellipse(x, y + w * .42, w * .33, w * .1, 0, 0, TAU); g.fill();
  g.save(); g.translate(x, y - hop); g.rotate(ti); g.scale(sq, 2 - sq); g.imageSmoothingEnabled = false; g.drawImage(im, -w / 2, -w / 2, w, w);
  if (m.gold) { g.globalAlpha = .5 + .5 * Math.sin(time * 6 + (m.ph || 0)); g.fillStyle = '#fff7cf'; for (const [a, b] of [[-5, -4], [5, -2], [-3, 5]]) { g.fillRect(a * u - u / 2, b * u - u * 1.5, u, u * 3); g.fillRect(a * u - u * 1.5, b * u - u / 2, u * 3, u); } g.globalAlpha = 1; }
  // gözler ipin ucuna bakar
  const a = Math.atan2(ptr.y - y, ptr.x - x), shut = m.bl < 0 || m.shut || !('bl' in m), [e1, ey, e2] = k.eye, big = m.k === 4 ? 2.1 : 1.05;
  for (const e of e1 === e2 ? [e1] : [e1, e2]) { const X = (e - 5) * u, Y = (ey - 5) * u; if (shut) { g.fillStyle = '#260d12'; g.fillRect(X - u * big * .7, Y - u * .15, u * big * 1.4, u * .4); } else { g.fillStyle = m.k === 4 ? '#2a4bb0' : '#fff'; g.fillRect(X - u * big * .72, Y - u * big * .72, u * big * 1.44, u * big * 1.44); g.fillStyle = '#1a0a0c'; const p = u * big * .8; g.fillRect(X - p / 2 + Math.cos(a) * u * big * .3, Y - p / 2 + Math.sin(a) * u * big * .3, p, p); } }
  g.restore();
}
const text = (s, x, y, z, c, al = 'center') => { g.font = `800 ${z}px Handjet,"Alegreya Sans",sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = z * .24; g.strokeStyle = '#260d12'; g.strokeText(s, x, y); g.fillStyle = c; g.fillText(s, x, y); };
const back = t => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2);

const r9 = e => e.score >= G.target * .9;
function draw() {
  const z = 1 + punch, cx = cv.width / 2 * (1 - z), cy = cv.height / 2 * (1 - z);
  g.setTransform(z, 0, 0, z, cx, cy); if (ground) g.drawImage(ground, 0, 0);
  g.setTransform(sc * z, 0, 0, sc * z, cx + (rnd() - .5) * shake * sc, cy + (rnd() - .5) * shake * sc);
  if (G && G.fever) { // altın ışınlar
    const a = Math.min(1, G.fever); g.save(); g.translate(W / 2, H / 2); g.rotate(calm ? 0 : time * .25); for (let i = 0; i < 12; i++) { g.rotate(TAU / 12); g.globalAlpha = a * .3; g.fillStyle = '#ffc52e'; g.beginPath(); g.moveTo(0, 0); g.lineTo(W, -W * .13); g.lineTo(W, W * .13); g.fill(); } g.restore();
  }
  if (!G || !G.ms) return;
  const T = 14; // yazı boyu dengesi: küçük ekranda büyür
  const ts = clamp(1.25 / (sc / dpr), 1, 1.8);
  if (prev && prev.e.n) { g.beginPath(); path.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)); g.closePath(); g.fillStyle = prev.e.pen ? '#1206086b' : prev.e.good ? '#ffd23f38' : '#ffffff1c'; g.fill(); const a = path[0], b = path[path.length - 1]; g.setLineDash([9, 9]); g.lineDashOffset = -time * 40; g.strokeStyle = prev.e.good ? '#ffd23f' : '#f4e6c9aa'; g.lineWidth = 4; g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(a.x, a.y); g.stroke(); g.setLineDash([]); }
  for (const f of fx) if (f.drop) { g.globalAlpha = 1 - f.t / f.d; rope(f.drop.map(p => ({ x: p.x, y: p.y + f.t * f.t * 500 })), false, 6); g.globalAlpha = 1; }
  const inP = prev ? new Set(prev.ms) : null;
  G.ms.slice().sort((a, b) => a.y - b.y).forEach(m => drawMotif(m, m.x, m.y, clamp(back(clamp(m.age * 3, 0, 1)), .02, 1) * (inP && inP.has(m) ? 1.12 : 1), inP && inP.has(m) && prev.e.good));
  if (path.length > 1) rope(path, false, G.fever ? 10 : 7, G.fever || prev && prev.e.good ? '#ffd968' : '#f7ead0', G.fever || prev && prev.e.good ? '#c4811b' : '#b98d5a');
  for (const f of fx) if (f.tie) {
    const t = clamp(f.t / f.d, 0, 1), e = t * t * (2.2 * t - 1.2), k = 1 - e; // önce hafif açılır, sonra büzülür
    rope(f.tie.map(p => ({ x: f.cx + (p.x - f.cx) * k, y: f.cy + (p.y - f.cy) * k })), true, 7, f.e.good ? '#ffd968' : '#f7ead0', f.e.good ? '#c4811b' : '#b98d5a');
    f.ms.forEach(m => drawMotif(m, f.cx + (m.x - f.cx) * k, f.cy + (m.y - f.cy) * k, .5 + .5 * k)); f.mo.forEach(m => moth(f.cx + (m.x - f.cx) * k, f.cy + (m.y - f.cy) * k, 0, k));
  }
  for (const m of G.moths) moth(m.x, m.y, m.a, 1, m.full);
  if (G.ev === 'mum' && mode !== 'title') darkness();
  for (const p of parts) { g.save(); g.translate(p.x, p.y); g.rotate(p.r + p.t * 6); g.globalAlpha = 1 - p.t / p.d; g.fillStyle = p.c; g.fillRect(-p.s, -p.s * .3, p.s * 2, p.s * .6); g.restore(); }
  tagState();
  if (prev && prev.e.near && drawing) { const m = prev.e.extra, q = 30 + Math.sin(time * 10) * 3; g.lineCap = 'round'; for (const [w, c] of [[11, '#260d12'], [5, '#ff8a6b']]) { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); g.arc(m.x, m.y, q, 0, TAU); g.moveTo(m.x - q * .7, m.y + q * .7); g.lineTo(m.x + q * .7, m.y - q * .7); g.stroke(); } }
  if (prev && prev.e.n && drawing) {
    const e = prev.e, x = clamp(ptr.x, 110 * ts, W - 110 * ts), y = ptr.y > 130 ? ptr.y - 52 * ts : ptr.y + 60 * ts;
    text(e.pen ? 'Not ordered!' : e.near ? 'One too many' : e.type + ' ×' + e.mult * e.f, x, y - T * ts, 27 * ts, e.pen ? '#ff8a6b' : e.near ? '#ffb26b' : e.good ? '#ffd23f' : '#f4e6c9'); text('+' + fmt(e.score), x, y + 11 * ts, 23 * ts, '#fff');
  }
  if (G.oops > 0) { g.fillStyle = `rgba(20,4,8,${G.oops})`; g.fillRect(-20, -20, W + 40, H + 40); }
  if (G.streak > 1 && !drawing && mode === 'play' && !(G.boost > 1)) text('Order streak ' + G.streak + ', ×' + ordMul(), W / 2, H - M - 22, 24 * ts, '#ffe37a');
  if (drawing && G.chain > 0) text('One breath +' + G.chain * (1 + has('nefes')), W / 2, H - M - 22, 25 * ts, '#7fd0dd');
  for (const f of fx) {
    if (f.t < 0) continue;
    const t = f.t / f.d, o = t > .75 ? (1 - t) * 4 : 1; g.globalAlpha = o;
    if (f.pop) { const e = f.pop, s = Math.max(.02, back(clamp(f.t * 5, 0, 1))) * ts, y = f.y - t * 34, big = Math.min(74, 36 + e.score / G.target * 60); text(fmt(e.base) + ' × ' + e.mult * e.f, f.x, y - big * .72 * s, 23 * s, e.good ? '#ffd23f' : '#e9d3b2'); text('+' + fmt(e.score * clamp(f.t * 3, .1, 1)), f.x, y, big * s, e.pb || r9(e) ? '#ffe37a' : '#fff8e6'); if (f.w) text(f.w, f.x, y + big * .74 * s, 29 * s, '#7fd0dd'); }
    if (f.txt) text(f.txt, f.x, f.y - t * 30, (f.big ? 32 : 25) * ts, f.bad ? '#ff8a6b' : f.big ? '#ffe37a' : '#f4e6c9');
    if (f.ban) { const s = Math.max(.02, back(clamp(f.t * 4, 0, 1))), y = f.top ? M + 112 : H * .4; g.fillStyle = '#260d12e6'; g.fillRect(0, y - 46 * s, W, 92 * s); text(f.ban, W / 2, y - 16, Math.min(f.top ? 44 : 56, W / 11) * s, '#ffd23f'); g.font = `700 ${Math.min(24, W / 26)}px "Alegreya Sans",sans-serif`; g.fillStyle = '#f4e6c9'; g.fillText(f.sub, W / 2, y + 25); }
    g.globalAlpha = 1;
  }
  if (G.boost > 1 && !drawing && mode === 'play') text('Next loop ×' + G.boost, W / 2, H - M - 22, 27 * ts, '#ffe37a');
  if (mode === 'title') snow();
  if (S.tut < 1 && mode === 'play' && !drawing) ghostHand();
}
function moth(x, y, a, s, full) { const im = spr['m' + ((time * 14 | 0) & 1)], w = 11 * 4.6 * s; g.save(); g.translate(x, y); g.rotate(Math.sin(a) * .4); g.globalAlpha = full ? .5 : 1; g.imageSmoothingEnabled = false; g.drawImage(im, -w / 2, -w * .41, w, w * .82); if (!full) { g.fillStyle = '#ff5a3c'; g.fillRect(-5 * s, -w * .3, 3 * s, 3 * s); g.fillRect(2 * s, -w * .3, 3 * s, 3 * s); } g.restore(); }
function darkness() {
  const k = .25; night.width = W * k; night.height = H * k; const c = night.getContext('2d'); c.fillStyle = 'rgba(14,5,12,.9)'; c.fillRect(0, 0, night.width, night.height); c.globalCompositeOperation = 'destination-out';
  const hole = (x, y, r) => { const q = c.createRadialGradient(x * k, y * k, 0, x * k, y * k, r * k); q.addColorStop(0, '#000'); q.addColorStop(.55, '#000b'); q.addColorStop(1, '#0000'); c.fillStyle = q; c.fillRect(0, 0, night.width, night.height); };
  hole(ptr.x, ptr.y, 215 + Math.sin(time * 9) * 5); for (let i = 0; i < path.length; i += 12) hole(path[i].x, path[i].y, 90);
  g.imageSmoothingEnabled = true; g.drawImage(night, 0, 0, W, H);
  for (const m of G.ms) if (m.bl > 0) { g.fillStyle = KINDS[m.k].c; g.globalAlpha = .75; g.fillRect(m.x - 7, m.y - 4, 4, 4); g.fillRect(m.x + 3, m.y - 4, 4, 4); g.globalAlpha = 1; }
}
const flakes = Array.from({ length: 46 }, () => ({ x: rnd(), y: rnd(), s: rnd() < .3 ? 2 : 1, v: .03 + rnd() * .05, p: rnd() * 9 }));
function snow() { g.fillStyle = '#fff8e6'; for (const f of flakes) { const t = calm ? 0 : time, y = (f.y + t * f.v) % 1 * H, x = ((f.x + Math.sin(t * .6 + f.p) * .02 + 1) % 1) * W, u = 3.4 * f.s; g.globalAlpha = f.s > 1 ? .95 : .6; g.fillRect(x - u / 2, y - u * 1.5, u, u * 3); g.fillRect(x - u * 1.5, y - u / 2, u * 3, u); } g.globalAlpha = 1; }
function ghostHand() {
  const k = G.ms.filter(m => m.k === 0); if (k.length < 3) return; let x = 0, y = 0; k.forEach(m => { x += m.x / k.length; y += m.y / k.length; }); const r = 45 + Math.max(...k.map(m => Math.hypot(m.x - x, m.y - y)));
  const t = (time * .45) % 1.25, P = []; for (let i = 0; i <= 40 * Math.min(1, t); i++) { const a = -2 + i / 40 * TAU; P.push({ x: x + Math.cos(a) * r, y: y + Math.sin(a) * r }); }
  g.globalAlpha = .75; rope(P, false, 5); g.globalAlpha = 1; const p = P[P.length - 1]; if (p) { g.fillStyle = '#fff8e6'; g.strokeStyle = '#260d12'; g.lineWidth = 4; g.beginPath(); g.arc(p.x, p.y, 13, 0, TAU); g.fill(); g.stroke(); }
}

/* ---------- Gösterge ---------- */
const fit = (c, r = 1) => { const b = c.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); const w = Math.round(b.width * d), h = Math.round(b.height * d); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } return c.getContext('2d'); };
function hud() {
  if (!G || !G.row) return;
  $('rowno').innerHTML = '<small>Row </small>' + G.row + '<small>' + (G.row <= ROWS ? '/' + ROWS : '') + '</small>'; $('ev').textContent = G.ev ? EV[G.ev].ad : G.daily ? 'Daily kilim' : ''; $('tg').textContent = 'target ' + fmt(G.target);
}
function meters() {
  if (!G || !G.ms || !G.row) return;
  $('sc').textContent = fmt(G.shown); $('heat').style.width = (G.fever ? G.fever / 8 : G.heat || 0) * 100 + '%'; $('heat').className = G.fever ? 'hot' : '';
  const b = fit($('band')), w = b.canvas.width, h = b.canvas.height, u = h / 9, p = clamp(G.shown / G.target, 0, 1); pulse *= .92;
  b.clearRect(0, 0, w, h); b.fillStyle = '#4a2220'; b.fillRect(0, 0, w, h); b.fillStyle = '#d9c39c55'; for (let x = 0; x < w; x += u * 1.5) b.fillRect(x, 0, u * .4, h);
  b.save(); b.beginPath(); b.rect(0, 0, w * p, h); b.clip(); b.fillStyle = loom().l; b.fillRect(0, 0, w, h); b.fillStyle = '#f4e6c9'; b.fillRect(0, 0, w, u); b.fillRect(0, h - u, w, u);
  let i = 0; for (let x = 0; x < w * p; x += u * 9, i++) for (let r = 0; r < 4; r++) { b.fillStyle = r === 3 ? '#260d12' : ['#f4b431', '#7fd0dd', '#78cf8f'][i % 3]; const s = [7, 5, 3, 1][r]; b.fillRect(x + (4.5 - s / 2) * u, h / 2 - [.5, 1.5, 2.5, .5][r] * u, s * u, [1, 3, 5, 1][r] * u); }
  if (pulse > .02) { b.fillStyle = `rgba(255,250,225,${pulse * .8})`; b.fillRect(0, 0, w, h); } b.restore();
  const c = fit($('ball')), z = c.canvas.width, f = clamp(G.yarn / G.max, 0, 1), R = z * (.1 + .38 * Math.sqrt(f)), low = f < .25; c.clearRect(0, 0, z, z);
  c.save(); c.translate(z / 2, z / 2); if (drawing) c.rotate(used * .012); if (low && !calm) c.scale(1 + Math.sin(time * 12) * .06, 1 + Math.sin(time * 12) * .06);
  c.fillStyle = low ? '#e2482f' : '#f4e6c9'; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill(); c.clip(); c.strokeStyle = low ? '#7d1722' : '#b98d5a'; c.lineWidth = z * .022;
  for (let k = 0; k < 3; k++) { c.rotate(1.05); for (let j = -2; j <= 2; j++) { c.beginPath(); c.ellipse(j * R * .28, -R * .5, R * .95, R * .55, 0, 0, Math.PI); c.stroke(); } } c.restore();
  $('yn').textContent = Math.ceil(G.yarn / 100); $('yn').style.color = low ? '#ff8a6b' : '';
}
function icon(def, z = 11) { const c = document.createElement('canvas'), m = def.m; c.width = (m[0].length + 2) * 6; c.height = (m.length + 2) * 6; if (m[0].length !== m.length) c.width = c.height = (Math.max(m[0].length, m.length) + 2) * 6; stitch(c.getContext('2d'), m, def, (c.width - m[0].length * 6) / 2, (c.height - m.length * 6) / 2, 6, '#260d12'); return c; }
function drawCharms() {
  const el = $('charms'); el.textContent = ''; const ks = Object.keys(G.ch);
  if (!ks.length) { const s = document.createElement('span'); s.textContent = 'Your charms gather here'; el.append(s); }
  ks.forEach(k => { const b = document.createElement('button'); b.append(icon(CH[k].i)); if (G.ch[k] > 1) { const i = document.createElement('i'); i.textContent = G.ch[k]; b.append(i); } b.setAttribute('aria-label', CH[k].ad); b.onclick = () => tip(`<b>${CH[k].ad}</b><br>${CH[k].tx}`); el.append(b); });
}
let tipT; function tip(h) { $('tip').innerHTML = h; $('tip').hidden = false; clearTimeout(tipT); tipT = setTimeout(() => $('tip').hidden = true, 2800); }
function hint() {
  const t = S.tut === 0 ? 'Draw a loop around the rams' : S.tut === 1 ? 'Fill an order: catch exactly what one of the tags shows'   : S.tut === 2 ? 'Orders knit your ' + gar(S.made).ad + '. Any other loop unravels it' : S.tut === 3 ? 'Fill two orders without letting go: One breath grows your multiplier' : '';
  $('hint').textContent = t; $('hint').hidden = !t || mode === 'title';
}

/* ---------- Kilim ---------- */
const NEAT = ['Restless', 'Patient', 'Windswept', 'Hennaed', 'Lovesick', 'Sleepless', 'Rainy', 'Wandering', 'Wild', 'Moonlit', 'Bountiful', 'Secret', 'Springtime', 'Caravan'];
const kilimName = k => NEAT[k.seed % NEAT.length] + ' ' + KINDS[k.top].ad + ' Kilim';
function drawKilim(cv, woven, lm, rows = ROWS, p = 4) {
  const L = LOOMS[lm], N = Math.max(rows, woven.length), cw = 77, bh = 16, top = 9, ch = top * 2 + N * bh + 3; cv.width = cw * p; cv.height = ch * p; const c = cv.getContext('2d');
  c.clearRect(0, 0, cv.width, cv.height);
  for (let x = 1; x < cw - 1; x += 2) { c.fillStyle = x % 4 === 1 ? '#e9d8b6' : '#cdb68e'; c.fillRect(x * p, ((x * 7) % 3) * p, p, cv.height - (((x * 5) % 3) + ((x * 7) % 3)) * p); }
  const cell = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x * p, y * p, w * p, h * p); };
  const cols = ['#f4e6c9', '#f4b431', '#7fd0dd', '#e2482f', '#78cf8f'];
  const zig = (y, a, b) => { cell(1, y, cw - 2, 3, a); for (let x = 1; x < cw - 1; x++) { const k = (x + 1) % 6, h = k < 3 ? k + 1 : 6 - k; cell(x, y + 3 - Math.min(3, h), 1, Math.min(3, h), b); } };
  if (woven.length) { zig(top - 4, '#260d12', L.l); cell(1, top - 1, cw - 2, 1, '#f4e6c9'); }
  woven.forEach((loops, r) => {
    const y = top + r * bh, gs = [L.g, '#260d12', L.d, '#1f3a6e', L.g, '#6d2a1c'][r % 6]; cell(1, y, cw - 2, bh, gs);
    const s = loops.slice().sort((a, b) => b.s - a.s), ks = s[0] ? s[0].k : [0];
    for (let i = 0; i < 5; i++) { const k = ks[Math.min(i, 4 - i) % ks.length], K = KINDS[k]; stitch(c, K.m, { 1: K.c, 2: K.a }, (4 + i * 14.5 | 0) * p + (i === 0 ? 0 : 0), (y + 1) * p, p, '#150608'); }
    const q = s[1] ? s[1].k : ks; for (let x = 1; x < cw - 1; x++) { const k = q[Math.floor((Math.abs(x - 38)) / 4) % q.length]; const st = Math.abs(x - 38) % 4; cell(x, y + 13 + (st % 2), 1, 1, KINDS[k].c); cell(x, y + 15, 1, 1, cols[r % 5]); }
  });
  if (woven.length >= rows) { zig(top + N * bh, L.l, '#260d12'); }
  // atkı gölgesi
  if (woven.length) { const hh = woven.length * bh + 4; c.fillStyle = '#0000001a'; for (let y = top - 4; y < top + hh - 4; y++) for (let x = 1 + (y & 1); x < cw - 1; x += 2) c.fillRect(x * p, y * p + p * .6, p, p * .4); }
}

/* ---------- Ekranlar ---------- */
function show(id) { for (const s of ['title', 'pick', 'end', 'sheet', 'gar']) $(s).hidden = s !== id; const t = id === 'title'; $('hud').style.visibility = $('foot').style.visibility = t ? 'hidden' : ''; hint(); }
const keepRun = () => { S.run = JSON.parse(JSON.stringify({ ...G, ms: 0, moths: 0, loops: 0, pick: 1 })); save(); };
function rowDone() {
  mode = 'pick'; G.woven.push(G.loops.map(l => ({ k: l.k, s: l.s })).sort((a, b) => b.s - a.s).slice(0, 2)); if (G.ev) G.rer++;
  S.xp++; S.bestRow = Math.max(S.bestRow, G.row); G.left = G.yarn / G.max; if (G.left >= .5) quest('thrift', 1); quest('row', G.row + 1, 1);
  
  if (S.tut > 0) knit((G.loops[G.loops.length - 1].k.find(k => k < 6)) || 0, 1); S.safe = S.lines.length;
  if (G.row === ROWS && !G.endless) { S.won++; finish(true); return; }
  keepRun(); gift2(showPick);
}
/* Biten giysiyi arkadaşına giydir. */
function gift2(next) {
  const i = (G.fin || []).shift(); if (i === undefined) return next();
  show('gar'); drawPal($('gp'), Math.floor(i / 6), i + 1, 10); drawGar($('gg'), i, S.ward[i], 6); const left = 5 - i % 6;
  $('gh').textContent = 'The ' + gar(i).ad + ' fits!'; $('gt').textContent = left ? pal(i).ad + ' is a little warmer. Next up: ' + (gar(i + 1).ad.endsWith('s') ? '' : 'a ') + gar(i + 1).ad + '.' : pal(i).ad + ' is ready for winter! ' + pal(i + 1).ad + ' saw it and wants one too.';
  $('gk').textContent = i < 6 ? 'Reward: ' + gar(i).perk + '.' : 'Reward: 5 stars' + (i < 18 ? ' and 1% more yarn, forever.' : '.'); $('gx').onclick = () => gift2(next); $('gx').focus(); sfx('win');
}
let offer = [], goldI = -1;
function deal(n, rare) {
  const open = openLocks(), ks = G.kinds.slice(0, kindCount(G.row + 1)), R = G.daily ? mulberry(G.seed + G.row * 97 + G.rer * 13 + G.freePicks) : rnd;
  const pool = Object.keys(CH).filter(k => (G.ch[k] || 0) < CH[k].max && (!CH[k].lock || CH[k].lock <= open || G.daily) && (CH[k].kind === undefined || ks.includes(CH[k].kind)));
  const out = []; let boya = 0;
  while (out.length < n && pool.length) {
    const w = pool.map(k => { const c = CH[k]; if (rare && !out.length) return c.r === 2 ? 1 : c.r === 1 ? .05 : 0; if (c.kind !== undefined) return boya ? 0 : .7 + .8 * (G.ch[k] || 0); return [1.5, 1.05, .32][c.r]; });
    let t = R() * w.reduce((a, b) => a + b, 0), i = 0; while (i < w.length - 1 && (t -= w[i]) > 0) i++;
    const k = pool.splice(i, 1)[0]; if (CH[k].kind !== undefined) boya = 1; out.push(k);
  }
  return out;
}
function showPick(re) {
  mode = 'pick'; keepRun(); const free = G.freePicks > 0, bonus = !free && G.left >= .4;
  offer = deal(bonus || G.clutch ? 4 : 3, (!!G.ev || !!G.clutch) && !free); goldI = -1; offer.forEach((k, i) => { if (goldI < 0 && CH[k].max - (G.ch[k] || 0) >= 2 && rnd() < .07) goldI = i; }); if (goldI >= 0) setTimeout(() => sfx('anka'), 350);
  if (!re) { show('pick'); $('pick').scrollTop = 0; drawKilim($('pk'), G.woven, G.loom); }
  $('pkh').textContent = free ? 'Pack your charms' : 'Row ' + G.row + ' woven';
  $('pks').textContent = free ? `${G.freePicks} to choose.` : G.ev ? 'Special row cleared: the first card is rare.' + (bonus ? ' Yarn to spare, so one extra card.' : '') : bonus ? Math.round(G.left * 100) + '% of your yarn left: one extra card.' : 'Finish with 40% of your yarn for an extra card.';
  const el = $('cards'); el.textContent = '';
  offer.forEach((k, i) => { const c = CH[k], b = document.createElement('button'); const gd = i === goldI; b.className = 'card r' + c.r + (gd ? ' gold' : ''); b.style.setProperty('--rc', RC[c.r]); b.style.animationDelay = i * .07 + 's'; const ic = document.createElement('div'); ic.className = 'ic'; ic.append(icon(c.i)); const d = document.createElement('div'), lv = G.ch[k]; d.innerHTML = `<h3>${c.ad}${lv ? ' ' + (lv + 1) : ''}${gd ? ', double' : ''}</h3><p>${c.tx}</p><em>${gd ? 'Golden card, counts twice. ' : ''}${RN[c.r]}${lv ? ', you have ' + lv : ''}</em>`; b.append(ic, d); b.onclick = () => choose(k); el.append(b); });
  const nr = G.row + 1, e = eventOf(nr); $('next').innerHTML = free ? '' : `Next: <b>${e ? EV[e].ad : 'Row ' + nr}</b>, target ${fmt(target(nr) * (e === 'bayram' ? 1.35 : 1))}. ${e ? EV[e].tx : kindCount(nr) > kindCount(nr - 1) ? 'A new motif joins the field: ' + KINDS[G.kinds[kindCount(nr) - 1]].ad + '.' : ''}`;
  $('reroll').textContent = `Redraw cards (${G.rer})`; $('reroll').hidden = !G.rer;
}
function choose(k) {
  if (mode !== 'pick') return; G.ch[k] = (G.ch[k] || 0) + (offer[goldI] === k ? 2 : 1); goldI = -1; sfx('card'); G.ev = null;
  if (G.freePicks > 0 && --G.freePicks > 0) return showPick();
  startRow();
}
function finish(win) {
  mode = 'end'; if (!win) G.loops.length && G.woven.push(G.loops.map(l => ({ k: l.k, s: l.s })).sort((a, b) => b.s - a.s).slice(0, 2));
  const rec = G.total > S.best, done = win ? G.row : G.row - 1; S.best = Math.max(S.best, G.total); S.bestLoop = Math.max(S.bestLoop, G.bestLoop); S.bestRow = Math.max(S.bestRow, done);
  if (G.daily) { if (!S.daily || S.daily.d !== G.daily || S.daily.s < G.total) S.daily = { d: G.daily, s: G.total }; }
  let top = 0; for (let i = 0; i < 6; i++) if (G.cnt[i] > G.cnt[top]) top = i;
  const K = { id: G.seed, seed: Math.abs(G.seed), top, w: G.woven.slice(0, 20), l: G.loom, s: G.total, r: done, win: win || G.endless ? 1 : 0 };
  S.kilims = S.kilims.filter(k => k.id !== K.id || k.w.length > K.w.length + 9).concat(K).sort((a, b) => b.s - a.s).slice(0, 12); S.run = null; save();
  show('end'); $('end').scrollTop = 0; drawKilim($('ek'), G.woven, G.loom);
  $('eh').textContent = win ? 'Kilim complete!' : kilimName(K); const miss = G.target - G.score;
  $('es').textContent = win ? `${kilimName(K)} is in your chest. Keep weaving as long as you can?` : `Unfinished at row ${G.row}, ${fmt(miss)} points short.${miss < G.target * .2 ? ' So close!' : ''}`;
  $('e1').textContent = fmt(G.total); $('e2').textContent = fmt(G.bestLoop); $('e3').textContent = rec ? 'New!' : fmt(S.best);
  const o = openLocks(), was = Math.min(LOCKS.length, Math.floor((G.xp0 === undefined ? S.xp : G.xp0) / XPER)); G.xp0 = S.xp;
  const nl = LOOMS.map((l, i) => i).filter(i => LOOMS[i].ok() && !(S.seen || [0]).includes(i)); S.seen = LOOMS.map((l, i) => i).filter(i => LOOMS[i].ok()); save();
  const fresh = LOCKS.slice(was, o).map(k => CH[k].ad);
  let t = fresh.length ? 'New charm unlocked: ' + fresh.join(', ') + '.' : o < LOCKS.length ? `${XPER - S.xp % XPER} more star${XPER - S.xp % XPER > 1 ? 's' : ''} to open a new charm. Each row is a star, each quest is ${QX}.` : 'Every charm is open.';
  if (nl.length) t += ' New loom: ' + nl.map(i => LOOMS[i].ad).join(', ') + '.';
  $('xpt').textContent = t; $('xpbar').innerHTML = o < LOCKS.length ? Array.from({ length: XPER }, (_, i) => `<i class="${i < (S.xp % XPER || (fresh.length ? XPER : 0)) ? 'on' : ''}"></i>`).join('') : '';
  goal('e'); $('eq').innerHTML = questHTML(); $('er').textContent = rank(); $('endless').hidden = !win; $('again').focus({ preventScroll: true }); if (win) sfx('win');
  if (G.fin && G.fin.length) gift2(() => { show('end'); $('again').focus({ preventScroll: true }); });
}
function title() {
  mode = 'title'; G = null; $('order').hidden = $('knit').hidden = true; S.loom = LOOMS[S.loom] && LOOMS[S.loom].ok() ? S.loom : 0; show('title'); demo();
  goal('w'); const r = S.run; $('cont').hidden = !r; if (r) $('cont').textContent = `Continue: row ${r.row + 1}`; $('go').textContent = r ? 'New kilim' : 'Start weaving';
  const d = today(); $('daily').textContent = S.daily && S.daily.d === d ? 'Daily kilim: ' + fmt(S.daily.s) : 'Daily kilim'; drawLooms();
}
function demo() { G = { loom: S.loom, row: 0, ch: {}, mem: [], ms: [], moths: [], kinds: [0, 1, 2, 3, 4, 5], t: 0, score: 0, shown: 0, target: 1, yarn: 1, max: 1 }; G.row = 9; for (let i = 0; i < 18; i++) addMotif(); G.row = 0; path = []; fx = []; makeGround(); }
function drawLooms(msg) {
  const el = $('looms'); el.textContent = ''; LOOMS.forEach((l, i) => { const b = document.createElement('button'), ok = l.ok(); b.textContent = l.ad; b.style.setProperty('--c', l.l); if (!ok) b.className = 'lock'; b.setAttribute('aria-pressed', i === S.loom); b.onclick = () => { if (!ok) return drawLooms(`The ${l.ad} loom is locked. To open it, ${l.need}.`); S.loom = i; save(); demo(); drawLooms(); tone(i, .3); }; el.append(b); });
  $('loomtx').textContent = msg || LOOMS[S.loom].tx;
}
function goal(z) { const i = S.made, L = S.lines.length, N = need(i); drawPal($(z + 'p'), Math.floor(i / 6), S.made, 6); drawGar($(z + 'g'), i, S.lines, 5); $(z + 'n').textContent = L ? `${gar(i).ad[0].toUpperCase() + gar(i).ad.slice(1)}: ${L} of ${N} rows knitted` : `${pal(i).ad} needs ${gar(i).ad.endsWith('s') ? '' : 'a '}${gar(i).ad}`; $(z + 'b').style.width = L / N * 100 + '%'; $(z + 'd').textContent = `${i % 6} of 6 winter clothes ready. Clearing a row locks your knitting in place.`; }
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
let back2 = 'title', kept = '';
function sheet(from) { back2 = from; show('sheet'); $('sheet').scrollTop = 0; $('quit').hidden = from !== 'play'; $('shx').textContent = from === 'play' ? 'Back to weaving' : 'Close'; }
const rules = `<div class="list">` + KINDS.map((k, i) => `<div><span data-k="${i}"></span><p><b>${k.ad}</b>, worth ${k.v}<br>${k.say}</p></div>`).join('') + `<div><span data-k="m"></span><p><b>Moth</b><br>Cuts your yarn on touch. Loop it to kill it.</p></div></div><p style="max-width:44em;margin-bottom:22px"><b>Match</b>: all the same. <b>Medley</b>: all different. Both multiply by the number caught. A <b>Tangle</b> does not multiply. Two <b>orders</b> are always waiting. Fill one for at least triple score, extra yarn and a new row on your knitting. A streak pays more. Loop anything else and the loop scores a quarter, your streak ends and a knitted row unravels; your next order mends it. One motif too many is only an <b>Almost</b>: no order, no punishment. Clearing a row adds a knitted row and locks your work so far. Let go and the loop closes itself; cross your own yarn without letting go to knot a loop and grow your <b>One breath</b> bonus. Good loops fill the gold bar under your score. When it is full, the <b>Golden Thread</b> takes over: free yarn, double score and no punishment.</p>`;
function rulesSheet(h, from) { $('shc').innerHTML = `<h2 style="font-size:40px">${h}</h2>` + rules; $('shc').querySelectorAll('[data-k]').forEach(s => { const k = s.dataset.k; s.append(k === 'm' ? icon(CH.kelebek.i) : icon({ m: KINDS[k].m, 1: KINDS[k].c, 2: KINDS[k].a })); }); sheet(from); }
function pause() { if (mode !== 'play') return; if (drawing) up(); if (mode !== 'play') return; mode = 'pause'; rulesSheet('Paused', 'play'); }

$('go').onclick = () => { audio(); newRun(S.loom); };
$('cont').onclick = () => { audio(); G = JSON.parse(JSON.stringify(S.run)); if (!G.pick) return startRow(); mode = 'pick'; gift2(showPick); };
$('daily').onclick = () => { audio(); const d = today(), open = LOOMS.map((l, i) => i); newRun(open[+d.replace(/-/g, '') % 3], d); };
$('how').onclick = () => rulesSheet('Motifs', 'title');
$('box').onclick = () => {
  $('shc').innerHTML = `<h2 style="font-size:40px">Chest</h2><p style="color:var(--dim)">${S.kilims.length ? 'Your 12 most valuable kilims live here.' : 'Empty for now. Every kilim you weave is kept here, made of the motifs you caught.'}</p><div id="chest"></div><h2 style="font-size:32px;margin-top:26px">Wardrobe</h2><p style="color:var(--dim)">${S.made ? 'Every garment takes its colours from the orders you filled.' : 'Fill orders to knit your first scarf.'}</p><div id="wardrobe"></div><h2 style="font-size:32px;margin-top:26px">Charms</h2><p style="color:var(--dim)">${openLocks()} of ${LOCKS.length} hidden charms open.</p><div class="list"></div>`;
  S.ward.forEach((l, i) => { const c = document.createElement('canvas'); drawGar(c, i, l, 6); c.title = pal(i).ad + ', ' + gar(i).ad; $('wardrobe').append(c); });
  S.kilims.forEach(k => { const d = document.createElement('div'), c = document.createElement('canvas'), p = document.createElement('p'); c.className = 'kil'; drawKilim(c, k.w, k.l, ROWS, 2); p.innerHTML = `<b>${kilimName(k)}</b><br>${fmt(k.s)} points, ${k.r} rows`; d.append(c, p); $('chest').append(d); });
  const L = $('shc').querySelector('.list'), o = openLocks(); Object.keys(CH).filter(k => CH[k].kind === undefined).forEach(k => { const c = CH[k], shut = c.lock > o, d = document.createElement('div'), p = document.createElement('p'), ic = icon(shut ? { m: c.i.m, 1: '#4a2220', 2: '#4a2220', 3: '#4a2220' } : c.i); p.innerHTML = shut ? '<b>Locked</b><br>' + (c.lock * XPER - S.xp) + ' stars to go' : `<b>${c.ad}</b><br>${c.tx}`; d.append(ic, p); L.append(d); });
  sheet('title');
};
$('shx').onclick = () => { if (back2 === 'play') { show(null); mode = 'play';  last = performance.now(); } else show('title'); };
$('quit').onclick = () => { finish(false); };
$('again').onclick = () => { newRun(G.daily ? S.loom : G.loom, null); };
$('home').onclick = title;
$('endless').onclick = () => { G.endless = true; showPick(); };
$('reroll').onclick = () => { if (G.rer > 0) { G.rer--; sfx('card'); showPick(true); } };
$('pau').onclick = pause;
$('snd').onclick = () => { S.mute = S.mute ? 0 : 1; save(); sndLabel(); audio(); };
const sndLabel = () => { $('snd').textContent = S.mute ? 'Sound off' : 'Sound on'; if (master) master.gain.value = S.mute ? 0 : .8; };
document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(); if (AC) AC.suspend(); } else if (AC) AC.resume(); });
addEventListener('keydown', e => { if (e.key === 'Escape' || e.key === 'p') mode === 'pause' ? $('shx').click() : pause(); if (mode === 'pick' && !$('pick').hidden && offer[+e.key - 1]) choose(offer[+e.key - 1]); if (e.key === 'm') $('snd').click(); });

const at = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * dpr / sc, (e.clientY - b.top) * dpr / sc]; };
let pid = null;
cv.addEventListener('pointerdown', e => { if (pid !== null || e.button) return; e.preventDefault(); audio(); $('tip').hidden = true; pid = e.pointerId; try { cv.setPointerCapture(pid); } catch { } down(...at(e)); });
cv.addEventListener('pointermove', e => { if (pid !== null && e.pointerId !== pid) return; const l = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (l.length ? l : [e]).forEach(q => move(...at(q))); });
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, e => { if (e.pointerId === pid) { pid = null; up(); } });

/* ---------- Ses: tel (Karplus-Strong), Hicaz dizisi, 9/8 aksak ---------- */
let AC = null, master, pluckB, noiseB; const HIC = [0, 1, 4, 5, 7, 8, 10, 12, 13, 16, 17, 19, 20, 22, 24];
function audio() {
  if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
  try {
    AC = new (window.AudioContext || window.webkitAudioContext)(); master = AC.createGain(); const cp = AC.createDynamicsCompressor(); master.connect(cp); cp.connect(AC.destination);
    const sr = AC.sampleRate, N = Math.round(sr / 146.8), b = AC.createBuffer(1, sr * 1.6, sr), d = b.getChannelData(0), z = new Float32Array(N); for (let i = 0; i < N; i++) z[i] = rnd() * 2 - 1;
    for (let i = 0, p = 0; i < d.length; i++) { const n = (p + 1) % N; d[i] = z[p]; z[p] = (z[p] * .55 + z[n] * .45) * .9965; p = n; } pluckB = b;
    noiseB = AC.createBuffer(1, sr * .3, sr); const q = noiseB.getChannelData(0); for (let i = 0; i < q.length; i++) q[i] = rnd() * 2 - 1;
    sndLabel(); nextT = AC.currentTime + .2; setInterval(music, 90);
  } catch { AC = null; }
}
function pluck(st, vol, t = 0) { if (!AC || S.mute) return; const s = AC.createBufferSource(), a = AC.createGain(); s.buffer = pluckB; s.playbackRate.value = Math.pow(2, st / 12); a.gain.value = vol; s.connect(a); a.connect(master); s.start(Math.max(AC.currentTime, t || 0)); }
const tone = (i, v) => pluck(HIC[clamp(i, 0, 14)] + 12, v);
function hit(f, q, vol, t, d) { if (!AC || S.mute) return; const s = AC.createBufferSource(), b = AC.createBiquadFilter(), a = AC.createGain(); s.buffer = noiseB; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; a.gain.setValueAtTime(vol, t); a.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(b); b.connect(a); a.connect(master); s.start(t); s.stop(t + d); }
function boom(f, vol, t, d = .2) { if (!AC || S.mute) return; const o = AC.createOscillator(), a = AC.createGain(); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * .45, t + d); a.gain.setValueAtTime(vol, t); a.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(a); a.connect(master); o.start(t); o.stop(t + d); }
function chord(n, chain, good) { if (!AC) return; const t = AC.currentTime; boom(130, .5, t); for (let i = 0; i < Math.min(8, n); i++) pluck(HIC[clamp(chain + i * (good ? 2 : 1), 0, 14)] + 12, .42, t + .07 * i); if (good && n > 2) hit(5200, 2, .12, t + .3, .25); }
function sfx(k) {
  if (!AC) return; const t = AC.currentTime;
  if (k === 'puff') hit(900, 1, .4, t, .15); if (k === 'snip') { hit(4200, 4, .8, t, .06); hit(3000, 4, .7, t + .07, .08); boom(90, .4, t); }
  if (k === 'card') [0, 4, 7].forEach((s, i) => pluck(s + 12, .35, t + i * .06)); if (k === 'win') [0, 2, 4, 7, 9, 11, 14].forEach((s, i) => pluck(HIC[s] + 12, .42, t + i * .085));
  if (k === 'bad') { boom(150, .6, t, .35); pluck(-11, .4, t); pluck(-10, .4, t + .02); hit(700, 1, .3, t, .2); } if (k === 'fever') { boom(70, .8, t, .6); [0, 4, 7, 9, 11, 14].forEach((s, i) => { pluck(HIC[s] + 12, .4, t + i * .05); pluck(HIC[s] + 24, .2, t + i * .05); }); hit(6000, 1, .3, t + .1, .5); } if (k === 'lose') [7, 5, 4, 1, 0].forEach((s, i) => pluck(s, .4, t + i * .16)); if (k === 'anka') [14, 12, 14, 11, 14].forEach((s, i) => pluck(HIC[s] + 24, .2, t + i * .09));
}
let nextT = 0, beat = 0, mel = 4, phrase = [];
function music() {
  if (!AC || AC.state !== 'running') return; if (nextT < AC.currentTime) nextT = AC.currentTime + .05;
  while (nextT < AC.currentTime + .25) {
    const b = beat % 9, bar = (beat / 9 | 0), play = mode === 'play' || mode === 'rowdone', heat = play && G ? clamp(G.score / G.target, 0, 1) : 0, low = play && G && G.yarn < G.max * .25, v = play ? 1 : .55;
    if (b === 0) { boom(105, .3 * v, nextT, .22); pluck(-12, .2 * v, nextT); } if (b === 4 && play) boom(95, .2, nextT, .16); if ((b === 2 || b === 6 || b === 8) && (play || b === 6)) hit(2300, 3, .16 * v, nextT, .06); const fv = play && G && G.fever; if (fv) { hit(b % 2 ? 6500 : 1900, 2, .13, nextT, .05); if (b % 3 === 0) boom(120, .35, nextT, .15); } if (heat > .4 && b % 2) hit(6500, 2, .06, nextT, .04); if (low) hit(1500, 6, .16, nextT, .04);
    if (bar % 4 === 0 && b === 0) phrase = []; let n; const slot = beat % 18;
    if (bar % 4 < 2) { if ([0, 2, 4, 6].includes(b) ? rnd() < .8 : rnd() < .22) { mel = clamp(mel + ((rnd() * 5 | 0) - 2), 0, 9); n = mel; } phrase[slot] = n; } else n = phrase[slot];
    if (n !== undefined) pluck(HIC[n] + (bar % 8 > 3 || fv ? 12 : 0), (fv ? .22 : .13) * v, nextT);
    nextT += fv ? .145 : low ? .165 : .188 - heat * .012; beat++;
  }
}

/* ---------- Logo ---------- */
function logo() {
  const F = { I: ['.11.', '.11.', '....', '1111', '.11.', '.11.', '.11.', '.11.', '.11.', '1111'], L: ['......', '......', '......', '11....', '11....', '11....', '11....', '11....', '11..11', '111111'], M: ['.......', '.......', '.......', '11...11', '111.111', '1111111', '11.1.11', '11...11', '11...11', '11...11'], E: ['......', '......', '......', '111111', '11..11', '11....', '1111..', '11....', '11..11', '111111'], K: ['.......', '.......', '.......', '11...11', '11..11.', '11.11..', '1111...', '11.11..', '11..11.', '11...11'] };
  const c = $('lg'), p = 14, wd = [...'ILMEK'].reduce((s, k) => s + F[k][0].length + 2, 0); c.width = (wd + 1) * p; c.height = 13 * p; const x = c.getContext('2d'); let X = 1; const cl = ['#f7b733', '#f6e7c6', '#7fd0dd', '#f6e7c6', '#78cf8f'];
  [...'ILMEK'].forEach((k, i) => { x.fillStyle = '#0004'; stitch(x, F[k], { 1: '#00000059' }, X * p, 1.9 * p, p); stitch(x, F[k], { 1: cl[i] }, X * p, p, p, '#260d12'); X += F[k][0].length + 2; });
}

/* ---------- Döngü ---------- */
let last = performance.now();
function frame(t) { requestAnimationFrame(frame); if (mode === 'title' && S.made % 6 < 4 && !calm) drawPal($('wp'), Math.floor(S.made / 6), S.made, 6, t / 1000); const dt = Math.min(.034, (t - last) / 1000); last = t; if (mode !== 'pause' && mode !== 'pick' && mode !== 'end') { step(dt); draw(); meters(); } }
const ro = new ResizeObserver(() => { resize(); draw(); }); ro.observe($('field'));
sndLabel(); logo(); resize(); title(); requestAnimationFrame(frame);
}
