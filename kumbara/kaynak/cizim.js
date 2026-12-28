const RENK = [null, [240, 86, 52], [58, 122, 246], [244, 232, 205], [92, 201, 104], [240, 122, 186], [255, 200, 40]];
const RENKAD = ['', 'kırmızı', 'mavi', 'krem', 'yeşil', 'pembe', 'altın'];
const css = (c, k = 1, a = 1) => `rgba(${RENK[c].map(v => Math.max(0, Math.min(255, v * k)) | 0)},${a})`;
const tuval = document.getElementById('sahne'), ctx = tuval.getContext('2d');
const AZHAREKET = matchMedia('(prefers-reduced-motion:reduce)').matches;
const UE = CONFIG.alan.en, UB = CONFIG.alan.boy;  // çizim birimle çalışır, çekirdek taneyle
const V = { ucan: [], sikkeler: [], gok: 0, seri: 0, w: 0, h: 0, dpr: 1, k: 4, x: 0, y: 0, zemin: null, sars: 0, parca: [], yazi: [], parla: 0, cizgi: CONFIG.alan.cizgi, sallan: 0, sonX: 0 };
const kumTuval = document.createElement('canvas'); kumTuval.width = EN; kumTuval.height = BOY;
const kumCtx = kumTuval.getContext('2d'), kumVeri = kumCtx.createImageData(EN, BOY);

function olcekle() {
  const w = innerWidth, h = innerHeight;
  V.dpr = Math.min(3, devicePixelRatio || 1); V.w = w; V.h = h;
  tuval.width = w * V.dpr; tuval.height = h * V.dpr;
  const g = document.createElement('div'); g.style.cssText = 'position:fixed;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)'; document.body.append(g);
  const s = getComputedStyle(g), ust = parseFloat(s.paddingTop) || 0, alt = parseFloat(s.paddingBottom) || 0; g.remove();
  V.k = Math.min(w / UE, (h - 102 - ust - alt - 8) / UB);
  const bos = h - ust - alt - 102 - V.k * UB;
  V.x = (w - V.k * UE) / 2; V.y = ust + 102 + bos * .45;
  const E = Math.max(V.k * UE, Math.min(w, 330)), u = document.getElementById('ust').style; u.width = E + 'px'; u.top = V.y - 102 + 'px';
  const son = document.getElementById('son').style; son.width = Math.min(E - 24, 360) + 'px'; son.top = V.y + V.k * 6 + 'px';
  zeminCiz();
}
/* Gökyüzleri: üst, orta, alt, güneş, üç tepe, güneşin yeri. Kumbara doldukça açılır. */
const GOK = [
  { ad: 'Gece ocağı', r: ['#0d262c', '#17434a', '#205157', '#2a666a', '#1b4a51', '#163f46', '#113339'], x: 66, y: 66, b: 19 },
  { ad: 'Şafak', r: ['#2a1a3a', '#6b2f4e', '#a34a4c', '#e08a5c', '#6a2f4a', '#4f2540', '#371b33'], x: 30, y: 84, b: 26 },
  { ad: 'Kutup', r: ['#101b3d', '#1f3f6e', '#3a7391', '#8fd0d6', '#2c5a7d', '#214566', '#17304c'], x: 74, y: 50, b: 11 },
  { ad: 'Kanyon', r: ['#331512', '#5f2a1d', '#87452a', '#c97a45', '#6d3220', '#50241a', '#381814'], x: 48, y: 72, b: 30 },
  { ad: 'Yosun', r: ['#0f2416', '#204a2c', '#3b6b3a', '#7fa65a', '#29552f', '#1c4025', '#132d1b'], x: 24, y: 58, b: 15 },
  { ad: 'Tutulma', r: ['#0b0912', '#1d1730', '#352550', '#5d3f86', '#2a1f45', '#1e1735', '#141026'], x: 58, y: 62, b: 23 }
];
/* Arka plan: vinçli bir kum ocağı. Bir kez çizilir. */
function zeminCiz() {
  const z = V.zemin = document.createElement('canvas'); z.width = tuval.width; z.height = tuval.height;
  const c = z.getContext('2d'); c.scale(V.dpr, V.dpr);
  const G = GOK[V.gok], R = G.r, { w, h, k } = V, alt = V.y + UB * k, g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, R[0]); g.addColorStop(.55, R[1]); g.addColorStop(1, R[2]); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = R[3]; c.beginPath(); c.arc(V.x + G.x * k, V.y + G.y * k, G.b * k, 0, 7); c.fill();
  if (V.gok === 5) { c.fillStyle = '#0b0912'; c.beginPath(); c.arc(V.x + (G.x + 2) * k, V.y + (G.y - 1) * k, (G.b - 2.5) * k, 0, 7); c.fill(); }
  const tepe = (y, boy, renk, faz) => {
    c.fillStyle = renk; c.beginPath(); c.moveTo(0, h);
    for (let x = 0; x <= w; x += 6) { const a = (x - V.x) / k / 11 + faz, b = Math.sin(a) * .5 + Math.sin(a * 2.3 + 1) * .3, bas = Math.round(b * 5) / 5; c.lineTo(x, V.y + (y + bas * boy) * k); }
    c.lineTo(w, h); c.fill();
  };
  tepe(82, 16, R[4], V.gok); tepe(104, 13, R[5], 2.4 + V.gok); tepe(126, 9, R[6], 4.6 + V.gok);
  c.fillStyle = '#0a1c21'; c.fillRect(0, alt, w, h - alt);
  c.fillStyle = '#e8c9a0'; c.fillRect(0, alt, w, 3);
  // Vinç rayı
  c.fillStyle = '#071519'; c.fillRect(0, V.y - 3, w, 7); c.fillStyle = '#35777b'; c.fillRect(0, V.y - 3, w, 2);
  if (V.x > 6) { c.fillStyle = '#071519'; c.fillRect(V.x - 7, V.y, 7, UB * k); c.fillRect(V.x + UE * k, V.y, 7, UB * k); }
}

