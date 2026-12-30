// Dağ sınaması: 8 dağın bütün bölümlerinde, her tohumda zirveye, molalara, mağaralara ve bütün noktalara sert kaya kırmadan ulaşılabiliyor mu?
const K = require('../kaynak/kural.js'), V = require('../kaynak/veri.js');
const n = +process.argv[2] || 3; let kotu = 0, say = 0;
for (let d = 1; d <= V.DAG.length; d++) {
  const D = V.DAG[d - 1], top = {}, tip = {}; let acik = 0, boy = 0;
  for (let b = 0; b < D.bolum; b++) for (let s = 1; s <= n; s++) {
    say++; const o = K.uret(s * 977 + d * 31 + b, d, {}, b), g = new Uint8Array(K.N), q = [20]; g[20] = 1; boy = K.TEPE;
    for (const m of o.nesne) if (m.t === 'cikis') { const i = K.ix(m.x, m.y); g[i] = 1; q.push(i); }
    for (let a = 0; a < q.length; a++) { const i = q[a], x = i % K.EN, y = i / K.EN | 0; for (let k = 0; k < 4; k++) { const X = x + K.DX[k], Y = y + K.DY[k]; if (X < 0 || Y < 0 || X >= K.EN || Y >= K.BOY) continue; const j = K.ix(X, Y), t = o.T[j]; if (g[j] || [K.SERT, K.DUV, K.HAVA].includes(t)) continue; g[j] = 1; q.push(j); } }
    for (const m of o.nesne) { tip[m.t] = (tip[m.t] || 0) + 1 / n / D.bolum; if (!g[K.ix(m.x, m.y)]) { kotu++; console.log('ulaşılamıyor', d, b, s, m); } }
    for (let i = 0; i < K.N; i++) { if (o.O[i]) { top[o.O[i]] = (top[o.O[i]] || 0) + 1 / n / D.bolum; if (o.O[i] > 15 && !g[i]) { kotu++; console.log('dağ taşı kapalı', d, b, s, i); } } if (!o.T[i]) acik++; }
  }
  console.log(`${d}. ${D.ad}: ${D.taban}–${D.taban + D.satir} m, ${D.bolum} bölüm × ${boy}, açık ${(acik / n / D.bolum / K.EN / boy * 100).toFixed(0)}%, ${Object.entries(tip).map(([a, b]) => a + ' ' + b.toFixed(1)).join(', ')} | ${Object.entries(top).map(([k, a]) => V.TAS[k].ad + ':' + Math.round(a)).join(' ')}`);
}
console.log(kotu ? 'KÖTÜ ' + kotu : `${say} bölümün hepsi bitirilebilir`); process.exit(kotu ? 1 : 0);
