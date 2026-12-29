// Kural sınamaları (tarayıcısız): node sina.js
const K = require('../kaynak/kural.js'), V = require('../kaynak/veri.js'), D = require('../kaynak/dokunma.js'), { ix, EN, BOY } = K;
let kotu = 0; const de = (ad, tamam, ek) => { if (!tamam) kotu++; console.log((tamam ? 'geçti  ' : 'KALDI  ') + ad + (ek ? '  ' + ek : '')); };

// 1. dokunma
{ const d = D.yeni(100, 400); let y; for (let i = 1; i <= 20; i++) y = D.oynat(d, 100, 400 - i * 4); const a = y; for (let i = 1; i <= 12; i++) y = D.oynat(d, 100 + i * 4, 320); de('yukarı kaydırırken parmağı kaldırmadan sağa dönüyor', a === 0 && y === 1);
  const e = D.yeni(100, 100); for (let i = 0; i < 200; i++) y = D.oynat(e, 100 + (i % 2 ? 3 : -3), 100 + (i % 3 ? 2 : -2)); de('titreyen parmak yön değiştirmiyor', y === null || y === undefined); }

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
  dene('güç bitişi', 'guc', kur(150, o => { o.guc = 12; o.cig.t = -1e9; }), 4000, 5);
  dene('rüzgâr', 'ruzgar', kur(750, (o, x, y) => { o.sev.mont = 7; for (let b = -3; b <= 12; b++) o.T[ix(x - 1, y + b)] = o.T[ix(x + 1, y + b)] = K.DUV; o.cig.t = -1e9; let n = 0; Object.defineProperty(o, '_yon', { get() { return (n++ / 40 | 0) % 2 ? 0 : 2; }, enumerable: false }); }), 60, 1.5);
  dene('ıslak kaya', 'kayma', kur(250, (o, x, y) => { o.sev.bot = 2; for (let b = -8; b <= 3; b++) { o.T[ix(x, y + b)] = K.BOS; o.F[ix(x, y + b)] |= K.ISLAK; } o.cig.t = -1e9; }), 60, .4); }

// 4. kayıt
{ const o = K.yeni(77); for (let i = 0; i < 4000; i++) K.adim(o, 1 / 30, i % 90 < 60 ? 0 : i % 180 < 90 ? 1 : 3); o.para = 1234; const s = K.yaz(o), b = K.oku(s); let fark = 0; for (let i = 0; i < K.N; i++) if (b.T[i] !== o.T[i] || b.O[i] !== o.O[i] || b.F[i] !== o.F[i]) fark++; de('kayıt aynen geri geliyor', !fark && b.para === 1234 && b.d.y === o.d.y && K.yaz(b) === s, (s.length / 1024 | 0) + ' KB');
  let c = 0; for (const q of ['', '{', 'null', '[]', '{"surum":1}', '{"surum":99}', s.slice(0, s.length / 2), s.replace('"T":"', '"T":"zz!'), s.replace(/"d":\{/, '"d":null,"e":{'), s.replace('"para":1234', '"para":"çok"')]) { try { const r = K.oku(q); if (r) { for (let i = 0; i < 60; i++) K.adim(r, 1 / 60, 0); if (!isFinite(r.para)) c++; } } catch (e) { c++; console.log('  çöktü:', String(q).slice(0, 20), e.message); } } de('bozuk kayıt oyunu çökertmiyor', !c); }

// 5. ilk düşüşte kaybedilenler ve kalanlar
{ const o = K.yeni(9); o.para = 50; K.kaydet(o); const kazma = o.sev.kazma; o.para = 0; o.d.y = 30; o.cikis = {}; o.canta = { 1: 6 }; const kirik = ix(20, 12); o.T[kirik] = K.BOS; o.eser[0] = true; o.can = 1; o.uyG.tas = o.sure; K.zarar(o, 'tas', 99); de('düşünce son kayıttan sürüyor, harita ve eser kalıyor', o.para === 50 && o.sev.kazma === kazma && o.d.y === 0 && o.T[kirik] === K.BOS && o.eser[0] && o.nesne.some(n => n.t === 'yuk' && n.ic[1] === 3)); }
console.log(kotu ? kotu + ' sınama kaldı' : 'hepsi geçti'); process.exit(kotu ? 1 : 0);
