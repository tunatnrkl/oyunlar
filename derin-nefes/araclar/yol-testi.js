// Her bölgeden yüzeye (ve kapılardan geçerek) yüzülebiliyor mu? Takılan yer var mı?
const G = require('./yukle.js'), { GW, GH, M } = G; const D = G.dunyaKur();
const O = new G.Oyun(D, null, () => {}); O.S.don = [12, 12, 12, 12, 12, 12]; O.S.bekci = 31;
for (let i = 0; i < GW * GH; i++) if (D.mal[i] === M.SERT || D.mal[i] === M.KAPI) { D.yog[i] = 0; D.mal[i] = 0; } O.yolKur();
O.canli = []; D.baca = []; const kare = (x, y) => (y | 0) * GW + (x | 0); const R = G.rastgele(5); const U = D.U;
const gorus = (x, y, a, b) => { const l = Math.hypot(a - x, b - y), dx = (a - x) / l, dy = (b - y) / l; for (let t = .3; t < l; t += .3) { const px = x + dx * t, py = y + dy * t; if (G.yogAt(D, px - dy * .45, py + dx * .45) > .5 || G.yogAt(D, px + dy * .45, py - dx * .45) > .5) return false; } return true; };
let tk = {}, n = 0, tops = 0, topu = 0;
for (let d = 0; d < 260; d++) {
  let x, y; do { x = 3 + R() * (GW - 6) | 0; y = 5 + R() * 608 | 0; } while (!D.er[kare(x, y)] || D.yog[kare(x, y)] > 90 || U[kare(x, y)] > 1e8);
  const K = O.K; O.olu = null; O.S.can = 280; K.x = x + .5; K.y = y + .5; K.vx = K.vy = 0; K.mod = 'yuz'; let em = 1e9, son = 0, t = 0; n++;
  while (K.mod === 'yuz' && t < 400) {
    O.S.hava = 300; O.S.can = 280; O.S.isi = 1; let i = kare(K.x, K.y), e = 1e9, j = i; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (U[i + a + b * GW] < e) { e = U[i + a + b * GW]; j = i + a + b * GW; }
    if (K.y < 1.5) break; let h; for (let q = 0; q < 9; q++) { const a = j % GW + .5, b = (j / GW | 0) + .5; if (q < 2 || gorus(K.x, K.y, a, b)) h = [a, b]; else break; let k = j; for (const o of [1, -1, GW, -GW, GW + 1, GW - 1, -GW + 1, -GW - 1]) if (U[j + o] < U[k]) k = j + o; j = k; }
    const l = Math.hypot(h[0] - K.x, h[1] - K.y) || 1; O.adim(1 / 30, { x: (h[0] - K.x) / l, y: (h[1] - K.y) / l, m: 1 }); t += 1 / 30;
    if (e < em - .3) { em = e; son = t; } if (t - son > 5) { const k = `${K.x.toFixed(0)},${K.y.toFixed(0)}`; tk[k] = (tk[k] || 0) + 1; break; }
  } tops += t; topu += U[kare(x, y)];
}
console.log('deneme', n, 'takılan', Object.values(tk).reduce((a, b) => a + b, 0), tk, 'ort hız', (topu / tops).toFixed(1), 'en yüksek', O.enHiz());
const [a, b] = Object.keys(tk).length ? Object.entries(tk).sort((a, b) => b[1] - a[1])[0][0].split(',').map(Number) : []; if (a) for (let y = b - 6; y < b + 7; y++) console.log(y, Array.from({ length: 21 }, (_, k) => { const i = y * GW + a - 10 + k; return D.yog[i] > 127 ? '#' : D.yog[i] > 90 ? '+' : k === 10 && y === b ? 'X' : '.'; }).join(''));
