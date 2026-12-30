// Derin Nefes — kurallar, fiyatlar, yazılar. Sayıların hepsi burada durur.
const GW = 72, GH = 660;            // deniz ızgarası: 1 kare = 1 metre
const SON_DIP = 640;

const BOLGE = [
  { ad: 'Sığlık',          y: 0,   su: [.16, .52, .60], kural: 'Güneş yolu gösterir. Havana bak, yeter.' },
  { ad: 'Yosun Ormanı',    y: 35,  su: [.10, .40, .36], kural: 'Yosun seni yavaşlatır. Aralardan geç.' },
  { ad: 'Mercan Kenti',    y: 80,  su: [.08, .34, .48], kural: 'Dikenli kestaneye değme, 8 can götürür.' },
  { ad: 'Batık Gemiler',   y: 130, su: [.07, .25, .34], kural: 'Köpekbalığı hızlı yüzeni duyar. Yanında yavaşla.' },
  { ad: 'Mağaralar',       y: 185, su: [.06, .17, .26], kural: 'Tavandaki hava ceplerinde soluklanabilirsin.' },
  { ad: 'Alacakaranlık',   y: 245, su: [.045, .11, .22], kural: 'Mavi ışık dosttur. Mor ışık yakar.' },
  { ad: 'Buzlu Akıntı',    y: 310, su: [.07, .17, .26], kural: 'Akıntı seni iter. Kaya arkasına sığın.' },
  { ad: 'Sıcak Bacalar',   y: 380, su: [.17, .085, .06], kural: 'Baca önce fokurdar, sonra 30 can yakar.' },
  { ad: 'Kemik Ovası',     y: 455, su: [.10, .12, .135], kural: 'Hızlı yüzen kumu kaldırır, önünü göremez.' },
  { ad: 'Dipsiz Çukur',    y: 535, su: [.04, .05, .11], kural: 'Çukur nefes alır. Nefesle aşağı çekilirsin.' },
];
BOLGE.forEach((b, i) => { b.alt = i < 9 ? BOLGE[i + 1].y : SON_DIP; });
const bolgeNo = y => { let i = 9; while (i > 0 && y < BOLGE[i].y) i--; return i; };

