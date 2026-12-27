// Pulp! game loop, drawing, input, menus and saved progress.
/* AUDIT LOG
   Decisions below stand unless new evidence contradicts them. (criterion, old -> new, why)
   2026-12-25, audit 1 (287 bot runs: 87 skilled, 100 random, 17 with all shop powers, 83 for hit fairness; plus browser tests)
   - Stability FAILED (1 of 3): closing the page mid-run lost its sugar, best score and kills -> the open run is saved on hide and banked at next load.
   - Stability, same audit: boss loot opened after death if the ant died within 0.15 s of the pickup -> loot only opens while alive.
   - Passed, leave alone: juice, hook, agency, tension-release, reward surprise, flow, goal gradient, restart.
   - Shop powers raise the win rate, but reward gaps are unchanged and every run still ends: not a flow failure.
   2026-12-25, player report "far too hard to die" (new evidence, overrides the flow pass above)
   - Flow/tension: a better-dodging bot won 69% fresh, 100% with all shop powers -> now 18% and 72%.
     Cause: slow fruit, 4 hearts, long mercy time, frequent hearts. First 30 s keep the old speed.
   2026-12-26, game-feel pass. Paired A/B, same 400 seeds; guard: median run within 10%, wins within 25% of old
   (median 118 s, 73 wins). Single 100-run samples swing 99-149 s on their own: do not trust them.
   Weakest three: clutch, combo escalation, tension-release.
   - Clutch (last heart -> healed or Frenzy before death, 37%): c1 bar fills 2x at 1 heart 47% but weaker than c3 on
     guard (+9% time); c2 knockback 48%, REJECTED (+13% time); c3 bar jumps to 70% 45%, +2% time, KEPT.
   - Frenzy release (share of screen cleared in 0.5 s, 19%): d1 small shock 34%; d2 push only 7%, REJECTED;
     d3 screen-wide shock 64% but timed combo breaks +37%; d4 longer combo timer, no effect; d5 d3 + combo
     frozen during Frenzy, KEPT (64%, combo breaks below old; final median 129 s, +9.5%, 71 wins).
   - Sound/visual (bots cannot judge these, only that they fire): pitch no longer stops at combo 25, chime per
     multiplier step, combo-lost sting, last-heart pulse and heartbeat, Frenzy-ready throb, Frenzy-end sweep.
   2026-12-27, free hand from the player ("cut what is useless, add what is needed"). Same 400 seeds, before -> after.
   - CUT: big centre banners 15.4 -> 8.2 per minute (small combo praise, Surrounded, repeated pear hint).
   - CUT: level-up menus at 30-60 s 10.1 -> 8.5 per minute, by a steeper early level curve.
   - ADDED: bowling, a knocked fruit damages what it hits. Unlimited: 800 hits/min and median 166 s, REJECTED; only
     hard knocks count (v >= 230) and the level curve pays for it.
   - ADDED: Spice 1-5, opens by beating Durian. Bot with all shop powers wins 35% / 13% / 13% at 0 / 2 / 5 (60 runs each),
     median 184 / 131 / 83 s. Hidden until the first win.
   - ADDED: the old record shows on the HUD within reach, then "New best!".
   - Difficulty: median 129 -> 110 s, wins 71 -> 61, first deaths (p10) 52 s unchanged. Harder curve f1 (92 s) and
     softer g1, g2 (126, 127 s) REJECTED. */
(function () {
'use strict';
const G = window.Pulp, A = window.Art, Snd = window.Snd, $ = i => document.getElementById(i), TAU = Math.PI * 2, hyp = Math.hypot, INK = A.INK, R = Math.random;
const cv = $('c'), c = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, FN = '"Lilita One",Nunito,sans-serif';
const KEY = 'pulp.v1', sv = Object.assign({ sugar: 0, best: 0, bestT: 0, runs: 0, kills: 0, balls: ['iron'], ball: 'iron', perm: {}, done: {}, found: {}, mute: false, wins: 0, spice: 0, hot: 0 }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })());
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(sv)); } catch (e) {} };
Snd.set(!sv.mute);

const M = [ // [text, stat, goal, sugar]
  ['Smash 100 fruit in one run', 'kills', 100, 30], ['Reach a 25 combo', 'best', 25, 30], ['Trigger a Frenzy', 'fzN', 1, 30], ['Beat a boss', 'bosses', 1, 40], ['Survive 1:30', 't', 90, 40], ['Catch a golden pear', 'golds', 1, 50],
  ['Reach level 10', 'lvl', 10, 50], ['Reach a 75 combo', 'best', 75, 50], ['Smash 1,000 fruit in total', 'all', 1000, 60], ['Beat 2 bosses in one run', 'bosses', 2, 80], ['Discover a fusion', 'fused', 1, 100], ['Smash 600 fruit in one run', 'kills', 600, 80],
  ['Survive 3:00', 't', 180, 100], ['Reach a 200 combo', 'best', 200, 100], ['Catch 3 golden pears in one run', 'golds', 3, 120], ['Beat 3 bosses in one run', 'bosses', 3, 120], ['Trigger 6 Frenzies in one run', 'fzN', 6, 120], ['Reach level 20', 'lvl', 20, 150],
  ['Beat Durian the Terrible', 'bosses', 4, 300], ['Get 2 fusions in one run', 'fused', 2, 200], ['Smash 10,000 fruit in total', 'all', 10000, 250], ['Reach a 500 combo', 'best', 500, 250], ['Survive 5:00', 't', 300, 300], ['Smash 3,000 fruit in one run', 'kills', 3000, 300], ['Get 3 fusions in one run', 'fused', 3, 400], ['Reach a 1,000 combo', 'best', 1000, 500]];
let act = [];
const stat = k => k === 'all' ? sv.kills + (mode !== 'title' && !banked ? S.kills : 0) : S[k];
const pickM = () => { act = M.map((m, i) => i).filter(i => !sv.done[i]).slice(0, 3); };

