/* Oyunun bütün ayarları burada. Birimler: birim = alanın 96'da biri, tane = bir birim karelik kum, tik = 1/60 saniye.
   olcek kumun inceliğidir: her birim kareye olcek x olcek gerçek tane sığar. Denge değişmez, yalnızca görüntü incelir. */
const CONFIG = {
  alan: { olcek: 2.5, en: 96, boy: 150, cizgi: 36 },          // cizgi: bunun üstünde kum kalırsa alarm
  // adim: tikte kaç birim düşer. denetim: kaç tikte bir köprü araması.
  // kayma: nemli kum. Tane en çok bu kadar yana kayar, sonra tutunur. Büyürse hep aynı yere basan bedava köprü kurar.
  // tazele: dimdik düşen tane, kaç adımda bir kayma hakkı geri kazanır.
  kum: { adim: 2, denetim: 7, kayma: 8,  tazele: 4 },
  torba: {
    boylar: [[24, 13], [30, 16], [36, 19]],       // küçük, orta, büyük (en, boy)
    pay: [3, 4, 2],                               // boyların torbaya giriş payı
    buyume: 0.0015, buyumeSon: 0.25,              // her torbada büyüme, en çok
    hiz: 13, hizArtis: 0.35, hizSon: 75,          // kendi iniş hızı (tane/sn)
    vurus: 5,                                     // bırakınca iniş (tane/tik)
    ara: 12                                       // patladıktan sonra yeni torbaya kadar tik
  },
  dalga: { boy: 12, rahat: 4, yavas: 0.65 },      // her 12 torbanın son 4'ü nefes: yavaş ve küçük
  renkler: { basta: 3, dorduncu: 34, besinci: 75 }, // kaçıncı torbada yeni renk gelir
  altin: { enAz: 7, enCok: 12 },                 // sürpriz altın torbanın aralığı
  sikke: {
    her: 4,                                       // her 4 torbanın birinde sikke gömülü
    puan: [0, 500, 1500, 4000, 9000],             // tek patlamada 1, 2, 3, 4+ sikke (seriyle çarpılır)
    hazine: [7, 12], cizgi: 5                     // 7-12 sikkede bir hazine: altın torba, çizgi 5 birim yükselir
  },
  kumbara: [8, 20, 36, 56, 80],                   // toplam kaç sikkede yeni gökyüzü açılır
  toz: 200,                                       // patlamaya değen, bundan küçük kırıntılar da temizlenir
  cift: 0.3,                                      // aynı rengin art arda gelme eğilimi
  kilo: 19,                                       // kaç tane bir kilo eder (yalnızca yazıda)
  yanma: { sure: 26, durus: 5 },                  // patlamanın süpürme süresi, çarpma duruşu (tik)
  puan: { boyBolen: 700, seriTorba: 4, seriSon: 9, coklu: 2, kurtulus: 500, yapisma: 25 },
  // yapisma: aynı renge değen torba, büyüyen öbeğin tanesi / 25 kadar küçük puan verir
  kademe: [1000, 2000, 3200],                      // büyük, dev, deprem patlama (tane)
  cizgiPayi: [1.5, 0.8, 0.4, -2],                  // her kademede çizgi kaç tane iner (eksi: geri çıkar)
  sans: 3,                                        // çizgi aşılınca kurtulmak için kalan torba
  imdat: 1,                                       // turda kaç alarmda öne altın torba eklenir
  hedef: { bonus: 300 },
  acilis: { kat: 13, bosluk: 10 }                 // tur, bitmesine bir torba kalmış köprüyle açılır
};
