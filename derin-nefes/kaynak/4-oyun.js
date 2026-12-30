// Oyunun kendisi. Ekran, ses ve dokunma bilmez; botlar da bunu oynar.
const YENILEN = 5;               // toplanan yer kaç dalış sonra yeniden dolar
const CAP = .42;                 // dalgıcın çarpma yarıçapı
const b64y = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); };
const b64o = (s, n) => { const u = new Uint8Array(n); try { const t = atob(s || ''); for (let i = 0; i < Math.min(n, t.length); i++) u[i] = t.charCodeAt(i); } catch (e) {} return u; };
const BB = Math.ceil(GW * GH / 8);

function bosKayit() {
  return { s: 1, para: 0, kazanc: 0, depo: {}, canta: {}, don: [0, 0, 0, 0, 0, 0], bina: {}, ist: 0, esya: { yedek: 0, fisek: 0, patlat: 0 },
    sayfa: 0, kemik: 0, dalgic: 0, gizli: 0, bekci: 0, zincir: 0, son: 0, tanit: {}, dalis: 0, enDerin: 0, sure: 0, olum: 0, dugum: {}, kir: '', kes: '', tez: [[], []],
    hava: 50, can: 50, isi: 1, basla: 0, tohum: 1 };
}
// Kayıt onarımı: eksik, bozuk ya da saçma her alan güvenli değere çekilir. Bilinmeyen alan silinmez.
function onar(h) {
  const b = bosKayit(); if (!h || typeof h !== 'object' || Array.isArray(h)) return b;
  const sy = (v, d, a, u) => typeof v === 'number' && isFinite(v) ? kis(a, u, v) : d, tam = (v, d, a, u) => Math.floor(sy(v, d, a, u));
  const r = Object.assign({}, h, { s: 1 });
  for (const [k, u] of [['para', 1e9], ['kazanc', 1e12], ['dalis', 1e6], ['olum', 1e6]]) r[k] = tam(h[k], 0, 0, u);
  for (const [k, u] of [['ist', 1023], ['sayfa', (1 << 20) - 1], ['kemik', (1 << 24) - 1], ['dalgic', 31], ['gizli', 1023], ['bekci', 31], ['zincir', 7], ['son', 1], ['basla', 1]]) r[k] = tam(h[k], 0, 0, u);
  r.sure = sy(h.sure, 0, 0, 1e9); r.enDerin = sy(h.enDerin, 0, 0, SON_DIP);
  const say = (o, izin) => { const c = {}; if (o && typeof o === 'object') for (const k of izin) { const n = tam(o[k], 0, 0, 99999); if (n) c[k] = n; } return c; };
  r.canta = say(h.canta, DEGERLI.map(d => d.id)); r.depo = say(h.depo, Object.keys(AD));
  r.don = b.don.map((_, i) => tam(Array.isArray(h.don) ? h.don[i] : 0, 0, 0, 12));
  r.bina = say(h.bina, BINA.map(q => q.id)); r.esya = Object.assign({}, b.esya, say(h.esya, ['yedek', 'fisek', 'patlat']));
  r.tanit = h.tanit && typeof h.tanit === 'object' ? h.tanit : {};
  r.dugum = {}; if (h.dugum && typeof h.dugum === 'object') for (const k in h.dugum) if (/^\d+$/.test(k) && isFinite(h.dugum[k])) r.dugum[k] = h.dugum[k];
  r.kir = typeof h.kir === 'string' ? h.kir : ''; r.kes = typeof h.kes === 'string' ? h.kes : '';
  r.tez = [0, 1].map(i => (Array.isArray(h.tez) && Array.isArray(h.tez[i]) ? h.tez[i] : []).filter(j => j && URUN.some(u => u.id === j.u) && j.n > 0).map(j => ({ u: j.u, n: tam(j.n, 1, 1, 99), t: sy(j.t, 0, 0, 999) })));
  r.hava = sy(h.hava, 50, 0, 1e4); r.can = sy(h.can, 50, 1, 1e4); r.isi = sy(h.isi, 1, 0, 1);
  return r;
}

