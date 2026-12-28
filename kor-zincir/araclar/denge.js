// Botla denge ölçümü: node araclar/denge.js [tur=100]
const fs = require('fs'), path = require('path');
const K = new Function(fs.readFileSync(path.join(__dirname, '../kaynak/kural.js'), 'utf8') +
  ';return{CONFIG,yeniOyun,adim,uzat,birak,hazirMi,komsu,alan,isiHizi,tesisFiyat,tesisKat}')();
const { CONFIG: C } = K, N = C.sutun * C.satir;
function tohum(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// dolaş: baş hücreden rastgele ya da az komşulu yöne giden yol
function gez(g, r, bas, uz, akilli) {
  const y = [bas];
  while (y.length < uz) {
    const s = []; for (let j = 0; j < N; j++) if (K.hazirMi(g, j) && !y.includes(j) && K.komsu(y[y.length - 1], j)) s.push(j);
    if (!s.length) break;
    if (akilli && r() < .75) {
      let e = 99, sec = s[0];
      for (const j of s) { let n = 0; for (const k of s) if (K.komsu(j, k)) n++; for (let k = 0; k < N; k++) if (K.hazirMi(g, k) && !y.includes(k) && K.komsu(j, k)) n++; n += r(); if (n < e) { e = n; sec = j; } }
      y.push(sec);
    } else y.push(s[r() * s.length | 0]);
  }
  return y;
}
const BOT = {
  // Kurala uyar ama plan yapmaz: gördüğü sıcak yerden kısa zincir, kora ara sıra basar
  acemi: { dusun: .75, cek: .17, sec(g, r) {
    const s = []; for (let i = 0; i < N; i++) if (K.hazirMi(g, i) && i !== g.kor) s.push(i);
    if (g.kor >= 0 && r() < (g.h[g.kor].isi > .8 ? .5 : .12)) return [g.kor];
    if (!s.length) return null;
    let b = s[r() * s.length | 0]; if (r() < .5) for (const i of s) if (g.h[i].isi > g.h[b].isi) b = i;
    return gez(g, r, b, 2 + r() * 4 | 0, false);
  } },
  // Planlı: uzun yol arar, koru taşır, sıkışınca ya da onarmak için patlatır
  usta: { dusun: .32, cek: .1, sec(g, r) {
    let enSicak = 0; const s = [];
    for (let i = 0; i < N; i++) if (K.hazirMi(g, i)) { s.push(i); enSicak = Math.max(enSicak, g.h[i].isi); }
    if (!s.length) return null;
    const kalan = i => (1 - g.h[i].isi) / (K.isiHizi(g, i) || .01);
    let en = null, ep = -1;
    for (let d = 0; d < 140; d++) {
      const y = gez(g, r, d % 3 || g.kor < 0 ? s[r() * s.length | 0] : g.kor, 14, true);
      const sure = y.length * .1, korlu = y.includes(g.kor);
      if (y.some((i, k) => kalan(i) < sure + .15)) continue;
      let p = 0; for (const i of y) p += 6 + (kalan(i) < 3 ? 14 : 0) + (g.h[i].sans ? 10 : 0);
      p *= y.length * (korlu ? Math.max(2, g.kat) : 1);
      const b = y[y.length - 1]; let kom = 0; for (let j = 0; j < N; j++) if (!g.h[j].yanik && K.komsu(b, j)) kom++;
      p *= .7 + kom * .05; if (p > ep) { ep = p; en = y; }
    }
    if (g.kor >= 0) {
      const yan = K.alan(g.kor, g.kat).filter(i => g.h[i].yanik).length;
      if (kalan(g.kor) < 1.3 && !(en && en.includes(g.kor))) return [g.kor];
      if (yan && (g.kat >= 4 || g.yanik === 2)) return [g.kor];
      if (g.kat >= (this.sinir || 8) || kalan(g.kor) < .8) return [g.kor];
    }
    if (!en) return null;
    if (en.length < 5 && enSicak < .86 && !(g.kor >= 0 && kalan(g.kor) < 2)) return null;
    return en;
  } },
  // Usta gibi arar ama koru ×3'te hep patlatır: güvenli küçük kazanç
  temkinli: { sinir: 3 },
  // Hiç düşünmeden tek tek basan
  rastgele: { dusun: .35, cek: .1, sec(g, r) { const i = r() * N | 0; return K.hazirMi(g, i) ? [i] : null; } }
};
BOT.temkinli = Object.assign({}, BOT.usta, BOT.temkinli);
function oyna(ad, t) {
  const r = tohum(t * 7919 + 13), g = K.yeniOyun(tohum(t)), b = BOT[ad], dt = 1 / 30;
  let bek = b.dusun, y = null, k = 0, sonOdul = 0; const o = { bosluk: 0, ilkBuyuk: 999, patla: 0, korYandi: 0, yandi: 0, onar: 0, sonAnda: 0, sans: 0 };
  while (!g.bitti && g.t < 1800) {
    K.adim(g, dt); bek -= dt;
    if (bek <= 0) {
      if (y) {
        if (k < y.length) { K.uzat(g, y[k++]); bek = b.cek; }
        else { K.birak(g); y = null; bek = b.dusun * (.7 + r() * .6); }
      } else { y = b.sec(g, r); k = 0; if (!y) bek = .12; }
    }
    for (const e of g.olay) {
      if (e.kazanc) { o.bosluk = Math.max(o.bosluk, g.t - sonOdul); sonOdul = g.t; }
      if (e.ad === 'patladi') { o.patla++; o.onar += e.onar; o.sonAnda += e.sonAnda; }
      if (e.ad === 'patladi' || e.ad === 'zincir' && e.n >= 6) o.ilkBuyuk = Math.min(o.ilkBuyuk, g.t);
      if (e.ad === 'yandi') { o.yandi++; o.korYandi += e.kor; }
      if (e.ad === 'sans') o.sans++;
    }
    g.olay.length = 0;
  }
  return Object.assign(o, { sure: g.t, puan: g.puan, blok: g.blok, zincir: g.enZincir, kat: g.enPatlama });
}
const tur = +process.argv[2] || 100, q = (a, p) => a.slice().sort((x, y) => x - y)[Math.min(a.length - 1, a.length * p | 0)];
const tablo = {};
for (const ad in BOT) {
  const s = []; for (let t = 1; t <= tur; t++) s.push(oyna(ad, t));
  const m = k => s.reduce((a, x) => a + x[k], 0) / tur;
  tablo[ad] = { 'süre %10': q(s.map(x => x.sure), .1) | 0, 'süre orta': q(s.map(x => x.sure), .5) | 0, 'süre %90': q(s.map(x => x.sure), .9) | 0, 'puan orta': q(s.map(x => x.puan), .5), 'puan %90': q(s.map(x => x.puan), .9),
    blok: +m('blok').toFixed(1), zincir: +m('zincir').toFixed(1), 'en kat': +m('kat').toFixed(1), patlama: +m('patla').toFixed(1), onarım: +m('onar').toFixed(1), 'son anda': +m('sonAnda').toFixed(2), 'kor yandı': +m('korYandi').toFixed(1), elmas: +m('sans').toFixed(1),
    'ilk büyük <30sn': s.filter(x => x.ilkBuyuk <= 30).length * 100 / tur + '%', 'ilk büyük en geç': +Math.max(...s.map(x => x.ilkBuyuk)).toFixed(1), 'en uzun boşluk': +Math.max(...s.map(x => x.bosluk)).toFixed(1) };
}
const ad = Object.keys(tablo); for (const k in tablo.acemi) console.log(k.padEnd(18), ad.map(a => String(tablo[a][k]).padStart(11)).join(''));
console.log(' '.repeat(18), ad.map(a => a.padStart(11)).join(''));
