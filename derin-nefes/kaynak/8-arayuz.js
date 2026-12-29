// Arayüz: göstergeler, dükkânlar, harita, defter, kartlar. Oyunu durdurmaz (harita, kart ve ölüm hariç).
const $ = s => document.querySelector(s), kon = {};
const YIKON = { harita: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14"/>', defter: '<path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z M5 18a2 2 0 0 1 2-2h12 M9 8h6"/>', ses: '<path d="M4 10v4h4l5 4V6L8 10z M16 9a4 4 0 0 1 0 6 M18.5 6.5a8 8 0 0 1 0 11"/>', sessiz: '<path d="M4 10v4h4l5 4V6L8 10z M17 9.5l5 5 M22 9.5l-5 5"/>' };
const svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${YIKON[k]}</svg>`;
const say = n => para(n);

class Arayuz {
  constructor(cz, ses) { this.cz = cz; this.ses = ses; this.panel = null; this.sec = {}; this.don = 0; this.kart = []; this.dur = false; this.ikonlar = {}; this.th = 0; $('#b-harita').innerHTML = svg('harita'); $('#b-defter').innerHTML = svg('defter'); this.sesTus();
    document.addEventListener('click', e => { const t = e.target.closest('[data-e]'); if (!t || t.disabled) return; this.ses.ac(); this.tik(t.dataset.e, t.dataset.v, t); }); }
  sesTus() { const b = $('#b-ses'); b.innerHTML = svg(this.ses.kapali ? 'sessiz' : 'ses'); b.setAttribute('aria-label', this.ses.kapali ? 'Sesi aç' : 'Sesi kapat'); }
  ikon(ad, b = 44) { const k = ad + b; if (!this.ikonlar[k]) { const f = KARE[ad]; if (!f) return ''; const c = document.createElement('canvas'), q = Math.min(2, devicePixelRatio || 1); c.width = c.height = b * q; const o = Math.min(b * q / f[3], b * q / f[4]); c.getContext('2d').drawImage(this.cz.img[f[0]], f[1], f[2], f[3], f[4], (b * q - f[3] * o) / 2, (b * q - f[4] * o) / 2, f[3] * o, f[4] * o); this.ikonlar[k] = c.toDataURL(); } return `<img src="${this.ikonlar[k]}" width="${b}" height="${b}" alt="" draggable="false">`; }
  // ---- göstergeler
  adim(dt) {
    const O = this.O, S = O.S, K = O.K; if ((this.th -= dt) > 0) return; this.th = .08; const eh = O.enHava(), yz = K.mod === 'yuz' && K.y > .3;
    this.yaz('#hava-n', Math.ceil(S.hava)); this.gen('#hava-c', S.hava / eh); const g = $('#hava-g'); g.style.left = kis(0, 100, O.gerek / eh * 100) + '%'; g.hidden = !yz || O.gerek < .5; this.sinif('#hava', 'az', yz && !!O.uyar.h1); this.sinif('#hava', 'kritik', yz && !!O.uyar.h2);
    this.gen('#can-c', S.can / O.enCan()); this.yaz('#can-n', Math.ceil(S.can)); this.sinif('#can', 'az', S.can < O.enCan() * .3); this.gen('#isi-c', S.isi); $('#isi').hidden = S.isi > .985;
    this.yaz('#para', say(S.para)); const y = O.yuk(), ey = O.enYuk(); this.yaz('#yuk', `${y}/${ey} kg`); this.sinif('#yukk', 'dolu', y >= ey * .92);
    const de = $('#derin'); de.hidden = !yz; if (yz) { const bs = O.basSinir(), is = O.isiSinir(), ust = Math.max(Math.min(bs, SON_DIP + 6) * 1.12, K.y * 1.02, is * 1.05); $('#derin-i').style.top = K.y / ust * 100 + '%'; this.yaz('#derin-n', Math.round(K.y) + ' m'); const b = $('#derin-b'), s = $('#derin-s'); b.style.top = Math.min(100, bs / ust * 100) + '%'; s.style.top = Math.min(100, is / ust * 100) + '%'; $('#derin-k').style.top = Math.min(100, bs / ust * 100) + '%'; this.sinif('#derin', 'ez', K.y > bs - 3); this.sinif('#derin', 'us', K.y > is - 2 && S.isi < 1); }
    const h = O.hedef(), hy = h ? h.y : ''; if (hy !== this.hy) { this.hy = hy; $('#hedef-y').textContent = hy; } this.gen('#hedef-c', h ? h.o : 0); $('#hedef').hidden = !h || !!O.savas;
    const w = O.savas; $('#bekci').hidden = !w; if (w) { const B = BEKCI[w.no]; this.yaz('#bekci-a', B.ad); this.gen('#bekci-c', w.can / B.can); this.sinif('#bekci', 'zayif', w.st === 'yorgun'); this.yaz('#bekci-n', w.st === 'yorgun' ? 'Yoruldu, parlayan yeri kes' : 'Kızaran yerden çekil'); }
    const l = O.eylemler(), k = JSON.stringify(l) + (this.panel || ''); if (k !== this.ek) { this.ek = k; const ana = l.filter(e => !e.yan && !(e.id === 'ac' && this.panel === e.b)); $('#eylem').innerHTML = ana.map((e, i) => `<button class="tus${e.nokta ? ' nokta' : ''}" data-e="eylem" data-v="${l.indexOf(e)}" ${e.kapali ? 'disabled' : ''}>${e.ad}${e.alt ? `<small>${e.alt} para</small>` : ''}</button>`).join(''); $('#yan').innerHTML = l.filter(e => e.yan).map(e => `<button class="yan" data-e="eylem" data-v="${l.indexOf(e)}" aria-label="${e.ad}">${this.ikon(e.id === 'balon' ? 'canta' + S.don[5] : e.id, 40)}${e.n ? `<b>${e.n}</b>` : ''}<span>${{ balon: 'Yolla', yedek: 'Tüp', fisek: 'Fişek', patlat: 'Patlat' }[e.id]}</span></button>`).join(''); }
    const v = K.dok > .5 ? 1 : 0, ez = O.ezik ? 1 : 0, us = S.isi < .35 ? 1 : 0, bo = yz && O.uyar.h2 ? 1 : 0; const c = v ? 'vur' : ez ? 'ez' : bo ? 'bog' : us ? 'us' : ''; if (c !== this.vc) { this.vc = c; $('#perde').className = c; }
    if (this.panel) { const u = this.panelX; if (!O.eylemler || K.mod !== 'yuru' || Math.abs(K.x - u) > .7) this.kapat(); else this.panelAdim(); }
    this.ipucu();
  }
  yaz(s, v) { const k = kon[s] || (kon[s] = {}); if (k.v !== v) { k.v = v; $(s).textContent = v; } }
  gen(s, v) { v = Math.round(kis(0, 1, v) * 1000) / 1000; const k = kon[s] || (kon[s] = {}); if (k.g !== v) { k.g = v; $(s).style.transform = `scaleX(${v})`; } }
  sinif(s, c, v) { const k = kon[s] || (kon[s] = {}); if (k[c] !== v) { k[c] = v; $(s).classList.toggle(c, v); } }
  ipucu() { // ilk dakikalar: tek satır, yapınca kaybolur
    const O = this.O, S = O.S, K = O.K, i = S.tanit; let y = ''; if (O.savas || this.panel) y = '';
    else if (!S.kazanc) { if (K.mod === 'yuru' && !O.yuk()) y = Math.abs(K.x + 7) < 1.2 && !S.dalis ? 'Parmağını sağa kaydır, denize yürü.' : S.dalis ? '' : 'Sağa devam et, suya gir.'; else if (K.mod === 'yuz' && !O.yuk()) y = K.y < 3 ? 'İttiğin yöne yüzersin. Aşağı in.' : 'Parlayan şeylerin yanına git.'; else if (O.kesim) y = 'Yanında kal, kesici kendi keser.'; else if (K.mod === 'yuz' && O.yuk() >= 4 && O.yuk() < O.enYuk() * .7) y = 'Beyaz çizgi, dönüş için gereken hava.'; else if (K.mod === 'yuz' && O.yuk() >= O.enYuk() * .7) y = 'Çantan doluyor. Kıyıya dön.'; else if (O.yuk()) y = 'Sola yürü, Alım dükkânında sat.'; }
    else if (S.don.every(d => !d) && K.mod === 'yuru' && S.para >= 32) y = 'Sola yürü, Donanım dükkânına bak.'; else if (!i.kayitOldu && K.mod === 'yuru' && S.dalis && Math.abs(K.x + 9) < 9 && O.kirli) y = 'Kayıt çanını çal, ölünce buraya dönersin.';
    if (y !== this.ip) { this.ip = y; const e = $('#ipucu'); e.textContent = y; e.hidden = !y; }
  }
  bildir(y, tur = '') { const k = $('#bildirim'); if (k.lastChild && k.lastChild.textContent === y) return; const e = document.createElement('div'); e.className = tur; e.textContent = y; k.append(e); while (k.children.length > 3) k.firstChild.remove(); setTimeout(() => e.remove(), tur === 'uzun' ? 5200 : 2600); }
  yuzen(html, x, y) { const cz = this.cz, e = document.createElement('div'); e.className = 'yuzen'; e.innerHTML = html; e.style.left = kis(60, cz.w - 60, (x - cz.kam.x) * cz.kam.s + cz.w / 2) + 'px'; e.style.top = kis(90, cz.h - 90, (y - cz.kam.y) * cz.kam.s + cz.h / 2) + 'px'; $('#yuzenler').append(e); setTimeout(() => e.remove(), 1300); }
  // ---- oyun olayları
  olay(ad, v) {
    const O = this.O, cz = this.cz, s = this.ses, K = O ? O.K : null;
    switch (ad) {
      case 'su': s.cal('su'); for (let i = 0; i < 22; i++) cz.par(v.x + (Math.random() - .5) * 1.4, .1, { no: 0, b: .07, vx: (Math.random() - .5) * 3, vy: -2 - Math.random() * 3 * v.g, yc: 9, t: .9, r: [.8, .95, 1], s: .8 }); cz.kabarcik(v.x, .8, 14, .16); break;
      case 'bolge': { const b = BOLGE[v]; $('#bolge').innerHTML = `<small>${b.y} metre</small><b>${b.ad}</b><span>${b.kural}</span>`; $('#bolge').className = ''; void $('#bolge').offsetWidth; $('#bolge').className = 'gor'; s.cal('bolge'); break; }
      case 'bilgi': this.bildir(v.y, v.k); if (v.k === 'ger') s.cal('olmaz'); break;
      case 'kazi': { s.cal('kazi'); const z = bolgeNo(v.y); cz.tozKaldir(v.x, v.y, 2, TAS_R[z][0], .16); for (let i = 0; i < 2; i++) cz.par(v.x, v.y, { b: .035, vx: -v.dx * 3 + (Math.random() - .5) * 4, vy: -v.dy * 3 + (Math.random() - .5) * 4, t: .35, r: [1, .8, .45] }); break; }
      case 'kir': s.cal('kir'); cz.sars = .18; cz.tozKaldir(v.x, v.y, 12, TAS_R[bolgeNo(v.y)][0], .5); break;
      case 'kes': s.cal('kes'); for (let i = 0; i < 3; i++) cz.par(v.x + (Math.random() - .5) * .3, v.y + (Math.random() - .5) * .3, { b: .04, vx: (Math.random() - .5) * 5, vy: (Math.random() - .5) * 5, yc: 2, t: .4, r: [1, .85, .5] }); break;
      case 'al': { s.cal('al', DNO[v.d.id]); this.yuzen(`${this.ikon(v.d.id, 34)}<b>${v.d.ad}</b><small>${v.d.f} para, ${v.d.kg} kg</small>`, v.x, v.y - .5); for (let i = 0; i < 8; i++) cz.par(v.x, v.y, { b: .06, vx: (Math.random() - .5) * 3, vy: (Math.random() - .5) * 3, t: .6, r: [1, .92, .65] }); if (v.ilk) this.bildir(`İlk kez: ${v.d.ad}`); this.titre(8); break; }
      case 'dolu': s.cal('dolu'); this.bildir('Çantan dolu. Yüzeye dön.', 'uyari'); break;
      case 'ozel': s.cal('bul'); this.titre(20); if (v.tur === 'sayfa') this.sayfaAc(v.no); else if (v.tur === 'kemik') this.kartKoy({ r: `fosil${v.no >> 2}_${v.no & 3}`, b: `${FOSIL[v.no >> 2].ad}: ${KEMIK_AD[v.no & 3]}`, y: O.S.bina.muze ? `${[0, 1, 2, 3].filter(i => O.don('kemik', (v.no >> 2) * 4 + i)).length}/4 parça oldu. Dördü tamamlanınca: ${FOSIL[v.no >> 2].guc}.` : 'Eski bir kemik. Kasabada müze kurulunca yerini bulur.' }); else { const d = DALGIC[v.no]; this.kartKoy({ r: 'k_' + ['beko', 'duru', 'sarp', 'yaman', 'ilgin'][v.no], b: `${d.ad} kurtuldu`, a: d.is, y: `"${d.soz}" ${d.ne}` }); } break;
      case 'gizli': s.cal('bul'); this.bildir('Gizli batığı buldun!', 'iyi'); break;
      case 'hasar': s.cal('hasar'); cz.sars = .3; this.yuzen(`<b class="eksi">-${v.n} can</b>`, K.x, K.y - 1); this.titre(60); break;
      case 'havaAz': s.cal('havaAz'); this.bildir(`Havan azalıyor. Dönüşe ${v} sn gerek.`, 'uyari'); break;
      case 'havaKritik': s.cal('havaAz'); this.bildir('Şimdi dön! Kabarcık izini izle.', 'uyari'); this.titre(40); break;
      case 'kart': if (v.k === 'hava') break; this.tehlikeKart(v); break;
      case 'kopek': s.cal('kopek'); this.bildir('Köpekbalığı seni duydu. Yana kaç!', 'uyari'); break;
      case 'savas': s.cal('savas'); cz.sars = .4; break;
      case 'savasBitti': this.bildir('Bekçi yerine döndü.'); break;
      case 'isaret': s.cal('isaret'); break;
      case 'vurus': case 'carpma': if (!s.sik('v', 150)) { s.cal('vurus'); cz.sars = .25; } if (v && v.x && v.tip === 'daire') cz.tozKaldir(v.x, v.y, 10, [.6, .5, .4], .6); break;
      case 'yorgun': s.cal('yorgun'); break;
      case 'bekciYendi': s.cal('zafer'); this.titre(120); this.kartKoy({ r: ['b_yengec', 'b_muren', 'b_fener', 'b_kaplum', 'b_ahtapot'][v], b: `${BEKCI[v].ad} yolu açtı`, y: 'Kapı açıldı. Canın kalıcı olarak 10 arttı. Dönünce çanı çal, kaydet.' }); break;
      case 'zincir': s.cal('zincir'); cz.sars = 1.2; this.bildir(['Zincir koptu. Taş kıpırdadı.', 'İkinci zincir de gitti.', ''][[0, 0, 1, 0][[0, 1, 1, 2, 1, 2, 2, 3][O.S.zincir]]] || 'Bir şey uyanıyor.', 'uzun'); break;
      case 'son': s.cal('son'); cz.sars = 2; cz.bak = [36, 629]; setTimeout(() => this.sonsoz(), 6500); break;
      case 'doldu': s.cal('doldu'); if (K.mod === 'yuru') this.bildir('Hava ve can doldu.', 'iyi'); cz.kabarcik(K.x, K.y, 10, .1); break;
      case 'kaydet': kayitYaz(v); if (!O.olu) { s.cal('kaydet'); O.S.tanit.kayitOldu = 1; this.bildir('Kaydedildi.', 'iyi'); } break;
      case 'kuruldu': s.cal('kuruldu'); this.titre(40); this.bildir(`${v.ad} açıldı. ${v.neden}.`, 'uzun'); cz.tozKaldir(v.x, -1.5, 26, [.8, .7, .55], .6); break;
      case 'can': s.cal('can'); break;
      case 'balon': s.cal('kabarcik'); s.kabarcik(14); cz.kabarcik(v.x, v.y, 26, .22); this.bildir('Yükün ambara gidiyor.', 'iyi'); break;
      case 'fisek': s.cal('fisek'); break;
      case 'bomba': this.bildir('3 saniye. Uzaklaş!', 'uyari'); break;
      case 'patla': s.cal('patla'); cz.sars = .9; cz.parla = .5; cz.px = v.x; cz.py = v.y; cz.tozKaldir(v.x, v.y, 40, [.7, .55, .4], 1.1); cz.kabarcik(v.x, v.y, 24, .3); break;
      case 'istasyon': s.cal('can'); this.bildir(`${BOLGE[v].ad} çanı bağlandı.`, 'iyi'); break;
      case 'sat': s.cal('sat'); this.bildir(`+${say(v)} para`, 'iyi'); break;
      case 'donanim': s.cal('donanim'); break; case 'urun': if (!this.panel || this.panel === 'atolye') s.cal('urun'); if (O.K.mod === 'yuz') this.bildir(`Atölye: ${v.ad} hazır`); break;
      case 'uret': s.cal('kes'); break; case 'takas': s.cal('takas'); break; case 'market': s.cal('sat'); break;
      case 'olum': s.cal('olum'); this.kapat(); setTimeout(() => this.olumAc(v), 900); break;
      case 'kiyi': break;
    }
    if (this.panel && ['urun', 'donanim', 'uret', 'takas', 'market', 'sat', 'kuruldu'].includes(ad)) this.ciz();
  }
  titre(n) { try { navigator.vibrate && !this.ses.kapali && navigator.vibrate(n); } catch (e) {} }
  // ---- düğmeler
  tik(e, v, t) {
    const O = this.O, s = this.ses;
    if (e === 'eylem') { const q = O.eylemler()[+v]; if (!q) return; if (q.id === 'ac') return this.ac(q.b); if (!O.eylem(q)) s.cal('olmaz'); this.ek = ''; this.th = 0; if (q.id === 'yap' && O.S.bina[q.b]) this.ac(q.b); return; }
    if (e === 'ses') { s.sustur(!s.kapali); this.sesTus(); ayarYaz({ ses: s.kapali ? 0 : 1 }); return; }
    if (e === 'hedef') { O.hedefNo++; this.th = 0; return s.cal('tik'); }
    if (e === 'harita') return this.tam === 'harita' ? this.tamKapat() : this.haritaAc(); if (e === 'defter') return this.tam === 'defter' ? this.tamKapat() : this.defterAc(v || 'sayfa'); if (e === 'tamkapat') return this.tamKapat();
    if (e === 'kart') return this.kartKapat(); if (e === 'sonkayit') return this.olumBitir(); if (e === 'basla') return baslat(); if (e === 'ileri') return this.anlatIleri();
    if (e === 'sifirla') { if (t.dataset.k) return sifirla(); t.dataset.k = 1; t.textContent = 'Emin misin? Her şey silinir.'; return; }
    if (e === 'artir' || e === 'azalt') { const n = this.sec[v] || 0; this.sec[v] = kis(0, O.var(v), n + (e === 'artir' ? 1 : -1)); s.cal('tik'); return this.ciz(); }
    if (e === 'tumu') { this.sec[v] = this.sec[v] ? 0 : O.var(v); s.cal('tik'); return this.ciz(); }
    if (e === 'hepsi') { const l = this.satilik(), dolu = l.every(k => this.sec[k] === O.var(k)); for (const k of l) this.sec[k] = dolu ? 0 : O.var(k); s.cal('tik'); return this.ciz(); }
    if (e === 'sat') { const l = this.sec; if (O.sat(l, 1)) { this.sec = {}; this.ciz(); } return; }
    if (e === 'reklam') { const l = { ...this.sec }; reklam(() => { if (O.sat(l, 1.25)) { this.sec = {}; if (this.panel) this.ciz(); } }); return; }
    if (e === 'don') { this.don = +v; s.cal('tik'); return this.ciz(); } if (e === 'donal') { if (!O.donAl(this.don)) s.cal('olmaz'); return; }
    if (e === 'uret') { const [id, n] = v.split(':'); if (!O.uret(id, +n)) s.cal('olmaz'); return; } if (e === 'takas') { if (!O.takas(v, 1)) s.cal('olmaz'); return; } if (e === 'market') { if (!O.marketAl(v)) s.cal('olmaz'); return; }
    if (e === 'canla') { this.kapat(); if (!O.canla(+v)) s.cal('olmaz'); return; } if (e === 'fosil') { this.fos = +v; s.cal('tik'); return this.ciz(); }
    if (e === 'sayfa') return this.sayfaAc(+v, 1);
  }
  // ---- dükkânlar
  ac(b) { const O = this.O; this.panel = b; this.panelX = O.K.x; this.sec = {}; if (b === 'alim' || b === 'atolye' || b === 'koy' || b === 'donanim') { const c = { ...O.S.canta }; if (O.yuk() && (b !== 'donanim')) O.ambar(); if (b === 'alim') { const h = !O.S.bina.atolye; for (const k of this.satilik()) this.sec[k] = h ? O.var(k) : Math.min(c[k] || 0, O.var(k)); this.ilk = { ...this.sec }; for (const k in this.ilk) this.ilk[k] = this.ilk[k] ? 1 : 0; } } this.ses.cal('tik'); const p = $('#panel'); p.className = 'p-' + b; p.style.backgroundImage = `url(${RES['ic_' + b]})`; p.hidden = false; this.ciz(1); this.yerles(); this.ek = ''; }
  kapat() { if (!this.panel) return; this.panel = null; $('#panel').hidden = true; this.yerles(); this.ek = ''; }
  yerles() { const y = innerWidth > innerHeight, p = $('#panel'); const r = this.panel ? p.getBoundingClientRect() : null; this.cz.altBosluk = r && !y ? r.height : 0; this.cz.yanBosluk = r && y ? r.width : 0; document.body.classList.toggle('panelli', !!r); }
  satilik() { const O = this.O; return [...DEGERLI, ...URUN].map(d => d.id).filter(k => O.var(k) > 0); }
  ciz(bas) { const p = $('#panel-i'), k = bas ? 0 : p.scrollTop, yk = !bas && p.querySelector('.kay') ? p.querySelector('.kay').scrollLeft : 0; p.innerHTML = this['p_' + this.panel](); p.scrollTop = k; const y = p.querySelector('.kay'); if (y) y.scrollLeft = yk; if (this.panel === 'donanim') this.manken($('#manken'), this.O.S.don, this.don); if (this.panel === 'muze') this.iskelet($('#iskelet'), this.fos || 0); }
  cuzdan() { return `<div class="cuzdan">${say(this.O.S.para)} para</div>`; }
  p_alim() {
    const O = this.O, l = this.satilik().sort((a, b) => (this.ilk[b] || 0) - (this.ilk[a] || 0)); let t = 0; for (const k of l) t += (this.sec[k] || 0) * FIYAT[k]; const eg = l.length ? Math.min(9, 1 + Math.sqrt(t) / 9) : 0;
    const kasa = l.map(k => { const n = this.sec[k] || 0, v = O.var(k); return `<div class="kasa${n ? ' secik' : ''}"><button class="yigin" data-e="tumu" data-v="${k}" aria-label="${AD[k]} seç">${Array.from({ length: Math.min(5, v) }, (_, i) => `<i style="left:${50 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 15}%;z-index:${5 - i}">${this.ikon(k, 40)}</i>`).join('')}</button><b>${AD[k]}</b><span class="adet"><button data-e="azalt" data-v="${k}" aria-label="Azalt" ${n ? '' : 'disabled'}>−</button><em>${n}/${v}</em><button data-e="artir" data-v="${k}" aria-label="Artır" ${n < v ? '' : 'disabled'}>+</button></span><span class="hesap">${n || v} × ${say(FIYAT[k])} <strong>${say((n || v) * FIYAT[k])}</strong></span></div>`; }).join('');
    return `<header><h2>Alım</h2>${this.cuzdan()}</header>${l.length ? `<div class="kasalar">${kasa}</div>` : '<p class="bos">Terazi boş. Denizden bir şey getir, tartalım.</p>'}<footer class="tezgah" style="--eg:${eg}deg">${l.length ? `<button class="ince" data-e="hepsi">${l.every(k => this.sec[k] === O.var(k)) ? 'Hiçbiri' : 'Hepsi'}</button>` : ''}<div class="toplam"><small>Toplam</small><b>${say(t)}</b></div><button class="tus altin" data-e="sat" ${t ? '' : 'disabled'}>Sat</button>${t ? `<button class="reklam" data-e="reklam">Reklam izle, %25 fazla al <b>${say(t * 1.25)}</b></button>` : ''}</footer>`;
  }
  p_donanim() {
    const O = this.O, S = O.S, g = this.don, d = DONANIM[g], s = S.don[g]; const as = i => { const q = DONANIM[i], v = S.don[i], hz = O.alinir(i); return `<button class="aski${i === g ? ' sec' : ''}${hz ? ' hazir' : ''}" data-e="don" data-v="${i}">${this.ikon(PARCA_R[i] + v, 40)}<b>${q.ad}</b><small>${v}/12</small></button>`; };
    let alt; if (s >= 12) alt = `<p class="etiket"><b>${d.ad}</b> en üst seviyede.</p>`; else { const b = bedel(g, s + 1); const f = (v, i) => i === 5 || i === 0 ? v : v; alt = `<div class="etiket"><div class="fark"><b>${d.ad} ${s + 1}</b><span>${d.ne}</span><span class="ok">${String(d.d[s]).replace('.', ',')} <i>→</i> <strong>${String(d.d[s + 1]).replace('.', ',')}</strong> ${d.birim}</span>${g === 1 ? `<span class="ok">${d.can[s]} <i>→</i> <strong>${d.can[s + 1]}</strong> can</span>` : ''}${g === 3 ? this.kesNot(s + 1) : ''}</div><div class="ucret">${b.para ? `<span class="${S.para < b.para ? 'yok' : ''}">${say(b.para)} para</span>` : Object.entries(b.mal).map(([k, n]) => `<span class="mal ${O.var(k) < n ? 'yok' : ''}">${this.ikon(k, 30)}${O.var(k)}/${n} ${AD[k]}</span>`).join('')}<button class="tus altin" data-e="donal" ${O.alinir(g) ? '' : 'disabled'}>${b.para ? 'Al' : 'Yaptır'}</button></div></div>`; }
    return `<header><h2>Donanım</h2>${this.cuzdan()}</header><div class="giydir"><div>${as(0)}${as(1)}${as(2)}</div><canvas id="manken" width="300" height="560"></canvas><div>${as(3)}${as(4)}${as(5)}</div></div>${alt}`;
  }
  kesNot(v) { const z = Object.keys(KABUK_SEV).find(q => KABUK_SEV[q] === v); return z ? `<span class="not">${BOLGE[z].ad} girişindeki tabakayı kırar.</span>` : ''; }
  p_atolye() {
    const O = this.O, T = O.S.tez; const tz = l => { const j = l[0]; if (!j) return '<div class="ors bos">Boş tezgâh</div>'; const u = URUN.find(q => q.id === j.u); return `<div class="ors">${this.ikon(j.u, 46)}<div><b>${u.ad}</b><small>${j.n} tane${l.length > 1 ? `, sırada ${l.slice(1).reduce((t, q) => t + q.n, 0)}` : ''}</small><span class="cub"><i class="tezc" style="transform:scaleX(${j.t / u.t})"></i></span></div></div>`; };
    const gor = URUN.filter(u => Object.keys(u.g).every(k => O.S.tanit['d_' + k]) || O.var(u.id)), giz = URUN.length - gor.length;
    return `<header><h2>Atölye</h2>${this.cuzdan()}</header><div class="orsler">${tz(T[0])}${O.don('dalgic', 2) ? tz(T[1]) : ''}</div><p class="kisa">Sen dalarken de çalışır.</p><div class="ozalitler">${gor.map(u => { const y = O.yeter(u.g, 5); return `<div class="ozalit${y ? '' : ' eksik'}"><div class="cizim">${this.ikon(u.id, 52)}</div><b>${u.ad} <small>${O.var(u.id) ? `(${O.var(u.id)} var)` : ''}</small></b><div class="mal">${Object.entries(u.g).map(([k, n]) => `<span class="${O.var(k) < n ? 'yok' : ''}">${this.ikon(k, 26)}${O.var(k)}/${n}</span>`).join('')}</div><div class="iki"><button data-e="uret" data-v="${u.id}:1" ${y ? '' : 'disabled'}>Yap</button><button data-e="uret" data-v="${u.id}:5" ${y > 1 ? '' : 'disabled'}>${Math.max(2, y)} yap</button></div></div>`; }).join('')}</div>${giz ? `<p class="kisa">${giz} çizim daha var. Yeni şeyler buldukça açılır.</p>` : ''}`;
  }
  p_koy() { const O = this.O; const gerek = {}; DONANIM.forEach((d, i) => { if (O.S.don[i] < 6 || O.S.don[i] >= 12) return; const b = bedel(i, O.S.don[i] + 1).mal; for (const k in b) if (O.var(k) < b[k]) gerek[k] = 1; });
    return `<header><h2>Köy takası</h2></header><p class="kisa">Tablo hep aynıdır. Satıra dokun, takas olsun.</p><div class="kilim">${MALZEME.map(m => { const v = O.yeter(m.g); return `<button data-e="takas" data-v="${m.id}" class="${v ? 'olur' : ''}" aria-disabled="${!v}">${Object.entries(m.g).map(([k, n]) => `<span class="${O.var(k) < n ? 'yok' : ''}">${this.ikon(k, 36)}<small>${n} ${AD[k]}</small><em>${O.var(k)} var</em></span>`).join('<i>+</i>')}<i>=</i><span class="al">${this.ikon(m.id, 40)}<small>${m.ad}</small><em>${O.var(m.id)} var</em></span>${gerek[m.id] ? '<u>Lazım</u>' : ''}</button>`; }).join('')}</div>`; }
  p_market() { const S = this.O.S; return `<header><h2>Market</h2>${this.cuzdan()}</header><div class="raflar">${MARKET.map(m => `<div class="raf"><div class="mal">${Array.from({ length: Math.max(1, S.esya[m.id]) }, () => this.ikon(m.id, 58)).join('')}</div><div class="fis"><b>${m.ad}</b><span>${m.ne}</span><small>${S.esya[m.id]}/${m.en} sende</small></div><button class="tus altin" data-e="market" data-v="${m.id}" ${S.para >= m.f && S.esya[m.id] < m.en ? '' : 'disabled'}>${S.esya[m.id] >= m.en ? 'Dolu' : say(m.f)}</button></div>`).join('')}</div>`; }
  p_muze() { const O = this.O, i = this.fos || 0, f = FOSIL[i], n = q => [0, 1, 2, 3].filter(k => O.don('kemik', q * 4 + k)).length, a = n(i); const eks = [0, 1, 2, 3].filter(k => !O.don('kemik', i * 4 + k)).map(k => { const o = O.D.ozel.find(q => q.tur === 'kemik' && q.no === i * 4 + k); return `${KEMIK_AD[k]} (${O.S.enDerin >= BOLGE[o.z].y ? BOLGE[o.z].ad : 'daha derinde'})`; });
    return `<header><h2>Fosil müzesi</h2></header><canvas id="iskelet" width="700" height="340"></canvas><div class="levha"><b>${f.ad}</b><span>${a === 4 ? `Tamam. ${f.guc}.` : `Eksik: ${eks.join(', ')}`}</span>${a < 4 ? `<small>Tamamlanınca: ${f.guc}</small>` : ''}</div><div class="kaideler">${FOSIL.map((q, k) => `<button data-e="fosil" data-v="${k}" class="${k === i ? 'sec' : ''}${n(k) === 4 ? ' tam' : ''}"><b>${q.ad}</b><small>${n(k)}/4</small></button>`).join('')}</div>`; }
  p_can() { const O = this.O, S = O.S; return `<header><h2>Dalış çanı</h2></header><p class="kisa">Beko halatı tutar, sen inersin. Yeni durakları suda bağlarsın.</p><div class="halat">${BOLGE.map((b, z) => z < 2 ? '' : S.ist >> z & 1 ? `<button data-e="canla" data-v="${z}"><i></i><b>${b.ad}</b><small>${O.D.istasyon[z].y} m</small></button>` : S.enDerin > b.y ? `<div class="uzak"><i></i><b>${b.ad}</b><small>Çana git, halat uzat: ${say(ISTASYON_F[z])}</small></div>` : '').join('')}</div>`; }
  panelAdim() { if (this.panel === 'atolye') { const l = document.querySelectorAll('.tezc'); let i = 0; for (const t of this.O.S.tez) if (t[0] && l[i]) l[i++].style.transform = `scaleX(${t[0].t / URUN.find(q => q.id === t[0].u).t})`; } }
  parcaCiz(x, ad, X, Y, a, o, ay = 1, alfa = 1) { const f = KARE[ad]; x.save(); x.globalAlpha = alfa; x.translate(X, Y); x.rotate(a); x.scale(o / f[7] * ay, o / f[7]); x.drawImage(this.cz.img[f[0]], f[1], f[2], f[3], f[4], -f[5], -f[6], f[3], f[4]); x.restore(); }
  manken(c, don, sec) { // vitrindeki dalgıç: seçili parça bir sonraki seviyesiyle görünür
    const x = c.getContext('2d'); x.clearRect(0, 0, c.width, c.height); const d = don.slice(); if (sec !== null && d[sec] < 12) d[sec]++; const o = 262, H = [140, 300], P = (ad, lx, ly, la, al) => this.parcaCiz(x, ad, H[0] - ly * -o, H[1] - lx * o, -Math.PI / 2 + la, o, 1, al); const uc = (lx, ly, a, l) => [lx + Math.cos(a) * l, ly + Math.sin(a) * l];
    const bacak = (h, k, on) => { const y = on ? .04 : -.03, [a, b] = uc(.02, y, h, .37), [p, q] = uc(a, b, k, .42); P('palet' + d[2], p, q, k - 1.5); P('baldir' + d[1], a, b, k); P('but' + d[1], .02, y, h); }; const kol = (a, on) => { if (on) { const [p, q] = uc(.5, .05, a, .57); P('kesici' + d[3], p, q, a - .5); } P('kol' + d[1], .5, .05, a); };
    x.filter = 'brightness(.62)'; kol(2.75); bacak(3.32, 3.42); x.filter = 'none'; P('tup' + d[0], .3, -.24, 0); bacak(3.0, 3.12, 1); P('govde' + d[1], 0, 0, 0); this.parcaCiz(x, 'kafa' + d[1], H[0], H[1] - .64 * o, 0, o); P('canta' + d[5], .06, .1, Math.PI / 2 - 0); P('isitici' + d[4], .36, .15, 0); kol(2.35, 1); }
  iskelet(c, i) { const x = c.getContext('2d'); x.clearRect(0, 0, c.width, c.height); for (let k = 0; k < 4; k++) { const v = this.O.don('kemik', i * 4 + k); x.filter = v ? 'none' : 'brightness(0) opacity(.45)'; this.parcaCiz(x, `fosil${i}_${k}`, 350, 175, 0, 165); } x.filter = 'none'; }
  // ---- kartlar
  tehlikeKart(v) { if (v.k === 'bekci') { const B = BEKCI[v.no], e = this.O.sev('kesici') < B.onSev; return this.kartKoy({ r: ['b_yengec', 'b_muren', 'b_fener', 'b_kaplum', 'b_ahtapot'][v.no], u: 1, b: `Bekçi: ${B.ad}`, a: B.tanit, y: `Her vuruşu ${B.vur} can götürür. Kızaran yerden çekil, yorulunca parlayan yerini kes.${e ? ` Kesici ${B.onSev} ile gelmek iyi olur.` : ''}` }); } const T = TEHLIKE[v.k], r = { deniza: 'deniza', mor: 'mor', kestane: 'kestane', kopek: 'kopek', derink: 'derink', baca: 'baca', patlat: 'patlat' }[v.k]; this.kartKoy({ r, u: 1, b: T.ad, y: T.yaz(v.v), n: T.can, sn: v.k === 'basinc' || v.k === 'soguk' }); }
  kartKoy(k) { this.kart.push(k); if (this.kart.length === 1) this.kartGoster(); }
  kartGoster() { const k = this.kart[0]; if (!k) { $('#kart').hidden = true; this.dur = !!this.tam; return; } this.dur = true; this.kartZ = performance.now(); $('#kart').hidden = false; $('#kart-i').className = (k.u ? 'tehlike' : '') + (k.sayfa !== undefined ? ' sayfa' : ''); $('#kart-i').innerHTML = `${k.r ? `<div class="resim">${this.ikon(k.r, 120)}</div>` : ''}<h3>${k.b}</h3>${k.a ? `<p class="alt">${k.a}</p>` : ''}<p>${k.y}</p>${k.n ? `<div class="sayi">-${k.n} can${k.sn ? '/sn' : ''}</div>` : ''}<button class="tus" data-e="kart">${k.u ? 'Anladım' : 'Devam'}</button>`; }
  kartKapat() { if (performance.now() - this.kartZ < 250) return; this.kart.shift(); kol.kaldir(); this.kartGoster(); }
  sayfaAc(no, eski) { this.kartKoy({ sayfa: no, b: `Defter, yaprak ${no + 1}`, y: SAYFA[no], a: eski ? '' : 'Nermin teyzenin yazısı' }); }
  olumAc(o) { const [b, y] = OLUM[o.neden] || OLUM.hava; $('#olum-i').innerHTML = `<small>${Math.round(o.y)} metrede</small><h2>${o.neden === 'bekci' && o.ad ? `${o.ad} yendi` : b}</h2><p>${y}</p><p class="alt">Son kaydına dönüyorsun. Haritan ve öğrendiklerin duruyor.</p><button class="tus altin" data-e="sonkayit">Son kayda dön</button>`; $('#olum').hidden = false; }
  olumBitir() { $('#olum').hidden = true; const O = this.O; O.sonaDon(); this.cz.haritaTam(); this.cz.pr = []; this.cz.kam.x = O.K.x; this.ek = ''; this.hy = ''; kol.kaldir(); }
  // ---- anlatı
  anlat(l, bit) { this.anL = l.slice(); this.anB = bit; $('#anlat').hidden = false; this.anlatIleri(); }
  anlatIleri() { const y = this.anL.shift(); if (y === undefined) { $('#anlat').hidden = true; const b = this.anB; this.anB = null; return b && b(); } const p = $('#anlat-y'); p.textContent = y; p.className = ''; void p.offsetWidth; p.className = 'gir'; $('#anlat-t').textContent = this.anL.length ? 'Devam' : 'Tamam'; }
  sonsoz() { const O = this.O; this.anlat([...SONSOZ, `Bitirdin. ${sure(O.S.sure)} oynadın, ${say(O.S.dalis)} kez daldın.`], () => { this.cz.bak = null; O.kaydet(); this.bildir('Deniz senin. Dilediğince dal.', 'uzun'); }); }
  // ---- tam ekranlar
  tamAc(k, h) { this.tam = k; this.dur = true; kol.kaldir(); $('#tam').hidden = false; $('#tam').className = 't-' + k; $('#tam-i').innerHTML = h; this.ses.cal('tik'); }
  tamKapat() { this.tam = null; $('#tam').hidden = true; this.dur = this.kart.length > 0; this.ses.cal('tik'); }
  haritaAc() {
    const O = this.O, D = O.D, S = O.S, en = Math.max(24, Math.min(GH, Math.ceil(S.enDerin) + 16)); const o = Math.max(4, Math.min(9, Math.floor(Math.min(innerWidth - 60, 620) / GW * 1)));
    this.tamAc('harita', `<header><h2>Harita</h2><button class="ince" data-e="tamkapat">Denize dön</button></header><div class="hkay" id="hkay"><div style="position:relative;width:${GW * o}px;height:${en * o}px;margin:auto"><canvas id="hc" width="${GW * o}" height="${en * o}"></canvas><div id="hy"></div></div></div>`);
    const x = $('#hc').getContext('2d'), im = x.createImageData(GW, en), p = im.data; for (let i = 0; i < GW * en; i++) { const y = i / GW | 0, z = bolgeNo(y), k = O.kes[i], b = i * 4; if (!k) { p[b] = 6; p[b + 1] = 18; p[b + 2] = 24; p[b + 3] = 255; continue; } const su = D.yog[i] < 128, c = su ? BOLGE[z].su.map((v, q) => 40 + v * 210 + (q === 2 ? 18 : 0)) : TAS_R[z][0].map(v => v * 170); if (!su && D.mal[i] === M.SERT) c[0] += 70; if (D.mal[i] === M.KAPI) { c[0] = 170; c[1] = 50; c[2] = 60; } p[b] = c[0]; p[b + 1] = c[1]; p[b + 2] = c[2]; p[b + 3] = 255; }
    const t = document.createElement('canvas'); t.width = GW; t.height = en; t.getContext('2d').putImageData(im, 0, 0); x.imageSmoothingEnabled = true; x.drawImage(t, 0, 0, GW * o, en * o); const nk = (X, Y, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(X * o, Y * o, r, 0, 7); x.fill(); };
    const kes = (a, b) => b < en && O.kes[(b | 0) * GW + (a | 0)]; for (const d of D.dugum) if (kes(d.x, d.y) && O.varMi(d) && DEGERLI[d.t].f >= 30) nk(d.x, d.y, 2, '#ffd98a'); for (const i of D.istasyon) if (i && i.z > 1 && S.ist >> i.z & 1) nk(i.x, i.y, 6, '#ffb63f'); for (const c of D.cep) if (kes(c.x, c.y + .8)) nk(c.x, c.y, 3, '#c9f5ff'); for (const q of D.ozel) if (kes(q.x, q.y) && !O.don(q.tur, q.no)) nk(q.x, q.y, 4, q.tur === 'dalgic' ? '#ff9f6e' : '#fff3cf');
    if (O.don('dalgic', 4)) for (const g of D.gizli) if (!O.don('gizli', g.z) && g.y < en) { nk(g.x, g.y, 5, '#d08bff'); }
    x.strokeStyle = 'rgba(224,83,61,.9)'; x.setLineDash([8, 6]); x.lineWidth = 2; x.beginPath(); x.moveTo(0, O.basSinir() * o); x.lineTo(GW * o, O.basSinir() * o); x.stroke(); x.strokeStyle = 'rgba(143,211,234,.9)'; x.beginPath(); x.moveTo(0, O.isiSinir() * o); x.lineTo(GW * o, O.isiSinir() * o); x.stroke();
    $('#hy').innerHTML = BOLGE.map((b, z) => b.y < en && S.enDerin >= b.y - 1 ? `<span style="top:${b.y * o + 4}px">${b.ad}<small>${b.y} m</small></span>` : '').join('') + `<i style="left:${kis(0, GW, O.K.x) * o}px;top:${Math.max(0, O.K.y) * o}px"></i>`; $('#hkay').scrollTop = O.K.y * o - innerHeight * .4;
  }
  defterAc(s) {
    const O = this.O, S = O.S; let h = ''; if (s === 'sayfa') { let n = 0; h = `<div class="yapraklar">${SAYFA.map((y, i) => O.don('sayfa', i) ? (n++, `<button data-e="sayfa" data-v="${i}"><b>${i + 1}</b><span>${y}</span></button>`) : `<div class="yitik"><b>${i + 1}</b><span>${BOLGE[i >> 1].y <= S.enDerin ? `${BOLGE[i >> 1].ad}${i % 2 ? ', gizli batıkta' : ''}` : 'Daha derinde'}</span></div>`).join('')}</div>`; }
    else if (s === 'ambar') { const l = [...DEGERLI, ...URUN, ...MALZEME].filter(d => O.var(d.id)); h = l.length ? `<div class="ambar">${l.map(d => `<div>${this.ikon(d.id, 46)}<b>${O.var(d.id)}</b><small>${d.ad}</small></div>`).join('')}</div>` : '<p class="bos">Ambar boş. İlk dalışını bekliyor.</p>'; }
    else if (s === 'dost') h = `<div class="dostlar">${DALGIC.map((d, i) => O.don('dalgic', i) ? `<div>${this.ikon('k_' + ['beko', 'duru', 'sarp', 'yaman', 'ilgin'][i], 74)}<div><b>${d.ad}</b><small>${d.is}</small><span>${d.ne}</span></div></div>` : `<div class="yitik"><div><b>Kayıp dalgıç</b><span>${BOLGE[d.z].y <= S.enDerin ? BOLGE[d.z].ad + ' içinde' : 'Daha derinde'}</span></div></div>`).join('')}</div>`;
    else h = `<div class="ayar"><p>Süre: ${sure(S.sure)}<br>Dalış: ${say(S.dalis)}<br>En derin: ${Math.round(S.enDerin)} m<br>Kazanç: ${say(S.kazanc)} para</p><button class="ince" data-e="ses">Sesi aç / kapat</button><button class="ince tehlikeli" data-e="sifirla">Baştan başla</button></div>`;
    const sk = [['sayfa', 'Defter'], ['ambar', 'Ambar'], ['dost', 'Dostlar'], ['ayar', 'Ayar']]; this.tamAc('defter', `<header><nav>${sk.map(([k, a]) => `<button data-e="defters" data-v="${k}" class="${k === s ? 'sec' : ''}">${a}</button>`).join('')}</nav><button class="ince" data-e="tamkapat">Dön</button></header><div class="ic">${h}</div>`);
    for (const b of document.querySelectorAll('[data-e=defters]')) b.onclick = () => this.defterAc(b.dataset.v);
  }
}
const PARCA_R = ['tup', 'govde', 'palet', 'kesici', 'isitici', 'canta'];
const sure = s => { const h = s / 3600 | 0, d = s % 3600 / 60 | 0; return h ? `${h} saat ${d} dakika` : `${d} dakika`; };
