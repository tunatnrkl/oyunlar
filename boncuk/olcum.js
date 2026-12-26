// Denetim ölçümü: node boncuk/olcum.js [el sayısı] [html yolu]
// Üç bot aynı tohumlarla oynar; 12 tekniğe karşılık gelen sayıları yazar.
const fs = require('fs'), path = require('path');
const N = +process.argv[2] || 100, html = process.argv[3] || path.join(__dirname, 'index.html');
const { CONFIG: C, Kural: K } = new Function(fs.readFileSync(html, 'utf8').match(/<script id="kural">([\s\S]*?)<\/script>/)[1] + ';return {CONFIG,Kural}')();
const ham = a => a.reduce((t, x, i) => t + x.length * 10 * (i + 1), 0), sil = a => a.reduce((t, x) => t + x.length, 0);
function hamleler(s) { const h = []; s.el.forEach((d, e) => { for (let y = 0; y < Math.max(1, s.ip.length); y++) { const r = K.coz(s.ip, y, d); if (r.ip.length <= C.kapasite) h.push({ e, y, r }); } }); return h; }
// en derin hazır desen: tek boncukla patlayacak en uzun zincir ve tetiğin rengi
function desen(ip) { let en = { kat: 0, renk: -1 }; for (let y = 0; y < ip.length; y++) { const c = ip[y]; if (ip[(y + ip.length - 1) % ip.length] !== c) continue; const k = K.coz(ip, y, [c]).adim.length; if (k > en.kat) en = { kat: k, renk: c }; } return en; }
function hazir(ip) { const L = ip.length; let v = 0; if (L < 3) return 0; for (let i = 0; i < L; i++) if (ip[i] === ip[(i + 1) % L]) { let a = i - 1, b = i + 2, k = 1, n = 2; while (n + 2 <= L && ip[(a + L) % L] === ip[b % L]) { a--; b++; n += 2; k++; } v += k * k * 9; } else if (ip[(i + L - 1) % L] === ip[(i + 1) % L]) v += 4; return v; }
const yuk = n => 14 * n + 3000 * Math.max(0, n / C.kapasite - .6) ** 2;
const carp = s => Math.min(C.seri.enCok, s.seri + 1), deger = (s, r) => ham(r.adim) * carp(s) + hazir(r.ip) - yuk(r.ip.length);
const sec = (h, f) => { let en, v = -1e9; for (const x of h) { const q = f(x); if (q > v) { v = q; en = x; } } return en; };
const bot = {
  acemi: (s, z) => { const h = hamleler(s), p = h.filter(x => x.r.adim.length), k = p.length ? p : h; return k[Math.floor(z() * k.length)]; },
  // orta: zinciri görür, ileri bakmaz; hamlelerin beşte birinde dikkatsiz
  orta: (s, z) => z() < .2 ? bot.acemi(s, z) : sec(hamleler(s), x => deger(s, x.r)),
  usta: s => { const h = hamleler(s); h.forEach(x => x.v = deger(s, x.r)); h.sort((a, b) => b.v - a.v);
    return sec(h.slice(0, 10), x => { let iv = -400; const el = s.el.filter((_, e) => e !== x.e); if (s.sonra && K.gorunen) el.push(K.gorunen(s));
      for (const d of el) for (let y = 0; y < Math.max(1, x.r.ip.length); y++) { const q = K.coz(x.r.ip, y, d); if (q.ip.length <= C.kapasite) iv = Math.max(iv, deger(s, q)); }
      return ham(x.r.adim) * carp(s) + iv + x.v * .3; }); },
};
function el(ad, tohum) { let q = tohum * 7919 + 1; const z = () => (q = (q * 48271) % 2147483647) / 2147483647, s = K.yeni(tohum * 104729), g = []; let d = K.durum(s);
  while (d !== 'bitti' && g.length < 900) { const ip = s.ip, elde = s.el.slice(), hm = hamleler(s), m = bot[ad](s, z), ds = desen(ip), seri = s.seri; const r = K.oyna(s, m.e, m.y);
    g.push({ n: ip.length, ip, elde, m, kat: r.adim.length, sil: sil(r.adim), kaz: r.kazanc, puan: s.puan, dar: d === 'kurtulus', buyuk: r.buyuk, bos: r.bosIp, ds, seri, seriSon: s.seri, patVar: hm.some(x => x.r.adim.length), enSil: Math.max(...hm.map(x => sil(x.r.adim))), artis: hazir(r.ip) - hazir(ip) }); d = r.durum; }
  return { g, s, ad, tohum }; }