const bg = $('bg');
let quality = 1, vw, vh, dpr, sc, S, mode = 'title', banked = true, splat, sx2, sres, ts = 1, acc = 0, hold = 0, shake = 0, T = 0, tq = [], shownScore = 0, fadeT = 0, flash = 0, ending = 0, dirX = 1;
let parts = [], nums = [], rays = [], trail = [], words = [], comboPop = 0, last = {};
function resize() {
  const ow = S && S.W, oh = S && S.H; vw = innerWidth; vh = innerHeight; sc = Math.sqrt(vw * vh / 640000); sharpen();
  // the juice-stained tablecloth is its own layer, so it is not copied again every frame
  const W = vw / sc, H = vh / sc; let old = null; if (splat && S) { old = document.createElement('canvas'); old.width = bg.width; old.height = bg.height; old.getContext('2d').drawImage(bg, 0, 0); }
  sres = sc * Math.min(1.5, devicePixelRatio || 1); splat = bg; bg.width = W * sres; bg.height = H * sres; sx2 = bg.getContext('2d'); sx2.scale(sres, sres); A.cloth(sx2, W, H); if (old) sx2.drawImage(old, 0, 0, W, H);
  if (S) { S.W = W; S.H = H; const fx = W / ow, fy = H / oh; for (const l of [S.en, S.seeds, S.items, S.balls, S.fires]) for (const o of l) { o.x *= fx; o.y *= fy; } S.hx *= fx; S.hy *= fy; S.tx = S.hx; S.ty = S.hy; }
}
addEventListener('resize', resize);
function sharpen() { dpr = Math.max(1, Math.min(2, devicePixelRatio || 1) * quality); cv.width = vw * dpr; cv.height = vh * dpr; A.setRes(Math.max(1, sc * dpr)); }
// if the device cannot hold 60 fps while playing, trade a little sharpness for speed (never back up, to avoid flicker)
let spent = 0, frames = 0;
function watch(ms) { if (ms > 250) return; spent += ms; if (++frames < 90) return; if (spent / frames > 19 && quality > .5 && dpr > 1) { quality -= .25; sharpen(); } spent = 0; frames = 0; }
const icons = (el, f, w, d) => A.icon(el, f, w, d);
const show = id => { if (id) { $('low').hidden = true; delete last.low; } for (const x of ['title', 'level', 'gift', 'pause', 'over', 'shop']) $(x).hidden = x !== id; if (id) $(id).scrollTop = 0; cv.classList.toggle('play', !id); };
const fmt = n => Math.round(n).toLocaleString('en-US'), clock = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');

function fresh(o) { S = G.newGame(Object.assign({ W: vw / sc, H: vh / sc, ball: sv.ball, perm: sv.perm, spice: sv.spice }, o)); parts = []; nums = []; rays = []; trail = []; words = []; acc = 0; hold = 0; ts = 1; shake = 0; shownScore = 0; flash = 0; ending = 0; last = {}; A.cloth(sx2, S.W, S.H); }
function start() {
  Snd.init(); pickM(); tgift = 0; fresh({ tut: !sv.taught, shuffle: sv.runs > 0 }); mode = 'play'; banked = false; $('toast').hidden = false; keys = {}; touch = null; show(null); $('hud').hidden = false; Snd.play(true); hud();
  if (!S.tut) word('Go!', 90, '#ffd21f');
  S.pend += sv.perm.head || 0; // Head start upgrades open right away
}
function title() { mode = 'title'; fresh({ ball: ['disco', 'sun', 'iron'][R() * 3 | 0], perm: { hp: 90 }, spice: 0 }); for (const k of ['size', 'spit', 'rope']) G.take(S, k); S.t = 40; S.bossI = 9; S.goldT = 1e9; $('hud').hidden = true; Snd.play(false); $('shopb').textContent = 'Shop'; mute(); spice(); show('title'); }

