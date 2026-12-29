// Kural sınamaları (tarayıcısız): node sina.js
const K = require('../kaynak/kural.js'), V = require('../kaynak/veri.js'), D = require('../kaynak/dokunma.js'), { ix, EN, BOY } = K;
let kotu = 0; const de = (ad, tamam, ek) => { if (!tamam) kotu++; console.log((tamam ? 'geçti  ' : 'KALDI  ') + ad + (ek ? '  ' + ek : '')); };

// 1. joystick
{ const d = D.yeni(100, 400); D.oynat(d, 100, 340); const a = [d.vx, d.vy]; D.oynat(d, 160, 400); de('joystick: yukarıdan sağa parmak kalkmadan dönüyor', a[1] === 1 && a[0] === 0 && d.vx === 1 && d.vy === 0);
  const e = D.yeni(100, 100); let t = 0; for (let i = 0; i < 200; i++) { D.oynat(e, 100 + (i % 2 ? 3 : -3), 100 + (i % 3 ? 2 : -2)); if (e.vx || e.vy) t++; } de('titreyen parmak dağcıyı oynatmıyor', !t);
  const f = D.yeni(100, 100); D.oynat(f, 400, 100); const m = f.x; D.oynat(f, 340, 100); de('uzağa kayan parmağın merkezi peşinden geliyor', m === 325 && f.vx > 0); }

// 1b. oyuktan oyuğa tırmanma
{ const X = 20, Y = 40, yer = (acik, f) => { const o = K.yeni(3); for (let b = -6; b <= 6; b++) for (let a = -6; a <= 6; a++) { const i = ix(X + a, Y + b); o.T[i] = 1; o.O[i] = 0; o.F[i] = 1; } for (const [a, b] of [[0, 0], ...acik]) o.T[ix(X + a, Y + b)] = 0; o.d.x = X; o.d.y = Y; o.sev.matara = 6; o.guc = 90; o.can = K.maxCan(o); K.haritaYol(o); if (f) f(o); return o; };
  let o = yer([[0, 1], [1, 0], [1, 1]]); de('joystick en uygun oyuğu seçiyor', K.yonSec(o, 0, 1) === 0 && K.yonSec(o, 1, 0) === 1 && K.yonSec(o, 1, 1) === 4);
  o = yer([[1, 1]]); de('çaprazdaki oyuğa iki yanı da kapalıyken geçilmiyor', !K.uzanir(o, X, Y, 4)); o = yer([[1, 1], [1, 0]]); for (let i = 0; i < 90 && o.d.y === Y; i++) K.adim(o, 1 / 60, 4); de('çapraz oyuğa tek hamlede geçiyor', o.d.x === X + 1 && o.d.y === Y + 1);
  o = yer([], o => { o.O[ix(X + 1, Y)] = 1; }); de('oyuksuz yönde kayaya, madene doğru madene vuruyor', K.yonSec(o, 0, 1) === 0 && K.yonSec(o, 1, .3) === 1); o.d.x = X; for (let i = 0; i < 900 && !o.canta[1]; i++) K.adim(o, 1 / 60, K.yonSec(o, 1, 0)); de('maden kazılıp çantaya giriyor', o.canta[1] === 1 && o.d.x >= X);
  o = yer([[0, 3]], o => { for (let y = 1; y < Y; y++) { o.T[ix(X, y)] = 0; o.F[ix(X, y)] |= 1; } K.haritaYol(o); }); const g = o.guc, h = K.sicraHedef(o, 0, 1), b = K.sicraGuc(o, 3), ok = K.sicra(o, 0, 1); for (let i = 0; i < 60; i++) K.adim(o, 1 / 60, null); de('sıçrama aradaki iki kayayı aşıyor, söylenen gücü yiyor', ok && h.n === 3 && o.d.y === Y + 3 && Math.abs(g - o.guc - b) < 1, `−${b.toFixed(1)}`); de('sıçranan yoldan geri inilebiliyor', o.D[ix(X, Y + 3)] < K.UZAK);
  o = yer([[0, 4]]); de('üç kaya birden sıçranmıyor', !K.sicra(o, 0, 1)); o = yer([[0, 2]], o => { o.guc = .5; }); de('güç yetmezse sıçramıyor', !K.sicra(o, 0, 1) && o.guc === .5);
  const ara = t => { for (let y = 70; y < 98; y++) for (let x = 2; x < 46; x++) { const o = K.yeni(3); o.T[ix(x, y)] = 0; o.F[ix(x, y)] = 1; if (K.oyuk(o, x, y) === t) return [o, x, y]; } }; const bekle = (t, g) => { const [o, x, y] = ara(t); o.d.x = x; o.d.y = y; o.sev.matara = 3; o.sev.mont = 6; o.guc = g; o.can = 1e3; o.cig.t = -1e9; for (let i = 0; i < 60 * 40; i++) K.adim(o, 1 / 60, null); return [o.guc, K.maxGuc(o)]; };
  const [d1, mx] = bekle(K.DERIN, 5), [d2] = bekle(K.DERIN, 25), [n0] = bekle(0, 20), [u0] = bekle(K.UFAK, 20); de('derin oyukta güç yarıya kadar doluyor, fazlası değil', Math.abs(d1 - mx / 2) < .5 && d2 < 25.01, `5 → ${d1.toFixed(1)}/${mx}`); de('ince çatlakta beklemek 4 kat pahalı', Math.abs((20 - u0) / (20 - n0) - 4) < .1, ((20 - u0) / (20 - n0)).toFixed(2)); }