/* Torba: dolgun çuval, boğumlu ağız, şablon yazıyla kilosu. Merkezi (0,0). */
function torbaCiz(c, t, k, siluet) {
  const w = t.en * k, h = t.uz * k, a = w / 2, b = h / 2;
  const govde = () => { c.beginPath(); c.moveTo(-a * .45, -b); c.bezierCurveTo(-a * 1.05, -b * .95, -a * 1.12, b * .98, -a * .72, b); c.quadraticCurveTo(0, b * 1.1, a * .72, b); c.bezierCurveTo(a * 1.12, b * .98, a * 1.05, -b * .95, a * .45, -b); c.closePath(); };
  if (siluet) { c.fillStyle = '#0a1c21'; govde(); c.fill(); c.fillStyle = '#9fc0bf'; c.font = `${h * .55}px 'Saira Stencil One'`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 0, h * .06); return; }
  c.fillStyle = css(t.renk, .72);
  c.beginPath(); c.moveTo(-a * .2, -b * .9); c.lineTo(-a * .42, -b - h * .2); c.quadraticCurveTo(0, -b - h * .1, a * .42, -b - h * .2); c.lineTo(a * .2, -b * .9); c.fill();
  c.fillStyle = css(t.renk); govde(); c.fill();
  c.save(); govde(); c.clip();
  c.fillStyle = css(t.renk, .72); c.beginPath(); c.ellipse(a * .15, b * 1.25, a * 1.3, b * .8, -.12, 0, 7); c.fill();
  c.fillStyle = css(t.renk, 1.25, .8); c.beginPath(); c.ellipse(-a * .55, -b * .35, a * .18, b * .42, .35, 0, 7); c.fill();
  c.restore();
  c.fillStyle = '#e8c9a0'; c.fillRect(-a * .34, -b - h * .03, a * .68, h * .1);
  c.fillStyle = t.renk === 3 || t.renk === ALTIN ? '#5a3b12' : '#fff4e2'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = `${h * .5}px 'Saira Stencil One'`; c.fillText(t.renk === ALTIN ? '★' : Math.round(maske(t.en, t.uz).length / KARE / CONFIG.kilo), 0, h * .1);
  if (t.sikke) sikkeCiz(c, a * .66, -b * .5, Math.min(w, h * 1.4) * .15, 1);
}
/* Sikke: kumun içindeki ödül. Dönüşü ışıkla anlatılır. */
function sikkeCiz(c, x, y, r, en) {
  c.save(); c.translate(x, y); c.scale(en, 1);
  c.fillStyle = '#5a3500'; c.beginPath(); c.arc(0, r * .14, r * 1.12, 0, 7); c.fill();
  c.fillStyle = '#ffd24a'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  c.strokeStyle = '#b87400'; c.lineWidth = r * .16; c.beginPath(); c.arc(0, 0, r * .68, 0, 7); c.stroke();
  c.fillStyle = '#b87400'; c.fillRect(-r * .13, -r * .38, r * .26, r * .76);
  c.fillStyle = '#fff3c0'; c.beginPath(); c.arc(-r * .42, -r * .45, r * .17, 0, 7); c.fill(); c.restore();
}

