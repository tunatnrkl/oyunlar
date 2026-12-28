const $ = id => document.getElementById(id), bicim = n => n.toLocaleString('tr-TR');
const Kayit = {
  veri: { rekor: 0, hedef: 0, ses: true, oynadi: 0, sikke: 0, tur: 0 },
  oku() { try { Object.assign(this.veri, JSON.parse(localStorage.getItem('kumbara-1')) || {}); } catch {} },
  yaz() { try { localStorage.setItem('kumbara-1', JSON.stringify(this.veri)); } catch {} }
};
Kayit.oku(); Ses.acik = Kayit.veri.ses;
let o, ek, gorunen = 0, bitis = 0, rekorKirildi, basRekor, torbaTik, dersAdim, zaman = 0, agir = 0, kalpT = 0, cuzdan = 0, basSikke = 0;
const acikGok = (n = Kayit.veri.sikke) => CONFIG.kumbara.filter(k => n >= k).length;

function basla() {
  o = new Oyun(Math.random, Kayit.veri.hedef);
  ek = { yakin: null, yakinY: 0, ders: null };
  const acik = acikGok(); Kayit.veri.tur++;
  V.gok = acik < GOK.length - 1 ? acik : Kayit.veri.tur % GOK.length;   // hepsi açılınca sırayla döner
  zeminCiz(); V.ucan.length = 0; V.seri = 0; cuzdan = 0; $('cuzdan').textContent = 0; basSikke = Kayit.veri.sikke;
  gorunen = -1; bitis = 0; rekorKirildi = false; basRekor = Kayit.veri.rekor; torbaTik = 0; parmak.sirada = false;
  V.yazi.length = 0; V.cizgi = o.cizgi / OLCEK; agir = 0;
  dersAdim = Kayit.veri.oynadi ? 0 : 1;
  $('son').classList.remove('acik'); hedefYaz(); siraCiz(o);
}
function hedefYaz() {
  const h = o.hedef, s = bicim(h.say);
  $('hedefYazi').textContent = { kopru: `Hedef: ${s} köprü patlat`, sikke: `Hedef: ${s} sikke topla`, boy: `Hedef: tek seferde ${s} kilo`, seri: `Hedef: seriyi ×${s} yap`, puan: `Hedef: ${s} puan` }[h.tur];
  hedefBar();
}
function hedefBar() { const s = o.hedef.tur === 'puan' ? o.puan : o.hedef.tur === 'seri' ? o.seri : o.hedefSayac; $('hedefBar').style.width = Math.min(100, s / o.hedef.say * 100) + '%'; }