class Oyun {
  constructor(D, veri, olay) {
    this.D = D; this.olay = olay || (() => {}); this.temel = D.yog.slice(); this.temelMal = D.mal.slice();
    this.kova = []; for (const d of D.dugum) (this.kova[d.y >> 3] || (this.kova[d.y >> 3] = [])).push(d);
    this.kes = new Uint8Array(GW * GH); this.isik = [];
    this.yukle(veri); this.sonKayit = this.kaydet(true);
  }
  // ---- kayıt
  yukle(veri, harita) {
    const S = this.S = onar(veri), D = this.D;
    D.yog.set(this.temel); D.mal.set(this.temelMal);
    const k = this.kirik = b64o(S.kir, BB); for (let i = 0; i < GW * GH; i++) if (k[i >> 3] >> (i & 7) & 1) { if (D.mal[i] === M.ANA || D.mal[i] === M.KAPI) k[i >> 3] &= ~(1 << (i & 7)); else { D.yog[i] = 0; D.mal[i] = 0; } }
    if (!harita) { const e = b64o(S.kes, BB); for (let i = 0; i < GW * GH; i++) this.kes[i] = e[i >> 3] >> (i & 7) & 1 ? 255 : 0; }
    for (let b = 0; b < 5; b++) if (S.bekci >> b & 1) this.kapiAc(b);
    this.K = { x: -7, y: -1.85, vx: 0, vy: 0, yon: 0, sag: 1, duz: 0, mod: 'yuru', dok: 0, kork: 0, adim: 0 };
    if (S.yer && isFinite(S.yer[0]) && isFinite(S.yer[1]) && S.yer[1] < SON_DIP + 5 && S.yer[0] > KASABA_SOL && S.yer[0] < GW && yogAt(D, S.yer[0], S.yer[1]) < .5) { this.K.x = S.yer[0]; this.K.y = S.yer[1]; this.K.mod = S.yer[2] ? 'yuz' : 'yuru'; if (S.yer[0] < 2.6 && S.yer[1] < 1.5) this.K.mod = 'yuru'; }
    this.t = 0; this.olu = null; this.kirli = false; this.kaz = null; this.kesim = null; this.it = 0; this.kum = 0; this.binis = null; this.balon = false; this.dalista = this.K.mod === 'yuz'; this.fisek = []; this.bomba = []; this.savas = null; this.isaret = []; this.mermi = []; this.bitis = 0; this.hu = 0; this.cepKul = {}; this.uyar = {}; this.goz = 0; this.sonHasar = 9; this.hedefNo = 0; this.eksik = 0;
    this.canli = D.canli.map(c => ({ ...c, ex: c.x, ey: c.y, vx: 0, vy: 0, st: 'gez', t: karma(c.no, 3, 1) * 9, yon: karma(c.no, 5, 2) * 6.28 }));
    S.hava = Math.min(S.hava, this.enHava()); S.can = Math.min(S.can, this.enCan()); this.yolKur(); this.yolT = 0;
  }
  kaydet(sessiz) {
    const S = this.S; S.kir = b64y(this.kirik); const e = new Uint8Array(BB); for (let i = 0; i < GW * GH; i++) if (this.kes[i]) e[i >> 3] |= 1 << (i & 7); S.kes = b64y(e);
    S.yer = [this.K.x, this.K.y, this.K.mod === 'yuz' ? 1 : 0];
    const j = JSON.stringify(S); if (!sessiz) { this.sonKayit = j; this.kirli = false; this.olay('kaydet', j); } return j;
  }
  sonaDon() { const e = this.S, h = JSON.parse(this.sonKayit); h.tanit = e.tanit; h.sure = e.sure; h.olum = e.olum; this.yukle(h, true); this.S.can = this.enCan(); this.S.hava = this.enHava(); this.S.isi = 1; this.sonKayit = this.kaydet(true); this.olay('kaydet', this.sonKayit); }
  // ---- değerler
  guc(k) { const i = FOSIL.findIndex(f => f.k === k); return this.S.bina.muze && (this.S.kemik >> i * 4 & 15) === 15 ? FOSIL[i].v : 1; }
  sev(id) { return this.S.don[DN[id]]; }
  deg(id) { return DONANIM[DN[id]].d[this.sev(id)]; }
  enHava() { return this.deg('tup') * this.guc('hava'); }
  enCan() { let b = 0; for (let i = 0; i < 5; i++) b += this.S.bekci >> i & 1; return Math.round(DONANIM[1].can[this.sev('giysi')] * this.guc('can')) + b * 10; }
  enYuk() { return Math.round(this.deg('canta') * this.guc('yuk')); }
  enHiz() { return this.deg('palet') * this.guc('hiz'); }
  kesGuc() { return this.deg('kesici') * this.guc('guc'); }
  basSinir() { return this.deg('giysi'); }
  isiSinir() { return this.deg('isitici') * this.guc('isi'); }
  yuk() { let k = 0; for (const i in this.S.canta) k += KG[i] * this.S.canta[i]; return k; }
  var(id) { return (this.S.depo[id] || 0) + (this.S.canta[id] || 0); }
  harca(id, n) { const S = this.S, a = Math.min(n, S.canta[id] || 0); if (a) { S.canta[id] -= a; if (!S.canta[id]) delete S.canta[id]; } if (n - a) { S.depo[id] -= n - a; if (!S.depo[id]) delete S.depo[id]; } }
  don(i, h) { return this.S[i] >> h & 1; }
  fenerR() { return 5.5 + this.sev('giysi') * .32; }
  gorR() { const y = this.K.y; return Math.max(this.fenerR(), 11 - y * .035); }
  // ---- yol
  yolKur() {
    const D = this.D, k = yuzeyKaynak(D); for (const i of D.istasyon) if (i && this.S.ist >> i.z & 1) k.push((i.y | 0) * GW + (i.x | 0));
    D.U = uzaklik(D, k, D.U); this.yolKirli = false;
  }
  cikisUzak() { const { x, y } = this.K; if (y < .5 || x < 1) return 0; let m = 1e9; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const u = this.D.U[(Math.max(0, y | 0) + b) * GW + (x | 0) + a]; if (u < m) m = u; } return m > 1e8 ? y * 1.5 : m; }
  havaOran(y) { return 1 + Math.max(0, y) / 900; }
  donusHava() { const u = this.cikisUzak(); return u ? u / (this.enHiz() * .82) * this.havaOran(this.K.y / 2) + 2.5 : 0; }
  // ---- adım
  adim(dt, g) {
    if (this.olu) return; const S = this.S, K = this.K; dt = Math.min(dt, .05);
    this.t += dt; S.sure += dt; this.sonHasar += dt; this.tezgah(dt);
    if (this.binis) return this.binisAdim(dt);
    if (K.mod === 'yuru') this.yuru(dt, g); else this.yuz(dt, g);
    if (this.olu) return;
    if ((this.goz -= dt) < 0) { this.goz = .13; this.bak(); if (this.yolKirli && this.t - this.yolT > 2) { this.yolKur(); this.yolT = this.t; } }
  }
  yuru(dt, g) {
    const K = this.K, S = this.S, h = 4.6, vx = g.m > 0 ? g.x * g.m * h * (1 + .9 * K.duz) : 0;
    K.duz = kis(0, 1, K.duz + (Math.abs(vx) > 3 ? dt : -dt * 3)); K.vx += (vx - K.vx) * Math.min(1, dt * 11); K.vy = 0;
    K.x = Math.max(KASABA_SOL, K.x + K.vx * dt); K.adim += Math.abs(K.vx) * dt; if (Math.abs(K.vx) > .3) K.sag = K.vx > 0 ? 1 : -1;
    const yy = rampaY(K.x) - .85; K.y += (yy - K.y) * Math.min(1, dt * 16); K.yon = 0; K.dok = 0;
    if (K.x > 2.7) { K.mod = 'yuz'; K.vx = Math.max(K.vx, 1); K.yon = 0; this.olay('su', { x: K.x, y: 0, g: 1 }); }
    if (S.isi < 1) S.isi = Math.min(1, S.isi + dt * .25);
    if (this.dalista && K.x < 1) { this.dalista = false; this.balon = false; this.hedefNo++; this.cepKul = {}; this.uyar = {}; this.olay('kiyi'); }
  }
  acik(x, y, dx, dy, u) { for (let t = .25; t <= u; t += .3) { const a = x + dx * t, b = y + dy * t; if (yogAt(this.D, a, b) > .5 || yogAt(this.D, a - dy * .3, b + dx * .3) > .5 || yogAt(this.D, a + dy * .3, b - dx * .3) > .5) return t - .25; } return u; }
  carp(K) {                                        // taşın dışına it; yüzey yönünü döndür
    let nx = 0, ny = 0, c = 0;
    for (let n = 0; n < 4; n++) {
      let px = 0, py = 0, d = 0;
      for (let k = 0; k < 12; k++) { const cx = YON[k][0], cy = YON[k][1], v = yogAt(this.D, K.x + cx * CAP, K.y + cy * CAP) - .5; if (v > 0) { px -= cx * v; py -= cy * v; d = Math.max(d, v); } }
      if (!d) break; const l = Math.hypot(px, py); c = 1;
      if (l < 1e-4) { K.y -= .05; continue; }
      px /= l; py /= l; nx = px; ny = py; K.x += px * Math.min(.14, d * .34 + .004); K.y += py * Math.min(.14, d * .34 + .004);
    }
    return c ? [nx, ny] : null;
  }
  akinti(x, y) {
    const z = bolgeNo(y); let ax = 0, ay = 0;
    if (z === 6) { const s = Math.sin((y - 316) * .285), k = yumus(.25, .8, Math.abs(s)); ax = 3 * Math.sign(s) * k; if (ax) { const w = Math.sign(ax); if (yogAt(this.D, x - w * 1.3, y) > .5 || yogAt(this.D, x - w * 2.4, y) > .5) ax *= .15; } }
    else if (z === 9 && y < 615) ay = .4 + 1.9 * Math.sin(this.t * 6.2832 / 12);
    return [ax, ay];
  }
  yuz(dt, g) {
    const K = this.K, S = this.S, D = this.D, eh = this.enHiz() * (1 - .14 * kis(0, 1, this.yuk() / this.enYuk()));
    if (!this.dalista && K.y > 2.4) { this.dalista = true; S.dalis++; this.kirli = true; this.dalisBas = this.t; this.olay('dalis'); }
    let dx = g.x, dy = g.y, m = g.m;
    // yön değişince önce hassas, düz gidince hızlı
    if (m > 0) { const v = Math.hypot(K.vx, K.vy), c = v > .3 ? (K.vx * dx + K.vy * dy) / v : 0; K.duz = kis(0, 1, K.duz + (c > .93 ? dt * 1.05 : -(1 - c) * dt * 7)); } else K.duz = Math.max(0, K.duz - dt * 3);
    let hiz = eh * m * (.56 + .44 * K.duz); if (dy < 0) hiz *= 1 - dy * .18;
    this.yosunda = false; if (K.y > 35 && K.y < 84) for (const y of D.yosun) if (Math.abs(y.x - K.x) < .55 && K.y < y.y && K.y > y.y - y.h) { hiz *= .62; this.yosunda = true; break; }
    // dar ağız yardımı: önüm kapalı, yanım açıksa oraya kaydır
    let yx = 0, yy = 0; this.yardim = 0;
    if (m > 0) {
      const o = this.acik(K.x, K.y, dx, dy, 1.5);
      if (o < 1.2) {
        let en = 0, ek = 0;
        for (const s of [.22, -.22, .44, -.44, .66, -.66, .88, -.88, 1.1, -1.1]) { const x = K.x - dy * s, y = K.y + dx * s; if (yogAt(D, x, y) > .5) continue; const a = this.acik(x, y, dx, dy, 2.2) - Math.abs(s) * .5; if (a > 1.35 && a > en + .15) { en = a; ek = s; } }
        if (en) { const k = Math.sign(ek) * Math.min(1, Math.abs(ek) * 2.2 + .35); yx = -dy * k; yy = dx * k; this.yardim = 1; }
        else for (const a of [.35, -.35, .7, -.7, 1, -1]) { const c = Math.cos(a), s = Math.sin(a), ux = dx * c - dy * s, uy = dx * s + dy * c; if (this.acik(K.x, K.y, ux, uy, 1.9) >= 1.8) { yx = (ux - dx) * .9; yy = (uy - dy) * .9; this.yardim = 1; break; } }
      }
    }
    const hx = (dx + yx) * hiz * (m > 0), hy = (dy + yy) * hiz * (m > 0), tau = m > 0 ? .13 : .34, k = 1 - Math.exp(-dt / tau);
    K.vx += (hx - K.vx) * k; K.vy += (hy - K.vy) * k; if (m === 0 && Math.hypot(K.vx, K.vy) < .05) K.vx = K.vy = 0;
    const ak = K.y > 300 ? this.akinti(K.x, K.y) : SIFIR; if (ak[0]) this.tani('akinti');
    const gx = K.vx + ak[0], gy = K.vy + ak[1], n = Math.ceil(Math.hypot(gx, gy) * dt / .16) || 1; let car = null;
    for (let i = 0; i < n; i++) { K.x += gx * dt / n; K.y += gy * dt / n; const c = this.carp(K); if (c) car = c; }
    if (car) { const v = K.vx * car[0] + K.vy * car[1]; if (v < 0) { K.vx -= v * car[0]; K.vy -= v * car[1]; } }
    if (K.y < -.1 && K.x > 0) { if (K.vy < -2) this.olay('su', { x: K.x, y: 0, g: .6 }); K.y = -.1; if (K.vy < 0) K.vy = 0; }
    K.x = kis(-1, GW - 1, K.x); this.carpma = car;
    const v = Math.hypot(K.vx, K.vy); this.v = v;
    if (m > 0) { const a = Math.atan2(dy, dx); K.yon += Math.atan2(Math.sin(a - K.yon), Math.cos(a - K.yon)) * (1 - Math.exp(-dt * 11)); if (Math.abs(dx) > .15) K.sag = dx > 0 ? 1 : -1; }
    if (K.x < 2.4 && K.y < 1.4) { K.mod = 'yuru'; K.duz = 0; this.olay('su', { x: K.x, y: 0, g: .5 }); return; }
    if (K.y > S.enDerin) { const z = bolgeNo(S.enDerin); S.enDerin = K.y; if (bolgeNo(K.y) > z || (S.enDerin > 3 && !S.tanit.z0)) { S.tanit.z0 = 1; this.olay('bolge', bolgeNo(K.y)); } }
    this.kazma(dt, dx, dy, m, car); this.topla(dt, dx, dy, m); this.beden(dt, v / eh); this.canlilar(dt, v / eh, dx, dy, m); this.bekci(dt, dx, dy, m); this.esyalar(dt);
    if (K.y > 616 && this.don('bekci', 4)) this.sonOda(dt);
  }
  // ---- taş kırma: değmek kırmaz, kısa bir an itmek gerekir
  kazma(dt, dx, dy, m, car) {
    const D = this.D, K = this.K;
    this.sik = m > .45 && car && this.v < .9 ? Math.min(1, (this.sik || 0) + dt) : Math.max(0, (this.sik || 0) - dt * 3);   // itiyor ama ilerlemiyor
    const s = this.sik > .45, it = m > .45 && car && (s || !this.yardim) && dx * car[0] + dy * car[1] < (s ? -.2 : -.55) && !this.kesim;
    if (!it) { this.it = Math.max(0, this.it - dt * 2); if (this.it <= 0) this.kaz = null; return; }
    this.it = Math.min(.5, this.it + dt); if (this.it < .24) return;
    let en = -1, ev = 12; for (const u of [.7, 1.1]) for (const s of [0, .45, -.45, .62, -.62]) { const x = Math.floor(K.x + dx * u - dy * s), y = Math.floor(K.y + dy * u + dx * s); if (x < 1 || y < 1 || x >= GW - 1) continue; const i = y * GW + x, v = D.yog[i] - (Math.abs(s) + u - .7) * 75; if (D.yog[i] > 95 && v > ev) { ev = v; en = i; } }
    if (en < 0) return; const ml = D.mal[en], y = en / GW | 0, x = en % GW, z = bolgeNo(y);
    if (ml === M.ANA) { this.bilgi('Bu kaya kırılmaz.'); return; }
    if (ml === M.KAPI) { this.bilgi(y > 610 ? 'Yedikol yolu kapatıyor.' : 'Bekçi yenilmeden kapı açılmaz.'); return; }
    const gz = BOLGE.findIndex((b, i) => i && Math.abs(b.y - y) <= 2), ger = ml === M.SERT ? KABUK_SEV[gz] || 0 : ml === M.CATLAK ? 0 : TAS_SEV[z];
    if (this.sev('kesici') < ger) { this.bilgi(`Bu taşa Kesici ${ger} gerek.`, 'ger'); return; }
    const sure = TAS_SERT[z] * (ml === M.SERT ? 2.2 : ml === M.CATLAK ? .45 : 1) / this.kesGuc();
    if (!this.kaz || this.kaz.i !== en) this.kaz = { i: en, v: D.yog[en], x: x + .5, y: y + .5 };
    const esik = ml === M.TAS ? 95 : 170; this.kaz.v -= dt / sure * (255 - esik); this.kaz.son = this.t; if ((this.toz = (this.toz || 0) - dt) < 0) { this.toz = .09; this.olay('kazi', { x: K.x + dx * .7, y: K.y + dy * .7, dx, dy }); }
    D.yog[en] = Math.max(0, this.kaz.v); D.yeni = 1;
    if (this.kaz.v <= esik) this.kir(en, 1);
  }
  kir(i, oyuncu) {
    const D = this.D; D.yog[i] = 0; const ml = D.mal[i]; D.mal[i] = 0; this.kirik[i >> 3] |= 1 << (i & 7); D.yeni = 1; this.yolKirli = true; this.kirli = true;
    const x = i % GW + .5, y = (i / GW | 0) + .5; this.kaz = null; this.olay('kir', { x, y, ml });
    if (ml === M.SERT || ml === M.CATLAK) { const l = [i]; while (l.length) { const k = l.pop(); for (const o of [1, -1, GW, -GW, GW + 1, GW - 1, 1 - GW, -GW - 1]) { const j = k + o; if (D.mal[j] === ml) { D.yog[j] = 0; D.mal[j] = 0; this.kirik[j >> 3] |= 1 << (j & 7); l.push(j); } } } }   // sert tabaka ve çatlak duvar bir bütün çöker
    if (oyuncu && ml === M.TAS && Math.random() < .14) { const z = bolgeNo(y), l = DEGERLI.filter(d => d.b[z]); this.al(l[0], x, y); }
  }
  bilgi(y, k) { if (this.t - (this.bilgiT || -9) < 2.2) return; this.bilgiT = this.t; this.olay('bilgi', { y, k }); }
  // ---- toplama
  varMi(d) { const s = this.S.dugum[d.no]; return s === undefined || this.S.dalis - s >= YENILEN; }
  al(d, x, y) {
    const S = this.S; if (this.yuk() + d.kg > this.enYuk()) { if (!this.uyar.dolu || this.t - this.uyar.dolu > 6) { this.uyar.dolu = this.t; this.olay('dolu'); } return false; }
    const ilk = !S.tanit['d_' + d.id]; S.tanit['d_' + d.id] = 1; S.canta[d.id] = (S.canta[d.id] || 0) + 1; this.kirli = true; this.olay('al', { d, x, y, ilk }); return true;
  }
  topla(dt, dx, dy, m) {
    const K = this.K, S = this.S; let hed = null, hm = 1.45;
    for (let k = (K.y - 2) >> 3; k <= (K.y + 2) >> 3; k++) for (const d of this.kova[k] || []) {
      const ax = d.x - K.x, ay = d.y - K.y, u = Math.hypot(ax, ay); if (u > 1.45 || !this.varMi(d)) continue; const t = DEGERLI[d.t];
      if (t.s === 0) { if (this.al(t, d.x, d.y)) S.dugum[d.no] = S.dalis; }
      else if (u < hm && (m < .15 || (dx * ax + dy * ay) / (u || 1) > .2)) { hm = u; hed = d; }
    }
    let oz = null; for (const o of this.D.ozel) { const u = Math.hypot(o.x - K.x, o.y - .3 - K.y); if (u < 1.5 && !this.don(o.tur === 'dalgic' ? 'dalgic' : o.tur, o.no)) { oz = o; break; } }
    if (oz) {
      if (oz.tur === 'dalgic') { this.kesimAdim(dt, oz, 2.2, 'Hava veriyorsun') && this.ozelAl(oz); return; }
      this.ozelAl(oz);
    }
    for (const g of this.D.gizli) if (Math.abs(g.y - K.y) < 3 && Math.abs(g.x - K.x) < 3 && !this.don('gizli', g.z)) { S.gizli |= 1 << g.z; this.kirli = true; this.olay('gizli', g); }
    if (hed) { const t = DEGERLI[hed.t]; if (this.yuk() + t.kg > this.enYuk()) { this.al(t, hed.x, hed.y); this.kesim = null; return; } if (this.kesimAdim(dt, hed, t.s / this.kesGuc(), t.ad)) { if (this.al(t, hed.x, hed.y)) S.dugum[hed.no] = S.dalis; } }
    else if (this.kesim && !this.kesim.zin) this.kesim = null;
  }
  kesimAdim(dt, h, sure, ad) { if (!this.kesim || this.kesim.h !== h) this.kesim = { h, p: 0, ad, x: h.x, y: h.y }; this.kesim.p += dt / sure; if ((this.toz = (this.toz || 0) - dt) < 0) { this.toz = .1; this.olay('kes', { x: h.x, y: h.y }); } if (this.kesim.p >= 1) { this.kesim = null; return true; } return false; }
  ozelAl(o) { this.S[o.tur] |= 1 << o.no; this.kirli = true; this.olay('ozel', o); if (o.tur === 'dalgic' && o.no === 0) { this.S.ist |= 1 << 2; this.yolKirli = true; } }
  // ---- beden: hava, basınç, soğuk
  vur(n, neden, x, y) {
    const S = this.S, K = this.K; if (K.dok > 0 || this.olu) return; S.can -= n; K.dok = 1.3; this.sonHasar = 0; this.olay('hasar', { n, neden });
    if (x !== undefined) { const a = Math.atan2(K.y - y, K.x - x); K.vx += Math.cos(a) * 5; K.vy += Math.sin(a) * 5; } if (S.can <= 0) this.ol(neden);
  }
  ol(neden) { this.S.can = 0; this.S.olum++; this.olu = { neden, y: this.K.y, ad: neden === 'bekci' && this.savas ? BEKCI[this.savas.no].ad : '' }; this.savas = null; this.olay('olum', this.olu); }
  beden(dt, ho) {
    const S = this.S, K = this.K, y = K.y; K.dok -= dt;
    const yz = y < .3;
    let cep = null; if (!yz) for (const c of this.D.cep) if (Math.abs(c.y - y) < 1.8 && Math.abs(c.x - K.x) < 1.5) { cep = c; break; }
    this.nefes = yz || !!cep;
    if (cep) { const h = this.enHava(), l = cep.arena ? 9 : .5; const k = this.cepKul[cep.no] || 0; if (k < l && S.hava < h) { const a = Math.min(h - S.hava, dt * h * (cep.arena ? .09 : .2)); S.hava += a; this.cepKul[cep.no] = k + a / h; this.cepte = this.t; } }
    else if (!yz) { S.hava -= dt * this.havaOran(y) * (.92 + .16 * ho); }
    const d = this.gerek = this.donusHava();
    if (!yz && !cep) {
      if (S.hava < d * 1.3 + 4 && !this.uyar.h1) { this.uyar.h1 = 1; this.tani('hava', Math.ceil(d)); this.olay('havaAz', Math.ceil(d)); }
      if (S.hava < d * 1.02 && !this.uyar.h2) { this.uyar.h2 = 1; this.olay('havaKritik'); }
      if (S.hava > d * 1.6 + 8) this.uyar.h1 = this.uyar.h2 = 0;
      if (S.hava <= 0) { S.hava = 0; S.can -= dt * 14; this.sonHasar = 0; if (S.can <= 0) return this.ol('hava'); }
    }
    const bs = this.basSinir(); if (y > bs - 5) this.tani('basinc', bs);
    if (y > bs) { S.can -= dt * (3 + (y - bs) * .4); this.sonHasar = 0; this.ezik = 1; if (S.can <= 0) return this.ol('basinc'); } else this.ezik = 0;
    const is = this.isiSinir(), z = bolgeNo(y); if (y > is - 4) this.tani('soguk', Math.round(is));
    if (y > is && z !== 7) { S.isi -= dt * (.035 + (y - is) * .0035) * (z === 6 ? 1.35 : 1); if (S.isi <= 0) { S.isi = 0; S.can -= dt * 4; this.sonHasar = 0; if (S.can <= 0) return this.ol('soguk'); } } else S.isi = Math.min(1, S.isi + dt * (z === 7 ? .14 : .06));
    if (this.don('dalgic', 1) && this.sonHasar > 4 && S.can < this.enCan()) S.can = Math.min(this.enCan(), S.can + dt * this.enCan() * .012);
    this.kum = z === 8 ? kis(0, 1, this.kum + dt * (ho > .72 ? .4 : -.3)) : Math.max(0, this.kum - dt * .5);
  }
  tani(k, v) { if (this.S.tanit[k]) return; this.S.tanit[k] = 1; this.olay('kart', { k, v }); }
  // ---- görüş: ışın taşa çarpınca durur
  bak() {
    const K = this.K; if (K.y < -.5) return; const r = this.gorR(), D = this.D, e = this.kes, n = 40, f = this.t * .37;
    const ac = (x, y) => { if (x < 0 || y < 0 || x >= GW || y >= GH) return; const i = (y | 0) * GW + (x | 0); if (!e[i]) { e[i] = 1; this.isik.push(i); } };
    const tara = (ox, oy, r) => { for (let k = 0; k < n; k++) { const a = k / n * 6.2832 + f, c = Math.cos(a), s = Math.sin(a); let ic = 0; for (let t = 0; t < r; t += .6) { const x = ox + c * t, y = oy + s * t; ac(x, y); ac(x + .7, y); ac(x, y + .7); if (yogAt(D, x, y) > .55 && (ic += .6) > 1.7) break; } } };
    tara(K.x, K.y, r); for (const q of this.fisek) tara(q.x, q.y, 15);
  }
  gorus(x, y, u) { const K = this.K, dx = x - K.x, dy = y - K.y, l = Math.hypot(dx, dy); if (l > u) return false; for (let t = .5; t < l - .8; t += .5) if (yogAt(this.D, K.x + dx / l * t, K.y + dy / l * t) > .55) return false; return true; }
  // ---- canlılar
  canlilar(dt, ho) {
    const K = this.K, D = this.D;
    for (const c of this.canli) {
      if (Math.abs(c.ey - K.y) > 26 && Math.abs(c.y - K.y) > 20) continue; c.t += dt; const dx = K.x - c.x, dy = K.y - c.y, u = Math.hypot(dx, dy);
      if (u < 9.5 && !this.S.tanit[c.tur] && this.gorus(c.x, c.y, 9.5)) this.tani(c.tur);
      if (c.tur === 'kestane') { if (u < .95) this.vur(8, 'kestane', c.x, c.y); continue; }
      if (c.tur === 'deniza' || c.tur === 'mor') { c.x = c.ex + Math.sin(c.t * .31) * 1.7; c.y = c.ey + Math.sin(c.t * .52 + 1) * 1.5; if (u < (c.tur === 'mor' ? 1.1 : .92)) this.vur(TEHLIKE[c.tur].can, c.tur, c.x, c.y); continue; }
      // köpekbalıkları
      const dp = c.tur === 'derink'; let hx = Math.cos(c.yon), hy = Math.sin(c.yon), h = dp ? 2.2 : 1.8;
      if (c.st === 'gez') { const ev = Math.atan2(c.ey - c.y, c.ex - c.x), uz = Math.hypot(c.ex - c.x, c.ey - c.y); c.yon += Math.sin(ev - c.yon) * dt * (uz > 5 ? 1.6 : 0) + Math.sin(c.t * .4 + c.no) * dt * .5; if (u < (dp ? 9 : 8) && ho > .62 && K.dok < 0 && !this.savas && this.gorus(c.x, c.y, 9)) { c.st = 'kilit'; c.t = 0; this.olay('kopek', c); } }
      else if (c.st === 'kilit') { h = .2; const a = Math.atan2(dy, dx); c.yon += Math.atan2(Math.sin(a - c.yon), Math.cos(a - c.yon)) * Math.min(1, dt * 7); if (u > 14) c.st = 'gez'; else if (c.t > .95) { c.st = 'atil'; c.t = 0; } }
      else if (c.st === 'atil') { h = dp ? 15 : 13; if (c.t > .75) { c.st = 'don'; c.t = 0; } }
      else { h = 3; const a = Math.atan2(c.ey - c.y, c.ex - c.x) + .4; c.yon += Math.atan2(Math.sin(a - c.yon), Math.cos(a - c.yon)) * dt * 1.6; if (c.t > 4.5) { c.st = 'gez'; c.t = 0; } }
      hx = Math.cos(c.yon); hy = Math.sin(c.yon); const nx = c.x + hx * h * dt, ny = c.y + hy * h * dt;
      if (yogAt(D, nx + hx * 1.1, ny + hy * 1.1) > .45) { if (c.st === 'atil') { c.st = 'don'; c.t = 0; } c.yon += dt * 5 * (c.no % 2 ? 1 : -1); if (yogAt(D, nx, ny) < .45) { c.x += hx * h * dt * .3; c.y += hy * h * dt * .3; } } else { c.x = nx; c.y = ny; }
      if (u < (dp ? 1.35 : 1.1) && c.st !== 'don') { this.vur(TEHLIKE[c.tur].can, c.tur, c.x, c.y); c.st = 'don'; c.t = 0; }
    }
    if (K.y > 372 && K.y < 462) for (const b of D.baca) { const f = this.bacaFaz(b); if (Math.abs(b.y - K.y) < 10) { if (Math.hypot(b.x - K.x, b.y - K.y) < 9) this.tani('baca'); if (f > 1 && f < 2 && Math.abs(b.x - K.x) < .85 && K.y < b.y && K.y > b.y - b.h * Math.min(1, (f - 1) * 5)) this.vur(30, 'baca', b.x, K.y + 1); } }
  }
  bacaFaz(b) { const t = (this.t + b.faz) % 5.6; return t < 2.9 ? 0 : t < 4.2 ? (t - 2.9) / 1.3 : 1 + (t - 4.2) / 1.4; }   // 0 sakin, 0–1 fokurdar, 1–2 fışkırır
  // ---- eşyalar
  esyalar(dt) {
    const K = this.K; for (const f of this.fisek) { f.t -= dt; f.y -= dt * .25; } this.fisek = this.fisek.filter(f => f.t > 0);
    for (const b of this.bomba) { b.t -= dt; const n = yogAt(this.D, b.x, b.y + .3 + dt); if (n < .5) b.y += dt * 1.5; if (b.t <= 0) { this.patla(b.x, b.y); } } this.bomba = this.bomba.filter(b => b.t > 0);
  }
  patla(x, y) {
    const D = this.D; for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) { if (a * a + b * b > 10) continue; const px = Math.floor(x) + a, py = Math.floor(y) + b; if (px < 2 || py < 3 || px > GW - 3) continue; const i = py * GW + px; if (D.yog[i] > 60 && (D.mal[i] === M.TAS || D.mal[i] === M.CATLAK)) { D.yog[i] = 0; D.mal[i] = 0; this.kirik[i >> 3] |= 1 << (i & 7); } }
    D.yeni = 1; this.yolKirli = true; this.kirli = true; this.olay('patla', { x, y }); if (Math.hypot(this.K.x - x, this.K.y - y) < 3.4) this.vur(20, 'patlat', x, y);
    for (const c of this.canli) if (c.vx !== undefined && Math.hypot(c.x - x, c.y - y) < 6 && (c.tur === 'kopek' || c.tur === 'derink')) { c.st = 'don'; c.t = -4; }
  }
  // ---- bekçiler
  bekci(dt, dx, dy, m) {
    const K = this.K, D = this.D, S = this.S; let w = this.savas;
    if (!w) { for (const a of D.arena) { const no = a.b / 2 - 1; if (a.b % 2 || this.don('bekci', no)) continue; const u = Math.hypot((K.x - a.x) / a.rx, (K.y - a.y) / a.ry); if (u < 1.9 && !S.tanit['bk' + no]) { S.tanit['bk' + no] = 1; this.olay('kart', { k: 'bekci', no }); } if (u < .93) { this.savas = { no, a, x: a.x, y: a.y, hx: a.x, hy: a.y, can: BEKCI[no].can, st: 'bekle', t: 1.6, say: 0, sira: 0, asama: 0, sag: 1, sars: 0 }; this.olay('savas', no); } } return; }
    const B = BEKCI[w.no], a = w.a, u = Math.hypot((K.x - a.x) / a.rx, (K.y - a.y) / a.ry); w.t -= dt; w.sars = Math.max(0, w.sars - dt);
    if (u > 1.7) { this.savas = null; this.isaret = []; this.mermi = []; this.olay('savasBitti', 0); return; }
    w.sag = K.x > w.x ? 1 : -1;
    if (w.st === 'bekle') {
      const ta = a.x + Math.sin(this.t * .7 + w.no) * a.rx * .45, tb = a.y - a.ry * .15 + Math.sin(this.t * 1.1) * a.ry * .25; w.x += (ta - w.x) * dt * 1.8; w.y += (tb - w.y) * dt * 1.8;
      if (w.t <= 0) { if (w.say >= 3 + (w.asama > 1 ? 1 : 0)) { w.st = 'yorgun'; w.t = 5.5; w.say = 0; w.pay = B.can / 3; this.olay('yorgun', w.no); } else { w.say++; this.saldir(w, B); } }
    } else if (w.st === 'isaret') { if (w.t <= 0) { w.st = w.dal ? 'dal' : 'bekle'; w.t = w.dal ? .5 : .9 - w.asama * .15; w.bx = w.x; w.by = w.y; this.olay('vurus', w.no); } }
    else if (w.st === 'dal') { const p = 1 - Math.max(0, w.t) / .5; w.x = w.bx + (w.dal[0] - w.bx) * p; w.y = w.by + (w.dal[1] - w.by) * p; if (Math.hypot(K.x - w.x, K.y - w.y) < 1.9) this.vur(B.vur, 'bekci', w.x, w.y); if (w.t <= 0) { w.st = 'bekle'; w.t = 1 - w.asama * .15; w.dal = null; } }
    else if (w.st === 'yorgun') {
      w.y += (a.y + a.ry * .3 - w.y) * dt * 2;
      const ax = w.x - K.x, ay = w.y - K.y, l = Math.hypot(ax, ay); if (l < 2.7 && (m < .15 || (ax * dx + ay * dy) / l > .1)) { const k = Math.min(dt * this.kesGuc(), w.pay); w.can -= k; w.pay -= k; w.sars = .15; w.kes = this.t; if ((this.toz = (this.toz || 0) - dt) < 0) { this.toz = .08; this.olay('kes', { x: w.x - ax / l * .8, y: w.y - ay / l * .8, b: 1 }); } }
      if (w.can <= .01) { S.bekci |= 1 << w.no; S.can = Math.min(this.enCan(), S.can + 40); this.kirli = true; this.kapiAc(w.no, 1); this.savas = null; this.isaret = []; this.mermi = []; this.giden = { no: w.no, x: w.x, y: w.y, t: this.t, sag: w.sag }; this.olay('bekciYendi', w.no); return; }
      if (w.t <= 0 || w.pay <= .001) { if (w.pay <= .001) w.asama++; w.st = 'bekle'; w.t = 1.5; }
    }
    for (const i of this.isaret) { i.t -= dt; if (i.t <= 0 && i.t > -.3) { let d = false; if (i.tip === 'daire') d = Math.hypot(K.x - i.x, K.y - i.y) < i.r; else if (i.tip === 'bant') d = Math.abs(K.y - i.y) < i.r; else if (i.tip === 'sutun') d = Math.abs(K.x - i.x) < i.r; if (!i.v && i.tip !== 'cizgi') { i.v = 1; this.olay('carpma', i); } if (d && i.tip !== 'cizgi') this.vur(B.vur, 'bekci', i.x ?? K.x, i.y ?? K.y); } }
    this.isaret = this.isaret.filter(i => i.t > -.45);
    for (const p of this.mermi) { p.x += p.vx * dt; p.y += p.vy * dt; p.t -= dt; if (Math.hypot(p.x - K.x, p.y - K.y) < .8) { this.vur(B.vur, 'bekci', p.x, p.y); p.t = 0; } } this.mermi = this.mermi.filter(p => p.t > 0);
  }
  saldir(w, B) {
    const K = this.K, a = w.a, tur = B.saldiri[w.sira++ % B.saldiri.length], s = 1.25 - w.asama * .12; w.st = 'isaret'; w.dal = null; w.tur = tur; w.t = s;
    if (tur === 'carp') { const n = 1 + (w.asama > 0) + (w.no > 2) + (w.no > 3); for (let k = 0; k < n; k++) this.isaret.push({ tip: 'daire', x: K.x + (k ? (Math.random() - .5) * 8 : K.vx * .25), y: K.y + (k ? (Math.random() - .5) * 5 : K.vy * .25), r: 2.1, t: s + k * .35, s: s + k * .35 }); w.t = s + n * .35 - .3; }
    else if (tur === 'atil') { const l = Math.hypot(K.x - w.x, K.y - w.y) || 1, u = Math.min(l + 2.5, 13), hx = kis(a.x - a.rx * .85, a.x + a.rx * .85, w.x + (K.x - w.x) / l * u), hy = kis(a.y - a.ry * .8, a.y + a.ry * .8, w.y + (K.y - w.y) / l * u); w.dal = [hx, hy]; this.isaret.push({ tip: 'cizgi', x: w.x, y: w.y, hx, hy, r: 1.7, t: s, s }); }
    else if (tur === 'tara') { const y = K.y; this.isaret.push({ tip: 'bant', y, x1: a.x - a.rx, x2: a.x + a.rx, r: 1.25, t: s, s }); if (w.asama) { const y2 = y > a.y ? y - 5 : y + 5; this.isaret.push({ tip: 'bant', y: y2, x1: a.x - a.rx, x2: a.x + a.rx, r: 1.1, t: s + .7, s: s + .7 }); } }
    else if (tur === 'sac') { const n = 9 + w.asama * 2, f = Math.random() * 6; for (let k = 0; k < n; k++) { const q = k / n * 6.2832 + f; this.mermi.push({ x: w.x, y: w.y, vx: Math.cos(q) * 3.4, vy: Math.sin(q) * 3.4, t: 4 }); } this.isaret.push({ tip: 'cizgi', x: w.x, y: w.y, hx: w.x, hy: w.y, r: 0, t: .1, s: .1 }); w.t = 1.6; }
    else if (tur === 'sut') { const n = 3 + (w.asama > 0), f = K.x + K.vx * .3; for (let k = 0; k < n; k++) { const x = k ? kis(a.x - a.rx, a.x + a.rx, f + (k % 2 ? 1 : -1) * (2.9 + (k >> 1) * 3)) : f; this.isaret.push({ tip: 'sutun', x, y1: a.y - a.ry, y2: a.y + a.ry, r: 1, t: s + (k ? .25 : 0), s: s + (k ? .25 : 0) }); } w.t = s + .3; }
    this.olay('isaret', { tur, no: w.no });
  }
  kapiAc(no, canli) { const D = this.D, y0 = no === 4 ? 617 : BOLGE[(no + 1) * 2].y - 2; for (let y = y0; y < y0 + 5; y++) for (let x = 0; x < GW; x++) { const i = y * GW + x; if (D.mal[i] === M.KAPI) { D.mal[i] = 0; D.yog[i] = 0; } } D.yeni = 1; this.yolKirli = true; }
  sonOda(dt) {
    const K = this.K, S = this.S; if (S.son) return; let y = null;
    this.D.zincir.forEach((c, i) => { if (!this.don('zincir', i) && Math.hypot(c.x - K.x, c.y - 1 - K.y) < 2.2) y = [c, i]; });
    if (y) { if (this.kesimAdim(dt, y[0], 75 / this.kesGuc(), 'Zinciri kesiyorsun')) { S.zincir |= 1 << y[1]; this.kirli = true; this.olay('zincir', y[1]); if (S.zincir === 7) { S.son = 1; this.bitis = this.t; this.olay('son'); } } else this.kesim.zin = 1; } else if (this.kesim && this.kesim.zin) this.kesim = null;
  }
  // ---- düğmeler: yalnızca basınca çalışır
  yakinBina() { const K = this.K; if (K.mod !== 'yuru') return null; for (const b of BINA) if (Math.abs(b.x - K.x) < 2.5 && this.binaGorunur(b)) return b; return null; }
  binaGorunur(b) { return !b.para || this.S.bina[b.id] || (this.S.enDerin >= b.yer && (b.id !== 'koy' || this.S.bina.atolye) && (b.id !== 'market' || this.S.bina.koy) && (b.id !== 'muze' || this.S.kemik)); }
  eylemler() {
    const K = this.K, S = this.S, l = []; if (this.olu || this.binis) return l; const b = this.yakinBina();
    if (b) { if (b.para && !S.bina[b.id]) l.push({ id: 'yap', b: b.id, ad: `${b.ad} kur`, alt: para(b.para), kapali: S.para < b.para }); else if (b.id === 'hava') l.push({ id: 'hava', ad: 'Hava doldur', kapali: S.hava > this.enHava() - .5 && S.can > this.enCan() - .5 }); else if (b.id === 'kayit') l.push({ id: 'kaydet', ad: 'Kaydet', nokta: this.kirli }); else l.push({ id: 'ac', b: b.id, ad: b.ad }); }
    if (K.mod === 'yuru' && K.x > -2.2 && this.don('dalgic', 0)) l.push({ id: 'ac', b: 'can', ad: 'Dalış çanı' });
    if (K.mod === 'yuz') {
      for (const i of this.D.istasyon) if (i && Math.hypot(i.x - K.x, i.y - K.y) < 3.2 && this.don('dalgic', 0) && i.z > 1) { if (S.ist >> i.z & 1) l.push({ id: 'cik', ad: 'Çanla yukarı' }); else l.push({ id: 'ist', z: i.z, ad: 'Halat uzat', alt: para(ISTASYON_F[i.z]), kapali: S.para < ISTASYON_F[i.z] }); }
      if (this.don('dalgic', 3) && !this.balon && this.yuk() > 0 && K.y > 5) l.push({ id: 'balon', ad: 'Yükü yolla', yan: 1 });
      for (const m of MARKET) if (S.esya[m.id] > 0 && K.y > 2) l.push({ id: m.id, ad: m.ad, n: S.esya[m.id], yan: 1 });
    }
    return l;
  }
  eylem(e) {
    const S = this.S, K = this.K;
    switch (e.id) {
      case 'hava': S.hava = this.enHava(); S.can = this.enCan(); S.isi = 1; this.kirli = true; this.olay('doldu'); return true;
      case 'kaydet': this.kaydet(); return true;
      case 'yap': { const b = BINA[BN[e.b]]; if (S.para < b.para || S.bina[b.id]) return false; S.para -= b.para; S.bina[b.id] = 1; this.kirli = true; this.olay('kuruldu', b); return true; }
      case 'cik': this.binis = { bx: K.x, by: K.y, hx: -1.6, hy: -1.85, t: 0, s: 2.2, yukari: 1 }; this.olay('can', 1); return true;
      case 'ist': return this.istasyonAl(e.z);
      case 'balon': for (const k in S.canta) S.depo[k] = (S.depo[k] || 0) + S.canta[k]; S.canta = {}; this.balon = true; this.olay('balon', { x: K.x, y: K.y }); return true;
      case 'yedek': if (S.esya.yedek < 1 || S.hava > this.enHava() * .85) { this.bilgi('Tüpün zaten dolu sayılır.'); return false; } S.esya.yedek--; S.hava = Math.min(this.enHava(), S.hava + this.enHava() * .5); this.uyar.h1 = this.uyar.h2 = 0; this.olay('doldu'); return true;
      case 'fisek': if (S.esya.fisek < 1) return false; S.esya.fisek--; this.fisek.push({ x: K.x, y: K.y, t: 14 }); for (const c of this.canli) if ((c.tur === 'kopek' || c.tur === 'derink') && Math.hypot(c.x - K.x, c.y - K.y) < 16) { c.st = 'don'; c.t = -9; } this.olay('fisek', { x: K.x, y: K.y }); return true;
      case 'patlat': if (S.esya.patlat < 1) return false; this.tani('patlat'); S.esya.patlat--; this.bomba.push({ x: K.x, y: K.y + .3, t: 3 }); this.olay('bomba'); return true;
    }
    return false;
  }
  istasyonAl(z) { const S = this.S; if (S.ist >> z & 1 || S.para < ISTASYON_F[z] || S.enDerin < BOLGE[z].y + 3) return false; S.para -= ISTASYON_F[z]; S.ist |= 1 << z; this.yolKur(); this.kirli = true; this.olay('istasyon', z); return true; }
  canla(z) { const i = this.D.istasyon[z]; if (!i || !(this.S.ist >> z & 1)) return false; this.binis = { bx: this.K.x, by: this.K.y, hx: i.x, hy: i.y, t: 0, s: 2.6 }; this.olay('can', 0); return true; }
  binisAdim(dt) { const b = this.binis, K = this.K; b.t += dt; if (b.t >= b.s / 2 && !b.o) { b.o = 1; K.x = b.hx; K.y = b.hy; K.vx = K.vy = 0; K.mod = b.yukari ? 'yuru' : 'yuz'; if (!b.yukari && !this.dalista) { this.dalista = true; this.S.dalis++; this.kirli = true; this.olay('dalis'); } this.bak(); } if (b.t >= b.s) this.binis = null; }
  // ---- alışveriş
  sat(sec, kat) { const S = this.S; let t = 0; for (const k in sec) { const n = Math.min(sec[k], this.var(k)); if (n <= 0) continue; t += n * FIYAT[k]; this.harca(k, n); } t = Math.round(t * (kat || 1)); S.para += t; S.kazanc += t; if (t) { this.kirli = true; this.olay('sat', t); } return t; }
  ambar() { const S = this.S; for (const k in S.canta) S.depo[k] = (S.depo[k] || 0) + S.canta[k]; S.canta = {}; this.kirli = true; }
  alinir(gi) { const s = this.S.don[gi]; if (s >= 12) return false; const b = bedel(gi, s + 1); if (b.para) return this.S.para >= b.para; for (const k in b.mal) if (this.var(k) < b.mal[k]) return false; return true; }
  donAl(gi) { if (!this.alinir(gi)) return false; const S = this.S, b = bedel(gi, S.don[gi] + 1), eh = this.enHava(), ec = this.enCan(); if (b.para) S.para -= b.para; else for (const k in b.mal) this.harca(k, b.mal[k]); S.don[gi]++; S.hava += this.enHava() - eh; S.can += this.enCan() - ec; this.kirli = true; this.olay('donanim', gi); return true; }
  yeter(g, n = 1) { let k = 1e9; for (const i in g) k = Math.min(k, Math.floor(this.var(i) / g[i])); return Math.min(k, n); }
  uret(id, n) { const u = URUN.find(q => q.id === id); n = this.yeter(u.g, n); if (n < 1) return 0; for (const k in u.g) this.harca(k, u.g[k] * n); const T = this.S.tez, top = l => l.reduce((t, j) => t + URUN.find(q => q.id === j.u).t * j.n, 0); const l = this.don('dalgic', 2) && top(T[1]) < top(T[0]) ? T[1] : T[0]; const s = l[l.length - 1]; if (s && s.u === id) s.n += n; else l.push({ u: id, n, t: 0 }); this.kirli = true; this.olay('uret', id); return n; }
  tezgah(dt) { for (const l of this.S.tez) { const j = l[0]; if (!j) continue; j.t += dt; const u = URUN.find(q => q.id === j.u); if (j.t >= u.t) { j.t -= u.t; j.n--; this.S.depo[j.u] = (this.S.depo[j.u] || 0) + 1; this.olay('urun', u); if (j.n <= 0) { l.shift(); if (l[0]) l[0].t = 0; } } } }
  takas(id, n = 1) { const m = MALZEME.find(q => q.id === id); n = this.yeter(m.g, n); if (n < 1) return 0; for (const k in m.g) this.harca(k, m.g[k] * n); this.S.depo[id] = (this.S.depo[id] || 0) + n; this.kirli = true; this.olay('takas', id); return n; }
  marketAl(id) { const m = MARKET.find(q => q.id === id), S = this.S; if (S.para < m.f || S.esya[id] >= m.en) return false; S.para -= m.f; S.esya[id]++; this.kirli = true; this.olay('market', id); return true; }
  // ---- yakın hedef
  hedefler() {
    const S = this.S, l = []; let en = null;
    if (S.son) return [{ y: 'Deniz senin. Dilediğince dal.', o: 1 }];
    DONANIM.forEach((d, i) => { const s = S.don[i]; if (s >= 12) return; const b = bedel(i, s + 1); if (b.para) { if (!en || b.para < en.b) en = { b: b.para, y: `${d.ad} ${s + 1}: ${para(Math.max(0, b.para - S.para))} para kaldı`, o: S.para / b.para, hazir: `${d.ad} ${s + 1} alınabilir` }; } });
    if (en) l.push({ y: en.o >= 1 ? en.hazir : en.y, o: Math.min(1, en.o) });
    else { let e2 = null; DONANIM.forEach((d, i) => { const s = S.don[i]; if (s >= 12) return; const b = bedel(i, s + 1).mal; let v = 0, t = 0, ek = null; for (const k in b) { t += b[k]; v += Math.min(b[k], this.var(k)); if (!ek && this.var(k) < b[k]) ek = k; } if (!e2 || s < e2.s || (s === e2.s && v / t > e2.o)) e2 = { s, o: v / t, y: ek ? `${d.ad} ${s + 1}: eksik ${AD[ek].toLocaleLowerCase('tr')}` : `${d.ad} ${s + 1} alınabilir` }; }); if (e2) l.push(e2); }
    for (const b of BINA) if (b.para && !S.bina[b.id]) { if (this.binaGorunur(b)) l.push({ y: S.para >= b.para ? `${b.ad} kurulabilir` : `${b.ad}: ${para(b.para - S.para)} para kaldı`, o: Math.min(1, S.para / b.para) }); break; }
    const z = bolgeNo(S.enDerin), by = this.S.bekci; const bk = BEKCI.findIndex((b, i) => !(by >> i & 1));
    if (z < 9) { const h = BOLGE[z + 1]; if (z % 2 && bk >= 0 && BEKCI[bk].z === z) l.push({ y: `Bekçi ${BEKCI[bk].ad}: ${h.y - 11} metrede`, o: S.enDerin / h.y }); else l.push({ y: `${h.ad}: ${h.y} metrede`, o: S.enDerin / h.y }); }
    else l.push({ y: by >> 4 & 1 ? 'Dipte üç zincir var' : 'Yedikol: 606 metrede', o: S.enDerin / SON_DIP });
    let ek = null; for (const o of this.D.ozel) if (o.tur === 'kemik' && o.z <= z && !this.don('kemik', o.no)) { const f = o.no >> 2; let n = 0; for (let k = 0; k < 4; k++) n += this.don('kemik', f * 4 + k); if (!ek || n > ek.n) ek = { n, y: `${FOSIL[f].ad}: ${KEMIK_AD[o.no & 3]} ${BOLGE[o.z].ad} içinde`, o: n / 4 }; } if (ek && S.kemik) l.push(ek);
    for (const g of this.D.gizli) if (g.z <= z && !this.don('gizli', g.z)) { l.push({ y: `Gizli batık: ${BOLGE[g.z].ad}, ${Math.round(g.y / 5) * 5} m dolayı`, o: 0 }); break; }
    for (const [i, d] of DALGIC.entries()) if (d.z <= z && !this.don('dalgic', i)) { l.push({ y: `Kayıp dalgıç: ${BOLGE[d.z].ad} içinde`, o: 0 }); break; }
    return l;
  }
  hedef() { const l = this.hedefler(); return l.length ? l[this.hedefNo % l.length] : null; }
}
const YON = Array.from({ length: 12 }, (_, k) => [Math.cos(k / 12 * 6.28319), Math.sin(k / 12 * 6.28319)]), SIFIR = [0, 0];
const para = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.');