const _isil = new Uint8Array(EN * BOY);
function kumCiz(o, zaman, yakin) {
  const d = kumVeri.data, g = o.g, ton = o.ton; _isil.fill(0); V.sikkeler.length = 0;
  if (yakin) for (const i of yakin.hucre) _isil[i] = 1;
  else if (o.ipucu && !o.yanma) for (const q of o.ipucu) for (const i of q.hucre) _isil[i] = 1;
  const E2 = EN * 2, gen = 11 * OLCEK, dalga = zaman * .06 * OLCEK % (EN * 1.5), yanar = 120 + 90 * Math.sin(zaman / 28), at = zaman / 14 | 0, nabiz = 25 + 25 * Math.sin(zaman / 160);
  for (let y = 0, i = 0; y < BOY; y++) for (let x = 0; x < EN; x++, i++) {
    const c = g[i], p = i * 4;
    if (!c) { d[p + 3] = 0; continue; }
    const t = ton[i];
    // Tane dokusu, yüzeye vuran ışık, renk katmanlarının arasında ince gölge
    let k = .82 + t / 256 * .24, ek = t > 249 ? 34 : 0;
    if (i >= EN) { const u = g[i - EN]; if (!u) k += .24; else if (i >= E2 && !g[i - E2]) k += .13; else if (u !== c) k -= .13; }
    if (c === ALTIN && (t + at) % 97 < 4) ek = 120;
    if (t === SIKKE) V.sikkeler.push(x / OLCEK, y / OLCEK, o.yan[i]);
    if (o.yan[i]) ek = yanar;
    else if (yakin) { if (_isil[i]) ek = nabiz; else k *= .42; }
    else if (_isil[i]) { const u = Math.abs(x + y * .4 - dalga); if (u < gen) ek += (1 - u / gen) * 90; }
    const r = RENK[c]; d[p] = r[0] * k + ek; d[p + 1] = r[1] * k + ek; d[p + 2] = r[2] * k + ek; d[p + 3] = 255;
  }
  kumCtx.putImageData(kumVeri, 0, 0);
  ctx.imageSmoothingEnabled = false; ctx.drawImage(kumTuval, V.x, V.y, UE * V.k, UB * V.k);
  for (let n = 0; n < V.sikkeler.length; n += 3) {
    const s = Math.sin(zaman / 420 + V.sikkeler[n]);
    sikkeCiz(ctx, V.x + V.sikkeler[n] * V.k, V.y + V.sikkeler[n + 1] * V.k, (V.sikkeler[n + 2] ? 4.6 : 3.3) * V.k, .82 + .18 * s);
  }
}

const parcaEkle = (x, y, c, guc) => { if (V.parca.length < 900) V.parca.push({ x, y, c, vx: (Math.random() - .5) * guc, vy: -Math.random() * guc * .9 - guc * .1, o: 1, b: .8 + Math.random() * 1.3 }); };
const yaziEkle = (m, x, y, boy, renk, omur = 1.1) => V.yazi.push({ m, x: Math.max(16, Math.min(UE - 16, x)), y, boy, renk, t: 0, omur });

