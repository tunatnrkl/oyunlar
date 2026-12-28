const ALTIN = 6, OLCEK = CONFIG.alan.olcek, EN = Math.round(CONFIG.alan.en * OLCEK), BOY = Math.round(CONFIG.alan.boy * OLCEK);
const KARE = OLCEK * OLCEK, SIKKE = 255;          // ton'u 255 olan tane, içinde sikke taşır
const KAYMA = Math.round(CONFIG.kum.kayma * OLCEK), ADIM = Math.max(1, Math.round(CONFIG.kum.adim * OLCEK));

/* Bir kum adımı. Alttan üste taranır; yerinden oynayan tane sayısını döndürür.
   sat: hangi satırlar oynadı. Kendisi ve altı kıpırdamamış satır atlanır; toplu değişiklikten sonra 1 ile doldurulur. */
const _onceki = new Uint8Array(BOY + 1);
function kumAdimi(g, ton, kay, yan, tik, rnd, sat) {
  let oynadi = 0;
  const kayma = KAYMA, { tazele } = CONFIG.kum;
  _onceki.set(sat); sat.fill(0);
  for (let y = BOY - 2; y >= 0; y--) {
    if (!(_onceki[y] | _onceki[y + 1] | sat[y] | sat[y + 1])) continue;
    const r = y * EN, ters = (y + tik) & 1;
    for (let k = 0; k < EN; k++) {
      const x = ters ? EN - 1 - k : k, i = r + x;
      if (!g[i] || yan[i]) continue;
      const a = i + EN;
      let j = -1;
      if (!g[a]) j = a;
      else if (kay[i]) {
        const sol = x > 0 && !g[a - 1] && !g[i - 1], sag = x < EN - 1 && !g[a + 1] && !g[i + 1];
        if (sol && sag) j = rnd() < .5 ? a - 1 : a + 1;
        else if (sol) j = a - 1;
        else if (sag) j = a + 1;
      }
      if (j >= 0) { g[j] = g[i]; ton[j] = ton[i]; kay[j] = j === a ? kay[i] + (kay[i] < kayma && (y + tik) % tazele === 0) : kay[i] - 1; g[i] = 0; oynadi++; sat[y] = sat[y + 1] = 1; }
    }
  }
  return oynadi;
}

/* Her renk için birbirine değen öbekler. Altın her renge yapışır. */
const _gor = new Uint8Array(EN * BOY), _yig = new Int32Array(EN * BOY);
function obekler(g) {
  const cikti = [];
  _gor.fill(0);
  for (let b = 0; b < g.length; b++) {
    const c = g[b];
    if (!c || c === ALTIN || _gor[b]) continue;
    let n = 0, u = 0, sol = EN, sag = -1;
    _yig[u++] = b; _gor[b] = c;
    while (n < u) {
      const i = _yig[n++], y = (i / EN) | 0, x = i - y * EN;
      if (x < sol) sol = x; if (x > sag) sag = x;
      const x0 = x > 0 ? -1 : 0, x1 = x < EN - 1 ? 1 : 0, y1 = y < BOY - 1 ? EN : 0;
      for (let dy = y > 0 ? -EN : 0; dy <= y1; dy += EN) for (let dx = x0; dx <= x1; dx++) {
        const j = i + dy + dx;
        if (_gor[j] !== c && (g[j] === c || g[j] === ALTIN)) { _gor[j] = c; _yig[u++] = j; }
      }
    }
    cikti.push({ renk: c, n: u, sol, sag, bosluk: sol + EN - 1 - sag, hucre: _yig.slice(0, u) });
  }
  return cikti;
}

const maskeler = {};
function maske(en, boy) {           // torbanın yuvarlak köşeli gövdesi
  const k = en + 'x' + boy;
  if (maskeler[k]) return maskeler[k];
  const m = [], a = (en - 1) / 2, b = (boy - 1) / 2;
  for (let y = 0; y < boy; y++) for (let x = 0; x < en; x++)
    if (Math.abs((x - a) / (a + .4)) ** 3.2 + Math.abs((y - b) / (b + .4)) ** 3.2 <= 1) m.push([x, y]);
  // Çarpışmaya her sütunun en alt tanesi yeter.
  m.alt = m.filter(([x, y]) => !m.some(q => q[0] === x && q[1] > y));
  return maskeler[k] = m;
}