// 15 değerli: f fiyat, kg ağırlık, s kesme süresi (güç 1 iken sn; 0 = değince alınır), b bölge ağırlıkları
const DEGERLI = [
  { id: 'kabuk',   ad: 'Deniz kabuğu',  f: 4,   kg: 1,  s: 0,   b: { 0: 7, 1: 4 } },
  { id: 'inci',    ad: 'İnci',          f: 9,   kg: 1,  s: .8,  b: { 0: 3, 1: 4, 2: 2, 4: 2 } },
  { id: 'kehribar',ad: 'Kehribar',      f: 18,  kg: 2,  s: 0,   b: { 1: 5, 2: 2, 3: 1 } },
  { id: 'mercan',  ad: 'Kızıl mercan',  f: 30,  kg: 3,  s: 1.5, b: { 2: 6, 3: 1 } },
  { id: 'bakir',   ad: 'Bakır cevheri', f: 46,  kg: 4,  s: 3,   b: { 2: 4, 3: 2, 4: 1 } },
  { id: 'parca',   ad: 'Batık parçası', f: 62,  kg: 5,  s: 2,   b: { 3: 9, 5: 1 } },
  { id: 'gumus',   ad: 'Gümüş',         f: 80,  kg: 5,  s: 5,   b: { 3: 3, 4: 4, 5: 1, 6: 1 } },
  { id: 'altin',   ad: 'Altın',         f: 120,  kg: 7,  s: 7,   b: { 3: 2, 4: 3, 5: 2, 7: 2 } },
  { id: 'ametist', ad: 'Ametist',       f: 150, kg: 7,  s: 9,   b: { 4: 4, 5: 3, 8: 2 } },
  { id: 'aytasi',  ad: 'Ay taşı',       f: 195, kg: 8,  s: 12,  b: { 5: 6, 6: 2, 9: 2 } },
  { id: 'akua',    ad: 'Akuamarin',     f: 250, kg: 9,  s: 16,  b: { 6: 6, 7: 1 } },
  { id: 'obsidyen',ad: 'Obsidyen',      f: 310, kg: 10, s: 20,  b: { 7: 7 } },
  { id: 'yakut',   ad: 'Yakut',         f: 390, kg: 10, s: 25,  b: { 7: 4, 8: 1 } },
  { id: 'opal',    ad: 'Kemik opali',   f: 520, kg: 12, s: 32,  b: { 8: 6, 9: 2 } },
  { id: 'elmas',   ad: 'Kara elmas',    f: 760, kg: 14, s: 42,  b: { 9: 6 } },
];
// Atölye: bulunanlar birleşip parça olur. t = sn
const URUN = [
  { id: 'tarak',   ad: 'Sedef tarak',    t: 14, g: { kabuk: 2, mercan: 1 } },
  { id: 'bilezik', ad: 'Bilezik',        t: 16, g: { bakir: 2, mercan: 1 } },
  { id: 'fener',   ad: 'Gemici feneri',  t: 18, g: { bakir: 1, parca: 1 } },
  { id: 'yuzuk',   ad: 'Yüzük',          t: 20, g: { gumus: 1, kehribar: 1 } },
  { id: 'kolye',   ad: 'Kolye',          t: 24, g: { inci: 2, altin: 1 } },
  { id: 'ayna',    ad: 'El aynası',      t: 24, g: { gumus: 1, parca: 1 } },
  { id: 'muhur',   ad: 'Mühür',          t: 28, g: { ametist: 1, kehribar: 2 } },
  { id: 'kandil',  ad: 'Kandil',         t: 32, g: { aytasi: 1, bakir: 2 } },
  { id: 'kupe',    ad: 'Küpe',           t: 34, g: { akua: 1, gumus: 1 } },
  { id: 'bicak',   ad: 'Cam bıçak',      t: 36, g: { obsidyen: 1, altin: 1 } },
  { id: 'bros',    ad: 'Broş',           t: 38, g: { yakut: 1, altin: 1 } },
  { id: 'madalyon',ad: 'Madalyon',       t: 42, g: { opal: 1, ametist: 1 } },
  { id: 'pusula',  ad: 'Dip pusulası',   t: 48, g: { elmas: 1, aytasi: 1 } },
];
// Köy: sabit takas tablosu, 13 malzeme
const MALZEME = [
  { id: 'yay',    ad: 'Yay',         g: { kolye: 1, yuzuk: 1 } },
  { id: 'conta',  ad: 'Conta',       g: { bilezik: 1, tarak: 1 } },
  { id: 'recine', ad: 'Reçine',      g: { tarak: 1, kehribar: 2 } },
  { id: 'boru',   ad: 'Bakır boru',  g: { bilezik: 1, fener: 1 } },
  { id: 'kaucuk', ad: 'Kauçuk',      g: { fener: 1, mercan: 3 } },
  { id: 'deri',   ad: 'Deri',        g: { ayna: 1, tarak: 1 } },
  { id: 'disli',  ad: 'Dişli',       g: { fener: 1, yuzuk: 1 } },
  { id: 'mercek', ad: 'Mercek',      g: { muhur: 1, ayna: 1 } },
  { id: 'celik',  ad: 'Çelik',       g: { kandil: 1, ayna: 1 } },
  { id: 'aku',    ad: 'Akü',         g: { kupe: 1, kandil: 1 } },
  { id: 'titan',  ad: 'Titan',       g: { bicak: 1, bros: 1 } },
  { id: 'kece',   ad: 'Kalın keçe',  g: { madalyon: 1, kupe: 1 } },
  { id: 'tuz',    ad: 'Işıl tuz',    g: { pusula: 1, madalyon: 1 } },
];
const AD = {}; const FIYAT = {}; const KG = {};
for (const d of DEGERLI) { AD[d.id] = d.ad; FIYAT[d.id] = d.f; KG[d.id] = d.kg; }
for (const u of URUN) { AD[u.id] = u.ad; let t = 0; for (const k in u.g) t += FIYAT[k] * u.g[k]; FIYAT[u.id] = Math.round(t * 1.15); }
for (const m of MALZEME) AD[m.id] = m.ad;
const DNO = {}; DEGERLI.forEach((d, i) => DNO[d.id] = i);