// ---- words and effects ----
function word(t, s, col, y) { if (words.length > 1) words.shift(); words.push({ t, s, col, a: 0, y: y || S.H * .3 }); }
function burst(x, y, n, col, v) { if (calm) n = n / 3 | 0; for (let i = 0; i < n && parts.length < 240; i++) { const a = R() * TAU, q = v * (.3 + R()); parts.push({ x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q, r: 3 + R() * 7, a: 0, l: .25 + R() * .4, col }); } }
const PRAISE = [[100, 'Fruit salad!'], [200, 'Total pulp!'], [350, 'Jam session!'], [500, 'Unpeelable!'], [750, 'Vitamin overload!'], [1000, 'Fruit extinction!']];
function toast(t) { tq.push(t); if (tq.length === 1) nextT(); }
function nextT() { const d = document.createElement('div'); d.textContent = tq[0]; $('toast').append(d); setTimeout(() => { d.remove(); tq.shift(); if (tq.length) nextT(); }, 2100); }
function events() {
  const q = mode === 'title', sfx = q ? null : Snd; let sh = 0;
  for (const e of S.ev) switch (e.e) {
    case 'hit': if (e.by === 'ball') { burst(e.x, e.y, 3, '#fff', 160); if (sfx) sfx.hit(); sh = Math.max(sh, e.crit ? 4 : 1.2); if (e.big && !calm) hold = Math.max(hold, .025); }
      if (!q && e.crit && nums.length < 12) nums.push({ x: e.x + (R() - .5) * 26, y: e.y - 24, t: 'BONK ' + Math.round(e.d * 10), s: 34, col: '#ffd21f', a: 0 }); break;
    case 'kill': { A.splat(sx2, e.x, e.y, e.r * (e.boss ? 2 : 1.15), e.c, R() < .4); if (e.boss) for (let i = 0; i < 7; i++) A.splat(sx2, e.x + (R() - .5) * 330, e.y + (R() - .5) * 330, 45 + R() * 40, e.c, 1); burst(e.x, e.y, e.boss ? 70 : 8, e.c, e.boss ? 560 : 250); if (sfx) sfx.kill(e.combo, e.r > 26); sh = Math.max(sh, e.boss ? 20 : e.r / 11); comboPop = 1; if (e.r > 24 && !calm) hold = Math.max(hold, .03);
      if (q) break; for (const [n, w] of PRAISE) if (e.combo === n) word(w, 66, '#ffd21f'); if (e.combo % 10 === 0 && e.combo <= 190 && T - (last.tierT || -1) > .35) { last.tierT = T; const x = 1 + e.combo / 10; Snd.tier(x); comboPop = 3; nums.push({ x: e.x, y: e.y - 36, t: 'x' + x + '!', s: 34 + x, col: '#ff5b2a', a: 0 }); } if (e.k === 'gold') { nums.push({ x: e.x, y: e.y - 30, t: '+15 sugar', s: 38, col: '#ffd21f', a: 0 }); Snd.gold(); burst(e.x, e.y, 40, '#ffd21f', 400); }
      if (e.boss) { word(e.boss + ' pulped!', 54, '#fff'); if (!calm) ts = .15; } break; }
    case 'zap': rays.push({ x: e.x, y: e.y, x1: e.x1, y1: e.y1, a: 0 }); if (sfx) sfx.zap(); break;
    case 'boom': parts.push({ x: e.x, y: e.y, vx: 0, vy: 0, r: e.r, a: 0, l: .28, col: e.by === 'stomp' ? '#fff' : '#ff8a1f', ring: 1 }); sh = Math.max(sh, 4); if (sfx) sfx.boom(); break;
    case 'bowl': if (sfx) sfx.bowl(e.n); parts.push({ x: e.x, y: e.y, vx: 0, vy: 0, r: 24 + Math.min(e.n, 6) * 5, a: 0, l: .16, col: '#fff', ring: 1 }); if (!q && e.n === 8 && S.t - (last.strike || -9) > 8) { last.strike = S.t; nums.push({ x: e.x, y: e.y - 30, t: 'STRIKE!', s: 46, col: '#5fe0c4', a: 0 }); sh = Math.max(sh, 7); } break;
    case 'block': burst(e.x, e.y, 4, '#fff', 180); break;
    case 'seed': if (sfx) sfx.seed(); break;
    case 'ouch': if (sfx) sfx.ouch(); sh = 16; flash = 1; if (!calm) ts = .25; if (!q && S.hp === 1) { word('LAST HEART!', 70, '#ff3b5c'); if (!calm) ts = .12; } break;
    case 'comboend': if (q) break; Snd.lost(); nums.push({ x: S.hx, y: S.hy - 44, t: e.n + ' combo lost', s: 28, col: '#fff', a: 0 }); break;
    case 'fzend': if (q) break; Snd.calm(); break;
    case 'dead': if (q) break; ending = .001; Snd.dead(); Snd.play(false); burst(S.hx, S.hy, 30, '#d8452f', 330); break;
    case 'level': if (sfx) sfx.level(); burst(S.hx, S.hy, 24, '#5fe0c4', 340); break;
    case 'frenzy': if (q) break; word('FRENZY!', 100, '#ff5b2a'); Snd.frenzy(); sh = 12; break;
    case 'boss': if (q) break; word(G.FRUIT[e.k].boss + '!', 62, '#ff3b5c'); Snd.boss(); sh = 8; break;
    case 'gold': if (!q) { if (!sv.pear) { sv.pear = 1; word('Golden pear! Catch it!', 40, '#ffd21f', S.H * .2); } Snd.gold(); } break;
    case 'won': if (q) break; sv.wins++; if (S.spice >= sv.hot && sv.hot < HOT) { sv.hot++; toast(`Spice ${sv.hot} unlocked!`); } store(); Snd.win(); setTimeout(() => word('Picnic saved!', 84, '#ffd21f'), 900); toast('Endless mode: how long can you last?'); break;
    case 'item': if (e.k === 'gift') { if (!q) tgift = .15; } else if (sfx) { sfx.gold(); word(e.k === 'heart' ? '+1 heart' : 'Seed magnet!', 44, '#fff'); } break;
    case 'tutdone': sv.taught = 1; store(); word('Here they come!', 62, '#ffd21f'); S.intro = 0; break;
  }
  S.ev.length = 0; if (!calm) shake = Math.max(shake, Math.min(sh, 20));
}
let tgift = 0;
const HOT = 5; if (sv.wins && !sv.hot) sv.hot = 1; // earlier winners start with the first spice level open
function spice() { const e = $('spice'); e.hidden = !sv.hot; if (!sv.hot) return; $('spt').textContent = sv.spice ? `Spice ${sv.spice}: tougher fruit, +${sv.spice * 25}% sugar` : 'Spice: off'; $('spm').disabled = !sv.spice; $('spp').disabled = sv.spice >= sv.hot; }
for (const [i, d] of [['spm', -1], ['spp', 1]]) $(i).onclick = () => { sv.spice = Math.max(0, Math.min(sv.hot, sv.spice + d)); store(); Snd.init(); Snd.tap(); spice(); };
function missions() { for (const i of act) if (!sv.done[i] && stat(M[i][1]) >= M[i][2]) { sv.done[i] = 1; sv.sugar += M[i][3]; store(); toast(`Mission done! +${M[i][3]} sugar`); Snd.gold(); } }

