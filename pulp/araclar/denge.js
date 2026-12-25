// Botla denge ölçümü: node araclar/denge.js [oyun sayısı] [kalıcı güçler: 0 yok, 1 hepsi]
require('../kaynak/engine.js');
const G = Pulp, N = +process.argv[2] || 20, perm = process.argv[3] === '1' ? { hp: 2, pow: 5, luck: 3, head: 2 } : {};
function oyna() {
  const S = G.newGame({ W: 940, H: 680, ball: 'iron', perm, shuffle: true }); let n = 0;
  for (let i = 0; i < (perm.head || 0); i++) G.take(S, G.cards(S)[0]);
  while (!S.over && S.t < 420) {
    if (n++ % 10 === 0) { // tehlikeden kaç, ortaya yakın dur, en yakın çekirdeğe yönel
      let ax = (S.W / 2 - S.hx) / S.W * 1.6, ay = (S.H / 2 - S.hy) / S.H * 1.6;
      for (const e of S.en) { const x = S.hx - e.x, y = S.hy - e.y, d = Math.max(20, Math.hypot(x, y) - e.r); if (d < 170 && e.k !== 'gold') { const w = 4000 / (d * d); ax += x / d * w; ay += y / d * w; } }
      for (const s of S.shots) { const x = S.hx - s.x, y = S.hy - s.y, d = Math.hypot(x, y); if (d < 120) { ax += x / d; ay += y / d; } }
      let t = S.items[0], b = 1e9; if (!t) for (const s of S.seeds) { const d = Math.hypot(s.x - S.hx, s.y - S.hy); if (d < b) { b = d; t = s; } }
      if (t) { const d = Math.hypot(t.x - S.hx, t.y - S.hy) || 1; ax += (t.x - S.hx) / d * .7; ay += (t.y - S.hy) / d * .7; }
      const a = Math.atan2(ay, ax) + Math.sin(S.t * 5) * .5; S.tx = S.hx + Math.cos(a) * 60; S.ty = S.hy + Math.sin(a) * 60;
    }
    G.step(S, 1 / 60); for (const e of S.ev) if (e.e === 'item' && e.k === 'gift') G.gift(S); S.ev.length = 0;
    while (S.pend) { S.pend--; const c = G.cards(S); if (c.length) G.take(S, c[Math.random() * c.length | 0]); }
  }
  return { t: S.t, w: S.won, p: G.payout(S) };
}
const r = Array.from({ length: N }, oyna), orta = f => r.map(f).sort((a, b) => a - b)[N >> 1];
console.log(`${N} oyun, kazanma %${Math.round(100 * r.filter(x => x.w).length / N)}, ortanca süre ${Math.round(orta(x => x.t))} sn, ortanca şeker ${orta(x => x.p)}`);
