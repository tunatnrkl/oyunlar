/* ---- çizim ---- */
const $ = s => document.querySelector(s), sahne = $('#sahne'), tuval = $('canvas'), x = tuval.getContext('2d');
const sakin = matchMedia('(prefers-reduced-motion:reduce)').matches;
const YAZI = "'Barlow Condensed',system-ui,sans-serif";
// termal renkler: hazır sınırında bilerek sıçrar
const DURAK = [[0, 43, 29, 120], [.25, 106, 34, 150], [.499, 172, 42, 128], [.5, 255, 84, 52], [.72, 255, 152, 30], [.92, 255, 222, 80], [1, 255, 252, 226]];
const RENK = Array.from({ length: 101 }, (_, k) => {
  const v = k / 100; let i = 1; while (i < DURAK.length - 1 && DURAK[i][0] < v) i++;
  const a = DURAK[i - 1], b = DURAK[i], p = Math.max(0, Math.min(1, (v - a[0]) / (b[0] - a[0])));
  return 'rgb(' + [1, 2, 3].map(j => Math.round(a[j] + (b[j] - a[j]) * p)) + ')';
});
const renk = v => RENK[Math.max(0, Math.min(100, Math.floor(v * 100 + .001)))];
let W, H, tx, ty, hx, hucre, saat = 0, sarsinti = 0, parla = 0, bozuk = true;
const gor = Array.from({ length: CONFIG.sutun * CONFIG.satir }, () => ({ zip: 0, don: 0, gec: 0, eski: 0 }));
let parca = [], yazi = [], halka = [];

function olc() {
  const s = sahne.getBoundingClientRect(), e = $('#ekran').getBoundingClientRect(), d = Math.min(3, devicePixelRatio || 1);
  W = s.width; H = s.height; tuval.width = W * d; tuval.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
  hucre = Math.min((e.width - 14) / CONFIG.sutun, (e.height - 14) / CONFIG.satir);
  tx = e.left - s.left + (e.width - hucre * CONFIG.sutun) / 2; ty = e.top - s.top + (e.height - hucre * CONFIG.satir) / 2;
}
const mx = i => tx + (i % CONFIG.sutun + .5) * hucre, my = i => ty + ((i / CONFIG.sutun | 0) + .5) * hucre;
function kutu(a, b, w, r) { x.beginPath(); if (x.roundRect) x.roundRect(a - w / 2, b - w / 2, w, w, r); else x.rect(a - w / 2, b - w / 2, w, w); }
function metin(s, a, b, p, dolgu, kenar) {
  x.font = `800 ${p}px ${YAZI}`; x.textAlign = 'center'; x.textBaseline = 'middle';
  if (kenar) { x.lineJoin = 'round'; x.lineWidth = p * .22; x.strokeStyle = kenar; x.strokeText(s, a, b); }
  x.fillStyle = dolgu; x.fillText(s, a, b);
}
function sac(i, n, hiz, r) {
  if (sakin) n = Math.min(n, 3);
  for (let k = 0; k < n && parca.length < 320; k++) {
    const a = Math.random() * 6.28, v = hiz * (.4 + Math.random());
    parca.push({ x: mx(i), y: my(i), vx: Math.cos(a) * v, vy: Math.sin(a) * v - hiz * .3, o: 0, om: .45 + Math.random() * .4, r: hucre * (.04 + Math.random() * .07), c: r });
  }
}
function para(i, n) { // satlar puana uçar
  for (let k = 0; k < n && parca.length < 320; k++) parca.push({ x: mx(i) + (Math.random() - .5) * hucre * .5, y: my(i), hedef: 1, bx: mx(i), by: my(i), o: -Math.random() * .18, om: .5, r: hucre * .1, c: '#ffe45c' });
}
function yaz(s, a, b, p, c, om) { yazi.push({ s, x: Math.max(tx + p, Math.min(W - tx - p, a)), y: b, p, c: c || '#fff', o: 0, om: om || 1 }); }
function sars(g) { if (!sakin) sarsinti = Math.max(sarsinti, g); }