const KADEME = ['KÖPRÜ', 'BÜYÜK', 'DEV', 'DEPREM'];
const olaylar = {
  yeni(e) {
    torbaTik = o.tik; siraCiz(o); if (e.t.renk === ALTIN) Ses.altin(); hedefBar();
    if (dersAdim === 1) { const g = bosluk(); ek.ders = { x0: (e.t.x + e.t.en / 2) / OLCEK, x1: g / OLCEK, yazi: ['SÜRÜKLE, BIRAK'] }; }
    if (parmak.sirada) { parmak.sirada = false; o.nisanAl(parmak.x); o.torba.x = o.sinirla(parmak.x); o.birak(); }
  },
  birak() { Ses.birak(); titre(6); if (dersAdim === 1) { dersAdim = 2; ek.ders = null; } },
  dustu(e) {
    Ses.dustu(e.t.boy); titre(12); V.sars = Math.max(V.sars, 3 + e.t.boy * 2);
    for (let i = 0; i < 26; i++) parcaEkle((e.x + (Math.random() - .5) * e.t.en) / OLCEK, e.y / OLCEK - Math.random() * 5, e.t.renk, 55);
    if (dersAdim === 2) setTimeout(() => { if (dersAdim === 2 && o.kopru === 0) ek.ders = { yazi: ['AYNI RENK', 'DUVARDAN DUVARA'], x0: -99, x1: -99 }; }, 900);
  },
  yapisti(e) { Ses.yapisti(e.oran); yaziEkle('+' + e.kazanc, e.x / OLCEK, e.y / OLCEK - 2, 5, '#fff4e2', .7); },
  kopru(e) {
    dersAdim = 0; ek.ders = null; Kayit.veri.oynadi = 1;
    let ust = BOY, alt = 0; for (const i of e.hucre) { const y = i / EN | 0; if (y < ust) ust = y; if (y > alt) alt = y; }
    ust /= OLCEK; alt /= OLCEK; V.yazi.length = 0;
    const adim = Math.max(1, e.hucre.length / (180 + e.kademe * 170) | 0);
    ek.patla = []; for (let i = 0; i < e.hucre.length; i += adim) { const h = e.hucre[i]; ek.patla.push([h % EN, h / EN | 0, o.g[h] || e.renkler[0]]); }
    ek.patla.sort((a, b) => a[0] - b[0]); ek.guc = 60 + e.kademe * 22;
    V.sars = [8, 14, 22, 36][e.kademe] + Math.min(8, e.seri); V.parla = [.3, .5, .8, 1.2][e.kademe];
    Ses.kopru(e.kademe, e.seri, e.zincir); titre([[25], [40], [30, 30, 60], [60, 30, 60, 30, 140]][e.kademe]);
    const y = Math.max(48, Math.min(114, (ust + alt) / 2));
    if (e.kademe || e.zincir > 1) yaziEkle(e.zincir > 1 ? 'ZİNCİR ' + e.zincir : KADEME[e.kademe], UE / 2, y - 13, 9 + e.kademe * 2.5, e.kademe === 3 ? '#ffcb3a' : '#fff4e2', 1.2 + e.kademe * .2);
    yaziEkle('+' + bicim(e.kazanc), UE / 2, y + 2, 9 + e.kademe * 1.8, css(e.renkler[0], 1.2), 1.3 + e.kademe * .2);
    if (e.renkler.length > 1) yaziEkle('ÇİFT RENK ×2', UE / 2, y + 15, 7, '#ffcb3a', 1.5);
    else if (e.kademe === 3) yaziEkle('ÇİZGİ YÜKSELDİ', UE / 2, y + 16, 7, '#ffcb3a', 1.6);
    sikkeUcur(e, y);
    if (e.kademe === 3) agir = .35;
  },
  hedef(e) { yaziEkle('HEDEF TAMAM', UE / 2, 44, 8, '#ffcb3a', 1.7); yaziEkle('ALTIN TORBA KAZANDIN', UE / 2, 54, 6, '#fff4e2', 1.7); Ses.kutla(); Kayit.veri.hedef = o.hedefNo; Kayit.yaz(); hedefYaz(); },
  alarm(e) {
    parmak.sirada = false; Ses.alarm(); titre([40, 40, 40]);
    yaziEkle(o.sans === 1 ? 'SON TORBA' : `${o.sans} TORBAN KALDI`, UE / 2, 58, o.sans === 1 ? 13 : 9, '#ff6a4d', 1.3);
    if (e.imdat) yaziEkle('İMDAT: ALTIN HER RENGE YAPIŞIR', UE / 2, 69, 5.4, '#ffcb3a', 2.2);
  },
  kurtulus(e) {
    Ses.kutla(); V.parla = 1; V.sars = 14; agir = .5; titre([30, 30, 30, 30, 120]);
    yaziEkle('KURTULDUN', UE / 2, 62, 15, '#ffcb3a', 2); yaziEkle('+' + e.bonus, UE / 2, 76, 9, '#fff4e2', 2);
    for (let i = 0; i < 160; i++) parcaEkle(Math.random() * UE, o.cizgi / OLCEK + Math.random() * 20, 1 + (Math.random() * 6 | 0), 110);
  },
  seriBitti() {},
  bitti(e) {
    bitis = performance.now(); Ses.bitti(); titre(200); V.sars = 18;
    const q = e.yakin; ek.yakin = q; Kayit.veri.oynadi = 1;
    if (q) { let t = 0, n = 0; const kenar = q.sag < EN - 1 ? q.sag : q.sol; for (const i of q.hucre) if (Math.abs(i % EN - kenar) < 2) { t += i / EN | 0; n++; } ek.yakinY = t / n / OLCEK; }
    $('neden').textContent = !q ? 'Kum çizgiyi aştı.' : `${RENKAD[q.renk][0].toLocaleUpperCase('tr')}${RENKAD[q.renk].slice(1)} köprünün yüzde ${Math.min(99, Math.floor((1 - q.bosluk / EN) * 100))} kadarı hazırdı. ${q.sol > 0 && q.sag < EN - 1 ? 'İki uç da açık kaldı.' : q.sol > 0 ? 'Sol uç açık kaldı.' : 'Sağ uç açık kaldı.'}`;
    $('sonPuan').textContent = bicim(o.puan);
    $('fark').textContent = o.puan > basRekor ? (basRekor ? `Yeni rekor! Eskisi ${bicim(basRekor)}` : 'İlk rekorun bu') : `Rekora ${bicim(basRekor - o.puan)} kaldı`;
    Kayit.veri.rekor = Math.max(basRekor, o.puan); Kayit.yaz(); kumbaraYaz();
    setTimeout(() => { if (bitis) { $('son').classList.add('acik'); $('son').offsetWidth; $('kumbBar').style.width = kumbaraOran + '%'; } }, 450);
  }
};
function bosluk() { let a = EN, b = 0; for (let x = 0; x < EN; x++) if (!o.g[(BOY - Math.round(8 * OLCEK)) * EN + x]) { a = Math.min(a, x); b = Math.max(b, x); } return (a + b) / 2; }

