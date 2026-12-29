// Zirve İnadı: bütün sayılar ve metinler. Denge ayarı yalnızca bu dosyadan yapılır.
const V = {
  SURUM: 4,
  EN: 48, BOY: 700, KARE_M: 4, KOY_BOY: 4,
  OYUK: .3, OYUK_YOL: .6, DINLEN: .5, // kaya yüzünde oyuk sıklığı, ana yolda sıklık, derin oyukta gücün dolduğu sınır

  // ---- 8 dağ ---- taban: köyün rakımı (kare), boy: dağın boyu (kare). Rakım = (taban + y) x 4 metre
  // kamp: [boyun oranı, fiyat]; bekci: zirveye yakın bekçi; eser, not, kayip: bu dağda bulunanlar
  DAG: [
    { ad: 'Kozalak Tepesi', taban: 0, boy: 110, renk: '#6f8a5c', kamp: [[.5, 500]], eser: [0], not: [0], kayip: 0 },
    { ad: 'Çakıldak', taban: 0, boy: 200, renk: '#a08a68', kamp: [[.5, 2500]], eser: [1], not: [1], kayip: 1 },
    { ad: 'Islık Dağı', taban: 60, boy: 255, renk: '#6e8f8c', kamp: [[.35, 6000], [.68, 9000]], bekci: 0, eser: [2], not: [2], kayip: 2 },
    { ad: 'Kartal Dişi', taban: 120, boy: 320, renk: '#8f8375', kamp: [[.34, 14000], [.67, 20000]], eser: [3], not: [3], kayip: 3 },
    { ad: 'Suskun Dağ', taban: 180, boy: 390, renk: '#a7845f', kamp: [[.26, 30000], [.5, 40000], [.74, 50000]], bekci: 1, eser: [4, 5], not: [4, 5], kayip: 4 },
    { ad: 'Mavi Diş', taban: 215, boy: 460, renk: '#7fa3bd', kamp: [[.25, 90000], [.5, 120000], [.75, 150000]], eser: [6, 7], not: [6, 7], kayip: 5 },
    { ad: 'Gürültü Dağı', taban: 320, boy: 560, renk: '#7d7f98', kamp: [[.2, 200000], [.4, 240000], [.6, 280000], [.8, 320000]], bekci: 2, eser: [8, 9], not: [8, 9], kayip: 6 },
    { ad: 'Çan Dağı', taban: 500, boy: 700, renk: '#5f6a94', kamp: [[.2, 400000], [.4, 500000], [.6, 600000], [.8, 700000]], bekci: 3, eser: [10, 11], not: [10, 11], kayip: 7 },
  ],
  // ---- prestij ---- her zirve 2 inat puanı, o dağın kayıp dağcısı köydeyse 1 puan daha
  PUAN_ZIRVE: 2, PUAN_KAYIP: 1, INAT_EN: 4,
  INAT: {
    kol: { ad: 'Demir kol', is: 'Kırma hızı', kat: .08, r: 'kazma' }, ciger: { ad: 'Geniş ciğer', is: 'En çok güç', kat: .08, r: 'matara' }, sirt: { ad: 'Sağlam sırt', is: 'Çanta yeri', kat: .08, r: 'canta' },
    dil: { ad: 'Tüccar dili', is: 'Satış', kat: .08, r: 'yuzuk' }, dugum: { ad: 'Usta düğüm', is: 'İp uzunluğu', kat: .1, r: 'ipek' }, kan: { ad: 'Sıcak kan', is: 'Soğuğa dayanma süresi', kat: .15, r: 'mont' },
  },
  ASANSOR_DAG: 3, ASANSOR_FIYAT: 12000, ASANSOR_HIZ: 14, // yük asansörü bu dağda açılır; saniyede kare
  // ---- ip ve istasyon ---- bir yedek ip + bir bağlama takımı = bir istasyon. Fiyat metreyle doğru orantılı, dağa göre
  IP_METRE: [1, 3, 6, 10, 14, 22, 36, 60], TAKIM_FIYAT: [40, 150, 350, 700, 1200, 2200, 4000, 7000], TEDARIK_EN: 40,
  ILK_IP: 5, ILK_TAKIM: 4,                               // her yeni dağa en az bununla başlanır
  IN_HIZ: 60, CIK_HIZ: 42, CIK_GUC: .25,                 // istasyonlar arası saniyede kare; çıkışın güç payı (tırmanışa göre)
  KAY_METRE: 10000, KAY_CAN: .04, KAY_ARA: 14,             // eldivensiz 100 metrede kayma: rakım / 10000; düşünce giden can; düşüşten sonra güvenli hamle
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
      yetenek: { 4: 'Vurduğun karenin arkası da çatlar', 8: 'Sert kayayı da kırar', 12: 'İki kareyi birden kırar' } },
    mont: { ad: 'Mont', is: 'Dayandığı yükseklik', birim: ' m', deger: [200, 480, 850, 1280, 1780, 2300, 2720, 3130, 3540, 3950, 4370, 4800], fiyatKat: 1.1, ozel: 'kaztuyu',
      yetenek: { 4: 'Aşağıda iki kat hızlı ısınırsın', 8: 'Rüzgâr seni itemez', 12: 'Soğuk artık canını azaltmaz' } },
    bot: { ad: 'Bot', is: 'Tırmanma hızı', birim: '', deger: [100, 108, 117, 126, 135, 145, 156, 168, 180, 193, 206, 220], tasi: [6, 12, 24, 42, 66, 98, 128, 156, 190, 225, 268, 330], fiyatKat: .9, ozel: 'taban',
      yetenek: { 4: 'Islak kayada kaymaz', 8: 'Açık yolda %25 hızlı', 12: 'Ağır yük hiç yavaşlatmaz' } },
    matara: { ad: 'Güç matarası', is: 'En çok güç', birim: '', deger: [10, 17, 28, 44, 68, 100, 140, 190, 250, 325, 410, 500], fiyatKat: .95, ozel: 'suzgec',
      yetenek: { 4: 'Tutunup dururken güç az az dolar', 8: 'Güç biterken bir yudum daha', 12: 'İnce hava fazladan güç yemez' } },
    canta: { ad: 'Çanta', is: 'Taşıma yeri', birim: '', deger: [7, 14, 27, 48, 78, 120, 150, 182, 216, 252, 290, 330], fiyatKat: 1.05, ozel: 'yama',
      yetenek: { 4: 'Düşersen yükün dörtte üçü kalır', 8: 'Yük botlara %25 hafif gelir', 12: 'Düşersen yükün hepsi kalır' } },
    eldiven: { ad: 'Eldiven', is: 'Kayma ihtimalini düşürür', on: '%', birim: '', deger: [0, 20, 36, 49, 59, 67, 74, 79, 83, 87, 89, 91], fiyatKat: .7, ozel: 'recine',
      yetenek: { 4: 'Düşünce canın yarı yarıya az gider', 8: 'İstasyona çıkmak güç yemez', 12: 'Düşünce canın hiç gitmez' } },
    ip: { ad: 'İp ve kask', is: 'En çok can ve ip boyu', birim: '', deger: [10, 18, 32, 52, 82, 120, 175, 250, 350, 480, 650, 850], uzun: [14, 17, 20, 24, 28, 33, 38, 44, 50, 57, 65, 75], fiyatKat: .85, ozel: 'ipek',
      yetenek: { 4: 'Düğümü üç kat hızlı atarsın', 8: 'Her çıkışta bir ölümcül darbeden kurtarır', 12: 'Islak kaya hiç can yakmaz' } },
  },
  PARCA_SIRA: ['kazma', 'matara', 'canta', 'mont', 'eldiven', 'bot', 'ip'],
  FIYAT: [0, 0, 800, 2400, 7000, 20000, 75000],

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
  TEPSI: 5,                       // bir gözde en çok kaç eşya pişer
  GOZ_FIYAT: [0, 0, 0, 350000, 900000, 2000000], // 4., 5., 6. göz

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
    yama: { ad: 'Deri yama', ic: { kolye: 3, toka: 1 }, parca: 'canta' },
    ipek: { ad: 'İpek ip', ic: { bros: 1, yuzuk: 2 }, parca: 'ip' },
  },
  ISTEK: { // 7-12. seviyelerin istediği malzeme
    7: { kece: 9 }, 8: { percin: 2 }, 9: { percin: 2, karabina: 1, ozel: 1 },
    10: { karabina: 1, tel: 1, ozel: 1 }, 11: { tel: 1, kayis: 1, ozel: 1 }, 12: { kayis: 1, makara: 1, ozel: 1, kanca: 1 },
  },

  // ---- köy ---- (x: dükkânın ortası)
  BINA: {
    evler: { ad: 'Köy evleri', x: 3, fiyat: 90000, is: 'Kurtardıkların burada yaşar' },
    defter: { ad: 'Defter', x: 8, fiyat: 250000, is: 'Dağın hikâyesi' },
    cadir: { ad: 'Çadır', x: 12, fiyat: 0, is: 'Kaydet ve dinlen' },
    asevi: { ad: 'Aşevi', x: 16, fiyat: 0, is: 'Çorba güç doldurur' },
    hat: { ad: 'Dağ istasyonu', x: 20, fiyat: 0, is: 'Kamplara ve başka dağlara gider' },
    tarti: { ad: 'Taş tartısı', x: 24, fiyat: 0, is: 'Taş satılır' },
    dukkan: { ad: 'Dükkân', x: 28, fiyat: 0, is: 'Malzeme yükseltilir' },
    kamp: { ad: 'Kamp dükkânı', x: 32, fiyat: 1500, is: 'Fişek, çorba, sargı' },
    atolye: { ad: 'Atölye', x: 36, fiyat: 30000, is: 'Taşlardan eşya yapar' },
    takas: { ad: 'Köy meydanı', x: 40, fiyat: 45000, is: 'Eşyayı malzemeyle değişir' },
    muze: { ad: 'Müze', x: 45, fiyat: 180000, is: 'Bulduğun eserler' },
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
  GUC_KARE: .04, GUC_KIR: .16, GUC_DUR: .004, GUC_AZ: .12,
  SOGUK_PAY: 40,       // sınırdan bu kadar metre önce çubuk dolmaya başlar
  CIG_ILK: 600, CIG_ARA: 780,
  ACILIS_ARA: 75,
};
if (typeof module !== 'undefined') module.exports = V;