// 2. her malzeme, onu isteyen seviyeden önce bulunabiliyor mu
for (const tur of [-1, 0]) { const o = K.yeni(5, 1, tur), l = []; for (const p of V.PARCA_SIRA) for (let s = 7; s <= 12; s++) { o.sev.mont = s - 1; const sinir = Math.min(4800, K.montSinir(o)), q = K.istek(p, s); for (const m in q) for (const e in V.MALZEME[m].ic) for (const t in V.ESYA[e].ic) { const z = V.BOLGE.findIndex(b => b.tas[t]); if (z * 400 + 40 > sinir) l.push(`${p} ${s}: ${m} > ${e} > ${V.TAS[t].ad} ${z * 400} m, mont ${sinir} m`); } }
  de('bütün malzemeler bir önceki montla ulaşılan yerde' + (tur < 0 ? '' : ' (Buz çağı turu)'), !l.length, l.join(' | '));
  if (tur === 0) continue; const tacZ = Math.max(...Object.keys(V.ESYA.tac.ic).map(t => V.BOLGE.findIndex(b => b.tas[t]))); o.sev.mont = 12; de('taç taşları son montla ulaşılan yerde', tacZ * 400 + 40 < K.montSinir(o));
  let s = 0; for (let t = 1; t <= 60; t++) { const h = K.uret(t * 31), v = new Set(); for (let i = 0; i < K.N; i++) if (h.O[i]) v.add(h.O[i]); if (v.size < 15) s++; } de('60 dağın hepsinde 15 taşın hepsi var', !s); }

