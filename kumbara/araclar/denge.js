/* Botla denge ölçümü: node araclar/denge.js [acemi|hevesli|usta|iki|uc|orta|kenar|tara|rastgele] [tur] [tohum]. Oyun dosyasına girmez. */
const fs = require('fs'), path = require('path'), k = path.join(__dirname, '../kaynak/');
// Deneme: AYAR='{"kum":{"kayma":9}}' node araclar/denge.js acemi   (olcek 1 hızlıdır, son ölçüm gerçek ölçekte yapılır)
const YAMA = `;for (const [k, v] of Object.entries(${process.env.AYAR || '{}'})) typeof v === 'object' && !Array.isArray(v) ? Object.assign(CONFIG[k], v) : CONFIG[k] = v;`;
const { CONFIG, Oyun, kumAdimi, obekler, maske, EN, BOY, ALTIN, OLCEK, KARE, KAYMA } = new Function(
  fs.readFileSync(k + 'ayar.js', 'utf8') + YAMA + fs.readFileSync(k + 'cekirdek.js', 'utf8') +
  ';return {CONFIG,Oyun,kumAdimi,obekler,maske,EN,BOY,ALTIN,OLCEK,KARE,KAYMA}')();
const [, , tip = 'acemi', TUR = 100, TOHUM = 1] = process.argv;
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const bos = new Uint8Array(EN * BOY), ton = new Uint8Array(EN * BOY), kay = new Uint8Array(EN * BOY);

