// Kaya yüzü: dağın yükseklik haritası piksel piksel hesaplanır, oyuklar oyulur, tek ışıkla gölgelenir.
// Sonuç 4x4 karelik parçalar halinde saklanır; yalnızca değişen kareler yeniden hesaplanır.
const Kaya = (() => {
  const P = 64, B = 2, M = 12, S = B * P, G = S + 2 * M, R = 512, R1 = R - 1; // kare başına piksel, parça kenarı, pay, tuval, doku boyu
  // bölgenin kayası: a açık, b koyu renk, biçim (0 granit 1 katmanlı 2 buz), kabartma, kar, yosun, ıslaklık
  const BOLGE = [
    { a: [150, 141, 126], b: [92, 84, 74], s: 0, k: 1, kar: 0, yos: .55, is: 0 }, { a: [176, 158, 130], b: [112, 95, 76], s: 1, k: .9, kar: 0, yos: .08, is: 0 },
    { a: [108, 122, 122], b: [54, 66, 68], s: 0, k: 1, kar: 0, yos: .5, is: 1 }, { a: [172, 128, 102], b: [102, 68, 54], s: 1, k: 1.15, kar: 0, yos: 0, is: 0 },
    { a: [146, 134, 136], b: [86, 76, 82], s: 0, k: .9, kar: 0, yos: .3, is: 0 }, { a: [138, 146, 156], b: [78, 86, 98], s: 0, k: 1, kar: .75, yos: 0, is: 0 },
    { a: [142, 176, 192], b: [66, 106, 130], s: 2, k: .8, kar: .5, yos: 0, is: .8 }, { a: [142, 146, 136], b: [82, 88, 82], s: 1, k: 1.1, kar: .45, yos: 0, is: 0 },
    { a: [96, 96, 110], b: [46, 46, 58], s: 0, k: 1.25, kar: .2, yos: 0, is: .5 }, { a: [112, 142, 152], b: [54, 80, 92], s: 2, k: .95, kar: .6, yos: 0, is: .6 },
    { a: [172, 148, 144], b: [102, 82, 90], s: 0, k: 1, kar: .7, yos: 0, is: 0 }, { a: [98, 98, 124], b: [46, 47, 68], s: 0, k: 1.1, kar: .55, yos: 0, is: 0 },
  ];
  const hs = (x, y, s) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 1274126177); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
  const yum = t => t * t * (3 - 2 * t), sik = (v, a, b) => v < a ? a : v > b ? b : v, bas = (a, b, v) => yum(sik((v - a) / (b - a), 0, 1));
  // ---- kenarları birleşen dokular ----
  function degerli(fr, s) { const l = new Float32Array(fr * fr); for (let i = 0; i < l.length; i++) l[i] = hs(i % fr, i / fr | 0, s); const w = new Float32Array(R), a = new Uint16Array(R), b = new Uint16Array(R); for (let i = 0; i < R; i++) { const v = i / R * fr, k = v | 0; w[i] = yum(v - k); a[i] = k; b[i] = (k + 1) % fr; } return (x, y) => { const p = a[y] * fr, q = b[y] * fr, u = w[x], t = l[p + a[x]] * (1 - u) + l[p + b[x]] * u; return t + (l[q + a[x]] * (1 - u) + l[q + b[x]] * u - t) * w[y]; }; }
  function hucre(fr, s) { // her noktaya en yakın iki çekirdek: [uzaklık1, uzaklık2, çekirdek no, dx, dy]
    const px = new Float32Array(fr * fr), py = new Float32Array(fr * fr); for (let i = 0; i < px.length; i++) { px[i] = .12 + .76 * hs(i % fr, i / fr | 0, s); py[i] = .12 + .76 * hs(i % fr, i / fr | 0, s + 1); } const r = [0, 0, 0, 0, 0];
    return (u, v) => { u = (u % 1 + 1) % 1 * fr; v = (v % 1 + 1) % 1 * fr; const cx = u | 0, cy = v | 0; let e = 9, f = 9; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const k = (cy + j + fr) % fr * fr + (cx + i + fr) % fr, dx = cx + i + px[k] - u, dy = cy + j + py[k] - v, d = dx * dx + dy * dy; if (d < e) { f = e; e = d; r[2] = k; r[3] = dx; r[4] = dy; } else if (d < f) f = d; } r[0] = Math.sqrt(e); r[1] = Math.sqrt(f); return r; };
  }
  const dk = {}; // h yükseklik, l leke
  function doku(s) {
    if (dk[s]) return dk[s]; const h = new Float32Array(R * R), l = new Float32Array(R * R), n = [4, 8, 16, 32, 64, 128].map((f, i) => degerli(f, 31 * s + i + 3)), b = hucre(s === 2 ? 4 : 5, 91 + s), k = hucre(s === 2 ? 9 : 13, 57 + s), dus = new Float32Array(R * 2);
    if (s === 1) { let y = 0, q = 0; while (y < R) { const u = 12 + hs(q, 7, 3) * 40 | 0, v = hs(q, 9, 3), son = y + u > R - 10 ? R : y + u; for (let i = y; i < son; i++) { const f = (i - y) / (son - y); dus[i] = dus[i + R] = v * .75 + .25 * Math.min(1, f * 7) - .5 * bas(.86, 1, f); } y = son; q++; } }
    for (let y = 0, i = 0; y < R; y++) for (let x = 0; x < R; x++, i++) {
      const n0 = n[0](x, y), n1 = n[1](x, y), n2 = n[2](x, y), n3 = n[3](x, y), n4 = n[4](x, y), n5 = n[5](x, y), w = (n1 - .5) * .09 + (n3 - .5) * .022, w2 = (n2 - .5) * .06 + (n4 - .5) * .014, ince = (n3 - .5) * .22 + (n4 - .5) * .17 + (n5 - .5) * .11;
      if (s === 1) { const yy = (y + (n0 - .5) * 70 + (n2 - .5) * 16 + (n4 - .5) * 5 + R) % R | 0, a = b(x / R + w, (y / R + w2) * 1), c = bas(.03, 0, a[1] - a[0]); h[i] = dus[yy] * .95 + n1 * .5 + ince - c * .3; l[i] = hs(dus[yy] * 1e4 | 0, 2, 5) * .5 + n2 * .3 + n4 * .2; }
      else { const a = b(x / R + w, y / R + w2), t0 = hs(a[2], 3, s) - .5, t1 = hs(a[2], 5, s) - .5, t2 = hs(a[2], 8, s), e = a[1] - a[0]; let v = (a[3] * t0 + a[4] * t1) * (s === 2 ? .8 : 1.5) + t2 * (s === 2 ? .3 : .55); const c = k(x / R + w * 1.3 + .3, y / R + w2 * 1.3 + .7), p0 = hs(c[2], 3, 9) - .5, p1 = hs(c[2], 5, 9) - .5, e2 = c[1] - c[0]; v += (c[3] * p0 + c[4] * p1) * (s === 2 ? .3 : .75) + hs(c[2], 8, 9) * (s === 2 ? .08 : .22);
        const cat = bas(.05, 0, e) * (.35 + .65 * n1) + bas(.05, 0, e2) * .35 * n2; if (s === 2) { h[i] = v * .8 + n1 * .5 + n2 * .16 + (n4 - .5) * .05 - cat * .16; l[i] = sik(cat * 1.5, 0, 1); } else { h[i] = v + n0 * .5 + n1 * .35 + ince - cat * .55; l[i] = n1 * .4 + n2 * .3 + n4 * .3; } }
    }
    const bl = f => { let a = f; for (let k = 0; k < 2; k++) { const q = new Float32Array(R * R); for (let y = 0; y < R; y++) for (let x = 0; x < R; x++) { let t = 0; for (let e = -2; e <= 2; e++) t += k ? a[(y + e & R1) * R + x] : a[y * R + (x + e & R1)]; q[y * R + x] = t / 5; } a = q; } return a; };
    return dk[s] = { h, l, g: bl(bl(h)) };
  }
  let moloz = null, gen = null, akma = null, gen0 = null;
  function yardimci() { if (gen) return; const a = degerli(5, 201), b = degerli(9, 202), c2 = degerli(30, 203), d = degerli(64, 204), e = hucre(17, 205), f = degerli(48, 206), g = degerli(6, 207); gen = new Float32Array(R * R); moloz = new Float32Array(R * R); akma = new Float32Array(R * R); gen0 = new Float32Array(R * R); for (let y = 0, i = 0; y < R; y++) for (let x = 0; x < R; x++, i++) gen0[i] = b(x, y); for (let y = 0, i = 0; y < R; y++) for (let x = 0; x < R; x++, i++) { gen[i] = a(x, y) * .55 + b(x, y) * .45; const q = c2(x, y), k = e(x / R + (q - .5) * .02, y / R + (q - .5) * .02); moloz[i] = Math.sqrt(Math.max(0, 1 - k[0] * k[0] * 2.1)) * bas(0, .12, k[1] - k[0]) * (.6 + .4 * hs(k[2], 1, 1)) + (d(x, y) - .5) * .16; akma[i] = YAK(gen0, x * 2 + (g(x, y) - .5) * 26, y + 40) * .7 + YAK(gen0, x * 6 + g(x, y) * 40, y) * .3; } }
  const YAK = (m, x, y) => { x = (x % R + R) % R; y = (y % R + R) % R; const a = x | 0, b = y | 0, u = x - a, v = y - b, a1 = a + 1 & R1, b1 = (b + 1 & R1) * R, b0 = b * R, p = m[b0 + a] + (m[b0 + a1] - m[b0 + a]) * u, q = m[b1 + a] + (m[b1 + a1] - m[b1 + a]) * u; return p + (q - p) * v; };

  const GEN = (m, x, y) => { x = (x % R + R) % R; y = (y % R + R) % R; const a = Math.round(x), b = Math.round(y), u = x - a, v = y - b, x0 = .5 * (.5 - u) * (.5 - u), x1 = .75 - u * u, x2 = .5 * (.5 + u) * (.5 + u), i0 = a - 1 & R1, i1 = a & R1, i2 = a + 1 & R1, j0 = (b - 1 & R1) * R, j1 = (b & R1) * R, j2 = (b + 1 & R1) * R; // büyütünce iz bırakmayan yumuşak okuma
    return .5 * (.5 - v) * (.5 - v) * (m[j0 + i0] * x0 + m[j0 + i1] * x1 + m[j0 + i2] * x2) + (.75 - v * v) * (m[j1 + i0] * x0 + m[j1 + i1] * x1 + m[j1 + i2] * x2) + .5 * (.5 + v) * (.5 + v) * (m[j2 + i0] * x0 + m[j2 + i1] * x1 + m[j2 + i2] * x2); };
  // ---- parça ----
  const YK = new Float32Array(G * G), DR = new Float32Array(G * G), TZ = new Float32Array(G * G), CR = new Float32Array(G * G), CG = new Float32Array(G * G), CB = new Float32Array(G * G), AL = new Uint8Array(G * G), PR = new Float32Array(G * G);
  const KAT = 10; // kare türü: 0 kaya 1 gevşek 2 sert 3 kar 4 çatlak buz 5 duvar 6 gizli duvar 7 oda içi 8 kapı 9 mühür
  function tur(o, x, y) { const a = x < 0 ? 0 : x >= K.EN ? K.EN - 1 : x; if (y < 0) return 0; if (y >= K.BOY) return -1; const i = K.ix(a, y), t = o.T[i]; if (t === K.HAVA) return y >= K.MAG0 || !K.sonBol() ? 0 : -1; if (a !== x) return 0; return t === K.BOS || t === K.SARK ? (o.F[i] & K.ODA && !(o.F[i] & K.KAZI) ? 7 : 0) : [0, 0, 1, 2, 3, 4, 5, 8, 6, 0, 9, 0][t]; }
  const bos = (o, x, y) => x >= 0 && x < K.EN && y > 0 && y < K.BOY && o.T[K.ix(x, y)] === K.BOS;
  const imza = (o, x, y) => { if (x < 0 || x >= K.EN || y < 0 || y >= K.BOY) return 0; const i = K.ix(x, y); return 1 + o.T[i] * 4 + (o.F[i] & K.KAZI ? 2 : 0); };
  const MAGK = { kar: 0 }, RN = [1, 1, 1]; function renkle(o, y) { // her dağın ve her bölümün kendi tonu; mağara koyu
    const h = K.DAG.renk, q = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), o1 = (q[0] + q[1] + q[2]) / 3, s = hs(o.dag, o.bol, 7) - .5, m = y >= K.MAG0 ? .72 : 1; for (let i = 0; i < 3; i++) RN[i] = (1 + (q[i] / o1 - 1) * .34 + s * [.1, 0, -.1][i] + (hs(o.dag, o.bol, 8) - .5) * .1) * m; }
  const W = new Float32Array(KAT), KA = new Int8Array(144);
  function bol(o, cx, cy, i0, j0, i1, j1, veri) { // parçanın [i0,i1)x[j0,j1) pikselini hesaplar
    yardimci(); renkle(o, cy * B); const X0 = cx * B, Y1 = cy * B + B, a0 = Math.max(0, i0), a1 = i1 + 2 * M, b0 = Math.max(0, j0), b1 = j1 + 2 * M; const en = 12;
    for (let j = 0; j < en; j++) for (let i = 0; i < en; i++) KA[j * en + i] = tur(o, X0 - 4 + i, cy * B - 4 + j);
    for (let j = b0; j < b1; j++) for (let i = a0; i < a1; i++) { const q = j * G + i; DR[q] = 0; TZ[q] = 0; }
    // oyuklar
    for (let y = cy * B - 1; y <= cy * B + B; y++) for (let x = Math.max(0, X0 - 1); x <= Math.min(K.EN - 1, X0 + B); x++) {
      if (y < 1 || y >= K.BOY) continue; const id = K.ix(x, y), t = o.T[id]; if (t !== K.BOS && t !== K.SARK) continue; const kz = o.F[id] & K.KAZI, od = o.F[id] & K.ODA && !kz, tr = K.oyuk(o, x, y), h1 = hs(x, y, 71), h2 = hs(x, y, 72), hx = K.tutX(x, y), hy = K.tutY(x, y);
      const bc = kz ? 0 : hs(x, y, 74), sg = bos(o, x + 1, y), sl = bos(o, x - 1, y), yt = !kz && tr !== K.DERIN && (bc < .42 || tr === K.UFAK), dk2 = !kz && !yt && bc > .84 && tr !== K.DERIN;
      const rx = dk2 ? .17 : yt && tr !== K.UFAK ? .42 + (sg || sl ? .16 : 0) : kz ? .4 : tr === K.DERIN ? .46 : tr === K.UFAK ? .27 : .32 + h1 * .09, ry = dk2 ? .46 : yt && tr !== K.UFAK ? .17 + h2 * .05 : kz ? .37 : tr === K.DERIN ? .37 : tr === K.UFAK ? .14 : .24 + h2 * .07, de = kz ? 1.05 : tr === K.DERIN ? 2.1 : tr === K.UFAK ? 1.1 : 1.6, ac = (h2 - .5) * (yt ? .45 : .7), ca = Math.cos(ac), sa = Math.sin(ac), pu = 1 / Math.max(.18, rx) , od2 = od ? .8 : 1;
      const mx = (x + hx - X0) * P + M, my = (Y1 - y - hy) * P + M, u = P, s0 = hs(x, y, 73) * 400 | 0; const ia = Math.max(a0, mx - u | 0), ib = Math.min(a1, mx + u + 1 | 0), ja = Math.max(b0, my - u | 0), jb = Math.min(b1, my + u + 1 | 0);
      for (let j = ja; j < jb; j++) for (let i = ia; i < ib; i++) { const dx = (i - mx) / P, dy = (j - my) / P, p = (dx * ca + dy * sa) / rx, r = (dy * ca - dx * sa) / ry; const gi = X0 * P + i - M, gj = (K.BOY - Y1) * P + j - M, n = gen[((gj * 3 + s0) & R1) * R + ((gi * 3 + s0) & R1)] - .5, n2 = moloz[((gj + s0) & R1) * R + ((gi + s0) & R1)] - .5; let d = Math.sqrt(p * p + r * r) + n * (kz ? .7 : 1.25) + n2 * (kz ? .3 : .16); if (d > 1.5) continue; const q = j * G + i; let v = bas(1.12, kz ? .5 : .3, d) * de * od2; if (r > 0) v -= bas(1.5, 1.1, d) * bas(.8, 1.1, d) * .22 * sik(r, 0, 1) * (kz ? 0 : 1); if (v > DR[q] || v < 0 && DR[q] <= 0) DR[q] = v; if (kz) { const f = bas(1.3, .8, d); if (f > TZ[q]) TZ[q] = f; } }
    }
    for (let j = b0; j < b1; j++) {
      const wy = Y1 - (j - M + .5) / P, rk = K.rakim(wy), gy = (K.BOY - Y1) * P + j - M;
      for (let i = a0; i < a1; i++) {
        const wx = X0 + (i - M + .5) / P, gx = X0 * P + i - M, q = j * G + i, ti = (gy & R1) * R + (gx & R1), g1 = gen[((gy >> 1) & R1) * R + ((gx >> 1) & R1)], g2 = gen[((gy * 3 >> 1) & R1) * R + ((gx * 3 >> 1) & R1)];
        // bölge geçişi: sınır düz çizgi değil, dalgalı
        const yb = rk + (g1 - .5) * 9, zi = sik(yb / 100 | 0, 0, 11), z = BOLGE[zi], D = doku(z.s), fr = yb - zi * 100; let gec = 0, z2 = z; if (fr < 5 && zi > 0) { z2 = BOLGE[zi - 1]; gec = .5 - fr / 10; } else if (fr > 95 && zi < 11) { z2 = BOLGE[zi + 1]; gec = .5 - (100 - fr) / 10; }
        const gn = GEN(D.g, gx * .23 + 77, gy * .23 + 31), gb = GEN(D.g, gx * .09 + 177, gy * .09 + 231); let h = (D.h[ti] * .5 + gn * 1.9 + gb * 4.6) * z.k, l = D.l[ti] * .55 + g2 * .45, al = 255;
        let t = sik(.12 + l * .95 + (gn - .8) * .2 + (gb - .8) * .25, 0, 1), r = z.b[0] + (z.a[0] - z.b[0]) * t, g = z.b[1] + (z.a[1] - z.b[1]) * t, b = z.b[2] + (z.a[2] - z.b[2]) * t; if (gec) { r += (z2.b[0] + (z2.a[0] - z2.b[0]) * t - r) * gec; g += (z2.b[1] + (z2.a[1] - z2.b[1]) * t - g) * gec; b += (z2.b[2] + (z2.a[2] - z2.b[2]) * t - b) * gec; }
        const ak = akma[((gy >> 1) & R1) * R + ((gx >> 1) & R1)]; { const f = 1 - bas(.5, .78, ak) * .3; r *= f; g *= f; b *= f; } let parlak = z.is * .5;
        if (z.s === 2) { const f = D.l[ti] * .5; r += (225 - r) * f; g += (244 - g) * f; b += (250 - b) * f; parlak = .7; }
        if (z.yos) { const f = bas(.6, .8, g1 * .6 + g2 * .4 + moloz[ti] * .12) * z.yos; r += (82 - r) * f; g += (96 - g) * f; b += (48 - b) * f; const f2 = bas(.7, .82, gen[((gy * 4 + 99) & R1) * R + ((gx * 4 + 55) & R1)]) * z.yos * .8; r += (176 - r) * f2; g += (172 - g) * f2; b += (120 - b) * f2; }
        // kare türleri: sınırları büküp yumuşatarak karıştır
        const w4 = gen[((gy >> 1) + 300 & R1) * R + ((gx >> 1) + 130 & R1)]; let ux = wx + (g2 - .5) * .8 + (g1 - .5) * 1.5 - .5, uy = wy + (gen[((gy * 3 >> 1) + 170 & R1) * R + ((gx * 3 >> 1) + 240 & R1)] - .5) * .8 + (w4 - .5) * 1.5 - .5, sert = false; let ci = Math.floor(ux), cj = Math.floor(uy), p0 = (cj - cy * B + 4) * en + ci - X0 + 4; const k0 = KA[p0], k1 = KA[p0 + 1], k2 = KA[p0 + en], k3 = KA[p0 + en + 1];
        if (k0 | k1 | k2 | k3) {
          let fx = ux - ci, fy = uy - cj; const w0 = (1 - fx) * (1 - fy), w1 = fx * (1 - fy), w2 = (1 - fx) * fy, w3 = fx * fy; W.fill(0); let hv = 0; if (k0 < 0) hv += w0; else W[k0] += w0; if (k1 < 0) hv += w1; else W[k1] += w1; if (k2 < 0) hv += w2; else W[k2] += w2; if (k3 < 0) hv += w3; else W[k3] += w3;
          if (hv > .5) al = 0; else if (hv > 0) h -= bas(.15, .5, hv) * 2.2;
          let w = W[1]; if (w > .3) { const f = bas(.38, .6, w), m = moloz[ti]; h += (m * 1.5 - .4 - D.h[ti] * .3) * f; const e = .5 + m * .5 + g2 * .22; r += (r * e * 1.05 - r) * f; g += (g * e - g) * f; b += (b * e * .95 - b) * f; }
          w = W[2]; if (w > .1) { const f = bas(.38, .52, w + (g2 - .5) * .7 + (D.l[ti] - .5) * .25), n = D.h[(gy * 2 & R1) * R + (gx * 2 & R1)]; h += f * (.8 + n * .45); const v = 34 + n * 26 + g2 * 22; r += (v - r) * f * .9; g += (v * .98 - g) * f * .9; b += (v * 1.08 - b) * f * .9; parlak = Math.max(parlak, f * .6); }
          w = W[4]; if (w > .25) { const f = bas(.36, .56, w), I = doku(2), n = I.l[((gy * 2) & R1) * R + ((gx * 2) & R1)]; h += (I.h[ti] * .9 + .9 - n * .3 - D.h[ti] * .5) * f; r += (132 + n * 116 - r) * f * .9; g += (188 + n * 62 - g) * f * .9; b += (212 + n * 40 - b) * f * .9; parlak = Math.max(parlak, f); }
          w = W[7]; if (w > .2) { const f = bas(.3, .6, w); h -= f * 1.7; r *= 1 - .3 * f; g *= 1 - .3 * f; b *= 1 - .25 * f; }
          if (W[5] + W[6] + W[8] + W[9] > .02) { // düzgün işler bükülmez
            const x = Math.floor(wx), y = Math.floor(wy), k = KA[(y - cy * B + 4) * en + x - X0 + 4];
            if (k === 5 || k === 6) { const sy = wy * 3, sr = Math.floor(sy), sx = wx * 1.6 + (sr % 2 ? .5 : 0) + hs(sr, 1, 4) * .2, su = Math.floor(sx), ex = Math.min(sx - su, 1 - sx + su) / 1.6, ey = Math.min(sy - sr, 1 - sy + sr) / 3, e = Math.min(ex, ey) + (g2 - .5) * .035, v = hs(su, sr, 6); h = gb * 4 + 1.5 + bas(.0, .07, e) * .55 + v * .16 + D.h[ti] * .16; const f = (.74 + v * .36) * (e < .03 ? .6 : 1), y2 = k === 6 ? [186, 150, 112] : [150, 138, 132]; r = y2[0] * f; g = y2[1] * f; b = y2[2] * f; if (k === 6) h -= bas(.03, 0, Math.abs(wx - x - .5 + (g1 - .5) * 1.6)) * .5; }
            else if (k === 8) { const u = (wx - x) * 4, e = Math.min(u - Math.floor(u), 1 - u + Math.floor(u)), ly = wy - y; h = gb * 4 + 1.1 + bas(0, .12, e) * .3 + ak * .2; const f = (.7 + ak * .5) * (e < .05 ? .5 : 1); r = 126 * f; g = 82 * f; b = 50 * f; if (Math.abs(ly - .25) < .05 || Math.abs(ly - .75) < .05) { h += .25; r = 70; g = 70; b = 76; parlak = .6; } }
            else if (k === 9) { const u = wx - x, ly = wy - y, dx = u - .5, dy = ly - .5, a = Math.hypot(dx, dy), e = Math.min(u, 1 - u, ly, 1 - ly); h = gb * 4 + 1.6 + bas(0, .05, e) * .4 + D.h[ti] * .14; r = 96; g = 88; b = 104; const c5 = Math.cos(Math.atan2(dy, dx) * 5) * .07, yz = Math.abs(a - .24 - c5); if (yz < .045 || Math.abs(a - .4) < .018) { h -= .4; r = 214; g = 166; b = 74; parlak = .8; } }
          }
          w = W[3]; if (w > .1) { const f = bas(.34, .56, w + (g1 - .5) * .5 + (g2 - .5) * .5 + (moloz[ti] - .5) * .1), n = g2 * .7 + D.h[(gy >> 1 & R1) * R + (gx >> 1 & R1)] * .22; h += (1.1 + n * .7 + gb * 4 - h) * f; r += (188 - r) * f; g += (197 - g) * f; b += (212 - b) * f; parlak *= 1 - f; sert = f > .6; }
        }
        if (wy < 5) { const f = bas(5, .4, wy); r *= 1 - .25 * f; g *= 1 - .22 * f; b *= 1 - .2 * f; }
        const dr = DR[q], tz = TZ[q]; if (tz > 0) { const f = tz * .5; r += (z.a[0] * 1.12 - r) * f; g += (z.a[1] * 1.12 - g) * f; b += (z.a[2] * 1.12 - b) * f; parlak *= 1 - tz; }
        YK[q] = h - dr * 1.9; CR[q] = r * RN[0]; CG[q] = g * RN[1]; CB[q] = b * RN[2]; AL[q] = al; PR[q] = parlak; if (sert) TZ[q] = -1;
      }
    }
    // ışık: sol üstten, alçak bir güneş
    const d = veri.data; const LX = -.52, LY = -.6, LZ = .61;
    for (let j = j0; j < j1; j++) {
      const wy = Y1 - (j + .5) / P, gy = (K.BOY - Y1) * P + j, kz = wy >= K.MAG0 ? MAGK : BOLGE[sik(K.rakim(wy) / 100 | 0, 0, 11)];
      for (let i = i0; i < i1; i++) {
        const q = (j + M) * G + i + M, e = (j * S + i) * 4; if (!AL[q]) { d[e + 3] = 0; continue; }
        const h = YK[q]; let nx = (YK[q - 1] - YK[q + 1]) * 5.8, ny = (YK[q - G] - YK[q + G]) * 5.8; const n = 1 / Math.sqrt(nx * nx + ny * ny + 1); nx *= n; ny *= n; let isik = nx * LX + ny * LY + n * LZ; isik = isik < 0 ? 0 : isik;
        // düşen gölge ve kuytu karanlığı
        let g = 0; for (let k = 3; k <= 12; k += 3) { const v = YK[q - k * G - (k * .85 | 0)] - h - k * .045; if (v > g) g = v; } const gol = 1 - sik(g * 1.5, 0, .78), dr = DR[q] > 0 ? DR[q] : 0, ku = 1 - sik(dr * .56, 0, .84), dd = DR[q] < 0 ? -DR[q] : 0;
        const kom = (YK[q - 7] + YK[q + 7] + YK[q - 7 * G] + YK[q + 7 * G]) * .25 - h, oy = 1 - sik(kom * .55, -.12, .42);
        let r = CR[q], gg = CG[q], b = CB[q], pr = PR[q];
        if (kz.kar && TZ[q] !== -1 && dr < .3) { const gx = X0 * P + i, ka = bas(.12, .5, -ny + (gen[(gy * 2 & R1) * R + (gx * 2 & R1)] - .62) * 1.5 + kz.kar * .28) * (1 - dr * 2); if (ka > .02) { r += (184 - r) * ka; gg += (193 - gg) * ka; b += (208 - b) * ka; pr *= 1 - ka; } }
        if (dd > 0) { const f = Math.min(1, dd * 2) * .3; r += (236 - r) * f; gg += (228 - gg) * f; b += (212 - b) * f; }
        const ay = isik * 1.32 * gol, or = .34 * ku * oy, kn = ku * oy; let R0 = r * (ay * 1.06 * kn + or * .92), G0 = gg * (ay * kn + or), B0 = b * (ay * .9 * kn + or * 1.2);
        if (pr > 0) { const hz = nx * -.33 + ny * -.38 + n * .87, s = hz > 0 ? Math.pow(hz, 26) * pr * 120 * gol * ku : 0; R0 += s; G0 += s * 1.03; B0 += s * 1.08; }
        d[e] = R0 > 165 ? 165 + (R0 - 165) * .55 : R0; d[e + 1] = G0 > 165 ? 165 + (G0 - 165) * .55 : G0; d[e + 2] = B0 > 165 ? 165 + (B0 - 165) * .58 : B0; d[e + 3] = 255;
      }
    }
  }

  // ---- parça belleği ----
  let sahip = null; const par = new Map(); let say = 0;
  function yap(o, cx, cy) { const e = document.createElement('canvas'); e.width = e.height = S; const c = e.getContext('2d', { willReadFrequently: false }), v = c.createImageData(S, S); bol(o, cx, cy, 0, 0, S, S, v); c.putImageData(v, 0, 0); const im = new Uint8Array((B + 2) ** 2); let k = 0; for (let y = -1; y <= B; y++) for (let x = -1; x <= B; x++) im[k++] = imza(o, cx * B + x, cy * B + y); return { e, c, v, im, son: say }; }
  function yenile(o, p, cx, cy) { let a = 9, b = 9, c = -9, d = -9, k = 0; for (let y = -1; y <= B; y++) for (let x = -1; x <= B; x++, k++) { const q = imza(o, cx * B + x, cy * B + y); if (q !== p.im[k]) { p.im[k] = q; a = Math.min(a, x); c = Math.max(c, x); b = Math.min(b, y); d = Math.max(d, y); } } if (a > c) return false;
    const i0 = Math.max(0, (a - .8) * P | 0), i1 = Math.min(S, (c + 1.8) * P | 0), j0 = Math.max(0, (B - d - 1.8) * P | 0), j1 = Math.min(S, (B - b + .8) * P | 0); if (i1 <= i0 || j1 <= j0) return false; bol(o, cx, cy, i0, j0, i1, j1, p.v); p.c.putImageData(p.v, 0, 0, i0, j0, i1 - i0, j1 - j0); return true; }
  function benzer(cy) { let e = null, u = 1e9; for (const [a, p] of par) { const y = Math.abs(+a.split(',')[1] - cy); if (y < u) { u = y; e = p; } } return e; }
  function onceden(o, x, y, en, boy, ms) { // varılacak yerin parçalarını yoldayken hazırlar
    if (sahip !== o) return; const t0 = performance.now(), a = Math.floor(x / B), b = Math.floor(y / B); for (let R = 0; R < Math.max(en, boy); R++) for (let cy = b - R; cy <= b + R; cy++) for (let cx = a - R; cx <= a + R; cx++) { if (Math.max(Math.abs(cx - a), Math.abs(cy - b)) !== R || Math.abs(cx - a) > en || Math.abs(cy - b) > boy || cy < 0) continue; const an = cx + ',' + cy, p = par.get(an); if (p) p.son = say; else { par.set(an, yap(o, cx, cy)); if (performance.now() - t0 > ms) return; } }
  }
  function ciz(c, o, ox, oy, ts, W, H, hizli) { // hizli: ipte kayarken eksik parça yerine benzeri çizilir
    let hepsi = false; // görünen parçaları çizer; kare başına az sayıda yeni parça hesaplar
    if (sahip !== o) { sahip = o; par.clear(); hepsi = true; } say++; const u = ts * B, cx0 = Math.floor(-ox / u), cx1 = Math.floor((W - ox) / u), cy0 = Math.max(0, Math.floor((oy - H) / u)), cy1 = Math.min(Math.ceil(K.BOY / B) - 1, Math.floor(oy / u)); const t0 = performance.now(); let is = 0; c.imageSmoothingEnabled = true; const dp = c.getTransform().a || 1, yu = v => Math.round(v * dp) / dp; // kenarlar tam cihaz pikseline oturur, komşu parçalar kaymaz
    for (let cy = cy0; cy <= cy1; cy++) for (let cx = cx0; cx <= cx1; cx++) { const an = cx + ',' + cy; let p = par.get(an); if (!p && hizli && performance.now() - t0 > 5) { p = benzer(cy); if (!p) continue; }
      else if (!p) { par.set(an, p = yap(o, cx, cy)); is++; } else if (hepsi || performance.now() - t0 < 10) { if (yenile(o, p, cx, cy)) is++; } p.son = say; const x = yu(ox + cx * u), y = yu(oy - (cy + 1) * u); c.drawImage(p.e, x, y, yu(ox + (cx + 1) * u) - x, yu(oy - cy * u) - y); }
    // boş kalan karelerde bir sonraki komşu önceden hazırlanır
    if (!is) dis: for (const [a, b, d, e] of [[cx0, cx1, cy1 + 1, cy1 + 1], [cx0 - 1, cx1 + 1, cy0, cy1], [cx0, cx1, cy0 - 1, cy0 - 1]]) for (let cy = d; cy <= e; cy++) for (let cx = a; cx <= b; cx++) { if (cy < 0 || cy * B >= K.BOY) continue; const an = cx + ',' + cy; if (!par.has(an)) { par.set(an, yap(o, cx, cy)); if (performance.now() - t0 > 4) break dis; } }
    if (par.size > 260) { const l = [...par].sort((a, b) => a[1].son - b[1].son); for (let i = 0; i < l.length - 200; i++) par.delete(l[i][0]); }
  }
  // küçük, kendi başına kullanılan gri dokular (bina, giysi, taş): saydam siyah ve beyaz
  const gri = {};
  function desen(ad) {
    if (gri[ad]) return gri[ad]; const n = 256, e = document.createElement('canvas'); e.width = e.height = n; const c = e.getContext('2d'), v = c.createImageData(n, n), h = new Float32Array(n * n); yardimci(); const D = doku(0);
    for (let y = 0, i = 0; y < n; y++) for (let x = 0; x < n; x++, i++) { const g = gen[(y * 2 & R1) * R + (x * 2 & R1)], d = degis(x, y);
      if (ad === 'ahsap') { const k = 32, b = y / k | 0, f = y % k; h[i] = Math.min(1, Math.min(f, k - f) / 3) * 1.1 + hs(b, 1, 1) * .5 + d * .9; } else if (ad === 'dikme') { const k = 32, b = x / k | 0, f = x % k; h[i] = Math.min(1, Math.min(f, k - f) / 3) * 1.1 + hs(b, 1, 1) * .5 + degis(y, x) * .9; }
      else if (ad === 'tas') { const s = y / 32 | 0, sx = x + (s % 2) * 32, f = sx % 64, k = y % 32, q = Math.min(f, 64 - f, k, 32 - k) + (g - .5) * 7; h[i] = Math.min(1, Math.max(0, q / 5)) * 1.5 + hs(sx % 256 >> 6, s, 3) * .6 + D.h[y * 2 * R + x * 2] * .5; }
      else if (ad === 'kiremit') { const s = y / 32 | 0, f = ((x + (s % 2) * 16) % 32) / 32, k = (y % 32) / 32; h[i] = Math.sin(f * Math.PI) * 1.1 + k * 1.6 + hs((x + (s % 2) * 16) % 256 >> 5, s, 4) * .5 + g * .4; }
      else if (ad === 'kaya') h[i] = D.h[y * 2 * R + x * 2] * 1.6; else h[i] = g * 1.2 + ((x ^ y) & 3) * .05; }
    function degis(x, y) { return akma[(x * 2 & R1) * R + (y * 2 & R1)]; }
    for (let y = 0, i = 0; y < n; y++) for (let x = 0; x < n; x++, i++) { const a = h[y * n + (x + n - 1) % n], b = h[y * n + (x + 1) % n], p = h[(y + n - 1) % n * n + x], q = h[(y + 1) % n * n + x], s = sik(((b - a) * .55 + (q - p) * .65) * .5, -1, 1), e4 = i * 4; if (s > 0) { v.data[e4] = v.data[e4 + 1] = v.data[e4 + 2] = 255; v.data[e4 + 3] = s * 105; } else { v.data[e4] = 14; v.data[e4 + 1] = 10; v.data[e4 + 2] = 14; v.data[e4 + 3] = -s * 190; } }
    c.putImageData(v, 0, 0); return gri[ad] = e;
  }
  return { ciz, onceden, desen, BOLGE, P, hs, bas, isit: () => { yardimci(); doku(0); doku(1); doku(2); }, sifirla: () => { sahip = null; } };
})();
