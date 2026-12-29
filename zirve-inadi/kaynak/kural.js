// Zirve İnadı kuralları. Çizim, ses ve dokunma bilmez; oyun, botlar ve sınamalar aynı dosyayı kullanır.
const K = (() => {
  const v = typeof V !== 'undefined' ? V : require('./veri.js');
  const EN = v.EN, BOY = v.BOY, N = EN * BOY;
  // kare türleri
  const BOS = 0, YUM = 1, GEV = 2, SERT = 3, KAR = 4, CAT = 5, DUV = 6, KAPI = 7, GIZ = 8, SARK = 9, MUH = 10, HAVA = 11;
  // kare işaretleri
  const GOR = 1, ANA = 2, ISLAK = 4, AKIM = 8, KAZI = 16, IZ = 32, CKAR = 64, ODA = 128;
  // yönler: 0 yukarı 1 sağ 2 aşağı 3 sol, 4 sağ üst 5 sağ alt 6 sol alt 7 sol üst (4-7 yalnızca bir yanı açıksa)
  const DX = [0, 1, 0, -1, 1, 1, -1, -1], DY = [1, 0, -1, 0, 1, -1, -1, 1], ters = y => y < 4 ? (y + 2) % 4 : 4 + (y - 2) % 4;
  const UZAK = 65535;
  const ix = (x, y) => y * EN + x;
  const bolge = y => Math.min(11, Math.max(0, (y / 100) | 0));

  // ---------- rastgelelik ----------
  function zar(t) { let a = t >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let q = Math.imul(a ^ a >>> 15, 1 | a); q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0) / 4294967296; }; }
  function hash(x, y, t) { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(t, 1274126177); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; }
  function gurultu(x, y, t) {
    const a = Math.floor(x), b = Math.floor(y), fx = x - a, fy = y - b, u = fx * fx * (3 - 2 * fx), w = fy * fy * (3 - 2 * fy);
    return (hash(a, b, t) * (1 - u) + hash(a + 1, b, t) * u) * (1 - w) + (hash(a, b + 1, t) * (1 - u) + hash(a + 1, b + 1, t) * u) * w;
  }
  // zirveye doğru dağ daralır
  function disarida(x, y) { if (x < 0 || x >= EN || y < 0 || y >= BOY) return true; if (y < 1150) return false; const y2 = 24 - (y - 1150) * .42; return Math.abs(x + .5 - 24) > Math.max(3, y2); }

  function tasSec(z, oran, r) { // bölge içinde yükseldikçe en yeni taş çoğalır
    const m = v.BOLGE[z].tas, k = Object.keys(m), son = k[k.length - 1]; let top = 0;
    const ag = id => id === son && z ? m[id] * (.35 + 1.3 * oran) : m[id];
    for (const id of k) top += ag(id);
    let s = r() * top; for (const id of k) { s -= ag(id); if (s <= 0) return +id; } return +k[0];
  }

  // sert kaya kırmadan ulaşılan kareler
  function ulasilan(T) { const g = new Uint8Array(N), q = [20]; g[20] = 1; for (let a = 0; a < q.length; a++) { const i = q[a], x = i % EN; for (const j of [x > 0 ? i - 1 : -1, x < EN - 1 ? i + 1 : -1, i - EN, i + EN]) if (j >= 0 && j < N && !g[j] && T[j] !== SERT && T[j] !== DUV && T[j] !== HAVA) { g[j] = 1; q.push(j); } } return g; }

  // ---------- dağ üretimi ----------
  function uret(tohum) {
    const r = zar(tohum), T = new Uint8Array(N), O = new Uint8Array(N), F = new Uint8Array(N), nesne = [];
    const t1 = (r() * 1e9) | 0, t2 = (r() * 1e9) | 0, t3 = (r() * 1e9) | 0;
    for (let y = 0; y < BOY; y++) for (let x = 0; x < EN; x++) {
      const i = ix(x, y), z = bolge(y);
      if (disarida(x, y)) { T[i] = HAVA; continue; }
      if (y < v.KOY_BOY) { T[i] = BOS; F[i] |= GOR; continue; }
      let c = gurultu(x / 4.5, y / 3.2, t1) > (y < 14 ? .57 : .635) ? BOS : YUM;
      if (c && z > 0 && gurultu(x / 3.6, y / 3, t2) > .745) c = SERT;
      else if (c) {
        const g = gurultu(x / 3, y / 3, t3), h = hash(x, y, t3);
        if (z === 1 && g > .5) c = GEV;
        if (z === 5 && g > .3) { c = KAR; if (h < .3) F[i] |= CKAR; }
        if (z === 6 && g > .62) c = CAT;
        if (z > 6 && z !== 6 && h < .16) c = KAR;
        if (z === 1 && g <= .5 && h < .04) c = GEV;
      }
      T[i] = c;
    }
    // ana yol: her zaman çıkılabilir, sert kaya içermez
    const yol = new Int16Array(BOY).fill(20); let x = 20, y = 0;
    const ana = (a, b) => { const i = ix(a, b); F[i] |= ANA; if (T[i] === SERT) T[i] = b >= 500 && b < 600 ? KAR : YUM; if (T[i] !== BOS && b >= v.KOY_BOY && hash(a, b, t2) < .4) T[i] = BOS; };
    const duz = b => v.BEKCI.some(k => b >= k.y - 1 && b <= k.y + 11);
    ana(x, 0);
    while (y < BOY - 1) {
      const yuk = 1 + (r() * 4 | 0);
      for (let k = 0; k < yuk && y < BOY - 1; k++) { y++; yol[y] = x; ana(x, y); }
      if (duz(y) || y < 4) continue;
      const pay = y > 1120 ? Math.max(1, 20 - (y - 1120) * .3) : 20;
      let hx = Math.round(24 + (r() * 2 - 1) * pay); hx = Math.max(x - 8, Math.min(x + 8, hx));
      if (y > 1188) hx = 24;
      while (x !== hx && !disarida(x + Math.sign(hx - x), y)) { x += Math.sign(hx - x); ana(x, y); }
      yol[y] = x;
    }
    for (let b = 1190; b < BOY; b++) for (let a = 20; a < 28; a++) if (!disarida(a, b)) { if (b > 1196) { T[ix(a, b)] = BOS; F[ix(a, b)] |= ANA; } }
    const bosYer = (a, b) => a > 0 && a < EN - 1 && !disarida(a, b) && b > 5 && b < BOY - 6;
    // bölgelere özel yapılar
    for (let k = 0; k < 11; k++) { // şelaleler
      const a = 2 + (r() * (EN - 5) | 0), b = 204 + (r() * 72 | 0), u = 10 + (r() * 12 | 0);
      for (let j = 0; j < u; j++) for (let e = 0; e < 2; e++) { const i = ix(a + e, b + j); if (b + j < 298) { T[i] = BOS; F[i] |= ISLAK; } }
    }
    for (let k = 0; k < 10; k++) { // hava akımları
      const a = 2 + (r() * (EN - 5) | 0), b = 303 + (r() * 70 | 0), u = 14 + (r() * 13 | 0);
      for (let j = 0; j < u; j++) for (let e = 0; e < 2; e++) { const i = ix(a + e, b + j); if (b + j < 398) { T[i] = BOS; F[i] |= AKIM; } }
    }
    const odalar = [];
    for (let d = 0; d < 400 && odalar.length < 12; d++) { // gizli odalar
      const g = 7 + (r() * 3 | 0), h = 5, a = 1 + (r() * (EN - g - 2) | 0), b = 403 + (r() * 88 | 0); let ol = b + h < 499;
      for (let j = -1; j <= h && ol; j++) for (let e = -1; e <= g && ol; e++) { const q = ix(Math.max(0, Math.min(EN - 1, a + e)), b + j); if (F[q] & (ANA | ODA)) ol = false; }
      if (!ol) continue;
      const n = odalar.length;
      for (let j = 0; j < h; j++) for (let e = 0; e < g; e++) { const i = ix(a + e, b + j), kenar = !j || !e || j === h - 1 || e === g - 1; T[i] = kenar ? DUV : BOS; F[i] |= ODA; O[i] = 0; }
      const sol = r() < .5, kx = sol ? a : a + g - 1; T[ix(kx, b + 1)] = n % 2 ? GIZ : KAPI;
      const dis = kx + (sol ? -1 : 1); if (dis >= 0 && dis < EN && (T[ix(dis, b + 1)] === SERT)) T[ix(dis, b + 1)] = YUM;
      for (let q = 0; q < 4; q++) O[ix(a + 1 + (r() * (g - 2) | 0), b + 1 + (r() * 3 | 0))] = 5 + (r() * 3 | 0);
      odalar.push([a + (g >> 1), b + 2]);
    }
    for (let b = 901; b < 999; b++) for (let a = 0; a < EN; a++) { const i = ix(a, b); if (T[i] === BOS && !(F[i] & ANA && hash(a, b, t1) < .7) && T[i + EN] !== BOS && T[i + EN] !== SARK && T[i - EN] === BOS && hash(a, b, t3) < .4) T[i] = SARK; }
    // kamplar
    v.KAMP.forEach((k, n) => { const a = Math.max(3, Math.min(EN - 4, yol[k.y])); for (let e = -2; e <= 2; e++) for (let j = 0; j < 2; j++) { const i = ix(a + e, k.y + j); T[i] = BOS; O[i] = 0; F[i] = F[i] & ~(ISLAK | AKIM) | ANA; } nesne.push({ t: 'kamp', k: n, x: a, y: k.y }); });
    // bekçi alanları ve mühürler
    v.BEKCI.forEach((b, n) => {
      const c = Math.max(6, Math.min(EN - 7, yol[b.y])); b.cx = c;
      for (let j = 0; j < 9; j++) for (let e = -5; e <= 5; e++) { const i = ix(c + e, b.y + j); T[i] = BOS; O[i] = 0; F[i] = F[i] & ~CKAR | ODA; }
      for (let a = 0; a < EN; a++) { T[ix(a, b.y + 9)] = MUH; O[ix(a, b.y + 9)] = 0; }
      nesne.push({ t: 'bekci', k: n, x: c, y: b.y });
    });
    // taşlar (damar damar)
    for (let z = 0; z < 12; z++) {
      const a0 = Math.max(v.KOY_BOY, z * 100), a1 = z * 100 + 100; let dolu = 0;
      for (let i = a0 * EN; i < a1 * EN; i++) if (T[i] && T[i] < DUV) dolu++;
      let kalan = dolu * v.BOLGE[z].yogun, kor = 9999;
      while (kalan > 0 && kor--) {
        let a = r() * EN | 0, b = a0 + (r() * (a1 - a0) | 0), u = 1 + (r() * 3.4 | 0); const id = tasSec(z, (b - a0) / (a1 - a0), r);
        while (u-- > 0) { const i = ix(a, b); if (T[i] && T[i] < DUV && !O[i]) { O[i] = id; kalan--; } const q = r() * 4 | 0; a = Math.max(0, Math.min(EN - 1, a + DX[q])); b = Math.max(a0, Math.min(a1 - 1, b + DY[q])); }
      }
    }
    for (let e = -1; e < 2; e++) { const i = ix(20 + e, 5); if (T[i]) O[i] = 1; } // ilk taş hemen görünsün
    // kaya yüzüne dağılmış oyuklar: rota çoğunlukla bulunur, ara sıra kazmak ya da sıçramak gerekir
    for (let i = v.KOY_BOY * EN; i < N; i++) if (T[i] === YUM && !O[i] && hash(i % EN, i / EN | 0, t1 + 7) < (F[i] & ANA ? v.OYUK_YOL : v.OYUK)) T[i] = BOS;
    // eserler, notlar, pınarlar, kayıp dağcılar: ana yoldan sert kayasız erişilir
    const dolu = new Set(nesne.map(n => ix(n.x, n.y)));
    function koy(t, k, z, y0, y1) {
      for (let d = 0; d < 900; d++) {
        const b = y0 + (r() * (y1 - y0) | 0), kx = yol[b], uz = (d > 400 ? 2 : 4) + (r() * 9 | 0), a = kx + (r() < .5 ? -uz : uz);
        if (!bosYer(a, b) || !bosYer(a, b + 1) || v.BEKCI.some(q => b >= q.y - 2 && b <= q.y + 10) || v.KAMP.some(q => Math.abs(b - q.y) < 3)) continue;
        let ol = !dolu.has(ix(a, b)); const s = Math.sign(a - kx);
        for (let q = kx; q !== a + s && ol; q += s) if (T[ix(q, b)] >= DUV || F[ix(q, b)] & ODA) ol = false;
        for (const p of nesne) if (Math.abs(p.x - a) + Math.abs(p.y - b) < (d > 600 ? 4 : 7)) ol = false;
        if (!ol || F[ix(a, b)] & (ISLAK | AKIM)) continue;
        for (let q = kx; q !== a + s; q += s) { const i = ix(q, b); if (T[i] === SERT) T[i] = YUM; }
        for (let e = -1; e <= 1; e++) { const i = ix(a + e, b); if (t === 'pinar' || !e) { T[i] = BOS; O[i] = 0; } }
        nesne.push({ t, k, x: a, y: b }); dolu.add(ix(a, b)); return;
      }
      throw new Error('yerleşmedi ' + t + z);
    }
    for (let z = 0; z < 12; z++) {
      const a0 = z * 100, u = z === 11 ? 78 : 100;
      if (z === 4) { const u = ulasilan(T), s = odalar.filter(q => u[ix(q[0], q[1])]), o = s[r() * s.length | 0]; const i = ix(o[0], o[1]); O[i] = 0; nesne.push({ t: 'eser', k: z, x: o[0], y: o[1] }); dolu.add(i); }
      else koy('eser', z, z, a0 + (z ? 25 : 45), a0 + u * .9);
      koy('not', z, z, a0 + (z ? 10 : 25), a0 + u * .8);
      if (z > 1) koy('pinar', z * 2, z, a0 + 5, a0 + u * .3);
      if (z) koy('pinar', z * 2 + 1, z, a0 + u * .5, a0 + u * .85);
    }
    v.KAYIP.forEach((q, n) => koy('kayip', n, q.b, q.b * 100 + 20, q.b * 100 + 85));
    nesne.push({ t: 'zirve', k: 0, x: 24, y: 1198 });
    return { T, O, F, nesne };
  }

  // ---------- oyun durumu ----------
  const BASLA = () => ({ kazma: 1, mont: 1, bot: 1, matara: 1, canta: 1, ip: 1 });
  function yeni(tohum, tur, kural) {
    const h = uret(tohum);
    const o = {
      surum: v.SURUM, tohum, tur: tur || 1, kural: kural == null ? -1 : kural, ...h,
      para: 0, canta: {}, sandik: {}, esya: {}, malzeme: {}, sev: BASLA(),
      acik: { cadir: 1, asevi: 1, tarti: 1, dukkan: 1 }, arsa: {}, parcaAcik: { kazma: 1, matara: 1, canta: 1 },
      acilis: 0, sonAcilis: -999, goz: [null, null, null], takasSay: 0, tuket: { fisek: 0, corba: 0, sargi: 0 },
      kampOn: [false, false, false], yardim: [false, false, false, false],
      eser: Array(12).fill(false), notlar: Array(12).fill(false), kurtar: Array(8).fill(false), bekci: [false, false, false, false], tasGor: {}, bolgeGor: 0,
      d: { x: 20, y: 0, yon: null, p: 0, bak: 1, kir: -1, inis: false, inisT: 0, hat: null, sersem: 0, dus: 0, kay: 0, son: 0 },
      can: 10, guc: 10, soguk: 0, sirt: -1, sure: 0, cikis: null, cikisSay: 0,
      say: { kir: 0, tas: 0, kazanc: 0, dusus: 0, enY: 0, soguk: 0, sert: 0 }, kayitVar: true, kirli: false,
      reklamBit: 0, yudum: false, kurtul: false, kampCorba: [false, false, false],
      cig: { t: 0, geri: 0, x: 0, say: 0 }, ruz: { faz: 0, t: 6, yon: 1 }, yil: null, yilT: 5, isikT: 10, isik: 0,
      dusen: [], kuyruk: [], bk: null, uyari: null, uyari2: null, uyG: {}, surpriz: [], olay: [], bitti: false, neden: null,
    };
    hazirla(o); gor(o, 20, 2); o.can = maxCan(o); o.guc = maxGuc(o); o.kayit = koyYaz(o);
    return o;
  }
  function hazirla(o) {
    Object.defineProperty(o, 'D', { value: new Uint16Array(N), writable: true, enumerable: false });
    Object.defineProperty(o, 'hasar', { value: new Map(), writable: true, enumerable: false });
    Object.defineProperty(o, 'nesneAt', { value: new Map(), writable: true, enumerable: false });
    for (const n of o.nesne) o.nesneAt.set(ix(n.x, n.y), n);
    o.nesne.filter(n => n.t === 'bekci').forEach(n => { v.BEKCI[n.k].cx = n.x; });
    haritaYol(o);
  }

  // ---------- oyuklar ---------- her açık karede bir tutunma noktası vardır
  const DERIN = 1, UFAK = 2;
  const tutX = (x, y) => y < 1 ? .5 : .22 + .56 * hash(x, y, 911), tutY = (x, y) => y < 1 ? .5 : .2 + .6 * hash(x, y, 523);
  function oyuk(o, x, y) { const i = ix(x, y); if (y < v.KOY_BOY || o.F[i] & (KAZI | ODA)) return 0; const h = hash(x, y, 377); return h < .15 ? DERIN : h > .8 && y > 60 ? UFAK : 0; }
  const uzanir = (o, x, y, k) => { const a = x + DX[k], b = y + DY[k]; return a >= 0 && a < EN && b >= 0 && b < BOY && (k < 4 || o.T[ix(a, y)] === BOS || o.T[ix(x, b)] === BOS); };
  function yonSec(o, ax, ay, x, y) { // joystick yönüne en uygun oyuğu, maden ya da kayayı seçer (ay yukarı artı)
    const u = Math.hypot(ax, ay); if (!u) return null; ax /= u; ay /= u; if (x === undefined) { x = o.d.x; y = o.d.y; }
    if (y === 0) return ay > .5 ? 0 : Math.abs(ax) < .4 ? null : ax > 0 ? 1 : 3;
    let e = null, ep = .62, m = null, mp = .8; const tx = tutX(x, y), ty = tutY(x, y);
    for (let k = 0; k < 8; k++) { if (!uzanir(o, x, y, k)) continue; const a = x + DX[k], b = y + DY[k], i = ix(a, b); let vx = DX[k] + tutX(a, b) - tx, vy = DY[k] + tutY(a, b) - ty; const n = Math.hypot(vx, vy), g = Math.hypot(DX[k], DY[k]); const c = .5 * (vx * ax + vy * ay) / n + .5 * (DX[k] * ax + DY[k] * ay) / g;
      if (o.T[i] === BOS) { if (c > ep) { ep = c; e = k; } } else if (o.O[i] && kirilir(o, i) && c > mp) { mp = c; m = k; } }
    const d4 = Math.abs(ax) > Math.abs(ay) ? (ax > 0 ? 1 : 3) : ay > 0 ? 0 : 2;
    if (m !== null && (e === null || mp > ep - .02)) return m; if (e !== null) return e; return d4;
  }
  function sicraHedef(o, ax, ay) { // aradaki pürüzsüz kayayı aşıp ulaşılan oyuk: {k, n} ya da null
    const d = o.d; if (d.y < v.KOY_BOY - 1 || o.bk || !(ax || ay)) return null; const k = Math.abs(ax) > Math.abs(ay) ? (ax > 0 ? 1 : 3) : ay > 0 ? 0 : 2;
    for (let n = 1, kaya = 0; n <= 4; n++) { const a = d.x + DX[k] * n, b = d.y + DY[k] * n; if (a < 0 || a >= EN || b < 1 || b >= BOY) return null; const i = ix(a, b); if (!(o.F[i] & GOR)) return null; if (o.T[i] === BOS) { if (kaya) return { k, n, i }; continue; } if (o.O[i] || !kirilir(o, i) || o.T[i] === SARK || o.T[i] === KAPI) return null; kaya++; if (kaya > 2) return null; }
    return null;
  }
  const sicraGuc = (o, n) => Math.max(maxGuc(o) * .02, v.GUC_KARE * 4 * gucKat(o, bolge(o.d.y))) * n;
  function sicra(o, ax, ay) {
    const d = o.d; if (d.yon !== null || d.inis || d.hat || d.sersem > 0) return false; const h = sicraHedef(o, ax, ay); if (!h) { olay(o, 'sicraYok'); return false; } const g = sicraGuc(o, h.n); if (o.guc < g * 1.5) { olay(o, 'sicraGucsuz'); return false; }
    o.guc -= g; for (let n = 1; n < h.n; n++) { const i = ix(d.x + DX[h.k] * n, d.y + DY[h.k] * n); if (o.T[i] !== BOS) { o.T[i] = BOS; o.F[i] |= KAZI; o.hasar.delete(i); yolAc(o, i); } }
    d.sic = h.n; d.yon = h.k; d.p = 0; d.kir = -1; d.geri = 0; olay(o, 'sicra', { i: h.i }); return true;
  }

  // ---------- değerler ----------
  const sv = (o, p) => v.PARCA[p].deger[o.sev[p] - 1];
  const takim = (o, n) => !!(o.acik.muze && o.eser[n * 3] && o.eser[n * 3 + 1] && o.eser[n * 3 + 2]);
  const maxCan = o => Math.round(sv(o, 'ip') * (o.kurtar[4] ? 1.1 : 1));
  const maxGuc = o => Math.round(sv(o, 'matara') * (takim(o, 3) ? 1.1 : 1));
  const cantaYer = o => Math.max(5, Math.round((sv(o, 'canta') + (o.kurtar[2] ? 10 : 0)) * (o.kural === 1 ? .5 : 1)));
  const montSinir = o => sv(o, 'mont') - (o.kural === 0 ? Math.min(150, Math.round(sv(o, 'mont') / 100) * 10) : 0) + (o.sev.mont === 12 ? 400 : 0);
  const satisKat = o => (1 + (takim(o, 2) ? .05 : 0) + (o.kurtar[7] ? .05 : 0)) * (o.kural === 1 ? 2 : 1);
  function yuk(o) { let t = 0; for (const k in o.canta) t += o.canta[k] * v.TAS[k].agir; return t; }
  const tasFiyat = (o, k) => Math.round(v.TAS[k].fiyat * satisKat(o));
  const esyaFiyat = (o, e) => { let t = 0; const ic = v.ESYA[e].ic; for (const k in ic) t += ic[k] * v.TAS[k].fiyat; return Math.round(t * 1.6 * satisKat(o) / 5) * 5; };
  const fiyat = (p, s) => { const q = (v.FIYAT[s] || 0) * v.PARCA[p].fiyatKat; return s > 3 ? Math.round(q / 100) * 100 : Math.round(q / 10) * 10; };
  function istek(p, s) { const q = v.ISTEK[s], c = {}; if (!q) return null; for (const k in q) c[k === 'ozel' ? v.PARCA[p].ozel : k] = q[k]; return c; }
  function yukHiz(o) { if (o.sev.bot >= 12) return 1; const y = yuk(o) * (o.sev.canta >= 8 ? .75 : 1), t = v.PARCA.bot.tasi[o.sev.bot - 1]; return y <= t ? 1 : Math.max(.45, 1 - .55 * (y - t) / t); }
  const tehlike = (o, z) => v.BOLGE[z].hasar;
  const gucKat = (o, z) => v.BOLGE[z].guc * (z === 10 && o.sev.matara < 12 ? 1.35 : 1) * tasarruf(o);
  const tasarruf = o => (o.kurtar[1] ? .9 : 1) / (o.reklamBit > o.sure ? 1.5 : 1);
  const donusGuc = o => { const q = o.D[ix(o.d.x, o.d.y)]; return q === UZAK ? 0 : q * v.GUC_INIS * tasarruf(o); };
  const kirSure = (o, i) => { const t = o.T[i], z = bolge(i / EN | 0); if (t === KAPI) return .8; let s = v.BOLGE[z].sertlik; if (t === KAR) s *= .45; else if (t === CAT) s *= .6; else if (t === GEV) s *= .8; else if (t === SARK) s *= .35; else if (t === SERT || t === DUV) s *= 2.2; if (o.O[i]) s *= 1.25; return Math.max(.07, s / sv(o, 'kazma') / (o.kurtar[0] ? 1.08 : 1)); };
  const kirilir = (o, i) => { const t = o.T[i]; return t !== BOS && t !== MUH && t !== HAVA && (t !== SERT && t !== DUV || o.sev.kazma >= 8); };

  // ---------- dönüş yolu: köye uzaklık haritası ----------
  const gecilir = (o, i) => o.T[i] === BOS && (o.F[i] & GOR);
  function haritaYol(o) {
    const D = o.D; D.fill(UZAK); const q = new Int32Array(N); let a = 0, b = 0;
    const seed = []; for (let x = 0; x < EN; x++) seed.push([ix(x, 0), 0]);
    for (const n of o.nesne) if (n.t === 'kamp' && o.kampOn[n.k]) seed.push([ix(n.x, n.y), 5]);
    for (const [i, d] of seed) if (d === 0) { D[i] = 0; q[b++] = i; }
    let bek = seed.filter(s => s[1]);
    while (a < b || bek.length) {
      if (bek.length && (a >= b || D[q[a]] >= 5)) { for (const [i] of bek) if (D[i] > 5) { D[i] = 5; q[b++] = i; } bek = []; continue; }
      const i = q[a++], d = D[i] + 1, x = i % EN;
      if (x > 0) dene(i - 1); if (x < EN - 1) dene(i + 1); if (i >= EN) dene(i - EN); if (i + EN < N) dene(i + EN);
      function dene(j) { if (D[j] === UZAK && gecilir(o, j)) { D[j] = d; q[b++] = j; } }
    }
  }
  function yolAc(o, i) { // yeni açılan kare: uzaklığı komşularından alır, iyileşmeyi yayar
    if (!gecilir(o, i)) return; const D = o.D; let e = UZAK; const x = i % EN;
    const kom = (i, f) => { const x = i % EN; if (x > 0) f(i - 1); if (x < EN - 1) f(i + 1); if (i >= EN) f(i - EN); if (i + EN < N) f(i + EN); };
    kom(i, j => { if (D[j] < e) e = D[j]; });
    if (e === UZAK || e + 1 >= D[i]) return; D[i] = e + 1; const q = [i];
    for (let a = 0; a < q.length; a++) { const d = D[q[a]] + 1; kom(q[a], j => { if (gecilir(o, j) && D[j] > d) { D[j] = d; q.push(j); } }); }
  }
  function asagi(o, i) { let e = o.D[i], s = -1; const x = i % EN, y = i / EN | 0; for (const k of [2, 1, 3, 0]) { const a = x + DX[k], b = y + DY[k]; if (a < 0 || a >= EN || b < 0 || b >= BOY) continue; const q = o.D[ix(a, b)]; if (q < e) { e = q; s = k; } } return s; }

  // ---------- olay, uyarı, zarar ----------
  const olay = (o, t, e) => { o.olay.push(Object.assign({ t }, e)); if (o.olay.length > 300) o.olay.splice(0, 100); };
  function uyar(o, kaynak, metin, hasar, sn) { o.uyG[kaynak] = o.sure; o[kaynak === 'soguk' || kaynak === 'guc' ? 'uyari2' : 'uyari'] = { kaynak, metin, hasar: Math.ceil(hasar), son: o.sure + sn, sn }; olay(o, 'uyari', { kaynak }); }
  function zarar(o, kaynak, m) {
    if (o.bitti || o.d.hat) return; m = Math.max(1, Math.ceil(m));
    if (o.uyG[kaynak] == null || o.sure - o.uyG[kaynak] > 14) o.surpriz.push(kaynak);
    o.can -= m; olay(o, 'zarar', { m, kaynak });
    if (o.can <= 0) { if (o.sev.ip >= 8 && !o.kurtul) { o.kurtul = true; o.can = Math.max(1, maxCan(o) * .15); olay(o, 'kurtul'); } else yik(o, kaynak); }
  }
  const NEDEN = { guc: 'Gücün bitti, ip gevşedi.', soguk: 'Soğuk kazandı, bu seferlik.', tas: 'Kafana taş düştü.', kar: 'Kar üstüne çöktü.', sarkit: 'Sarkıt düştü.', yildirim: 'Yıldırım çarptı.', cig: 'Çığ seni sürükledi.', kayma: 'Islak kayadan kaydın.', ruzgar: 'Rüzgâr kayaya çarptı.', bekci: 'Bekçi seni aşağı yolladı.' };
  const KOY = ['para', 'canta', 'sandik', 'esya', 'malzeme', 'sev', 'acik', 'arsa', 'parcaAcik', 'acilis', 'goz', 'takasSay', 'tuket', 'kampOn', 'yardim'];
  const koyYaz = o => { const c = {}; for (const k of KOY) c[k] = o[k]; return JSON.stringify(c); };
  function yik(o, kaynak) { // kayar ve son kayıttan sürer
    const d = o.d, kalan = o.sev.canta >= 12 ? 1 : o.sev.canta >= 4 ? .75 : .5, ic = {}; let n = 0;
    for (const k in o.canta) { const a = Math.ceil(o.canta[k] * kalan); if (a) { ic[k] = a; n += a; } }
    const yer = ix(d.x, d.y), y0 = d.y; // açık karede durduğu için çanta hep alınabilir yerde kalır
    if (n) { const eski = o.nesne.filter(q => q.t === 'yuk'); if (eski.length > 2) nesneSil(o, eski[0]); if (!o.nesneAt.has(yer)) nesneEkle(o, { t: 'yuk', k: 0, x: d.x, y: d.y, ic }); else for (const k in ic) { if (o.nesneAt.get(yer).t === 'yuk') o.nesneAt.get(yer).ic[k] = (o.nesneAt.get(yer).ic[k] || 0) + ic[k]; else for (let e = 0; e < ic[k]; e++) birak1(o, k); } }
    const c = JSON.parse(o.kayit), git = o.cikis || {}; const s = c.canta; c.canta = {};
    for (const k in s) { const a = s[k] - (git[k] || 0); if (a > 0) c.sandik[k] = (c.sandik[k] || 0) + a; }
    Object.assign(o, c); o.say.dusus++; o.neden = { kaynak, metin: NEDEN[kaynak] || 'Kaydın.', y: y0, n };
    o.sirt = -1; o.d = { x: v.BINA.cadir.x, y: 0, yon: null, p: 0, bak: 1, kir: -1, inis: false, inisT: 0, hat: null, sersem: 0, dus: 0, kay: 0, son: 0 };
    o.can = maxCan(o); o.guc = maxGuc(o); o.soguk = 0; o.bk = null; o.yil = null; o.dusen = []; o.kuyruk = []; o.cig.geri = 0; o.uyari = o.uyari2 = null; o.yudum = false; o.kurtul = false; o.cikis = null; o.kampCorba = [false, false, false];
    haritaYol(o); olay(o, 'dustu', o.neden);
  }
  const nesneEkle = (o, n) => { o.nesne.push(n); o.nesneAt.set(ix(n.x, n.y), n); };
  function nesneSil(o, n) { o.nesne.splice(o.nesne.indexOf(n), 1); o.nesneAt.delete(ix(n.x, n.y)); }

  // ---------- kırma ve toplama ----------
  function topla(o, i) {
    const k = o.O[i]; if (!k || o.T[i] !== BOS) return false;
    if (yuk(o) + v.TAS[k].agir > cantaYer(o)) { if (o.sure - (o._dolu || -9) > 3) { o._dolu = o.sure; olay(o, 'dolu'); } return false; }
    o.O[i] = 0; o.canta[k] = (o.canta[k] || 0) + 1; o.say.tas++; const ilk = !o.tasGor[k]; o.tasGor[k] = 1; olay(o, 'tas', { k, i, ilk }); return true;
  }
  function kirildi(o, i, el) {
    const t = o.T[i]; if (t === BOS || t === HAVA) return; o.T[i] = BOS; o.F[i] |= KAZI; if (t === KAR) o.F[i] |= IZ; o.hasar.delete(i);
    if (el) o.say.kir++; olay(o, 'kir', { i, tur: t, el, tas: o.O[i] });
    yolAc(o, i); if (el && o.O[i]) topla(o, i);
    const u = i + EN; // üstündeki gevşekse sallanmaya başlar
    if (u < N && (o.T[u] === GEV || o.T[u] === KAR && o.F[u] & CKAR)) dusur(o, u, 1.1);
    if (t === CAT) { const x = i % EN; for (const j of [x > 0 ? i - 1 : -1, x < EN - 1 ? i + 1 : -1, i - EN, i + EN]) if (j >= 0 && o.T[j] === CAT && !o.kuyruk.some(q => q.i === j)) o.kuyruk.push({ i: j, t: .07 }); }
  }
  const DTIP = { [GEV]: ['tas', 3, 'Üstündeki taş düşüyor'], [KAR]: ['kar', 2, 'Kar çöküyor'], [SARK]: ['sarkit', 7, 'Sarkıt düşüyor'] };
  function dusur(o, i, sure) {
    if (o.dusen.some(q => q.i === i)) return; const q = DTIP[o.T[i]]; if (!q) return; const y = i / EN | 0;
    o.dusen.push({ i, x: i % EN, y, y0: y, t: sure, tip: q[0], men: q[1], hasar: Math.ceil(tehlike(o, bolge(y)) * (q[0] === 'kar' ? .6 : 1)) }); altinda(o, o.dusen[o.dusen.length - 1], q[2]);
  }
  function altinda(o, q, metin) { const d = o.d; if (d.x === q.x && d.y < q.y0 && q.y0 - d.y <= q.men && !d.inis && q.uy === undefined) q.uy = o.sure, uyar(o, q.tip, metin || 'Yukarı bak', q.hasar, Math.max(.3, q.t)); }
  function dusenler(o, dt) {
    for (const q of o.dusen) {
      if (q.t > 0) { q.t -= dt; altinda(o, q, DTIP[o.T[q.i]] && DTIP[o.T[q.i]][2]); if (q.t > 0) continue; if (o.T[q.i] === BOS) { q.bit = 1; continue; } q.tas = o.O[q.i]; o.O[q.i] = 0; kirildi(o, q.i, false); }
      const son = Math.ceil(q.y); q.y -= dt * 11; const d = o.d;
      for (let y = son; y >= Math.ceil(q.y); y--) {
        if (!q.vur && d.x === q.x && (d.y === y || d.yon === 0 && d.y + 1 === y) && y < q.y0 && !d.inis) { q.vur = 1; if (!(o.sure - q.uy >= .35)) { olay(o, 'kilPayi'); continue; } zarar(o, q.tip, q.hasar); if (o.d !== d) return; } // uyarılmamış oyuncuya zarar vermez
        if (y < q.y0 && (o.T[ix(q.x, y)] !== BOS || q.y0 - y > q.men)) { q.bit = 1; q.y = y + 1; }
      }
      if (q.bit) { if (q.tas) { const j = ix(q.x, Math.min(q.y0, Math.max(0, Math.round(q.y)))); if (o.T[j] === BOS && !o.O[j]) o.O[j] = q.tas; } olay(o, 'dustuTas', { x: q.x, y: q.y, tip: q.tip }); }
    }
    o.dusen = o.dusen.filter(q => !q.bit);
    if (o.kuyruk.length) { const son = o.kuyruk; o.kuyruk = []; for (const q of son) { q.t -= dt; if (q.t <= 0) kirildi(o, q.i, false); else o.kuyruk.push(q); } }
  }

  // ---------- kareye giriş ----------
  function gor(o, x, y) {
    const R = 5 + (o.yardim[1] ? 2 : 0); let yeni = 0;
    for (let b = Math.max(0, y - R); b <= Math.min(BOY - 1, y + R); b++) for (let a = Math.max(0, x - R); a <= Math.min(EN - 1, x + R); a++) {
      if ((a - x) * (a - x) + (b - y) * (b - y) > R * R + 2) continue; const i = ix(a, b); if (o.F[i] & GOR) continue;
      o.F[i] |= GOR; yeni++; if (o.T[i] === SERT && !o.say.sert) { o.say.sert = o.sure || 1; olay(o, 'sertGor'); } if (o.T[i] === BOS) yolAc(o, i);
    }
    return yeni;
  }
  function gir(o) {
    const d = o.d, i = ix(d.x, d.y); gor(o, d.x, d.y); topla(o, i);
    const z = bolge(d.y); if (d.y > o.say.enY) o.say.enY = d.y;
    if (d.y >= v.KOY_BOY && z + 1 > o.bolgeGor) { o.bolgeGor = z + 1; olay(o, 'bolge', { z }); }
    if (d.y > 0 && o.cikis === null) { o.cikis = Object.assign({}, o.canta); o.cikisSay++; olay(o, 'cikis'); }
    if (d.y === 0 && o.cikis !== null) { o.cikis = null; o.kirli = true; o.yudum = false; o.kurtul = false; o.kampCorba = [false, false, false]; olay(o, 'koy'); if (o.sirt >= 0) { o.kurtar[o.sirt] = true; const n = o.nesne.find(q => q.t === 'kayip' && q.k === o.sirt); if (n) nesneSil(o, n); olay(o, 'kurtardi', { k: o.sirt }); o.sirt = -1; } }
    const n = o.nesneAt.get(i); if (!n) return;
    if (n.t === 'eser') { o.eser[n.k] = true; nesneSil(o, n); olay(o, 'eser', { k: n.k }); }
    else if (n.t === 'not') { o.notlar[n.k] = true; nesneSil(o, n); olay(o, 'not', { k: n.k }); }
    else if (n.t === 'kayip') { if (o.sirt < 0) { o.sirt = n.k; olay(o, 'sirt', { k: n.k }); } else if (o.sirt !== n.k) olay(o, 'sirtDolu'); }
    else if (n.t === 'yuk') { const yer = cantaYer(o); let bosaldi = true; for (const k in n.ic) while (n.ic[k] > 0) { if (yuk(o) + v.TAS[k].agir > yer) { bosaldi = false; break; } n.ic[k]--; o.canta[k] = (o.canta[k] || 0) + 1; } olay(o, 'yukAl', { hepsi: bosaldi }); if (bosaldi) nesneSil(o, n); }
    else if (n.t === 'kamp') { olay(o, 'kamp', { k: n.k }); if (o.kampOn[n.k] && o.yardim[0] && !o.kampCorba[n.k]) { o.kampCorba[n.k] = true; o.guc = maxGuc(o); olay(o, 'corba'); } }
    else if (n.t === 'pinar') olay(o, 'pinar');
    else if (n.t === 'zirve') { if ((o.esya.tac || 0) >= 3) { if (!o.bitti) { o.esya.tac -= 3; o.bitti = true; olay(o, 'final'); } } else olay(o, 'zirveEksik', { n: o.esya.tac || 0 }); }
  }
  const pinarda = o => { const d = o.d; for (let e = -1; e <= 1; e++) { const n = o.nesneAt.get(ix(d.x, d.y) + e); if (n && n.t === 'pinar') return true; } return false; };
  const kampta = o => { const n = o.nesneAt.get(ix(o.d.x, o.d.y)); return n && n.t === 'kamp' ? n : null; };

  // ---------- hareket ----------
  function gucHarca(o, m) { if (o.d.y <= 0 && !o.d.yon) return; o.guc -= m; }
  function hizi(o, yon) {
    const d = o.d; if (d.y === 0 && yon !== 0) return v.KOY_HIZ;
    const z = bolge(d.y), F = o.F[ix(d.x, d.y)]; let h = v.HIZ * sv(o, 'bot') / 100 * (yon === 0 ? 1 : yon === 2 ? 1.3 : 1.15) * yukHiz(o);
    if (o.sev.bot >= 8) h *= 1.25; if (o.soguk > .5) h *= 1 - .7 * (o.soguk - .5); if (z === 10) h *= 1.35;
    if (yon > 3) h *= .76; if (yon === 0 && F & AKIM) h *= 2.2; if (yon === 0 && F & ISLAK && o.sev.bot < 4) h *= .55;
    if (o.ruz.faz === 2 && ruzgarli(o) && o.sev.mont < 8) { if (yon === 1 || yon === 3) h *= (yon === 1) === (o.ruz.yon > 0) ? 1.4 : .45; }
    return h;
  }
  const ruzgarli = o => bolge(o.d.y) === 7 || o.kural === 2 && bolge(o.d.y) > 2;
  function kareGuc(o, yon) { const d = o.d; if (d.y === 0 && yon !== 0) return 0; if (yon === 0 && o.F[ix(d.x, d.y)] & AKIM) return 0; return v.GUC_KARE * gucKat(o, bolge(d.y)) * (yon === 0 ? 1 : yon === 2 ? .35 : yon === 4 || yon === 7 ? 1.3 : .6) * (o.bk ? .5 : 1); }

  function hareket(o, dt, yon) {
    const d = o.d; d.son += dt;
    if (d.sersem > 0) { d.sersem -= dt; yon = null; }
    if (d.hat) { d.hat.t -= dt; if (d.hat.t <= 0) { const h = d.hat; d.hat = null; d.x = h.x; d.y = h.y; d.yon = null; d.p = 0; d.inis = false; olay(o, 'hatBitti'); gir(o); } return; }
    if (d.inis) {
      d.inisT += dt; if (yon !== null && d.inisT > .3) { d.inis = false; } else {
        const i = ix(d.x, d.y), n = kampta(o);
        if (d.yon === null) {
          if (o.D[i] === 0) { d.inis = false; return; }
          if (n && o.kampOn[n.k] && o.D[i] === 5) { d.hat = { t: 2.4, x: v.BINA.hat.x, y: 0, asagi: 1 }; olay(o, 'hat'); return; }
          const k = asagi(o, i); if (k < 0) { d.inis = false; return; } d.yon = k; d.p = 0; if (k !== 0 && k !== 2) d.bak = k === 1 ? 1 : -1;
        }
        const h = Math.min(6 + d.inisT * 5, 17) * (o.sev.ip >= 4 ? 1.5 : 1) * (o.kurtar[5] ? 1.25 : 1);
        d.p += h * dt; o.guc -= Math.min(1, h * dt) * v.GUC_INIS * tasarruf(o);
        let son = 6; while (d.p >= 1 && d.inis && !d.hat && son--) { d.x += DX[d.yon]; d.y += DY[d.yon]; d.p -= 1; d.yon = null; const eski = o.d; gir(o); if (o.d !== eski) return; const q = kampta(o); if (o.D[ix(d.x, d.y)] === 0 || q && o.kampOn[q.k] && o.D[ix(d.x, d.y)] === 5) { d.p = 0; break; } const k = asagi(o, ix(d.x, d.y)); if (k < 0) { d.p = 0; break; } d.yon = k; if (k === 1 || k === 3) d.bak = k === 1 ? 1 : -1; }
        return;
      }
    }
    if (d.sic > 0) { // sıçrama: hedef oyuğa varana dek yön değişmez
      d.p += 11 * dt; if (d.p >= 1) { const y = d.yon; d.x += DX[y]; d.y += DY[y]; d.p -= 1; d.sic--; if (!d.sic) { d.yon = null; d.p = 0; olay(o, 'sicraBitti'); } gir(o); } return;
    }
    // rüzgâr ve ıslak kaya zorlaması
    if (o.ruz.faz === 2 && ruzgarli(o) && o.sev.mont < 8 && d.y > 0 && yon !== null && yon !== 1 && yon !== 3 && !o.bk) {
      o.ruz.it = (o.ruz.it || 0) + dt; if (o.ruz.it > .45 && d.yon === null) { o.ruz.it = 0; const w = o.ruz.yon > 0 ? 1 : 3, a = d.x + DX[w]; if (a >= 0 && a < EN && o.T[ix(a, d.y)] === BOS) { d.yon = w; d.p = 0; d.it = 1; } else { zarar(o, 'ruzgar', tehlike(o, bolge(d.y)) * .35); d.sersem = .5; if (o.d !== d) return; } }
    }
    if (yon !== null && yon !== undefined && DX[yon]) d.bak = DX[yon];
    const i0 = ix(d.x, d.y);
    if (o.F[i0] & ISLAK && o.sev.bot < 4 && d.yon === null && (yon === null || yon === 2) && o.T[i0 - EN] === BOS) { d.kay = Math.max(d.kay, 0) + dt; if (d.kay > .5) { d.yon = 2; d.p = 0; d.kayS = (d.kayS || 0) + 1; if (d.kayS === 1) uyar(o, 'kayma', 'Kaydın! Joystick’i yana it, 6 kareden sonrası acıtır', tehlike(o, 2) * .6, 2); } }
    else if (yon !== null && d.yon === null) { if (d.kayS > 5) kaymaBit(o); d.kay = 0; d.kayS = 0; }
    else if (!(o.F[i0] & ISLAK) && d.kayS) { if (d.kayS > 5) kaymaBit(o); d.kayS = 0; d.kay = 0; }
    if (o.d !== d) return;

    if (d.yon !== null) { // kare arası
      if (yon !== null && !d.it && !d.kayS) {
        if (yon === ters(d.yon)) cevir(d, yon);
        else if (yon !== d.yon && d.p < .3 && !d.geri) { cevir(d, ters(d.yon)); d.geri = 1; }
      }
      const h = d.kayS ? 3.2 : hizi(o, d.yon) * (d.geri ? 1.6 : 1); d.p += h * dt; if (!d.kayS && !d.it) gucHarca(o, Math.min(1, h * dt) * kareGuc(o, d.yon));
      if (d.p >= 1) {
        const y = d.yon; d.x += DX[y]; d.y += DY[y]; d.p -= 1; d.yon = null; d.it = 0; d.geri = 0; olay(o, 'adim'); gir(o); if (o.d !== d) return;
        if (yon === null || d.hat) { d.p = 0; return; }
        const a = d.x + DX[yon], b = d.y + DY[yon]; if (uzanir(o, d.x, d.y, yon) && o.T[ix(a, b)] === BOS) d.yon = yon; else d.p = 0;
      }
      return;
    }
    if (yon === null) { d.kir = -1; return; }
    const a = d.x + DX[yon], b = d.y + DY[yon]; if (!uzanir(o, d.x, d.y, yon)) { d.kir = -1; return; }
    const i = ix(a, b), t = o.T[i];
    if (t === BOS) { d.kir = -1; d.yon = yon; d.p = 0; return; }
    if (!kirilir(o, i)) { d.kir = -1; if (t !== HAVA && o.sure - (o._sert || -9) > 2.5) { o._sert = o.sure; olay(o, t === MUH ? 'muhur' : 'sert', { i }); } return; }
    d.kir = i; const top = kirSure(o, i), h = (o.hasar.get(i) || 0) + dt / top; gucHarca(o, dt * v.GUC_KIR * gucKat(o, bolge(d.y))); d.vur = (d.vur || 0) + dt; if (d.vur > .26) { d.vur = 0; olay(o, 'vur', { i }); }
    if (h < 1) { o.hasar.set(i, h); return; }
    kirildi(o, i, true); d.kir = -1; d.yon = yon; d.p = 0;
    if (o.sev.kazma >= 4) { const a2 = a + DX[yon], b2 = b + DY[yon]; if (a2 >= 0 && a2 < EN && b2 > 0 && b2 < BOY) { const j = ix(a2, b2); if (o.T[j] && kirilir(o, j)) { if (o.sev.kazma >= 12 && o.T[j] !== SERT) kirildi(o, j, true); else o.hasar.set(j, Math.max(.5, o.hasar.get(j) || 0)); } } }
  }
  function cevir(d, yon) { d.x += DX[d.yon]; d.y += DY[d.yon]; d.p = 1 - d.p; d.yon = yon; }
  function kaymaBit(o) { zarar(o, 'kayma', tehlike(o, 2) * .6); olay(o, 'kaymaBit'); }

  // ---------- çevre: soğuk, rüzgâr, yıldırım, sarkıt, çığ ----------
  function cevre(o, dt) {
    const d = o.d, z = bolge(d.y), h = d.y * v.KARE_M;
    if (d.y > 0 && !d.hat) {
      const tur = d.yon === null && !d.inis ? oyuk(o, d.x, d.y) : 0; d.oyuk = tur;
      if (tur === DERIN && d.kir < 0) { d.din = (d.din || 0) + dt; if (d.din > .5 && o.guc < maxGuc(o) * v.DINLEN) { o.guc += dt * maxGuc(o) * .02; if (!o.say.dinlen) { o.say.dinlen = 1; olay(o, 'dinlen'); } } }
      else { d.din = 0; if (tur === UFAK && !o.say.ufak) { o.say.ufak = 1; olay(o, 'ufak'); } gucHarca(o, dt * v.GUC_DUR * gucKat(o, z) * (tur === UFAK ? 4 : 1)); }
    }
    if (o.sev.matara >= 4 && d.y > 0 && d.yon === null && d.kir < 0 && !d.inis && o.guc < maxGuc(o) * .35) o.guc += dt * maxGuc(o) * .006;
    // soğuk
    const sinir = montSinir(o), x = h - (sinir - v.SOGUK_PAY), yav = (o.kurtar[3] ? .9 : 1) * (takim(o, 0) ? .8 : 1), sicak = pinarda(o);
    if (sicak) { o.soguk = Math.max(0, o.soguk - dt * .3); o.can = Math.min(maxCan(o), o.can + dt * maxCan(o) * .035); }
    else if (kampta(o)) o.soguk = Math.max(0, o.soguk - dt * .2);
    else if (x > 0 && d.y > 0) {
      const hiz = x < v.SOGUK_PAY ? .02 : .034 + (x - v.SOGUK_PAY) * .0005, tavan = x < v.SOGUK_PAY ? .45 : 1;
      if (o.soguk < tavan) o.soguk = Math.min(tavan, o.soguk + dt * hiz * yav); if (!o.say.soguk) { o.say.soguk = o.sure || 1; olay(o, 'ilkSoguk'); }
      const sn = Math.max(1, Math.round(maxCan(o) * .06));
      if (o.soguk > .7 && o.soguk < 1 && (o.uyG.soguk == null || o.sure - o.uyG.soguk > 6)) uyar(o, 'soguk', 'Donuyorsun, alçal. Çubuk dolunca saniyede', sn, 2.5);
      if (o.soguk >= 1 && o.sev.mont < 12) { o.donT = (o.donT || 0) + dt; o.uyari2 = { kaynak: 'soguk', metin: 'Donuyorsun, alçal! Saniyede', hasar: sn, son: o.sure + .5, sn: 1 }; if (o.donT >= 1) { o.donT = 0; o.uyG.soguk = o.sure; zarar(o, 'soguk', sn); if (o.d !== d) return; } } else o.donT = 0;
    } else o.soguk = Math.max(0, o.soguk - dt * (o.sev.mont >= 4 ? .14 : .07));
    // güç uyarısı ve bitişi
    if (d.y > 0 && !d.hat) {
      const dg = donusGuc(o);
      if (o.guc < dg * 1.02 + maxGuc(o) * .03 && !d.inis && (o.uyG.guc == null || o.sure - o.uyG.guc > 9)) uyar(o, 'guc', o.guc >= dg ? `Güç ${say1(o.guc)} kaldı, köye ${say1(dg)} gerek. Dön` : `Köye ${say1(dg)} güç gerek, sende ${say1(o.guc)} var`, 0, 3);
      if (o.guc <= 0) { if (o.sev.matara >= 8 && !o.yudum) { o.yudum = true; o.guc = maxGuc(o) * .15; olay(o, 'yudum'); } else { if (o.uyG.guc == null) o.surpriz.push('guc'); o.guc = 0; yik(o, 'guc'); return; } }
    } else if (d.y === 0) o.uyG.guc = null;
    const oynuyor = d.y >= v.KOY_BOY && !d.inis && !d.hat && !o.bk, sik = o.kural === 2 ? .6 : 1;
    // rüzgâr geçidi
    if (oynuyor && ruzgarli(o)) { const w = o.ruz; w.t -= dt; if (w.t <= 0) { if (w.faz === 0) { w.faz = 1; w.t = 2; w.yon = hash(o.sure * 10 | 0, 3, o.tohum) < .5 ? 1 : -1; if (o.sev.mont < 8) uyar(o, 'ruzgar', 'Rüzgâr geliyor, dur ve tutun. Çarparsan', Math.ceil(tehlike(o, z) * .35), 2); } else if (w.faz === 1) { w.faz = 2; w.t = 2.6; olay(o, 'ruzgar'); } else { w.faz = 0; w.t = 6 * sik; } } } else if (o.ruz.faz) { o.ruz.faz = 0; o.ruz.t = 5; }
    // fırtına omzu
    if (o.yil) { o.yil.t -= dt; if (o.yil.t <= 0) { const q = o.yil; o.yil = null; olay(o, 'yildirim', q); if (Math.abs(d.x - q.x) <= 1 && Math.abs(d.y - q.y) <= 1 && !d.inis) { zarar(o, 'yildirim', tehlike(o, z)); d.sersem = .6; if (o.d !== d) return; } } }
    else if (oynuyor && (z === 8 || o.kural === 2 && z > 8) && !pinarda(o) && !kampta(o)) { o.yilT -= dt; if (o.yilT <= 0) { o.yilT = 6.5 * sik; o.yil = { x: d.x, y: d.y, t: 1.5 }; uyar(o, 'yildirim', 'Yıldırım buraya düşecek, iki kare uzaklaş', tehlike(o, z), 1.5); } }
    // sarkıtlar
    if (oynuyor && z === 9) for (let b = d.y + 1; b <= d.y + 7 && b < BOY; b++) { const t = o.T[ix(d.x, b)]; if (t === SARK) { dusur(o, ix(d.x, b), 1.1); break; } if (t !== BOS) break; }
    // yıldız zirvesi ışığı
    if (z === 11) { if (o.isik > 0) o.isik -= dt; else { o.isikT -= dt; if (o.isikT <= 0) { o.isikT = 11; o.isik = 3.2; olay(o, 'isik'); } } } else o.isik = 0;
    // çığ
    const c = o.cig;
    if (c.geri > 0) { c.geri -= dt; if (c.geri <= 0) cigDus(o); }
    else if (oynuyor && d.y > 100) { c.t += dt; if (c.t > (c.say ? v.CIG_ARA : v.CIG_ILK) * sik) { c.t = 0; c.say++; c.sn = 7 + (o.yardim[3] ? 5 : 0); c.geri = c.sn; c.x = d.x; c.h = Math.ceil(maxCan(o) * .4); uyar(o, 'cig', 'Çığ geliyor! İşaretli yerden çık ya da kayanın altına gir', c.h, c.sn); olay(o, 'sarsinti'); } }
  }
  const say1 = n => (Math.round(n * 10) / 10).toString().replace('.', ',');
  const cigGuvenli = o => Math.abs(o.d.x - o.cig.x) > 4 || o.d.y > 0 && o.d.y + 1 < BOY && o.T[ix(o.d.x, o.d.y + 1)] !== BOS && o.T[ix(o.d.x, o.d.y + 1)] !== HAVA || o.d.y < v.KOY_BOY;
  function cigDus(o) {
    const d = o.d; olay(o, 'cig'); if (!d.inis && !d.hat && !cigGuvenli(o)) { zarar(o, 'cig', o.cig.h); if (o.d !== d) { cigDoldur(o); return; } } cigDoldur(o);
  }
  function cigDoldur(o) { // eski yan yolları karla doldurur; ana yol, dönüş yolu ve dağcının çevresi korunur
    const kor = new Uint8Array(N), d = o.d;
    const yolKoru = i => { let s = 4000; while (i >= 0 && o.D[i] > 0 && o.D[i] !== UZAK && s--) { kor[i] = 1; const k = asagi(o, i); if (k < 0) break; i += DX[k] + DY[k] * EN; } if (i >= 0) kor[i] = 1; };
    yolKoru(ix(d.x, d.y));
    let en = -1; for (let i = N - 1; i > 0 && en < 0; i--) if (o.D[i] !== UZAK && o.T[i] === BOS) en = i; if (en > 0) yolKoru(en);
    for (const n of o.nesne) { yolKoru(ix(n.x, n.y)); for (let a = -2; a <= 2; a++) for (let b = -1; b <= 1; b++) { const x = n.x + a, y = n.y + b; if (x >= 0 && x < EN && y >= 0 && y < BOY) kor[ix(x, y)] = 1; } }
    for (const n of o.nesne) if (n.t === 'kamp' && !o.kampOn[n.k]) yolKoru(ix(n.x, n.y));
    const r = zar(o.tohum + o.cig.say * 7919); let dolan = 0, tas = 0;
    for (let i = EN * 6; i < N; i++) {
      if (o.T[i] !== BOS || !(o.F[i] & KAZI) || kor[i] || o.F[i] & (ANA | ODA | ISLAK | AKIM) || o.O[i]) continue; const x = i % EN, y = i / EN | 0;
      if (Math.abs(x - d.x) < 4 && Math.abs(y - d.y) < 4) continue; if (r() > .7) continue;
      o.T[i] = KAR; o.F[i] &= ~(KAZI | IZ | CKAR); dolan++; const z = bolge(y); if (r() < v.BOLGE[z].yogun * 2.1) { o.O[i] = tasSec(z, (y % 100) / 100, r); tas++; }
    }
    haritaYol(o); olay(o, 'cigBitti', { dolan, tas });
  }

  // ---------- zirve bekçileri ----------
  function bekciAdim(o, dt) {
    const d = o.d; let n = -1;
    for (let k = 0; k < 4; k++) { const b = v.BEKCI[k]; if (!o.bekci[k] && d.y >= b.y && d.y < b.y + 9 && Math.abs(d.x - b.cx) <= 5) n = k; else if (o.bk && o.bk.n === k && d.y >= b.y - 6 && d.y < b.y + 9 && Math.abs(d.x - b.cx) <= 9) n = k; }
    if (n < 0) { if (o.bk) { o.bk = null; olay(o, 'bekciBirak'); } return; }
    if (d.inis) return; const b = v.BEKCI[n], cx = b.cx, y0 = b.y;
    if (!o.bk) { o.bk = { n, can: b.can, faz: 'bekle', t: 2.2, ht: [], zy: -1, yan: 1, tur: 0, sira: [], sirada: 0 }; olay(o, 'bekci', { n }); }
    const k = o.bk, hasar = Math.ceil(tehlike(o, bolge(y0)) * .8); k.t -= dt; const ben = ix(d.x, d.y), alan = f => { const c = []; for (let j = 0; j < 9; j++) for (let e = -5; e <= 5; e++) if (f(e, j)) c.push(ix(cx + e, y0 + j)); return c; };
    const saldir = () => {
      k.tur++; k.faz = 'uyar'; k.zy = -1; const e = d.x - cx, j = d.y - y0; let sn = 1.7;
      if (n === 0) { k.yan = e <= 0 ? -1 : 1; k.ht = alan(q => k.yan < 0 ? q <= 0 : q >= 0); k.hedef = ix(cx + k.yan * 3, y0 + 1 + (k.tur * 3) % 6); }
      if (n === 1) { k.sat = j; k.yan = e <= 0 ? -1 : 1; k.ht = alan((q, w) => w === j || w === j + 1); k.hedef = [1, 6].includes(j) || [1, 6].includes(j + 1) ? ix(cx + k.yan * 4, y0 + ([1, 6].includes(j) ? j : j + 1)) : -1; }
      if (n === 2) { k.hx = e; k.hy = j; k.ht = alan((q, w) => Math.abs(q - e) <= 1 && Math.abs(w - j) <= 1); const c = [[-4, 2], [4, 2], [0, 6]].find(c => Math.abs(c[0] - e) <= 1 && Math.abs(c[1] - j) <= 1); k.hedef = c ? ix(cx + c[0], y0 + c[1]) : -1; }
      if (n === 3) { const g = ((k.tur * 5) % 9) - 4; k.guv = g; k.ht = alan(q => Math.abs(q - g) > 1); sn = 2.4; k.hedef = -1; }
      k.t = sn; k.sn = sn; uyar(o, 'bekci', n === 3 ? 'Karanlık çöküyor, ışıklı şeride geç' : 'Boyalı yerden çık', hasar, sn);
    };
    const vuruldu = () => { k.can--; olay(o, 'bekciVur', { n, can: k.can, i: ben }); if (k.can <= 0) { o.bekci[n] = true; o.bk = null; for (let a = 0; a < EN; a++) { const i = ix(a, y0 + 9); if (o.T[i] === MUH) { o.T[i] = o.F[i] & ANA || Math.abs(a - cx) <= 2 ? BOS : YUM; if (o.T[i] === BOS) yolAc(o, i); } } const z = bolge(y0), ks = Object.keys(v.BOLGE[z].tas); for (let q = -3; q <= 3; q++) o.O[ix(cx + q, y0 + 4)] = +ks[ks.length - 1 - (Math.abs(q) > 1 ? 1 : 0)]; olay(o, 'bekciBitti', { n }); return true; } return false; };
    if (k.faz === 'bekle' && k.t <= 0) { if (n === 3 && k.goster !== 0) { yildizBasla(); } else saldir(); }
    else if (k.faz === 'uyar' && k.t <= 0) { olay(o, 'bekciSaldir', { n }); const vur = k.ht.includes(ben); k.ht = []; if (vur) { zarar(o, 'bekci', hasar); if (o.d !== d || !o.bk) return; d.sersem = .5; } if (n === 3) { k.faz = 'bekle'; k.t = 1; k.goster = 1; } else if (k.hedef >= 0 && !(vur && n > 0)) { k.faz = 'acik'; k.t = 4.2; k.zy = k.hedef; } else { k.faz = 'bekle'; k.t = 1.3; } }
    else if (k.faz === 'acik') { if (ben === k.zy) { if (vuruldu()) return; k.faz = 'bekle'; k.t = 1.4; k.zy = -1; } else if (k.t <= 0) { k.faz = 'bekle'; k.t = .8; k.zy = -1; } }
    else if (k.faz === 'goster' && k.t <= 0) { k.faz = 'dokun'; k.t = 14; k.sirada = 0; k.uz = -1; }
    else if (k.faz === 'dokun') {
      const q = YILDIZ.findIndex(c => ix(cx + c[0], y0 + c[1]) === ben);
      if (q >= 0 && q !== k.uz) { k.uz = q; if (q === k.sira[k.sirada]) { k.sirada++; olay(o, 'yildizDogru', { q }); if (k.sirada >= k.sira.length) { if (vuruldu()) return; saldir(); } } else { olay(o, 'yildizYanlis'); saldir(); } } else if (q < 0) k.uz = -1;
      if (k.faz === 'dokun' && k.t <= 0) saldir();
    }
    function yildizBasla() { const r = zar(o.tohum + k.tur * 31 + k.can); k.sira = []; let s = -1; for (let q = 0; q < 3 + (b.can - k.can); q++) { let w; do w = r() * 4 | 0; while (w === s); k.sira.push(w); s = w; } k.faz = 'goster'; k.sn = k.t = k.sira.length * .75 + .3; olay(o, 'yildizGoster'); }
  }
  const YILDIZ = [[-4, 1], [4, 1], [4, 6], [-4, 6]];

  // ---------- köyün açılış sırası ----------
  const ACILIS = [
    { ad: 'botkask', kosul: o => o.sev.kazma > 1 && o.sev.matara > 1 && o.sev.canta > 1, yap: o => { o.parcaAcik.bot = o.parcaAcik.ip = 1; } },
    { ad: 'harita', ara: 150, kosul: o => true, yap: o => { o.acik.harita = 1; } },
    { ad: 'mont', kosul: o => o.say.soguk > 0, yap: o => { o.parcaAcik.mont = 1; } },
    { ad: 'kamp', ara: 240, kosul: o => o.say.sert > 0 && o.sev.mont > 1, arsa: 'kamp' },
    { ad: 'atolye', kosul: o => Object.values(o.sev).some(s => s >= 6), arsa: 'atolye' },
    { ad: 'takas', kosul: o => o.acik.atolye && o.say.esya > 0, arsa: 'takas' },
    { ad: 'evler', kosul: o => o.takasSay >= 4, arsa: 'evler' },
    { ad: 'muze', ara: 300, kosul: o => o.takasSay >= 10, arsa: 'muze' },
    { ad: 'defter', ara: 300, kosul: o => o.takasSay >= 18, arsa: 'defter' },
  ];
  function acilislar(o) {
    const a = ACILIS[o.acilis]; if (!a || o.sure - o.sonAcilis < (a.ara || v.ACILIS_ARA) || !a.kosul(o)) return;
    o.acilis++; o.sonAcilis = o.sure; if (a.arsa) o.arsa[a.arsa] = 1; else a.yap(o); olay(o, 'acildi', { ad: a.ad, arsa: a.arsa });
  }
  function atolye(o) { for (const g of o.goz) if (g && !g.hazir && o.sure >= g.bitis) { g.hazir = 1; olay(o, 'pisti', { e: g.e }); } }

  // ---------- ana adım ----------
  function adim(o, dt, yon) {
    if (o.bitti) return; if (yon === undefined) yon = null;
    o.sure += dt; atolye(o); const d = o.d;
    hareket(o, dt, yon); if (o.d !== d || o.bitti) return;
    dusenler(o, dt); if (o.d !== d) return;
    bekciAdim(o, dt); if (o.d !== d) return;
    cevre(o, dt); if (o.d !== d) return;
    if (o.uyari && o.uyari.son < o.sure) o.uyari = null; if (o.uyari2 && o.uyari2.son < o.sure) o.uyari2 = null;
    o._ac = (o._ac || 0) + dt; if (o._ac > .5) { o._ac = 0; acilislar(o); }
  }

  // ---------- köy işleri (hepsi yalnızca oyuncu basınca) ----------
  const koyde = o => o.d.y === 0 && !o.d.hat;
  const ver = (h, k, n) => { h[k] = (h[k] || 0) + n; if (h[k] <= 0) delete h[k]; };
  const tasVar = (o, k) => (o.canta[k] || 0) + (o.sandik[k] || 0);
  function tasAl(o, k, n) { const a = Math.min(n, o.canta[k] || 0); ver(o.canta, k, -a); if (n > a) ver(o.sandik, k, a - n); }
  const degisti = o => { o.kirli = true; };
  function sat(o, k, n) { n = Math.min(n, tasVar(o, k)); if (!koyde(o) || n <= 0) return 0; tasAl(o, k, n); const p = n * tasFiyat(o, k); o.para += p; o.say.kazanc += p; degisti(o); olay(o, 'satti', { p, k, n }); return p; }
  function hepsiniSat(o) { let t = 0; for (const k of Object.keys(o.canta)) { const n = o.canta[k]; const p = n * tasFiyat(o, k); delete o.canta[k]; o.para += p; o.say.kazanc += p; t += p; } if (t) { degisti(o); olay(o, 'satti', { p: t, hepsi: 1 }); } return t; }
  function sandiga(o, k, n) { const a = Math.min(n, o.canta[k] || 0); if (!koyde(o) || !a) return; ver(o.canta, k, -a); ver(o.sandik, k, a); degisti(o); olay(o, 'sandik'); }
  function esyaSat(o, e, n) { n = Math.min(n, o.esya[e] || 0); if (!koyde(o) || n <= 0) return 0; ver(o.esya, e, -n); const p = n * esyaFiyat(o, e); o.para += p; o.say.kazanc += p; degisti(o); olay(o, 'satti', { p }); return p; }
  function yukseltDurum(o, p) { // {olur, para, istek, sev}
    const s = o.sev[p] + 1; if (s > 12) return { bitti: true }; if (s <= 6) return { s, para: fiyat(p, s), olur: o.para >= fiyat(p, s) };
    const q = istek(p, s); return { s, istek: q, olur: Object.keys(q).every(k => (o.malzeme[k] || 0) >= q[k]) };
  }
  function yukselt(o, p) { const q = yukseltDurum(o, p); if (!koyde(o) || !o.parcaAcik[p] || !q.olur) return false; if (q.para) o.para -= q.para; else for (const k in q.istek) ver(o.malzeme, k, -q.istek[k]); const c = maxCan(o), g = maxGuc(o); o.sev[p]++; o.can += maxCan(o) - c; o.guc += maxGuc(o) - g; degisti(o); olay(o, 'yukseldi', { p, s: o.sev[p] }); return true; }
  function corbaIc(o) { if (!koyde(o)) return; o.guc = maxGuc(o); olay(o, 'corba'); }
  function kaydet(o) { if (!koyde(o)) return false; o.can = maxCan(o); o.kirli = false; o.kayit = koyYaz(o); olay(o, 'kaydetti'); return true; }
  function kur(o, b) { const f = v.BINA[b].fiyat; if (!koyde(o) || !o.arsa[b] || o.para < f) return false; o.para -= f; delete o.arsa[b]; o.acik[b] = 1; o.sonAcilis = Math.max(o.sonAcilis, o.sure - 30); degisti(o); olay(o, 'kuruldu', { b }); return true; }
  const kampFiyat = (o, t) => { const m = Math.max(...Object.values(o.sev)), b = { fisek: 260, corba: 180, sargi: 160 }[t] * [1, 1, 2, 4, 9, 22, 40, 55, 70, 85, 100, 110, 120][m]; return Math.round(b * (o.yardim[2] ? .5 : 1) / 10) * 10; };
  function tuketAl(o, t) { const f = kampFiyat(o, t); if (!koyde(o) || !o.acik.kamp || o.para < f || o.tuket[t] >= 5) return false; o.para -= f; o.tuket[t]++; degisti(o); olay(o, 'aldi', { q: t }); return true; }
  function kullan(o, t) {
    if (!o.tuket[t] || o.d.hat || o.bitti) return false; const d = o.d;
    if (t === 'corba') { if (o.guc >= maxGuc(o) * .98) return false; o.guc = Math.min(maxGuc(o), o.guc + maxGuc(o) * .4); }
    if (t === 'sargi') { if (o.can >= maxCan(o)) return false; o.can = Math.min(maxCan(o), o.can + maxCan(o) * .5); }
    if (t === 'fisek') { if (d.y < 1 || o.bk) return false; const y = d.sonYon == null ? 0 : d.sonYon > 3 ? (DY[d.sonYon] > 0 ? 0 : 2) : d.sonYon; const hd = []; for (let a = 1; a <= 3; a++) for (let e = -1; e <= 1; e++) { const X = d.x + DX[y] * a + (DY[y] ? e : 0), Y = d.y + DY[y] * a + (DX[y] ? e : 0); if (X >= 0 && X < EN && Y >= v.KOY_BOY && Y < BOY) hd.push(ix(X, Y)); } for (const i of hd) if (o.T[i] && o.T[i] !== MUH && o.T[i] !== HAVA) { const k = o.O[i]; kirildi(o, i, true); } olay(o, 'patladi', { y }); }
    o.tuket[t]--; olay(o, 'kullandi', { q: t }); return true;
  }
  const gozSay = o => o.goz.length;
  function gozAl(o) { const f = v.GOZ_FIYAT[o.goz.length]; if (!f || o.para < f || !koyde(o)) return false; o.para -= f; o.goz.push(null); degisti(o); olay(o, 'gozAldi'); return true; }
  const pisirEnCok = (o, e) => { let n = v.TEPSI; const ic = v.ESYA[e].ic; for (const k in ic) n = Math.min(n, Math.floor(tasVar(o, k) / ic[k])); return n; };
  const pisirSure = (o, e) => v.ESYA[e].sure * (o.kurtar[6] ? .75 : 1);
  function pisir(o, e, n) { const g = o.goz.indexOf(null); n = Math.min(n, pisirEnCok(o, e)); if (!koyde(o) || !o.acik.atolye || g < 0 || n <= 0) return false; const ic = v.ESYA[e].ic; for (const k in ic) tasAl(o, k, ic[k] * n); o.goz[g] = { e, n, bas: o.sure, bitis: o.sure + pisirSure(o, e) }; degisti(o); olay(o, 'pisiyor', { e }); return true; }
  function rafaAl(o) { let n = 0; if (!koyde(o)) return 0; o.goz = o.goz.map(g => { if (g && g.hazir) { ver(o.esya, g.e, g.n); n += g.n; return null; } return g; }); if (n) { o.say.esya = (o.say.esya || 0) + n; degisti(o); olay(o, 'rafaAldi', { n }); } return n; }
  const takasEnCok = (o, m) => { let n = 99; const ic = v.MALZEME[m].ic; for (const k in ic) n = Math.min(n, Math.floor((o.esya[k] || 0) / ic[k])); return n; };
  function takas(o, m, n) { n = Math.min(n || 1, takasEnCok(o, m)); if (!koyde(o) || !o.acik.takas || n <= 0) return false; const ic = v.MALZEME[m].ic; for (const k in ic) ver(o.esya, k, -ic[k] * n); ver(o.malzeme, m, n); o.takasSay += n; degisti(o); olay(o, 'takasOldu', { m, n }); return true; }
  const yardimVar = (o, k) => k[0] === 't' && +k.slice(1) ? tasVar(o, +k.slice(1)) : (o.esya[k] || 0);
  function yardimVer(o, n) { const ic = v.YARDIM[n].ic; if (!koyde(o) || !o.acik.evler || o.yardim[n] || !Object.keys(ic).every(k => yardimVar(o, k) >= ic[k])) return false; for (const k in ic) if (k[0] === 't' && +k.slice(1)) tasAl(o, +k.slice(1), ic[k]); else ver(o.esya, k, -ic[k]); o.yardim[n] = true; degisti(o); olay(o, 'yardim', { n }); return true; }
  function kampOnar(o) { const n = kampta(o); if (!n || o.kampOn[n.k] || o.para < v.KAMP[n.k].fiyat) return false; o.para -= v.KAMP[n.k].fiyat; o.kampOn[n.k] = true; haritaYol(o); olay(o, 'kampOnarildi', { k: n.k }); return true; }
  function kampaGit(o, k) { if (!koyde(o) || !o.kampOn[k]) return false; const n = o.nesne.find(q => q.t === 'kamp' && q.k === k); o.d.hat = { t: 2.4, x: n.x, y: n.y }; o.cikis = Object.assign({}, o.canta); o.cikisSay++; olay(o, 'hat'); return true; }
  function koyeIn(o) { if (o.d.y === 0 || o.d.hat || o.bk && !1) return false; const i = ix(o.d.x, o.d.y); if (o.D[i] === UZAK) return false; if (o.d.yon !== null && o.d.p > 0) { } o.d.inis = true; o.d.inisT = 0; o.d.kir = -1; if (o.d.yon !== null) { o.d.yon = null; o.d.p = 0; } olay(o, 'inis'); return true; }
  function birak1(o, k) { const d = o.d; for (let R = 0; R < 5; R++) for (let b = -R; b <= R; b++) for (let a = -R; a <= R; a++) { const x = d.x + a, y = d.y + b; if (Math.max(Math.abs(a), Math.abs(b)) !== R || x < 0 || x >= EN || y < 1 || y >= BOY) continue; const i = ix(x, y); if (o.T[i] === BOS && !o.O[i] && !o.nesneAt.has(i)) { o.O[i] = +k; return true; } } return false; }
  function birak(o, k) { if (!(o.canta[k] > 0) || o.d.y === 0) return false; if (!birak1(o, k)) return false; ver(o.canta, k, -1); olay(o, 'birakti', { k }); return true; }
  function reklamGuc(o) { o.reklamBit = o.sure + 300; olay(o, 'reklamGuc'); }

  // ---------- hedef cümlesi ----------
  function hedef(o) {
    const d = o.d, koy = d.y === 0, P = v.PARCA, dolu = yuk(o) >= cantaYer(o) * .85;
    if (!o.say.kir && o.cikisSay < 2) return koy ? 'Joystick’i yukarı it, ilk oyuğa tutun.' : 'Parlayan madene doğru it, kazman söker.';
    if (o.sirt >= 0 && !koy) return `${v.KAYIP[o.sirt].ad} sırtında. Köye indir.`;
    if (!koy) {
      if (o.bk) return v.BEKCI[o.bk.n].ipucu; const n = kampta(o); if (n && !o.kampOn[n.k]) return `${v.KAMP[n.k].ad}: ${para(v.KAMP[n.k].fiyat)} akçeye onar, kısa yol açılsın.`;
      if (o.guc < donusGuc(o) * 1.25 + maxGuc(o) * .04) return 'Güç dönüş çizgisine geldi. Köye in.';
      if (o.soguk > .35) return o.parcaAcik.mont ? `Montunu yükselt, ${para(montSinir(o))} metreden sonrası donuyor.` : `${para(montSinir(o))} metreden sonrası donuyor. Aşağıda taş topla.`;
      if (dolu) return 'Çanta doldu. Köye inip sat.';
      if (o.nesne.some(q => q.t === 'yuk')) { const q = o.nesne.find(q => q.t === 'yuk'); return `Düşen çantan ${para(q.y * 4)} metrede duruyor, geri al.`; }
    } else {
      if (o.guc < maxGuc(o) * .9) return 'Aşevinde çorba iç, gücün dolsun.';
      if (Object.keys(o.canta).length && !o.acik.atolye) return 'Taş tartısında taşlarını sat.';
      if (o.goz.some(g => g && g.hazir)) return 'Atölyede eşyan pişti, rafa al.';
      for (const b in o.arsa) if (o.para >= v.BINA[b].fiyat) return `Paran yetiyor: ${v.BINA[b].ad} kurulsun.`;
      for (const p of v.PARCA_SIRA) if (o.parcaAcik[p]) { const q = yukseltDurum(o, p); if (q.olur) return `Dükkânda ${P[p].ad.toLocaleLowerCase('tr')} yükseltmeye hazır.`; }
      if (o.acik.takas) { const m = eksikMalzeme(o); if (m && takasEnCok(o, m) > 0) return `Köy meydanında ${v.MALZEME[m].ad.toLocaleLowerCase('tr')} takası hazır.`; }
      if (o.kirli) return 'Çadırda kaydet, sonra tırman.';
    }
    if (o.bitti) return 'Çan yeniden çalıyor.';
    if (koy) { const n = o.nesne.find(q => q.t === 'kamp' && !o.kampOn[q.k] && o.say.enY > q.y && o.para > v.KAMP[q.k].fiyat * 1.2); if (n) return `Paran yetiyor: ${para(n.y * 4)} metredeki ${v.KAMP[n.k].ad} onarılsın.`; }
    if (o.sev.mont >= 12) { const t = o.esya.tac || 0; if (t < 3) return `Zirveye 3 yıldız tacı götür. Elinde ${t} var.`; return koy && o.acik.kamp && o.tuket.corba < 3 ? 'Üç taç hazır. Kamp dükkânından yedek çorba al, zirveye çık.' : 'Üç tacı zirveye çıkar, bayrağı dik.'; }
    if (o.parcaAcik.mont && o.say.enY * 4 > montSinir(o) - 60) { const q = yukseltDurum(o, 'mont'); return q.para ? `Montunu yükselt, ${para(montSinir(o))} metreden sonrası donuyor.` : malzemeSozu(o, 'mont'); }
    const b = Object.keys(o.arsa)[0]; if (b) return `${v.BINA[b].ad} için ${para(v.BINA[b].fiyat)} akçe biriktir.`;
    if (o.acik.atolye && !o.say.esya) return 'Atölyede ilk eşyanı pişir.';
    let e = null; for (const p of v.PARCA_SIRA) if (o.parcaAcik[p]) { const q = yukseltDurum(o, p); if (q.para && (!e || q.para < e.para)) e = { p, para: q.para }; }
    if (e) return `${P[e.p].ad} için ${para(Math.max(0, e.para - o.para))} akçe daha topla.`;
    const p = v.PARCA_SIRA.slice().filter(p => o.sev[p] < 12).sort((a, b) => o.sev[a] - o.sev[b])[0]; return p ? malzemeSozu(o, p) : 'Zirveye çık.';
  }
  function malzemeSozu(o, p) { const q = istek(p, o.sev[p] + 1); for (const m in q) { const e = q[m] - (o.malzeme[m] || 0); if (e > 0) return `${v.PARCA[p].ad} için ${e} ${v.MALZEME[m].ad.toLocaleLowerCase('tr')} daha gerek.`; } return `${v.PARCA[p].ad} yükseltmeye hazır.`; }
  function eksikMalzeme(o) { let c = null; const s = v.PARCA_SIRA.filter(p => o.sev[p] >= 6 && o.sev[p] < 12).sort((a, b) => o.sev[a] - o.sev[b]); for (const p of s) { const q = istek(p, o.sev[p] + 1); for (const m in q) if ((o.malzeme[m] || 0) < q[m]) { c = c || m; if (takasEnCok(o, m) > 0) return m; } } return c; }
  const para = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  // ---------- kayıt ----------
  function sik(a) { const c = []; for (let i = 0; i < a.length;) { const b = a[i]; let n = 1; while (n < 255 && i + n < a.length && a[i + n] === b) n++; c.push(b, n); i += n; } let s = ''; for (let i = 0; i < c.length; i += 8192) s += String.fromCharCode.apply(null, c.slice(i, i + 8192)); return btoa(s); }
  function coz(s) { const b = atob(s), a = new Uint8Array(N); let j = 0; for (let i = 0; i + 1 < b.length; i += 2) { const q = b.charCodeAt(i), n = b.charCodeAt(i + 1); if (j + n > N) throw new Error('harita bozuk'); a.fill(q, j, j + n); j += n; } if (j !== N) throw new Error('harita eksik'); return a; }
  function yaz(o) { const c = {}; for (const k in o) if (k !== 'olay' && k !== 'T' && k !== 'O' && k !== 'F' && k[0] !== '_') c[k] = o[k]; c.T = sik(o.T); c.O = sik(o.O); c.F = sik(o.F); return JSON.stringify(c); }
  function oku(s) { // bozuksa null döner, oyun çökmez
    try {
      const c = JSON.parse(s); if (!c || c.surum !== v.SURUM || !c.d || !Array.isArray(c.nesne)) return null; const t = yeni0(c.tohum); 
      for (const k in t) if (c[k] === undefined) c[k] = t[k];
      for (const k of ['para', 'can', 'guc', 'sure', 'soguk']) if (!Number.isFinite(c[k])) return null; for (const p in v.PARCA) if (!(c.sev[p] >= 1 && c.sev[p] <= 12)) return null;
      if (!(c.d.x >= 0 && c.d.x < EN && c.d.y >= 0 && c.d.y < BOY)) return null; JSON.parse(c.kayit);
      c.T = coz(c.T); c.O = coz(c.O); c.F = coz(c.F); c.olay = []; hazirla(c); return c;
    } catch (e) { return null; }
  }
  const yeni0 = () => ({ reklamBit: 0, yudum: false, kurtul: false, surpriz: [], uyG: {}, uyari: null, uyari2: null, dusen: [], kuyruk: [], bk: null, tasGor: {}, sandik: {}, canta: {}, esya: {}, malzeme: {} });

  return { yeni, adim, uret, yaz, oku, hedef, para, say1, bolge, ix, EN, BOY, N, UZAK, DX, DY, YILDIZ,
    BOS, YUM, GEV, SERT, KAR, CAT, DUV, KAPI, GIZ, SARK, MUH, HAVA, GOR, ANA, ISLAK, AKIM, KAZI, IZ, CKAR, ODA,
    maxCan, maxGuc, cantaYer, montSinir, yuk, yukHiz, tasFiyat, esyaFiyat, fiyat, istek, donusGuc, kirSure, kirilir, takim, sv, hizi, kareGuc, gucKat, tasVar, tasarruf, kampta, pinarda, ruzgarli, cigGuvenli, koyde,
    sat, hepsiniSat, sandiga, esyaSat, yukselt, yukseltDurum, corbaIc, kaydet, kur, kampFiyat, tuketAl, kullan, gozAl, pisir, pisirEnCok, pisirSure, rafaAl, takas, takasEnCok, yardimVer, yardimVar, kampOnar, kampaGit, koyeIn, birak, reklamGuc, eksikMalzeme, malzemeSozu, asagi, hash, gurultu, zar, disarida, haritaYol, cigDoldur, dusur, zarar, tutX, tutY, oyuk, ters, uzanir, yonSec, sicraHedef, sicraGuc, sicra, DERIN, UFAK };
})();
if (typeof module !== 'undefined') module.exports = K;
