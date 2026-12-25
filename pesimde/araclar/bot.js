// Denge ölçümü: node araclar/bot.js [el sayısı]
// index.html içindeki CONFIG ve kuralların aynısını çalıştırır.
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const al = id => html.match(new RegExp(`<script id="${id}">([\\s\\S]*?)</script>`))[1];
const { CONFIG, Oyun, zar } = new Function(al('ayar') + al('cekirdek') + ';return {CONFIG,Oyun,zar}')();

// Deneme için: AYAR='{"damla.hizArtis":0.5}' node araclar/bot.js
for (const [y, v] of Object.entries(JSON.parse(process.env.AYAR || '{}'))) { const [a, b] = y.split('.'); if (!(b in CONFIG[a])) throw Error(y); CONFIG[a][b] = v; }
const W = require('worker_threads'), IS = require('os').cpus().length;
const EL = +process.argv[2] || 100, SINIR = 420, DT = 1 / 60, BOY = 720;

const yakin = o => { let m = 1e9; for (const e of o.d) if (e.fitil < 0) m = Math.min(m, Math.hypot(e.x - o.k.x, e.y - o.k.y) - e.r); return m; };

// Bir atılmanın sonucu: göz kararı zincir boyu ve varış yerinin güvenliği
function tahmin(o, aci, boy) {
  const n = o.yol(aci, boy), son = n[n.length - 1], Z = CONFIG.zincir, canli = o.d.filter(e => e.fitil < 0);
  const kab = new Set(canli.filter(e => e.kabuk)), degen = canli.filter(e => o.yolda(n, e)), kuyruk = degen.filter(e => !kab.has(e)), gor = new Set(kuyruk); let i = 0;
  for (const e of degen) kab.delete(e);
  while (i < kuyruk.length) {
    const e = kuyruk[i++], R = e.kova ? CONFIG.kova.patlama : Math.min(Z.yaricapMax, Z.yaricap + Z.buyume * i);
    for (const q of canli) if (!gor.has(q) && Math.hypot(q.x - e.x, q.y - e.y) < R + q.r) { if (kab.delete(q)) continue; gor.add(q); kuyruk.push(q); }
  }
  let acik = 1e9; for (const e of canli) if (!gor.has(e)) acik = Math.min(acik, Math.hypot(e.x - son[0], e.y - son[1]) - e.r);
  return { boy: i, acik };
}
const BOT = {
  // Rastgele yön, rastgele an
  rastgele: { ara: r => 0.3 + r() * 0.7, sec: (o, r) => [r() * 6.283, o.atilBoy(r())] },
  // Acemi insan: en yakına doğru savurur, tepkisi yavaş, eli titrek
  acemi: { ara: r => 0.55 + r() * 0.35, sec(o, r) {
    const e = o.d.filter(e => e.fitil < 0).sort((a, b) => Math.hypot(a.x - o.k.x, a.y - o.k.y) - Math.hypot(b.x - o.k.x, b.y - o.k.y))[0];
    if (!e || Math.hypot(e.x - o.k.x, e.y - o.k.y) > 130 && o.kurtul <= 0) return null;
    return [Math.atan2(e.y - o.k.y, e.x - o.k.x) + (r() - 0.5) * 0.5, o.atilBoy(0.4 + r() * 0.6)]; } },
  // İyi oyuncu: sürü sıkışana dek bekler, güvenli yere iner; insan tepkisi ve titremesi var
  iyi: { gec: 0.2, ara: r => 0.2 + r() * 0.12, sec(o, r) {
    const y = yakin(o), tehlike = y < 55 || o.kurtul > 0; let en = null, ep = -1e9;
    for (let a = 0; a < 20; a++) for (const b of [0.35, 1]) {
      const aci = a / 20 * 6.283 + r() * 0.2, boy = o.atilBoy(b), t = tahmin(o, aci, boy);
      const p = t.boy * t.boy + Math.min(t.acik, 110) * 1.6 - (t.acik < 32 ? 400 : 0);
      if (p > ep) { ep = p; en = { aci, boy, t }; }
    }
    const esik = Math.min(20, 9 + o.t * 0.06), seriBiter = o.seri > 1 && o.seriT < 1 && en.t.boy >= CONFIG.seri.esik;
    if (!tehlike && !seriBiter && !(en.t.boy >= esik && en.t.acik > 40)) return null;
    return [en.aci + (r() - 0.5) * 0.12, en.boy]; } }
};
function el(ad, tohum) {
  const o = new Oyun(CONFIG, BOY, tohum), r = zar(tohum ^ 0x5bd1), b = BOT[ad]; let gerc = 0, sonra = 0.4;
  let kurt = 0, el = null;
  while (!o.bitti && gerc < SINIR) {
    if (gerc >= sonra) { const h = b.sec(o, r); if (h) { el = [gerc + (b.gec || 0), h]; sonra = gerc + (b.gec || 0) + b.ara(r); } else sonra = gerc + 0.1; }
    if (el && gerc >= el[0]) { o.at(el[1][0], el[1][1]); el = null; } // karar ile parmak arasındaki gecikme
    o.adim(DT); gerc += DT; for (const q of o.olay) if (q.ad === 'kurtuldu') kurt++; o.olay.length = 0;
  }
  return { puan: o.puan, sure: gerc, buyuk: o.ilkBuyuk, zincir: o.enZincir, kurt, sinir: !o.bitti };
}
const yuzde = (d, p) => d.slice().sort((a, b) => a - b)[Math.min(d.length - 1, Math.floor(d.length * p))];

