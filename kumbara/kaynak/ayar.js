/* Oyunun bütün ayarları burada. Birimler: tane = bir kum karesi, tik = 1/60 saniye. */
const CONFIG = {
  alan: { en: 96, boy: 150, cizgi: 36 },          // cizgi: bunun üstünde kum kalırsa alarm
  // adim: tikte kaç kum adımı. denetim: kaç tikte bir köprü araması.
  // kayma: nemli kum. Tane en çok bu kadar yana kayar, sonra tutunur. Büyürse hep aynı yere basan bedava köprü kurar.
  // tazele: dimdik düşen tane, kaç adımda bir kayma hakkı geri kazanır.
  kum: { adim: 2, denetim: 5, kayma: 11, tazele: 4 },
  torba: {
    boylar: [[18, 14], [22, 18], [26, 22]],       // küçük, orta, büyük (en, boy)
    pay: [3, 4, 2],                               // boyların torbaya giriş payı
    buyume: 0.0015, buyumeSon: 0.25,              // her torbada büyüme, en çok
    hiz: 13, hizArtis: 0.35, hizSon: 75,          // kendi iniş hızı (tane/sn)
    vurus: 5,                                     // bırakınca iniş (tane/tik)
    ara: 12                                       // patladıktan sonra yeni torbaya kadar tik
  },
  dalga: { boy: 12, rahat: 4, yavas: 0.65 },      // her 12 torbanın son 4'ü nefes: yavaş ve küçük
  renkler: { basta: 3, dorduncu: 30, besinci: 65 }, // kaçıncı torbada yeni renk gelir
  altin: { enAz: 13, enCok: 22 },                 // sürpriz altın torbanın aralığı
  yanma: { sure: 26, durus: 5 },                  // patlamanın süpürme süresi, çarpma duruşu (tik)
  puan: { boyBolen: 700, seriTorba: 3, seriSon: 9, coklu: 2, kurtulus: 500, yapisma: 25 },
  // yapisma: aynı renge değen torba, büyüyen öbeğin tanesi / 25 kadar küçük puan verir
  kademe: [900, 1700, 2700],                      // büyük, dev, deprem patlama (tane)
  cizgiPayi: [1.5, 0.8, 0.4, -2],                  // her kademede çizgi kaç tane iner (eksi: geri çıkar)
  sans: 3,                                        // çizgi aşılınca kurtulmak için kalan torba
  imdat: 1,                                       // turda kaç alarmda öne altın torba eklenir
  hedef: { bonus: 300 },
  acilis: { kat: 13, bosluk: 10 }                 // tur, bitmesine bir torba kalmış köprüyle açılır
};
