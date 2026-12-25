# Kızgın Köstebek

Tek dosyalık, internetsiz bir kazı oyunu. Mekaniği Motherload'u (2004) izler; ad, çizim, ses, söz ve hikâye bize aittir.

**Açmak için:** `index.html` dosyasını tarayıcıda aç. Parmağını koyduğun yerde joystick çıkar, sen bırakana kadar yeri değişmez: yukarı uçar, aşağı ve yana kazar. Klavye: oklar ya da WASD, F yedek yakıt, R tamir, X dinamit, C büyük patlayıcı, Q ışınlayıcı, M güvenli ışınlayıcı.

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
| Yakıt ya da can biterse patlar, son kayda dönülür | `ol2` |

Sayılar Motherload vikisinden (motherload.fandom.com, xgenstudios.fandom.com) arama alıntılarıyla alındı. İlk depo yaklaşık 30 saniye kazmaya yeter (`YAK`), patlayıcılar rakibe en çok 120 ve 240 vurur. **Kaynağı bulunamayanlar, bizim tahminimiz:** uçuş hızı, boştaki yakıt tüketimi, maden sıklığı, harita eni, rakibin vuruş hasarları, eşya sınırı (99).

Motherload'da olmayıp kullanıcının isteğiyle duranlar: karanlık (keşfedilmeyen yer görünmez), sıcaklık göstergesi, joystick.

| Dosya | İçerik |
|---|---|
| `index.html` | Oyunun birleşmiş hali. Elle düzenlenmez |
| `kaynak/` | Kurallar, ses, çizim, arayüz, yazı tipleri. `python3 kaynak/yap.py` ile `index.html` üretilir |
| `araclar/denge.js` | Botla denge ölçümü: `node araclar/denge.js 1` |
| `araclar/sina.js` | Fizik ve yol bulma sınaması: `node araclar/sina.js 30` |

Son ölçüm: `usta` bot dibe yetecek makineyi 42–45 dakikada kurdu, turu 87, 103 ve 231 dakikada bitirdi; bir koşu süresinde bitmedi. Motherload'un çözüm videoları 39–48 dakika.

İlerleme yalnızca cihazda (`localStorage`, `kizgin-kostebek-2`) durur; ilk sürümün kaydı (`-1`) çevrilemez, ikinci sürümden (`v:2`) para, parçalar ve eşyalar taşınır, harita yenilenir. Dış istek, reklam ve satın alma yoktur.

Yazı tipleri: Paytone One ve Nunito, SIL Open Font License 1.1, dosyaya gömülüdür.