// Donanım: 6 parça, 12 seviye. d[] seviye 0..12
const DONANIM = [
  { id: 'tup',    ad: 'Hava tüpü', birim: 'sn hava',  ne: 'Daha uzun nefes',      c: 1,    m: ['boru', 'conta'],
    d: [50, 66, 84, 104, 126, 150, 176, 204, 234, 266, 300, 336, 376] },
  { id: 'giysi',  ad: 'Giysi',     birim: 'm derinlik',ne: 'Can ve basınç',       c: 1.15, m: ['deri', 'conta'],
    d: [22, 42, 68, 98, 130, 170, 215, 272, 340, 410, 490, 575, 660], can: [50, 65, 80, 95, 110, 125, 140, 160, 180, 200, 225, 250, 280] },
  { id: 'palet',  ad: 'Palet',     birim: 'hız',      ne: 'Daha hızlı yüzüş',     c: .9,   m: ['kaucuk', 'yay'],
    d: [4.2, 4.7, 5.2, 5.7, 6.2, 6.7, 7.2, 7.7, 8.2, 8.7, 9.2, 9.7, 10.3] },
  { id: 'kesici', ad: 'Kesici',    birim: 'güç',      ne: 'Taşı çabuk keser',     c: 1.05, m: ['disli', 'yay'],
    d: [1, 1.4, 1.9, 2.5, 3.2, 4, 5, 6.2, 7.6, 9.2, 11, 13, 15.5] },
  { id: 'isitici',ad: 'Isıtıcı',   birim: 'm soğuk',  ne: 'Üşümeden derine',      c: 1,    m: ['recine', 'boru'],
    d: [16, 34, 58, 88, 122, 160, 206, 260, 328, 398, 474, 562, 660] },
  { id: 'canta',  ad: 'Çanta',     birim: 'kg',       ne: 'Daha çok yük',         c: .95,  m: ['deri', 'yay'],
    d: [14, 20, 28, 38, 50, 64, 80, 98, 120, 145, 172, 202, 240] },
];
const DN = {}; DONANIM.forEach((d, i) => DN[d.id] = i);
const PARA_SEV = [36, 125, 270, 820, 1800, 3500];                // seviye 1..6 temel fiyatı
const ORTAK_MAL = ['mercek', 'celik', 'aku', 'titan', 'kece', 'tuz'];  // seviye 7..12 ortak malzemesi
const MAL_SAY = [[3, 1], [3, 2], [4, 3], [5, 3], [6, 4], [6, 5]];
function bedel(gi, sev) {           // sev: alınacak seviye 1..12
  const g = DONANIM[gi];
  if (sev <= 6) { const p = PARA_SEV[sev - 1] * g.c; const y = p < 200 ? 5 : p < 1000 ? 10 : 50; return { para: Math.round(p / y) * y }; }
  const i = sev - 7, b = {};
  b[g.m[i % 2]] = MAL_SAY[i][0];
  const o = ORTAK_MAL[i];
  b[o] = (b[o] || 0) + MAL_SAY[i][1];
  return { mal: b };
}
const TAS_SERT = [1.1, 1.6, 2.4, 3.4, 4.8, 6.4, 8.6, 11.5, 15, 19];  // 1 kare taş, güç 1 iken sn
const TAS_SEV  = [0, 0, 1, 2, 3, 4, 5, 6, 7, 8];                    // bölgenin taşı için gereken kesici
const KABUK_SEV = { 1: 1, 3: 3, 5: 5, 7: 7, 9: 9 };                 // bölge girişindeki sert tabaka

const BINA = [
  { id: 'hava',   ad: 'Hava dolumu', x: -4.5 },
  { id: 'kayit',  ad: 'Kayıt çanı',  x: -9 },
  { id: 'alim',   ad: 'Alım',        x: -14.5 },
  { id: 'donanim',ad: 'Donanım',     x: -21 },
  { id: 'atolye', ad: 'Atölye',      x: -28,   para: 2000,  yer: 95,  neden: 'Bulduklarını birleştirir' },
  { id: 'koy',    ad: 'Köy takası',  x: -35.5, para: 4200,  yer: 140, neden: 'Parça verir, malzeme alırsın' },
  { id: 'market', ad: 'Market',      x: -42.5, para: 7000,  yer: 186, neden: 'Yedek tüp, fişek, patlatıcı' },
  { id: 'muze',   ad: 'Fosil müzesi',x: -50,   para: 11000,  yer: 215, neden: 'Kemikler güce dönüşür' },
];
const BN = {}; BINA.forEach((b, i) => BN[b.id] = i);
const KASABA_SOL = -56;

const MARKET = [
  { id: 'yedek',  ad: 'Yedek tüp',      f: 220, en: 3, ne: 'Suda bas: tüpün yarısı dolar.' },
  { id: 'fisek',  ad: 'İşaret fişeği',  f: 140, en: 5, ne: 'Çevreyi aydınlatır, köpekbalığını kovar.' },
  { id: 'patlat', ad: 'Patlatıcı',      f: 260, en: 5, ne: '3 metre taşı kırar. 20 can yakar, uzaklaş.' },
];
const ISTASYON_F = [0, 0, 1500, 3000, 5000, 8000, 11000, 14500, 18500, 23000];

