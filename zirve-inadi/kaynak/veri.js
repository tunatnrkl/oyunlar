// Zirve İnadı: bütün sayılar ve metinler. Denge ayarı yalnızca bu dosyadan yapılır.
const V = {
  SURUM: 5,
  EN: 48, BOY: 700, KARE_M: 1, MAG0: 474, MAG_H: 22, KOY_BOY: 4,
  OYUK: .3, OYUK_YOL: .6, DINLEN: .5, // kaya yüzünde oyuk sıklığı, ana yolda sıklık, derin oyukta gücün dolduğu sınır

  // ---- 8 dağ ---- taban: köyün rakımı (m), satir: dağın toplam boyu (m), bolum: kaç bölüm, dk: hedef süre
  // yayla: sıradaki bölümün kurulum bedeli (BEDEL katı), zor: zorluk kuşağı (100 = bir bölge), sev: bu dağda çıkılan en yüksek seviye, etki: bu dağın kendi kuralı
  DAG: [
    { ad: 'Kozalak Tepesi', taban: 0, satir: 150, bolum: 1, yayla: 0, dk: 30, zor: [0, 110], sev: 4, renk: '#6f8a5c', eser: [0], not: [0], kayip: 0, tas: 'Kozalak taşı', tasR: ['#c98d4e', '#6f4220'], kural: 'Kolay kaya', is: 'Kayma ihtimali yarı yarıya az.', etki: { kayma: .5 } },
    { ad: 'Çakıldak', taban: 60, satir: 290, bolum: 2, yayla: 2, dk: 60, zor: [90, 210], sev: 7, renk: '#a08a68', eser: [1], not: [1], kayip: 1, tas: 'Benekli çakıl', tasR: ['#e7d3a8', '#8a6a3c'], kural: 'Delik deşik dağ', is: 'Her bölümde bir mağara fazla.', etki: { magara: 1 } },
    { ad: 'Islık Dağı', taban: 200, satir: 600, bolum: 3, yayla: 2, dk: 120, zor: [190, 330], sev: 10, renk: '#6e8f8c', bekci: 0, eser: [2], not: [2], kayip: 2, tas: 'Islık taşı', tasR: ['#a7dccf', '#3f7f77'], kural: 'Uzun ipler', is: 'Yatay hat yarı ip harcar: iki hat bir ip.', etki: { hat: .5 } },
    { ad: 'Kartal Dişi', taban: 450, satir: 1250, bolum: 5, yayla: 3, dk: 240, zor: [290, 440], sev: 13, renk: '#8f8375', eser: [3], not: [3], kayip: 3, tas: 'Kartal gözü', tasR: ['#ffd05a', '#a35c12'], kural: 'Kartal rüzgârı', is: 'Tırmanmak %15 az güç yer.', etki: { guc: .85 } },
    { ad: 'Suskun Dağ', taban: 900, satir: 2400, bolum: 8, yayla: 2, dk: 480, zor: [400, 590], sev: 17, renk: '#a7845f', bekci: 1, eser: [4, 5], not: [4, 5], kayip: 4, tas: 'Sessiz taş', tasR: ['#c7b4e8', '#5d4a86'], kural: 'Dolu damarlar', is: 'Maden %20 daha bol.', etki: { yogun: 1.2 } },
    { ad: 'Mavi Diş', taban: 1700, satir: 4800, bolum: 16, yayla: 2, dk: 960, zor: [560, 700], sev: 21, renk: '#7fa3bd', eser: [6, 7], not: [6, 7], kayip: 5, tas: 'Mavi diş', tasR: ['#8fd2ff', '#2a68b0'], kural: 'Buz kabuğu', is: 'Kayma %30 fazla, kırmak %15 kolay.', etki: { kayma: 1.3, kir: 1.15 } },
    { ad: 'Gürültü Dağı', taban: 3200, satir: 9600, bolum: 32, yayla: 3, dk: 1920, zor: [670, 900], sev: 25, renk: '#7d7f98', bekci: 2, eser: [8, 9], not: [8, 9], kayip: 6, tas: 'Gök taşı', tasR: ['#d8d8ea', '#4c4f78'], kural: 'Deli hava', is: 'Hava iki kat sık değişir.', etki: { hava: .5 } },
    { ad: 'Çan Dağı', taban: 6000, satir: 19200, bolum: 64, yayla: 4, dk: 3840, zor: [870, 1200], sev: 30, renk: '#5f6a94', bekci: 3, eser: [10, 11], not: [10, 11], kayip: 7, tas: 'Çan bakırı', tasR: ['#ffb27a', '#9c4a24'], kural: 'Yıldız ışığı', is: 'Güneşli hava iki kat uzun sürer.', etki: { gunes: 2 } },
  ],
  // ---- ölçek ---- bir yükseltmenin ortalama fiyatı, dağ dağ. Bütün fiyatlar buna bağlıdır, süre buradan ayarlanır
  BEDEL: [1950, 1200, 8700, 29000, 160000, 500000, 1200000, 3700000],
  SEV_EN: 30, YET: [5, 15, 25], // yeteneklerin açıldığı seviyeler; görünüş her 5 seviyede baştan değişir
  // ---- mola, kamp, mağara, hat ----
  MOLA_DK: 10, MOLA_KAT: 1.3,                            // hedef sürede kaç dakikada bir mola; moladaki dükkânın pahası
  EK: { sandik: { ad: 'Sandık', is: 'Taşlarını kampta bırakırsın', kat: .8, dag: 2 }, alici: { ad: 'Taş alıcısı', is: 'Taşı kampta %85 fiyata satarsın', kat: 1.5, dag: 2 }, tezgah: { ad: 'Tamir tezgâhı', is: 'Malzemeni kampta yükseltirsin', kat: 2, dag: 3 } }, ALICI: .85,
  HAT_DAG: 3, HAT_HIZ: 16, HAT_EN: 1.6,                   // yatay hat: hangi dağda, saniyede kare, ip boyunun kaç katına kadar
  MAGARA_DAG: 2, MAGARA_YOGUN: 3.2, MAGARA_SN: 600, // boşalan mağaranın madeni bu sürede yeniden büyür
  // ---- hava ---- kat sayılar ekranda da yazar
  HAVA_DAG: 2, HAVA_UYAR: 25,
  HAVA: {
    acik: { ad: 'Açık hava', is: '', sn: [90, 160], pay: 3 },
    gunes: { ad: 'Güneş', is: 'Kayma ve güç harcama %25 az', sn: [90, 150], pay: 2, kayma: .75, guc: .75 },
    yagmur: { ad: 'Yağmur', is: 'Kayma %50 fazla', sn: [60, 110], pay: 2, kayma: 1.5 },
    sis: { ad: 'Sis', is: 'Görüş %35 kısa', sn: [60, 110], pay: 2, gorus: .65 },
    kar: { ad: 'Kar fırtınası', is: 'İki kat hızlı üşürsün, görüş %20 kısa', sn: [60, 100], pay: 2, soguk: 2, gorus: .8 },
  }, KAR_ZOR: 480, // kar fırtınası bu zorluktan yukarıda, yağmur aşağıda
  // ---- kafa lambası ---- karanlık yalnızca yükseklikle artar
  KARA_BAS: 70, KARA_TAM: 1100, KARA_EN: .93, GORUS: 7, GORUS_AZ: 1.9,
  // ---- bölüm hedefleri ---- küçük, süresiz; ödülü bölüm bitince verilir
  GOREV: { mola: 'Bütün mola yerlerine uğra', tas: 'Dağ taşı topla', magara: 'Bütün mağaralara gir', sahan: 'Düz sahanlıklara uğra' },
  // ---- prestij ---- her zirve 2 inat puanı, o dağın kayıp dağcısı köydeyse 1 puan daha
  PUAN_ZIRVE: 2, PUAN_KAYIP: 1, INAT_EN: 15,
  INAT: {
    kol: { ad: 'Demir kol', is: 'Kırma hızı', kat: .05, r: 'kazma' }, ciger: { ad: 'Geniş ciğer', is: 'En çok güç', kat: .05, r: 'matara' }, sirt: { ad: 'Sağlam sırt', is: 'Çanta yeri', kat: .05, r: 'canta' },
    dil: { ad: 'Tüccar dili', is: 'Satış', kat: .05, r: 'yuzuk' }, dugum: { ad: 'Usta düğüm', is: 'İp uzunluğu', kat: .04, r: 'ipek' }, kan: { ad: 'Sıcak kan', is: 'Soğuğa dayanma süresi', kat: .08, r: 'mont' },
  },
  ASANSOR_DAG: 3, ASANSOR_HIZ: 14, // yük asansörü bu dağda açılır; saniyede kare
  // ---- ip ve istasyon ---- bir yedek ip + bir bağlama takımı = bir istasyon. Fiyat metreyle doğru orantılı, dağa göre
  IP_KAT: .0022, TAKIM_KAT: .03, TEDARIK_EN: 40,         // metre başına ve takım başına, BEDEL'in payı
  ILK_IP: 6, ILK_TAKIM: 5,                               // her yeni dağa en az bununla başlanır
  IN_HIZ: 60, CIK_HIZ: 42, CIK_GUC: .25,                 // istasyonlar arası saniyede kare; çıkışın güç payı (tırmanışa göre)
  KAY_KAT: .0006, KAY_CAN: .04, KAY_ARA: 14,             // eldivensiz 100 metrede kayma: zorluk x KAY_KAT; düşünce giden can; düşüşten sonra güvenli hamle
  BAG_SURE: .9,                                          // düğüm atma süresi

  // ---- taşlar (1 numaradan başlar) ----
  TAS: [null,
    { ad: 'Kuvars', fiyat: 25, agir: 1, renk: '#f4efe4', renk2: '#c9bfae', sekil: 0 },
    { ad: 'Bakır taşı', fiyat: 45, agir: 1, renk: '#e08a4f', renk2: '#a5532a', sekil: 1 },
    { ad: 'Gümüş', fiyat: 75, agir: 1, renk: '#d5dee6', renk2: '#8d9dab', sekil: 2 },
    { ad: 'Amber', fiyat: 180, agir: 2, renk: '#ffb52e', renk2: '#d07a08', sekil: 3 },
    { ad: 'Ametist', fiyat: 340, agir: 2, renk: '#b678f0', renk2: '#7a3cb8', sekil: 0 },
    { ad: 'Turkuaz', fiyat: 600, agir: 2, renk: '#3fd6cb', renk2: '#17948f', sekil: 1 },
    { ad: 'Zümrüt', fiyat: 1050, agir: 3, renk: '#38cf72', renk2: '#128544', sekil: 4 },
    { ad: 'Yakut', fiyat: 1800, agir: 3, renk: '#ff4d63', renk2: '#b3142f', sekil: 5 },
    { ad: 'Buz elması', fiyat: 3000, agir: 3, renk: '#a9ecff', renk2: '#4fa9d8', sekil: 5 },
    { ad: 'Rüzgâr taşı', fiyat: 4500, agir: 4, renk: '#cfe9d2', renk2: '#6fae8b', sekil: 6 },
    { ad: 'Safir', fiyat: 7200, agir: 4, renk: '#4a7dff', renk2: '#1c3fb8', sekil: 4 },
    { ad: 'Şimşek camı', fiyat: 10500, agir: 5, renk: '#fff06a', renk2: '#d79b00', sekil: 7 },
    { ad: 'Kara buz', fiyat: 15000, agir: 5, renk: '#4b5678', renk2: '#1b2138', sekil: 0 },
    { ad: 'Ay taşı', fiyat: 21000, agir: 6, renk: '#e9e4ff', renk2: '#9d93d6', sekil: 3 },
    { ad: 'Yıldız parçası', fiyat: 30000, agir: 6, renk: '#ffe9a8', renk2: '#ff9d5c', sekil: 8 },
    // 16-23: dağ taşları, DAG'dan eklenir; ağırlığı yok, satılmaz
  ],

  // ---- 12 bölge ---- (sert: kırma sertliği, guc: güç çarpanı, hasar: tehlike hasarı)
  BOLGE: [
    { ad: 'Çam Yamacı', kural: 'Oyuktan oyuğa tutun, parlayan madeni kaz.', sertlik: 24, guc: 1.0, hasar: 2, tas: { 1: 50, 2: 32, 3: 18 }, yogun: .11 },
    { ad: 'Çakıl Sırtı', kural: 'Gevşek taşı kırınca üstündeki de düşer.', sertlik: 32, guc: 1.1, hasar: 4, tas: { 1: 25, 2: 30, 3: 25, 4: 20 }, yogun: .115 },
    { ad: 'Şelale Kayası', kural: 'Islak kaya kaydırır, kenarından git.', sertlik: 48, guc: 1.2, hasar: 7, tas: { 2: 20, 3: 25, 4: 30, 5: 25 }, yogun: .11 },
    { ad: 'Kartal Yarları', kural: 'Hava akımı seni bedavaya yukarı taşır.', sertlik: 67, guc: 1.3, hasar: 11, tas: { 3: 20, 4: 26, 5: 30, 6: 24 }, yogun: .12 },
    { ad: 'Eski Manastır', kural: 'Farklı tuğlanın ardında gizli oda olabilir.', sertlik: 88, guc: 1.4, hasar: 18, tas: { 3: 15, 4: 20, 5: 20, 6: 25, 7: 20 }, yogun: .13 },
    { ad: 'Kar Hattı', kural: 'Kar çabuk kırılır. Çatlarsa üstüne çöker.', sertlik: 112, guc: 1.55, hasar: 28, tas: { 3: 16, 4: 16, 5: 10, 6: 16, 7: 21, 8: 21 }, yogun: .11 },
    { ad: 'Mavi Buzul', kural: 'Çatlak buzun birini kır, hepsi dökülür.', sertlik: 185, guc: 1.8, hasar: 40, tas: { 3: 13, 4: 11, 6: 7, 7: 11, 8: 18, 9: 22, 10: 18 }, yogun: .095 },
    { ad: 'Rüzgâr Geçidi', kural: 'Rüzgâr esince dur ve tutun.', sertlik: 248, guc: 2.1, hasar: 58, tas: { 3: 11, 4: 9, 8: 10, 9: 16, 10: 20, 11: 34 }, yogun: .095 },
    { ad: 'Fırtına Omzu', kural: 'Parlayan yere yıldırım düşer, oradan çık.', sertlik: 310, guc: 2.5, hasar: 85, tas: { 3: 8, 4: 7, 9: 10, 10: 15, 11: 29, 12: 31 }, yogun: .09 },
    { ad: 'Donmuş Orman', kural: 'Gölge görürsen kenara çekil, sarkıt düşer.', sertlik: 372, guc: 2.9, hasar: 125, tas: { 3: 7, 4: 7, 10: 9, 11: 27, 12: 21, 13: 29 }, yogun: .09 },
    { ad: 'Bulut Üstü', kural: 'Hava ince: güç çabuk biter, ama hızlı tırmanırsın.', sertlik: 434, guc: 3.4, hasar: 180, tas: { 11: 25, 12: 15, 13: 30, 14: 30 }, yogun: .09 },
    { ad: 'Yıldız Zirvesi', kural: 'Gece ışığı saklı taşları kısa süre parlatır.', sertlik: 496, guc: 3.9, hasar: 250, tas: { 11: 10, 12: 10, 13: 25, 14: 30, 15: 32 }, yogun: .1 },
  ],

  // ---- 6 parça ----
  PARCA: {
    kazma: { ad: 'Kazma', is: 'Kırma hızı', birim: '', deger: [20, 27, 37, 51, 70, 95, 120, 150, 185, 225, 270, 320], fiyatKat: 1.0, ozel: 'bileme',
      yetenek: { 5: 'Vurduğun karenin arkası da çatlar', 15: 'Sert kayayı da kırar', 25: 'İki kareyi birden kırar' } },
    mont: { ad: 'Mont', is: 'Dayandığı yükseklik', birim: ' m', metre: 90, fiyatKat: 1.1, ozel: 'kaztuyu',
      yetenek: { 5: 'Aşağıda iki kat hızlı ısınırsın', 15: 'Rüzgâr seni itemez', 25: 'Soğuk artık canını azaltmaz' } },
    lamba: { ad: 'Kafa lambası', is: 'Yolu tam gösterdiği yükseklik', birim: ' m', metre: 105, fiyatKat: .6, ozel: 'ayna',
      yetenek: { 5: 'Madenler karanlıkta da parlar', 15: 'Sis görüşünü kısaltmaz', 25: 'Mağaranın tamamını aydınlatır' } },
    bot: { ad: 'Bot', is: 'Tırmanma hızı', birim: '', deger: [100, 108, 117, 126, 135, 145, 156, 168, 180, 193, 206, 220], tasi: [6, 12, 24, 42, 66, 98, 128, 156, 190, 225, 268, 330], fiyatKat: .9, ozel: 'taban',
      yetenek: { 5: 'Islak kayada kaymaz', 15: 'Açık yolda %25 hızlı', 25: 'Ağır yük hiç yavaşlatmaz' } },
    matara: { ad: 'Güç matarası', is: 'En çok güç', birim: '', deger: [10, 17, 28, 44, 68, 100, 140, 190, 250, 325, 410, 500], fiyatKat: .95, ozel: 'suzgec',
      yetenek: { 5: 'Tutunup dururken güç az az dolar', 15: 'Güç biterken bir yudum daha', 25: 'İnce hava fazladan güç yemez' } },
    canta: { ad: 'Çanta', is: 'Taşıma yeri', birim: '', deger: [7, 14, 27, 48, 78, 120, 150, 182, 216, 252, 290, 330], fiyatKat: 1.05, ozel: 'yama',
      yetenek: { 5: 'Düşersen yükün dörtte üçü kalır', 15: 'Yük botlara %25 hafif gelir', 25: 'Düşersen yükün hepsi kalır' } },
    eldiven: { ad: 'Eldiven', is: 'Kayma ihtimalini düşürür', on: '%', birim: '', deger: [0, 20, 36, 49, 59, 67, 74, 79, 83, 87, 89, 91], fiyatKat: .7, ozel: 'recine',
      yetenek: { 5: 'Düşünce canın yarı yarıya az gider', 15: 'İstasyona çıkmak güç yemez', 25: 'Düşünce canın hiç gitmez' } },
    ip: { ad: 'İp ve kask', is: 'En çok can ve ip boyu', birim: '', deger: [10, 18, 32, 52, 82, 120, 175, 250, 350, 480, 650, 850], uzun: [14, 34], fiyatKat: .85, ozel: 'ipek',
      yetenek: { 5: 'Düğümü üç kat hızlı atarsın', 15: 'Her çıkışta bir ölümcül darbeden kurtarır', 25: 'Islak kaya hiç can yakmaz' } },
  },
  PARCA_SIRA: ['kazma', 'matara', 'canta', 'mont', 'eldiven', 'lamba', 'bot', 'ip'],

  // ---- atölye ----
  ESYA: {
    toka: { ad: 'Gümüş toka', ic: { 3: 2, 4: 1 }, sure: 120 },
    kolye: { ad: 'Amber kolye', ic: { 4: 2, 7: 1 }, sure: 140 },
    yuzuk: { ad: 'Yakut yüzük', ic: { 3: 1, 8: 2 }, sure: 160 },
    kupe: { ad: 'Buz küpe', ic: { 9: 2 }, sure: 170 },
    can: { ad: 'Rüzgâr çanı', ic: { 10: 2, 5: 1 }, sure: 190 },
    bros: { ad: 'Safir broş', ic: { 11: 3, 6: 1 }, sure: 200 },
    fener: { ad: 'Şimşek feneri', ic: { 12: 3, 4: 1 }, sure: 230 },
    maske: { ad: 'Kara maske', ic: { 13: 3, 7: 1 }, sure: 250 },
    pusula: { ad: 'Ay pusulası', ic: { 14: 3, 11: 1 }, sure: 280 },
    tac: { ad: 'Yıldız tacı', ic: { 15: 3, 13: 1 }, sure: 300 },
  },
  TAS_ALIS: 2,                    // eksik taşı köyden almanın, satışa göre katı
  TEPSI: 5,                       // bir gözde en çok kaç eşya pişer
  GOZ_KAT: [0, 0, 0, 3, 5, 8], // 4., 5., 6. göz

  // ---- takas ----
  MALZEME: {
    kece: { ad: 'Keçe', ic: { kolye: 1, yuzuk: 1 } },
    percin: { ad: 'Perçin', ic: { kupe: 2, toka: 3 } },
    karabina: { ad: 'Karabina', ic: { can: 1, bros: 1 } },
    tel: { ad: 'Çelik tel', ic: { fener: 1, can: 1 } },
    kayis: { ad: 'Kayış', ic: { maske: 1, bros: 2 } },
    makara: { ad: 'Makara', ic: { pusula: 1, maske: 1 } },
    kanca: { ad: 'Altın kanca', ic: { pusula: 1, toka: 3 } },
    bileme: { ad: 'Bileme taşı', ic: { kupe: 2, can: 1 }, parca: 'kazma' },
    kaztuyu: { ad: 'Kaz tüyü', ic: { bros: 1, kupe: 1 }, parca: 'mont' },
    taban: { ad: 'Dikenli taban', ic: { can: 2, kolye: 1 }, parca: 'bot' },
    suzgec: { ad: 'Hava süzgeci', ic: { bros: 1, toka: 2 }, parca: 'matara' },
    recine: { ad: 'Çam reçinesi', ic: { kupe: 1, kolye: 2 }, parca: 'eldiven' },
    ayna: { ad: 'Çukur ayna', ic: { kupe: 1, toka: 2 }, parca: 'lamba' },
    yama: { ad: 'Deri yama', ic: { kolye: 3, toka: 1 }, parca: 'canta' },
    ipek: { ad: 'İpek ip', ic: { bros: 1, yuzuk: 2 }, parca: 'ip' },
  },
  // seviyelerin istediği malzeme; her 5. seviye ayrıca o dağın taşını ister: [seviye]: adet
  ISTEK: {
    17: { kece: 1 }, 18: { kece: 2 }, 19: { percin: 1 }, 20: { percin: 2 }, 21: { percin: 2 }, 22: { percin: 1, karabina: 1 }, 23: { karabina: 1, ozel: 1 }, 24: { karabina: 1, tel: 1 }, 25: { tel: 1, ozel: 1 },
    26: { tel: 1, kayis: 1 }, 27: { kayis: 1, ozel: 1 }, 28: { kayis: 1, makara: 1 }, 29: { makara: 1, ozel: 1, kanca: 1 }, 30: { makara: 1, ozel: 2, kanca: 1 },
  },
  DTAS: { 5: 1, 10: 2, 15: 3, 20: 4, 25: 5, 30: 6 },

  // ---- köy ---- (x: dükkânın ortası)
  BINA: {
    evler: { ad: 'Köy evleri', x: 3, kat: 2, is: 'Kurtardıkların burada yaşar' },
    defter: { ad: 'Defter', x: 8, kat: 3, is: 'Dağın hikâyesi' },
    cadir: { ad: 'Çadır', x: 12, fiyat: 0, is: 'Kaydet ve dinlen' },
    asevi: { ad: 'Aşevi', x: 16, fiyat: 0, is: 'Çorba güç doldurur' },
    hat: { ad: 'Dağ istasyonu', x: 20, fiyat: 0, is: 'Kamplara ve başka dağlara gider' },
    tarti: { ad: 'Taş tartısı', x: 24, fiyat: 0, is: 'Taş satılır' },
    dukkan: { ad: 'Dükkân', x: 28, fiyat: 0, is: 'Malzeme yükseltilir' },
    kamp: { ad: 'Kamp dükkânı', x: 32, kat: 1, is: 'Fişek, çorba, sargı' },
    atolye: { ad: 'Atölye', x: 36, kat: 2.5, is: 'Taşlardan eşya yapar' },
    takas: { ad: 'Köy meydanı', x: 40, kat: 2.5, is: 'Eşyayı malzemeyle değişir' },
    muze: { ad: 'Müze', x: 45, kat: 3, is: 'Bulduğun eserler' },
  },


  ESER: [
    { ad: 'Çam kozalağı mühür', soz: 'Köyün ilk mührü.' }, { ad: 'Çatlak çömlek', soz: 'Dibinde kurumuş nane var.' }, { ad: 'Taş balık', soz: 'Şelaleyi çıkmaya çalışan bir balık.' },
    { ad: 'Kartal tüyü kalem', soz: 'Ucu hâlâ mürekkepli.' }, { ad: 'Sağır çan', soz: 'Dili yok, yine de saklanmış.' }, { ad: 'Tahta kayak', soz: 'Teki kayıp.' },
    { ad: 'Buzda çiçek', soz: 'Kırk yıldır solmamış.' }, { ad: 'Fırıldak', soz: 'Rüzgâr yokken bile döner.' }, { ad: 'Yanık pusula', soz: 'Hep yukarıyı gösterir.' },
    { ad: 'Buz flüt', soz: 'Üfleyince dudağın yapışır.' }, { ad: 'Bulut kavanozu', soz: 'İçi pofuduk.' }, { ad: 'Çan dili', soz: 'Zirvedeki çanın eksik parçası.' },
  ],
  TAKIM: [
    { ad: 'Yamaç takımı', arti: 'Soğuk çubuğu %20 yavaş dolar' }, { ad: 'Eski günler takımı', arti: 'Eser sesi iki kat uzaktan duyulur' },
    { ad: 'Fırtına takımı', arti: 'Taşlar %5 pahalı satılır' }, { ad: 'Gökyüzü takımı', arti: 'En çok güç %10 artar' },
  ],
  NOT: [
    'Ben Sarp. Zirvedeki çan sustu. Çığı artık kimse haber vermiyor. Çıkıp bakacağım.',
    'Çakıllar altımdan kaydı. Köyde "vazgeç" dediler. Duymamış gibi yaptım.',
    'Şelalenin arkasında uyudum. Su sesi, annemin ninnisine benziyor.',
    'Kartallar beni bir çalı sandı. Üstüme kondular. Kıpırdamadım.',
    'Manastırdakiler çanı dinlermiş. Çan sustuğu gün onlar da inmiş.',
    'İlk kar. Köyün ışıkları buradan bir avuç pirinç kadar.',
    'Buzun içinde kendi yüzümü gördüm. Yaşlanmışım. Kaşlarım hâlâ inatçı.',
    'Rüzgâr adımı söyledi. Ya da ben öyle duymak istedim.',
    'Yıldırım pusulamı yaktı. Artık yukarı neresiyse oraya gidiyorum.',
    'Ağaçlar donmuş ama ayakta. Ben de öyleyim.',
    'Bulutların üstündeyim. Aşağıda bir çocuk el sallıyor. Sen misin?',
    'Çanın dili kırılmış. Ben getiremedim. Belki sen getirirsin. İnadını bırakma.',
  ],
  KAYIP: [ // her dağda bir kişi: ad, verdiği kolaylık
    { ad: 'Taşçı Rıfat', arti: '%8 hızlı kırma' }, { ad: 'Aşçı Melek', arti: '%10 az güç harcama' },
    { ad: 'Hamal Cemil', arti: 'Çantaya +10 yer' }, { ad: 'Terzi Nuray', arti: 'Soğuk %10 yavaş dolar' },
    { ad: 'Hekim İlyas', arti: '%10 fazla can' }, { ad: 'İpçi Songül', arti: 'İpin %15 uzar' },
    { ad: 'Usta Kirkor', arti: 'Atölye %25 hızlı pişirir' }, { ad: 'Tartıcı Yeter', arti: 'Satışta %5 fazla akçe' },
  ],
  YARDIM: [ // köy evlerinde malzeme verince açılır
    { ad: 'Kampa çorba', is: 'Kurduğun kamplarda güç iki kat hızlı dolar', ic: { t4: 8, t5: 4 } },
    { ad: 'Geniş fener', is: 'Bulut iki kare daha uzaktan açılır', ic: { t6: 6, t8: 4 } },
    { ad: 'Ucuz barut', is: 'Kamp dükkânı yarı fiyatına satar', ic: { kupe: 2, toka: 2 } },
    { ad: 'Çığ gözcüsü', is: 'Çığı 5 saniye daha erken haber verir', ic: { can: 2, bros: 1 } },
  ],
  BEKCI: [
    { ad: 'Taş Dede', can: 3, ipucu: 'Yumruğu taşa saplanınca yumruğa git.' },
    { ad: 'Buzboynuz', can: 3, ipucu: 'Buz sütununun hizasında bekle, sonra kaç.' },
    { ad: 'Gürleyen', can: 3, ipucu: 'Paratonerin yanında dur, parlayınca kaç.' },
    { ad: 'Gece Gölgesi', can: 3, ipucu: 'Yıldızlara yandıkları sırayla dokun.' },
  ],
  TUR_KURAL: [
    { ad: 'Buz çağı', is: 'Soğuk her montta daha aşağıdan başlar.' },
    { ad: 'Tüy çanta', is: 'Çanta yarı yer alır, taşlar iki kat para eder.' },
    { ad: 'İnatçı fırtına', is: 'Tehlikeler daha sık gelir, taş daha bol çıkar.' },
  ],

  // ---- denge ----
  HIZ: 3.1,            // bot 100 iken saniyede kare
  KOY_HIZ: 6.5,
  GUC_KARE: .034, GUC_KIR: .16, GUC_DUR: .004, GUC_AZ: .12,
  SOGUK_PAY: .05,       // sınırın bu oranı kadar önce çubuk dolmaya başlar
  CIG_ILK: 600, CIG_ARA: 780,
  ACILIS_ARA: 75,
};
// ---- türetilen tablolar ---- 12 basamaklı diziler 30 seviyeye yayılır
{
  const D = V.DAG, uc = [[1, 50], ...D.map(d => [d.sev, d.zor[1]])], ara = (l, x) => { let i = 0; while (i < l.length - 2 && x > l[i + 1][0]) i++; const [a, b] = l[i], [c, e] = l[i + 1]; return [b, e, (x - a) / (c - a)]; };
  const yer = s => { const [a, b, f] = ara(uc, s), z = a + (b - a) * f, k = [50, 120, 212, 320, 445, 575, 680, 782, 885, 987, 1092, 1200]; let i = 0; while (i < 10 && z > k[i + 1]) i++; return i + Math.max(0, Math.min(1, (z - k[i]) / (k[i + 1] - k[i]))); };
  V.yer = yer; const yay = l => Array.from({ length: V.SEV_EN }, (_, n) => { const u = yer(n + 1), i = Math.min(10, u | 0), f = u - i; return l[0] === 0 ? Math.round(l[i] + (l[i + 1] - l[i]) * f) : Math.round(l[i] * Math.pow(l[i + 1] / l[i], f)); });
  const yuvar = m => m < 1000 ? Math.round(m / 5) * 5 : m < 5000 ? Math.round(m / 50) * 50 : Math.round(m / 100) * 100;
  for (const p in V.PARCA) { const P = V.PARCA[p]; if (P.deger) P.deger = yay(P.deger); if (P.tasi) P.tasi = yay(P.tasi);
    if (P.metre) { const l = [[1, P.metre], ...D.map(d => [d.sev, (d.taban + d.satir) * 1.06 + 12])]; P.deger = Array.from({ length: V.SEV_EN }, (_, n) => { const [a, b, f] = ara(l, n + 1); return yuvar(a * Math.pow(b / a, f)); }); }
    for (let i = 1; i < V.SEV_EN; i++) for (const q of [P.deger, P.tasi]) if (q && q[i] <= q[i - 1]) q[i] = q[i - 1] + 1; }
  V.PARCA.ip.uzun = Array.from({ length: V.SEV_EN }, (_, n) => Math.round(14 + 20 * n / (V.SEV_EN - 1)));
  V.sevDag = s => { let i = 0; while (i < 7 && s > D[i].sev) i++; return i; }; // bu seviye hangi dağın işi
  D.forEach((d, i) => V.TAS.push({ ad: d.tas, fiyat: 0, agir: 0, renk: d.tasR[0], renk2: d.tasR[1], sekil: i % 8, dag: i + 1 }));
}
if (typeof module !== 'undefined') module.exports = V;