function makine(g, i, dt) {
  const c = g.h[i], v = gor[i], a = mx(i), b = my(i), kor = i === g.kor, hazir = hazirMi(g, i), secili = g.yol.includes(i);
  if (v.gec > 0) v.gec -= dt; v.zip = Math.max(0, v.zip - dt * 4);
  const isi = v.gec > 0 ? v.eski : c.isi; // patlama dalgası gelene dek eski hâli görünür
  v.don += dt * (c.yanik ? 0 : .6 + isi * isi * 16);
  if (c.yanik) {
    kutu(a, b, hucre * .84, hucre * .16); x.fillStyle = '#0b0620'; x.fill();
    x.strokeStyle = '#6d6480'; x.lineWidth = hucre * .035; x.stroke();
    x.lineCap = 'round'; x.lineWidth = hucre * .08; const q = hucre * .16; x.beginPath(); x.moveTo(a - q, b - q); x.lineTo(a + q, b + q); x.moveTo(a + q, b - q); x.lineTo(a - q, b + q); x.stroke();
    const t = (saat * .5 + i * .37) % 1; x.globalAlpha = .3 * (1 - t); x.fillStyle = '#b8afc9'; x.beginPath(); x.arc(a + Math.sin(t * 5 + i) * 5, b - hucre * (.2 + t * .5), hucre * (.08 + t * .12), 0, 7); x.fill(); x.globalAlpha = 1;
    return;
  }
  const tehlike = Math.max(0, (isi - .8) / .2), tit = tehlike && !sakin ? tehlike * hucre * .035 : 0;
  const px = a + (Math.random() - .5) * tit * 2, py = b + (Math.random() - .5) * tit * 2;
  const w = hucre * ((isi >= CONFIG.hazir ? .9 : .78) + v.zip * .12 + (secili ? .05 : 0));
  kutu(px, py + hucre * .035, w, hucre * .18); x.fillStyle = '#0a0424'; x.fill();
  kutu(px, py, w, hucre * .18); x.fillStyle = renk(isi); x.fill();
  if (!kor) {
    // soğutucu fan
    x.fillStyle = isi >= CONFIG.hazir ? '#3a0d2e44' : '#0a042466'; x.beginPath(); x.arc(px, py, w * .4, 0, 7); x.fill();
    x.fillStyle = isi >= CONFIG.hazir ? '#fff7' : '#fff2';
    for (let k = 0; k < 3; k++) { const o = v.don + k * 2.094; x.beginPath(); x.moveTo(px, py); x.arc(px, py, w * .36, o, o + .95); x.closePath(); x.fill(); }
    if (isi >= CONFIG.hazir) { x.fillStyle = '#2a0b36'; x.beginPath(); x.arc(px, py, w * .21, 0, 7); x.fill(); btc(px, py, w * .3, renk(isi)); }
    if (c.sans && v.gec <= 0) elmas(px + w * .29, py - w * .29, hucre * (.13 + Math.sin(saat * 5 + i) * .012));
  }
  if (tehlike > 0) { // kalan süre: kapanan beyaz çerçeve
    kutu(px, py, w + hucre * .05, hucre * .2); x.strokeStyle = Math.sin(saat * (12 + tehlike * 16)) > 0 ? '#fff' : '#ff2d3c'; x.lineWidth = hucre * .06; x.stroke();
  }
  if (kor) {
    const n = hucre * (.33 + Math.sin(saat * (4 + g.kat)) * .015), kalan = Math.max(0, (1 - isi) / (1 - CONFIG.hazir));
    x.fillStyle = '#1b0830'; x.beginPath(); x.arc(px, py, n, 0, 7); x.fill();
    x.strokeStyle = kalan < .35 ? '#ff2d3c' : '#fff'; x.lineCap = 'butt'; x.lineWidth = hucre * .08; x.beginPath(); x.arc(px, py, n, -1.571, -1.571 + 6.283 * kalan); x.stroke();
    metin('×' + g.kat, px, py + hucre * .02, hucre * (g.kat > 9 ? .3 : .38), '#fff');
  }
}
function btc(a, b, h, c) { // ₿ her telefonda yok, çiziyoruz
  metin('B', a, b + h * .06, h * 1.05, c); x.fillStyle = c; const t = h * .1;
  for (const o of [-.17, .05]) { x.fillRect(a + h * o, b - h * .5, t, h * .16); x.fillRect(a + h * o, b + h * .36, t, h * .16); }
}
function elmas(a, b, r) {
  x.beginPath(); x.moveTo(a - r, b - r * .25); x.lineTo(a - r * .5, b - r * .8); x.lineTo(a + r * .5, b - r * .8); x.lineTo(a + r, b - r * .25); x.lineTo(a, b + r); x.closePath();
  x.lineJoin = 'round'; x.lineWidth = r * .5; x.strokeStyle = '#0a0424'; x.stroke(); x.fillStyle = '#5ff0ff'; x.fill();
  x.fillStyle = '#fff'; x.beginPath(); x.moveTo(a - r * .5, b - r * .8); x.lineTo(a + r * .5, b - r * .8); x.lineTo(a, b - r * .25); x.fill();
}

