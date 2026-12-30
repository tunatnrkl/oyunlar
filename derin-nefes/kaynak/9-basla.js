// Açılış, kayıt, dokunma ve ana döngü.
const KAYIT = 'derin-nefes-1', YEDEK = 'derin-nefes-1-yedek', DEVAM = 'derin-nefes-1-devam', AYAR = 'derin-nefes-ayar';
const oku = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, yazK = (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }, coz = s => { try { const j = JSON.parse(s); return j && typeof j === 'object' && !Array.isArray(j) ? j : null; } catch (e) { return null; } };
function kayitYaz(j) { const e = oku(KAYIT); if (e && coz(e)) yazK(YEDEK, e); if (!yazK(KAYIT, j) && ui) ui.bildir('Kayıt yazılamadı. Telefonda yer aç.', 'uyari'); yazK(DEVAM, j); }
function ayarYaz(o) { yazK(AYAR, JSON.stringify({ ...(coz(oku(AYAR)) || {}), ...o })); }
const kol = new Kol(); let ui, cz, ses, O, basladi = false, sonT = 0, ort = 16, kot = 0, tus = {}, silindi = false;
function devamYaz() { if (O && basladi && !silindi && !O.olu && !O.binis && O.S.basla) yazK(DEVAM, O.kaydet(true)); }

async function hazirla() {
  const D = dunyaKur(); ses = new Ses(); if ((coz(oku(AYAR)) || {}).ses === 0) ses.kapali = true;
  try { cz = new Cizim($('#deniz'), D); await cz.kur(); } catch (e) { $('#acilis-d').textContent = 'Bu cihazda WebGL açılamadı. Başka bir tarayıcı dene.'; console.error(e); return; }
  ui = new Arayuz(cz, ses); const ham = oku(KAYIT); let ana = coz(ham), not = ''; const de = coz(oku(DEVAM));
  if (ham && !ana) { ana = coz(oku(YEDEK)) || de; not = ana ? 'Kayıt bozulmuştu, yedekten onarıldı.' : 'Kayıt okunamadı, yeni oyun açıldı.'; } if (ana) ana = onar(ana);
  const v = de && (!ana || (de.sure || 0) >= ana.sure) ? de : ana; O = new Oyun(D, v, (a, b) => ui.olay(a, b)); if (ana) O.sonKayit = JSON.stringify(ana); ui.O = O; cz.O = O; cz.nefesVer = () => ses.nefesVer(); cz.haritaTam(); cz.kam.x = O.K.x; cz.kam.y = O.K.y;
  if (not) setTimeout(() => ui.bildir(not, 'uzun'), 600); $('#acilis-d').hidden = true; const b = $('#acilis-b'); b.hidden = false; b.textContent = O.S.basla ? 'Devam et' : 'Denize in'; if (O.S.basla) $('#acilis-o').textContent = `${Math.round(O.S.enDerin)} metreye indin, ${sure(O.S.sure)} oynadın`;
  boyutla(); requestAnimationFrame(don); window.DERIN = { O, ui, cz, ses, kol };
}
function baslat() { if (basladi) return; basladi = true; ses.ac(); $('#acilis').classList.add('git'); setTimeout(() => $('#acilis').hidden = true, 700); document.body.classList.add('oyunda'); if (!O.S.basla) ui.anlat(GIRIS, () => { O.S.basla = 1; O.sonKayit = O.kaydet(true); kayitYaz(O.sonKayit); }); }
function sifirla() { silindi = true; try { [KAYIT, YEDEK, DEVAM].forEach(k => localStorage.removeItem(k)); } catch (e) {} location.reload(); }
// Reklam yalnızca oyuncu basınca. Gerçek reklam bağlanacaksa window.reklamGoster(bitince) tanımlanır.
function reklam(bit) { ui.kapat(); if (typeof window.reklamGoster === 'function') return window.reklamGoster(bit); ui.dur = true; const e = $('#reklam'); e.hidden = false; let n = 5; const y = () => { $('#reklam-n').textContent = n; if (n-- <= 0) { e.hidden = true; ui.dur = false; bit(); } else setTimeout(y, 1000); }; y(); }