// ---- input ----
let keys = {}, touch = null;
cv.addEventListener('pointerdown', e => { Snd.init(); if (e.pointerType === 'mouse') { if (mode === 'play') mouse(e); return; } if (!touch) { touch = { id: e.pointerId, x: e.clientX, y: e.clientY }; S.tx = S.hx; S.ty = S.hy; try { cv.setPointerCapture(e.pointerId); } catch (x) {} } });
const mouse = e => { S.tx = e.clientX / sc; S.ty = e.clientY / sc; };
addEventListener('pointermove', e => { if (mode !== 'play') return; if (e.pointerType === 'mouse') return mouse(e); if (!touch || e.pointerId !== touch.id) return; const k = 1.35 / sc; S.tx = Math.max(0, Math.min(S.W, S.tx + (e.clientX - touch.x) * k)); S.ty = Math.max(0, Math.min(S.H, S.ty + (e.clientY - touch.y) * k)); const dx = S.tx - S.hx, dy = S.ty - S.hy, d = hyp(dx, dy); if (d > 150) { S.tx = S.hx + dx / d * 150; S.ty = S.hy + dy / d * 150; } touch.x = e.clientX; touch.y = e.clientY; });
const lift = e => { if (touch && e.pointerId === touch.id) { touch = null; if (mode === 'play') { S.tx = S.hx; S.ty = S.hy; } } };
addEventListener('pointerup', lift); addEventListener('pointercancel', lift); cv.addEventListener('contextmenu', e => e.preventDefault());
const KM = { ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1] };
addEventListener('keydown', e => {
  if (KM[e.code]) { keys[e.code] = 1; if (mode === 'play') e.preventDefault(); }
  if (e.code === 'Escape' || e.code === 'KeyP') { if (mode === 'play') pause(); else if (mode === 'pause') resume(); }
  if (mode === 'level' && /^Digit[1-3]$/.test(e.code)) { const b = $('level').querySelectorAll('.card')[+e.code[5] - 1]; if (b) b.click(); }
  if (e.code === 'Space' && !e.repeat && document.activeElement.tagName !== 'BUTTON') { if (mode === 'title' && !$('title').hidden || mode === 'over' && !$('over').hidden) { e.preventDefault(); start(); } }
});
addEventListener('keyup', e => { if (KM[e.code]) { delete keys[e.code]; if (mode === 'play') { S.tx = S.hx; S.ty = S.hy; } } });

