/* ---- arayüz ve akış ---- */
const ANAHTAR = 'kor-zincir-1';
const TESIS = ['Eski dizüstü', 'Oyun kasası', 'Ekran kartı rafı', 'Garaj', 'Bodrum kat', 'Fabrika', 'Konteyner sahası', 'Baraj', 'Volkan', 'Kutup üssü', 'Uydu', 'Ay madeni', 'Güneş halkası'];
const GOVDE = ['#ffc21a', '#ff9f68', '#8fd0ff', '#e4e2dc', '#ffa3b5', '#cbb8ff', '#7fe0d2', '#ffe08a'];
let kayit = { rekor: 0, cuzdan: 0, tesis: 1, ogren: 0, ses: true, son: 0 };
try { Object.assign(kayit, JSON.parse(localStorage.getItem(ANAHTAR) || '{}')); } catch (e) {}
sesAcik = kayit.ses;
function sakla() { kayit.son = Date.now(); try { localStorage.setItem(ANAHTAR, JSON.stringify(kayit)); } catch (e) {} }
function sayi(n) {
  n = Math.floor(n); if (n < 1e6) return n.toLocaleString('tr-TR');
  const b = ['mn', 'mr', 'tn', 'kt', 'kn', 'sk', 'sp']; let i = -1; while (n >= 1e6 && i < b.length - 1 || i < 0) { n /= i < 0 ? 1e6 : 1e3; i++; if (n < 1e3) break; }
  return n.toLocaleString('tr-TR', { maximumFractionDigits: 2 }) + ' ' + b[i];
}
const tesisAd = s => TESIS[(s - 1) % TESIS.length] + (s > TESIS.length ? ' ' + (1 + (s - 1) / TESIS.length | 0) : '');

let g, durum, parmak = null, pid = null, yavas = 1, yavasT = 0, dur = 0, gosPuan = 0, turPara = 0, eskiRekor = 0, rekorKirildi = false, bitisT = 0, uyariT = 0, notT = 0, sakT = 0, yaniOgretildi = kayit.ogren > 2;
// durum: bekle (ilk dokunuş), oyna, ara (sekme değişti), bitti

