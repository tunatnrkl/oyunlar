// Dağ sınaması: her tohumda zirveye, eserlere ve bütün noktalara sert kaya kırmadan ulaşılabiliyor mu?
const K = require('../kaynak/kural.js'), V = require('../kaynak/veri.js');
const n = +process.argv[2] || 40; let kotu = 0; const say = Array.from({ length: 12 }, () => ({}));
for (let s = 1; s <= n; s++) {
  const o = K.uret(s * 977), g = new Uint8Array(K.N), q = [20]; g[20] = 1;
  for (let a = 0; a < q.length; a++) { const i = q[a], x = i % K.EN, y = i / K.EN | 0; for (let k = 0; k < 4; k++) { const X = x + K.DX[k], Y = y + K.DY[k]; if (X < 0 || Y < 0 || X >= K.EN || Y >= K.BOY) continue; const j = K.ix(X, Y), t = o.T[j]; if (g[j] || [K.SERT, K.DUV, K.HAVA].includes(t)) continue; g[j] = 1; q.push(j); } }
  for (const m of o.nesne) if (!g[K.ix(m.x, m.y)]) { kotu++; console.log('ulaşılamıyor', s, m); }
  for (let i = 0; i < K.N; i++) if (o.O[i]) { const z = K.bolge(i / K.EN | 0); say[z][o.O[i]] = (say[z][o.O[i]] || 0) + 1 / n; }
  if (s === 1) { let c = Array(12).fill(0); for (let i = 0; i < K.N; i++) if (!o.T[i]) c[K.bolge(i / K.EN | 0)]++; console.log('açık kare oranı', c.map(q => (q / 48).toFixed(0)).join(' ')); }
}
const top = {}; say.forEach((b, z) => { for (const k in b) top[k] = (top[k] || 0) + b[k]; });
console.log('dağ başına taş', Object.entries(top).map(([k, a]) => V.TAS[k].ad + ':' + Math.round(a)).join(' '));
console.log(kotu ? 'KÖTÜ ' + kotu : `${n} dağın hepsi bitirilebilir`); process.exit(kotu ? 1 : 0);
