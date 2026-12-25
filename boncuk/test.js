// Botla denge ölçümü: node boncuk/test.js [el sayısı]
const fs = require('fs'), path = require('path');
const kaynak = process.env.KURAL ? fs.readFileSync(process.env.KURAL, 'utf8')
  : fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8').match(/<script id="kural">([\s\S]*?)<\/script>/)[1];
const { CONFIG, Kural } = new Function(kaynak + ';return {CONFIG,Kural}')();
const N = +process.argv[2] || 100, SINIR = 1500;
const SURE = { hamle: 2.5, kat: .35 }; // insan temposu varsayımı (saniye)

// --- kural denetimi ---
const esit = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw Error(m + ' ' + JSON.stringify(a)); };
esit(Kural.coz([1, 1, 2], 1, [1]).ip, [2], 'üçlü');
esit(Kural.coz([3, 2, 1, 1, 2, 3, 0], 3, [1]).adim.length, 3, 'zincir');
esit(Kural.coz([3, 2, 1, 1, 2, 3, 0], 3, [1]).ip, [0], 'zincir sonu');
esit(Kural.coz([1, 2, 3, 1], 0, [1]).ip, [2, 3], 'ipin başı ile sonu komşu');
esit(Kural.coz([1, 1], 1, [1]).ip, [], 'boş ip');
esit(Kural.coz([], 0, [1, 2]).ip, [1, 2], 'boş ipe koyma');
esit(Kural.coz([1, 1, 2, 2], 2, [1, 2]).ip, [], 'iki ayrı grup');

function hamleler(s) { const h = []; s.el.forEach((d, e) => { for (let y = 0; y < Math.max(1, s.ip.length); y++) {
  const r = Kural.coz(s.ip, y, d); if (r.ip.length <= CONFIG.kapasite) h.push({ e, y, r }); } }); return h; }
const ham = a => a.reduce((t, x, i) => t + x.length * 10 * (i + 1), 0);
// ipteki hazırlık: her ikizin çevresindeki simetrik katlar
function hazir(ip) { const L = ip.length; let v = 0; if (L < 3) return 0;
  for (let i = 0; i < L; i++) if (ip[i] === ip[(i + 1) % L]) { let a = i - 1, b = i + 2, k = 1, n = 2;
    while (n + 2 <= L && ip[(a + L) % L] === ip[b % L]) { a--; b++; n += 2; k++; } v += k * k * 9; }
  else if (ip[(i + L - 1) % L] === ip[(i + 1) % L]) v += 4;
  return v; }
const yuk = n => { const d = n / CONFIG.kapasite; return 14 * n + 500 * Math.max(0, d - .6) ** 2 * 6; };
const deger = (s, r) => ham(r.adim) * Math.min(8, s.seri + 1) + hazir(r.ip) - yuk(r.ip.length);
const bot = {
  rastgele: (s, z) => { const h = hamleler(s); return h[Math.floor(z() * h.length)]; },
  // acemi: görünen ilk patlamayı yapar, zinciri görmez; patlama yoksa rastgele koyar
  acemi: (s, z) => { const h = hamleler(s), p = h.filter(x => x.r.adim.length); const k = p.length ? p : h; return k[Math.floor(z() * k.length)]; },
  // iyi: simetri kurar, eldeki öteki dizilerle bir hamle ileriye bakar
  iyi: s => { const h = hamleler(s); h.forEach(x => x.v = deger(s, x.r)); h.sort((a, b) => b.v - a.v); let en = null, ev = -1e9;
    for (const x of h.slice(0, 10)) { let iv = -400;
      s.el.forEach((d, e) => { if (e !== x.e) for (let y = 0; y < Math.max(1, x.r.ip.length); y++) { const q = Kural.coz(x.r.ip, y, d);
        if (q.ip.length <= CONFIG.kapasite) iv = Math.max(iv, deger(s, q)); } });
      const v = ham(x.r.adim) * Math.min(8, s.seri + 1) + iv + x.v * .3; if (v > ev) { ev = v; en = x; } } return en; },
};
function el(ad, tohum) { let q = tohum * 7919 + 1; const z = () => (q = (q * 48271) % 2147483647) / 2147483647;
  const s = Kural.yeni(tohum * 104729), o = { puan: 0, ilk: null, buyuk: 0, kurtulus: 0, dolu: 0, bosIp: 0, kat: [] }; let t = 0, d = Kural.durum(s);
  while (d !== 'bitti' && s.hamle < SINIR) { const h = bot[ad](s, z), r = Kural.oyna(s, h.e, h.y); t += SURE.hamle + SURE.kat * r.adim.length; d = r.durum;
    if (r.buyuk) { o.buyuk++; o.ilk ??= t; } if (r.kurtulus) o.kurtulus++; if (r.bosIp) o.bosIp++; o.kat[r.adim.length] = (o.kat[r.adim.length] || 0) + 1; }
  return { ...o, puan: s.puan, hamle: s.hamle, t, zincir: s.enZincir }; }
const yuzde = (a, p) => a.slice().sort((x, y) => x - y)[Math.floor((a.length - 1) * p)];
const son = {};
for (const ad of Object.keys(bot)) { const g = []; for (let i = 1; i <= N; i++) g.push(el(ad, i)); son[ad] = g;
  const al = k => g.map(x => x[k]), top = k => al(k).reduce((a, b) => a + b, 0);
  console.log(ad.padEnd(9), 'puan(10/50/90)', [.1, .5, .9].map(p => yuzde(al('puan'), p)).join('/'), '| hamle', [.1, .5, .9].map(p => yuzde(al('hamle'), p)).join('/'),
    '| süre ort.', (yuzde(al('t'), .5) / 60).toFixed(1) + ' dk', '| ilk 30 sn büyük', g.filter(x => x.ilk !== null && x.ilk <= 30).length + '/' + N,
    '| büyük/100 hamle', (100 * top('buyuk') / top('hamle')).toFixed(1), '| kurtuluş/el', (top('kurtulus') / N).toFixed(1), '| boş ip/el', (top('bosIp') / N).toFixed(1), '| en uzun zincir', Math.max(...al('zincir')));
  console.log('          zincir boyu dağılımı:', Array.from(g.reduce((k, x) => (x.kat.forEach((n, i) => k[i] = (k[i] || 0) + n), k), []), x => x || 0).join(' '), '| sınıra takılan', g.filter(x => x.hamle >= SINIR).length); }
const m = ad => yuzde(son[ad].map(x => x.puan), .5), yen = son.iyi.filter((x, i) => x.puan > son.rastgele[i].puan).length;
const oran = m('iyi') / m('rastgele'), otuz = son.iyi.filter(x => x.ilk !== null && x.ilk <= 30).length / N;
console.log(`iyi / rastgele = ${oran.toFixed(1)} kat, aynı tohumda kazanan iyi: ${yen}/${N}`);
const ok = otuz >= .95 && oran >= 5 && yen >= N * .95; console.log(ok ? 'GEÇTİ' : 'KALDI'); process.exit(ok ? 0 : 1);