function ciz(o, zaman, dt, ek) {
  const { k } = V;
  ctx.setTransform(V.dpr, 0, 0, V.dpr, 0, 0);
  ctx.drawImage(V.zemin, 0, 0, V.w, V.h);
  V.sars *= Math.pow(.004, dt); if (V.sars < .2) V.sars = 0;
  const s = AZHAREKET ? 0 : V.sars;
  ctx.save(); ctx.translate((Math.random() - .5) * s, (Math.random() - .5) * s);

  // Tehlike çizgisi: üstü taranmış yasak bölge
  V.cizgi += (o.cizgi / OLCEK - V.cizgi) * Math.min(1, dt * 5);
  const ly = V.y + V.cizgi * k, nabiz = o.sans ? .5 + .5 * Math.sin(zaman / 130) : 0;
  ctx.fillStyle = `rgba(255,106,77,${.05 + nabiz * .13})`; ctx.fillRect(V.x, V.y + 4, UE * k, ly - V.y - 4);

  // Nişan: torbanın yolu ve patlayacağı yer
  const T = o.torba, t = T && { ...T, x: T.x / OLCEK, y: T.y / OLCEK, en: T.en / OLCEK, uz: T.uz / OLCEK };
  if (t && !t.vurus && !o.yanma) {
    let y = Math.floor(T.y); while (y < BOY && !o.carpar(T, T.x, y + 1)) y++; y /= OLCEK;
    const x = V.x + t.x * k;
    ctx.fillStyle = css(t.renk, 1.1, .16); ctx.fillRect(x, V.y + t.y * k, t.en * k, (y - t.y + t.uz) * k);
    ctx.strokeStyle = css(t.renk, 1.2, .9); ctx.lineWidth = 2; ctx.setLineDash([5, 5]);
    ctx.strokeRect(x + 1, V.y + y * k, t.en * k - 2, t.uz * k); ctx.setLineDash([]);
  }
  kumCiz(o, zaman, ek.yakin);

  ctx.save(); ctx.beginPath(); ctx.rect(V.x, ly - 2, UE * k, 5); ctx.clip();
  ctx.fillStyle = o.sans ? '#ff6a4d' : '#e8c9a0'; ctx.fillRect(V.x, ly - 2, UE * k, 5); ctx.fillStyle = '#0a1c21';
  for (let x = -10; x < UE * k + 10; x += 16) { ctx.beginPath(); ctx.moveTo(V.x + x, ly + 3); ctx.lineTo(V.x + x + 5, ly - 2); ctx.lineTo(V.x + x + 12, ly - 2); ctx.lineTo(V.x + x + 7, ly + 3); ctx.fill(); }
  ctx.restore();

  // Eksik kalan boşluk
  if (ek.yakin) {
    const q = ek.yakin, a = .45 + .35 * Math.sin(zaman / 160);
    ctx.fillStyle = `rgba(255,244,226,${a})`;
    for (const [b, s2] of [[0, q.sol / OLCEK], [(q.sag + 1) / OLCEK, UE]]) if (s2 > b) { ctx.fillRect(V.x + b * k, V.y + ek.yakinY * k - 5, (s2 - b) * k, 10); }
  }
  if (t) {
    const hx = V.x + (t.x + t.en / 2) * k, hy = V.y + (t.y + t.uz / 2) * k;
    V.sallan += ((V.sonX - hx) * .02 - V.sallan) * Math.min(1, dt * 12); V.sonX += (hx - V.sonX) * Math.min(1, dt * 18);
    if (!t.vurus) { ctx.strokeStyle = '#e8c9a0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hx, V.y); ctx.lineTo(hx, hy - t.uz * k * .6); ctx.stroke(); ctx.fillStyle = '#35777b'; ctx.fillRect(hx - 11, V.y - 5, 22, 10); }
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.max(-.35, Math.min(.35, V.sallan))); if (t.vurus) ctx.scale(.93, 1.1);
    torbaCiz(ctx, T, k / OLCEK); ctx.restore();
  }
  for (let i = V.parca.length - 1; i >= 0; i--) {
    const p = V.parca[i]; p.vy += 170 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.o -= dt * 1.1;
    if (p.o <= 0 || p.y > UB) { V.parca[i] = V.parca[V.parca.length - 1]; V.parca.pop(); continue; }
    ctx.fillStyle = css(p.c, 1.15, Math.min(1, p.o * 1.6)); ctx.fillRect(V.x + p.x * k, V.y + p.y * k, p.b * k, p.b * k);
  }
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  for (let i = V.yazi.length - 1; i >= 0; i--) {
    const y = V.yazi[i]; y.t += dt; if (y.t > y.omur) { V.yazi.splice(i, 1); continue; }
    const gir = Math.min(1, y.t / .12), buyu = AZHAREKET ? 1 : gir < 1 ? .4 + gir * .8 : 1 + .2 * Math.max(0, 1 - (y.t - .12) / .12);
    ctx.save(); ctx.globalAlpha = Math.min(1, (y.omur - y.t) * 4); ctx.translate(V.x + y.x * k, V.y + (y.y - y.t * 5) * k); ctx.scale(buyu, buyu);
    ctx.font = `${y.boy * k}px 'Saira Stencil One'`; const en = ctx.measureText(y.m).width, sig = Math.min(1, UE * k * .94 / en); ctx.scale(sig, sig);
    ctx.lineWidth = Math.max(4, y.boy * k * .2); ctx.strokeStyle = '#0a1c21'; ctx.strokeText(y.m, 0, 0); ctx.fillStyle = y.renk; ctx.fillText(y.m, 0, 0); ctx.restore();
  }
  // Patlayan sikkeler sayaca uçar
  for (let i = V.ucan.length - 1; i >= 0; i--) {
    const u = V.ucan[i]; u.t += dt; if (u.t < 0) continue;
    const f = Math.min(1, u.t / .7), e = f * f * (3 - 2 * f), x = u.x + (V.w / 2 + Math.min(V.w, UE * k) / 2 - 34 - u.x) * e, y = u.y + (V.y - 40 - u.y) * e - Math.sin(f * Math.PI) * 60;
    sikkeCiz(ctx, x, y, (4.6 - 2.4 * e) * k, Math.abs(Math.cos(f * 14)) * .8 + .2);
    if (f === 1) { V.ucan.splice(i, 1); u.vardi(); }
  }
  // Uzayan seri alanın kenarlarını ısıtır
  V.seri += (o.seri - V.seri) * Math.min(1, dt * 4);
  if (V.seri > 1.2) {
    const a = Math.min(.5, (V.seri - 1) * .1) * (.8 + .2 * Math.sin(zaman / 200));
    for (const [x0, x1] of [[V.x, V.x + 13 * k], [V.x + UE * k, V.x + (UE - 13) * k]]) { const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, `rgba(255,150,40,${a})`); g.addColorStop(1, 'rgba(255,150,40,0)'); ctx.fillStyle = g; ctx.fillRect(Math.min(x0, x1), V.y, 13 * k, UB * k); }
  }
  // Seri: çarpan ve kaç torba daha yaşayacağı
  if (o.seri > 1) {
    const n = Math.max(0, o.seriKalan) + 1, sx = V.x + 3 * k, sy = V.y + 8 * k;
    ctx.textAlign = 'left'; ctx.font = `${7 * k}px 'Saira Stencil One'`; ctx.lineWidth = 5; ctx.strokeStyle = '#0a1c21'; ctx.strokeText('×' + o.seri, sx, sy); ctx.fillStyle = '#ffcb3a'; ctx.fillText('×' + o.seri, sx, sy);
    for (let i = 0; i < CONFIG.puan.seriTorba + 1; i++) { ctx.fillStyle = i < n ? '#ffcb3a' : '#ffffff30'; ctx.fillRect(sx + i * 3.6 * k, sy + 4.6 * k, 2.8 * k, k); }
  }
  // İlk turun gösterisi
  if (ek.ders && t && !t.vurus) {
    const f = (zaman % 1900) / 1900, u = Math.min(1, f / .6), e = u * u * (3 - 2 * u), x = V.x + (ek.ders.x0 + (ek.ders.x1 - ek.ders.x0) * e) * k, y = V.y + 58 * k;
    ctx.globalAlpha = f > .85 ? (1 - f) / .15 : 1; ctx.fillStyle = '#fff4e2'; ctx.strokeStyle = '#0a1c21'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y, (f > .65 ? 5 : 3.6) * k, 0, 7); ctx.stroke(); ctx.fill(); ctx.globalAlpha = 1;
  }
  if (ek.ders) {
    ctx.textAlign = 'center'; ctx.font = `${6.4 * k}px 'Saira Stencil One'`; ctx.lineWidth = 6; ctx.strokeStyle = '#0a1c21';
    ek.ders.yazi.forEach((m, i) => { ctx.strokeText(m, V.x + UE / 2 * k, V.y + (70 + i * 8) * k); ctx.fillStyle = '#fff4e2'; ctx.fillText(m, V.x + UE / 2 * k, V.y + (70 + i * 8) * k); });
  }
  ctx.restore();
  if (V.parla > 0) { ctx.fillStyle = `rgba(255,248,225,${V.parla * (AZHAREKET ? .15 : .5)})`; ctx.fillRect(0, 0, V.w, V.h); V.parla -= dt * 3.2; }
}

const siraTuval = document.getElementById('sirada');
function siraCiz(o) {
  const c = siraTuval.getContext('2d'), d = V.dpr; siraTuval.width = 92 * d; siraTuval.height = 76 * d; c.scale(d, d);
  const [a, b] = o.sira;
  c.save(); c.translate(68, 46); torbaCiz(c, b, .72 / OLCEK, true); c.restore();
  c.save(); c.translate(28, 42); torbaCiz(c, a, 1.45 / OLCEK); c.restore();
}