function turKur() {
  g = yeniOyun(Math.random); durum = 'bekle'; g.yol = []; parmak = null; pid = null; gosPuan = 0; turPara = 0; yavas = 1; yavasT = 0; dur = 0;
  eskiRekor = kayit.rekor; rekorKirildi = false; parca = []; yazi = []; halka = [];
  gor.forEach((v, i) => { v.gec = 0; v.zip = .6; }); $('#son').hidden = true; tazele();
}
let yaziBel = {};
function yazDom(s, v) { if (yaziBel[s] !== v) { yaziBel[s] = v; $(s).textContent = v; } }
function tazele() {
  const h = blokHedef(g.blok);
  $('#blok b').style.transform = `scaleX(${Math.min(1, g.blokSay / h)})`;
  yazDom('#blok em:first-child', 'Blok ' + g.blok); yazDom('#blok em:last-child', g.blokSay + '/' + h);
  yazDom('#rekor', !eskiRekor ? '' : g.puan > eskiRekor ? 'Yeni rekor!' : 'Rekor ' + sayi(eskiRekor));
  [...$('#sigorta').children].forEach((e, i) => e.classList.toggle('y', i >= CONFIG.yanikSinir - g.yanik));
  $('#sigorta').setAttribute('aria-label', (CONFIG.yanikSinir - g.yanik) + ' sigorta sağlam');
  $('#ses').setAttribute('aria-pressed', sesAcik);
  const dolu = durum === 'oyna' || durum === 'ara', ip = ipucu();
  $('#ipucu').hidden = !ip; if (ip) yazDom('#ipucu', ip);
  $('#olcek').hidden = !!ip || !dolu;
  $('#tesis').hidden = !!ip || dolu;
  tesisCiz();
}
function tesisCiz() {
  const f = tesisFiyat(kayit.tesis), al = kayit.cuzdan >= f, b = $('#tesis');
  if (b.hidden) return;
  b.disabled = !al; $('#tesis b').style.transform = `scaleX(${Math.min(1, kayit.cuzdan / f)})`;
  const a = `${tesisAd(kayit.tesis)}|Saniyede ${sayiK(tesisGelir(kayit.tesis))} sat, puana ×${sayiK(tesisKat(kayit.tesis))}`, c = (al ? 'Büyüt|' : 'Büyütmeye kalan|') + sayi(al ? f : Math.ceil(f - kayit.cuzdan));
  for (const [s, v] of [['.a', a], ['.f', c]]) if (yaziBel['#tesis ' + s] !== v) { yaziBel['#tesis ' + s] = v; const [p, q] = v.split('|'), e = $('#tesis ' + s); e.innerHTML = '<strong></strong><small style="font-size:15px"></small>'; e.children[0].textContent = s === '.f' ? q : p; e.children[1].textContent = s === '.f' ? p : q; }
}
const sayiK = n => n < 100 ? n.toLocaleString('tr-TR', { maximumFractionDigits: 1 }) : sayi(n);
function ipucu() {
  if (durum === 'ara') return 'Durdu. Dokun, sürsün';
  if (durum === 'bitti') return '';
  if (kayit.ogren === 0) return 'Kızaranları tek çizgide bağla, bırak';
  if (durum === 'bekle') return '';
  if (kayit.ogren === 1) return g.kor >= 0 ? 'Zinciri kordan geçir, katı büyüsün' : '';
  if (kayit.ogren === 2 && g.kor >= 0) return g.kat >= 3 ? 'Kora dokun, patlasın!' : 'Zinciri kordan geçir, katı büyüsün';
  return '';
}
function bildir(s, sn) { $('#not').textContent = s; $('#not').hidden = false; notT = sn || 2.4; }
function kazan(n) { const p = n * tesisKat(kayit.tesis); kayit.cuzdan += p; turPara += p; if (g.puan > kayit.rekor) kayit.rekor = g.puan; }
function agir(k, sn) { if (!sakin) { yavas = k; yavasT = sn; } }

