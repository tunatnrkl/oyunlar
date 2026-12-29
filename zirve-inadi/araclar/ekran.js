// Bütün ekranları üç boyutta açar; taşan, kesilen, üst üste binen, küçük yazı ya da küçük düğme varsa söyler.
// node ekran.js [resim klasörü]
const { chromium } = require('playwright'), path = require('path');
const BOY = [[360, 640], [390, 844], [844, 390]], kl = process.argv[2], oyun = 'file://' + path.join(__dirname, '../index.html');
const doldur = () => { const o = Oyun.o; o.sure = 9999; o.sonAcilis = 9999; o.acilis = 99; o.bolgeGor = 12; for (const b in V.BINA) o.acik[b] = 1; o.acik.harita = 1; o.arsa = {}; for (const p of V.PARCA_SIRA) { o.parcaAcik[p] = 1; o.sev[p] = 7; } o.sev.kazma = 12; o.sev.mont = 4; o.para = 12345678; for (let k = 1; k <= 15; k++) { o.tasGor[k] = 1; o.canta[k] = 12; o.sandik[k] = 40; } for (const e in V.ESYA) o.esya[e] = 23; for (const m in V.MALZEME) o.malzeme[m] = 2; o.kurtar = o.kurtar.map((_, i) => i % 2 === 0 || i === 7); o.eser = o.eser.map((_, i) => i !== 4); o.notlar = o.notlar.map(() => true); o.kampOn = o.kampOn.map((_, i) => i < 2); o.asansor = true; o.puan = 5; o.inat = { kol: 2, dil: 4 }; o.goz = [null, null, null, null, null]; o.tuket = { fisek: 5, corba: 5, sargi: 5 }; { const l = Object.keys(V.ESYA); K.pisir(o, l[0], 99); K.pisir(o, l[6], 2); o.sure += 1; }; o.can = K.maxCan(o); o.guc = K.maxGuc(o); o.say.soguk = 1; o.say.enY = 1100; o.olay.length = 0; };
// sayfanın içinde çalışır: görünen yazıları ve düğmeleri ölçer
const denetle = () => {
  const W = innerWidth, H = innerHeight, s = [], gor = e => { for (let q = e; q && q !== document.documentElement; q = q.parentElement) { const c = getComputedStyle(q); if (q.hidden || c.display === 'none' || c.visibility === 'hidden' || +c.opacity < .05) return false; } return true; };
  const kay = e => { for (let q = e.parentElement; q; q = q.parentElement) { const c = getComputedStyle(q); if (/auto|scroll/.test(c.overflowY)) return q; } };
  const ad = e => (e.id ? '#' + e.id : e.tagName) + ' “' + (e.textContent || '').trim().slice(0, 28) + '”', yz = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while (n = w.nextNode()) { if (!n.data.trim() || /SCRIPT|STYLE/.test(n.parentElement.tagName)) continue; const e = n.parentElement; if (!gor(e)) continue; const r = document.createRange(); r.selectNodeContents(n); const f = parseFloat(getComputedStyle(e).fontSize), k = kay(e), kr = k && k.getBoundingClientRect();
    if (f < 14) s.push('küçük yazı ' + f + ' ' + ad(e));
    for (const b of r.getClientRects()) { if (b.width < 1) continue; if (b.left < -1 || b.right > W + 1) s.push('yandan taşıyor ' + ad(e)); if (!k && (b.top < -1 || b.bottom > H + 1)) s.push('dikey taşıyor ' + ad(e)); const kb = e.closest('button,.kart,.hap,.kutu,#hedef,.uy,#afis'); if (kb && !kb.classList.contains('kut')) { const q = kb.getBoundingClientRect(); if (b.left < q.left - 1 || b.right > q.right + 1 || b.top < q.top - 4 || b.bottom > q.bottom + 5) s.push('kutusundan taşıyor ' + ad(e)); }
      if (!k || (b.bottom > kr.top && b.top < kr.bottom)) yz.push({ e, b, z: e.closest('#orta,#harita,#fin') ? 2 : e.closest('#pano,#afis') ? 1 : 0, k }); } }
  const ust = Math.max(0, ...yz.map(q => q.z === 2 ? 2 : 0));
  for (let i = 0; i < yz.length; i++) for (let j = 0; j < i; j++) { const a = yz[i], b = yz[j]; if (a.e === b.e || (ust && (a.z < 2 || b.z < 2))) continue; let at = a.b.top, ab = a.b.bottom, bt = b.b.top, bb = b.b.bottom; const x = Math.min(a.b.right, b.b.right) - Math.max(a.b.left, b.b.left); if (a.k !== b.k) { for (const q of [a, b]) if (q.k) { const r = q.k.getBoundingClientRect(); if (q === a) { at = Math.max(at, r.top); ab = Math.min(ab, r.bottom); } else { bt = Math.max(bt, r.top); bb = Math.min(bb, r.bottom); } } } const y = Math.min(ab, bb) - Math.max(at, bt); if (x > 2 && y > 7) s.push('üst üste ' + ad(a.e) + ' / ' + ad(b.e)); }
  for (const e of document.querySelectorAll('button')) { if (!gor(e)) continue; const r = e.getBoundingClientRect(); if (r.width && (r.width < 43.5 || r.height < 43.5)) s.push(`küçük düğme ${Math.round(r.width)}x${Math.round(r.height)} ` + ad(e)); }
  return [...new Set(s)];
};
(async () => {
  const b = await chromium.launch(); let kotu = 0, tum = 0;
  await Promise.all(BOY.map(async ([w, h]) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }); p.on('pageerror', e => { kotu++; console.log(`${w}x${h} HATA`, e.stack.slice(0, 300)); });
    const bak = async ad => { await p.waitForTimeout(260); const l = await p.evaluate(denetle); tum++; for (const q of l) { kotu++; console.log(`${w}x${h} ${ad}: ${q}`); } if (kl) await p.screenshot({ path: `${kl}/${w}-${ad}.png` }); };
    await p.goto(oyun); await p.waitForTimeout(300); await bak('baslik'); await p.click('#bs2'); await p.waitForTimeout(300); await bak('ilk');
    const git = x => p.evaluate(x => { const d = Oyun.o.d; d.x = x; d.y = 0; d.yon = null; d.p = 0; Oyun.panoKapat(); }, x);
    for (const a of ['cadir', 'asevi', 'tarti', 'dukkan', 'hat']) { await git(await p.evaluate(a => V.BINA[a].x, a)); await p.evaluate(a => Oyun.panoAc(a), a); await bak('ilk-' + a); }
    await p.evaluate(() => { Oyun.o.arsa.atolye = 1; }); await git(36); await p.evaluate(() => Oyun.panoAc('atolye')); await bak('arsa');
    await p.evaluate(() => { const o = Oyun.o, y = K.yeni(5, 1, null, 1); y.zirve = true; Oyun.basla(y, true); }); await git(await p.evaluate(() => V.BINA.hat.x)); await p.evaluate(() => Oyun.panoAc('hat')); await bak('istasyon1'); await p.click('[data-i="gec"]'); await bak('gecis'); await p.click('#orta [data-k]');
    await p.evaluate(() => Oyun.basla(K.yeni(5, 1, null, 7), true)); await p.evaluate(doldur);
    for (const a of ['cadir', 'asevi', 'tarti', 'dukkan', 'kamp', 'atolye', 'takas', 'evler', 'muze', 'defter', 'hat']) { await git(await p.evaluate(a => V.BINA[a].x, a)); await p.evaluate(a => { Oyun.panoKapat(); Oyun.panoAc(a); }, a); await p.waitForTimeout(150); await bak(a); if (await p.evaluate(() => { const i = document.querySelector('#ic'); i.scrollTop = 1e5; return i.scrollTop > 40; })) await bak(a + '-alt'); }
    await git(20); await p.waitForTimeout(200); await bak('koy');
    for (const [a, q] of [['harita', '#bHar'], ['canta', '#bCanta'], ['ayar', '#bAyar']]) { await p.click(q); await bak(a); await p.click(a === 'harita' ? '#hkapat' : '#orta [data-k]'); }
    // dağda, bütün göstergeler ve uyarı açıkken
    await p.evaluate(() => { const o = Oyun.o; o.sev.canta = 12; let x = 0, y = 340; for (; ; y++) { let v = 0; for (x = 4; x < 44; x++) if (o.F[K.ix(x, y)] & 2 && !o.T[K.ix(x, y)]) { v = 1; break; } if (v) break; } for (let a = 0; a < 48; a++) for (let b = y - 9; b < y + 9; b++) o.F[K.ix(a, b)] |= 1; o.d.x = x; o.d.y = y; o.can = 9; o.guc = 30; o.soguk = .8; o.ipler = [[24, 60], [20, 200], [x, y - 8]]; o.canta = { 1: 5 }; o.uyari = { kaynak: 'cig', metin: 'Çığ geliyor! İşaretli yerden çık ya da kayanın altına gir', hasar: 1234, son: o.sure + 99, sn: 99 }; }); await p.waitForTimeout(200); await bak('dag');
    await p.evaluate(() => { const o = Oyun.o; o.ipler = [[24, 60], [20, 200], [o.d.x, o.d.y - 52]]; o.uyari = null; o.soguk = 0; }); await bak('ip-bitiyor');
    await p.evaluate(() => { const o = Oyun.o, n = o.nesne.find(q => q.t === 'kamp' && q.k === 2); for (let a = 0; a < 48; a++) for (let b = n.y - 9; b < n.y + 9; b++) o.F[K.ix(a, b)] |= 1; o.ipler = [[24, 60], [20, 200], [n.x, n.y - 8]]; o.d.x = n.x; o.d.y = n.y; o.d.yon = null; }); await p.waitForTimeout(300); await bak('kamp-yeri'); await p.click('#yakin'); await p.waitForTimeout(500); await bak('kamp-kurulu'); await p.waitForTimeout(3400); await bak('kamp-asansor'); await p.click('#yakin'); await p.waitForTimeout(1200); await bak('yuk-iniyor'); await p.evaluate(() => { Oyun.o.canta = { 1: 5 }; });
    await p.click('#in'); await p.waitForTimeout(1500); await bak('sarkma'); await p.evaluate(() => { const o = Oyun.o; o.d.hat = null; o.zirve = false; const n = o.nesne.find(q => q.t === 'zirve'); for (let a = 0; a < 48; a++) for (let b = n.y - 14; b < n.y + 14; b++) o.F[K.ix(a, b)] |= 1; o.d.x = n.x; o.d.y = n.y; o.ipler.push([n.x, n.y - 6]); o.zirve = true; o.puan += 3; o.olay.push({ t: 'zirve', p: 3 }); Oyun.olaylar(); }); await p.waitForTimeout(700); await bak('zirve'); await p.waitForTimeout(1100); await bak('zirve-kutu'); await p.click('#orta [data-k]');
    await p.click('#bCanta'); await bak('canta-dag'); await p.click('#orta [data-k]');
    await p.evaluate(() => { const o = Oyun.o; o.olay.push({ t: 'dustu', metin: 'Can bitti: buz sarkıtı 1.234 vurdu.', n: 180, y: 640 }); Oyun.olaylar(); }); await bak('dusus'); await p.evaluate(() => { const k = document.querySelector('#orta [data-k]'); if (k) k.click(); });
    await p.evaluate(() => reklamGoster(() => { })); await bak('reklam'); await p.close();
  }));
  await b.close(); console.log(`${tum} ekran bakıldı, ${kotu} sorun`); process.exit(kotu ? 1 : 0);
})();