function ustYuz(o, x) { for (let y = 0; y < BOY; y++) if (o.g[y * EN + x]) return o.g[y * EN + x]; return 0; }
/* Acemi: yarısında rastgele, yarısında aynı rengin üstüne bırakır. Köprü boşluğunu hesaplamaz. */
function acemi(o, r) {
  if (r() < .5) { const u = []; for (let x = 0; x < EN; x++) if (ustYuz(o, x) === o.torba.renk) u.push(x); if (u.length) return u[r() * u.length | 0] + (r() - .5) * 16 * OLCEK; }
  return r() * EN;
}
/* Hevesli: sıradan oyuncu. Rengin en uzun öbeğinin açık ucunu titrek elle uzatır; çöküşü hesaplamaz. */
function hevesli(o, r) {
  const q = obekler(o.g).filter(q => q.renk === o.torba.renk && q.n > 60 * KARE).sort((a, b) => a.bosluk - b.bosluk)[0];
  if (!q || r() < .15) return r() * EN;
  return (q.sol > EN - 1 - q.sag ? q.sol - 8 * OLCEK : q.sag + 8 * OLCEK) + (r() - .5) * 14 * OLCEK;
}
/* Ezberci: tahtaya bakmadan hep aynı kalıbı basar. Bunlar acemiyi geçmemeli. */
const kalip = { iki: n => [.16 * EN, .84 * EN][n % 2], uc: n => [.15 * EN, .5 * EN, .85 * EN][n % 3], orta: () => EN / 2, kenar: () => EN * .26, tara: n => (6 + (n * 17) % 84) * OLCEK, rastgele: (n, r) => r() * EN };
/* Usta: 13 yeri dener, kum durulunca kalan tahtaya bakar. */
function usta(o, r) {
  const t = o.torba, aday = [];
  for (let k = 0; k < 13; k++) {
    const x = Math.round(k * (EN - t.en) / 12), g = o.g.slice(); kay.set(o.kay);
    const sat = new Uint8Array(BOY + 1).fill(1); let y = 1; while (!o.carpar(t, x, y + 1)) y++;
    for (const [a, b] of maske(t.en, t.uz)) if (y + b < BOY) { const i = (y + b) * EN + x + a; g[i] = t.renk; kay[i] = KAYMA * (.6 + r() * .4); }
    for (let i = 0; i < 160 * OLCEK; i++) if (!kumAdimi(g, ton, kay, bos, i, r, sat)) break;
    let p = 0;
    let ob = obekler(g);
    const yan = ob.filter(q => !q.bosluk);
    if (yan.length) {
      let n = 0; for (const q of yan) { n += q.n; for (const i of q.hucre) g[i] = 0; }
      p += 60 + n / KARE / 8; sat.fill(1); for (let i = 0; i < 160 * OLCEK; i++) if (!kumAdimi(g, ton, kay, bos, i, r, sat)) break;
      ob = obekler(g); if (ob.some(q => !q.bosluk)) p += 150;
    }
    const en = {}; let toz = 0;
    for (const q of ob) { en[q.renk] = Math.max(en[q.renk] || 0, EN - q.bosluk); if (q.n > 3 * KARE) toz++; }
    for (const c in en) p += (en[c] / EN) ** 2 * 60;
    p -= toz * 3;
    let top = BOY, tane = 0; for (let i = 0; i < g.length; i++) if (g[i]) { tane++; if (top === BOY) top = i / EN | 0; }
    p -= tane / KARE / 90 + Math.max(0, o.cizgi / OLCEK + 30 - top / OLCEK) * 2; if (top < o.cizgi) p -= 250;
    aday.push([p, x + t.en / 2]);
  }
  return aday.sort((a, b) => b[0] - a[0])[0][1];
}
const med = d => { const s = [...d].sort((a, b) => a - b); return s[s.length >> 1]; }, sn = t => (t / 60).toFixed(0);
const { Worker, isMainThread, parentPort } = require('worker_threads');
const ENUZUN = 60 * 480;                         // 8 dakikayı aşan tur kesilir ve öyle raporlanır
function oyna(k) {
  const r = rng(TOHUM * 1000 + k), b = rng(99999 + TOHUM * 1000 + k), o = new Oyun(r, 0), dusun = tip === 'usta' ? 45 : 55;
  let bekle = dusun, hedef = null, sonK = 0, kucuk = 0, ilk = 1e9, son = 0, bosluk = 0, kurtul = 0, alarm = 0, altin = 0;
  const boylar = [], zincir = [];
  while (o.durum !== 'bitti' && o.tik < ENUZUN) {
    if (o.torba && !o.torba.vurus) { if (hedef === null) { hedef = kalip[tip] ? kalip[tip](o.torbaNo, b) : ({ usta, hevesli, acemi })[tip](o, b); bekle = dusun; o.nisanAl(hedef); } else if (--bekle <= 0) o.birak(); }
    if (!o.torba) hedef = null;
    o.adim();
    for (const e of o.olay) {
      if (e.kazanc) { kucuk = Math.max(kucuk, o.tik - sonK); sonK = o.tik; }
      if (e.ad === 'kopru') { bosluk = Math.max(bosluk, o.tik - son); son = o.tik; boylar.push(e.n); zincir.push(e.zincir); if (e.kademe >= 1) ilk = Math.min(ilk, o.tik); }
      if (e.ad === 'kurtulus') kurtul++; if (e.ad === 'alarm') alarm++; if (e.ad === 'yeni' && e.t.renk === ALTIN) altin++;
    }
    o.olay.length = 0;
  }
  bosluk = Math.max(bosluk, o.tik - son);
  return ({ puan: o.puan, tik: o.tik, torba: o.torbaNo, kopru: o.kopru, ilk, bosluk, kucuk, kurtul, alarm, altin, sikke: o.sikke, enSikke: o.enSikke, boylar, zincir, seri: o.enSeri, hedef: o.hedefNo, kesik: o.durum !== 'bitti' });
}
if (!isMainThread) { parentPort.on('message', k => parentPort.postMessage(oyna(k))); return; }
const R = []; let sira = 0;
for (let c = 0; c < 4; c++) {
  const w = new Worker(__filename, { argv: process.argv.slice(2) }), ver = () => sira < TUR ? w.postMessage(sira++) : w.terminate();
  w.on('message', r => { R.push(r); if (R.length === +TUR) rapor(); ver(); }); ver();
}
function rapor() {
const f = a => R.map(x => x[a]), tum = R.flatMap(x => x.boylar), z = R.flatMap(x => x.zincir), y = [...f('puan')].sort((a, b) => a - b);
console.log(`${tip} ${TUR} tur | puan ortanca ${med(y)} (%10 ${y[TUR * .1 | 0]}, %90 ${y[TUR * .9 | 0]}) | süre ort. ${sn(med(f('tik')))}sn en uzun ${sn(Math.max(...f('tik')))} | torba ${med(f('torba'))} köprü ${med(f('kopru'))}
 ilk büyük patlama <30sn: %${(f('ilk').filter(t => t < 1800).length / TUR * 100).toFixed(0)} | en uzun ödülsüz ara ortanca ${sn(med(f('kucuk')))}sn (yalnız köprü sayılırsa ${sn(med(f('bosluk')))}sn) | köprü boyu ortanca ${med(tum)} | büyük %${(tum.filter(n => n >= CONFIG.kademe[0]).length / tum.length * 100).toFixed(0)} dev %${(tum.filter(n => n >= CONFIG.kademe[1]).length / tum.length * 100).toFixed(0)} deprem %${(tum.filter(n => n >= CONFIG.kademe[2]).length / tum.length * 100).toFixed(0)}
 zincir %${(z.filter(n => n > 1).length / z.length * 100).toFixed(0)} | en seri ${med(f('seri'))} | kurtuluş yaşayan tur %${(f('kurtul').filter(Boolean).length / TUR * 100).toFixed(0)} toplam ${f('kurtul').reduce((a, b) => a + b)} | altın ${med(f('altin'))} | hedef ${med(f('hedef'))} | sikke ${med(f('sikke'))} (tek seferde en çok ${med(f('enSikke'))})`);
console.log(` 8 dk'da kesilen tur: ${R.filter(x => x.kesik).length}`);
}