function olaylar() {
  const o = g.olay.splice(0);
  for (const e of o) {
    if (e.ad === 'hazir') gor[e.i].zip = .5;
    else if (e.ad === 'bag') { SES.bag(e.n - 1); titre(8); gor[e.i].zip = 1; sac(e.i, 3, 90, renk(g.h[e.i].isi)); if (e.n > 7) sars(Math.min(6, e.n - 6)); }
    else if (e.ad === 'geri') SES.geri(e.n);
    else if (e.ad === 'sans') { SES.sans(); yaz('Elmas ' + e.od, mx(e.i), my(e.i) - hucre * .3, e.od > 100 ? 40 : 26, '#5ff0ff', 1.3); sac(e.i, 12, 260, '#5ff0ff'); if (e.od > 100) { parla = .25; agir(.4, .5); } }
    else if (e.ad === 'kil') { yaz('Kıl payı +' + CONFIG.kilOdul, mx(e.i), my(e.i) + hucre * .35, 21, '#fff', 1); sac(e.i, 6, 220, '#fff'); }
    else if (e.ad === 'zincir') {
      kazan(e.kazanc); SES.zincir(e.n, e.kat); titre(Math.min(50, 8 + e.n * 4)); sars(Math.min(16, e.n * e.n * .12 + e.kat));
      e.yol.forEach((i, k) => { gor[i].zip = 1; sac(i, 4 + Math.min(6, e.n / 2), 120 + e.n * 14, k % 2 ? '#ffa51f' : '#ff5a36'); para(i, e.n > 5 ? 2 : 1); });
      const s = e.yol[e.yol.length >> 1]; yaz('+' + sayi(e.kazanc), mx(s), my(s), Math.min(62, 24 + e.n * 2.4 + e.kat * 2), '#fff', .9 + e.n * .03);
      if (e.n >= 10) yaz(e.n + ' halka!', W / 2, ty + hucre * .8, 46, '#ffe45c', 1.2);
      if (e.kor && e.n >= CONFIG.korZincir) { SES.kor(e.yeniKat); const i = e.yol[e.n - 1]; halka.push({ x: mx(i), y: my(i), r: hucre * 1.3, o: 0, om: .4, c: '#ffe45c' }); }
      if (kayit.ogren === 0 && e.n >= CONFIG.korZincir) kayit.ogren = 1; else if (kayit.ogren === 1 && e.kat > 1) kayit.ogren = 2;
    } else if (e.ad === 'patladi') {
      kazan(e.kazanc); SES.patla(e.kat); titre([30, 20, Math.min(220, 40 * e.kat)]);
      sars(10 + e.kat * 4); parla = Math.min(.5, .15 + e.kat * .05); dur = sakin ? 0 : Math.min(.13, .04 + e.kat * .012); agir(.35, Math.min(.9, .15 + e.kat * .09));
      const a = mx(e.i), b = my(e.i);
      for (const i of e.alan) { const d = Math.hypot(mx(i) - a, my(i) - b) / hucre, v = gor[i]; v.eski = 1; v.gec = .05 + d * .05; v.zip = 1; sac(i, 5 + Math.min(8, e.kat), 240 + e.kat * 40, ['#ffe45c', '#ff5a36', '#fff'][i % 3]); para(i, 1); }
      for (let k = 0; k < 2 + (e.kat > 4); k++) halka.push({ x: a, y: b, r: hucre * (2 + yaricap(e.kat) * 1.4 + k), o: -k * .09, om: .55, c: k ? '#ff5a36' : '#fff' });
      yaz('+' + sayi(e.kazanc), W / 2, ty + hucre * CONFIG.satir * .45, Math.min(96, 44 + e.kat * 6), '#ffe45c', 1.4 + e.kat * .05);
      if (e.sonAnda) { yaz('Elektrik geri geldi!', W / 2, ty + hucre * CONFIG.satir * .62, 40, '#5ff0ff', 1.8); SES.rekor(); agir(.25, 1); }
      else if (e.onar) yaz(e.onar + ' makine onarıldı', W / 2, ty + hucre * CONFIG.satir * .6, 28, '#5ff0ff', 1.4);
      if (kayit.ogren >= 1) kayit.ogren = Math.max(kayit.ogren, e.kat >= 3 ? 3 : kayit.ogren);
    } else if (e.ad === 'yandi') {
      SES.yandi(); titre([60, 40, 60]); sars(16); sac(e.i, 18, 300, '#8d84a0'); halka.push({ x: mx(e.i), y: my(e.i), r: hucre * 1.6, o: 0, om: .5, c: '#ff2d3c' });
      yaz(e.kor ? '×' + e.kat + ' kor yandı' : 'Yandı', mx(e.i), my(e.i), 30, '#ff8a8f', 1.2); g.sonYanan = e;
      if (!yaniOgretildi && !g.bitti) { yaniOgretildi = true; bildir('Yanan makineyi ancak yakınında patlayan kor onarır'); }
    } else if (e.ad === 'koptu') { pid = null; parmak = null; }
    else if (e.ad === 'blok') { kazan(e.od); SES.blok(); titre(40); yaz('Blok ' + e.blok + ' bulundu +' + sayi(e.od), W / 2, ty + hucre * .5, 32, '#fff', 1.7); parla = Math.max(parla, .15); }
    else if (e.ad === 'bitti') bitir();
  }
  if (!o.length) return;
  if (eskiRekor && !rekorKirildi && g.puan > eskiRekor) { rekorKirildi = true; SES.rekor(); yaz('Yeni rekor!', W / 2, ty + hucre * 1.6, 54, '#ffe45c', 1.8); }
  tazele();
}
function bitir() {
  durum = 'bitti'; pid = null; parmak = null; bitisT = 0; SES.son(); sars(24); sakla(); $('#not').hidden = true;
  const y = g.sonYanan, fark = eskiRekor - g.puan;
  const ust = my(y.i) > ty + hucre * CONFIG.satir / 2, ek = $('#ekran'); // kart, son yananı örtmez
  $('#son').style.top = ust ? ek.offsetTop + 10 + 'px' : 'auto'; $('#son').style.bottom = ust ? 'auto' : H - ek.offsetTop - ek.offsetHeight + 10 + 'px';
  $('#son .neden').textContent = y.kor ? `Son yanan ×${y.kat} kordu. Dokunsan en az ${sayi(y.kacan)} sat ederdi.` : `Son yanan makine ${y.bekledi.toLocaleString('tr-TR', { maximumFractionDigits: 1 })} saniye hazır bekledi.`;
  $('#son .buyuk').textContent = sayi(g.puan);
  $('#son .fark').textContent = !eskiRekor ? 'İlk rekorun bu' : fark < 0 ? `Yeni rekor, eskisini ${sayi(-fark)} geçtin` : fark ? `Rekora ${sayi(fark)} kaldı` : 'Rekora eşitledin';
  $('#son .para').textContent = `Cüzdana ${sayi(turPara)} sat girdi`;
}