function ciz(g, dt, parmak, hayalet) {
  saat += dt; if (bozuk) { olc(); bozuk = false; }
  x.clearRect(0, 0, W, H); x.save();
  if (sarsinti > .2) { x.translate((Math.random() - .5) * sarsinti, (Math.random() - .5) * sarsinti); sarsinti *= Math.exp(-dt * 7); sahne.style.transform = `translate(${(Math.random() - .5) * sarsinti * .5}px,${(Math.random() - .5) * sarsinti * .5}px)`; }
  else if (sarsinti) { sarsinti = 0; sahne.style.transform = ''; }
  if (g.kor >= 0) { // patlamanın kaplayacağı yer hep görünür
    const s = alan(g.kor, g.kat), a = s[0], z = s[s.length - 1], k = hucre * .47;
    x.fillStyle = '#ffffff12'; x.strokeStyle = '#ffffff70'; x.lineWidth = 2; x.setLineDash([6, 6]); x.lineDashOffset = -saat * 14;
    x.beginPath(); x.rect(mx(a) - k, my(a) - k, mx(z) - mx(a) + 2 * k, my(z) - my(a) + 2 * k); x.fill(); x.stroke(); x.setLineDash([]);
  }
  for (let i = 0; i < g.h.length; i++) if (i !== g.kor) makine(g, i, dt);
  if (g.kor >= 0) makine(g, g.kor, dt);
  const y = hayalet || g.yol;
  if (y.length) {
    const uc = hayalet ? hayalet.uc : parmak;
    x.lineCap = x.lineJoin = 'round';
    for (const [k, c] of [[.2, '#1b0830'], [.1, '#fff']]) {
      x.strokeStyle = c; x.lineWidth = hucre * k; x.beginPath(); x.moveTo(mx(y[0]), my(y[0])); for (const i of y) x.lineTo(mx(i), my(i)); if (uc) x.lineTo(uc.x, uc.y); x.stroke();
    }
    for (const i of y) { x.fillStyle = '#fff'; x.beginPath(); x.arc(mx(i), my(i), hucre * .13, 0, 7); x.fill(); }
    if (hayalet) { x.fillStyle = '#fffd'; x.beginPath(); x.arc(uc.x, uc.y, hucre * .27, 0, 7); x.fill(); x.lineWidth = 4; x.strokeStyle = '#1b0830'; x.stroke(); }
    else if (y.length > 1) { // canlı kazanç, parmağın üstünde
      const son = y[y.length - 1], kat = y.includes(g.kor) ? g.kat : 1; let t = 0; for (const i of y) t += CONFIG.deger * g.h[i].isi;
      const p = Math.min(46, 22 + y.length * 2), yy = my(son) - hucre * .95;
      metin(sayi(Math.round(t * y.length * kat)) + (y.some(i => g.h[i].sans) ? ' +?' : ''), Math.max(tx + 46, Math.min(W - tx - 46, mx(son))), yy < ty ? my(son) + hucre * .95 : yy, p, '#fff', '#1b0830');
    }
  }
  if (parla > .01) { x.fillStyle = `rgba(255,250,220,${parla})`; x.fillRect(tx, ty, hucre * CONFIG.sutun, hucre * CONFIG.satir); parla *= Math.exp(-dt * 8); }
  if (g.bitti && g.sonYanan) { // hatayı göster: her yer kararır, son yanan parlar
    const i = g.sonYanan.i; x.fillStyle = '#170d3bb0'; x.fillRect(tx, ty, hucre * CONFIG.sutun, hucre * CONFIG.satir); makine(g, i, 0);
    kutu(mx(i), my(i), hucre * (1 + Math.sin(saat * 7) * .04), hucre * .2); x.strokeStyle = '#ff2d3c'; x.lineWidth = hucre * .08; x.stroke();
  }
  halka = halka.filter(h => (h.o += dt) < h.om);
  for (const h of halka) { if (h.o < 0) continue; const p = h.o / h.om; x.globalAlpha = 1 - p; x.strokeStyle = h.c; x.lineWidth = hucre * .3 * (1 - p); x.beginPath(); x.arc(h.x, h.y, h.r * (1 - (1 - p) * (1 - p)), 0, 7); x.stroke(); }
  x.globalAlpha = 1;
  parca = parca.filter(p => (p.o += dt) < p.om);
  for (const p of parca) {
    if (p.o < 0) continue; const k = p.o / p.om;
    if (p.hedef) { const e = k * k, a = p.x + (tx + 50 - p.x) * e + Math.sin(k * 3.1) * 24, b = p.y + (ty - 74 - p.y) * e; x.fillStyle = '#1b0830'; x.beginPath(); x.arc(a, b, p.r * 1.35, 0, 7); x.fill(); x.fillStyle = p.c; x.beginPath(); x.arc(a, b, p.r, 0, 7); x.fill(); }
    else { p.vy += 700 * dt; p.x += p.vx * dt; p.y += p.vy * dt; x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, p.r * (1 - k), 0, 7); x.fill(); }
  }
  yazi = yazi.filter(t => (t.o += dt) < t.om);
  for (const t of yazi) { const k = t.o / t.om, s = Math.min(1, t.o * 9) * (1 + Math.max(0, .18 - t.o) * 2); x.globalAlpha = Math.min(1, (1 - k) * 3); metin(t.s, t.x, t.y - k * hucre * .5, Math.max(1, t.p * s), t.c, '#1b0830'); }
  x.globalAlpha = 1;
  if (g.yanik === CONFIG.yanikSinir - 1 && !g.bitti) { x.strokeStyle = `rgba(255,45,60,${.55 + .4 * Math.sin(saat * 6)})`; x.lineWidth = 6; const e = 4; if (x.roundRect) { x.beginPath(); x.roundRect(12 + e, EKUT.t + e, W - 24 - e * 2, EKUT.h - e * 2, 16); x.stroke(); } }
  x.restore();
}
const EKUT = { get t() { return $('#ekran').offsetTop; }, get h() { return $('#ekran').offsetHeight; } };