// 3. her zarar kaynağından önce sayılı uyarı: oyuncu kıpırdamadan bekler, uyarı ile zarar arası ölçülür
{ const kur = (y, hazir) => { const o = K.yeni(11); for (const p in o.sev) o.sev[p] = Math.min(12, (y / 100 | 0) + 2); o.sev.ip = 7; o.can = K.maxCan(o); o.guc = K.maxGuc(o); let x = 24; for (let a = -9; a <= 9; a++) for (let b = -3; b <= 12; b++) { const i = ix(x + a, y + b); o.T[i] = K.BOS; o.F[i] &= ~8; o.O[i] = 0; } o.nesne = []; o.nesneAt.clear(); o.d.x = x; o.d.y = y; o.cikis = {}; K.haritaYol(o); if (hazir) hazir(o, x, y); return o; };
  const dene = (ad, kaynak, o, sn, en) => { let u = null, z = null; for (let t = 0; t < sn * 60 && !z; t++) { K.adim(o, 1 / 60, o._yon === undefined ? null : o._yon); for (const e of o.olay) { if (e.t === 'uyari' && e.kaynak === kaynak && !u) u = { t: o.sure, h: (o[kaynak === 'soguk' || kaynak === 'guc' ? 'uyari2' : 'uyari'] || {}).hasar, m: (o[kaynak === 'soguk' || kaynak === 'guc' ? 'uyari2' : 'uyari'] || {}).metin }; if ((e.t === 'zarar' && e.kaynak === kaynak) || (e.t === 'dustu' && kaynak === 'guc')) z = { t: o.sure, m: e.m }; } o.olay.length = 0; if (kaynak !== 'guc') o.guc = K.maxGuc(o); }
    const sayi = u && (u.h > 0 || /\d/.test(u.m)); de('uyarı: ' + ad, u && z && z.t - u.t >= en && sayi && (z.m === undefined || z.m === u.h), u && z ? `${(z.t - u.t).toFixed(1)} sn önce, "${u.m}${u.h ? ' −' + u.h : ''}", vuran ${z.m || 'bitiş'}` : 'uyarı ' + !!u + ' zarar ' + !!z); };
  const kirUst = tur => (o, x, y) => { o.T[ix(x, y + 1)] = K.BOS; o.T[ix(x, y + 2)] = tur; o.F[ix(x, y + 2)] |= tur === K.KAR ? K.CKAR || 0 : 0; K.dusur(o, ix(x, y + 2), 1.1); };
  dene('gevşek taş', 'tas', kur(150, kirUst(K.GEV)), 9, .9); dene('çöken kar', 'kar', kur(550, kirUst(K.KAR)), 9, .9);
  dene('sarkıt', 'sarkit', kur(950, (o, x, y) => { o.T[ix(x, y + 5)] = K.SARK; }), 9, .9);
  dene('yıldırım', 'yildirim', kur(850), 20, 1.3); dene('soğuk', 'soguk', kur(850, o => { o.sev.mont = 6; o.yilT = 1e9; o.cig.t = -1e9; }), 90, 1);
  dene('çığ', 'cig', kur(350, o => { o.cig.t = 1e6; }), 20, 6); dene('bekçi', 'bekci', (() => { const b = V.BEKCI[0], o = K.yeni(3); for (const p in o.sev) o.sev[p] = 11; o.can = 1e4; o.d.x = b.cx; o.d.y = b.y + 3; o.cikis = {}; o.cig.t = -1e9; return o; })(), 20, 1.5);
  dene('güç bitişi', 'guc', kur(150, o => { o.guc = 12; o.cig.t = -1e9; o.F[ix(o.d.x, o.d.y)] |= K.KAZI; }), 4000, 5);
  dene('rüzgâr', 'ruzgar', kur(750, (o, x, y) => { o.sev.mont = 7; for (let b = -3; b <= 12; b++) o.T[ix(x - 1, y + b)] = o.T[ix(x + 1, y + b)] = K.DUV; o.cig.t = -1e9; let n = 0; Object.defineProperty(o, '_yon', { get() { return (n++ / 40 | 0) % 2 ? 0 : 2; }, enumerable: false }); }), 60, 1.5);
  dene('ıslak kaya', 'kayma', kur(250, (o, x, y) => { o.sev.bot = 2; for (let b = -8; b <= 3; b++) { o.T[ix(x, y + b)] = K.BOS; o.F[ix(x, y + b)] |= K.ISLAK; } o.cig.t = -1e9; }), 60, .4); }

// 4. kayıt
{ const o = K.yeni(77); for (let i = 0; i < 4000; i++) K.adim(o, 1 / 30, i % 90 < 60 ? 0 : i % 180 < 90 ? 1 : 3); o.para = 1234; const s = K.yaz(o), b = K.oku(s); let fark = 0; for (let i = 0; i < K.N; i++) if (b.T[i] !== o.T[i] || b.O[i] !== o.O[i] || b.F[i] !== o.F[i]) fark++; de('kayıt aynen geri geliyor', !fark && b.para === 1234 && b.d.y === o.d.y && K.yaz(b) === s, (s.length / 1024 | 0) + ' KB');
  let c = 0; for (const q of ['', '{', 'null', '[]', '{"surum":1}', '{"surum":99}', s.slice(0, s.length / 2), s.replace('"T":"', '"T":"zz!'), s.replace(/"d":\{/, '"d":null,"e":{'), s.replace('"para":1234', '"para":"çok"')]) { try { const r = K.oku(q); if (r) { for (let i = 0; i < 60; i++) K.adim(r, 1 / 60, 0); if (!isFinite(r.para)) c++; } } catch (e) { c++; console.log('  çöktü:', String(q).slice(0, 20), e.message); } } de('bozuk kayıt oyunu çökertmiyor', !c); }

// 5. ilk düşüşte kaybedilenler ve kalanlar
{ const o = K.yeni(9); o.para = 50; K.kaydet(o); const kazma = o.sev.kazma; o.para = 0; o.d.y = 30; o.cikis = {}; o.canta = { 1: 6 }; const kirik = ix(20, 12); o.T[kirik] = K.BOS; o.eser[0] = true; o.can = 1; o.uyG.tas = o.sure; K.zarar(o, 'tas', 99); de('düşünce son kayıttan sürüyor, harita ve eser kalıyor', o.para === 50 && o.sev.kazma === kazma && o.d.y === 0 && o.T[kirik] === K.BOS && o.eser[0] && o.nesne.some(n => n.t === 'yuk' && n.ic[1] === 3)); }
console.log(kotu ? kotu + ' sınama kaldı' : 'hepsi geçti'); process.exit(kotu ? 1 : 0);