/* ---- tek parmak ---- */
function yer(e) { const r = sahne.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
function hangi(p, pay) {
  const a = Math.floor((p.x - tx) / hucre), b = Math.floor((p.y - ty) / hucre);
  if (a < 0 || b < 0 || a >= CONFIG.sutun || b >= CONFIG.satir) return -1;
  const i = b * CONFIG.sutun + a; return Math.hypot(p.x - mx(i), p.y - my(i)) < hucre * pay ? i : -1;
}
sahne.addEventListener('pointerdown', e => {
  sesKur();
  if (e.target.closest('#ses,#tesis:not(:disabled)')) return;
  if (durum === 'bitti') { if (bitisT > .7) turKur(); return; }
  if (pid !== null) return;
  if (durum === 'ara') { durum = 'oyna'; tazele(); return; }
  const p = yer(e), i = hangi(p, .8); if (i < 0) return;
  if (durum === 'bekle') { durum = 'oyna'; tazele(); }
  if (uzat(g, i)) { pid = e.pointerId; parmak = p; try { sahne.setPointerCapture(pid); } catch (_) {} }
  else if (!g.h[i].yanik) { gor[i].zip = .4; SES.geri(0); } // soğuk makine de karşılık verir
  olaylar();
});
sahne.addEventListener('pointermove', e => {
  if (e.pointerId !== pid || durum !== 'oyna') return;
  const p = yer(e), o = parmak, n = Math.max(1, Math.ceil(Math.hypot(p.x - o.x, p.y - o.y) / (hucre * .2)));
  for (let k = 1; k <= n && pid !== null; k++) { const i = hangi({ x: o.x + (p.x - o.x) * k / n, y: o.y + (p.y - o.y) * k / n }, .43); if (i >= 0 && i !== g.yol[g.yol.length - 1]) uzat(g, i); }
  parmak = p; olaylar();
});
function kaldir(e, iptal) {
  if (e.pointerId !== pid) return;
  const p = yer(e); pid = null; parmak = null;
  if (iptal || (g.yol.length === 1 && hangi(p, .8) !== g.yol[0])) g.yol = []; // vazgeçme: makineden dışarı sürükle, bırak
  else birak(g);
  olaylar();
}
sahne.addEventListener('pointerup', e => kaldir(e, false));
sahne.addEventListener('pointercancel', e => kaldir(e, true));
sahne.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
$('#tekrar').addEventListener('click', () => { if (durum === 'bitti' && bitisT > .7) turKur(); }); // klavye için; parmakta kartın her yeri çalışır
$('#ses').addEventListener('click', () => { sesAcik = kayit.ses = !sesAcik; sakla(); tazele(); SES.bag(4); });
$('#tesis').addEventListener('click', () => {
  const f = tesisFiyat(kayit.tesis); if (kayit.cuzdan < f) return;
  kayit.cuzdan -= f; kayit.tesis++; sakla(); boya(); SES.tesis(); titre([20, 30, 60]); sars(12); parla = .3;
  bildir(tesisAd(kayit.tesis) + ' kuruldu', 1.6); for (let i = 0; i < g.h.length; i++) { gor[i].zip = 1; sac(i, 4, 200, '#ffe45c'); } tazele();
});
function boya() { const c = GOVDE[(kayit.tesis - 1) % GOVDE.length]; document.documentElement.style.setProperty('--govde', c); $('meta[name=theme-color]').content = c; }
function uzak() { // oyun kapalıyken tesis çalışır
  const s = kayit.son ? Math.min(CONFIG.uzakSaat * 3600, (Date.now() - kayit.son) / 1000) : 0;
  if (s > 60) { const k = s * tesisGelir(kayit.tesis); kayit.cuzdan += k; bildir(`Sen yokken ${sayi(k)} sat kazıldı`, 3); }
  sakla();
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { g.yol = []; pid = null; parmak = null; if (durum === 'oyna') durum = 'ara'; sakla(); }
  else { uzak(); onceki = performance.now(); }
  tazele();
});
addEventListener('pagehide', sakla);
addEventListener('resize', () => { bozuk = true; });
new ResizeObserver(() => { bozuk = true; }).observe($('#ekran'));