/* Hedefler sonsuz bir sıradır; biten hedef altın torba kazandırır ve yenisini açar. */
function hedefVer(no) {
  const t = no % 5, k = (no / 5) | 0;
  if (t === 0) return { tur: 'kopru', say: Math.min(3 + 2 * k, 20) };
  if (t === 1) return { tur: 'sikke', say: Math.min(3 + 2 * k, 15) };
  if (t === 2) return { tur: 'boy', say: Math.min(90 + 15 * k, 180) };
  if (t === 3) return { tur: 'seri', say: Math.min(3 + k, 8) };
  return { tur: 'puan', say: Math.min(30000 * (k + 1), 300000) };
}

class Oyun {
  constructor(rnd = Math.random, hedefNo = 0) {
    this.rnd = rnd;
    this.g = new Uint8Array(EN * BOY); this.ton = new Uint8Array(EN * BOY); this.kay = new Uint8Array(EN * BOY); this.yan = new Uint8Array(EN * BOY);
    this.sat = new Uint8Array(BOY + 1).fill(1);
    this.tik = 0; this.olay = []; this.sira = []; this.renkTorbasi = []; this.boyTorbasi = [];
    this.puan = 0; this.seri = 0; this.seriKalan = 0; this.enSeri = 0; this.kopru = 0; this.enBoy = 0;
    this.sikke = 0; this.enSikke = 0; this.sikkeSira = []; this.hazineye = this.hazineAraligi();
    this.torbaNo = 0; this.uretilen = 0; this.sans = 0; this.imdat = CONFIG.imdat; this.durum = 'oyna';
    this.torba = null; this.bekle = CONFIG.torba.ara; this.yanma = null; this.oynak = true; this.durgun = 0;
    this.altinaKalan = this.altinAraligi(); this.altinBorc = 0;
    this.hedefNo = hedefNo; this.hedef = hedefVer(hedefNo); this.hedefSayac = 0; this.hedefBas = 0;
    this.cizgi = CONFIG.alan.cizgi * OLCEK; this.nisan = EN / 2; this.acilis();
    while (this.sira.length < 3) this.sira.push(this.uret());
  }
  altinAraligi() { const a = CONFIG.altin; return a.enAz + Math.floor(this.rnd() * (a.enCok - a.enAz + 1)); }
  hazineAraligi() { const [a, b] = CONFIG.sikke.hazine; return a + Math.floor(this.rnd() * (b - a + 1)); }
  renkSayisi(no = this.torbaNo) { const r = CONFIG.renkler; return no >= r.besinci ? 5 : no >= r.dorduncu ? 4 : r.basta; }
  rahatMi(no) { const d = CONFIG.dalga; return no % d.boy >= d.boy - d.rahat; }
  koy(i, c) { this.g[i] = c; this.ton[i] = this.rnd() * SIKKE; this.kay[i] = KAYMA * (.6 + this.rnd() * .4); }

