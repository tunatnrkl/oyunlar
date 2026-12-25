# Kızgın Köstebek

Tek dosyalık, internetsiz bir kazı oyunu. Mekaniği Motherload'u (2004) izler; ad, çizim, ses, söz ve hikâye bize aittir.

**Açmak için:** `index.html` dosyasını tarayıcıda aç. Gitmek istediğin yere dokun, makine kendisi gider. Sürükleyince elle sürülür: yukarı uçar, aşağı ve yana kazar. Mola ekranından yön tuşları açılır. Klavye: oklar ya da WASD, F yedek yakıt, R tamir, X dinamit, C büyük patlayıcı, Q ışınlayıcı, M güvenli ışınlayıcı.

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

Sayılar Motherload vikisinden (motherload.fandom.com, xgenstudios.fandom.com) arama alıntılarıyla alındı. **Kaynağı bulunamayanlar, bizim tahminimiz:** başlangıç parası (20), yakıtın litre fiyatı (1), patlayıcıların rakibe verdiği hasar, rakibin vuruş hasarları, eşya sınırı (99), harita eni, maden sıklığı, yakıt tüketimi ve uçuş hızı.

Motherload'da olmayıp kullanıcının isteğiyle duranlar: karanlık (keşfedilmeyen yer görünmez), sıcaklık göstergesi, dokununca kendi giden makine ve joystick.

| Dosya | İçerik |
|---|---|
| `index.html` | Oyunun birleşmiş hali. Elle düzenlenmez |
| `kaynak/` | Kurallar, ses, çizim, arayüz, yazı tipleri. `python3 kaynak/yap.py` ile `index.html` üretilir |
| `araclar/denge.js` | Botla denge ölçümü: `node araclar/denge.js 1` |
| `araclar/sina.js` | Fizik ve yol bulma sınaması: `node araclar/sina.js 30` |

Son ölçüm: bot oyunu 114 ve 174 dakikada bitirdi, ilk parçayı 1–3 dakikada aldı.

İlerleme yalnızca cihazda (`localStorage`, `kizgin-kostebek-2`) durur; ilk sürümün kaydı (`-1`) çevrilemez, ikinci sürümden (`v:2`) para, parçalar ve eşyalar taşınır, harita yenilenir. Dış istek, reklam ve satın alma yoktur.

Yazı tipleri: Paytone One ve Nunito, SIL Open Font License 1.1, dosyaya gömülüdür.