// ---- menus ----
function card(k, i, extra) {
  const u = G.UP[k], b = document.createElement('button'), n = S.up[k] || 0; b.className = 'card ' + (u.need ? 'fuse' : u.rare ? 'rare' : ''); b.style.animationDelay = i * .07 + 's';
  b.innerHTML = `<canvas></canvas><h3>${u.n}</h3><span class="lv">${u.need ? 'Fusion!' : extra ? 'Level ' + n : n ? `Level ${n + 1}` : u.rare ? 'Rare' : 'New'}</span><p>${u.d}${extra || u.need ? '' : mate(k)}</p>`; icons(b.firstChild, A.ICON[k], vw <= 640 ? 72 : 92); return b;
}
// tells the player when a card works towards a fusion they already hold half of
function mate(k) { for (const f in G.UP) { const n = G.UP[f].need; if (!n || !n[k] || S.up[f] || (S.up[k] || 0) >= n[k]) continue; const o = Object.keys(n).find(x => x !== k); if (S.up[o]) return `<br><b class="fu">Fuses with ${G.UP[o].n}</b>`; } return ''; }
function found(k) { if (G.UP[k].need && !sv.found[k]) { sv.found[k] = 1; store(); toast('New fusion: ' + G.UP[k].n + '!'); } }
function fusions(el) { // recipes are visible, results stay hidden until discovered
  const F = Object.keys(G.UP).filter(k => G.UP[k].need); el.innerHTML = '';
  for (const k of F) { const u = G.UP[k], ok = sv.found[k], P = Object.entries(u.need), d = document.createElement('div'); d.className = 'fus'; d.innerHTML = `<canvas></canvas><i>+</i><canvas></canvas><i>=</i><canvas></canvas><span><b>${ok ? u.n : '???'}</b><br>${P.map(([p, n]) => G.UP[p].n + (n > 1 ? ' ' + n : '')).join(' + ')}</span>`; const c3 = d.querySelectorAll('canvas'); P.forEach(([p], i) => icons(c3[i], A.ICON[p], 34)); icons(c3[2], A.ICON[k], 44, !ok); el.append(d); }
}
function levelUp(loot) {
  const cs = G.cards(S); if (!loot) S.pend--; $('level').querySelector('h2').textContent = loot ? 'Boss loot! Pick one' : 'Level up!'; if (!cs.length) { S.score += 5000; S.hp = Math.min(S.maxHp, S.hp + 1); word('+5,000', 60, '#ffd21f'); return; }
  mode = 'level'; const box = $('level').querySelector('.cards'); box.innerHTML = ''; const t0 = performance.now(); let got = 0;
  cs.forEach((k, i) => { const b = card(k, i); b.onclick = () => { if (got || performance.now() - t0 < 330) return; got = 1; G.take(S, k); found(k); Snd.pick(); burst(S.hx, S.hy, 26, '#ffd21f', 330); if (G.UP[k].need) { word(G.UP[k].n + '!', 80, '#ffd21f'); Snd.frenzy(); } back(); }; box.append(b); });
  show('level');
}
function gift() {
  const size = G.giftSize(); if (size === 1) return levelUp(true); mode = 'gift'; const got = G.gift(S, size); got.forEach(found); const box = $('gift').querySelector('.cards'); box.innerHTML = ''; $('gift').querySelector('h2').textContent = got.length >= 5 ? 'Jackpot! Five upgrades!' : got.length >= 3 ? 'Triple loot!' : 'Boss loot!';
  if (!got.length) { S.score += 10000; return back(); } $('gok').style.visibility = 'hidden'; got.forEach((k, i) => setTimeout(() => { const b = card(k, 0, 1); b.tabIndex = -1; box.append(b); Snd.gift(i); if (i === got.length - 1) $('gok').style.visibility = ''; }, 200 + i * 330)); show('gift');
}
function back() { mode = 'play'; S.tx = S.hx; S.ty = S.hy; touch = null; S.inv = Math.max(S.inv, .7); show(null); }
$('gok').onclick = () => { Snd.tap(); back(); };
const mis = (el, ids) => { el.innerHTML = ids.map(i => { const m = M[i], v = Math.min(m[2], Math.floor(stat(m[1]))), d = sv.done[i]; return `<div class="${d ? 'dn' : ''}"><i style="transform:scaleX(${d ? 1 : v / m[2]})"></i><span>${m[0]}</span><span>${d ? 'Done!' : '+' + m[3] + ' sugar'}</span></div>`; }).join(''); };
function pause() { mode = 'pause'; mis($('pause').querySelector('.mis'), act); fusions($('pause').querySelector('.fuses')); Snd.play(false); mute(); show('pause'); }
function resume() { if (mode !== 'pause') return; Snd.play(true); Snd.tap(); back(); }
$('pz').onclick = () => mode === 'play' && pause(); $('res').onclick = resume; $('quit').onclick = () => { mode = 'play'; S.over = 'quit'; finish(); };
// an unfinished run survives a closed page: stashed on hide, banked on the next load
function stash() { if (!banked) { sv.open = { pay: G.payout(S), kills: S.kills, score: S.score, t: S.t }; store(); } }
if (sv.open) { const o = sv.open; sv.sugar += o.pay; sv.kills += o.kills; sv.runs++; sv.best = Math.max(sv.best, o.score); sv.bestT = Math.max(sv.bestT, o.t); delete sv.open; store(); }
addEventListener('pagehide', stash);
document.addEventListener('visibilitychange', () => { if (document.hidden) { stash(); if (mode === 'play' && !S.over) pause(); } });
function finish() {
  mode = 'over'; Snd.play(false); missions(); $('toast').hidden = true; $('hud').hidden = true; const pay = G.payout(S), rec = S.score > sv.best; sv.sugar += pay; const all0 = sv.kills; sv.kills += S.kills; banked = true; delete sv.open; sv.runs++; const old = sv.best; if (rec) sv.best = S.score; sv.bestT = Math.max(sv.bestT, S.t); if (!S.tut) sv.taught = 1; store();
  const o = $('over'); o.querySelector('h2').textContent = S.won ? 'Picnic saved!' : rec && old ? 'New best!' : ['Out of ant!', 'Squashed!', 'Fruit 1, ant 0', 'Jammed!'][R() * 4 | 0];
  const bo = S.over === 'dead' && S.boss && S.en.find(e => e.id === S.boss); $('why').hidden = S.over !== 'dead' || !S.by; if (S.by) { $('why').innerHTML = `<canvas></canvas><span><b>Squashed by ${G.NAME[S.by]}</b>${bo ? `<br>${G.FRUIT[bo.k].boss} had ${Math.max(1, Math.ceil(bo.hp / bo.max * 100))}% health left` : ''}</span>`; icons($('why').firstChild, A.ART[S.by], 48); }
  $('bestl').textContent = rec && old ? `Old best: ${fmt(old)}` : `Best: ${fmt(sv.best)}`; o.querySelector('.st').innerHTML = `<div><b>${clock(S.t)}</b>survived</div><div><b>${fmt(S.kills)}</b>smashed</div><div><b>${fmt(S.best)}</b>top combo</div><div><b>+${pay}</b>sugar</div>`;
  mis(o.querySelector('.mis'), act); $('shop2').textContent = 'Shop'; $('menu').hidden = !sv.hot; unlock(); show('over');
  const t0 = performance.now(), tick = () => { const k = Math.min(1, (performance.now() - t0) / 800), e = 1 - (1 - k) ** 3; $('big').textContent = fmt(S.score * e); if (mode !== 'over') return; if (k < 1) { Snd.count(k); requestAnimationFrame(tick); } else if (rec && old) Snd.win(); }; tick();
}
function unlock() { const k = Object.keys(G.BALLS).find(b => !sv.balls.includes(b)), u = $('over').querySelector('.unl'); if (!k) { u.innerHTML = ''; return; } const b = G.BALLS[k], ready = sv.sugar >= b.cost; u.innerHTML = `<canvas></canvas><div><b class="f">${ready ? b.n + ' is ready in the shop!' : 'Next: ' + b.n}</b><br>${fmt(Math.min(sv.sugar, b.cost))} / ${fmt(b.cost)} sugar<div class="barr"><i style="transform:scaleX(${Math.min(1, sv.sugar / b.cost)})"></i></div></div>`; icons(u.firstChild, A.BALL[k], 66, !ready); }
$('play').onclick = $('again').onclick = start; $('menu').onclick = () => { Snd.tap(); title(); };
let from = 'title';
function shop() {
  $('wallet').innerHTML = `<canvas></canvas>${fmt(sv.sugar)} sugar`; icons($('wallet').firstChild, A.ICON.sugar, 34); fusions($('shop').querySelector('.fuses')); $('fcount').textContent = `Fusions found: ${Object.keys(sv.found).length} of 4`; const [a, b] = $('shop').querySelectorAll('.grid'); a.innerHTML = b.innerHTML = '';
  for (const [k, o] of Object.entries(G.BALLS)) { const own = sv.balls.includes(k), on = sv.ball === k, e = item(o.n, o.d, on ? 'Equipped' : own ? 'Tap to use' : fmt(o.cost) + ' sugar', A.BALL[k], on, !own && sv.sugar < o.cost); e.onclick = () => { if (!own) { sv.sugar -= o.cost; sv.balls.push(k); Snd.win(); } else Snd.pick(); sv.ball = k; store(); shop(); }; a.append(e); }
  for (const [k, o] of Object.entries(G.PERM)) { const n = sv.perm[k] || 0, cost = o.cost[n], e = item(o.n, o.d + `, ${n} of ${o.cost.length}`, cost ? fmt(cost) + ' sugar' : 'Maxed out', A.ICON[k], 0, !cost || sv.sugar < cost); e.onclick = () => { sv.sugar -= cost; sv.perm[k] = n + 1; Snd.level(); store(); shop(); }; b.append(e); }
}
function item(n, d, p, f, on, off) { const e = document.createElement('button'); e.className = 'it' + (on ? ' on' : ''); e.disabled = off; e.innerHTML = `<canvas></canvas><span><h3>${n}</h3>${d}<br><b>${p}</b></span>`; icons(e.firstChild, f, 60, 0); if (off) e.style.color = '#7b6070'; return e; }
const openShop = f => () => { from = f; Snd.init(); Snd.tap(); shop(); show('shop'); $('shop').scrollTop = 0; };
$('shopb').onclick = openShop('title'); $('shop2').onclick = openShop('over'); $('back').onclick = () => { Snd.tap(); if (from === 'over') unlock(); show(from); };
function mute() { document.querySelectorAll('.mute').forEach(b => { b.textContent = sv.mute ? 'Sound: off' : 'Sound: on'; b.onclick = () => { sv.mute = !sv.mute; Snd.init(); Snd.set(!sv.mute); store(); mute(); }; }); }

