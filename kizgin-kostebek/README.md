# Kızgın Köstebek

Tek dosyalık, internetsiz bir kazı oyunu. Mekaniği Motherload'u (2004) izler; ad, çizim, ses, söz ve hikâye bize aittir.

**Açmak için:** `index.html` dosyasını tarayıcıda aç. Kayıt, yakıt ve alım için düğme yoktur, önünden geçmek ya da altında durmak yeter. Parmağını koyduğun yerde joystick çıkar, sen bırakana kadar yeri değişmez: yukarı uçar, aşağı ve yana kazar. Klavye: oklar ya da WASD, F yedek yakıt, R tamir, X dinamit, C büyük patlayıcı, Q ışınlayıcı, M güvenli ışınlayıcı, H harita.

**Döngü:** kaz, yakıt bitmeden yüzeye uç, sat, yakıt al, onar, makineyi büyüt, daha derine in.

| Kural | Yer (`kaynak/kural.js`) |
|---|---|
| 10 maden, 4 hazine | `MADEN`, `HAZINE` |
| 6 parça: matkap, gövde, motor, depo, radyatör, ambar | `PARCA` |
| 6 eşya | `ESYA` |
| Yüzeyde 5 bina: kayıt, yakıt, alım, garaj, market | `BINA` |
| Yer çekimi, uçuş; yalnızca aşağı ve yere basarken yana kazılır | `fizik`, `kazBas` |
| Düşme hasarı: 25 ft altında yok, sonra 3–8 can | `fizik` (`vs`) |
| Yük ağırlığı makineyi yavaşlatır | `agir`, `hiz` |
| Kaya (825 ft'ten sonra) yalnızca patlatılır; lav (3000 ft) 58 ya da 41, gaz (4750 ft) derinliğe göre yakar; radyatör ikisini de azaltır | `KAYA_Y`, `LAV_Y`, `GAZ_Y`, `lavH`, `gazH` |
| Deprem: puan 100.000 olunca dükkândan her çıkışta %5; yeraltı baştan karışır | `dukkandanCik` |
| Telsiz mesajları ve ikramiyeler (500, 1000, 3500 ft) | `TELSIZ` |
| Dipte iki aşamalı kapışma, 1000 ve 2000 can, yalnızca patlayıcı işler | `dovus`, `devVur` |
| Yeni tur: puan kalır, maden fiyatı tur sayısına bölünür, puanlar ve rakip tur kadar artar | `yeniTur`, `deger` |
| Yakıt ya da can biterse patlar, son kayda dönülür; yükün yarısı patladığın yerde enkaz olarak kalır | `ol2`, `enkazBirak` |
| Dükkânlar oyunu durdurmaz: kayıt ve alım geçerken, yakıt durunca akar; garaj ve market durunca mahzeni açar, yürüyünce kapanır | `binaBak` |
| Gaz bölgesine girerken oyun durur ve gazın götüreceği can ile sendeki can yazılır; ölümcülse her inişte sorulur | `gazTehlike`, `gazSor` |
| Yakıt çubuğundaki çizgi, yüzeye dönmeye yetecek yakıttır | `donus` |

Sayılar Motherload vikisinden (motherload.fandom.com, xgenstudios.fandom.com) arama alıntılarıyla alındı. İlk depo yaklaşık 30 saniye kazmaya yeter (`YAK`), patlayıcılar rakibe en çok 120 ve 240 vurur. **Kaynağı bulunamayanlar, bizim tahminimiz:** uçuş hızı, boştaki yakıt tüketimi, maden sıklığı, rakibin vuruş hasarları, eşya sınırı (99).

Motherload'da olmayıp kullanıcının isteğiyle duranlar: karanlık (keşfedilmeyen yer görünmez), sıcaklık göstergesi, joystick. Kullanıcı sonra Motherload'un ötesine geçme izni verdi: gaz uyarısı ve dumanı, enkaz, harita ve bayraklar, kaza raporu, 48 karelik harita, durdurmayan dükkânlar bu izinle eklendi.

**Makine** `kaynak/makine.js` içindedir. Altı parçanın her seviyesi çizimde görünür: matkap ucu bakır, çelik, altın, zümrüt, yakut, elmas, mor; gövde rengi, egzoz sayısı, depo boyu ve içindeki yakıt, pervane, sırttaki kasa ve içindeki madenler. Garajdaki büyük resim aynı koddur.

**Kasaba** `kaynak/kasaba.js` içindedir: fotoğraf makinesi (kayıt), çaydanlık (yakıt), kumbara (alım), alet çantası (garaj), şeker makinesi (market).

| Dosya | İçerik |
|---|---|
| `index.html` | Oyunun birleşmiş hali. Elle düzenlenmez |
| `kaynak/` | Kurallar, ses, çizim, makine, kasaba, arayüz, yazı tipleri. `python3 kaynak/yap.py` ile `index.html` üretilir |
| `araclar/denge.js` | Botla denge ölçümü: `node araclar/denge.js 1` |
| `araclar/sina.js` | Fizik ve yol bulma sınaması: `node araclar/sina.js 30` |

Son ölçüm: `usta` bot turu 89, 100, 148, 195 ve 241 dakikada bitirdi; 32 karelik önceki sürüm aynı gün 104, 150 ve 291 dakika verdi, fark rastlantı içinde. Motherload'un çözüm videoları 39–48 dakika.

İlerleme yalnızca cihazda (`localStorage`, `kizgin-kostebek-2`) durur; ilk sürümün kaydı (`-1`) çevrilemez, ikinci sürümden (`v:2`) para, parçalar ve eşyalar taşınır, harita yenilenir. 32 karelik kayıt (`v:3`) olduğu gibi taşınır, iki yanına 8'er kare eklenir (`genislet`). Dış istek, reklam ve satın alma yoktur.

Yazı tipleri: Paytone One ve Nunito, SIL Open Font License 1.1, dosyaya gömülüdür.