const FOSIL = [
  { ad: 'Yelken Balığı',    guc: 'Yüzüş %8 hızlanır',     k: 'hiz',   v: 1.08 },
  { ad: 'Taş Kaplumbağa',   guc: 'Can %15 artar',         k: 'can',   v: 1.15 },
  { ad: 'Sarmal Kabuklu',   guc: 'Hava %12 artar',        k: 'hava',  v: 1.12 },
  { ad: 'Buz Foku',         guc: 'Soğuk sınırı %8 iner',  k: 'isi',   v: 1.08 },
  { ad: 'Uzun Boyun',       guc: 'Çanta %15 büyür',       k: 'yuk',   v: 1.15 },
  { ad: 'Eski Balina',      guc: 'Kesici %20 güçlenir',   k: 'guc',   v: 1.2 },
];
const KEMIK_AD = ['kafatası', 'boyun', 'gövde', 'kuyruk'];

const DALGIC = [
  { ad: 'Beko',  z: 2, is: 'Çan ustası',  ne: 'Dalış çanını kurdu. Halatı parayla uzatırsın.', soz: 'Halatı ben tutarım. Sen dibe bak.' },
  { ad: 'Duru',  z: 4, is: 'Hekim',       ne: 'Suda canın yavaşça iyileşir.',                  soz: 'Yaran sudan korkmasın, ben varım.' },
  { ad: 'Sarp',  z: 5, is: 'Usta',        ne: 'Atölyede ikinci tezgâh açıldı.',                soz: 'Boş duran çekiç paslanır.' },
  { ad: 'Yaman', z: 6, is: 'Yükçü',       ne: 'Dalış başına 1 kez çantanı balonla yollar.',    soz: 'Yükü bana sal, elin boş kalsın.' },
  { ad: 'Ilgın', z: 7, is: 'Haritacı',    ne: 'Gizli yerler haritada nokta olur.',             soz: 'Saklı olan, çizilmemiş olandır.' },
];

const TEHLIKE = {
  hava:    { ad: 'Havan azalıyor',     can: 0,  yaz: v => `Dönüşe ${v} sn hava gerek. Çizgiye inince dön.` },
  basinc:  { ad: 'Basınç',             can: 3,  yaz: v => `${v} metreden sonra saniyede en az 3 can gider.` },
  soguk:   { ad: 'Soğuk',              can: 4,  yaz: v => `${v} metreden sonra üşürsün. Isın bitince saniyede 4 can gider.` },
  deniza:  { ad: 'Zehirli denizanası', can: 15, yaz: () => 'Bu denizanası 15 can götürür.' },
  mor:     { ad: 'Mor denizanası',     can: 30, yaz: () => 'Bu denizanası 30 can götürür.' },
  kestane: { ad: 'Deniz kestanesi',    can: 8,  yaz: () => 'Dikenine değersen 8 can gider.' },
  kopek:   { ad: 'Köpekbalığı',        can: 25, yaz: () => 'Isırığı 25 can götürür. Yavaş yüzeni duymaz.' },
  derink:  { ad: 'Dip köpekbalığı',    can: 45, yaz: () => 'Isırığı 45 can götürür. Önce durur, sonra atılır.' },
  baca:    { ad: 'Sıcak baca',         can: 30, yaz: () => 'Fışkırınca 30 can yakar. Önce fokurdar.' },
  akinti:  { ad: 'Akıntı',             can: 0,  yaz: () => 'Saniyede 3 metre iter. Can yakmaz.' },
  patlat:  { ad: 'Patlatıcı',          can: 20, yaz: () => 'Yanında durursan 20 can yakar.' },
};
const BEKCI = [
  { ad: 'Kelpçe',    tur: 'yengec',  z: 1, can: 15, vur: 20, saldiri: ['carp', 'atil'],               onSev: 2,  tanit: 'Yosunun kapısını tutan dev yengeç.' },
  { ad: 'Pasdiş',    tur: 'muren',   z: 3, can: 26, vur: 28, saldiri: ['atil', 'tara'],               onSev: 4,  tanit: 'Batığın içinde büyüyen müren.' },
  { ad: 'Kör Fener', tur: 'fener',   z: 5, can: 40, vur: 36, saldiri: ['atil', 'sac'],                onSev: 6,  tanit: 'Işığıyla çağırır, dişiyle karşılar.' },
  { ad: 'Közkabuk',  tur: 'kaplum',  z: 7, can: 74, vur: 46, saldiri: ['sut', 'carp', 'atil'],        onSev: 8,  tanit: 'Sırtında ateş taşıyan kaplumbağa.' },
  { ad: 'Yedikol',   tur: 'ahtapot', z: 9, can: 135, vur: 55, saldiri: ['carp', 'tara', 'sac', 'sut'], onSev: 11, tanit: 'Dibin son bekçisi. Sekizinci kolu zincirde.' },
];

