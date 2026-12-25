# Kızgın Köstebek

Tek dosyalık, internetsiz bir kazı oyunu. Mekaniği Motherload'u (2004) izler; ad, çizim, ses, söz ve hikâye bize aittir.

**Açmak için:** `index.html` dosyasını tarayıcıda aç. Gitmek istediğin yere dokun, makine kendisi gider. Sürükleyince elle sürülür: yukarı uçar, aşağı ve yana kazar. Mola ekranından yön tuşları açılır. Klavye: oklar, boşluk (yukarı çık), F yedek yakıt, R tamir, X dinamit, C büyük patlayıcı, Q ışınlayıcı, M güvenli ışınlayıcı.

**Döngü:** kaz, yakıt bitmeden yüzeye uç, sat, yakıt al, onar, makineyi büyüt, daha derine in.

| Kural | Yer (`kaynak/kural.js`) |
|---|---|
| 10 maden, 4 hazine | `MADEN`, `HAZINE` |
| 6 parça: matkap, gövde, motor, depo, radyatör, ambar | `PARCA` |
| 6 eşya | `ESYA` |
| Yüzeyde 5 bina: kayıt, yakıt, alım, garaj, market | `BINA` |
| Yer çekimi, uçuş, sert iniş hasarı; yalnızca aşağı ve yere basarken yana kazılır | `fizik`, `kazBas` |
| Yük ağırlığı makineyi yavaşlatır | `agir`, `hiz` |
| Kaya kazılmaz, patlatılır; lav görünür, gaz görünmez; ikisi de derinde daha çok yakar | `lavH`, `gazH` |
| Deprem tünel çökertir, yüzeye giden yol hep kalır | `deprem` |
| Telsiz mesajları ve avanslar | `TELSIZ` |
| Dipte iki aşamalı kapışma | `dovus`, `devVur` |
| Yakıt ya da can biterse patlar, son kayda dönülür | `ol2` |

Motherload'da olmayıp bilerek duranlar: karanlık (keşfedilmeyen yer görünmez), sıcaklık göstergesi, dokununca kendi giden makine.

| Dosya | İçerik |
|---|---|
| `index.html` | Oyunun birleşmiş hali. Elle düzenlenmez |
| `kaynak/` | Kurallar, ses, çizim, arayüz, yazı tipleri. `python3 kaynak/yap.py` ile `index.html` üretilir |
| `araclar/denge.js` | Botla denge ölçümü: `node araclar/denge.js 1` |
| `araclar/sina.js` | Fizik ve yol bulma sınaması: `node araclar/sina.js 30` |

Son ölçüm: bot oyunu 87–171 dakikada bitirdi, ilk parçayı 2–4 dakikada aldı.

İlerleme yalnızca cihazda (`localStorage`, `kizgin-kostebek-2`) durur; ilk sürümün kaydı (`-1`) bu kurallara çevrilemez. Dış istek, reklam ve satın alma yoktur.

Yazı tipleri: Paytone One ve Nunito, SIL Open Font License 1.1, dosyaya gömülüdür.