/* Sikke hemen kaydedilir; ekrandaki sayaç uçuş bitince artar. */
function sikkeUcur(e, y) {
  if (!e.sikkeYeri.length) return;
  Kayit.veri.sikke += e.sikkeYeri.length; Kayit.yaz();
  e.sikkeYeri.forEach((i, n) => V.ucan.push({ x: V.x + i % EN / OLCEK * V.k, y: V.y + (i / EN | 0) / OLCEK * V.k, t: -.25 - n * .13, vardi() { cuzdan++; const c = $('cuzdan'); c.textContent = cuzdan; c.classList.remove('zip'); c.offsetWidth; c.classList.add('zip'); Ses.sikke(n); titre(15); } }));
  const s = e.sikkeYeri.length;
  if (s > 1 && !e.hazine) yaziEkle(`${s} SİKKE +${bicim(e.sikkePuan)}`, UE / 2, y - 27, 9, '#ffd24a', 1.6);
  if (e.hazine) { yaziEkle('HAZİNE', UE / 2, 34, 15, '#ffd24a', 2); yaziEkle('ALTIN TORBA GELİYOR', UE / 2, 45, 6, '#fff4e2', 2); Ses.kutla(); agir = .4; for (let k = 0; k < 120; k++) parcaEkle(Math.random() * UE, 40 + Math.random() * 40, ALTIN, 120); }
}
let kumbaraOran = 0;
function kumbaraYaz() {
  const K = CONFIG.kumbara, n = Kayit.veri.sikke, a = acikGok(), eski = acikGok(basSikke), alt = a ? K[a - 1] : 0;
  kumbaraOran = a > eski || a >= K.length ? 100 : (n - alt) / (K[a] - alt) * 100;
  $('kumbYazi').textContent = a > eski ? `Yeni gökyüzü açıldı: ${GOK[a].ad}` : a >= K.length ? `Kumbaranda ${bicim(n)} sikke var` : `${GOK[a + 1].ad} gökyüzüne ${K[a] - n} sikke`;
  $('kumbBar').style.width = (a > eski ? 0 : Math.max(0, basSikke - alt) / ((K[a] || n) - alt) * 100) + '%';
}