const ort = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0, orn = (a, p = .5) => a.slice().sort((x, y) => x - y)[Math.floor((a.length - 1) * p)] ?? 0, yz = (a, b) => b ? (100 * a / b).toFixed(0) + '%' : '-';
const sure = g => g.reduce((t, x) => t + 2.5 + .35 * x.kat, 0);
module.exports = { C, K, el, bot, hamleler, orn, ort, sil, desen };
if (require.main === module) for (const ad of Object.keys(bot)) {
  const E = Array.from({ length: N }, (_, i) => el(ad, i + 1)), H = E.flatMap(e => e.g), T = {};
  T['el: ortanca süre dk / hamle / puan'] = [(orn(E.map(e => sure(e.g))) / 60).toFixed(1), orn(E.map(e => e.g.length)), orn(E.map(e => e.s.puan))].join(' / ');
  const ilk = E.map(e => { const i = e.g.findIndex(x => x.buyuk); return i < 0 ? 999 : sure(e.g.slice(0, i + 1)); }); T['ilk büyük patlama sn (ortanca/%90)'] = orn(ilk).toFixed(0) + ' / ' + orn(ilk, .9).toFixed(0);
  const bosluk = E.flatMap(e => { const b = []; let k = 0; e.g.forEach(x => x.kat ? (b.push(k), k = 0) : k++); b.push(k); return b; }), bb = E.flatMap(e => { const b = []; let k = 0; e.g.forEach(x => x.buyuk ? (b.push(k), k = 0) : k++); b.push(k); return b; });
  T['ödülsüz boşluk hamle (ort/%95)'] = ort(bosluk).toFixed(1) + ' / ' + orn(bosluk, .95); T['büyük patlama arası hamle (ortanca/%90)'] = orn(bb) + ' / ' + orn(bb, .9);
  T['1 ölü hamle: patlatmaz, desen de kurmaz'] = yz(H.filter(x => !x.kat && x.artis <= 0).length, H.length);
  const b3 = H.filter(x => x.kat >= 3); T['2 büyük zincirlerin kurulmuş olanı'] = yz(b3.filter(x => x.ds.kat >= 2).length, b3.length);
  // 3: son 10 hamlede kaçırılmış, sonra da telafi edilmemiş patlama
  T['3 kaybın hatası var / ekranda gösterilen'] = yz(E.filter(e => { const k = e.g.slice(-10); return k.some((x, i) => x.enSil >= 3 && k.slice(i).reduce((t, y) => t + y.sil, 0) < x.enSil); }).length, N) + ' / ' + yz(K.kacan ? E.filter(e => K.kacan(e.s)).length : 0, N);
  T['4 patlatabilecekken kurmayı seçme'] = yz(H.filter(x => x.patVar && !x.kat).length, H.filter(x => x.patVar).length);
  // 5: hazır desen var, tetik elde yok = umut anı; ekranda sıradaki görünüyor mu, umudu besliyor mu
  const u = H.filter(x => x.ds.kat >= 2 && !x.elde.some(d => d.length === 1 && d[0] === x.ds.renk)); T['5 umut anı (desen hazır, tetik elde yok)'] = yz(u.length, H.length);
  T['6 beklenenden büyük zincir payı'] = yz(H.filter(x => x.kat >= 2 && x.kat > x.ds.kat).length, H.filter(x => x.kat).length);
  T['7 ortalama seri / 4+ seride hamle'] = ort(H.map(x => x.seri)).toFixed(1) + ' / ' + yz(H.filter(x => x.seri >= 4).length, H.length);
  const dar = H.filter(x => x.dar), nor = H.filter(x => !x.dar && x.kat); T['8 el başına dar an / kıl payı ÷ sıradan patlama ödülü'] = (dar.length / N).toFixed(1) + ' / ' + (ort(dar.map(x => x.kaz)) / ort(nor.map(x => x.kaz))).toFixed(2);
  T['8 dar andan sonra 10 hamle daha yaşama'] = yz(E.flatMap(e => e.g.map((x, i) => x.dar && !(e.g[i - 1] || {}).dar ? (e.g.length - i > 10 ? 1 : 0) : -1)).filter(x => x === 1).length, E.flatMap(e => e.g.filter((x, i) => x.dar && !(e.g[i - 1] || {}).dar)).length);
  T['9 doluluk eğrisi (10 hamlelik dilim)'] = Array.from({ length: 12 }, (_, i) => { const x = H.length && E.flatMap(e => e.g.slice(i * 10, i * 10 + 10)); return x.length > N ? ort(x.map(y => y.n)).toFixed(0) : ''; }).filter(Boolean).join(' ');
  // 10: bir oyuncu gibi art arda 15 el; görünen en yakın hedefe kaç hamle var
  const uz = []; for (let b = 0; b + 15 <= N; b += 15) { let rekor = 0, son = []; for (const e of E.slice(b, b + 15)) { let i = 0; while (i < e.g.length) { const p = i ? e.g[i - 1].puan : 0, h = K.hedef ? K.hedef(p, rekor, son).puan : rekor; let j = h > p ? e.g.findIndex((x, n) => n >= i && x.puan >= h) : -1; uz.push(j < 0 ? 999 : j - i + 1); i++; } rekor = Math.max(rekor, e.s.puan); son = [e.s.puan, ...son].slice(0, 5); } }
  T['10 hedefe 10 hamleden yakın geçen süre / hedefsiz ya da yetişilmeyen'] = yz(uz.filter(x => x <= 10).length, uz.length) + ' / ' + yz(uz.filter(x => x === 999).length, uz.length);
  console.log('\n== ' + ad); for (const k in T) console.log('  ' + k.padEnd(66), T[k]);
}