/* ---- döngü ---- */
let onceki = performance.now();
function hayaletYol() { // ilk açılışta hamleyi gösteren parmak
  if (kayit.ogren || durum === 'bitti' || g.yol.length) return null;
  const y = ILK_YOL, t = Math.min(y.length - 1, (saat % 2.9) / 1.7 * (y.length - 1)), k = Math.floor(t), f = t - k, s = y[Math.min(k + 1, 5)], r = y.slice(0, k + 1);
  r.uc = { x: mx(y[k]) + (mx(s) - mx(y[k])) * f, y: my(y[k]) + (my(s) - my(y[k])) * f }; return r;
}
function kare(simdi) {
  requestAnimationFrame(kare); // başta istenir: tek karelik hata oyunu dondurmasın
  const gercek = Math.min(.05, Math.max(0, (simdi - onceki) / 1000)); onceki = simdi;
  if (yavasT > 0 && (yavasT -= gercek) <= 0) yavas = 1;
  if (dur > 0) dur -= gercek;
  const dt = dur > 0 ? 0 : gercek * yavas;
  if (durum === 'oyna' && kayit.ogren > 0) { // ilk zincir tamamlanana dek süre işlemez
    adim(g, dt * (kayit.ogren < 3 ? .6 : 1)); olaylar();
    if ((uyariT -= gercek) < 0) { uyariT = .4; if (g.h.some((c, i) => !c.yanik && c.isi > (i === g.kor ? .84 : .9))) SES.uyari(); }
  }
  if (durum === 'bitti') { bitisT += gercek; if (bitisT > .7 && $('#son').hidden) { $('#son').hidden = false; tazele(); } if (Math.random() < gercek * 3) { const i = Math.random() * g.h.length | 0; if (!g.h[i].yanik) { gor[i].zip = .5; } } }
  kayit.cuzdan += tesisGelir(kayit.tesis) * gercek; yazDom('#cuzdan', sayi(kayit.cuzdan) + ' sat');
  if (durum === 'bekle' || durum === 'bitti') tesisCiz();
  if ((sakT += gercek) > 5) { sakT = 0; sakla(); }
  if (notT > 0 && (notT -= gercek) <= 0) $('#not').hidden = true;
  if (gosPuan !== g.puan) { gosPuan += (g.puan - gosPuan) * Math.min(1, gercek * 12); if (Math.abs(g.puan - gosPuan) < 1) gosPuan = g.puan; $('#puan').style.transform = `scale(${1 + Math.min(.12, (g.puan - gosPuan) / (g.puan + 1) * .5)})`; }
  yazDom('#puan', sayi(gosPuan));
  ciz(g, dt, parmak, hayaletYol());
}
boya(); uzak(); turKur(); requestAnimationFrame(kare);
if (document.fonts) document.fonts.ready.then(() => { bozuk = true; });
