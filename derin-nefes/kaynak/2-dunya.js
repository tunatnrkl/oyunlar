// Dünya: tek tohumdan kurulur, her oyuncuda aynıdır. Kayıtta yalnızca kırılan kareler tutulur.
function rastgele(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function karma(x, y, s) { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 974711) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; }
function gurultu(x, y, s) {
  const xi = Math.floor(x), yi = Math.floor(y); let u = x - xi, v = y - yi; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
  const a = karma(xi, yi, s), b = karma(xi + 1, yi, s), c = karma(xi, yi + 1, s), d = karma(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const kat = (x, y, s) => gurultu(x, y, s) * .55 + gurultu(x * 2.1, y * 2.1, s + 7) * .3 + gurultu(x * 4.3, y * 4.3, s + 13) * .15;
const kis = (a, b, v) => v < a ? a : v > b ? b : v;
const yumus = (a, b, v) => { v = kis(0, 1, (v - a) / (b - a)); return v * v * (3 - 2 * v); };

function rampaY(x) { return x < -1 ? -1 : x < 6 ? -1 + (x + 1) * .5 : 2.5 + (x - 6) * .9; }

const M = { SU: 0, TAS: 1, SERT: 2, ANA: 3, KAPI: 4, CATLAK: 5 };

function dunyaKur() {
  const D = { yog: new Uint8Array(GW * GH), mal: new Uint8Array(GW * GH), dugum: [], ozel: [], canli: [], sus: [], delik: [], istasyon: [], arena: [], cep: [], baca: [] };
  const R = rastgele(20417), { yog, mal } = D;
  const I = (x, y) => y * GW + x;
  // bölgelerin boşluk oranı ve biçimi
  const B = [[.0, .1, .1], [.465, .13, .07], [.465, .11, .10], [.50, .07, .12], [.43, .12, .12], [.49, .07, .08], [.475, .06, .13], [.49, .16, .06], [.505, .06, .10], [.47, .09, .07]];
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
    const z = bolgeNo(y), b = B[z];
    let v;                                        // >0 taş
    if (z === 0) {
      const dip = Math.min(rampaY(x), 8 + (x - 8) * .55 + kat(x * .09, 3, 5) * 13 - 4);
      v = (y + .5 - (x < 9 ? rampaY(x + .5) : dip)) * .5;
      if (x > 9 && y > 8) v = Math.min(v, (kat(x * .11, y * .12, 21) - .49) * 9);
      if (x > 14 && y > 6) v = Math.max(v, (kat(x * .14, y * .1, 77) - .6) * 9);
    } else {
      v = (kat(x * b[1], y * b[2], 31 + z) - b[0]) * 9;
      if (z === 9) v = Math.max(v, 0) + (Math.abs(x - 36 - Math.sin(y * .06) * 9) - 13) * .35;
      if (z === 7) v += (gurultu(x * .22, y * .02, 91) - .62) * 5;
    }
    if (x > 9 || y > 12) { const k = Math.min(x - 2, GW - 3 - x); if (k < 4) v += (4 - k) * .7; }
    yog[I(x, y)] = kis(0, 255, 128 + v * 130); mal[I(x, y)] = M.TAS;
    if (x < 1 && y > 0 || x > GW - 2 || y > SON_DIP + 6) { yog[I(x, y)] = 255; mal[I(x, y)] = M.ANA; }
  }
  const oy = (cx, cy, rx, ry, g) => {             // yumuşak kenarlı boşluk aç
    for (let y = Math.max(1, Math.floor(cy - ry - 2)); y <= Math.min(GH - 2, cy + ry + 2); y++) for (let x = Math.max(2, Math.floor(cx - rx - 2)); x <= Math.min(GW - 3, cx + rx + 2); x++) {
      const dx = (x + .5 - cx) / rx, dy = (y + .5 - cy) / ry, d = Math.sqrt(dx * dx + dy * dy);
      const n = (gurultu(x * .5, y * .5, 55) - .5) * (g ?? .35);
      const v = kis(0, 255, 128 + (d - 1 + n) * Math.min(rx, ry) * 150);
      if (v < yog[I(x, y)]) yog[I(x, y)] = v;
    }
  };
  const solucan = (x0, y0, x1, y1, r, s) => {
    let x = x0, y = y0, n = 0, a = Math.atan2(y1 - y0, x1 - x0);
    while (Math.hypot(x1 - x, y1 - y) > r && n++ < 400) {
      const h = Math.atan2(y1 - y, x1 - x) + (gurultu(n * .11, s, 3) - .5) * 2.6;
      a += Math.atan2(Math.sin(h - a), Math.cos(h - a)) * .5;
      x = kis(6, GW - 7, x + Math.cos(a) * .8); y += Math.sin(a) * .8;
      if (y < 9) y = 9;
      oy(x, y, r * (.85 + gurultu(n * .2, s, 9) * .4), r * (.85 + gurultu(n * .2, s, 10) * .4));
    }
  };
  // ana yol
  const dx = [30, 44, 20, 50, 24, 48, 18, 46, 28, 38, 36];
  D.delik = dx;
  for (let z = 0; z < 10; z++) {
    const y0 = z ? BOLGE[z].y + 3 : 14, y1 = BOLGE[z].alt - 4;
    const mx = z % 2 ? 14 + R() * 12 : GW - 26 + R() * 12, my = (y0 + y1) / 2;
    solucan(dx[z], y0, mx, my, 2.1, z * 3 + 1); solucan(mx, my, dx[z + 1], y1, 2.1, z * 3 + 2);
    for (let k = 0; k < 5; k++) solucan(8 + R() * (GW - 16), y0 + 4 + R() * (y1 - y0 - 8), z % 2 ? 10 + R() * 50 : 10 + R() * 50, y0 + 4 + R() * (y1 - y0 - 10), 1 + R() * .8, z * 17 + k + 40);
  }
  // bölge tavanları ve kapılar
  for (let b = 1; b < 10; b++) {
    const yb = BOLGE[b].y;
    for (let x = 0; x < GW; x++) {
      const e = Math.round((gurultu(x * .13, b, 71) - .5) * 8 * yumus(3, 9, Math.abs(x - dx[b])));
      for (let y = yb - 2 + e; y <= yb + 1 + e; y++) { yog[I(x, y)] = 255; mal[I(x, y)] = M.ANA; }
    }
    const kapi = b % 2 === 0;
    if (kapi) { oy(dx[b], yb - 11, 10.5, 6.5, .2); D.arena.push({ x: dx[b], y: yb - 11, rx: 10, ry: 6.2, b }); }
    for (let y = yb - 5; y <= yb + 5; y++) for (let x = dx[b] - 3; x <= dx[b] + 3; x++) {
      const u = Math.abs(x + .5 - dx[b] - .5); if (u > 2.6) continue;
      yog[I(x, y)] = u < 1.7 ? 0 : 150; if (u < 1.7 && Math.abs(y - yb) <= 1) { yog[I(x, y)] = 255; mal[I(x, y)] = kapi ? M.KAPI : M.SERT; }
    }
    oy(dx[b] + .5, yb + 7, 4, 3); if (!kapi) oy(dx[b] + .5, yb - 6, 4, 2.6);
    D.istasyon[b] = { x: dx[b] + .5, y: yb + 7, z: b };
  }
  // son oda
  const ax = 36; oy(ax, 606, 13, 9, .15); D.arena.push({ x: ax, y: 606, rx: 12.5, ry: 8.6, b: 10 });
  oy(ax, 630, 15, 8, .15);
  for (let x = 0; x < GW; x++) for (let y = 617; y <= 620; y++) { yog[I(x, y)] = 255; mal[I(x, y)] = Math.abs(x - ax) < 2 ? M.KAPI : M.ANA; }
  for (let y = 612; y <= 624; y++) for (let x = ax - 2; x < ax + 2; x++) if (y < 617 || y > 620) yog[I(x, y)] = 0;
  D.zincir = [{ x: ax - 9, y: 634 }, { x: ax, y: 636 }, { x: ax + 9, y: 634 }];
  for (const c of D.zincir) oy(c.x, c.y - 1.5, 2.2, 2);
  // güneş alan ilk iniş yolu
  oy(16, 5, 5, 4); solucan(12, 5, 24, 16, 2.4, 99); solucan(24, 16, dx[1], 29, 2.2, 98);

  // suda asılı duran taş kırıntılarını temizle
  { const g = new Uint8Array(GW * GH); for (let i = 0; i < GW * GH; i++) { if (g[i] || yog[i] < 60) continue; const l = [i]; let sert = 0; g[i] = 1; for (let q = 0; q < l.length; q++) { const k = l[q]; if (mal[k] !== M.TAS) sert = 1; for (const o of [1, -1, GW, -GW]) { const j = k + o; if (j >= 0 && j < GW * GH && !g[j] && yog[j] >= 60) { g[j] = 1; l.push(j); } } } if (!sert && l.length < 34) for (const k of l) yog[k] = 0; } }

  // ulaşılabilir su (sert tabaka ve kapı geçilir sayılır)
  const er = new Uint8Array(GW * GH), kuy = [];
  const gec = i => yog[i] < 118 || mal[i] === M.SERT || mal[i] === M.KAPI;
  for (let x = 8; x < GW - 3; x++) if (gec(I(x, 1))) { er[I(x, 1)] = 1; kuy.push(I(x, 1)); }
  for (let q = 0; q < kuy.length; q++) { const i = kuy[q], x = i % GW, y = i / GW | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + a, ny = y + b; if (nx < 1 || ny < 1 || nx >= GW - 1 || ny >= GH - 1) continue; const j = I(nx, ny); if (!er[j] && gec(j)) { er[j] = 1; kuy.push(j); } } }
  D.er = er;

  // gizli oyuklar: her bölgede bir tane, çatlak duvarın ardında batık kalıntısı
  D.gizli = [];
  for (let z = 0; z < 10; z++) {
    let en = null, enp = -1e9;
    for (let k = 0; k < 1500; k++) {
      const x = 9 + (R() * (GW - 18) | 0), y = BOLGE[z].y + 11 + (R() * (BOLGE[z].alt - BOLGE[z].y - (z === 9 ? 55 : 24)) | 0);
      let bos = 0, top = 0; for (let a = -5; a <= 5; a++) for (let b = -4; b <= 4; b++) { top++; if (er[I(x + a, y + b)]) bos++; }
      let ym = 99, ya = 0; for (let t = 0; t < 32; t++) { const c = t / 32 * 6.2832; for (let r = 4; r < 13; r++) { const px = x + Math.cos(c) * r | 0, py = y + Math.sin(c) * r | 0; if (px < 4 || px > GW - 5) break; if (er[I(px, py)]) { if (r < ym) { ym = r; ya = c; } break; } } }
      const p = -bos * 3 - Math.abs(ym - 6.5) * 6; if (p > enp && ym < 13) { enp = p; en = [x, y, ym, ya]; }
    }
    const [x, y, r, a] = en;
    // oyuğu çevreden ayır, sonra içini aç
    for (let b = -5; b <= 5; b++) for (let c = -6; c <= 6; c++) { const d = Math.hypot(c / 1.15, b); if (d < 4.6 && !D.arena.some(q => Math.hypot(q.x - x - c, q.y - y - b) < 12)) { const j = I(kis(1, GW - 2, x + c), y + b); if (mal[j] === M.TAS) { yog[j] = Math.max(yog[j], 235); er[j] = 0; } } }
    oy(x, y, 3.3, 2.5, .2);
    for (let t = 2.6; t < r + 1.2; t += .4) { const px = x + Math.cos(a) * t, py = y + Math.sin(a) * t; for (const [u, v] of [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1]]) { const j = I(kis(2, GW - 3, Math.floor(px) + u), Math.floor(py) + v); if (mal[j] === M.TAS && yog[j] > 110) mal[j] = M.CATLAK; } }
    D.gizli.push({ x, y, z, ag: { x: x + Math.cos(a) * (r + .5), y: y + Math.sin(a) * (r + .5) } });
  }

  // yüzey noktaları
  const f = (x, y) => yogAt(D, x, y);
  const yer = Array.from({ length: 10 }, () => ({ taban: [], tavan: [], duvar: [] }));
  for (let y = 6; y < SON_DIP; y++) for (let x = 5; x < GW - 4; x++) {
    if (!er[I(x, y)] || yog[I(x, y)] > 90 || mal[I(x, y)] > 1) continue;
    const z = bolgeNo(y); if (D.arena.some(a => Math.abs(a.x - x) < a.rx && Math.abs(a.y - y) < a.ry)) continue;
    if (yog[I(x, y + 1)] > 140 && mal[I(x, y + 1)] < 4) yer[z].taban.push([x + .5, y + .5]);
    else if (yog[I(x, y - 1)] > 140 && y > 12) yer[z].tavan.push([x + .5, y + .5]);
    else if (yog[I(x + 1, y)] > 140 || yog[I(x - 1, y)] > 140) yer[z].duvar.push([x + .5, y + .5]);
  }
  const yapis = (x, y) => {                      // noktayı en yakın taş yüzeyine oturt, açıyı ver
    let gx = f(x + .4, y) - f(x - .4, y), gy = f(x, y + .4) - f(x, y - .4), l = Math.hypot(gx, gy) || 1; gx /= l; gy /= l;
    let n = 0; while (f(x, y) < .5 && n++ < 30) { x += gx * .06; y += gy * .06; }
    return { x, y, a: Math.atan2(-gx, gy) };     // a: 0 = tabana oturur
  };
  const dolu = []; const uzak = (x, y, r) => !dolu.some(d => Math.abs(d[1] - y) < r && Math.hypot(d[0] - x, d[1] - y) < r);
  const cek = (l, r) => { for (let k = 0; k < 90 && l.length; k++) { const p = l[R() * l.length | 0]; if (uzak(p[0], p[1], r)) { dolu.push(p); return p; } } return null; };

  // özel buluntular
  for (let z = 0; z < 10; z++) {
    const g = D.gizli[z], ys = yer[z];
    D.ozel.push({ tur: 'sayfa', no: z * 2 + 1, x: g.x - 1.4, y: g.y + 1.2, z, gizli: 1 });
    const alt = ys.taban.filter(p => p[1] < BOLGE[z].y + (z ? 26 : 22));
    const p = cek(z ? alt : ys.taban.filter(p => p[0] < 34 && p[1] > 8 && p[1] < 20), 5) || cek(ys.taban, 3); D.ozel.push({ tur: 'sayfa', no: z * 2, x: p[0], y: p[1] + .1, z });
    if (z >= 1 && z <= 8) for (let k = 0; k < 3; k++) { const q = cek(ys.taban, 9) || cek(ys.taban, 4), n = (z - 1) * 3 + k; D.ozel.push({ tur: 'kemik', no: (n % 6) * 4 + (n / 6 | 0), x: q[0], y: q[1] + .15, z }); }
  }
  DALGIC.forEach((d, i) => { const l = yer[d.z].taban.filter(p => p[1] > BOLGE[d.z].y + 14 && p[1] < BOLGE[d.z].y + 40); const p = cek(l, 8) || cek(yer[d.z].taban, 4); D.ozel.push({ tur: 'dalgic', no: i, x: p[0], y: p[1], z: d.z }); });
  // hava cepleri
  for (let z = 2; z < 10; z++) for (let k = 0; k < (z === 4 ? 6 : 2); k++) { const p = cek(yer[z].tavan, 12); if (p) { const q = yapis(p[0], p[1]); D.cep.push({ x: q.x, y: q.y, no: D.cep.length }); } }
  for (const a of D.arena) { D.cep.push({ x: a.x - a.rx * .7, y: a.y - a.ry * .45, no: D.cep.length, arena: 1 }); }
  // canlılar
  const koy = (tur, z, n, l, r) => { for (let k = 0; k < n; k++) { const p = cek(l, r); if (p) D.canli.push({ tur, x: p[0], y: p[1], z, no: D.canli.length }); } };
  const acik = z => { const l = []; for (let y = BOLGE[z].y + 5; y < BOLGE[z].alt - 5; y++) for (let x = 5; x < GW - 5; x++) { let t = 1; for (const [a, b] of [[0, 0], [3, 0], [-3, 0], [0, 3], [0, -3], [2, 2], [-2, -2]]) if (yog[I(x + a, y + b)] > 90 || !er[I(x + a, y + b)]) { t = 0; break; } if (t && !D.arena.some(a => Math.hypot(a.x - x, a.y - y) < 14) && Math.abs(x - dx[z]) + Math.abs(y - BOLGE[z].y - 7) > 12) l.push([x + .5, y + .5]); } return l; };
  D.acik = []; for (let z = 0; z < 10; z++) D.acik[z] = acik(z);
  koy('deniza', 1, 7, D.acik[1], 5); koy('deniza', 2, 6, D.acik[2], 5); koy('deniza', 4, 6, D.acik[4], 5); koy('deniza', 3, 3, D.acik[3], 5);
  koy('kestane', 2, 16, yer[2].taban, 2); koy('kestane', 4, 7, yer[4].taban, 3); koy('kestane', 3, 6, yer[3].taban, 3);
  koy('kopek', 3, 4, D.acik[3], 11); koy('kopek', 6, 3, D.acik[6], 11); koy('mor', 5, 9, D.acik[5], 6); koy('mor', 9, 7, D.acik[9], 7); koy('mor', 7, 2, D.acik[7], 7);
  koy('derink', 8, 5, D.acik[8], 12); koy('derink', 9, 3, D.acik[9], 12);
  for (const c of D.canli) if (c.tur === 'kestane') Object.assign(c, yapis(c.x, c.y));
  for (let k = 0; k < 16; k++) { const p = cek(yer[7].taban, 5); if (p) { const q = yapis(p[0], p[1]); let y = q.y - .5, n = 0; while (n < 7 && f(q.x, y) < .5) { y -= .5; n += .5; } D.baca.push({ x: q.x, y: q.y, h: Math.max(2, n), faz: R() * 6, no: k }); } }
  // değerliler
  for (let z = 0; z < 10; z++) {
    const tur = DEGERLI.filter(d => d.b[z]), top = tur.reduce((t, d) => t + d.b[z], 0), h = BOLGE[z].alt - BOLGE[z].y;
    const adet = Math.round(h * [2.2, 2.1, 1.7, 1.4, 1.35, 1.35, 1.5, 1.4, 1.2, 1][z]);
    for (let k = 0; k < adet; k++) {
      let r = R() * top, d; for (d of tur) { r -= d.b[z]; if (r <= 0) break; }
      const l = d.s === 0 || d.id === 'inci' || d.id === 'parca' ? yer[z].taban : R() < .45 ? yer[z].duvar : R() < .6 ? yer[z].taban : yer[z].tavan;
      const p = cek(l.length ? l : yer[z].taban, z < 2 ? 1.5 : 2); if (!p) continue;
      const q = yapis(p[0], p[1]); D.dugum.push({ no: D.dugum.length, t: DNO[d.id], x: q.x, y: q.y, a: q.a, z });
    }
    const g = D.gizli[z], iyi = tur.slice(-2);
    for (let k = 0; k < 4; k++) { const q = yapis(g.x - 1.8 + k * 1.2 + .3, g.y + (k % 2 ? -.6 : .6)); D.dugum.push({ no: D.dugum.length, t: DNO[iyi[k % iyi.length].id], x: q.x, y: q.y, a: q.a, z, gizli: 1 }); }
  }
  // ilk dalışta boş dönülmesin: yamacın üstünde kolay birkaç parça
  for (const [x, t] of [[7.6, 'kabuk'], [9.6, 'kabuk'], [11.4, 'kabuk'], [13.2, 'inci'], [15.2, 'kabuk'], [17.4, 'inci'], [19.5, 'kabuk']]) { let y = 1; while (y < 24 && f(x, y) < .5) y += .1; if (y < 24 && !D.dugum.some(d => Math.hypot(d.x - x, d.y - y) < 1.2)) { const q = yapis(x, y - .1); D.dugum.push({ no: D.dugum.length, t: DNO[t], x: q.x, y: q.y, a: q.a, z: 0 }); } }
  // süs: bölge başına yüzeye serpilir (çizim için)
  for (let z = 0; z < 10; z++) {
    const s = yer[z], n = [70, 120, 210, 95, 60, 110, 70, 80, 90, 80][z];
    for (let k = 0; k < n; k++) { const tv = R(), l = tv < .72 ? s.taban : tv < .86 ? s.duvar : s.tavan; if (!l.length) continue; const p = l[R() * l.length | 0], q = yapis(p[0], p[1]); D.sus.push({ x: q.x, y: q.y, a: q.a, z, r: R(), r2: R(), b: .7 + R() * .8, yer: tv < .72 ? 0 : tv < .86 ? 1 : 2 }); }
  }
  // yosun: bölge 2'de yavaşlatır
  D.yosun = []; const sl = yer[1].taban; for (let k = 0; k < 85; k++) { const p = sl[R() * sl.length | 0], q = yapis(p[0], p[1]); let h = 1; while (h < 11 && f(q.x, q.y - h) < .4) h++; if (h > 2) D.yosun.push({ x: q.x, y: q.y + .2, h: h * (.6 + R() * .4), r: R() }); }
  D.sus.sort((a, b) => a.y - b.y); D.yosun.sort((a, b) => a.y - b.y);
  return D;
}
// yoğunluk: kare ortaları arası yumuşak geçiş; .5 üstü taş. Köşe takılması bu yüzden yoktur.
function yogAt(D, x, y) {
  if (x < 0) return y > -1 ? 1 : 0;
  if (y < 0) { const r = rampaY(x); return y > r ? 1 : 0; }
  x -= .5; y -= .5; if (y < 0) y = 0; if (x < 0) x = 0; if (x > GW - 1.001) x = GW - 1.001; if (y > GH - 1.001) y = GH - 1.001;
  const xi = x | 0, yi = y | 0, u = x - xi, v = y - yi, i = yi * GW + xi, g = D.yog;
  return ((g[i] * (1 - u) + g[i + 1] * u) * (1 - v) + (g[i + GW] * (1 - u) + g[i + GW + 1] * u) * v) / 255;
}
// yüzeye (ve açık istasyonlara) yol uzaklığı, metre
function uzaklik(D, kaynaklar, cik) {
  const U = cik || new Float32Array(GW * GH); U.fill(1e9);
  const kova = []; const it = (i, d) => { if (d < U[i]) { U[i] = d; const k = d * 2 | 0; (kova[k] || (kova[k] = [])).push(i); } };
  for (const k of kaynaklar) it(k, 0);
  const K = [[1, 1], [-1, 1], [GW, 1], [-GW, 1], [GW + 1, 1.42], [GW - 1, 1.42], [-GW + 1, 1.42], [-GW - 1, 1.42]];
  for (let k = 0; k < kova.length; k++) { const l = kova[k]; if (!l) continue; for (let q = 0; q < l.length; q++) { const i = l[q], d = U[i]; if ((d * 2 | 0) !== k) continue; const x = i % GW; if (x < 1 || x > GW - 2) continue; for (const [o, c] of K) { const j = i + o; if (j < 0 || j >= U.length || D.yog[j] > 127) continue; let e = c; if (c > 1) { const p = D.yog[i + (o > 0 ? GW : -GW)] > 118, q = D.yog[j + (o > 0 ? -GW : GW)] > 118; if (p && q) { if ((D.yog[i] + D.yog[j] + D.yog[i + (o > 0 ? GW : -GW)] + D.yog[j + (o > 0 ? -GW : GW)]) / 4 > 104) continue; e = 5; } else if (p || q) e = 2.2; } if (D.yog[j] > 100) e *= 2.5; it(j, d + e); } } kova[k] = null; }
  return U;
}
function yuzeyKaynak(D) { const l = []; for (let x = 3; x < GW - 2; x++) if (D.yog[x + GW] < 118) l.push(x + GW, x); return l; }
