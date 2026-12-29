// Oyunun kurallarıyla oynayan iki bot: rahat ve usta. Yalnızca açılmış kareleri görür, yalnızca oyuncunun yapabildiğini yapar.
const K = require('../kaynak/kural.js'), V = require('../kaynak/veri.js');
const { EN, BOY, ix, DX, DY } = K;
const TIP = {
  rahat: { bag: .74, can: .33, dur: .20, ui: 3.2, pay: 1.5, tepki: .85, gecikme: .55, sat: .9, alt: 11 },
  usta: { bag: .82, can: .4, dur: .05, ui: 1.1, pay: 1.12, tepki: .98, gecikme: .25, sat: 1, alt: 9 },
};
const W = 52, M = new Float64Array(EN * 110), ON = new Int8Array(EN * 110);

function bot(tohum, tipAd, ayar = {}) {
  const tip = TIP[tipAd], r = K.zar(tohum * 13 + (tipAd === 'usta' ? 7 : 1)), dt = ayar.dt || .05;
  let o = K.yeni(tohum, ayar.kural == null ? 1 : 2, ayar.kural);
  const BAZ = () => K.DAG.taban, KY = k => { const n = o.nesne.find(q => q.t === 'kamp' && q.k === k); return n.y; }, sonDag = () => o.dag === V.DAG.length;
  const G = { dag: [], indir: 0, yeni: [], sure: {}, cikis: [], neden: {}, tip: tipAd, tohum, akce: [], kaynak: {} };
  const ilk = ad => { if (G.sure[ad] === undefined) { G.sure[ad] = o.sure; G.yeni.push([o.sure, ad]); } };
  let plan = [], bekle = 0, dusunT = 0, cikisBas = 0, tehT = 0, tehKarar = true, sonTeh = null, donme = false, oncekiY = 0, sikis = 0, kara = new Map(), isGun = 0, kotu = {}, sonYuk = 0, bosluk = 0, calis = false, gecis = 0, inatS = 0;

  // ---- ihtiyaç hesabı ----
  const hedefSev = p => p === 'mont' ? 12 : tip.alt === 11 || p === 'matara' && o.sev.mont >= 12 ? 11 : 10;
  function sirala() { return V.PARCA_SIRA.filter(p => o.sev[p] < Math.max(6, hedefSev(p))).sort((a, b) => (o.sev[a] - (a === 'mont' ? 1.5 : 0)) - (o.sev[b] - (b === 'mont' ? 1.5 : 0))); }
  function malzemeIht(kac) { const c = {}; for (const p of sirala().slice(0, kac)) { if (o.sev[p] < 6) continue; const top = kac > 6 ? hedefSev(p) : o.sev[p] + 1; for (let s = o.sev[p] + 1; s <= Math.max(top, o.sev[p] + 1); s++) { const q = K.istek(p, s); for (const m in q) c[m] = (c[m] || 0) + q[m]; } } for (const m in c) c[m] = Math.max(0, c[m] - (o.malzeme[m] || 0)); return c; }
  function esyaIht(kac) { const m = malzemeIht(kac), c = {}; for (const k in m) for (const e in V.MALZEME[k].ic) c[e] = (c[e] || 0) + V.MALZEME[k].ic[e] * m[k]; if (kac > 6 || o.sev.mont >= 11) c.tac = 3; for (const e in c) { let v = o.esya[e] || 0; for (const g of o.goz) if (g && g.e === e) v += g.n; c[e] = Math.max(0, c[e] - v); } return c; }
  function tasIht(kac) { const e = esyaIht(kac), c = {}; for (const k in e) for (const t in V.ESYA[k].ic) c[t] = (c[t] || 0) + V.ESYA[k].ic[t] * e[k]; return c; }
  const paraGerek = () => V.PARCA_SIRA.some(p => o.parcaAcik[p] && o.sev[p] < 6) || Object.keys(o.arsa).length > 0 || o.kampOn.some((k, i) => !k && KY(i) < o.say.enY) && o.para < 2e5;

  // ---- köy ----
  function koyIsleri() {
    let is = 0; const ui = n => { is += n * tip.ui; };
    if (K.rafaAl(o)) ui(1);
    const kur = () => { for (const b of Object.keys(o.arsa)) if (o.para >= K.arsaF(b) && K.kur(o, b)) { ilk('bina ' + b); ui(1.5); } };
    const yuks = () => { let d = true; while (d) { d = false; for (const p of sirala()) { if (!o.parcaAcik[p]) continue; const q = K.yukseltDurum(o, p); if (q.olur && K.yukselt(o, p)) { bosluk = 0; ilk('sev ' + p + ' ' + o.sev[p]); ui(1); d = true; break; } if (p === 'mont' && q.para && K.metre(o.say.enY) > K.montSinir(o) - 100 && !q.olur && bosluk < 9) break; } } };
    const pis = () => { if (!o.acik.atolye) return; let tur = 0; while (o.goz.includes(null) && tur++ < 9) { let ok = false; for (const kac of [1, 2, 3, 9]) { const e = esyaIht(kac); for (const k of Object.keys(e).sort((a, b) => e[b] - e[a])) if (e[k] > 0 && K.pisir(o, k, e[k])) { ui(1); ok = true; break; } if (ok) break; } if (!ok) { if (!o.say.esya && K.pisir(o, 'toka', 1)) continue; break; } } };
    const tak = () => { if (!o.acik.takas) return; for (const kac of [1, 2, 9]) { const m = malzemeIht(kac); for (const k in m) if (m[k] > 0 && K.takas(o, k, m[k])) { ilk('malzeme ' + k); ui(.8); } } };
    kur(); tak(); yuks(); pis();
    // satış: ihtiyaç fazlası
    if (Object.keys(o.canta).length || Object.keys(o.sandik).length) {
      let kazanc = 0; const iht = o.acik.atolye ? tasIht(paraGerek() ? 2 : 9) : {};
      if (o.arsa.atolye || o.acik.atolye && !o.say.esya) { iht[3] = Math.max(iht[3] || 0, 2); iht[4] = Math.max(iht[4] || 0, 1); }
      for (let k = 1; k <= 15; k++) { const f = K.tasVar(o, k) - (iht[k] || 0); if (f > 0) kazanc += K.sat(o, k, f); }
      for (const k of Object.keys(o.canta)) K.sandiga(o, k, 999); if (kazanc) { ui(o.acik.atolye ? 1.6 : 1); G.akce.push([o.sure, kazanc]); }
    }
    ui(ipAl(.5)); kur(); yuks(); ui(ipAl(paraGerek() ? .5 : 1));
    if (o.acik.atolye) { const f = V.GOZ_FIYAT[o.goz.length]; if (f && o.para > f && !paraGerek() && K.gozAl(o)) { ilk('göz ' + o.goz.length); ui(1); } }
    if (o.acik.evler) for (let n = 0; n < 4; n++) if (!paraGerek() && K.yardimVer(o, n)) { ilk('yardım ' + n); ui(1); }
    if (o.acik.kamp && o.acilis >= 5) for (const t of ['fisek', 'corba', 'sargi']) if (o.tuket[t] < (t === 'corba' && zirveye() ? 5 : 2) && o.para > K.kampFiyat(o, t) * (paraGerek() ? 60 : 5)) { K.tuketAl(o, t); ilk('aldı ' + t); }
    K.corbaIc(o); K.kaydet(o); ui(2); is += 8 * (tip === TIP.rahat ? 1.3 : .8); // binalar arası yürüyüş
    bekle += is * (.7 + r() * .6);
  }

  // ---- ip ---- hedefe yetecek istasyon malzemesini alır; paranın en çok yarısını buna ayırır
  const ustu = y => { let e = 0; for (const q of K.duraklar(o)) if (q[1] <= y) e = Math.max(e, q[1]); return e; };
  const ulasim = () => K.ipUst(o) + K.ipUzun(o) * (1 + K.baglaHak(o) * tip.bag) - 2;
  function ipAl(kat) { if (K.armagan(o)) { G.arm = (G.arm || 0) + 1; return 1; } const tav = tepeOlur() ? K.TEPE : Math.min(K.TEPE, (K.montSinir(o) / 4 | 0) - BAZ()), ger = Math.min(12, Math.ceil((tav - K.ipUst(o) - K.ipUzun(o) * .9) / (K.ipUzun(o) * tip.bag))), eks = Math.max(ger, bosluk > 2 ? 1 : 0) - K.baglaHak(o); if (eks <= 0) return 0; const f = K.ipFiyat(o) + K.takimFiyat(o); let n = Math.min(eks, Math.floor(o.para * kat / f)); if (!K.baglaHak(o) && !n && o.para >= f) n = 1; if (n <= 0) return 0; const h = K.baglaHak(o) + n, a = K.tedarik(o, 'ip', Math.max(0, h + 1 - o.ipStok)) + K.tedarik(o, 'takim', Math.max(0, h - o.takim)); G.ipAl = (G.ipAl || 0) + a; return a ? 1 : 0; }
  // ---- iş yüksekliği ----
  let isY = 60, hedefTas = null;
  const zirveye = () => ulasim() >= K.TEPE - 3 && (sonDag() ? (o.esya.tac || 0) >= 3 : tepeOlur());
  const tepeOlur = () => K.montSinir(o) + 24 >= K.metre(K.TEPE - 2);
  function isSec() {
    let tav = Math.min(K.TEPE - 2, Math.floor((K.montSinir(o) - 32) / 4) - BAZ()); if (tepeOlur()) tav = K.TEPE - 2; tav = Math.min(tav, Math.max(10, ulasim() | 0)); hedefTas = null; const g = K.maxGuc(o) * (zirveye() ? 1.35 + .4 * o.tuket.corba : 1);
    // güçle çıkılabilen yükseklik
    let bas = 0; for (const n of o.nesne) if (n.t === 'kamp' && o.kampOn[n.k] && n.y < tav - 12) bas = Math.max(bas, n.y);
    let gc = 0, y = bas; { const d = ustu(tav - 8); if (d > bas) { gc = o.sev.eldiven >= 8 ? 0 : (d - bas) * V.GUC_KARE * V.CIK_GUC * K.gucKat(o, K.bolge(d)); bas = y = d; } } const pay = Math.min(.9, .62 + .05 * bosluk); while (y < tav) { gc += (V.GUC_KARE * 1.5 + (y > o.say.enY ? .5 * V.GUC_KIR * .8 : 0)) * K.gucKat(o, K.bolge(y)); if (gc > g * pay) break; y++; } tav = Math.min(tav, y);
    for (const b of V.BEKCI) if (b.y > 0 && tav > b.y + 8 && !o.bekci[V.BEKCI.indexOf(b)]) { tav = b.y + 4; break; }
    if (zirveye()) { isY = tav; return; } const enTav = tav;
    if (o.acik.atolye && !paraGerek() && o.sev.mont < 12 || o.sev.mont >= 12 || o.acik.atolye && r() < .6) {
      const t = tasIht(o.acik.takas ? 2 : 1); let e = null, ea = 0; for (const k in t) { const a = (t[k] - K.tasVar(o, k)) * V.TAS[k].agir; if (a > ea) { let v = false; for (let z = K.bolge(0); z <= K.bolge(tav); z++) if (V.BOLGE[z].tas[k]) v = true; if (v) { ea = a; e = k; } } }
      if (e) { hedefTas = +e; if (V.TAS[e].agir === 6) bosluk = 0; let en = 0, ez = 0; for (let z = K.bolge(0); z <= K.bolge(tav); z++) { const q = V.BOLGE[z].tas, s = Object.values(q).reduce((a, b) => a + b); const p = (q[e] || 0) / s * (z === K.bolge(tav) ? 1 : .95); if (p > en) { en = p; ez = z; } } tav = Math.min(tav, Math.max(14, ez * 100 - BAZ() + 90 - (isGun++ % 3) * 25)); }
    }
    // haritaya bakıp en verimli kuşağı seçer: görünen taşlar + bulutlu yerin ortalaması
    if (!hedefTas || bosluk && isGun % 2) { let en = -1, ey = tav; for (let y = tav; y > Math.max(10, tav - 170); y -= 14) { let d = 0; for (let b = Math.max(4, y - 34); b < Math.min(K.TEPE, y + 6); b++) { const zb = V.BOLGE[K.bolge(b)], ks = Object.keys(zb.tas); let ort = 0, tp = 0; for (const k of ks) { ort += zb.tas[k] * (hedefTas ? (+k === hedefTas ? 5e4 : 0) : V.TAS[k].fiyat / V.TAS[k].agir); tp += zb.tas[k]; } ort *= zb.yogun * .6 / tp; for (let x = 0; x < EN; x++) { const i = ix(x, b); if (!(o.F[i] & 1)) d += ort * .8; else if (o.O[i]) d += hedefTas ? (o.O[i] === hedefTas ? 5e4 : 0) : V.TAS[o.O[i]].fiyat / V.TAS[o.O[i]].agir; } } { let g = K.maxGuc(o) * .93 - y * 0; let bs = 0; o.kampOn.forEach((k, q) => { if (k && KY(q) < y - 12) bs = KY(q); }); bs = Math.max(bs, ustu(y - 8)); const m = K.gucKat(o, K.bolge(y)); g -= (y - bs) * 1.35 * V.GUC_KARE * (m + K.gucKat(o, K.bolge(bs))) / 2; d = Math.pow(d, .7) * Math.max(.02, Math.min(1, g / (V.GUC_KIR * m) / 60)) * (kotu[y / 14 | 0] || 1) / (30 + (y - bs) * .2); } if (d > en) { en = d; ey = y; } } tav = ey; }
    if (o.asansor && !bosluk) { let en = -1; o.kampOn.forEach((k, q) => { const y = KY(q) + 14; if (k && y <= tav + 10 && tav - y < 70) en = y; }); if (en > 0 && isGun++ % 3) tav = Math.min(K.TEPE - 2, en); }
    if (bosluk > 1) tav = 14 + r() * (enTav - 14) | 0; // çevre boşaldıysa başka yere bakar
    isY = Math.max(12, tav);
  }
  const degerTas = k => { let d = V.TAS[k].fiyat; if (o.acik.atolye) { const f = iht1[k] || 0; if (f > K.tasVar(o, k)) d = Math.max(d, 1500) * 4; } return d; };
  let iht1 = {};

  // ---- yol bulma: pencere içinde Dijkstra ----
  const YG = new Float64Array(EN * 110);
  function dijk(hedefY, sadece) {
    const d = o.d, y0 = Math.max(0, d.y - 40), h = Math.min(100, K.TEPE - y0), n = EN * h; YG.fill(Infinity, 0, n); ON.fill(-1, 0, n);
    const hk = [], ek = (i, c) => { let a = hk.length; hk.push([c, i]); while (a) { const b = a - 1 >> 1; if (hk[b][0] <= c) break; hk[a] = hk[b]; a = b; hk[a] = [c, i]; } };
    const cek = () => { const t = hk[0], s = hk.pop(); if (hk.length) { let a = 0; for (;;) { let b = 2 * a + 1; if (b >= hk.length) break; if (b + 1 < hk.length && hk[b + 1][0] < hk[b][0]) b++; if (hk[b][0] >= s[0]) break; hk[a] = hk[b]; a = b; } hk[a] = s; } return t; };
    const sogY = Math.max((K.montSinir(o)) / 4 + 4 - BAZ(), isY + 3), ipS = K.ipUst(o) + K.ipUzun(o) * .8, hak = K.baglaHak(o) > 0 && (d.y < hedefY - 6 || bosluk > 2) && !o.bk; const L = K.ipUzun(o), yk1 = K.duraklar(o).filter(q => q[1] > y0 - L && q[1] < y0 + h + L), men = (a, b) => { if (b <= L) return true; for (const q of yk1) if ((q[0] - a) * (q[0] - a) + (q[1] - b) * (q[1] - b) <= (L + .29) * (L + .29)) return true; return false; }; if (d.y >= isY - 12) calis = true; const s = (d.y - y0) * EN + d.x; YG[s] = 0; ek(s, 0); const hz = K.hizi(o, 0), z = K.bolge(d.y), sis = V.BOLGE[z].sertlik / K.sv(o, 'kazma');
    const hedef = []; const yk = K.cantaYer(o) - K.yuk(o), enDeger = V.TAS[+Object.keys(V.BOLGE[Math.min(z, K.bolge(isY))].tas).pop()].fiyat; let say = 0;
    while (hk.length && say++ < (calis ? 4800 : 2600)) {
      const [c, j] = cek(); if (c > YG[j]) continue; if (c > (calis ? 80 : 45)) break; const x = j % EN, y = y0 + (j / EN | 0), i = j + y0 * EN, gr = o.F[i] & K.GOR;
      if (sadece !== undefined) { if (i === sadece) { hedef.push([1, j]); break; } }
      else if (j !== s) {
        const k = o.O[i], nn = o.nesneAt.get(i), kr = kara.get(i);
        if (!(kr > o.sure) && y < sogY) {
          if (gr && k && V.TAS[k].agir <= yk) { const dv = degerTas(k) / V.TAS[k].agir ** .5; const yolda = !calis; if (dv > enDeger * (yolda ? .3 : .12)) { let ks = 0; for (let q = 0; q < 4; q++) { const a = x + DX[q], b = y + DY[q]; if (a >= 0 && a < EN && b < BOY && b >= 0 && o.O[ix(a, b)] === k) ks++; } hedef.push([dv / enDeger * (1 + ks * .2) / (c + (yolda ? 2.4 : 1.6)) + (y > d.y ? .01 : 0), j]); } }
          if (nn && gr && (c < 16 || nn.t === 'zirve' || nn.t === 'kamp' && c < 40) && (nn.t === 'eser' || nn.t === 'not' || nn.t === 'kayip' && o.sirt < 0 || nn.t === 'yuk' && yk > 2 || nn.t === 'kamp' && !o.kampOn[nn.k] && o.para >= K.kampAlan(nn.k) || nn.t === 'zirve' && (sonDag() ? (o.esya.tac || 0) >= 3 : !o.zirve))) hedef.push([(nn.t === 'zirve' ? 50 : 5) / (c + 2), j]);
        }
        if (!gr && calis && y > isY - 45 && y <= isY + 12 && y < sogY) hedef.push([.42 / (c + 2.5), j]);
        if (y >= Math.min(hedefY, d.y + 14, ipS) && d.y < hedefY - (calis ? 25 : 0)) hedef.push([(!calis ? (isY < 110 ? .3 : .75) : .24) / (c * .55 + 1.5) * 1.6, j]);
      }
      for (let q = 0; q < 4; q++) {
        const a = x + DX[q], b = y + DY[q]; if (a < 0 || a >= EN || b < y0 || b >= y0 + h || b < 1 && d.y > 0 || !o.bk && !men(a, b)) { if (hak && a >= 0 && a < EN && b >= 1 && b >= y0 && b < y0 + h && !men(a, b) && j !== s && y > d.y - 8 && !(kara.get(i) > o.sure) && !yk1.some(q => Math.hypot(q[0] - x, q[1] - y) < L * .55)) hedef.push([.12 * (1 + Math.max(-.6, (y - K.ipUst(o)) / L)) / (c * .55 + 1.5), j, 1]); continue; } const ni = ix(a, b), nj = j + DX[q] + DY[q] * EN; let m;
        if (!(o.F[ni] & K.GOR)) { if (K.disarida(a, b) || o.T[ni] === K.MUH) continue; m = 1 / hz + sis * .75; }
        else if (o.T[ni] === K.BOS) { m = 1 / (hz * (q === 2 ? 1.3 : 1)); if (o.F[ni] & K.ISLAK && o.sev.bot < 4) m *= q === 2 ? 1 : 2.5; if (o.F[i] & K.AKIM && q === 0) m *= .4; }
        else if (!K.kirilir(o, ni)) continue; else { m = 1 / hz + K.kirSure(o, ni); if (o.T[ni] === K.GEV && q === 0) m += .6; if (o.F[ni] & K.CKAR && q === 0) m += 1.5; if (o.T[ni] === K.SARK && q === 0) m += 1; }
        const nc = c + m; if (nc < YG[nj]) { YG[nj] = nc; ON[nj] = q; ek(nj, nc); }
      }
    }
    if (!hedef.length) return null; let en = hedef[0]; for (const q of hedef) if (q[0] > en[0]) en = q;
    const yol = []; let j = en[1], g = 300; while (j !== s && g--) { const q = ON[j]; yol.push(q); j -= DX[q] + DY[q] * EN; } yol.reverse(); yol.hedef = en[1] + y0 * EN; yol.deger = en[0]; if (en[2]) yol.uc = yol.hedef; return yol;
  }
  function kacis(uygun, sinir, yasak) { // en yakın güvenli açık kareye ilk adım
    const s = ix(o.d.x, o.d.y), g = new Map([[s, -1]]), q = [s]; for (let a = 0; a < q.length && a < 220; a++) { const i = q[a]; if (uygun(i % EN, i / EN | 0)) { let j = i, p = -1; while (g.get(j) !== -1) { p = g.get(j); j -= DX[p] + DY[p] * EN; } return p; } for (let k = 0; k < 4; k++) { const x = i % EN + DX[k], y = (i / EN | 0) + DY[k]; if (x < 0 || x >= EN || y < 1 || y >= K.TEPE || !K.menzilde(o, x, y)) continue; const j = ix(x, y); if (g.has(j) || yasak && yasak.has(j) || o.T[j] !== K.BOS && !(sinir && K.kirilir(o, j) && K.kirSure(o, j) < .5)) continue; g.set(j, k); q.push(j); } } return -1;
  }
  function tehlikeYon() {
    const d = o.d; let t = null; if (o.yil && Math.abs(d.x - o.yil.x) <= 1 && Math.abs(d.y - o.yil.y) <= 1) t = 'yil'; const ds = o.dusen.find(q => q.x === d.x && d.y < q.y0 && q.y0 - d.y <= q.men + 1); if (ds) t = 'dus'; if (o.cig.geri > 0 && !K.cigGuvenli(o)) t = 'cig'; if (o.ruz.faz === 2 && K.ruzgarli(o) && o.sev.mont < 8) t = 'ruz';
    const bk = o.bk; if (!t && !bk) { sonTeh = null; return undefined; }
    const ad = t || 'bk' + bk.n + bk.tur + bk.faz; if (ad !== sonTeh) { sonTeh = ad; tehT = o.sure + tip.gecikme * (.7 + r() * .6); tehKarar = r() < tip.tepki; }
    if (o.sure < tehT) return null; if (!tehKarar && t) return undefined;
    if (t === 'ruz') return null;
    if (t === 'yil') return kacis((x, y) => Math.abs(x - o.yil.x) > 1 || Math.abs(y - o.yil.y) > 1, 1);
    if (t === 'dus') return kacis((x, y) => x !== ds.x || ds.y0 - y > ds.men, 1);
    if (t === 'cig') return kacis((x, y) => Math.abs(x - o.cig.x) > 4 || o.T[ix(x, y + 1)] !== K.BOS, 1);
    const b = V.BEKCI[bk.n], git = (x, y) => kacis((a, c) => a === x && c === y, 0, bk.n === 3 ? new Set(K.YILDIZ.map(c => K.ix(b.cx + c[0], b.y + c[1])).filter(i => i !== K.ix(x, y))) : null), ic = c => { const i = K.ix(b.cx + c[0], b.y + c[1]); return git(i % EN, i / EN | 0); };
    if (bk.faz === 'uyar') { if (!tehKarar) return null; const s = new Set(bk.ht); return kacis((x, y) => !s.has(ix(x, y)) && y < b.y + 9 && y >= b.y); }
    if (bk.faz === 'acik') return git(bk.zy % EN, bk.zy / EN | 0);
    if (bk.faz === 'dokun') { if (!tehKarar && r() < .002) return null; return ic(K.YILDIZ[bk.sira[bk.sirada]]); }
    if (bk.n === 1) return ic([0, 1]); if (bk.n === 2) return ic([d.x < b.cx ? -3 : 3, 2]); if (bk.n === 0) return ic([0, 4]); return ic([0, 4]);
  }

  // ---- ana döngü ----
  let izS = -1, izT = 0, basX = -1, kisaS = 0, dinS = 0, dinT = -99, bitti1 = false, ciksin = false, indirS = 0, kampaGid = -1; let yon = null, sonHucre = -1, planYas = 0, karar = 0; const saatLimit = (ayar.saat || 20) * 3600;
  while (!o.bitti && o.sure < saatLimit) {
    const d = o.d; yon = null;
    if (bekle > 0) { bekle -= dt; K.adim(o, dt, null); isle(); continue; }
    if (d.y === 0 && !d.hat) {
      if (o.guc < K.maxGuc(o) || o.kirli || Object.keys(o.canta).length) { koyIsleri(); if (cikisBas) { G.cikis.push([cikisBas, o.sure - cikisBas]); kisaS = o.sure - cikisBas < 25 ? kisaS + 1 : 0; basX = -1; cikisBas = 0; for (const k in kotu) kotu[k] = Math.min(1, kotu[k] * 1.06); if (sonYuk < K.cantaYer(o) * .45) { const b = isY / 14 | 0; for (let q = -2; q <= 2; q++) kotu[b + q] = (kotu[b + q] || 1) * (q ? .75 : .45); } } continue; }
      isSec(); iht1 = o.acik.atolye ? tasIht(paraGerek() ? 2 : 9) : {}; cikisBas = o.sure; plan = []; dinS = 0; bitti1 = false; donme = false; calis = false; kara.clear();
      indirS = 0; let k = -1; o.kampOn.forEach((v, q) => { if (v && KY(q) < isY - 6) k = q; }); if (k >= 0) { K.kampaGit(o, k); ciksin = true; K.adim(o, dt, null); continue; }
      if (ustu(isY - 4) > 0 && K.cik(o)) { ciksin = true; K.adim(o, dt, null); isle(); continue; }
      if (basX < 0) basX = !K.ipUst(o) && kisaS < 2 ? 20 : 2 + r() * 44 | 0; if (d.x !== basX) { K.adim(o, dt, d.x < basX ? 1 : 3); isle(); continue; }
      yon = 0; K.adim(o, dt, 0); isle(); if (o.d.yon === null && o.d.kir < 0 && o.d.y === 0) basX = -1; continue;
    }
    if (d.hat) { K.adim(o, dt, null); isle(); continue; }
    if (d.asili) { ciksin = false; if (o.guc > K.maxGuc(o) * .12 && !donme && o.can > K.maxCan(o) * .35 && K.cik(o)) { G.geri = (G.geri || 0) + 1; bekle = 0; } else { donme = true; K.koyeIn(o); } K.adim(o, dt, null); isle(); continue; }
    if (ciksin) { const u = K.ustDurak(o); if (!donme && u && u[1] <= isY - 4 && K.durakta(o) >= 0 && K.cik(o)) { K.adim(o, dt, null); isle(); continue; } ciksin = false; plan = []; sonHucre = -1; }
    if (plan.uc !== undefined && d.yon === null && ix(d.x, d.y) === plan.uc) { const u = plan.uc; plan = []; if (K.bagla(o)) { bekle = V.BAG_SURE + tip.dur; K.adim(o, dt, null); isle(); continue; } kara.set(u, o.sure + 300); }
    { const iz = o.say.tas + o.say.kir + o.ipler.length + o.say.enY; if (iz !== izS || o.sure - izT > 400) { izS = iz; izT = o.sure; } else if (o.sure - izT > 75 && !donme && !o.bk) { donme = true; bitti1 = true; bosluk++; izT = o.sure; } }
    // kararlar
    const guc = o.guc, dg = K.maxGuc(o) * .08, mg = K.maxGuc(o), th = tehlikeYon();
    if (th !== undefined) { plan = []; K.adim(o, dt, th === -1 ? null : th); isle(); continue; }
    if (!(d.bag > 0) && K.baglanir(o) && d.yon === null && !donme && d.y - K.ipUst(o) >= K.ipUzun(o) * (tip.bag - .04) && K.bagla(o)) { plan = []; bekle = V.BAG_SURE + tip.dur; K.adim(o, dt, null); isle(); continue; }
    const n = K.kampta(o); if (n && !o.kampOn[n.k] && o.para >= K.kampAlan(n.k)) { if (K.kampKur(o)) { ilk('dağ ' + o.dag + ' kamp ' + (n.k + 1)); bekle = tip.ui; } }
    if (n && o.kampOn[n.k] && d.yon === null) { if (o.asansor && K.yuk(o) > K.cantaYer(o) * .4) { K.yukIndir(o); G.indir++; indirS++; ilk('asansörle ilk yük'); bekle = tip.ui * .5; continue; } if (o.guc < mg * .9 || o.can < K.maxCan(o) * .8) { if (o.sure - dinT > 60 && ++dinS > 4) bitti1 = true; dinT = o.sure; kampaGid = -1; if (!bitti1 && (zirveye() || K.cantaYer(o) - K.yuk(o) > 2)) donme = false; if (!donme) { K.adim(o, dt, null); isle(); continue; } } kampaGid = -1; }
    if (guc < mg * .3 && o.tuket.corba && (zirveye() || K.yuk(o) < K.cantaYer(o) * .5)) K.kullan(o, 'corba');
    if (o.can < K.maxCan(o) * .35 && o.tuket.sargi) K.kullan(o, 'sargi');
    if (!donme && d.y > 0) sonYuk = K.yuk(o); if (!donme && (guc < dg * tip.pay + mg * .05 || !(zirveye() && d.y > K.TEPE - 200) && K.cantaYer(o) - K.yuk(o) < Math.min(3, K.cantaYer(o) * .06 + .5) || o.soguk > .62 || o.can < K.maxCan(o) * tip.can) && d.yon === null) { donme = true; G.neden[guc < dg * tip.pay + mg * .05 ? 'güç' : o.soguk > .62 ? 'soğuk' : o.can < K.maxCan(o) * tip.can ? 'can' : 'çanta'] = (G.neden[guc < dg * tip.pay + mg * .05 ? 'güç' : o.soguk > .62 ? 'soğuk' : o.can < K.maxCan(o) * tip.can ? 'can' : 'çanta'] || 0) + 1; }
    if (donme && kampaGid < 0 && indirS < 3 && (guc > dg * 1.3 || 0)) { let e = -1, u = 40; o.kampOn.forEach((k, i) => { if (k && Math.abs(KY(i) - d.y) < u && (o.asansor || guc < mg * .4) && !(o.soguk > .62)) { u = Math.abs(KY(i) - d.y); e = i; } }); if (e >= 0) { const q = o.nesne.find(q => q.t === 'kamp' && q.k === e), y = (calis = true, dijk(0, ix(q.x, q.y))); if (y && y.length) { kampaGid = e; plan = y; planYas = -99; indirS++; sonHucre = ix(d.x, d.y); } else indirS = 9; } }
    if (donme && kampaGid >= 0 && !plan.length && d.yon === null) { const q = o.nesne.find(q => q.t === 'kamp' && q.k === kampaGid); plan = dijk(0, ix(q.x, q.y)) || []; planYas = -99; sonHucre = ix(d.x, d.y); }
    if (donme && kampaGid >= 0 && (guc < dg || !plan.length && d.yon === null || o.can < K.maxCan(o) * .12)) { kampaGid = -1; indirS = 9; }
    if (donme && kampaGid < 0) { K.koyeIn(o); K.adim(o, dt, null); isle(); continue; }
    if (dusunT > 0) { dusunT -= dt; K.adim(o, dt, null); isle(); continue; }
    if (d.yon === null || d.p === 0) {
      const h = ix(d.x, d.y);
      if (h !== sonHucre) { if (sonHucre >= 0 && plan.length) { plan.shift(); } sonHucre = h; planYas++; sikis = 0; if (r() < tip.dur * .5) dusunT = r() * 1.3 * (tip.dur / .2); }
      else sikis += dt;
      if (kampaGid >= 0 && sikis > 5) { kampaGid = -1; indirS = 9; continue; }
      if (kampaGid < 0 && (!plan.length || planYas > 7 || sikis > 4)) { if (sikis > 4 && plan.hedef) kara.set(plan.hedef, o.sure + 60); const e = plan, y = dijk(isY) || []; plan = e.length && sikis <= 4 && (e.length < 4 || y.length && y.deger < e.deger * 1.5) ? e : y; planYas = 0; sikis = 0; if (!plan.length) { donme = true; bitti1 = true; bosluk++; G.neden.boş = (G.neden.boş || 0) + 1; } }
    } else { // kare arasındayken plandaki sıradaki yöne basılı tut
      const h = ix(d.x, d.y); if (h !== sonHucre && plan.length) { plan.shift(); sonHucre = h; planYas++; }
      if (!plan.length) { K.adim(o, dt, null); isle(); continue; }
      yon = d.p > .5 && plan.length > 1 ? plan[1] : kampaGid >= 0 && plan.length === 1 ? null : plan[0]; K.adim(o, dt, yon); isle(); continue;
    }
    yon = plan.length ? plan[0] : null; K.adim(o, dt, yon); isle();
  }
  function isle() {
    for (const e of o.olay) {
      if (e.t === 'dusme') { G.kayma = (G.kayma || 0) + 1; G.kay = G.kay || {}; G.kay[e.neden] = (G.kay[e.neden] || 0) + 1; plan = []; sonHucre = -1; kampaGid = -1; bekle = Math.max(bekle, tip.ui * .5); }
      if (e.t === 'dustu') { G.dusus = (G.dusus || 0) + 1; G.kaynak[e.kaynak] = (G.kaynak[e.kaynak] || 0) + 1; plan = []; sonHucre = -1; if (cikisBas) { G.cikis.push([cikisBas, o.sure - cikisBas]); cikisBas = 0; } donme = false; bekle = 3 * tip.ui; }
      else if (e.t === 'zirve') { G.dag.push([o.dag, o.sure]); ilk('zirve ' + o.dag); gecis = 1; } else if (e.t === 'asansorKuruldu') ilk('asansör'); else if (e.t === 'bolge') ilk('bölge ' + (e.z + 1)); else if (e.t === 'acildi') ilk('açıldı ' + e.ad); else if (e.t === 'tas' && e.ilk) ilk('taş ' + V.TAS[e.k].ad); else if (e.t === 'eser') ilk('eser ' + e.k);
      else if (e.t === 'not') ilk('not ' + e.k); else if (e.t === 'kurtardi') ilk('kurtardı ' + e.k); else if (e.t === 'bekciBitti') ilk('bekçi ' + e.n); else if (e.t === 'final') ilk('SON'); else if (e.t === 'cig') G.cig = (G.cig || 0) + 1; else if (e.t === 'rafaAldi') { ilk('ilk eşya'); for (let n = 1; n <= (o.esya.tac || 0); n++) ilk('taç ' + n); }
    }
    o.olay.length = 0; if (gecis) { gecis = 0; const sira = ['ciger', 'dugum', 'kol', 'sirt', 'dil', 'kan']; for (let k = 0; o.puan > 0 && k < 30; k++) K.inatAl(o, sira[inatS++ % 6]); o = K.gec(o, tohum * 100 + o.dag); K.sec(o); plan = []; sonHucre = -1; donme = false; cikisBas = 0; kampaGid = -1; bosluk = 0; kotu = {}; bekle = tip.ui * 6; ilk('dağ ' + o.dag); }
    if (ayar.adim && o.sure > ayar.adim && o.sure < ayar.adim + 60 && o.sure % 1 < dt) console.log(o.sure.toFixed(0), 'x' + o.d.x, 'y' + o.d.y, 'güç' + o.guc.toFixed(1), 'can' + o.can.toFixed(0), donme ? 'dön' : '', ciksin ? 'çık' : '', o.d.hat ? o.d.hat.tur : '', o.d.asili ? 'asılı' : '', 'plan' + plan.join(''), 'son' + JSON.stringify(K.duraklar(o).slice(-2)), 'iş' + isY);
    if (ayar.iz && Math.floor(o.sure / ayar.iz) !== Math.floor((o.sure - dt) / ayar.iz)) console.log((o.sure / 60).toFixed(0) + 'dk', 'DAĞ' + o.dag, 'ip' + o.ipler.length + '+' + K.baglaHak(o) + '→' + (ulasim() | 0), 'kamp' + o.kampOn.map(Number).join(''), 'y' + o.d.y, 'iş' + isY, 'para' + o.para, Object.values(o.sev).join('/'), 'güç' + o.guc.toFixed(0), 'yük' + K.yuk(o) + '/' + K.cantaYer(o), 'soğuk' + o.soguk.toFixed(2), JSON.stringify(o.malzeme), 'çıkış' + o.cikisSay, 'düşüş' + o.say.dusus);
  }
  G.o = o; G.top = o.sure; return G;
}
module.exports = bot;
if (require.main === module) { const t = Date.now(), g = bot(+process.argv[3] || 1, process.argv[2] || 'usta', { iz: +process.argv[4] || 600, saat: +process.argv[5] || 16 }); console.log('bitti', g.o.bitti, (g.top / 3600).toFixed(2) + 's', 'cpu', Date.now() - t, g.neden, g.kaynak, 'dağlar', g.dag.map(q => (q[1] / 3600).toFixed(2)).join(' '), 'indir', g.indir, 'sürpriz', g.o.surpriz.length, 'çığ', g.cig, 'düşme', g.kay, 'ip alış', g.ipAl, 'armağan', g.arm, 'geri', g.geri); console.log(g.yeni.map(q => (q[0] / 60).toFixed(1) + ' ' + q[1]).join(' | ')); }
