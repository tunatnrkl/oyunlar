// Denge ölçümü: node araclar/bot.js [el sayısı]. Kuralları index.html içinden okur.
const m = require('fs').readFileSync(require('path').join(__dirname, '../index.html'), 'utf8');
const K = new Function(m.slice(m.indexOf('/* ===== CONFIG'), m.indexOf('/* ===== KURAL SONU')) +
  ';return {CONFIG,YAZAR,dosyaYaz,kimYaz,cevap,enSuclanan,zar,tam,tekUc,tartar,dunyalar}')();
const EL = +process.argv[2] || 100, EN = 60;
const orta = (a, q = .5) => a.slice().sort((x, y) => x - y)[Math.floor((a.length - 1) * q)];
const enCok = (r, L, f) => { const p = L.map(f), e = Math.max(...p), A = L.filter((_, i) => p[i] === e); return A[K.tam(r, A.length)]; };
// Düşünmeden, yalnızca görünüşe bakarak seçen ezberler
const EZBER = {
  kim: (d, L, r) => { const e = K.enSuclanan(d); return L.includes(e) ? e : enCok(r, L, () => 0); },
  oruntu: (d, L, r) => enCok(r, L, i => d.hucre.filter(c => c.ad === d.sik[i].ad && c.esya.join() === d.sik[i].esya.join()).length), // en çok görülen
  terazi: (d, L, r) => enCok(r, L, i => d.T.reduce((a, t) => a + (t.sag.includes(i) - t.sol.includes(i)) * t.yon * d.yon, 0)), // en çok aşağıda (yukarıda) duran
  sira: (d, L, r) => enCok(r, L, i => d.I.filter(q => q.a === i || q.b === i).length), // adı en çok geçen
  hesap: (d, L, r) => enCok(r, L, i => -Math.abs(i - 1.5)), // ortadaki sayı
  uymayan: (d, L, r) => { const o = d.kisi.reduce((a, k) => a + k.esya.length, 0) / d.n; return enCok(r, L, i => Math.abs(d.kisi[i].esya.length - o)); }, // eşya sayısı en farklı
};
const akil = p => (d, L, r) => L.includes(d.suclu) && K.zar(r) < (1 - p) ** d.adim ? d.suclu : enCok(r, L, () => 0);
const BOT = { 'rastgele': (d, L, r) => enCok(r, L, () => 0), 'ezberci': (d, L, r) => EZBER[d.tur](d, L, r), 'dalgın akıl (adımda %12 hata)': akil(.12), 'dikkatli akıl (adımda %3 hata)': akil(.03) };
const T = {}; let top = 0, enMs = 0;
for (const [ad, f] of Object.entries(BOT)) {
  const c = []; let dg = 0, n = 0;
  for (let e = 0; e < EL; e++) {
    const r = { tohum: e * 7919 + 13 }, rb = { tohum: e * 104729 + 7 }; let k = 0, hak = K.CONFIG.hak, d;
    while (hak && k < EN) {
      const t = performance.now(); d = K.dosyaYaz(r, k, d); enMs = Math.max(enMs, performance.now() - t); top++; n++;
      if (K.cevap(d) !== d.suclu) throw Error('hatalı soru ' + JSON.stringify(d));
      let L = Array.from({ length: d.n }, (_, i) => i), temiz = true;
      while (hak) { const a = f(d, L, rb); if (a === d.suclu) { dg += temiz; k++; if (k % K.CONFIG.paket === 0) hak = Math.min(K.CONFIG.hak, hak + 1); break; } hak--; temiz = false; L = L.filter(i => i !== a); }
    }
    c.push(k);
  }
  T[ad] = { 'soru ort.': orta(c), '%10': orta(c, .1), '%90': orta(c, .9), 'ilk seferde %': Math.round(100 * dg / n), [EN + ' soruya varan']: c.filter(x => x >= EN).length };
}
console.table(T);
const Z = {}, r = { tohum: 77 }; let genis = 0;
for (const t of ['kim', ...Object.keys(K.YAZAR)]) {
  const s = Z[t] = {};
  for (const [ad, h, k] of [['kolay', .4, 1], ['orta', 1.8, 7], ['zor', 3.4, 19]]) {
    let g = 0, sans = 0; const N = 250, yer = {};
    for (let i = 0; i < N; i++) { const d = t === 'kim' ? K.kimYaz(r, k) : K.YAZAR[t](r, h); d.tur = t; d.n ||= d.kisi.length; sans += 1 / d.n; g += EZBER[t](d, Array.from({ length: d.n }, (_, i) => i), r) === d.suclu;
      if (t === 'terazi' && i < 25) { genis++; if (K.tekUc(K.dunyalar(d.n, d.n === 3 ? 24 : 14).filter(w => d.T.every(q => K.tartar(q, w))), d.n, d.yon) !== d.suclu) throw Error('terazi geniş aralıkta bozuldu'); } }
    s[ad + ' ezber/şans %'] = Math.round(100 * g / N) + ' / ' + Math.round(100 * sans / N);
  }
}
console.table(Z);
console.log(`${top} soru üretildi ve baştan çözüldü, hatalı yok; ${genis} terazi daha geniş ağırlık aralığında da doğrulandı; en yavaş üretim ${enMs.toFixed(0)} ms`);
