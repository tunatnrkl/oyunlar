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
  const ix = (x, y) => y * EN + x;
  // etkin dağ: diziler hep en uzun dağ kadardır, kısa dağın üstü havadır
  let DAG = v.DAG[0], TEPE = DAG.boy, etkin = null;
  const dagSec = n => { DAG = v.DAG[n - 1]; TEPE = DAG.boy; etkin = null; };
  function sec(o) { if (etkin === o) return; dagSec(o.dag); etkin = o; for (const b of v.BEKCI) b.y = -999; for (const n of o.nesne) if (n.t === 'bekci') { v.BEKCI[n.k].cx = n.x; v.BEKCI[n.k].y = n.y; } }
  const rakim = y => y + DAG.taban, metre = y => rakim(y) * v.KARE_M;
  const bolge = y => Math.min(11, Math.max(0, rakim(y) / 100 | 0));

  // ---------- rastgelelik ----------
  function zar(t) { let a = t >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let q = Math.imul(a ^ a >>> 15, 1 | a); q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0) / 4294967296; }; }
  function hash(x, y, t) { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(t, 1274126177); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; }
  function gurultu(x, y, t) {
    const a = Math.floor(x), b = Math.floor(y), fx = x - a, fy = y - b, u = fx * fx * (3 - 2 * fx), w = fy * fy * (3 - 2 * fy);
    return (hash(a, b, t) * (1 - u) + hash(a + 1, b, t) * u) * (1 - w) + (hash(a, b + 1, t) * (1 - u) + hash(a + 1, b + 1, t) * u) * w;
  }
  // zirveye doğru dağ daralır
  function disarida(x, y) { if (x < 0 || x >= EN || y < 0 || y >= TEPE) return true; if (y < TEPE - 50) return false; const y2 = 24 - (y - TEPE + 50) * .42; return Math.abs(x + .5 - 24) > Math.max(3, y2); }

  function tasSec(z, oran, r) { // bölge içinde yükseldikçe en yeni taş çoğalır
    const m = v.BOLGE[z].tas, k = Object.keys(m), son = k[k.length - 1]; let top = 0;
    const ag = id => id === son && z ? m[id] * (.35 + 1.3 * oran) : m[id];
    for (const id of k) top += ag(id);
    let s = r() * top; for (const id of k) { s -= ag(id); if (s <= 0) return +id; } return +k[0];
  }

  // sert kaya kırmadan ulaşılan kareler
  function ulasilan(T) { const g = new Uint8Array(N), q = [20]; g[20] = 1; for (let a = 0; a < q.length; a++) { const i = q[a], x = i % EN; for (const j of [x > 0 ? i - 1 : -1, x < EN - 1 ? i + 1 : -1, i - EN, i + EN]) if (j >= 0 && j < N && !g[j] && T[j] !== SERT && T[j] !== DUV && T[j] !== HAVA) { g[j] = 1; q.push(j); } } return g; }

  // ---------- dağ üretimi ----------
  function uret(tohum, dag = 1, eksik = {}) {
    dagSec(dag); const B = DAG.taban, BK = DAG.bekci === undefined ? [] : [{ k: DAG.bekci, y: TEPE - 42 }], KM = DAG.kamp.map(k => Math.round(TEPE * k[0]));
    const bant = z => [Math.max(v.KOY_BOY, z * 100 - B), Math.min(TEPE - 14, z * 100 + 100 - B)], var1 = z => { const [a, b] = bant(z); return Math.max(0, b - a) / 100; };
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
    const ana = (a, b) => { const i = ix(a, b); F[i] |= ANA; if (T[i] === SERT) T[i] = bolge(b) === 5 ? KAR : YUM; if (T[i] !== BOS && b >= v.KOY_BOY && hash(a, b, t2) < .4) T[i] = BOS; };
    const duz = b => BK.some(k => b >= k.y - 1 && b <= k.y + 11);
    ana(x, 0);
    while (y < TEPE - 1) {
      const yuk = 1 + (r() * 4 | 0);
      for (let k = 0; k < yuk && y < TEPE - 1; k++) { y++; yol[y] = x; ana(x, y); }
      if (duz(y) || y < 4) continue;
      const pay = y > TEPE - 80 ? Math.max(1, 20 - (y - TEPE + 80) * .3) : 20;
      let hx = Math.round(24 + (r() * 2 - 1) * pay); hx = Math.max(x - 8, Math.min(x + 8, hx));
      if (y > TEPE - 12) hx = 24;
      while (x !== hx && !disarida(x + Math.sign(hx - x), y)) { x += Math.sign(hx - x); ana(x, y); }
      yol[y] = x;
    }
    for (let b = TEPE - 10; b < TEPE; b++) for (let a = 20; a < 28; a++) if (!disarida(a, b)) { if (b > TEPE - 4) { T[ix(a, b)] = BOS; F[ix(a, b)] |= ANA; } }
    const bosYer = (a, b) => a > 0 && a < EN - 1 && !disarida(a, b) && b > 5 && b < TEPE - 6;
    // bölgelere özel yapılar
    for (let k = 0, [s0, s1] = bant(2); k < Math.round(11 * var1(2)); k++) { // şelaleler
      const a = 2 + (r() * (EN - 5) | 0), b = s0 + 3 + (r() * Math.max(1, s1 - s0 - 24) | 0), u = 10 + (r() * 12 | 0);
      for (let j = 0; j < u; j++) for (let e = 0; e < 2; e++) { const i = ix(a + e, b + j); if (b + j < s1 - 2) { T[i] = BOS; F[i] |= ISLAK; } }
    }
    for (let k = 0, [s0, s1] = bant(3); k < Math.round(10 * var1(3)); k++) { // hava akımları
      const a = 2 + (r() * (EN - 5) | 0), b = s0 + 3 + (r() * Math.max(1, s1 - s0 - 28) | 0), u = 14 + (r() * 13 | 0);
      for (let j = 0; j < u; j++) for (let e = 0; e < 2; e++) { const i = ix(a + e, b + j); if (b + j < s1 - 2) { T[i] = BOS; F[i] |= AKIM; } }
    }
    const odalar = [], [m0, m1] = bant(4);
    for (let d = 0; d < 400 && odalar.length < Math.round(12 * var1(4)); d++) { // gizli odalar
      const g = 7 + (r() * 3 | 0), h = 5, a = 1 + (r() * (EN - g - 2) | 0), b = m0 + 3 + (r() * Math.max(1, m1 - m0 - 9) | 0); let ol = b + h < m1 - 1 && !KM.some(q => b < q + 4 && b + h > q - 3);
      for (let j = -1; j <= h && ol; j++) for (let e = -1; e <= g && ol; e++) { const q = ix(Math.max(0, Math.min(EN - 1, a + e)), b + j); if (F[q] & (ANA | ODA)) ol = false; }
      if (!ol) continue;
      const n = odalar.length;
      for (let j = 0; j < h; j++) for (let e = 0; e < g; e++) { const i = ix(a + e, b + j), kenar = !j || !e || j === h - 1 || e === g - 1; T[i] = kenar ? DUV : BOS; F[i] |= ODA; O[i] = 0; }
      const sol = r() < .5, kx = sol ? a : a + g - 1; T[ix(kx, b + 1)] = n % 2 ? GIZ : KAPI;
      const dis = kx + (sol ? -1 : 1); if (dis >= 0 && dis < EN && (T[ix(dis, b + 1)] === SERT)) T[ix(dis, b + 1)] = YUM;
      for (let q = 0; q < 4; q++) O[ix(a + 1 + (r() * (g - 2) | 0), b + 1 + (r() * 3 | 0))] = 5 + (r() * 3 | 0);
      odalar.push([a + (g >> 1), b + 2]);
    }
    for (let [b, bs] = bant(9); b < bs; b++) for (let a = 0; a < EN; a++) { const i = ix(a, b); if (T[i] === BOS && !(F[i] & ANA && hash(a, b, t1) < .7) && T[i + EN] !== BOS && T[i + EN] !== SARK && T[i - EN] === BOS && hash(a, b, t3) < .4) T[i] = SARK; }
    // kamplar
    KM.forEach((y, n) => { const k = { y }, a = Math.max(3, Math.min(EN - 4, yol[y])); for (let e = -2; e <= 2; e++) for (let j = 0; j < 2; j++) { const i = ix(a + e, k.y + j); T[i] = BOS; O[i] = 0; F[i] = F[i] & ~(ISLAK | AKIM) | ANA; } nesne.push({ t: 'kamp', k: n, x: a, y: k.y }); });
    // bekçi alanları ve mühürler
    BK.forEach(b => {
      const n = b.k, c = Math.max(6, Math.min(EN - 7, yol[b.y]));
      for (let j = 0; j < 9; j++) for (let e = -5; e <= 5; e++) { const i = ix(c + e, b.y + j); T[i] = BOS; O[i] = 0; F[i] = F[i] & ~CKAR | ODA; }
      for (let a = 0; a < EN; a++) if (T[ix(a, b.y + 9)] !== HAVA) { T[ix(a, b.y + 9)] = MUH; O[ix(a, b.y + 9)] = 0; }
      nesne.push({ t: 'bekci', k: n, x: c, y: b.y });
    });
    // taşlar (damar damar)
    for (let z = 0; z < 12; z++) {
      const a0 = Math.max(v.KOY_BOY, z * 100 - B), a1 = Math.min(TEPE, z * 100 + 100 - B); if (a1 - a0 < 1) continue; let dolu = 0;
      for (let i = a0 * EN; i < a1 * EN; i++) if (T[i] && T[i] < DUV) dolu++;
      let kalan = dolu * v.BOLGE[z].yogun, kor = 9999;
      while (kalan > 0 && kor--) {
        let a = r() * EN | 0, b = a0 + (r() * (a1 - a0) | 0), u = 1 + (r() * 3.4 | 0); const id = tasSec(z, ((b + B) % 100) / 100, r);
        while (u-- > 0) { const i = ix(a, b); if (T[i] && T[i] < DUV && !O[i]) { O[i] = id; kalan--; } const q = r() * 4 | 0; a = Math.max(0, Math.min(EN - 1, a + DX[q])); b = Math.max(a0, Math.min(a1 - 1, b + DY[q])); }
      }
    }
    for (let e = -1; e < 2; e++) { const i = ix(20 + e, 5); if (T[i]) O[i] = 1; } // ilk taş hemen görünsün
    // kaya yüzüne dağılmış oyuklar: rota çoğunlukla bulunur, ara sıra kazmak gerekir
    for (let i = v.KOY_BOY * EN; i < N; i++) if (T[i] === YUM && !O[i] && hash(i % EN, i / EN | 0, t1 + 7) < (F[i] & ANA ? v.OYUK_YOL : v.OYUK)) T[i] = BOS;
    // eserler, notlar, pınarlar, kayıp dağcılar: ana yoldan sert kayasız erişilir
    const dolu = new Set(nesne.map(n => ix(n.x, n.y)));
    function koy(t, k, z, y0, y1) {
      for (let d = 0; d < 900; d++) {
        const b = y0 + (r() * (y1 - y0) | 0), kx = yol[b], uz = (d > 400 ? 2 : 4) + (r() * 9 | 0), a = kx + (r() < .5 ? -uz : uz);
        if (!bosYer(a, b) || !bosYer(a, b + 1) || BK.some(q => b >= q.y - 2 && b <= q.y + 10) || KM.some(q => Math.abs(b - q) < 3)) continue;
        let ol = !dolu.has(ix(a, b)); const s = Math.sign(a - kx);
        for (let q = kx; q !== a + s && ol; q += s) if (T[ix(q, b)] >= DUV || F[ix(q, b)] & ODA) ol = false;
        for (const p of nesne) if (Math.abs(p.x - a) + Math.abs(p.y - b) < (d > 600 ? 4 : 7)) ol = false;
        if (!ol || F[ix(a, b)] & (ISLAK | AKIM)) continue;
        for (let q = kx; q !== a + s; q += s) { const i = ix(q, b); if (T[i] === SERT) T[i] = YUM; }
        for (let e = -1; e <= 1; e++) { const i = ix(a + e, b); if (t === 'pinar' || !e) { T[i] = BOS; O[i] = 0; } }
        nesne.push({ t, k, x: a, y: b }); dolu.add(ix(a, b)); return;
      }
      throw new Error('yerleşmedi ' + t + k + ' dağ ' + dag);
    }
    // bu dağın payı ve önceki dağlarda bulunamayanlar
    const e = [...DAG.eser, ...(eksik.eser || [])], nt = [...DAG.not, ...(eksik.not || [])], ky = [DAG.kayip, ...(eksik.kayip || [])], ust = TEPE - (BK.length ? 46 : 16), pay = (l, n, a, b) => [Math.round(a + (b - a) * n / l.length), Math.round(a + (b - a) * (n + 1) / l.length)];
    e.forEach((k, n) => { const s = n || odalar.length < 3 ? [] : (u => odalar.filter(q => u[ix(q[0], q[1])]))(ulasilan(T)); if (s.length) { const q = s[r() * s.length | 0], i = ix(q[0], q[1]); O[i] = 0; nesne.push({ t: 'eser', k, x: q[0], y: q[1] }); dolu.add(i); } else koy('eser', k, 0, ...pay(e, n, TEPE * .35, ust)); });
    nt.forEach((k, n) => koy('not', k, 0, ...pay(nt, n, TEPE * .2, ust * .9)));
    ky.forEach((k, n) => koy('kayip', k, 0, ...pay(ky, n, TEPE * .45, ust * .95)));
    for (let y = TEPE < 150 ? 70 : 40, n = 0; y < ust - 20; y += 46, n++) koy('pinar', n, 0, y, y + 26);
    nesne.push({ t: 'zirve', k: 0, x: 24, y: TEPE - 2 });
    return { T, O, F, nesne };
  }

  // ---------- oyun durumu ----------
  const BASLA = () => ({ kazma: 1, mont: 1, eldiven: 1, bot: 1, matara: 1, canta: 1, ip: 1 });
  function yeni(tohum, tur, kural, dag, eksik) {
    const h = uret(tohum, dag, eksik);
    const o = {
      surum: v.SURUM, tohum, tur: tur || 1, kural: kural == null ? -1 : kural, dag: dag || 1, zirve: false, ipler: [], sepet: [], asansor: false, inat: {}, puan: 0, ...h,
      para: 0, canta: {}, sandik: {}, esya: {}, malzeme: {}, sev: BASLA(),
      acik: { cadir: 1, asevi: 1, tarti: 1, dukkan: 1 }, arsa: {}, parcaAcik: { kazma: 1, matara: 1, canta: 1, mont: 1, eldiven: 1 }, ipStok: 2, takim: 1,
      acilis: 0, sonAcilis: -999, goz: [null, null, null], takasSay: 0, tuket: { fisek: 0, corba: 0, sargi: 0 },
      kampOn: v.DAG[(dag || 1) - 1].kamp.map(() => false), yardim: [false, false, false, false],
      eser: Array(12).fill(false), notlar: Array(12).fill(false), kurtar: Array(8).fill(false), bekci: [false, false, false, false], tasGor: {}, bolgeGor: 0,
      d: { x: 20, y: 0, yon: null, p: 0, bak: 1, kir: -1, hat: null, sersem: 0, dus: 0, kay: 0, son: 0 },
      can: 10, guc: 10, soguk: 0, sirt: -1, sure: 0, cikis: null, cikisSay: 0,
      say: { kir: 0, tas: 0, kazanc: 0, dusus: 0, enY: 0, soguk: 0, sert: 0 }, kayitVar: true, kirli: false,
      reklamBit: 0, yudum: false, kurtul: false,
      cig: { t: 0, geri: 0, x: 0, say: 0 }, ruz: { faz: 0, t: 6, yon: 1 }, yil: null, yilT: 5, isikT: 10, isik: 0,
      dusen: [], kuyruk: [], bk: null, uyari: null, uyari2: null, uyG: {}, surpriz: [], olay: [], bitti: false, neden: null,
    };
    hazirla(o); gor(o, 20, 2); o.can = maxCan(o); o.guc = maxGuc(o); o.kayit = koyYaz(o);
    return o;
  }
  function hazirla(o) {
    Object.defineProperty(o, 'hasar', { value: new Map(), writable: true, enumerable: false });
    Object.defineProperty(o, 'nesneAt', { value: new Map(), writable: true, enumerable: false });
    for (const n of o.nesne) o.nesneAt.set(ix(n.x, n.y), n);
    etkin = null; sec(o);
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
  // ---------- ip ---------- istasyonlar dağda kalır; bir istasyondan her yöne en çok bir ip boyu gidilir
  const inat = (o, k) => 1 + (o.inat[k] || 0) * v.INAT[k].kat;
  const ipUzun = o => Math.round(v.PARCA.ip.uzun[o.sev.ip - 1] * inat(o, 'dugum') * (o.kurtar[5] ? 1.15 : 1));
  function duraklar(o) { // bütün istasyonlar ve kurulu kamplar, aşağıdan yukarı: [x, y]
    let n = o.ipler.length * 16; for (let i = 0; i < o.kampOn.length; i++) if (o.kampOn[i]) n += 1 << i; const c = o._dk; if (c && c.n === n && c.a === o.ipler) return c.l;
    const l = o.ipler.concat(o.nesne.filter(q => q.t === 'kamp' && o.kampOn[q.k]).map(q => [q.x, q.y])).sort((a, b) => a[1] - b[1] || a[0] - b[0]).filter((q, i, d) => !i || q[0] !== d[i - 1][0] || q[1] !== d[i - 1][1]); o._dk = { n, a: o.ipler, l }; return l;
  }
  const uzak = (q, x, y) => Math.hypot(q[0] - x, q[1] - y);
  function kalanYer(o, x, y) { const L = ipUzun(o); let e = L - y; for (const q of duraklar(o)) { if (Math.abs(q[1] - y) > L - e) continue; const u = L - uzak(q, x, y); if (u > e) e = u; } return e; } // o kareye varınca ipten kalan
  const menzilde = (o, x, y) => kalanYer(o, x, y) >= -.3, ipKalan = o => Math.max(0, kalanYer(o, o.d.x, o.d.y));
  const ipUst = o => { const l = duraklar(o); return l.length ? l[l.length - 1][1] : 0; };
  function tutan(o) { // dağcıyı tutan istasyon: ip boyundaki, ondan yukarıda olmayan en son istasyon; yoksa yukarıdaki en yakın
    const d = o.d, L = ipUzun(o) + .5, l = duraklar(o); for (let i = l.length - 1; i >= 0; i--) if (l[i][1] <= d.y && uzak(l[i], d.x, d.y) <= L) return l[i]; if (d.y <= L && !l.some(q => uzak(q, d.x, d.y) <= L)) return null; let e = null, u = L; for (const q of l) { const a = uzak(q, d.x, d.y); if (a <= u) { u = a; e = q; } } return e;
  }
  const durakta = o => duraklar(o).findIndex(q => q[0] === o.d.x && q[1] === o.d.y);
  function altDurak(o) { const l = duraklar(o), i = durakta(o); if (i >= 0) return i ? l[i - 1] : [o.d.x, 0]; const t = tutan(o); if (t && t[1] <= o.d.y) return t; for (let k = l.length - 1; k >= 0; k--) if (l[k][1] < o.d.y) return l[k]; return [o.d.x, 0]; }
  function ustDurak(o) { const l = duraklar(o), i = durakta(o); if (o.d.y === 0) return l[0] || null; if (i >= 0) return l[i + 1] || null; const L = ipUzun(o) + 2; for (const q of l) if (q[1] > o.d.y && uzak(q, o.d.x, o.d.y) <= L) return q; if (o.d.asili) { let e = null; for (const q of l) if (!e || uzak(q, o.d.x, o.d.y) < uzak(e, o.d.x, o.d.y)) e = q; return e; } return null; }
  const baglaHak = o => Math.max(0, Math.min(o.ipStok - 1, o.takim)); // bir ip hep dağcıyı tutar, o bağlanmaz
  function bagEngel(o) { const d = o.d; if (d.y < 2 || d.hat || d.bag > 0 || o.bk) return 'yer'; if (duraklar(o).some(q => uzak(q, d.x, d.y) < 3)) return 'yakin'; return o.ipStok < 2 ? 'ip' : o.takim < 1 ? 'takim' : null; }
  const baglanir = o => !bagEngel(o);
  function bagla(o) { const e = bagEngel(o); if (e) { if (e !== 'yer') olay(o, 'bagYok', { e }); return false; } o.d.bagIst = true; return true; } // hamle bitince istasyon kurulur
  function kayittan(o, f) { const c = JSON.parse(o.kayit); f(c); o.kayit = JSON.stringify(c); }
  const ipFiyat = o => Math.round(ipUzun(o) * v.KARE_M * v.IP_METRE[o.dag - 1]), takimFiyat = o => v.TAKIM_FIYAT[o.dag - 1];
  const veresiye = o => koyde(o) && !baglaHak(o) && o.para < (o.ipStok < 2 ? ipFiyat(o) : 0) + (o.takim < 1 ? takimFiyat(o) : 0) && ![o.canta, o.sandik, o.esya].some(c => Object.values(c).some(n => n > 0)); // elinde hiçbir şey kalmayana dükkâncı bir istasyonluk malzeme verir
  function armagan(o) { if (!veresiye(o)) return false; o.ipStok = Math.max(2, o.ipStok); o.takim = Math.max(1, o.takim); o.kayit = koyYaz(o); olay(o, 'aldi', { q: 'takim' }); return true; }
  function tedarik(o, k, n) { // köyde yedek ip ya da bağlama takımı alır; aldığı anda kaydedilir
    if (!koyde(o)) return 0; const ad = k === 'ip' ? 'ipStok' : 'takim', f = k === 'ip' ? ipFiyat(o) : takimFiyat(o); n = Math.min(n, v.TEDARIK_EN - o[ad], Math.floor(o.para / f)); if (n <= 0) return 0; o.para -= n * f; o[ad] += n; o.kayit = koyYaz(o); olay(o, 'aldi', { q: k }); return n;
  }
  // kayma ihtimali 100 metre (25 hamle) içindir; ekranda da bu sayı yazar
  const kayma = (o, y) => Math.min(.95, metre(y === undefined ? o.d.y : y) / v.KAY_METRE * (1 - v.PARCA.eldiven.deger[o.sev.eldiven - 1] / 100));
  function acikKare(o, x, y) { for (let R = 0; R < 12; R++) { let e = null, u = 1e9; for (let b = -R; b <= R; b++) for (let a = -R; a <= R; a++) { if (Math.max(Math.abs(a), Math.abs(b)) !== R) continue; const X = x + a, Y = y + b; if (X < 0 || X >= EN || Y < 1 || Y >= TEPE || o.T[ix(X, Y)] !== BOS) continue; const k = a * a + b * b + (b > 0 ? .5 : 0); if (k < u) { u = k; e = [X, Y]; } } if (e) return e; } return null; }
  const dusHasar = o => Math.min(Math.ceil(maxCan(o) * v.KAY_CAN * (o.sev.eldiven >= 12 ? 0 : o.sev.eldiven >= 4 ? .5 : 1)), Math.max(0, Math.ceil(o.can) - 1));
  function dus(o, neden) { // ip tutar: istasyondan, açılmış ip kadar aşağıda asılı kalır; canı sıfırlamaz
    const d = o.d, s = tutan(o); let yer; if (s) { const u = uzak(s, d.x, d.y); yer = acikKare(o, s[0], Math.max(2, Math.round(s[1] - u))) || s; } else yer = [d.x, 0];
    const m = dusHasar(o), u = Math.max(1, uzak(yer, d.x, d.y)); o.can = Math.max(1, o.can - m); o.bk = null; o.say.kayma = (o.say.kayma || 0) + 1; d.tut = v.KAY_ARA; d.asili = !!s;
    git(o, yer, .3 + u / 40, 'dus'); olay(o, 'dusme', { m, neden, y: d.y - yer[1], koy: !s });
  }
  function git(o, yer, sn, tur) { const d = o.d; d.hat = { t: sn, sn, x: yer[0], y: yer[1], ox: d.x, oy: d.y, tur }; d.yon = null; d.p = 0; d.kir = -1; d.bag = 0; d.bagIst = false; d.kayS = 0; d.it = 0; d.geri = 0; }
  function koyeIn(o) { // ipten bir istasyon aşağı; ilk istasyondan sonra köy
    const d = o.d; if (d.y === 0 || d.hat) return false; const s = altDurak(o); git(o, s, Math.max(.45, uzak(s, d.x, d.y) / v.IN_HIZ), 'in'); olay(o, 'sark'); return true;
  }
  const cikGuc = (o, s) => o.d.asili || o.sev.eldiven >= 8 ? 0 : uzak(s, o.d.x, o.d.y) * v.GUC_KARE * v.CIK_GUC * gucKat(o, bolge(s[1]));
  function cik(o) { // ipten bir istasyon yukarı
    const d = o.d; if (d.hat || o.bk || d.bag > 0) return false; const s = ustDurak(o); if (!s) return false; const g = cikGuc(o, s); if (g > 0 && g >= o.guc) { olay(o, 'cikGucsuz'); return false; }
    o.guc -= g; if (d.y === 0) { o.cikis = Object.assign({}, o.canta); o.cikisSay++; } git(o, s, Math.max(.6, uzak(s, d.x, d.y) / v.CIK_HIZ), 'cik'); d.asili = false; olay(o, 'tirmaniyor'); return true;
  }
  function hatYer(o) { const d = o.d, h = d.hat, f = Math.min(1, 1 - Math.max(0, h.t) / h.sn), e = h.tur === 'dus' ? f * f : f * f * (3 - 2 * f), a = h.ox === undefined ? d.x : h.ox, b = h.oy === undefined ? d.y : h.oy; return [a + (h.x - a) * e, b + (h.y - b) * e]; } // ipte ya da hatta gidenin yeri

  // ---------- değerler ----------
  const sv = (o, p) => v.PARCA[p].deger[o.sev[p] - 1];
  const takim = (o, n) => !!(o.acik.muze && o.eser[n * 3] && o.eser[n * 3 + 1] && o.eser[n * 3 + 2]);
  const maxCan = o => Math.round(sv(o, 'ip') * (o.kurtar[4] ? 1.1 : 1));
  const maxGuc = o => Math.round(sv(o, 'matara') * (takim(o, 3) ? 1.1 : 1) * inat(o, 'ciger'));
  const cantaYer = o => Math.max(5, Math.round((sv(o, 'canta') * inat(o, 'sirt') + (o.kurtar[2] ? 10 : 0)) * (o.kural === 1 ? .5 : 1)));
  const montSinir = o => sv(o, 'mont') - (o.kural === 0 ? Math.min(150, Math.round(sv(o, 'mont') / 100) * 10) : 0) + (o.sev.mont === 12 ? 400 : 0);
  const satisKat = o => (1 + (takim(o, 2) ? .05 : 0) + (o.kurtar[7] ? .05 : 0)) * inat(o, 'dil') * (o.kural === 1 ? 2 : 1);
  function yuk(o) { let t = 0; for (const k in o.canta) t += o.canta[k] * v.TAS[k].agir; return t; }
  const tasFiyat = (o, k) => Math.round(v.TAS[k].fiyat * satisKat(o));
  const esyaFiyat = (o, e) => { let t = 0; const ic = v.ESYA[e].ic; for (const k in ic) t += ic[k] * v.TAS[k].fiyat; return Math.round(t * 1.6 * satisKat(o) / 5) * 5; };
  const fiyat = (p, s) => { const q = (v.FIYAT[s] || 0) * v.PARCA[p].fiyatKat; return s > 3 ? Math.round(q / 100) * 100 : Math.round(q / 10) * 10; };
  function istek(p, s) { const q = v.ISTEK[s], c = {}; if (!q) return null; for (const k in q) c[k === 'ozel' ? v.PARCA[p].ozel : k] = q[k]; return c; }
  function yukHiz(o) { if (o.sev.bot >= 12) return 1; const y = yuk(o) * (o.sev.canta >= 8 ? .75 : 1), t = v.PARCA.bot.tasi[o.sev.bot - 1]; return y <= t ? 1 : Math.max(.45, 1 - .55 * (y - t) / t); }
  const tehlike = (o, z) => v.BOLGE[z].hasar;
  const gucKat = (o, z) => v.BOLGE[z].guc * (z === 10 && o.sev.matara < 12 ? 1.35 : 1) * tasarruf(o);
  const tasarruf = o => (o.kurtar[1] ? .9 : 1) / (o.reklamBit > o.sure ? 1.5 : 1);
  const donusGuc = o => maxGuc(o) * v.GUC_AZ; // bu çizginin altında dönmek ya da kampta dinlenmek gerekir
  const kirSure = (o, i) => { const t = o.T[i], z = bolge(i / EN | 0); if (t === KAPI) return .8; let s = v.BOLGE[z].sertlik; if (t === KAR) s *= .45; else if (t === CAT) s *= .6; else if (t === GEV) s *= .8; else if (t === SARK) s *= .35; else if (t === SERT || t === DUV) s *= 2.2; if (o.O[i]) s *= 1.25; return Math.max(.07, s / sv(o, 'kazma') / inat(o, 'kol') / (o.kurtar[0] ? 1.08 : 1)); };
  const kirilir = (o, i) => { const t = o.T[i]; return t !== BOS && t !== MUH && t !== HAVA && (t !== SERT && t !== DUV || o.sev.kazma >= 8); };

  // ---------- olay, uyarı, zarar ----------
  const olay = (o, t, e) => { o.olay.push(Object.assign({ t }, e)); if (o.olay.length > 300) o.olay.splice(0, 100); };
  function uyar(o, kaynak, metin, hasar, sn) { o.uyG[kaynak] = o.sure; o[kaynak === 'soguk' || kaynak === 'guc' ? 'uyari2' : 'uyari'] = { kaynak, metin, hasar: Math.ceil(hasar), son: o.sure + sn, sn }; olay(o, 'uyari', { kaynak }); }
  function zarar(o, kaynak, m) {
    if (o.bitti || o.d.hat) return; m = Math.max(1, Math.ceil(m));
    if (o.uyG[kaynak] == null || o.sure - o.uyG[kaynak] > 14) o.surpriz.push(kaynak);
    o.can -= m; olay(o, 'zarar', { m, kaynak });
    if (o.can <= 0) { if (o.sev.ip >= 8 && !o.kurtul) { o.kurtul = true; o.can = Math.max(1, maxCan(o) * .15); olay(o, 'kurtul'); } else yik(o, kaynak); }
  }
  const NEDEN = { soguk: 'Soğuk kazandı, bu seferlik.', tas: 'Kafana taş düştü.', kar: 'Kar üstüne çöktü.', sarkit: 'Sarkıt düştü.', yildirim: 'Yıldırım çarptı.', cig: 'Çığ seni sürükledi.', kayma: 'Islak kayadan kaydın.', ruzgar: 'Rüzgâr kayaya çarptı.', bekci: 'Bekçi seni aşağı yolladı.' };
  const KOY = ['para', 'canta', 'sandik', 'esya', 'malzeme', 'sev', 'acik', 'arsa', 'parcaAcik', 'acilis', 'goz', 'takasSay', 'tuket', 'kampOn', 'yardim', 'asansor', 'ipStok', 'takim'];
  const koyYaz = o => { const c = {}; for (const k of KOY) c[k] = o[k]; return JSON.stringify(c); };
  function yik(o, kaynak) { // kayar ve son kayıttan sürer
    const d = o.d, kalan = o.sev.canta >= 12 ? 1 : o.sev.canta >= 4 ? .75 : .5, ic = {}; let n = 0;
    for (const k in o.canta) { const a = Math.ceil(o.canta[k] * kalan); if (a) { ic[k] = a; n += a; } }
    const yer = ix(d.x, d.y), y0 = d.y; // açık karede durduğu için çanta hep alınabilir yerde kalır
    if (n) { const eski = o.nesne.filter(q => q.t === 'yuk'); if (eski.length > 2) nesneSil(o, eski[0]); if (!o.nesneAt.has(yer)) nesneEkle(o, { t: 'yuk', k: 0, x: d.x, y: d.y, ic }); else for (const k in ic) { if (o.nesneAt.get(yer).t === 'yuk') o.nesneAt.get(yer).ic[k] = (o.nesneAt.get(yer).ic[k] || 0) + ic[k]; else for (let e = 0; e < ic[k]; e++) birak1(o, k); } }
    const c = JSON.parse(o.kayit), git = o.cikis || {}; const s = c.canta; c.canta = {};
    for (const k in s) { const a = s[k] - (git[k] || 0); if (a > 0) c.sandik[k] = (c.sandik[k] || 0) + a; }
    Object.assign(o, c); o.say.dusus++; o.neden = { kaynak, metin: NEDEN[kaynak] || 'Kaydın.', y: y0, n };
    o.sirt = -1; o.d = { x: v.BINA.cadir.x, y: 0, yon: null, p: 0, bak: 1, kir: -1, hat: null, sersem: 0, dus: 0, kay: 0, son: 0 };
    o.can = maxCan(o); o.guc = maxGuc(o); o.soguk = 0; o.bk = null; o.yil = null; o.dusen = []; o.kuyruk = []; o.cig.geri = 0; o.uyari = o.uyari2 = null; o.yudum = false; o.kurtul = false; o.cikis = null;
    olay(o, 'dustu', o.neden);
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
    if (el && o.O[i]) topla(o, i);
    const u = i + EN; // üstündeki gevşekse sallanmaya başlar
    if (u < N && (o.T[u] === GEV || o.T[u] === KAR && o.F[u] & CKAR)) dusur(o, u, 1.1);
    if (t === CAT) { const x = i % EN; for (const j of [x > 0 ? i - 1 : -1, x < EN - 1 ? i + 1 : -1, i - EN, i + EN]) if (j >= 0 && o.T[j] === CAT && !o.kuyruk.some(q => q.i === j)) o.kuyruk.push({ i: j, t: .07 }); }
  }
  const DTIP = { [GEV]: ['tas', 3, 'Üstündeki taş düşüyor'], [KAR]: ['kar', 2, 'Kar çöküyor'], [SARK]: ['sarkit', 7, 'Sarkıt düşüyor'] };
  function dusur(o, i, sure) {
    if (o.dusen.some(q => q.i === i)) return; const q = DTIP[o.T[i]]; if (!q) return; const y = i / EN | 0;
    o.dusen.push({ i, x: i % EN, y, y0: y, t: sure, tip: q[0], men: q[1], hasar: Math.ceil(tehlike(o, bolge(y)) * (q[0] === 'kar' ? .6 : 1)) }); altinda(o, o.dusen[o.dusen.length - 1], q[2]);
  }
  function altinda(o, q, metin) { const d = o.d; if (d.x === q.x && d.y < q.y0 && q.y0 - d.y <= q.men && q.uy === undefined) q.uy = o.sure, uyar(o, q.tip, metin || 'Yukarı bak', q.hasar, Math.max(.3, q.t)); }
  function dusenler(o, dt) {
    for (const q of o.dusen) {
      if (q.t > 0) { q.t -= dt; altinda(o, q, DTIP[o.T[q.i]] && DTIP[o.T[q.i]][2]); if (q.t > 0) continue; if (o.T[q.i] === BOS) { q.bit = 1; continue; } q.tas = o.O[q.i]; o.O[q.i] = 0; kirildi(o, q.i, false); }
      const son = Math.ceil(q.y); q.y -= dt * 11; const d = o.d;
      for (let y = son; y >= Math.ceil(q.y); y--) {
        if (!q.vur && d.x === q.x && (d.y === y || d.yon === 0 && d.y + 1 === y) && y < q.y0) { q.vur = 1; if (!(o.sure - q.uy >= .35)) { olay(o, 'kilPayi'); continue; } zarar(o, q.tip, q.hasar); if (o.d !== d) return; } // uyarılmamış oyuncuya zarar vermez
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
      o.F[i] |= GOR; yeni++; if (o.T[i] === SERT && !o.say.sert) { o.say.sert = o.sure || 1; olay(o, 'sertGor'); }
    }
    return yeni;
  }
  function gir(o) {
    const d = o.d, i = ix(d.x, d.y); gor(o, d.x, d.y); topla(o, i);
    const z = bolge(d.y); if (d.y > o.say.enY) o.say.enY = d.y;
    if (d.y >= v.KOY_BOY && z + 1 > o.bolgeGor) { o.bolgeGor = z + 1; olay(o, 'bolge', { z }); }
    if (d.y > 0 && o.cikis === null) { o.cikis = Object.assign({}, o.canta); o.cikisSay++; olay(o, 'cikis'); }
    if (d.y === 0 && o.cikis !== null) { o.cikis = null; o.kirli = true; o.yudum = false; o.kurtul = false; olay(o, 'koy'); if (o.sirt >= 0) { o.kurtar[o.sirt] = true; const n = o.nesne.find(q => q.t === 'kayip' && q.k === o.sirt); if (n) nesneSil(o, n); olay(o, 'kurtardi', { k: o.sirt }); o.sirt = -1; } }
    const n = o.nesneAt.get(i); if (!n) return;
    if (n.t === 'eser') { o.eser[n.k] = true; nesneSil(o, n); olay(o, 'eser', { k: n.k }); }
    else if (n.t === 'not') { o.notlar[n.k] = true; nesneSil(o, n); olay(o, 'not', { k: n.k }); }
    else if (n.t === 'kayip') { if (o.sirt < 0) { o.sirt = n.k; olay(o, 'sirt', { k: n.k }); } else if (o.sirt !== n.k) olay(o, 'sirtDolu'); }
    else if (n.t === 'yuk') { const yer = cantaYer(o); let bosaldi = true; for (const k in n.ic) while (n.ic[k] > 0) { if (yuk(o) + v.TAS[k].agir > yer) { bosaldi = false; break; } n.ic[k]--; o.canta[k] = (o.canta[k] || 0) + 1; } olay(o, 'yukAl', { hepsi: bosaldi }); if (bosaldi) nesneSil(o, n); }
    else if (n.t === 'kamp') { olay(o, 'kamp', { k: n.k }); }
    else if (n.t === 'pinar') olay(o, 'pinar');
    else if (n.t === 'zirve') { if (o.dag < v.DAG.length) { if (!o.zirve) { o.zirve = true; const p = v.PUAN_ZIRVE + (o.kurtar[DAG.kayip] ? v.PUAN_KAYIP : 0); o.puan += p; olay(o, 'zirve', { p }); } } else if ((o.esya.tac || 0) >= 3) { if (!o.bitti) { o.esya.tac -= 3; o.bitti = true; olay(o, 'final'); } } else olay(o, 'zirveEksik', { n: o.esya.tac || 0 }); }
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
    if (d.hat) { d.hat.t -= dt; if (d.hat.t <= 0) { const h = d.hat; d.hat = null; d.x = h.x; d.y = h.y; d.yon = null; d.p = 0; if (h.tur !== 'dus') d.asili = false; olay(o, 'hatBitti', { tur: h.tur }); gir(o); } return; }
    if (o.guc <= 0 && d.y > 0 && !o.bk && d.yon === null) { if (yon !== null && yon !== undefined && o.sure - (o._gy || -9) > 2) { o._gy = o.sure; olay(o, 'gucYok'); } yon = null; }
    if (d.bagIst && d.yon === null) { d.bagIst = false; d.bag = v.BAG_SURE / (o.sev.ip >= 4 ? 3 : 1); d.kir = -1; }
    if (d.bag > 0) { d.bag -= dt; if (d.bag > 0) return; d.bag = 0; o.ipler.push([d.x, d.y]); o.ipStok--; o.takim--; kayittan(o, c => { c.ipStok = Math.max(1, c.ipStok - 1); c.takim = Math.max(0, c.takim - 1); }); d.asili = false; olay(o, 'baglandi', { y: d.y, n: baglaHak(o) }); }
    // rüzgâr ve ıslak kaya zorlaması
    if (o.ruz.faz === 2 && ruzgarli(o) && o.sev.mont < 8 && d.y > 0 && yon !== null && yon !== 1 && yon !== 3 && !o.bk) {
      o.ruz.it = (o.ruz.it || 0) + dt; if (o.ruz.it > .45 && d.yon === null) { o.ruz.it = 0; const w = o.ruz.yon > 0 ? 1 : 3, a = d.x + DX[w]; if (a >= 0 && a < EN && o.T[ix(a, d.y)] === BOS) { d.yon = w; d.p = 0; d.it = 1; } else { zarar(o, 'ruzgar', tehlike(o, bolge(d.y)) * .35); d.sersem = .5; if (o.d !== d) return; } }
    }
    if (yon !== null && yon !== undefined && DX[yon]) d.bak = DX[yon];
    const i0 = ix(d.x, d.y);
    if (o.F[i0] & ISLAK && o.sev.bot < 4 && d.yon === null && (yon === null || yon === 2) && o.T[i0 - EN] === BOS) { d.kay = Math.max(d.kay, 0) + dt; if (d.kay > .5) { d.yon = 2; d.p = 0; d.kayS = (d.kayS || 0) + 1; if (d.kayS === 1) uyar(o, 'kayma', 'Kaydın! Joystick’i yana it, 6 kareden sonrası acıtır', tehlike(o, 2) * .6, 2); } }
    else if (yon !== null && d.yon === null) { if (d.kayS > 5) kaymaBit(o); d.kay = 0; d.kayS = 0; }
    else if (d.kayS && (!(o.F[i0] & ISLAK) || d.yon === null && o.T[i0 - EN] !== BOS)) { if (d.kayS > 5) kaymaBit(o); d.kayS = 0; d.kay = 0; }
    if (o.d !== d) return;

    if (d.yon !== null) { // kare arası
      if (yon !== null && !d.it && !d.kayS) {
        if (yon === ters(d.yon)) cevir(d, yon);
        else if (yon !== d.yon && d.p < .3 && !d.geri) { cevir(d, ters(d.yon)); d.geri = 1; }
      }
      const h = d.kayS ? 3.2 : hizi(o, d.yon) * (d.geri ? 1.6 : 1); d.p += h * dt; if (!d.kayS && !d.it) gucHarca(o, Math.min(1, h * dt) * kareGuc(o, d.yon));
      if (d.p >= 1) {
        const y = d.yon; d.x += DX[y]; d.y += DY[y]; d.p -= 1; d.yon = null; d.it = 0; d.geri = 0; d.asili = false; olay(o, 'adim'); gir(o); if (o.d !== d) return; const zorla = d.kayS > 0;
        if (d.y > 1 && !o.bk && !d.hat && !zorla && durakta(o) < 0) { if (d.tut > 0) d.tut--; else { o.say.adim = (o.say.adim || 0) + 1; if (hash(o.say.adim, 71, o.tohum) < 1 - Math.pow(1 - kayma(o), 1 / 25)) { dus(o, 'el'); return; } } }
        if (yon === null || d.hat) { d.p = 0; return; }
        const a = d.x + DX[yon], b = d.y + DY[yon]; if (!d.bagIst && uzanir(o, d.x, d.y, yon) && o.T[ix(a, b)] === BOS && ipYeter(o, a, b)) d.yon = yon; else d.p = 0;
      }
      return;
    }
    if (yon === null) { d.kir = -1; return; }
    const a = d.x + DX[yon], b = d.y + DY[yon]; if (!uzanir(o, d.x, d.y, yon)) { d.kir = -1; return; }
    if (!ipYeter(o, a, b)) { d.kir = -1; if (o.sure - (o._ip || -9) > 2) { o._ip = o.sure; olay(o, 'ipBitti'); } return; }
    const i = ix(a, b), t = o.T[i];
    if (t === BOS) { d.kir = -1; d.yon = yon; d.p = 0; return; }
    if (!kirilir(o, i)) { d.kir = -1; if (t !== HAVA && o.sure - (o._sert || -9) > 2.5) { o._sert = o.sure; olay(o, t === MUH ? 'muhur' : 'sert', { i }); } return; }
    d.kir = i; const top = kirSure(o, i), h = (o.hasar.get(i) || 0) + dt / top; gucHarca(o, dt * v.GUC_KIR * gucKat(o, bolge(d.y))); d.vur = (d.vur || 0) + dt; if (d.vur > .26) { d.vur = 0; olay(o, 'vur', { i }); }
    if (h < 1) { o.hasar.set(i, h); return; }
    kirildi(o, i, true); d.kir = -1; d.yon = yon; d.p = 0;
    if (o.sev.kazma >= 4) { const a2 = a + DX[yon], b2 = b + DY[yon]; if (a2 >= 0 && a2 < EN && b2 > 0 && b2 < TEPE) { const j = ix(a2, b2); if (o.T[j] && kirilir(o, j)) { if (o.sev.kazma >= 12 && o.T[j] !== SERT) kirildi(o, j, true); else o.hasar.set(j, Math.max(.5, o.hasar.get(j) || 0)); } } }
  }
  const ipYeter = (o, a, b) => { if (o.bk) return true; const k = kalanYer(o, a, b); return k >= -.3 || k > kalanYer(o, o.d.x, o.d.y); };
  function cevir(d, yon) { d.x += DX[d.yon]; d.y += DY[d.yon]; d.p = 1 - d.p; d.yon = yon; }
  function kaymaBit(o) { zarar(o, 'kayma', tehlike(o, 2) * .6); olay(o, 'kaymaBit'); }

  // ---------- çevre: soğuk, rüzgâr, yıldırım, sarkıt, çığ ----------
  function cevre(o, dt) {
    const d = o.d, z = bolge(d.y), h = metre(d.y);
    if (d.y > 0 && !d.hat) {
      const tur = d.yon === null ? oyuk(o, d.x, d.y) : 0; d.oyuk = tur;
      if (tur === DERIN && d.kir < 0) { d.din = (d.din || 0) + dt; if (d.din > .5 && o.guc < maxGuc(o) * v.DINLEN) { o.guc += dt * maxGuc(o) * .02; if (!o.say.dinlen && !kampta(o)) { o.say.dinlen = 1; olay(o, 'dinlen'); } } }
      else { d.din = 0; if (tur === UFAK && !o.say.ufak) { o.say.ufak = 1; olay(o, 'ufak'); } gucHarca(o, dt * v.GUC_DUR * gucKat(o, z) * (tur === UFAK ? 4 : 1)); }
    }
    if (o.sev.matara >= 4 && d.y > 0 && d.yon === null && d.kir < 0 && o.guc < maxGuc(o) * .35) o.guc += dt * maxGuc(o) * .006;
    // soğuk
    const sinir = montSinir(o), x = h - (sinir - v.SOGUK_PAY), yav = (o.kurtar[3] ? .9 : 1) / inat(o, 'kan') * (takim(o, 0) ? .8 : 1), sicak = pinarda(o);
    if (sicak) { o.soguk = Math.max(0, o.soguk - dt * .3); o.can = Math.min(maxCan(o), o.can + dt * maxCan(o) * .035); }
    else if (kampta(o)) { o.soguk = Math.max(0, o.soguk - dt * .2); if (o.kampOn[kampta(o).k]) { o.can = Math.min(maxCan(o), o.can + dt * maxCan(o) * .1); if (d.yon === null) o.guc = Math.min(maxGuc(o), o.guc + dt * maxGuc(o) * (o.yardim[0] ? .3 : .15)); } }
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
      if (o.guc < dg && (o.uyG.guc == null || o.sure - o.uyG.guc > 9)) uyar(o, 'guc', `Güç bitiyor, ${say1(o.guc)} kaldı. Bitince ipte asılı kalırsın`, dusHasar(o), 3);
      if (o.guc <= 0) { if (o.sev.matara >= 8 && !o.yudum) { o.yudum = true; o.guc = maxGuc(o) * .15; olay(o, 'yudum'); } else { o.guc = 0; if (!d.asili && durakta(o) < 0 && !kampta(o)) { if (o.uyG.guc == null) o.surpriz.push('guc'); dus(o, 'guc'); return; } } }
    } else if (d.y === 0) o.uyG.guc = null;
    const oynuyor = d.y >= v.KOY_BOY && !d.hat && !o.bk, sik = o.kural === 2 ? .6 : 1;
    // rüzgâr geçidi
    if (oynuyor && ruzgarli(o)) { const w = o.ruz; w.t -= dt; if (w.t <= 0) { if (w.faz === 0) { w.faz = 1; w.t = 2; w.yon = hash(o.sure * 10 | 0, 3, o.tohum) < .5 ? 1 : -1; if (o.sev.mont < 8) uyar(o, 'ruzgar', 'Rüzgâr geliyor, dur ve tutun. Çarparsan', Math.ceil(tehlike(o, z) * .35), 2); } else if (w.faz === 1) { w.faz = 2; w.t = 2.6; olay(o, 'ruzgar'); } else { w.faz = 0; w.t = 6 * sik; } } } else if (o.ruz.faz) { o.ruz.faz = 0; o.ruz.t = 5; }
    // fırtına omzu
    if (o.yil) { o.yil.t -= dt; if (o.yil.t <= 0) { const q = o.yil; o.yil = null; olay(o, 'yildirim', q); if (Math.abs(d.x - q.x) <= 1 && Math.abs(d.y - q.y) <= 1) { zarar(o, 'yildirim', tehlike(o, z)); d.sersem = .6; if (o.d !== d) return; } } }
    else if (oynuyor && (z === 8 || o.kural === 2 && z > 8) && !pinarda(o) && !kampta(o)) { o.yilT -= dt; if (o.yilT <= 0) { o.yilT = 6.5 * sik; o.yil = { x: d.x, y: d.y, t: 1.5 }; uyar(o, 'yildirim', 'Yıldırım buraya düşecek, iki kare uzaklaş', tehlike(o, z), 1.5); } }
    // sarkıtlar
    if (oynuyor && z === 9) for (let b = d.y + 1; b <= d.y + 7 && b < BOY; b++) { const t = o.T[ix(d.x, b)]; if (t === SARK) { dusur(o, ix(d.x, b), 1.1); break; } if (t !== BOS) break; }
    // yıldız zirvesi ışığı
    if (z === 11) { if (o.isik > 0) o.isik -= dt; else { o.isikT -= dt; if (o.isikT <= 0) { o.isikT = 11; o.isik = 3.2; olay(o, 'isik'); } } } else o.isik = 0;
    // çığ
    const c = o.cig;
    if (c.geri > 0) { c.geri -= dt; if (c.geri <= 0) cigDus(o); }
    else if (oynuyor && rakim(d.y) > 100 && o.dag > 1) { c.t += dt; if (c.t > (c.say ? v.CIG_ARA : v.CIG_ILK) * sik) { c.t = 0; c.say++; c.sn = 7 + (o.yardim[3] ? 5 : 0); c.geri = c.sn; c.x = d.x; c.h = Math.ceil(maxCan(o) * .4); uyar(o, 'cig', 'Çığ geliyor! İşaretli yerden çık ya da kayanın altına gir', c.h, c.sn); olay(o, 'sarsinti'); } }
  }
  const say1 = n => (Math.round(n * 10) / 10).toString().replace('.', ',');
  const cigGuvenli = o => Math.abs(o.d.x - o.cig.x) > 4 || o.d.y > 0 && o.d.y + 1 < BOY && o.T[ix(o.d.x, o.d.y + 1)] !== BOS && o.T[ix(o.d.x, o.d.y + 1)] !== HAVA || o.d.y < v.KOY_BOY;
  function cigDus(o) {
    const d = o.d; olay(o, 'cig'); if (!d.hat && !cigGuvenli(o)) { zarar(o, 'cig', o.cig.h); if (o.d !== d) { cigDoldur(o); return; } } cigDoldur(o);
  }
  function cigDoldur(o) { // eski yan yolları karla doldurur; ana yol, düğümler ve dağcının çevresi korunur
    const kor = new Uint8Array(N), d = o.d, koru = (X, Y) => { for (let a = -2; a <= 2; a++) for (let b = -1; b <= 1; b++) { const x = X + a, y = Y + b; if (x >= 0 && x < EN && y >= 0 && y < BOY) kor[ix(x, y)] = 1; } };
    for (const n of o.nesne) koru(n.x, n.y); for (const q of o.ipler) koru(q[0], q[1]);
    const r = zar(o.tohum + o.cig.say * 7919); let dolan = 0, tas = 0;
    for (let i = EN * 6; i < N; i++) {
      if (o.T[i] !== BOS || !(o.F[i] & KAZI) || kor[i] || o.F[i] & (ANA | ODA | ISLAK | AKIM) || o.O[i]) continue; const x = i % EN, y = i / EN | 0;
      if (Math.abs(x - d.x) < 4 && Math.abs(y - d.y) < 4) continue; if (r() > .7) continue;
      o.T[i] = KAR; o.F[i] &= ~(KAZI | IZ | CKAR); dolan++; const z = bolge(y); if (r() < v.BOLGE[z].yogun * 2.1) { o.O[i] = tasSec(z, (rakim(y) % 100) / 100, r); tas++; }
    }
    olay(o, 'cigBitti', { dolan, tas });
  }

  // ---------- zirve bekçileri ----------
  function bekciAdim(o, dt) {
    const d = o.d; let n = -1;
    for (let k = 0; k < 4; k++) { const b = v.BEKCI[k]; if (!o.bekci[k] && d.y >= b.y && d.y < b.y + 9 && Math.abs(d.x - b.cx) <= 5) n = k; else if (o.bk && o.bk.n === k && d.y >= b.y - 6 && d.y < b.y + 9 && Math.abs(d.x - b.cx) <= 9) n = k; }
    if (n < 0) { if (o.bk) { o.bk = null; olay(o, 'bekciBirak'); } return; }
    const b = v.BEKCI[n], cx = b.cx, y0 = b.y;
    if (!o.bk) { o.bk = { n, can: b.can, faz: 'bekle', t: 2.2, ht: [], zy: -1, yan: 1, tur: 0, sira: [], sirada: 0 }; olay(o, 'bekci', { n }); }
    const k = o.bk, hasar = Math.ceil(tehlike(o, bolge(y0)) * .65); k.t -= dt; const ben = ix(d.x, d.y), alan = f => { const c = []; for (let j = 0; j < 9; j++) for (let e = -5; e <= 5; e++) if (f(e, j)) c.push(ix(cx + e, y0 + j)); return c; };
    const saldir = () => {
      k.tur++; k.faz = 'uyar'; k.zy = -1; const e = d.x - cx, j = d.y - y0; let sn = 1.7;
      if (n === 0) { k.yan = e <= 0 ? -1 : 1; k.ht = alan(q => k.yan < 0 ? q <= 0 : q >= 0); k.hedef = ix(cx + k.yan * 3, y0 + 1 + (k.tur * 3) % 6); }
      if (n === 1) { k.sat = j; k.yan = e <= 0 ? -1 : 1; k.ht = alan((q, w) => w === j || w === j + 1); k.hedef = [1, 6].includes(j) || [1, 6].includes(j + 1) ? ix(cx + k.yan * 4, y0 + ([1, 6].includes(j) ? j : j + 1)) : -1; }
      if (n === 2) { k.hx = e; k.hy = j; k.ht = alan((q, w) => Math.abs(q - e) <= 1 && Math.abs(w - j) <= 1); const c = [[-4, 2], [4, 2], [0, 6]].find(c => Math.abs(c[0] - e) <= 1 && Math.abs(c[1] - j) <= 1); k.hedef = c ? ix(cx + c[0], y0 + c[1]) : -1; }
      if (n === 3) { const g = ((k.tur * 5) % 9) - 4; k.guv = g; k.ht = alan(q => Math.abs(q - g) > 1); sn = 2.4; k.hedef = -1; }
      k.t = sn; k.sn = sn; uyar(o, 'bekci', n === 3 ? 'Karanlık çöküyor, ışıklı şeride geç' : 'Boyalı yerden çık', hasar, sn);
    };
    const vuruldu = () => { k.can--; olay(o, 'bekciVur', { n, can: k.can, i: ben }); if (k.can <= 0) { o.bekci[n] = true; o.bk = null; for (let a = 0; a < EN; a++) { const i = ix(a, y0 + 9); if (o.T[i] === MUH) { o.T[i] = o.F[i] & ANA || Math.abs(a - cx) <= 2 ? BOS : YUM; } } const z = bolge(y0), ks = Object.keys(v.BOLGE[z].tas); for (let q = -3; q <= 3; q++) o.O[ix(cx + q, y0 + 4)] = +ks[ks.length - 1 - (Math.abs(q) > 1 ? 1 : 0)]; olay(o, 'bekciBitti', { n }); return true; } return false; };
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
    { ad: 'mont', kosul: o => o.say.soguk > 0, yap: o => { } },
    { ad: 'kamp', ara: 240, kosul: o => o.say.sert > 0 && o.sev.mont > 1, arsa: 'kamp' },
    { ad: 'atolye', kosul: o => Object.values(o.sev).some(s => s >= 6), arsa: 'atolye' },
    { ad: 'takas', kosul: o => o.acik.atolye && o.say.esya > 0, arsa: 'takas' },
    { ad: 'evler', kosul: o => o.takasSay >= 4, arsa: 'evler' },
    { ad: 'muze', ara: 300, kosul: o => o.takasSay >= 10, arsa: 'muze' },
    { ad: 'defter', ara: 300, kosul: o => o.takasSay >= 18, arsa: 'defter' },
  ];
  function acilislar(o) {
    if (!o.asansor && !o.arsa.asansor && o.dag >= v.ASANSOR_DAG && o.kampOn.some(Boolean)) { o.arsa.asansor = 1; olay(o, 'asansorAcildi'); }
    const a = ACILIS[o.acilis]; if (!a || o.sure - o.sonAcilis < (a.ara || v.ACILIS_ARA) || !a.kosul(o)) return;
    o.acilis++; o.sonAcilis = o.sure; if (a.arsa) o.arsa[a.arsa] = 1; else a.yap(o); olay(o, 'acildi', { ad: a.ad, arsa: a.arsa });
  }
  function atolye(o) { for (const g of o.goz) if (g && !g.hazir && o.sure >= g.bitis) { g.hazir = 1; olay(o, 'pisti', { e: g.e }); } }

  // ---------- yük asansörü ---------- inen taş köy sandığına girer; dağcı düşse de kaybolmaz
  function yukIndir(o) { const n = kampta(o); if (!n || !o.kampOn[n.k] || !o.asansor || !Object.keys(o.canta).length || o.d.hat) return false; let s = 0; for (const k in o.canta) s += o.canta[k]; o.sepet.push({ ic: o.canta, n: s, bas: o.sure, x: n.x, y: n.y, bitis: o.sure + 1 + n.y / v.ASANSOR_HIZ }); o.canta = {}; o.cikis = {}; { const c = JSON.parse(o.kayit); if (c.canta && Object.keys(c.canta).length) { c.canta = {}; o.kayit = JSON.stringify(c); } } olay(o, 'yukIndi', { n: s }); return true; }
  function sepetler(o) { for (const q of o.sepet) if (o.sure >= q.bitis) { const c = JSON.parse(o.kayit); for (const k in q.ic) { ver(o.sandik, k, q.ic[k]); ver(c.sandik, k, q.ic[k]); } o.kayit = JSON.stringify(c); q.bit = 1; olay(o, 'yukVardi', { n: q.n }); } o.sepet = o.sepet.filter(q => !q.bit); }

  // ---------- prestij: sıradaki dağ ----------
  const KALIR = ['sev', 'acik', 'arsa', 'parcaAcik', 'acilis', 'goz', 'esya', 'malzeme', 'takasSay', 'tuket', 'yardim', 'eser', 'notlar', 'kurtar', 'bekci', 'tasGor', 'say', 'bolgeGor', 'cikisSay', 'asansor', 'inat', 'puan', 'sure', 'reklamBit', 'surpriz', 'sonAcilis', 'ipStok', 'takim'];
  const geride = o => { let tas = 0; for (const h of [o.canta, o.sandik]) for (const k in h) tas += h[k]; for (const q of o.sepet) tas += q.n; return { para: o.para, tas, kamp: o.kampOn.filter(Boolean).length, dugum: o.ipler.length }; };
  function gec(o, tohum) { // yeni dağın durumunu döndürür
    if (!o.zirve || o.dag >= v.DAG.length) return null; const n = o.dag + 1, on = v.DAG.slice(0, o.dag), eksik = { eser: on.flatMap(d => d.eser).filter(k => !o.eser[k]), not: on.flatMap(d => d.not).filter(k => !o.notlar[k]), kayip: on.map(d => d.kayip).filter(k => !o.kurtar[k]) };
    const y = yeni(tohum, o.tur, o.kural, n, eksik); for (const k of KALIR) y[k] = JSON.parse(JSON.stringify(o[k])); y.say.enY = 0; y.sirt = -1; y.ipStok = Math.max(v.ILK_IP, y.ipStok); y.takim = Math.max(v.ILK_TAKIM, y.takim); y.can = maxCan(y); y.guc = maxGuc(y); y.cig.say = 1; y.cig.t = 300; y.kirli = false; y.kayit = koyYaz(y); return y;
  }
  function inatAl(o, k) { if (!v.INAT[k] || o.puan < 1 || (o.inat[k] || 0) >= v.INAT_EN) return false; o.puan--; o.inat[k] = (o.inat[k] || 0) + 1; olay(o, 'inatAldi', { k }); return true; }

  // ---------- ana adım ----------
  function adim(o, dt, yon) {
    if (o.bitti) return; if (yon === undefined) yon = null; sec(o);
    o.sure += dt; atolye(o); if (o.sepet.length) sepetler(o); const d = o.d;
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
  function hepsiniSat(o) { let t = 0; if (!o.acik.atolye) for (const k of Object.keys(o.sandik)) ver(o.canta, k, o.sandik[k]), delete o.sandik[k]; for (const k of Object.keys(o.canta)) { const n = o.canta[k]; const p = n * tasFiyat(o, k); delete o.canta[k]; o.para += p; o.say.kazanc += p; t += p; } if (t) { degisti(o); olay(o, 'satti', { p: t, hepsi: 1 }); } return t; }
  function sandiga(o, k, n) { const a = Math.min(n, o.canta[k] || 0); if (!koyde(o) || !a) return; ver(o.canta, k, -a); ver(o.sandik, k, a); degisti(o); olay(o, 'sandik'); }
  function esyaSat(o, e, n) { n = Math.min(n, o.esya[e] || 0); if (!koyde(o) || n <= 0) return 0; ver(o.esya, e, -n); const p = n * esyaFiyat(o, e); o.para += p; o.say.kazanc += p; degisti(o); olay(o, 'satti', { p }); return p; }
  function yukseltDurum(o, p) { // {olur, para, istek, sev}
    const s = o.sev[p] + 1; if (s > 12) return { bitti: true }; if (s <= 6) return { s, para: fiyat(p, s), olur: o.para >= fiyat(p, s) };
    const q = istek(p, s); return { s, istek: q, olur: Object.keys(q).every(k => (o.malzeme[k] || 0) >= q[k]) };
  }
  function yukselt(o, p) { const q = yukseltDurum(o, p); if (!koyde(o) || !o.parcaAcik[p] || !q.olur) return false; if (q.para) o.para -= q.para; else for (const k in q.istek) ver(o.malzeme, k, -q.istek[k]); const c = maxCan(o), g = maxGuc(o); o.sev[p]++; o.can += maxCan(o) - c; o.guc += maxGuc(o) - g; degisti(o); olay(o, 'yukseldi', { p, s: o.sev[p] }); return true; }
  function corbaIc(o) { if (!koyde(o)) return; o.guc = maxGuc(o); olay(o, 'corba'); }
  function kaydet(o) { if (!koyde(o)) return false; o.can = maxCan(o); o.kirli = false; o.kayit = koyYaz(o); olay(o, 'kaydetti'); return true; }
  function kur(o, b) { if (b === 'asansor') { if (!koyde(o) || o.asansor || !o.arsa.asansor || o.para < v.ASANSOR_FIYAT) return false; o.para -= v.ASANSOR_FIYAT; delete o.arsa.asansor; o.asansor = true; degisti(o); olay(o, 'asansorKuruldu'); return true; } const f = v.BINA[b].fiyat; if (!koyde(o) || !o.arsa[b] || o.para < f) return false; o.para -= f; delete o.arsa[b]; o.acik[b] = 1; o.sonAcilis = Math.max(o.sonAcilis, o.sure - 30); degisti(o); olay(o, 'kuruldu', { b }); return true; }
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
  const kampAlan = k => DAG.kamp[k][1];
  function kampKur(o) { const n = kampta(o); if (!n || o.kampOn[n.k] || o.para < kampAlan(n.k)) return false; o.para -= kampAlan(n.k); o.kampOn[n.k] = true; o.kayit = koyYaz(o); o.cikis = Object.assign({}, o.canta); olay(o, 'kampKuruldu', { k: n.k }); return true; } // kamp kurunca oyun da kaydedilir
  function kampaGit(o, k) { if (!koyde(o) || !o.kampOn[k]) return false; const n = o.nesne.find(q => q.t === 'kamp' && q.k === k); o.d.hat = { t: 2.4, sn: 2.4, x: n.x, y: n.y }; o.cikis = Object.assign({}, o.canta); o.cikisSay++; olay(o, 'hat'); return true; }
  function birak1(o, k) { const d = o.d; for (let R = 0; R < 5; R++) for (let b = -R; b <= R; b++) for (let a = -R; a <= R; a++) { const x = d.x + a, y = d.y + b; if (Math.max(Math.abs(a), Math.abs(b)) !== R || x < 0 || x >= EN || y < 1 || y >= BOY) continue; const i = ix(x, y); if (o.T[i] === BOS && !o.O[i] && !o.nesneAt.has(i)) { o.O[i] = +k; return true; } } return false; }
  function birak(o, k) { if (!(o.canta[k] > 0) || o.d.y === 0) return false; if (!birak1(o, k)) return false; ver(o.canta, k, -1); olay(o, 'birakti', { k }); return true; }
  function reklamGuc(o) { o.reklamBit = o.sure + 300; olay(o, 'reklamGuc'); }

  const arsaF = b => b === 'asansor' ? v.ASANSOR_FIYAT : v.BINA[b].fiyat, arsaAd = b => b === 'asansor' ? 'Yük asansörü' : v.BINA[b].ad;

  // ---------- hedef cümlesi ----------
  function hedef(o) {
    const d = o.d, koy = d.y === 0, P = v.PARCA, dolu = yuk(o) >= cantaYer(o) * .85;
    if (!o.say.kir && o.cikisSay < 2) return koy ? 'Joystick’i yukarı it, ilk oyuğa tutun.' : 'Parlayan madene doğru it, kazman söker.';
    if (o.sirt >= 0 && !koy) return `${v.KAYIP[o.sirt].ad} sırtında. Köye indir.`;
    if (!koy) {
      if (o.bk) return v.BEKCI[o.bk.n].ipucu; const n = kampta(o); if (n && !o.kampOn[n.k]) return `Burası kamp yeri. ${para(kampAlan(n.k))} akçeye kamp kurabilirsin.`;
      if (n && o.asansor && dolu) return 'Yük asansörü burada. Taşları köye indir.';
      if (d.asili) return o.guc > 0 ? 'İp seni tuttu. Çık’a bas, istasyona dön.' : 'Gücün bitti. Çık ile istasyona ya da İn ile aşağı.';
      if (ipKalan(o) < 2 && !(d.bag > 0) && durakta(o) < 0) return baglaHak(o) ? 'İp bitti. Bağla’ya bas, istasyon kur.' : `İp bitti, ${o.ipStok < 2 ? 'yedek ipin' : 'bağlama takımın'} yok. Dükkândan al.`;
      if (o.guc < donusGuc(o)) return 'Güç bitiyor. İn’e bas, istasyon istasyon in.';
      if (o.soguk > .35) return o.parcaAcik.mont ? `Montunu yükselt, ${para(montSinir(o))} metreden sonrası donuyor.` : `${para(montSinir(o))} metreden sonrası donuyor. Aşağıda taş topla.`;
      if (dolu) return o.asansor && o.kampOn.some(Boolean) ? 'Çanta doldu. Kamptaki asansörle indir ya da köye in.' : 'Çanta doldu. İn’e bas, köyde sat.';
      if (!o.ipler.length && d.y > 5) return `İpin ${ipUzun(o) * v.KARE_M} m. Bitmeden Bağla ile istasyon kur.`;
      if (o.nesne.some(q => q.t === 'yuk')) { const q = o.nesne.find(q => q.t === 'yuk'); return `Düşen çantan ${para(metre(q.y))} metrede duruyor, geri al.`; }
    } else {
      if (o.guc < maxGuc(o) * .9) return 'Aşevinde çorba iç, gücün dolsun.';
      if (Object.keys(o.canta).length && !o.acik.atolye) return 'Taş tartısında taşlarını sat.';
      if (o.goz.some(g => g && g.hazir)) return 'Atölyede eşyan pişti, rafa al.';
      if (o.zirve && o.dag < v.DAG.length) return `Zirve tamam. Dağ istasyonundan ${v.DAG[o.dag].ad} yoluna çık.`;
      for (const b in o.arsa) if (o.para >= arsaF(b)) return `Paran yetiyor: ${arsaAd(b)} kurulsun.`;
      for (const p of v.PARCA_SIRA) if (o.parcaAcik[p]) { const q = yukseltDurum(o, p); if (q.olur) return `Dükkânda ${P[p].ad.toLocaleLowerCase('tr')} yükseltmeye hazır.`; }
      if (o.acik.takas) { const m = eksikMalzeme(o); if (m && takasEnCok(o, m) > 0) return `Köy meydanında ${v.MALZEME[m].ad.toLocaleLowerCase('tr')} takası hazır.`; }
      if (veresiye(o)) return 'Dükkâncı sana bir istasyonluk ip verecek.';
      if (!baglaHak(o)) { const e = o.ipStok < 2 ? 'ip' : 'takim'; if (o.para >= (e === 'ip' ? ipFiyat(o) : takimFiyat(o))) return e === 'ip' ? 'Yedek ipin yok. Dükkândan ip al.' : 'Bağlama takımın yok. Dükkândan al.'; }
      if (o.kirli) return 'Çadırda kaydet, sonra tırman.';
    }
    if (o.bitti) return 'Çan yeniden çalıyor.';
    if (koy) { const n = o.nesne.find(q => q.t === 'kamp' && !o.kampOn[q.k] && o.say.enY > q.y && o.para >= kampAlan(q.k)); if (n) return `Paran yetiyor: ${para(metre(n.y))} metredeki kamp yerine çık.`; }
    if (o.dag === v.DAG.length && o.sev.mont >= 12) { const t = o.esya.tac || 0; if (t < 3) return `Zirveye 3 yıldız tacı götür. Elinde ${t} var.`; return koy && o.acik.kamp && o.tuket.corba < 3 ? 'Üç taç hazır. Kamp dükkânından yedek çorba al, zirveye çık.' : 'Üç tacı zirveye çıkar, bayrağı dik.'; }
    if (o.parcaAcik.mont && metre(o.say.enY) > montSinir(o) - 60) { const q = yukseltDurum(o, 'mont'); return q.para ? `Montunu yükselt, ${para(montSinir(o))} metreden sonrası donuyor.` : malzemeSozu(o, 'mont'); }
    const b = Object.keys(o.arsa)[0]; if (b) return `${arsaAd(b)} için ${para(arsaF(b))} akçe biriktir.`;
    if (o.acik.atolye && !o.say.esya) return 'Atölyede ilk eşyanı pişir.';
    if (o.dag < v.DAG.length && montSinir(o) >= metre(TEPE - 2)) return `Montun yeter: ${para(metre(TEPE))} metrede ${DAG.ad} zirvesi.`;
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
      const c = JSON.parse(s); if (!c || c.surum !== v.SURUM && c.surum !== 3 || !c.d || !Array.isArray(c.nesne)) return null; if (c.surum === 3) tasi(c); const t = yeni0(c.tohum); 
      for (const k in t) if (c[k] === undefined) c[k] = t[k];
      for (const k of ['para', 'can', 'guc', 'sure', 'soguk']) if (!Number.isFinite(c[k])) return null; for (const p in v.PARCA) if (!(c.sev[p] >= 1 && c.sev[p] <= 12)) return null;
      if (!(c.d.x >= 0 && c.d.x < EN && c.d.y >= 0 && c.d.y < BOY) || !(c.dag >= 1 && c.dag <= v.DAG.length) || !Array.isArray(c.ipler) || !Array.isArray(c.kampOn)) return null; JSON.parse(c.kayit);
      c.T = coz(c.T); c.O = coz(c.O); c.F = coz(c.F); c.olay = []; hazirla(c); return c;
    } catch (e) { return null; }
  }
  function tasi(c) { // ipi sonsuz olan 3. sürüm kaydı: dağ, para ve malzeme aynen kalır, eldiven montla aynı seviyeden başlar
    for (const q of [c, JSON.parse(c.kayit)]) { q.sev.eldiven = q.sev.mont; q.parcaAcik.mont = q.parcaAcik.eldiven = 1; q.ipStok = 5; q.takim = 4; if (q !== c) c.kayit = JSON.stringify(q); } c.d.hat = null; c.d.bag = 0; c.surum = v.SURUM;
  }
  const yeni0 = () => ({ sepet: [], inat: {}, puan: 0, reklamBit: 0, yudum: false, kurtul: false, surpriz: [], uyG: {}, uyari: null, uyari2: null, dusen: [], kuyruk: [], bk: null, tasGor: {}, sandik: {}, canta: {}, esya: {}, malzeme: {} });

  return { yeni, adim, uret, yaz, oku, hedef, para, say1, bolge, ix, EN, BOY, N, get TEPE() { return TEPE; }, get DAG() { return DAG; }, DX, DY, YILDIZ,
    BOS, YUM, GEV, SERT, KAR, CAT, DUV, KAPI, GIZ, SARK, MUH, HAVA, GOR, ANA, ISLAK, AKIM, KAZI, IZ, CKAR, ODA,
    maxCan, maxGuc, cantaYer, montSinir, yuk, yukHiz, tasFiyat, esyaFiyat, fiyat, istek, donusGuc, kirSure, kirilir, takim, sv, hizi, kareGuc, gucKat, tasVar, tasarruf, kampta, pinarda, ruzgarli, cigGuvenli, koyde,
    sat, hepsiniSat, sandiga, esyaSat, yukselt, yukseltDurum, corbaIc, kaydet, kur, kampFiyat, tuketAl, kullan, gozAl, pisir, pisirEnCok, pisirSure, rafaAl, takas, takasEnCok, yardimVer, yardimVar, kampKur, kampAlan, kampaGit, bagla, baglanir, bagEngel, baglaHak, duraklar, durakta, altDurak, ustDurak, tutan, menzilde, kalanYer, tedarik, veresiye, armagan, ipFiyat, takimFiyat, kayma, dus, dusHasar, cik, cikGuc, ipUst, ipUzun, ipKalan, hatYer, yukIndir, gec, geride, inatAl, inat, arsaF, arsaAd, sec, dagSec, metre, rakim, koyeIn, birak, reklamGuc, eksikMalzeme, malzemeSozu, hash, gurultu, zar, disarida, cigDoldur, dusur, zarar, tutX, tutY, oyuk, ters, uzanir, yonSec, DERIN, UFAK };
})();
if (typeof module !== 'undefined') module.exports = K;
