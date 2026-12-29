// Dağ sınaması: 8 dağın her birinde, her tohumda zirveye, eserlere ve bütün noktalara sert kaya kırmadan ulaşılabiliyor mu?
const K = require('../kaynak/kural.js'), V = require('../kaynak/veri.js');
const n = +process.argv[2] || 15; let kotu = 0;
for (let d = 1; d <= V.DAG.length; d++) {
  const top = {}, tip = {}; let acik = 0;
  for (let s = 1; s <= n; s++) {
    const o = K.uret(s * 977 + d, d), g = new Uint8Array(K.N), q = [20]; g[20] = 1;
    for (let a = 0; a < q.length; a++) { const i = q[a], x = i % K.EN, y = i / K.EN | 0; for (let k = 0; k < 4; k++) { const X = x + K.DX[k], Y = y + K.DY[k]; if (X < 0 || Y < 0 || X >= K.EN || Y >= K.TEPE) continue; const j = K.ix(X, Y), t = o.T[j]; if (g[j] || [K.SERT, K.DUV, K.HAVA].includes(t)) continue; g[j] = 1; q.push(j); } }
    for (const m of o.nesne) { tip[m.t] = (tip[m.t] || 0) + 1 / n; if (!g[K.ix(m.x, m.y)]) { kotu++; console.log('ulaşılamıyor', d, s, m); } }
    for (let i = 0; i < K.N; i++) { if (o.O[i]) top[o.O[i]] = (top[o.O[i]] || 0) + 1 / n; if (!o.T[i]) acik++; }
  }
  console.log(`${d}. ${V.DAG[d - 1].ad}: ${K.metre(0)}–${K.metre(K.TEPE)} m, açık ${(acik / n / K.EN / K.TEPE * 100).toFixed(0)}%, ${Object.entries(tip).map(([a, b]) => a + ' ' + b.toFixed(0)).join(', ')} | ${Object.entries(top).map(([k, a]) => V.TAS[k].ad + ':' + Math.round(a)).join(' ')}`);
}
console.log(kotu ? 'KÖTÜ ' + kotu : `${n * 8} dağın hepsi bitirilebilir`); process.exit(kotu ? 1 : 0);