// ---- HUD ----
function hud() {
  const put = (k, v, f) => { if (last[k] !== v) { last[k] = v; f(v); } };
  put('hp', S.hp + '/' + S.maxHp, () => { const h = $('hp'); h.innerHTML = ''; for (let i = 0; i < S.maxHp; i++) { const x = document.createElement('canvas'); if (i >= S.hp) x.className = 'off'; h.append(x); icons(x, A.heart, vw < 640 ? 26 : 32); } });
  put('xp', (S.xp / S.need).toFixed(3), v => $('xp').firstChild.style.transform = `scaleX(${v})`); put('lv', S.lvl, v => $('xp').lastChild.textContent = 'Level ' + v); put('t', clock(S.t), v => $('clock').textContent = v);
  shownScore += (S.score - shownScore) * .2; if (S.score - shownScore < 1) shownScore = S.score; put('sc', fmt(shownScore), v => $('score').textContent = v);
  // chase the old record: it shows up once within reach and turns gold when beaten
  if (sv.best >= 500) { const st = S.score > sv.best ? 2 : S.score > sv.best * .4 ? 1 : 0; put('rec', st, v => { $('chase').textContent = v === 1 ? 'Best ' + fmt(sv.best) : v === 2 ? 'New best!' : ''; $('score').classList.toggle('rec', v === 2); if (v === 2) { word('New best!', 76, '#ffd21f'); Snd.win(); } }); } else put('rec', 0, () => { $('chase').textContent = ''; $('score').classList.remove('rec'); });
  put('cb', S.combo > 4 ? S.combo : 0, v => $('combo').innerHTML = v ? `${v}<small>combo x${Math.min(20, 1 + Math.floor(v / 10))}</small>` : ''); put('cs', (1 + comboPop * .18).toFixed(2), v => $('combo').style.transform = `scale(${v})`);
  put('fz', S.fzT > 0 ? (S.fzT / 6).toFixed(2) : (S.fz / S.fzNeed).toFixed(2), v => $('fz').querySelector('i').style.transform = `scaleX(${v})`);
  // one heart left: red pulse and heartbeat. Frenzy nearly full: the bar throbs and ticks higher
  put('low', S.hp === 1 && !S.over, v => $('low').hidden = !v); if (S.hp === 1 && !S.over && S.t - (last.beat || 0) > .9) { last.beat = S.t; Snd.thump(); }
  const near = S.fzT > 0 ? 0 : S.fz / S.fzNeed; put('rdy', near >= .7, v => $('fz').classList.toggle('ready', v)); if (near >= .7) put('tick', S.fz, () => { if (S.fz % 3 === 0) Snd.ready((near - .7) / .3); });
  const b = S.boss && S.en.find(e => e.id === S.boss); put('bv', !!b, v => $('bossb').hidden = !v); if (b) { put('bn', b.k, k => $('bossb').firstChild.textContent = G.FRUIT[k].boss); put('bh', Math.max(0, b.hp / b.max).toFixed(3), v => $('bossb').querySelector('i').style.transform = `scaleX(${v})`); }
}

