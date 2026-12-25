# Peşimde

Tek dosyalık, internetsiz, sonsuz bir oyun. Kaydırıp bırakınca mürekkep damlası atılır, peşindeki boya sürüsünü yarar, damlalar zincirleme patlar.

**Açmak için:** `index.html` dosyasını tarayıcıda aç.

**Kurallar**

| Durum | Sonuç | `CONFIG` |
|---|---|---|
| Basılı tutmak | Zaman yavaşlar, 1,3 saniyede normale döner | `nisan` |
| Duvara çarpmak | Atılma seker, yol önceden görünür | `kahraman` |
| Zincir | i. damla `10 x i x çarpan` puan; her halka patlamayı genişletir | `zincir`, `puan` |
| 5+ zincir | Çarpan bir artar (en çok 9); 4,5 saniye içinde yenisi gelmezse 1'e döner | `seri` |
| Boya kovası | Geniş patlar, zinciri büyütür | `kova` |
| Kabuklu damla | İlk vuruş çatlatır, ikincisi patlatır; 35. saniyeden sonra çoğalır | `kabuk` |
| Yakalanmak | Kırmızı atkı varsa atılmak için 1,1 saniye; yoksa el biter | `kurtulus` |
| 12+ zincir | Kaybedilen atkı geri gelir | `kurtulus.kazan` |
| Dalga | 20 saniye: sıkışır, son %28'i nefes | `dalga` |

Bütün ayarlar `index.html` başındaki tek `CONFIG` bloğundadır.

**Denge ölçümü:** `node pesimde/araclar/bot.js 100` aynı kuralları üç botla oynar ve koşulları denetler. Ayar denemek için: `AYAR='{"damla.hizArtis":0.5}' node pesimde/araclar/bot.js`. 420 saniyeye ulaşan el "bitmeyen" sayılır.

Rekor ve ses ayarı yalnızca cihazda (`localStorage`, `pesimde:v1`) durur. Dış istek, reklam, satın alma, günlük seri ya da hatırlatma yoktur; bu bilerek böyledir.

Yazı tipi: DynaPuff, SIL Open Font License 1.1, dosyaya gömülüdür.
