/* Botlarla denge ölçümü: node araclar/denge.js [el sayısı]   (index.html içindeki gerçek kuralları oynatır) */
const fs = require('fs'), path = require('path');
const yer = process.env.KAYNAK || path.join(__dirname, '../index.html');
let kod = fs.readFileSync(yer, 'utf8');
if (yer.endsWith('.html')) kod = kod.match(/<script id="cekirdek">([\s\S]*?)<\/script>/)[1];
const { CONFIG: C, yeniEl } = new Function(kod + ';return {CONFIG,yeniEl}')();
const EL = +process.argv[2] || 100, DT = 1 / 60, SINIR = 900, BUYUK = 12;
const uyanik = d => d.yas >= C.damla.uyanma && d.fitil < 0;

function tahmin(s, L) { // şimdi bırakılsa kaç damla gider
  const R = s.yaricap(); if (!R) return 0;
  const q = [], g = new Set(); let n = 0;
  for (const d of L) if (Math.hypot(d.x - s.x, d.y - s.y) < R + d.r) { q.push(d); g.add(d); }
  while (q.length) { const d = q.shift(); n += C.damla.turler[d.tur].say; const m = s.menzil(d, n);
    for (const o of L) if (!g.has(o) && Math.hypot(o.x - d.x, o.y - d.y) < m) { g.add(o); q.push(o); } }
  return n;
}
function yon(s, L, r) { // en güvenli yön; kalabalığın çevresinde dönmeyi sever
  let en = -1e9, bx = s.x, by = s.y;
  for (let i = 0; i <= 16; i++) {
    const a = i * Math.PI / 8, u = i == 16 ? 0 : 70, x = s.x + Math.cos(a) * u, y = s.y + Math.sin(a) * u;
    if (x < 20 || x > C.alan.en - 20 || y < C.alan.ust + 6 || y > C.alan.boy - 20) continue;
    let p = -Math.hypot(x - C.alan.en / 2, (y - 420) * 0.6) * 0.012 + (Math.cos(a) * s.vx + Math.sin(a) * s.vy) * 0.002 + r() * 0.2;
    for (const d of L) for (const f of [0.33, 0.66, 1]) {
      const m = Math.hypot(s.x + (x - s.x) * f - d.x - d.vx * 0.2 * f, s.y + (y - s.y) * f - d.y - d.vy * 0.2 * f) - d.r - 9;
      if (m < 60) p -= m < 8 ? 12 : 14 / m;
    }
    if (p > en) { en = p; bx = x; by = y; }
  }
  return [bx, by];
}
const botlar = {
  // Rastgele: yönü de bırakma anı da şans
  rastgele: r => { let hx = 195, hy = 420, w = 0; return s => { if ((w -= DT) < 0) { w = 0.3 + r() * 0.6; hx = r() * 390; hy = 92 + r() * 660; } return { tut: r() > DT / 2.2, hx, hy }; }; },
  // Aceleci: iyi kaçar ama dolar dolmaz bırakır
  aceleci: r => dusunen(r, () => 1),
  // İyi: iyi kaçar, kalabalık toplanana kadar bekler, sıkışınca bırakır. 0,15 sn geç görür
  iyi: r => dusunen(r, s => Math.max(12, s.damlalar.length * 0.55)),
};
function dusunen(r, hedef) {
  let gecmis = [], w = 0, hx = 195, hy = 420, tut = true;
  return s => {
    gecmis.push(s.damlalar.filter(uyanik).map(d => ({ ...d }))); if (gecmis.length > 9) gecmis.shift();
    if (!s.zincir && (w -= DT) <= 0) {
      w = 0.1; const L = gecmis[0]; [hx, hy] = yon(s, L, r);
      const yakin = Math.min(...L.map(d => Math.hypot(d.x - s.x, d.y - s.y) - d.r - 9));
      const n = tahmin(s, L), h = hedef(s); tut = !(n >= h || (h > 1 && yakin < 30 && n >= h * 0.4) || (yakin < 14 && n >= 1));
    } else if (!tut) tut = true;
    return { tut, hx, hy };
  };
}
const orta = (a, p = 0.5) => [...a].sort((x, y) => x - y)[Math.min(a.length - 1, a.length * p | 0)];
const sonuc = {};
for (const ad in botlar) {
  const P = [], T = [], Z = [], B = [], ilk = []; let kil = 0, toplam = 0;
  for (let e = 0; e < EL; e++) {
    let x = 9001 + e; const r = () => (x = (x * 16807) % 2147483647) / 2147483647;
    const s = yeniEl(C, 1000 + e), bot = botlar[ad](r); let t = 0, b = 0;
    while (!s.bitti && t < SINIR) { s.adim(DT, bot(s)); t += DT;
      for (const o of s.olay) if (o.ad == 'zincirBitti') { Z.push(o.n); toplam++; if (o.kil) kil++; if (t < 30) b = Math.max(b, o.n); if (!s.ilk && o.n >= BUYUK) s.ilk = t; } }
    P.push(s.puan); T.push(t); B.push(s.enBuyuk); ilk.push(b);
  }
  sonuc[ad] = { P, ilk };
  console.log(`${ad.padEnd(9)} puan ort ${orta(P)} (%10 ${orta(P, .1)}, %90 ${orta(P, .9)}) | süre ${orta(T).toFixed(0)} sn (%10 ${orta(T, .1).toFixed(0)}, %90 ${orta(T, .9).toFixed(0)}) | zincir ort ${orta(Z)}, %90 ${orta(Z, .9)}, elin en büyüğü ${orta(B)} | kıl payı %${(100 * kil / toplam).toFixed(0)} | ilk 30 sn'de ${BUYUK}+ zincir: %${(100 * ilk.filter(v => v >= BUYUK).length / EL).toFixed(0)}`);
}
const kat = orta(sonuc.iyi.P) / Math.max(1, orta(sonuc.rastgele.P)), i30 = sonuc.iyi.ilk.filter(v => v >= BUYUK).length / EL;
let ust = 0; sonuc.iyi.P.forEach(p => sonuc.rastgele.P.forEach(q => ust += p > q)); ust /= EL * EL;
console.log(`iyi / rastgele: ${kat.toFixed(1)} kat, iyi bot karşılaşmaların %${(ust * 100).toFixed(0)}'ini kazanır`);
const tamam = kat >= 5 && ust >= 0.95 && i30 >= 0.95;
console.log(tamam ? 'TAMAM' : 'AYAR GEREK'); process.exitCode = tamam ? 0 : 1;
