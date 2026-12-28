/* AUDIT LOG
   Hamle   : Parmağı ısınmış makinelerden geçirip bırakmaktır; geçilenler sat ödeyip soğur, son makine kora döner (yeni sorun).
   Tur     : İlk dokunuştan üçüncü makine yanana kadar geçen, tek kararla uzayıp kısalan 1-5 dakikadır.
   Baskı   : Korun katıdır; oyuncu onu her zincirde kendi eliyle büyütür, kor büyüdükçe daha hızlı ısınır.
   Patlama : Kora tek dokunuştur; çevresini kat² ile öder, yanıkları onarır, ama katı sıfırlar ve alanı buz gibi bırakır.
   Kayıp   : Kızarmış bir makineyi zamanında toplamamaktır; ekrandaki üç yanık oyuncunun atladığı üç makinedir. */

const CONFIG = {
  sutun: 5, satir: 7,
  // ısı (0 soğuk, 1 yanık)
  hazir: 0.5,            // bu ısıdan sonra bağlanabilir
  isinma: 1 / 28,        // ilk blokta saniyedeki ısı
  azHazir: 6, bosHiz: 5, // hazır makine bundan azsa soğuklar bu kat hızlı ısınır: ölü an olmaz
  isinmaArtis: 0.12,     // her blokta eklenen oran
  oynama: 0.3,           // makineler arası hız farkı (±)
  yanikSinir: 3,         // ekranda bu kadar yanık olunca elektrik gider
  // kor
  korZincir: 3,          // kor doğuran / büyüten en kısa zincir
  korHiz: 0.3,           // kat başına ek ısınma
  yaricap: [[2, 1], [5, 2], [8, 9]], // [en az kat, patlama yarıçapı]
  // ödeme
  deger: 10,             // tam ısınmış makinenin değeri (hazır olduğu anda yarısı)
  patlaDeger: 10,        // patlamada makine başına, kat² ile çarpılır
  sansOran: 0.045,       // soğuyan makinenin elmas olma olasılığı
  sansOdul: [[0.62, 30], [0.30, 80], [0.08, 300]], // [olasılık, değer]; zincir ve katla çarpılır
  kilPayi: 0.93,         // bu ısıdan sonra toplamak kıl payı sayılır
  kilOdul: 25,
  // blok (tur içi hedef)
  blokIlk: 26, blokArtis: 3, // blok başına toplanacak makine
  blokOdul: 400,         // blok numarasıyla çarpılır
  serin: 2.2,            // blok bulununca ısınmanın durduğu saniye
  // tesis (turlar arası kazanç)
  tesisFiyat: 6000, tesisFiyatArtis: 1.95,
  tesisKat: 1.6,         // her seviyede cüzdana yazılan kat
  tesisGelir: 0.5,       // 1. seviyede saniyelik kazanç (o da tesisKat ile büyür)
  uzakSaat: 8            // oyun kapalıyken en çok bu kadar saat birikir
};

/* ---- çekirdek: çizimden ve sesten habersiz ---- */
const ILK_YOL = [15, 16, 22, 23, 18, 19]; // ilk hamle hep hazırdır
function yeniOyun(rnd) {
  const C = CONFIG, g = { rnd, t: 0, puan: 0, blok: 1, blokSay: 0, serin: 0, kor: -1, kat: 0, bos: false, yol: [], yanik: 0, bitti: false, olay: [], enZincir: 0, enPatlama: 0, onarim: 0, h: [] };
  for (let i = 0; i < C.sutun * C.satir; i++) g.h.push({ isi: 0, hiz: 1, sans: false, yanik: false, hazirT: 0, sonraki: 0 });
  g.h.forEach(c => { soguk(g, c); c.isi = rnd() * 0.42; c.sans = false; });
  ILK_YOL.forEach((i, k) => { g.h[i].isi = 0.56 + k * 0.012; g.h[i].hiz = 0.9; });
  return g;
}
function soguk(g, c) {
  const C = CONFIG;
  c.isi = 0; c.hazirT = 0; c.yanik = false;
  c.hiz = 1 + (g.rnd() * 2 - 1) * C.oynama;
  c.sans = g.rnd() < C.sansOran;
}
const korCarpan = g => 1 + CONFIG.korHiz * g.kat;
const isiHizi = (g, i) => g.bos && g.h[i].isi < CONFIG.hazir ? CONFIG.isinma * CONFIG.bosHiz * g.h[i].hiz : g.serin > 0 ? 0 : CONFIG.isinma * (1 + CONFIG.isinmaArtis * (g.blok - 1)) * (i === g.kor ? korCarpan(g) : g.h[i].hiz);
const hazirMi = (g, i) => !g.h[i].yanik && g.h[i].isi >= CONFIG.hazir;
function komsu(a, b) {
  const n = CONFIG.sutun, dx = Math.abs(a % n - b % n), dy = Math.abs((a / n | 0) - (b / n | 0));
  return a !== b && dx < 2 && dy < 2;
}
const yaricap = k => { let r = 0; for (const [m, y] of CONFIG.yaricap) if (k >= m) r = y; return r; };
function alan(k0, k) {
  const n = CONFIG.sutun, r = yaricap(k), s = [];
  for (let i = 0; i < n * CONFIG.satir; i++)
    if (Math.abs(i % n - k0 % n) <= r && Math.abs((i / n | 0) - (k0 / n | 0)) <= r) s.push(i);
  return s;
}

