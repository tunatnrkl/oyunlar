// Oyunu baştan sona oynayan bot. node araclar/bot.js [rahat|durmadan] [tohum] [ayrinti]
// Bot yalnızca gördüğü yerdeki değerlileri bilir. Reklam düğmesine hiç basmaz.
const G = require('./yukle.js'); const { GW, GH, BOLGE, DEGERLI, URUN, MALZEME, DONANIM, BINA, FIYAT, KG, M } = G;
const tarz = process.argv[2] || 'durmadan', tohum = +(process.argv[3] || 1), ayr = process.argv[4];
const P = tarz === 'rahat' ? { m: .85, tepki: .55, islem: 5, giris: 6, pay: 1.45, gez: .3, durak: .13, kacis: .8 } : { m: .97, tepki: .32, islem: 2, giris: 2.5, pay: 1.2, gez: .12, durak: .04, kacis: .95 };
const R = G.rastgele(tohum * 7919); Math.random = R;
const yeni = []; let O; const sa = t => (t / 3600).toFixed(2) + 's';
const kayit = (y, onem = 1) => { yeni.push([O.S.sure, y]); if (ayr) console.log(sa(O.S.sure).padStart(6), y, '| para', O.S.para, 'dalış', O.S.dalis, 'don', O.S.don.join(',')); };
const olum = {};
O = new G.Oyun(G.dunyaKur(), null, (a, v) => {
  if (!O) return;
  if (a === 'donanim') kayit(`${DONANIM[v].ad} ${O.S.don[v]}`); else if (a === 'kuruldu') kayit('BİNA ' + v.ad); else if (a === 'bolge') kayit('BÖLGE ' + BOLGE[v].ad); else if (a === 'ozel') kayit(v.tur + v.no);
  else if (a === 'gizli') kayit('gizli batık ' + v.z); else if (a === 'bekciYendi') kayit('BEKÇİ ' + G.BEKCI[v].ad); else if (a === 'al' && v.ilk) kayit('ilk ' + v.d.ad); else if (a === 'istasyon') kayit('istasyon ' + v); else if (a === 'son') kayit('SON'); else if (a === 'zincir') kayit('zincir');
  else if (a === 'urun' && !O.S.tanit['u_' + v.id]) { O.S.tanit['u_' + v.id] = 1; kayit('ilk ' + v.ad); } else if (a === 'takas' && !O.S.tanit['m_' + v]) { O.S.tanit['m_' + v] = 1; kayit('ilk takas ' + v); } else if (a === 'olum') { olum[v.neden] = (olum[v.neden] || 0) + 1; if (ayr) console.log('   ÖLÜM', v.neden, v.y | 0, sa(O.S.sure)); }
});
const D = O.D, DT = 1 / 30; const g = { x: 0, y: 0, m: 0 }; const T = new Float32Array(GW * GH);
const kare = (x, y) => Math.max(0, y | 0) * GW + Math.max(0, Math.min(GW - 1, x | 0));
const bekle = s => { g.m = 0; for (let t = 0; t < s; t += DT) O.adim(DT, g); };
function yuru(x) { let n = 0; while (Math.abs(O.K.x - x) > .4 && n++ < 1500) { g.x = Math.sign(x - O.K.x); g.y = 0; g.m = 1; O.adim(DT, g); } g.m = 0; }
function gorus(x, y, a, b) { const l = Math.hypot(a - x, b - y); const dx = (a - x) / l, dy = (b - y) / l; for (let t = .3; t < l; t += .3) { const px = x + dx * t, py = y + dy * t; if (G.yogAt(D, px - dy * .45, py + dx * .45) > .5 || G.yogAt(D, px + dy * .45, py - dx * .45) > .5) return false; } return true; }
function yonal(U) {        // uzaklık alanında inerken görülen en ileri kareye yönel
  const K = O.K; let i = kare(K.x, K.y), en = 1e9; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const j = i + a + b * GW; if (j > 0 && U[j] < en) { en = U[j]; } } if (en > 1e8) return false;
  let j = i, h = null; if (U[j] > 1e8) for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (U[i + a + b * GW] === en) j = i + a + b * GW;
  for (let n = 0; n < 9; n++) { const x = j % GW + .5, y = (j / GW | 0) + .5; if (n < 2 || gorus(K.x, K.y, x, y)) h = [x, y]; else break; let e = U[j], k = j; for (const o of [1, -1, GW, -GW, GW + 1, GW - 1, -GW + 1, -GW - 1]) if (U[j + o] < e) { e = U[j + o]; k = j + o; } if (k === j) break; j = k; }
  const dx = h[0] - K.x, dy = h[1] - K.y, l = Math.hypot(dx, dy) || 1; g.x = dx / l; g.y = dy / l; g.m = P.m; return true;
}
function kacin() {        // görünen tehlikeden sapma
  const K = O.K; let sx = 0, sy = 0;
  for (const c of O.canli) { const u = Math.hypot(c.x - K.x, c.y - K.y); if (u > 7) continue; const kr = c.tur === 'kopek' || c.tur === 'derink'; if (kr && (c.st === 'gez') && u < 6.5) g.m = Math.min(g.m, .45); if (kr && c.st === 'atil' && R() < P.kacis) { sx += -Math.sin(c.yon) * 2; sy += Math.cos(c.yon) * 2; } const r = kr ? 2.5 : c.tur === 'kestane' ? 1.3 : 2.3; if (u < r && R() < P.kacis) { sx += (K.x - c.x) / u * 1.6; sy += (K.y - c.y) / u * 1.6; } }
  if (K.y > 372 && K.y < 462) for (const b of D.baca) if (O.bacaFaz(b) > .2 && Math.abs(b.x - K.x) < 1.6 && K.y < b.y + 1 && K.y > b.y - b.h - 1) { sx += Math.sign(K.x - b.x || 1) * 2; }
  if (sx || sy) { const a = g.x * g.m + sx, b = g.y * g.m + sy, l = Math.hypot(a, b) || 1; g.x = a / l; g.y = b / l; g.m = Math.max(g.m, .7); }
}
let sure0 = 0;
function git(U, dur, yakinlik, en = 90) {   // hedefe yüz; dur() doğruysa kes
  const t0 = O.t; let son = O.t, em = 1e9, sap = 0;
  while (O.t - t0 < en) {
    if (O.olu) return 'olu'; if (O.savas && !git.kac) return 'savas'; if (dur && dur()) return 'dur';
    if (!yonal(U)) return 'yol'; const u = U[kare(O.K.x, O.K.y)]; if (u <= yakinlik) return 'vardi'; if (u < em - .5) { em = u; son = O.t; }
    if (O.t - son > 6) { sap = O.t + .8; son = O.t; if (++git.n > 6) return 'takildi'; } if (O.t < sap) { const a = R() * 6.28; g.x = Math.cos(a); g.y = Math.sin(a); }
    kacin(); for (let k = 0; k < 3; k++) O.adim(DT, g); if (R() < P.durak / 10) bekle(.8);
  } return 'uzun';
}
const alan = (x, y) => { let i = kare(x, y); const l = []; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const j = i + a + b * GW; if (D.yog[j] < 118) l.push(j); } return l.length ? G.uzaklik(D, l, T) : null; };
const sinir = () => Math.min(O.basSinir(), O.isiSinir() + (O.sev('isitici') > 3 ? 14 : 5));
const donmeli = () => O.K.y > O.basSinir() + 1 || O.S.hava < O.donusHava() * P.pay + 3 || O.S.can < O.enCan() * .36 || O.S.isi < .3;
// ihtiyaç: sıradaki yükseltmelerin ham madde ağacı
function ihtiyac(kac) {
  const S = O.S, ham = {}, urun = {}, mal = {}, var_ = {}; for (const k of Object.keys(G.AD)) var_[k] = O.var(k) + S.tez.flat().reduce((t, j) => t + (j.u === k ? j.n : 0), 0);
  const al = (k, n) => { const v = Math.min(n, var_[k]); var_[k] -= v; n -= v; if (!n) return; const m = MALZEME.find(q => q.id === k), u = URUN.find(q => q.id === k); if (m) { mal[k] = (mal[k] || 0) + n; for (const i in m.g) al(i, m.g[i] * n); } else if (u) { urun[k] = (urun[k] || 0) + n; for (const i in u.g) al(i, u.g[i] * n); } else ham[k] = (ham[k] || 0) + n; };
  DONANIM.map((d, i) => i).sort((a, b) => S.don[a] - S.don[b]).slice(0, kac).forEach(i => { if (S.don[i] >= 5 && S.don[i] < 12) { const b = G.bedel(i, Math.max(7, S.don[i] + 1)); if (b.mal) for (const k in b.mal) al(k, b.mal[k]); } });
  return { ham, urun, mal, kalan: var_ };
}
function kasaba() {
  const S = O.S; let is = 0; const yap = () => { is++; bekle(P.islem); };
  yuru(-4.5); bekle(P.giris * .5); O.eylem({ id: 'hava' });
  for (let tur = 0; tur < 2; tur++) {
    if (S.bina.atolye) { const n = ihtiyac(6); if (Object.keys(n.urun).some(k => O.yeter(URUN.find(u => u.id === k).g, 1))) { yuru(BINA[4].x); bekle(P.giris); for (const u of URUN) if (n.urun[u.id] && O.uret(u.id, n.urun[u.id])) yap(); } }
    if (S.bina.koy) { const n = ihtiyac(6); if (Object.keys(n.mal).some(k => O.yeter(MALZEME.find(u => u.id === k).g, 1))) { yuru(BINA[5].x); bekle(P.giris); for (const m of MALZEME) if (n.mal[m.id] && O.takas(m.id, n.mal[m.id])) yap(); } }
    const n = S.bina.atolye ? ihtiyac(6) : null, sec = {}; let v = 0;
    for (const d of DEGERLI) { const k = n && S.don.some(q => q >= 4) ? n.kalan[d.id] : O.var(d.id); const s = Math.min(k, O.var(d.id)); if (s > 0) { sec[d.id] = s; v += s; } }
    if (v) { yuru(-14.5); bekle(P.giris); bekle(P.islem); O.sat(sec); }
    if (S.bina.atolye) O.ambar();
    let al = []; const siraMi = i => S.don[i] <= Math.min(...S.don) + (i === 3 || i === 5 ? 1 : 2);
    for (; ;) { const i = DONANIM.map((_, i) => i).filter(i => O.alinir(i) && siraMi(i)).sort((a, b) => S.don[a] - S.don[b])[0]; if (i === undefined) break; const b = G.bedel(i, S.don[i] + 1); const nx = BINA.find(q => q.para && !S.bina[q.id]); if (b.para && nx && O.binaGorunur(nx) && S.don[i] >= 4 && S.para < nx.para + b.para && Math.min(...S.don) >= 3) break; if (!al.length) { yuru(-21); bekle(P.giris); } O.donAl(i); al.push(i); yap(); }
    for (const b of BINA) if (b.para && !S.bina[b.id] && O.binaGorunur(b) && S.para >= b.para) { yuru(b.x); O.eylem({ id: 'yap', b: b.id }); bekle(P.giris); tur = -1; }
    if (S.bina.market) { let y = 0; const st = S.para > 6000 || Math.min(...S.don) >= 6; if (st) for (const id of ['yedek', 'yedek', 'fisek']) if (S.esya[id] < 2 && S.para > 1200 && O.marketAl(id)) { if (!y++) { yuru(-42.5); bekle(P.giris); } bekle(1); } }
  }
  for (let z = 2; z < 10; z++) if (O.don('dalgic', 0) && !(S.ist >> z & 1) && S.para >= G.ISTASYON_F[z] + 300) O.istasyonAl(z);
  yuru(-9); bekle(1); O.eylem({ id: 'kaydet' }); yuru(-4.5); O.eylem({ id: 'hava' });
}
function savas() {
  if (O.isiSinir() + 14 < O.savas.a.y || O.basSinir() < O.savas.a.y + 6) return 'kac';
  const K = O.K; let t0 = O.t, algi = [], son = 0;
  while (O.savas && !O.olu && O.t - t0 < 240) {
    const w = O.savas, a = w.a; if (O.S.can < O.enCan() * .25 && O.savas.asama < 2) return 'kac';
    let hx = 0, hy = 0; const ti = O.isaret.filter(i => i.t > -.3 && i.s - i.t > P.tepki);
    if (w.st === 'yorgun') { const u = Math.hypot(w.x - K.x, w.y - K.y); hx = (w.x - K.x) / u * 2; hy = (w.y - K.y) / u * 2; if (u < 2.2) hx = hy = 0; }
    else { const mx = a.x + (K.x > a.x ? 1 : -1) * a.rx * .35, cp = D.cep.filter(c => c.arena).sort((p, q) => Math.hypot(p.x - a.x, p.y - a.y) - Math.hypot(q.x - a.x, q.y - a.y))[0]; if (O.S.hava < O.enHava() * .5) { hx = (cp.x - K.x) * .4; hy = (cp.y + .7 - K.y) * .4; } else { hx = (mx - K.x) * .15; hy = (a.y + 1 - K.y) * .15; } const u = Math.hypot(w.x - K.x, w.y - K.y); if (u < 4) { hx += (K.x - w.x) / u; hy += (K.y - w.y) / u; } }
    for (const i of ti) { if (i.tip === 'daire') { const u = Math.hypot(K.x - i.x, K.y - i.y) || .1; if (u < i.r + .8) { hx += (K.x - i.x) / u * 4 + .3; hy += (K.y - i.y) / u * 3; } } else if (i.tip === 'bant') { if (Math.abs(K.y - i.y) < i.r + .7) hy += (Math.abs(K.y - i.y) < .3 ? (K.y > a.y ? -1 : 1) : Math.sign(K.y - i.y)) * 5; } else if (i.tip === 'sutun') { if (Math.abs(K.x - i.x) < i.r + .6) hx += (Math.abs(K.x - i.x) < .3 ? (K.x > a.x ? -1 : 1) : Math.sign(K.x - i.x)) * 5; } else if (i.r) { const l = Math.hypot(i.hx - i.x, i.hy - i.y) || 1, nx = -(i.hy - i.y) / l, ny = (i.hx - i.x) / l, s = (K.x - i.x) * nx + (K.y - i.y) * ny; if (Math.abs(s) < 3) { const y = K.y + ny * 3 > a.y + a.ry * .8 || K.y + ny * 3 < a.y - a.ry * .8 ? -1 : 1; const q = Math.abs(s) < .4 ? y : Math.sign(s); hx += nx * q * 5; hy += ny * q * 5; } } }
    for (const p of O.mermi) { const u = Math.hypot(p.x - K.x, p.y - K.y); if (u < 2.6) { const s = (K.x - p.x) * -p.vy + (K.y - p.y) * p.vx; hx += -p.vy * Math.sign(s || 1) * .7; hy += p.vx * Math.sign(s || 1) * .7; } }
    const l = Math.hypot(hx, hy); if (l > .15) { g.x = hx / l; g.y = hy / l; g.m = Math.min(1, l); } else g.m = 0; O.adim(DT, g); O.adim(DT, g);
  } return O.olu ? 'olu' : 'bitti';
}
const bk = [0, 0, 0, 0, 0]; const yasak = {};
function dalis() {
  const S = O.S; git.n = 0; git.kac = 0; const lim = sinir(); let z = G.bolgeNo(Math.min(lim - 3, 639)); while (z > 0 && !acikBolge(z)) z--;
  // çanla in
  if (O.don('dalgic', 0)) { let i = 0; for (let k = 2; k <= z; k++) if (S.ist >> k & 1) i = k; const iht = ihtiyac(6).ham; if (i && Object.keys(iht).length && R() < .75) { const l = DEGERLI.filter(d => iht[d.id]); const zs = l.map(d => +Object.keys(d.b).filter(b => b <= z).sort((a, b) => d.b[b] - d.b[a])[0]).filter(q => q >= 0); if (zs.length) { const hz = zs[R() * zs.length | 0]; if (hz < z) i = 0; for (let k = 2; k <= hz; k++) if (S.ist >> k & 1) i = k; } } if (i) { yuru(-1.2); bekle(1.5); O.canla(i); bekle(3); } }
  if (O.K.mod === 'yuru') { yuru(2.6); g.x = .6; g.y = .8; g.m = 1; for (let k = 0; k < 60; k++) O.adim(DT, g); }
  // ilerleme hedefi: sıradaki kapı
  const sy = sinirKapi(); let isle = false;
  if (sy && sy.y + 6 < lim && sy.hazir) { isle = true; const f = alan(sy.x, sy.y - 4); if (f) { const r = git(f, donmeli, 1.5, 160); if (r === 'savas') { const s = savas(); bk[sy.no]++; if (O.olu) return; } else if (r === 'vardi') { const t0 = O.t, z0 = O.K.y; while (O.K.y < sy.y + 4 && O.t - t0 < 25 && !O.olu) { g.x = Math.max(-1, Math.min(1, (sy.x + .5 - O.K.x))) * .5; g.y = 1; const l = Math.hypot(g.x, g.y); g.x /= l; g.y /= l; g.m = 1; O.adim(DT, g); if (O.savas) { savas(); bk[sy.no]++; break; } } } } }
  if (O.olu) return;
  if (S.enDerin > 600 && O.don('bekci', 4) && lim >= 640) for (const c of D.zincir) { const f = alan(c.x, c.y - 1.5); if (f) { git(f, () => O.S.hava < O.donusHava() * 1.05, 1); bekle(75 / O.kesGuc() + 1); } }
  let bos = 0;
  while (!O.olu && !donmeli() && !O.savas) {
    const n = ihtiyac(6).ham, K = O.K, hiz = O.enHiz() * .8; let en = null, ep = 0;
    const hi = O.S.hava - O.donusHava() * P.pay;
    const U = G.uzaklik(D, [kare(K.x, K.y)].concat(D.yog[kare(K.x, K.y)] < 118 ? [] : [kare(K.x + 1, K.y), kare(K.x - 1, K.y), kare(K.x, K.y - 1)].filter(j => D.yog[j] < 118)), T2);
    const yk = O.enYuk() - O.yuk();
    for (const o of D.ozel) if (o.y < lim && !O.don(o.tur, o.no) && !yasak['o' + o.tur + o.no] && O.kes[kare(o.x, o.y)]) { const u = en8(U, o.x, o.y); if (u < 60) { const p = 400 / (u + 4); if (p > ep) { ep = p; en = o; } } }
    for (const d of D.dugum) { if (Math.abs(d.y - K.y) > 60 || d.y > lim || !O.varMi(d) || yasak[d.no] === S.dalis || !O.kes[kare(d.x + Math.sin(d.a) * .8, d.y - Math.cos(d.a) * .8)]) continue; const t = DEGERLI[d.t]; if (t.kg > yk) continue; const u = en8(U, d.x + Math.sin(d.a) * .8, d.y - Math.cos(d.a) * .8); if (u > 70) continue; const p = (t.f * (n[t.id] ? 5 : 1)) / t.kg * Math.min(10, t.kg + 3) / (u / hiz + t.s / O.kesGuc() + 1.2) * (.7 + R() * .6); if (p > ep) { ep = p; en = d; } }
    if (yk < 1) break; const enaz = Math.min(...DEGERLI.filter(d => d.b[z]).map(d => d.kg)); if (O.yuk() > O.enYuk() * .9 && yk < enaz + 1) break;
    if (en && R() > P.gez * .3) { const f = alan(en.x + Math.sin(en.a || 0) * .8, en.y - Math.cos(en.a || 0) * .8); if (!f) { yasak[en.no] = S.dalis; continue; } const r = git(f, donmeli, .8, 60); if (r === 'olu') return; if (r === 'savas') { savas(); continue; } if (r !== 'vardi') { yasak[en.tur ? 'o' + en.tur + en.no : en.no] = S.dalis; if (r === 'dur') break; if (git.n > 6) break; continue; }
      const t0 = O.t, ts = en.tur ? 3 : DEGERLI[en.t].s / O.kesGuc() + 1.2; while (O.t - t0 < ts && !O.olu && (en.tur ? !O.don(en.tur, en.no) : O.varMi(en)) && !O.savas) { const u = Math.hypot(en.x - O.K.x, en.y - O.K.y); g.x = (en.x - O.K.x) / u; g.y = (en.y - O.K.y) / u; g.m = u > 1.1 ? .4 : 0; kacin2(); O.adim(DT, g); } if (!en.tur && O.varMi(en)) yasak[en.no] = S.dalis; bos = 0; }
    else { // keşif: görülmemiş suya git
      let h = null; for (let k = 0; k < 160; k++) { const x = 5 + R() * (GW - 10) | 0, y = Math.max(5, Math.min(lim - 2, (z ? BOLGE[Math.max(0, z - (R() < .3 ? 1 : 0))].y : 5) + R() * 50)) | 0, i = y * GW + x; if (D.er[i] && D.yog[i] < 100 && !O.kes[i] && U[i] < 80) { if (!h || U[i] < h[2]) h = [x, y, U[i]]; if (k > 60 && h) break; } }
      if (!h) { const gz = D.gizli.find(q => !O.don('gizli', q.z) && q.y < lim && U[kare(q.ag.x, q.ag.y)] < 90 && !yasak['g' + q.z]); if (gz) { yasak['g' + gz.z] = 1; const f = alan(gz.ag.x, gz.ag.y); if (f && git(f, donmeli, 1) === 'vardi') { const t0 = O.t; while (O.t - t0 < 30 && !O.don('gizli', gz.z) && !O.olu && !donmeli()) { const u = Math.hypot(gz.x - O.K.x, gz.y - O.K.y); g.x = (gz.x - O.K.x) / u; g.y = (gz.y - O.K.y) / u; g.m = 1; O.adim(DT, g); } } continue; } if (en) { z = z; } if (++bos > 3) break; const l = D.acik[Math.max(0, z - (R() < .3 ? 1 : 0))].filter(p => p[1] < lim - 2); if (!l.length) { z = Math.max(0, z - 1); continue; } const f = alan(...l[R() * l.length | 0]); if (f) git(f, () => donmeli() || O.K.y > lim, 2, 15); continue; }
      const f = alan(h[0] + .5, h[1] + .5); if (!f || git(f, donmeli, 1.5, 40) === 'savas') { savas(); } if (git.n > 6) break; }
  }
  if (O.olu) return;
  if (O.don('dalgic', 3) && O.yuk() > O.enYuk() * .7 && !O.balon) { O.eylem({ id: 'balon' }); }
  if (O.S.hava < O.donusHava() * 1.05 && S.esya.yedek) O.eylem({ id: 'yedek' });
  // dönüş
  const db = [O.K.x.toFixed(1), O.K.y.toFixed(1), O.cikisUzak() | 0].join(' '); globalThis.db = db;
  git.kac = 1; git.n = 0;
  for (let k = 0; k < 8 && !O.olu && O.K.mod === 'yuz' && !O.binis; k++) { const r = git(D.U, () => O.eylemler().some(e => e.id === 'cik'), .6, 240); if (r === 'savas') { savas(); continue; } const c = O.eylemler().find(e => e.id === 'cik'); if (c) { O.eylem(c); bekle(2.5); break; } if (r === 'olu') return; if (r === 'vardi' || O.K.y < 1) break; }
  let n = 0; while (!O.olu && O.K.mod === 'yuz' && n++ < 2500) { g.x = -1; g.y = O.K.y > .5 ? -.8 : 0; const l = Math.hypot(g.x, g.y); g.x /= l; g.y /= l; g.m = 1; O.adim(DT, g); }
}
const T2 = new Float32Array(GW * GH); const en8 = (U, x, y) => { let e = 1e9; const i = kare(x, y); for (const o of [0, 1, -1, GW, -GW]) e = Math.min(e, U[i + o] ?? 1e9); return e; };
function kacin2() { const s = [g.x, g.y, g.m]; kacin(); }
function acikBolge(z) { for (let b = 1; b <= z; b++) { const x = D.delik[b], y = BOLGE[b].y; if (D.yog[y * GW + x] > 118) return false; } return true; }
function sinirKapi() { for (let b = 1; b < 10; b++) { const x = D.delik[b], y = BOLGE[b].y; if (D.yog[y * GW + x] > 118) return b % 2 ? { x, y, no: -1, hazir: O.sev('kesici') >= b } : { x, y: y - 7, no: b / 2 - 1, hazir: O.sev('kesici') >= G.BEKCI[b / 2 - 1].onSev && O.sev('giysi') >= G.BEKCI[b / 2 - 1].onSev } } return O.don('bekci', 4) ? null : { x: 36, y: 604, no: 4, hazir: O.sev('kesici') >= 11 && O.sev('giysi') >= 12 }; }
let ol = 0; const ZS = [];
while (!O.S.son && O.S.sure < (+process.env.SAAT || 20) * 3600) { const t0 = O.S.sure, p0 = O.S.kazanc; kasaba(); dalis(); if (O.olu) { bekle(0); const s = O.S.sure; O.sonaDon(); O.S.sure = s + 5; } if (!O.olu && O.K.mod === 'yuz') { console.log('SUDA KALDI', db); O.ol('hava'); O.sonaDon(); } ZS.push(O.S.sure - t0); if (O.S.sure - t0 > 1500) console.log('UZUN DALIŞ', O.S.dalis, (O.S.sure - t0) | 0, O.K.x, O.K.y, sa(t0), !!O.savas); if (ayr === 'cok') console.log('  dalış', O.S.dalis, 'süre', (O.S.sure - t0) | 0, 'kazanç', O.S.kazanc - p0, 'derin', O.S.enDerin | 0, 'depo', JSON.stringify(O.S.depo)); }
let bs = [0, 0, '']; for (let i = 1; i < yeni.length; i++) { const f = yeni[i][0] - yeni[i - 1][0]; if (f > bs[0]) bs = [f, yeni[i - 1][0], yeni[i - 1][1] + ' → ' + yeni[i][1]]; }
const bz = BOLGE.map(b => (yeni.find(q => q[1] === 'BÖLGE ' + b.ad) || [NaN])[0] / 3600).map(v => v.toFixed(1)).join(' ');
console.log(JSON.stringify({ tarz, tohum, bitti: !!O.S.son, saat: +(O.S.sure / 3600).toFixed(2), dalis: O.S.dalis, olum, bolgeSaat: bz, enUzunBosluk_dk: +(bs[0] / 60).toFixed(1), nerede: sa(bs[1]) + ' ' + bs[2], ortDalis: +(ZS.reduce((a, b) => a + b, 0) / ZS.length).toFixed(0), para: O.S.para, kazanc: O.S.kazanc, don: O.S.don.join(','), sayfa: O.S.sayfa.toString(2).split('1').length - 1, kemik: O.S.kemik.toString(2).split('1').length - 1, dalgic: O.S.dalgic, gizli: O.S.gizli.toString(2) }));