// ---- drawing ----
const blob = (x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
function txt(t, x, y, s, col, lw) { c.font = `${s}px ${FN}`; c.textAlign = 'center'; c.lineJoin = 'round'; c.lineWidth = lw || s * .24; c.strokeStyle = INK; c.strokeText(t, x, y); c.fillStyle = col; c.fillText(t, x, y); }
function draw(dt) {
  const k = sc * dpr, ox = shake ? (R() - .5) * shake : 0, oy = shake ? (R() - .5) * shake : 0; c.setTransform(k, 0, 0, k, ox * k, oy * k); c.globalAlpha = 1;
  c.clearRect(-30, -30, S.W + 60, S.H + 60); const fz = S.fzT > 0; if (fz) { c.fillStyle = `rgba(255,120,30,${.17 + .07 * Math.sin(T * 14)})`; c.fillRect(0, 0, S.W, S.H); }
  if (S.up.stomp) { const q = S.stompT / 4; c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 4; c.beginPath(); c.arc(S.hx, S.hy, 26, -1.57, -1.57 + TAU * q); c.stroke(); }
  for (const f of S.fires) { const a = Math.min(1, f.t * 2.4); c.globalAlpha = a * .32; blob(f.x, f.y, f.r * (.6 + a * .4), '#ff6a1f'); c.globalAlpha = a * .5; blob(f.x, f.y - 3, f.r * .42 * a, '#ffd21f'); } c.globalAlpha = 1;
  // seeds
  c.fillStyle = INK; c.beginPath(); for (const s of S.seeds) { const r = s.v > 1.5 ? 8.5 : 6.5; c.moveTo(s.x + r, s.y); c.arc(s.x, s.y, r, 0, TAU); } c.fill(); c.fillStyle = '#5fe0c4'; c.beginPath(); for (const s of S.seeds) { const r = s.v > 1.5 ? 5.8 : 4; c.moveTo(s.x + r, s.y); c.arc(s.x, s.y, r, 0, TAU); } c.fill();
  for (const i of S.items) { const y = i.y + Math.sin(T * 5) * 5; blob(i.x + 2, i.y + 26, 18, 'rgba(59,20,40,.2)'); c.save(); c.translate(i.x, y); const s = i.k === 'gift' ? 1.1 + Math.sin(T * 8) * .06 : .75; c.scale(s, s); if (i.k === 'gift') { c.save(); c.rotate(T); c.fillStyle = 'rgba(255,210,31,.6)'; for (let j = 0; j < 8; j++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 62, j * .785, j * .785 + .36); c.fill(); } c.restore(); } A.ICON[i.k](c); c.restore(); }
  // fruit
  c.fillStyle = 'rgba(59,20,40,.2)'; c.beginPath(); for (const e of S.en) { c.moveTo(e.x + e.r, e.y + e.r * .75); c.ellipse(e.x, e.y + e.r * .8, e.r * .95, e.r * .4, 0, 0, TAU); } c.fill();
  for (const e of S.en) {
    const F = G.FRUIT[e.k], sp = A.spr(e.k, F.r, e.flash > 0 ? 1 : e.ice > 0 ? 2 : 0); let wob = e.still > 0 || e.ice > 0 ? 0 : Math.sin(e.t * 9 + e.id) * .13, sx = 1, sy = 1 + (e.still > 0 || e.ice > 0 ? 0 : Math.abs(Math.sin(e.t * 9 + e.id)) * .07), jx = 0;
    if (e.st === 1) { jx = (R() - .5) * 7; sx = 1.15; sy = .85; if (e.ax != null) { c.strokeStyle = 'rgba(255,59,92,.5)'; c.lineWidth = e.r * 1.1; c.lineCap = 'round'; c.beginPath(); c.moveTo(e.x, e.y); c.lineTo(e.x + e.ax * 200, e.y + e.ay * 200); c.stroke(); } } if (e.k === 'chili' && Math.sin(T * 18) > 0) sx = sy = 1.08;
    if (e.still > 0 && !S.tut) { const q = Math.max(0, 1 - e.still / .9); sx *= .3 + q * .7; sy *= .3 + q * .7; }
    if (e.k === 'gold') { c.save(); c.translate(e.x, e.y); c.rotate(T * 2); c.fillStyle = 'rgba(255,210,31,.55)'; for (let j = 0; j < 8; j++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 48, j * .785, j * .785 + .36); c.fill(); } c.restore(); }
    c.save(); c.translate(e.x + jx, e.y); c.rotate(wob); c.scale(sx, sy); c.drawImage(sp, -sp.w / 2, -sp.w * 58 / 112, sp.w, sp.w); c.restore();
  }
  for (const s of S.shots) { c.save(); c.translate(s.x, s.y); c.rotate(s.a); c.fillStyle = INK; c.beginPath(); c.moveTo(19, 0); c.lineTo(-11, -11); c.lineTo(-11, 11); c.fill(); c.fillStyle = '#ff4f9a'; c.beginPath(); c.moveTo(12, 0); c.lineTo(-7, -6); c.lineTo(-7, 6); c.fill(); c.restore(); }
  for (const s of S.spits) blob(s.x, s.y, 5, '#5a3019');
  // chain, ant, balls
  const br = G.ballR(S), kind = sv.ball && mode !== 'title' ? sv.ball : Object.keys(G.BALLS).find(b => G.BALLS[b] === S.B);
  for (const b of S.balls) { trail.push({ x: b.x, y: b.y, r: br, a: 0, f: fz || S.up.meteor }); const dx = b.x - S.hx, dy = b.y - S.hy, d = hyp(dx, dy), n = Math.max(3, Math.round(d / 13)); c.fillStyle = INK; c.beginPath(); for (let i = 1; i < n; i++) { const q = i / n; c.moveTo(S.hx + dx * q + 6, S.hy + dy * q); c.arc(S.hx + dx * q, S.hy + dy * q, 6, 0, TAU); } c.fill(); c.fillStyle = '#c4c9e0'; c.beginPath(); for (let i = 1; i < n; i++) { const q = i / n; c.moveTo(S.hx + dx * q + 3, S.hy + dy * q); c.arc(S.hx + dx * q, S.hy + dy * q, 3, 0, TAU); } c.fill(); }
  trail = trail.filter(t => (t.a += dt) < .16); for (const t of trail) { c.globalAlpha = .3 * (1 - t.a / .16); blob(t.x, t.y, t.r * (1 - t.a * 3), t.f ? '#ff6a1f' : '#fff'); } c.globalAlpha = 1;
  if (S.up.hole) for (const b of S.balls) { c.strokeStyle = 'rgba(122,59,209,.5)'; c.lineWidth = 5; for (let i = 0; i < 3; i++) { const q = 1 - (T * 1.3 + i / 3) % 1; c.globalAlpha = 1 - q; c.beginPath(); c.arc(b.x, b.y, br + q * 170, 0, TAU); c.stroke(); } c.globalAlpha = 1; }
  if (!ending || ending < .1) { blob(S.hx, S.hy + 20, 17, 'rgba(59,20,40,.22)'); if (Math.abs(S.vx) > 25) dirX = S.vx < 0 ? -1 : 1; if (!(S.inv > 0 && Math.sin(T * 40) > .3) || fz) { c.save(); c.translate(S.hx, S.hy - 2); if (fz) c.scale(1.2, 1.2); A.ant(c, T, hyp(S.vx, S.vy) > 25, dirX, S.inv > 1 && S.inv < 1.7); c.restore(); } }
  for (const b of S.balls) { blob(b.x + 4, b.y + br * .85, br * .8, 'rgba(59,20,40,.2)'); const s = A.spr('$' + (kind || 'iron'), 30); c.save(); c.translate(b.x, b.y); c.scale(br / 30, br / 30); c.rotate(T * 5 * (b.i % 2 ? -1 : 1)); c.drawImage(s, -s.w / 2, -s.w * 58 / 112, s.w, s.w); c.restore(); }
  // sparks
  rays = rays.filter(r => (r.a += dt) < .13); c.lineJoin = 'round'; for (const r of rays) { const p = [[r.x, r.y]]; for (let i = 1; i < 5; i++) p.push([r.x + (r.x1 - r.x) * i / 5 + (R() - .5) * 26, r.y + (r.y1 - r.y) * i / 5 + (R() - .5) * 26]); p.push([r.x1, r.y1]); for (const [w, s] of [[9, '#1f7ae0'], [4, '#fff']]) { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); } }
  parts = parts.filter(p => (p.a += dt) < p.l); for (const p of parts) { const q = p.a / p.l; if (p.ring) { c.globalAlpha = (1 - q) * .55; blob(p.x, p.y, p.r * Math.sqrt(q), p.col); c.globalAlpha = 1 - q; c.strokeStyle = '#fff'; c.lineWidth = 9 * (1 - q); c.beginPath(); c.arc(p.x, p.y, p.r * Math.sqrt(q), 0, TAU); c.stroke(); c.globalAlpha = 1; continue; } p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .95; p.vy *= .95; blob(p.x, p.y, p.r * (1 - q), p.col); }
  nums = nums.filter(n => (n.a += dt) < .65); for (const n of nums) txt(n.t, n.x, n.y - Math.sqrt(n.a) * 42, n.s * Math.min(1, .5 + n.a * 9) * (n.a > .5 ? (.65 - n.a) / .15 : 1), n.col);
  if (S.tut && mode === 'play') { const q = (T % 1.8) / 1.8, fine = matchMedia('(pointer:fine)').matches; txt(fine ? 'Move your mouse' : 'Drag anywhere', S.W / 2, S.H * .2, 54, '#fff'); txt('Smash the berries with the ball', S.W / 2, S.H * .2 + 42, 29, '#ffd21f'); if (!fine && !touch) { const x = S.W / 2 + Math.sin(q * TAU) * 100, y = S.H * .78; c.globalAlpha = .35; blob(x, y, 38, INK); c.globalAlpha = 1; blob(x, y, 24, '#fff'); } }
  words = words.filter(w => (w.a += dt) < 1.25); words.forEach((w, i) => { const s = w.a < .12 ? .4 + w.a / .12 * .8 : w.a < .2 ? 1.2 - (w.a - .12) * 2.5 : 1, o = w.a > 1 ? (1.25 - w.a) / .25 : 1; c.font = `${w.s}px ${FN}`; const wd = c.measureText(w.t).width, z = w.s * Math.min(1, S.W * .9 / wd); c.globalAlpha = o; c.save(); c.translate(S.W / 2, w.y + i * 70); c.rotate(-.04); c.scale(s, s); txt(w.t, 0, 0, z, w.col); c.restore(); c.globalAlpha = 1; });
  if (flash > 0) { c.fillStyle = `rgba(255,40,70,${flash * .4})`; c.fillRect(-30, -30, S.W + 60, S.H + 60); flash -= dt * 3; }
}