function adim(g, dt) {
  if (g.bitti) return;
  g.t += dt; g.serin = Math.max(0, g.serin - dt);
  g.bos = g.h.filter((c, i) => hazirMi(g, i)).length < CONFIG.azHazir;
  for (let i = 0; i < g.h.length; i++) {
    const c = g.h[i];
    if (c.yanik) continue;
    const once = c.isi; c.isi += isiHizi(g, i) * dt;
    if (once < CONFIG.hazir && c.isi >= CONFIG.hazir) { c.hazirT = g.t; g.olay.push({ ad: 'hazir', i }); }
    if (c.isi >= 1) {
      const kor = i === g.kor;
      c.yanik = true; c.isi = 1; g.yanik++;
      g.olay.push({ ad: 'yandi', i, kor, kat: g.kat, bekledi: g.t - c.hazirT, kacan: kor ? alan(i, g.kat).filter(j => !g.h[j].yanik || j === i).length * CONFIG.patlaDeger * g.kat * g.kat : 0 });
      if (kor) { g.kor = -1; g.kat = 0; }
      if (g.yol.includes(i)) { g.yol = []; g.olay.push({ ad: 'koptu' }); }
      if (g.yanik >= CONFIG.yanikSinir) { g.bitti = true; g.yol = []; g.olay.push({ ad: 'bitti', i, kor }); return; }
    }
  }
}

/* parmak bir makinenin üstünde; değişiklik olduysa true */
function uzat(g, i) {
  const y = g.yol, n = y.length;
  if (g.bitti) return false;
  if (n > 1 && y[n - 2] === i) { y.pop(); g.olay.push({ ad: 'geri', n: n - 1 }); return true; }
  if (y.includes(i) || !hazirMi(g, i) || (n && !komsu(y[n - 1], i))) return false;
  y.push(i); g.olay.push({ ad: 'bag', i, n: n + 1 });
  return true;
}

function odeTopla(g, i, son) {
  const C = CONFIG, c = g.h[i], kil = c.isi >= C.kilPayi;
  let v = C.deger * Math.min(1, c.isi);
  if (kil) { v += C.kilOdul; g.olay.push({ ad: 'kil', i }); }
  if (c.sans) {
    let z = g.rnd(), od = C.sansOdul[0][1];
    for (const [p, o] of C.sansOdul) { od = o; if ((z -= p) < 0) break; }
    v += od; g.olay.push({ ad: 'sans', i, od });
  }
  if (!son) soguk(g, c);
  return v;
}

function birak(g) {
  const C = CONFIG, y = g.yol, n = y.length; g.yol = [];
  if (!n || g.bitti) return 0;
  if (n === 1 && y[0] === g.kor) return patlat(g);
  const korlu = y.includes(g.kor), kat = korlu ? g.kat : 1, son = y[n - 1];
  let top = 0; for (const i of y) top += odeTopla(g, i, false);
  const kazanc = Math.round(top * n * kat);
  if (korlu || (g.kor < 0 && n >= C.korZincir)) {
    g.kat = n >= C.korZincir ? Math.max(1, g.kat) + 1 : g.kat;
    g.kor = son; const c = g.h[son]; c.isi = C.hazir; c.hazirT = g.t; c.sans = false;
  }
  g.puan += kazanc; g.enZincir = Math.max(g.enZincir, n);
  g.olay.push({ ad: 'zincir', yol: y, n, kat, kazanc, kor: g.kor === son, yeniKat: g.kat });
  say(g, n); return kazanc;
}

function patlat(g) {
  const k0 = g.kor, kat = g.kat, s = alan(k0, kat);
  let top = 0, n = 0, onar = 0; const once = g.yanik;
  for (const i of s) {
    if (g.h[i].yanik) { soguk(g, g.h[i]); g.yanik--; onar++; }
    else { const sansli = g.h[i].sans; const v = odeTopla(g, i, false); top += CONFIG.patlaDeger + (sansli ? v : 0); n++; }
  }
  const kazanc = Math.round(top * kat * kat);
  g.kor = -1; g.kat = 0; g.puan += kazanc; g.onarim += onar; g.enPatlama = Math.max(g.enPatlama, kat);
  g.olay.push({ ad: 'patladi', i: k0, alan: s, kat, kazanc, onar, sonAnda: once === CONFIG.yanikSinir - 1 && onar > 0 });
  say(g, n); return kazanc;
}

function say(g, n) {
  const C = CONFIG; g.blokSay += n;
  const h = blokHedef(g.blok);
  if (g.blokSay >= h) {
    const od = C.blokOdul * g.blok;
    g.blokSay -= h; g.puan += od; g.blok++; g.serin = C.serin;
    g.olay.push({ ad: 'blok', blok: g.blok - 1, od });
  }
}
const blokHedef = b => CONFIG.blokIlk + CONFIG.blokArtis * (b - 1);

/* ---- tesis ---- */
const tesisKat = s => Math.pow(CONFIG.tesisKat, s - 1);
const tesisFiyat = s => Math.round(CONFIG.tesisFiyat * Math.pow(CONFIG.tesisFiyatArtis, s - 1) / 100) * 100;
const tesisGelir = s => CONFIG.tesisGelir * tesisKat(s);