const SAYFA = [
  'Adım Nermin. Bu defteri denize bırakıyorum. Bulan okusun, ama yavaş okusun.',
  'Solukburnu\'nda gelgit yok artık. Kimse sormuyor. Ben sordum.',
  'Geceleri dalgakırana yat. Taşın altından nefes gelir. On ikide bir.',
  'Yengeç beni kovalamadı. Yolumu kesti. Arada fark var.',
  'Mercanlar halka halka dizili. Sanki bir yarayı sarmışlar.',
  'Beko halatı tutuyor. Ona aşağıda ne duyduğumu söylemedim.',
  'Batıkların hepsi aynı yöne bakıyor: aşağıya. Çapaları birbirine bağlı.',
  'Eski liman kaydı: "Adayı yerinde tutmak için dibe zincir vuruldu."',
  'Ada neden yerinden oynasın? Bu soruyla üç gece uyumadım.',
  'Mağaranın duvarı sıcaktı. Elimi koydum. Duvar da elini koydu.',
  'Karanlıkta ışıklar yanıp söndü. Aynı ritim. On ikide bir.',
  'Bekçiler bizden bir şey korumuyor. Bir şeyi bizden koruyor.',
  'Akıntı rüzgârla değil. İçeri, dışarı. İçeri, dışarı.',
  'Nefes yavaşlıyor. Geçen yıl on ikiydi, şimdi on dörtte bir.',
  'Bacalar ağrı gibi. Zincir nereye değdiyse orası yanıyor.',
  'Solukburnu bir ada değil. Bir sırt. Biz onun sırtında ekmek pişirdik.',
  'Bu kemikler onun annesi. O da burada tek başına büyümüş.',
  'Zincirleri kesmeye tüpüm yetmez. Ama biri iner. Hep biri iner.',
  'Yedikol bana dokundu, bıraktı. Kolunun biri zincirin altında.',
  'Üç zincir var. Üçü de solungacında. Kesersen uyanır. Korkma, sırtındakileri bilir.',
];
const GIRIS = [
  'Solukburnu\'nda deniz yıllardır kıpırdamıyor. Balık az, tekne az.',
  'Teyzen Nermin otuz yıl önce daldı. Geriye eski takımı kaldı.',
  'Bu sabah kıyıya bir şişe vurdu. İçindeki yazı onun yazısı.',
];
const SONSOZ = [
  'Üçüncü zincir koptu. Çukur derin, çok derin bir nefes aldı.',
  'Karanlıkta bir göz açıldı. Koca bir ay kadar. Sana baktı, sonra yukarıya.',
  'Yıllardır ilk kez gelgit başladı. Solukburnu bir karış yükseldi, geri indi.',
  'Kimse düşmedi. Fırındaki ekmekler bile yerindeydi. Sırtındakileri biliyordu.',
  'Defterin son yaprağına bir satır ekledin: "Teyze, nefes alıyor."',
];
const OLUM = {
  hava: ['Havan bitti', 'Çubuktaki beyaz çizgi dönüş için gereken havadır.'],
  basinc: ['Basınç ezdi', 'Giysin bu derinliğe yetmiyor. Kırmızı çizginin üstünde kal.'],
  soguk: ['Soğuk dondurdu', 'Isıtıcın bu derinliğe yetmiyor. Mavi çizginin üstünde kal.'],
  deniza: ['Denizanası zehirledi', 'Her değişi 15 can götürür. Uzağından dolan.'],
  mor: ['Mor denizanası zehirledi', 'Her değişi 30 can götürür. Mor ışığa yaklaşma.'],
  kestane: ['Kestane dikeni', 'Her değişi 8 can götürür.'],
  kopek: ['Köpekbalığı ısırdı', 'Isırık 25 can götürür. Yanında yavaş yüz.'],
  derink: ['Dip köpekbalığı ısırdı', 'Isırık 45 can götürür. Durunca yana kaç.'],
  baca: ['Sıcak baca yaktı', 'Fışkırma 30 can götürür. Fokurdarken bekle.'],
  patlat: ['Patlatıcı yaktı', 'Bastıktan sonra 3 metre uzaklaş.'],
  bekci: ['Bekçi yendi', 'Kızaran yerden çekil. Yorulunca parlayan yerini kes.'],
};