/* Tek parmak: sürükle nişan al, bırak düşür. Yeni torba gelmeden dokunursan hamle sıraya girer. */
const parmak = { x: EN / 2, basTik: 0, basili: false, sirada: false, id: null };
const alanX = e => (e.clientX - V.x) / V.k * OLCEK;
tuval.addEventListener('pointerdown', e => {
  Ses.uyan(); if (parmak.basili) return;
  if (bitis) { if (performance.now() - bitis > 650) { basla(); Ses.tik(); } return; }
  parmak.basili = true; parmak.id = e.pointerId; parmak.basTik = o.tik; parmak.x = alanX(e); o.nisanAl(parmak.x); Ses.tik();
  try { tuval.setPointerCapture(e.pointerId); } catch {}
});
tuval.addEventListener('pointermove', e => {
  if (parmak.basili ? e.pointerId !== parmak.id : e.pointerType !== 'mouse') return;
  if (bitis) return; parmak.x = alanX(e); o.nisanAl(parmak.x);
});
tuval.addEventListener('pointerup', e => {
  if (!parmak.basili || e.pointerId !== parmak.id) return; parmak.basili = false; if (bitis) return;
  // Torba parmak basılıyken kendi patladıysa, hemen gelen yenisi yanlışlıkla düşmesin.
  if (o.torba) { if (parmak.basTik >= torbaTik || o.tik - torbaTik > 15) o.birak(); }
  else if (parmak.basTik > torbaTik && !o.sans) parmak.sirada = true;
});
tuval.addEventListener('pointercancel', () => { parmak.basili = false; });
addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => {
  if (e.target.id === 'ses') return;
  Ses.uyan(); const y = { ArrowLeft: -4 * OLCEK, ArrowRight: 4 * OLCEK }[e.key];
  if (y) { o.nisanAl(Math.max(0, Math.min(EN, o.nisan + y))); e.preventDefault(); }
  if ((e.key === ' ' || e.key === 'ArrowDown' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); if (bitis) { if (performance.now() - bitis > 650) basla(); } else o.birak(); }
});
$('ses').setAttribute('aria-pressed', Ses.acik);
$('ses').addEventListener('click', () => { Ses.uyan(); Ses.acik = Kayit.veri.ses = !Ses.acik; $('ses').setAttribute('aria-pressed', Ses.acik); Kayit.yaz(); Ses.tik(); });
addEventListener('resize', () => { olcekle(); siraCiz(o); });

let son = 0, birikim = 0;
function kare(t) {
  const dt = Math.min(.05, (t - son) / 1000 || 0); son = t; zaman += dt * 1000;
  agir = Math.max(0, agir - dt); birikim += dt * (agir > 0 ? .35 : 1);
  while (birikim >= 1 / 60) {
    birikim -= 1 / 60; o.adim();
    while (o.olay.length) { const e = o.olay.shift(); olaylar[e.ad](e); }
  }
  if (ek.patla) { const x = o.yanma ? o.yanma.x : EN; while (ek.patla.length && ek.patla[0][0] < x) { const p = ek.patla.shift(); parcaEkle(p[0] / OLCEK, p[1] / OLCEK, p[2], ek.guc); } if (!ek.patla.length) ek.patla = null; }
  if (o.sans && !bitis) { kalpT -= dt; if (kalpT <= 0) { kalpT = .4 + o.sans * .22; Ses.kalp(); } }
  if (gorunen !== o.puan) {
    gorunen = Math.abs(o.puan - gorunen) < 6 ? o.puan : gorunen + (o.puan - gorunen) * Math.min(1, dt * 9);
    $('puan').textContent = bicim(Math.round(gorunen / 5) * 5);
    if (o.puan > basRekor && basRekor && !rekorKirildi) { rekorKirildi = true; yaziEkle('YENİ REKOR', UE / 2, 46, 11, '#ffcb3a', 1.8); Ses.kutla(); }
    $('rekor').textContent = o.puan > basRekor && basRekor ? 'Yeni rekor!' : o.puan > basRekor * .4 && basRekor ? `Rekora ${bicim(basRekor - o.puan)} kaldı` : `Rekor ${bicim(basRekor)}`;
  }
  ciz(o, zaman, dt, ek);
  requestAnimationFrame(kare);
}
olcekle(); basla();
document.fonts?.ready.then(() => siraCiz(o));
document.fonts?.load("20px 'Saira Stencil One'").then(() => siraCiz(o)).catch(() => {});
requestAnimationFrame(kare);