// ---- loop ----
let prev = performance.now(), due = 0;
function frame(now) {
  requestAnimationFrame(frame); if (now < due - 3) return; due = Math.max(due + 1000 / 60, now + 8); // at most 60 frames a second
  const ms = now - prev, dt = Math.min(.05, ms / 1000); prev = now; if (!S || document.hidden) return; T += dt; Snd.band();
  const run = mode === 'play' || mode === 'title' || mode === 'over' && 0;
  if (run) {
    const kx = Object.keys(keys).reduce((a, k) => [a[0] + KM[k][0], a[1] + KM[k][1]], [0, 0]); if (mode === 'play' && (kx[0] || kx[1])) { const d = hyp(kx[0], kx[1]); S.tx = S.hx + kx[0] / d * 130; S.ty = S.hy + kx[1] / d * 130; }
    if (mode === 'title') { S.tx = S.W * (.5 + .36 * Math.sin(T * 1.3)); S.ty = S.H * (.5 + .16 * Math.sin(T * 2.1)); S.inv = 9; S.t = Math.min(S.t, 60); if (S.pend) S.pend = 0; }
    ts += (1 - ts) * Math.min(1, dt * 3); if (hold > 0) hold -= dt; else acc += dt * ts;
    let n = 0; while (acc >= 1 / 60 - .004 && n++ < 4) { /* the slack absorbs frame jitter: one step per frame */ acc -= 1 / 60; if (!S.over) { G.step(S, 1 / 60); if (S.ev.length) events(); } } if (acc > 1 / 60) acc = 0;
    comboPop = Math.max(0, comboPop - dt * 8); shake = shake > .4 ? shake * Math.pow(.004, dt) : 0; if ((fadeT += dt) > .6) { fadeT = 0; sx2.globalAlpha = .035; A.cloth(sx2, S.W, S.H); sx2.globalAlpha = 1; }
    if (mode === 'play') {
      watch(ms); hud(); Snd.heat(Math.min(1, S.t / 150 + (S.boss ? .35 : 0) + (S.fzT > 0 ? .6 : 0) + S.combo / 300)); missions();
      if (S.over && (ending += dt) > 1.1) { finish(); } else if (!S.over && S.pend > 0 && !S.tut) levelUp(); else if (!S.over && tgift > 0 && (tgift -= dt) <= 0) { tgift = 0; gift(); }
    }
  }
  draw(run ? dt : 0);
}
resize(); title(); requestAnimationFrame(frame); if (document.fonts && document.fonts.load) document.fonts.load('40px "Lilita One"').catch(() => {});
})();
