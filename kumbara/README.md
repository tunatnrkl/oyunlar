# Kumbara

Tek dosyalık, internetsiz, sonsuz bir kum torbası oyunu. Dikey ekran, tek parmak.

**Açmak için:** `index.html` dosyasını tarayıcıda aç. Sürükle nişan al, bırak düşür. Klavyede ok tuşları ve boşluk.

**Nasıl oynanır:** Torba düştüğü yerde patlar, kumu dökülür. Bir renk soldan sağa birleşirse o öbeğin tamamı yanar, üstündeki kum çöker.

| Kural | Sonuç | Sabit (`kaynak/ayar.js`) |
|---|---|---|
| Öbek büyükse | Puan boyun karesiyle büyür | `puan.boyBolen`, `kademe` |
| Her patlama | Tehlike çizgisini indirir; deprem (2700+ tane) geri iter | `cizgiPayi` |
| 3 torba içinde yeni patlama | Seri çarpanı artar, en çok ×9 | `puan.seriTorba` |
| Aynı renge değen torba | Küçük puan | `puan.yapisma` |
| Altın torba | Her renge yapışır; iki rengi birden köprülerse puan ×2 | `altin` |
| Hedef biter | Altın torba gelir, yeni hedef açılır | `hedefVer` |
| Kum çizgiyi aşar | Kurtulmak için 3 torba; turun ilk alarmında öne altın gelir | `sans`, `imdat` |

Kum nemlidir: tane sınırlı kayar, sonra tutunur (`kum.kayma`). Bu yüzden hep aynı yere basmak köprü kurmaz.

Bitiş ekranı en yakın köprüyü ve eksik kalan boşluğu gösterir.

| Dosya | İçerik |
|---|---|
| `index.html` | Oyunun birleşmiş hali. Elle düzenlenmez |
| `kaynak/` | Parçalar. `python3 kaynak/yap.py` ile `index.html` üretilir. Bütün ayarlar `ayar.js` içindeki `CONFIG` bloğunda |
| `araclar/denge.js` | Botla ölçüm: `node araclar/denge.js acemi 100`, `node araclar/denge.js usta 50`. Ezber kalıpları da ölçer: `orta`, `iki`, `uc`, `rastgele` |

İlerleme yalnızca cihazda (`localStorage`, `kumbara-1`) durur. Dış istek, reklam ve satın alma yoktur.

Yazı tipleri: Saira Stencil One ve Saira Semi Condensed, SIL Open Font License 1.1, dosyaya gömülüdür.
