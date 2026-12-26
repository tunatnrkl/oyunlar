// Denge ölçümü: node araclar/bot.js [el sayısı]. Kuralları index.html içinden okur.
const fs = require('fs'), path = require('path');
const m = fs.readFileSync(process.env.KURAL || path.join(__dirname, '../index.html'), 'utf8');
const K = new Function(m.slice(m.indexOf('/* ===== CONFIG'), m.indexOf('/* ===== KURAL SONU')) +
  ';return {CONFIG,KURAL,IFADE,dosyaYaz,varsay,coz,enSuclanan,zar,tam,zorluk}')();
const EL = +process.argv[2] || 100, EN = 60;
const orta = (a, q = .5) => a.slice().sort((x, y) => x - y)[Math.floor((a.length - 1) * q)];
const sec = (r, L) => L[K.tam(r, L.length)];
const an = (d, L, f) => { const p = d.kisi.map((_, i) => L.includes(i) ? f(i) : -1e9), e = Math.max(...p); return L.filter(i => p[i] === e); };
const adi = (d, i) => d.kisi.filter(x => x.soz.a === i || x.soz.b === i).length;
// Her insan hatası: tek bir sözü yanlış değerlendirme olasılığı p
const akil = p => (d, L, r) => {
  const uy = L.filter(c => { const T = K.varsay(d, c)[0].map(x => K.zar(r) < p ? !x : x); return K.KURAL[d.kural].f(c, T); });
  return sec(r, uy.length ? uy : L);
};
const BOT = {
  'rastgele': (d, L, r) => sec(r, L),
  'en çok suçlanan': (d, L, r) => { const e = K.enSuclanan(d); return L.includes(e) ? e : sec(r, L); },
  'adı en çok geçen': (d, L, r) => sec(r, an(d, L, i => adi(d, i))),
  'adı hiç geçmeyen': (d, L, r) => sec(r, an(d, L, i => -adi(d, i))),
  'dalgın akıl (%12 hata)': akil(.12), 'dikkatli akıl (%3 hata)': akil(.03),
};
const T = {}, ilk = {}; let ms = 0, enMs = 0, dosya = 0;
for (const [ad, f] of Object.entries(BOT)) {
  const c = [], seri = []; let dg = 0, top = 0;
  for (let e = 0; e < EL; e++) {
    const r = { tohum: e * 7919 + 13 }, rb = { tohum: e * 104729 + 7 }; let k = 0, hak = K.CONFIG.hak, d, s = 1, es = 1;
    while (hak && k < EN) {
      const t = performance.now(); d = K.dosyaYaz(r, k, d); const g = performance.now() - t; ms += g; enMs = Math.max(enMs, g); dosya++;
      if (K.coz(d) !== d.suclu) throw Error('hatalı dosya');
      let L = d.kisi.map((_, i) => i), temiz = true; top++;
      while (hak) { const a = f(d, L, rb); if (a === d.suclu) { if (temiz) { dg++; s *= d.kisi.length; es = Math.max(es, s); } k++; if (k % K.CONFIG.paket === 0) hak = Math.min(K.CONFIG.hak, hak + 1); break; } hak--; temiz = false; s = 1; L = L.filter(i => i !== a); }
    }
    c.push(k); seri.push(es);
  }
  T[ad] = { 'dosya ort.': orta(c), '%10': orta(c, .1), '%90': orta(c, .9), 'ilk seferde %': Math.round(100 * dg / top), 'en iyi şans 1/': orta(seri), [`${EN} dosyaya varan`]: c.filter(x => x >= EN).length };
}
console.table(T);
// Zor bölgede ezberler işe yarıyor mu? (rastgele ~%22-25 olmalı)
const z = {}, tur = {}, yer = [0, 0, 0, 0, 0]; for (const ad of Object.keys(BOT).slice(0, 4)) z[ad] = [0, 0, 0];
const r = { tohum: 99 }; let d; const adet = [0, 0, 0];
for (let i = 0; i < 3000; i++) { const k = i % 30, b = Math.floor(k / 10); d = K.dosyaYaz(r, k, d); adet[b]++; tur[d.kural] = (tur[d.kural] || 0) + 1; if (d.kisi.length === 5) yer[d.suclu]++;
  for (const ad in z) z[ad][b] += BOT[ad](d, d.kisi.map((_, i) => i), r) === d.suclu; }
console.table(Object.fromEntries(Object.entries(z).map(([a, v]) => [a, Object.fromEntries(v.map((x, i) => [`dosya ${i * 10 + 1}-${i * 10 + 10} %`, Math.round(100 * x / adet[i])]))])));
console.log('kurallar', tur, '5 kişide suçlunun yeri', yer.join(' '), `üretim ort ${(ms / dosya).toFixed(1)} ms, en çok ${enMs.toFixed(0)} ms`);
if (process.argv[3]) for (const k of [0, 2, 4, 8, 12, 19, 24, 30]) { d = K.dosyaYaz(r, k, d); console.log(`\n#${k + 1} [${K.KURAL[d.kural].m}]`); d.kisi.forEach((x, i) => console.log(`  ${i === d.suclu ? '*' : ' '} ${x.ad} (${x.esya}): ${K.IFADE[x.soz.t].m(x.soz, j => d.kisi[j].ad)}`)); }
