// Denge ölçümü: node araclar/bot.js [el sayısı] [ek CONFIG json]
// Oyunun kendi kural bölümünü index.html içinden okur; ayrı kopya yoktur.
const fs = require('fs'), path = require('path'), cp = require('child_process');
const dosya = process.env.KURAL || path.join(__dirname, '../index.html');
const tam = fs.readFileSync(dosya, 'utf8');
const kod = tam.slice(tam.indexOf('/* ===== CONFIG'), tam.indexOf('/* ===== KURAL SONU'));
const K = new Function(kod + ';return {CONFIG,ADIM,yeniEl,at,yurut,turBitir,tehlikede,zar,inis}')();
const [, , EL = '100', EK = '{}', KIM] = process.argv;
Object.assign(K.CONFIG, JSON.parse(EK));
const DUSUNME = 1.7, INIS = 0.35, EN_COK_TUR = 400; // sn/atış, sn/iniş
const kopya = s => ({ ...s, olay: [], top: null, bombalar: s.bombalar.map(b => ({ ...b })) });
const oyna = (s, a) => { K.at(s, a); let n = 1; while (K.yurut(s) && n < 1500) n++; return n * K.ADIM; };
const aci = z => 0.17 + z * (Math.PI - 0.34);
const bak = (s, x, y) => Math.atan2(K.CONFIG.atisY - y, x - K.CONFIG.en / 2);
const sapma = (r, derece) => (r() + r() + r() - 1.5) / 0.5 * derece * Math.PI / 180;
function dene(s, r, n, biriktir) { // n açıyı kafadan dener, en iyisini seçer
  let iyi = -1e9, sec = 1.57;
  for (let i = 0; i < n; i++) {
    const a = aci((i + r()) / n), k = kopya(s); oyna(k, a);
    let d = (k.puan - s.puan) / Math.max(1, s.seri);
    for (const b of k.bombalar) {
      const y = (b.y + b.r) / K.CONFIG.cizgi;
      d -= 250 * y ** 4 + (K.tehlikede(k, b) ? 5000 : 0);
      if (b.yanik) d += biriktir;
    }
    if (d > iyi) { iyi = d; sec = a; }
  }
  return sec;
}
const BOT = {
  rastgele: (s, r) => aci(r()),
  // Sıradan insan: hesap yapmaz; en alttakine ya da yanığı bol yere doğrudan nişan alır, 3 derece sapar
  siradan: (s, r) => {
    let iyi = -1e9, h = null;
    for (const b of s.bombalar) {
      const kom = s.bombalar.filter(o => o !== b && Math.hypot(o.x - b.x, o.y - b.y) < b.et + o.r);
      const d = (K.tehlikede(s, b) ? 50 : 0) + 6 * (b.y / 470) ** 2 + (b.yanik ? 1 + kom.filter(o => o.yanik).length * 2 : 0) + r();
      if (d > iyi) { iyi = d; h = b; }
    }
    return h ? bak(s, h.x, h.y) + sapma(r, 3) : 1.57;
  },
  // İyi oyuncu: 16 açı düşünür, 1 derece sapar
  iyi: (s, r) => dene(s, r, 16, 12) + sapma(r, 1),
  // Aynı göz ama fitil biriktirmeyi umursamaz: biriktirmenin değerini ölçer
  sabirsiz: (s, r) => dene(s, r, 16, -6) + sapma(r, 1),
};
function el(kim, tohum) {
  const s = K.yeniEl(tohum * 7919 + 13), rs = { tohum: tohum * 104729 + 5 }, r = () => K.zar(rs);
  let sn = 0, ilk = null, en30 = 0, kurtulus = 0, buyuk = 0; const zin = [];
  while (!s.bitti && s.tur < EN_COK_TUR) {
    const a = BOT[kim](s, r), teh = s.bombalar.some(b => K.tehlikede(s, b));
    sn += DUSUNME; s.olay.length = 0; const t = oyna(s, a); sn += t;
    if (sn <= 30) en30 = Math.max(en30, s.zincir);
    if (s.zincir >= K.CONFIG.buyukZincir) { buyuk++; ilk ??= sn; }
    if (teh && !s.bombalar.some(b => K.tehlikede(s, b))) kurtulus++;
    zin.push(s.zincir); K.turBitir(s); sn += INIS;
  }
  return { puan: s.puan, tur: s.tur, sn, ilk, en30, kurtulus, buyuk, en: s.enZincir, bos: zin.filter(z => !z).length / zin.length };
}
if (KIM) { const c = []; for (let i = 0; i < +EL; i++) c.push(el(KIM, i)); process.stdout.write(JSON.stringify(c)); }
else {
  const orta = (a, q = 0.5) => a.slice().sort((x, y) => x - y)[Math.floor((a.length - 1) * q)];
  Promise.all(Object.keys(BOT).map(k => new Promise((ok, ko) =>
    cp.execFile(process.execPath, [__filename, EL, EK, k], { maxBuffer: 1e8 }, (e, o) => e ? ko(e) : ok([k, JSON.parse(o)]))))).then(hep => {
    const P = {}; hep.forEach(([k, c]) => P[k] = c.map(x => x.puan));
    console.table(Object.fromEntries(hep.map(([k, c]) => [k, {
      'puan ort.': orta(P[k]), 'puan %10': orta(P[k], .1), 'puan %90': orta(P[k], .9),
      atis: orta(c.map(x => x.tur)), 'süre sn': Math.round(orta(c.map(x => x.sn))),
      'ilk 30sn büyük %': Math.round(100 * c.filter(x => x.ilk && x.ilk <= 30).length / c.length),
      '30sn zincir': orta(c.map(x => x.en30)), 'en zincir': orta(c.map(x => x.en)),
      'büyük/el': orta(c.map(x => x.buyuk)), kurtulus: +(c.reduce((a, x) => a + x.kurtulus, 0) / c.length).toFixed(1),
      'boş atış %': Math.round(100 * c.reduce((a, x) => a + x.bos, 0) / c.length),
      'bitmeyen': c.filter(x => x.tur >= EN_COK_TUR).length,
    }])));
    let n = 0; for (const a of P.iyi) for (const b of P.rastgele) n += a > b;
    console.log(`iyi bot, rastgele botu %${(100 * n / P.iyi.length / P.rastgele.length).toFixed(1)} oranında geçiyor; ortanca puan farkı ${(orta(P.iyi) / orta(P.rastgele)).toFixed(1)} kat`);
  });
}