function don(t) {
  requestAnimationFrame(don); let dt = (t - sonT) / 1000; sonT = t; if (!(dt > 0)) return; if (dt < .25) { ort += (dt * 1000 - ort) * .04; if ((kot += dt) > 2.5) { kot = 0; if (ort > 21 && cz.kalite > .45) { cz.kalite = Math.max(.45, cz.kalite - .15); cz.boyut(); } else if (ort < 17.2 && cz.kalite < 1 && !cz.dustu) { cz.kalite = Math.min(1, cz.kalite + .1); cz.boyut(); cz.arti = (cz.arti || 0) + 1; if (cz.arti > 4) cz.dustu = 1; } } } dt = Math.min(dt, .05);
  const oyna = basladi && !ui.dur && !O.olu && !ui.anB; let g = kol.adim(dt); const kx = (tus.ArrowRight || tus.d ? 1 : 0) - (tus.ArrowLeft || tus.a ? 1 : 0), ky = (tus.ArrowDown || tus.s ? 1 : 0) - (tus.ArrowUp || tus.w ? 1 : 0); if (kx || ky) { const l = Math.hypot(kx, ky); g = { x: kx / l, y: ky / l, m: tus.Shift ? .45 : 1 }; } if (!oyna) g = BOS;
  if (oyna || O.bitis && O.t - O.bitis < 9 && !ui.dur) { const n = dt > .026 ? 2 : 1; for (let i = 0; i < n; i++) O.adim(dt / n, O.bitis && O.t - O.bitis < 9 ? BOS : g); }
  cz.kare(O, ui.dur && !ui.tam ? dt * .15 : dt, g); if (basladi) { ui.adim(dt); ses.adim(dt, O); }
  if ((don.k = (don.k || 0) + dt) > 12) { don.k = 0; devamYaz(); }
}
const BOS = { x: 0, y: 0, m: 0 };
function boyutla() { cz.boyut(); ui.yerles(); }
{ const c = $('#deniz'); let id = null; c.addEventListener('pointerdown', e => { if (id !== null) return; id = e.pointerId; try { c.setPointerCapture(id); } catch (x) {} kol.indir(e.clientX, e.clientY); ses && basladi && ses.ac(); }); c.addEventListener('pointermove', e => { if (e.pointerId === id) kol.oynat(e.clientX, e.clientY); }); for (const a of ['pointerup', 'pointercancel', 'lostpointercapture']) c.addEventListener(a, e => { if (e.pointerId === id) { id = null; kol.kaldir(); } });
  // dükkân açıkken de yana kaydırınca yürünür; dikey kaydırma listeyi oynatır
  const pn = $('#panel'); let pid = null, px = 0, py = 0, yr = false; pn.addEventListener('pointerdown', e => { if (pid === null) { pid = e.pointerId; px = e.clientX; py = e.clientY; yr = false; } }); const son = e => { if (e.pointerId === pid) { pid = null; if (yr) kol.kaldir(); } };
  addEventListener('pointermove', e => { if (e.pointerId !== pid) return; const dx = e.clientX - px, dy = e.clientY - py; if (!yr && Math.abs(dx) > 16 && Math.abs(dx) > Math.abs(dy) * 1.4) { yr = true; kol.indir(px, py); } if (yr) kol.oynat(e.clientX, e.clientY); }); addEventListener('pointerup', son); addEventListener('pointercancel', son);
  addEventListener('keydown', e => { tus[e.key.length === 1 ? e.key.toLocaleLowerCase('en') : e.key] = 1; if ((e.key === ' ' || e.key === 'Enter') && document.activeElement === document.body) { const b = document.querySelector('#kart:not([hidden]) .tus, #eylem .tus:not(:disabled)'); if (b) { e.preventDefault(); b.click(); } } }); addEventListener('keyup', e => { tus[e.key.length === 1 ? e.key.toLocaleLowerCase('en') : e.key] = 0; }); addEventListener('blur', () => { tus = {}; });
  addEventListener('resize', () => cz && ui && O && boyutla()); addEventListener('contextmenu', e => e.preventDefault()); c.addEventListener('webglcontextlost', e => { e.preventDefault(); devamYaz(); location.reload(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { devamYaz(); kol.kaldir(); ses && ses.c && ses.c.suspend(); } else ses && ses.c && ses.c.resume(); }); addEventListener('pagehide', devamYaz); }
hazirla();