  acilis() {
    const kat = Math.round(CONFIG.acilis.kat * OLCEK), bosluk = CONFIG.acilis.bosluk * OLCEK, r = this.karistir([1, 2, 3]);
    const orta = Math.floor(EN * (.3 + this.rnd() * .4));
    for (let x = 0; x < EN; x++) {
      if (Math.abs(x - orta) <= bosluk / 2) continue;
      const c = x < orta ? r[1] : r[2], dalga = Math.round((5 + 3 * Math.sin(x / 9 / OLCEK)) * OLCEK);
      for (let k = 0; k < kat + dalga; k++) this.koy((BOY - 1 - k) * EN + x, k < kat ? r[0] : c);
    }
    this.nisan = orta < EN / 2 ? EN * .75 : EN * .25;   // ilk torba boşluğun uzağında başlar: sürüklemek öğrenilsin
    this.sira.push({ renk: r[0], boy: 2, ...this.olcu(2, 0), sikke: true });
    this.renkTorbasi = [r[1], r[0], r[2], r[0]];
    this.uretilen = 1;
  }
  olcu(boy, no) { const T = CONFIG.torba, k = (1 + Math.min(T.buyumeSon, no * T.buyume)) * OLCEK; return { en: Math.round(T.boylar[boy][0] * k), uz: Math.round(T.boylar[boy][1] * k) }; }
  karistir(d) { for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(this.rnd() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; }

  /* Renk ve boy torbadan çekilir: sıra belirsiz ama hiçbir renk küsmez. */
  uret() {
    const T = CONFIG.torba, no = this.uretilen++;
    if (!this.renkTorbasi.length) { const n = this.renkSayisi(no), d = []; for (let c = 1; c <= n; c++) d.push(c, c); this.renkTorbasi = this.karistir(d);
      for (let i = 0; i < d.length - 1; i++) if (this.rnd() < CONFIG.cift) { const j = d.indexOf(d[i], i + 1); if (j > 0) [d[i + 1], d[j]] = [d[j], d[i + 1]]; }
    }
    if (!this.boyTorbasi.length) { const d = []; T.pay.forEach((p, b) => { for (let k = 0; k < p; k++) d.push(b); }); this.boyTorbasi = this.karistir(d); }
    let renk, boy = this.boyTorbasi.pop();
    if (this.altinBorc > 0) { this.altinBorc--; renk = ALTIN; }
    else if (--this.altinaKalan <= 0) { this.altinaKalan = this.altinAraligi(); renk = ALTIN; }
    else renk = this.renkTorbasi.pop();
    if (renk === ALTIN) boy = 1; else if (this.rahatMi(no)) boy = Math.max(0, boy - 1);
    if (!this.sikkeSira.length) this.sikkeSira = this.karistir(Array.from({ length: CONFIG.sikke.her }, (_, i) => i === 0));
    const sikke = renk !== ALTIN && this.sikkeSira.pop();
    return { renk, boy, sikke, ...this.olcu(boy, no) };
  }
  hiz() {
    const T = CONFIG.torba, h = Math.min(T.hizSon, T.hiz + this.torbaNo * T.hizArtis);
    return OLCEK * h * (this.rahatMi(this.torbaNo) ? CONFIG.dalga.yavas : 1);
  }
  sinirla(x, t = this.torba) { return Math.max(0, Math.min(EN - t.en, Math.round(x - t.en / 2))); }
  carpar(t, x, y) {
    for (const [a, b] of maske(t.en, t.uz).alt) {
      const Y = y + b; if (Y >= BOY) return true;
      if (Y >= 0 && this.g[Y * EN + x + a]) return true;
    }
    return false;
  }
  nisanAl(x) { this.nisan = x; }
  birak() { if (this.torba && !this.torba.vurus && !this.yanma) { this.torba.vurus = true; this.olay.push({ ad: 'birak' }); return true; } return false; }

  patlatTorba() {
    const t = this.torba, y = Math.floor(t.y);
    this.yapisma(t, y);
    for (const [a, b] of maske(t.en, t.uz)) { const Y = y + b; if (Y >= 0 && Y < BOY && !this.g[Y * EN + t.x + a]) this.koy(Y * EN + t.x + a, t.renk); }
    if (t.sikke) { const i = (y + (t.uz >> 1)) * EN + t.x + (t.en >> 1); if (this.g[i]) this.ton[i] = SIKKE; }
    this.olay.push({ ad: 'dustu', x: t.x + t.en / 2, y: y + t.uz, t });
    this.torba = null; this.bekle = CONFIG.torba.ara; this.oynak = true; this.sat.fill(1); this.durgun = 0; this.torbaNo++;
    this.dususte = 0;
  }
  /* Küçük, sık ödül: torba kendi rengine değdiyse büyüyen öbek kadar puan. */
  yapisma(t, y) {
    if (t.renk === ALTIN) return;
    const m = maske(t.en, t.uz);
    let deger = -1;
    for (const [a, b] of m) for (let d = -1; d <= 1; d++) {
      const X = t.x + a + d, Y = y + b + 1;
      if (X >= 0 && X < EN && Y >= 0 && Y < BOY && this.g[Y * EN + X] === t.renk) deger = Y * EN + X;
    }
    if (deger < 0) return;
    const o = obekler(this.g).find(o => o.renk === t.renk && o.hucre.includes(deger));
    if (!o) return;
    const kazanc = Math.max(5, Math.round((o.n + m.length) / KARE / CONFIG.puan.yapisma / 5) * 5);
    this.puan += kazanc;
    this.olay.push({ ad: 'yapisti', kazanc, oran: (Math.max(o.sag, t.x + t.en - 1) - Math.min(o.sol, t.x) + 1) / EN, x: t.x + t.en / 2, y });
  }
  tasma() { for (let i = 0; i < Math.floor(this.cizgi) * EN; i++) if (this.g[i]) return true; return false; }

  kopruAra() {
    const hepsi = obekler(this.g), yanan = hepsi.filter(o => o.bosluk === 0);
    this.ipucu = hepsi.filter(o => o.bosluk > 0 && o.bosluk <= EN * .3 && o.n > 40 * KARE);
    if (!yanan.length) return;
    const renkler = new Set(), hucre = [];
    for (const o of yanan) { renkler.add(o.renk); for (const i of o.hucre) if (!this.yan[i]) { this.yan[i] = 1; hucre.push(i); } }
    // Patlamaya değen kırıntılar da gider: tahta temizlenir, yeni köprüler açılır.
    for (const o of hepsi) {
      if (o.bosluk === 0 || o.n > CONFIG.toz * KARE || !o.hucre.some(i => { const x = i % EN; return (x > 0 && this.yan[i - 1] === 1) || (x < EN - 1 && this.yan[i + 1] === 1) || (i >= EN && this.yan[i - EN] === 1) || this.yan[i + EN] === 1; })) continue;
      for (const i of o.hucre) if (!this.yan[i]) { this.yan[i] = 2; hucre.push(i); }
    }
    const sikkeYeri = hucre.filter(i => this.ton[i] === SIKKE), n = Math.round(hucre.length / KARE);
    const P = CONFIG.puan;
    this.seri = Math.min(P.seriSon, this.seri + 1); this.seriKalan = P.seriTorba; this.dususte++;
    this.enSeri = Math.max(this.enSeri, this.seri); this.enBoy = Math.max(this.enBoy, n); this.kopru++;
    const kazanc = Math.round(n * (1 + n / P.boyBolen) * this.seri * (renkler.size > 1 ? P.coklu : 1) / 10) * 10;
    this.puan += kazanc;
    const S = CONFIG.sikke, sk = sikkeYeri.length, sikkePuan = S.puan[Math.min(sk, S.puan.length - 1)] * this.seri;
    this.puan += sikkePuan; this.sikke += sk; this.enSikke = Math.max(this.enSikke, sk); this.hazineye -= sk;
    const hazine = this.hazineye <= 0 && sk > 0;
    if (hazine) { this.hazineye = this.hazineAraligi(); this.altinBorc++; }
    const kademe = CONFIG.kademe.filter(k => n >= k).length;
    this.cizgi = Math.max(CONFIG.alan.cizgi * OLCEK, Math.min(BOY - 30 * OLCEK, this.cizgi + (CONFIG.cizgiPayi[kademe] - (hazine ? S.cizgi : 0)) * OLCEK));
    this.yanma = { t: -CONFIG.yanma.durus, x: 0 };
    this.olay.push({ ad: 'kopru', n, kazanc, kademe, seri: this.seri, zincir: this.dususte, renkler: [...renkler], hucre, sikkeYeri, sikkePuan, hazine });
    this.hedefIsle(n);
  }
  hedefIsle(n) {
    const h = this.hedef;
    this.hedefSayac = h.tur === 'kopru' ? this.hedefSayac + 1 : h.tur === 'sikke' ? this.sikke - this.hedefBas : h.tur === 'boy' ? Math.max(this.hedefSayac, Math.round(n / CONFIG.kilo)) : h.tur === 'seri' ? this.seri : this.puan;
    if (this.hedefSayac < h.say) return;
    this.puan += CONFIG.hedef.bonus; this.altinBorc++;
    this.hedefBas = this.sikke; this.hedefNo++; this.hedef = hedefVer(this.hedefNo); this.hedefSayac = this.hedef.tur === 'puan' ? this.puan : 0;
    this.olay.push({ ad: 'hedef', bonus: CONFIG.hedef.bonus });
  }

  adim() {
    if (this.durum === 'bitti') return;
    this.tik++;
    if (this.yanma) {
      const Y = this.yanma; Y.t++;
      if (Y.t > 0) {
        const son = Math.ceil(EN * Y.t / CONFIG.yanma.sure);
        for (let x = Y.x; x < Math.min(EN, son); x++) for (let y = 0; y < BOY; y++) { const i = y * EN + x; if (this.yan[i]) { this.g[i] = 0; this.yan[i] = 0; } }
        Y.x = son; this.oynak = true; this.sat.fill(1);
        if (son >= EN) { this.yanma = null; this.durgun = 0; }
      }
    }
    if (this.oynak && !(this.yanma && this.yanma.t <= 0)) {
      let o = 0; for (let k = 0; k < ADIM; k++) o += kumAdimi(this.g, this.ton, this.kay, this.yan, this.tik + k, this.rnd, this.sat);
      this.durgun = o ? 0 : this.durgun + 1;
      if (!this.yanma && (this.tik % CONFIG.kum.denetim === 0 || this.durgun === 1)) this.kopruAra();
      if (this.durgun >= 2 && !this.yanma) this.oynak = false;
    }
    if (this.yanma) return;
    const t = this.torba;
    if (t) {
      t.x = this.sinirla(this.nisan);
      // Yüksek bir yığına yandan girilemez: torba yolunu kapatan kumun üstünde patlar.
      let yol = t.vurus ? CONFIG.torba.vurus * OLCEK : this.hiz() / 60;
      while (yol > 0) {
        const d = Math.min(1, yol); yol -= d;
        if (this.carpar(t, t.x, Math.floor(t.y + d))) { this.patlatTorba(); break; }
        t.y += d;
      }
      return;
    }
    if (--this.bekle > 0) return;
    if (this.tasma()) {
      if (this.oynak) return;                       // karar, kum durulunca verilir
      if (!this.sans) {
        this.sans = CONFIG.sans;
        const imdat = this.imdat > 0;              // sabit kural: turun ilk alarmında öne bir altın torba gelir
        if (imdat) { this.imdat--; this.sira.unshift({ renk: ALTIN, boy: 1, ...this.olcu(1, 0) }); }
        this.olay.push({ ad: 'alarm', imdat });
      }
      else if (--this.sans === 0) return this.bitir();
      else this.olay.push({ ad: 'alarm' });
    } else if (this.sans) {
      this.sans = 0; this.puan += CONFIG.puan.kurtulus;
      this.olay.push({ ad: 'kurtulus', bonus: CONFIG.puan.kurtulus });
    }
    if (this.seri && --this.seriKalan < 0) { this.seri = 0; this.olay.push({ ad: 'seriBitti' }); }
    this.torba = { ...this.sira.shift(), y: 1, x: 0, vurus: false };
    this.torba.x = this.sinirla(this.nisan);
    while (this.sira.length < 3) this.sira.push(this.uret());
    this.olay.push({ ad: 'yeni', t: this.torba });
  }
  bitir() {
    this.durum = 'bitti';
    const y = obekler(this.g).filter(o => o.n > 40 * KARE).sort((a, b) => a.bosluk - b.bosluk)[0];
    this.olay.push({ ad: 'bitti', yakin: y || null });
  }
}