if (!W.isMainThread) { // işçi: sırayla el ister, oynar
  W.parentPort.on('message', ([ad, i]) => W.parentPort.postMessage([ad, i, el(ad, 1000 + i * 7919)]));
} else {
const ham = {}, isler = [];
for (const ad in BOT) { ham[ad] = []; for (let i = 0; i < EL; i++) isler.push([ad, i]); }
isler.reverse(); // en uzun süren eller önce
let kalan = isler.length;
for (let k = 0; k < IS; k++) {
  const w = new W.Worker(__filename, { argv: process.argv.slice(2) }), ver = () => { const s = isler.shift(); s ? w.postMessage(s) : w.terminate(); };
  w.on('message', ([ad, i, s]) => { ham[ad][i] = s; if (!--kalan) rapor(ham); ver(); }); w.on('error', e => { throw e; }); ver();
}
}
function rapor(ham) {
const tablo = {};
for (const ad in BOT) {
  const s = ham[ad];
  tablo[ad] = { 'puan p10': yuzde(s.map(x => x.puan), .1), 'puan orta': yuzde(s.map(x => x.puan), .5), 'puan p90': yuzde(s.map(x => x.puan), .9),
    'süre orta': Math.round(yuzde(s.map(x => x.sure), .5)), 'süre p90': Math.round(yuzde(s.map(x => x.sure), .9)), 'zincir orta': yuzde(s.map(x => x.zincir), .5), 'zincir en': Math.max(...s.map(x => x.zincir)),
    "30sn'de büyük %": Math.round(100 * s.filter(x => x.buyuk !== null && x.buyuk <= 30).length / EL), 'kurtuluş ort': +(s.reduce((a, x) => a + x.kurt, 0) / EL).toFixed(1), 'bitmeyen': s.filter(x => x.sinir).length };
}
console.table(tablo);
const kat = tablo.iyi['puan orta'] / tablo.rastgele['puan orta'];
const yener = ham.iyi.filter((x, i) => x.puan > ham.rastgele[i].puan).length / EL * 100;
const tamam = [["İyi bot 30 sn'de büyük patlama ≥ %95", tablo.iyi["30sn'de büyük %"] >= 95], ["Acemi 30 sn'de büyük patlama ≥ %80", tablo.acemi["30sn'de büyük %"] >= 80],
  [`İyi / rastgele puan ≥ 10 kat (${kat.toFixed(1)})`, kat >= 10], [`Aynı elde iyi bot kazanır ≥ %95 (%${yener})`, yener >= 95], ['Her el biter', Object.values(tablo).every(t => !t.bitmeyen)]];
for (const [m, t] of tamam) console.log(t ? 'GEÇTİ ' : 'KALDI ', m);
process.exitCode = tamam.every(x => x[1]) ? 0 : 1;
}
