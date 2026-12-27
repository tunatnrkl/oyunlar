const ALTIN = 6, EN = CONFIG.alan.en, BOY = CONFIG.alan.boy;

/* Bir kum adımı. Alttan üste taranır; yerinden oynayan tane sayısını döndürür.
   sat: hangi satırlar oynadı. Kendisi ve altı kıpırdamamış satır atlanır; toplu değişiklikten sonra 1 ile doldurulur. */
const _onceki = new Uint8Array(BOY + 1);
function kumAdimi(g, ton, kay, yan, tik, rnd, sat) {
  let oynadi = 0;
  const { kayma, tazele } = CONFIG.kum;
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
function obekler(g, renkSayisi) {
  const cikti = [];
  for (let c = 1; c <= renkSayisi; c++) {
    _gor.fill(0);
    for (let b = 0; b < g.length; b++) {
      if (_gor[b] || g[b] !== c) continue;
      let n = 0, u = 0, sol = EN, sag = -1;
      _yig[u++] = b; _gor[b] = 1;
      while (n < u) {
        const i = _yig[n++], x = i % EN, y = (i / EN) | 0;
        if (x < sol) sol = x; if (x > sag) sag = x;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const X = x + dx, Y = y + dy;
          if (X < 0 || Y < 0 || X >= EN || Y >= BOY) continue;
          const j = Y * EN + X;
          if (!_gor[j] && (g[j] === c || g[j] === ALTIN)) { _gor[j] = 1; _yig[u++] = j; }
        }
      }
      cikti.push({ renk: c, n: u, sol, sag, bosluk: sol + EN - 1 - sag, hucre: u >= 40 ? _yig.slice(0, u) : null });
    }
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
  return maskeler[k] = m;
}

/* Hedefler sonsuz bir sıradır; biten hedef altın torba kazandırır ve yenisini açar. */
function hedefVer(no) {
  const t = no % 4, k = (no / 4) | 0;
  if (t === 0) return { tur: 'kopru', say: Math.min(2 + 2 * k, 14) };
  if (t === 1) return { tur: 'boy', say: Math.min(1700 + 200 * k, 3200) };
  if (t === 2) return { tur: 'seri', say: Math.min(2 + k, 7) };
  return { tur: 'puan', say: Math.min(5000 * (k + 1), 60000) };
}

class Oyun {
  constructor(rnd = Math.random, hedefNo = 0) {
    this.rnd = rnd;
    this.g = new Uint8Array(EN * BOY); this.ton = new Uint8Array(EN * BOY); this.kay = new Uint8Array(EN * BOY); this.yan = new Uint8Array(EN * BOY);
    this.sat = new Uint8Array(BOY + 1).fill(1);
    this.tik = 0; this.olay = []; this.sira = []; this.renkTorbasi = []; this.boyTorbasi = [];
    this.puan = 0; this.seri = 0; this.seriKalan = 0; this.enSeri = 0; this.kopru = 0; this.enBoy = 0;
    this.torbaNo = 0; this.uretilen = 0; this.sans = 0; this.imdat = CONFIG.imdat; this.durum = 'oyna';
    this.torba = null; this.bekle = CONFIG.torba.ara; this.yanma = null; this.oynak = true; this.durgun = 0;
    this.altinaKalan = this.altinAraligi(); this.altinBorc = 0;
    this.hedefNo = hedefNo; this.hedef = hedefVer(hedefNo); this.hedefSayac = 0;
    this.cizgi = CONFIG.alan.cizgi; this.nisan = EN / 2; this.acilis();
    while (this.sira.length < 3) this.sira.push(this.uret());
  }
  altinAraligi() { const a = CONFIG.altin; return a.enAz + Math.floor(this.rnd() * (a.enCok - a.enAz + 1)); }
  renkSayisi(no = this.torbaNo) { const r = CONFIG.renkler; return no >= r.besinci ? 5 : no >= r.dorduncu ? 4 : r.basta; }
  rahatMi(no) { const d = CONFIG.dalga; return no % d.boy >= d.boy - d.rahat; }
  koy(i, c) { this.g[i] = c; this.ton[i] = this.rnd() * 256; this.kay[i] = CONFIG.kum.kayma * (.6 + this.rnd() * .4); }

  acilis() {
    const { kat, bosluk } = CONFIG.acilis, r = this.karistir([1, 2, 3]);
    const orta = Math.floor(EN * (.3 + this.rnd() * .4));
    for (let x = 0; x < EN; x++) {
      if (Math.abs(x - orta) <= bosluk / 2) continue;
      const c = x < orta ? r[1] : r[2], dalga = Math.round(5 + 3 * Math.sin(x / 9));
      for (let k = 0; k < kat + dalga; k++) this.koy((BOY - 1 - k) * EN + x, k < kat ? r[0] : c);
    }
    this.nisan = orta < EN / 2 ? EN * .75 : EN * .25;   // ilk torba boşluğun uzağında başlar: sürüklemek öğrenilsin
    this.sira.push({ renk: r[0], boy: 2, en: CONFIG.torba.boylar[2][0], uz: CONFIG.torba.boylar[2][1] });
    this.renkTorbasi = [r[1], r[0], r[2], r[0]];
    this.uretilen = 1;
  }
  karistir(d) { for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(this.rnd() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; }

  /* Renk ve boy torbadan çekilir: sıra belirsiz ama hiçbir renk küsmez. */
  uret() {
    const T = CONFIG.torba, no = this.uretilen++;
    if (!this.renkTorbasi.length) { const n = this.renkSayisi(no), d = []; for (let c = 1; c <= n; c++) d.push(c, c); this.renkTorbasi = this.karistir(d); }
    if (!this.boyTorbasi.length) { const d = []; T.pay.forEach((p, b) => { for (let k = 0; k < p; k++) d.push(b); }); this.boyTorbasi = this.karistir(d); }
    let renk, boy = this.boyTorbasi.pop();
    if (this.altinBorc > 0) { this.altinBorc--; renk = ALTIN; }
    else if (--this.altinaKalan <= 0) { this.altinaKalan = this.altinAraligi(); renk = ALTIN; }
    else renk = this.renkTorbasi.pop();
    if (renk === ALTIN) boy = 1; else if (this.rahatMi(no)) boy = Math.max(0, boy - 1);
    const k = 1 + Math.min(T.buyumeSon, no * T.buyume), [en, uz] = T.boylar[boy];
    return { renk, boy, en: Math.round(en * k), uz: Math.round(uz * k) };
  }
  hiz() {
    const T = CONFIG.torba, h = Math.min(T.hizSon, T.hiz + this.torbaNo * T.hizArtis);
    return h * (this.rahatMi(this.torbaNo) ? CONFIG.dalga.yavas : 1);
  }
  sinirla(x, t = this.torba) { return Math.max(0, Math.min(EN - t.en, Math.round(x - t.en / 2))); }
  carpar(t, x, y) {
    for (const [a, b] of maske(t.en, t.uz)) {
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
    const o = obekler(this.g, t.renk).find(o => o.renk === t.renk && o.hucre && o.hucre.includes(deger));
    if (!o) return;
    const kazanc = Math.max(5, Math.round((o.n + m.length) / CONFIG.puan.yapisma / 5) * 5);
    this.puan += kazanc;
    this.olay.push({ ad: 'yapisti', kazanc, oran: (Math.max(o.sag, t.x + t.en - 1) - Math.min(o.sol, t.x) + 1) / EN, x: t.x + t.en / 2, y });
  }
  tasma() { for (let i = 0; i < Math.floor(this.cizgi) * EN; i++) if (this.g[i]) return true; return false; }

  kopruAra() {
    const hepsi = obekler(this.g, 5), yanan = hepsi.filter(o => o.bosluk === 0);
    this.ipucu = hepsi.filter(o => o.bosluk > 0 && o.bosluk <= EN * .3 && o.hucre);
    if (!yanan.length) return;
    const renkler = new Set(); let n = 0;
    for (const o of yanan) { renkler.add(o.renk); for (const i of o.hucre) if (!this.yan[i]) { this.yan[i] = 1; n++; } }
    const P = CONFIG.puan;
    this.seri = Math.min(P.seriSon, this.seri + 1); this.seriKalan = P.seriTorba; this.dususte++;
    this.enSeri = Math.max(this.enSeri, this.seri); this.enBoy = Math.max(this.enBoy, n); this.kopru++;
    const kazanc = Math.round(n * (1 + n / P.boyBolen) * this.seri * (renkler.size > 1 ? P.coklu : 1) / 10) * 10;
    this.puan += kazanc;
    const kademe = CONFIG.kademe.filter(k => n >= k).length;
    this.cizgi = Math.max(CONFIG.alan.cizgi, Math.min(BOY - 30, this.cizgi + CONFIG.cizgiPayi[kademe]));
    this.yanma = { t: -CONFIG.yanma.durus, x: 0 };
    this.olay.push({ ad: 'kopru', n, kazanc, kademe, seri: this.seri, zincir: this.dususte, renkler: [...renkler], hucre: yanan.flatMap(o => [...o.hucre]) });
    this.hedefIsle(n);
  }
  hedefIsle(n) {
    const h = this.hedef;
    this.hedefSayac = h.tur === 'kopru' ? this.hedefSayac + 1 : h.tur === 'boy' ? Math.max(this.hedefSayac, n) : h.tur === 'seri' ? this.seri : this.puan;
    if (this.hedefSayac < h.say) return;
    this.puan += CONFIG.hedef.bonus; this.altinBorc++;
    this.hedefNo++; this.hedef = hedefVer(this.hedefNo); this.hedefSayac = this.hedef.tur === 'puan' ? this.puan : 0;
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
      let o = 0; for (let k = 0; k < CONFIG.kum.adim; k++) o += kumAdimi(this.g, this.ton, this.kay, this.yan, this.tik + k, this.rnd, this.sat);
      this.durgun = o ? 0 : this.durgun + 1;
      if (!this.yanma && (this.tik % CONFIG.kum.denetim === 0 || this.durgun === 1)) this.kopruAra();
      if (this.durgun >= 2 && !this.yanma) this.oynak = false;
    }
    if (this.yanma) return;
    const t = this.torba;
    if (t) {
      t.x = this.sinirla(this.nisan);
      // Yüksek bir yığına yandan girilemez: torba yolunu kapatan kumun üstünde patlar.
      let yol = t.vurus ? CONFIG.torba.vurus : this.hiz() / 60;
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
        if (imdat) { this.imdat--; const [en, uz] = CONFIG.torba.boylar[1]; this.sira.unshift({ renk: ALTIN, boy: 1, en, uz }); }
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
    const y = obekler(this.g, 5).filter(o => o.hucre).sort((a, b) => a.bosluk - b.bosluk)[0];
    this.olay.push({ ad: 'bitti', yakin: y || null });
  }
}
