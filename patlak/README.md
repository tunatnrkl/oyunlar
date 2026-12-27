# Patlak

Tek dosyalık, internetsiz bir mısır patlatma oyunu. Bir mısıra kıvılcım çakarsın, mısırlar birbirini patlatır, müşterinin kovası dolar.

**Açmak için:** `index.html` dosyasını tarayıcıda aç. Mısıra basılı tutmak (farede üstüne gelmek) patlama yolunu gösterir, bırakınca patlar. Boş yerden kaydırmak tavayı sallar.

**Ödül ve ceza**

| Durum | Sonuç | Sabit (`kaynak/kural.js`) |
|---|---|---|
| Zincir 10'dan kısa (ilk müşteri hariç) | 2 mısır (7. müşteriden sonra 3) kömür olur, yolu tıkar | `ESIK`, `yakSay` |
| Zincir 20'ye ulaşır | Ateş modu: puan 2 kat, kömürler temizlenir, zincir sönmeden kullanılacak bir bedava kıvılcım | `ATES` |
| Kova 1 / 2 / 4 kat dolar | 1 / 2 / 3 yıldız; 3 yıldız sonraki müşteride +1 kıvılcım | `YIL3` |
| 3., 7., 11. müşteriden önce sipariş seçilir (ilk oyun hariç) | Rahat: normal. Cesur: bir kıvılcım eksik, puan 1,5 kat. Riskli: tek kıvılcım, puan 2 kat, sonraki müşteride +1 kıvılcım | `SIP`, `sipVar` |
| Üst üste 2+ yıldız | Seri: adım başına +%10 puan, en çok +%50. Tek yıldız sıfırlar | `seriKat` |
| Kovanın %65'i dolmuşken kıvılcım biter | Gecede bir kez son kıvılcım | `sans` |
| Kıvılcım artar | Puana dönüşür | |

Yeni el tek dokunuşla başlar: ilk müşteride tava 30 mısırla doludur. Müşteriler arasında tek kart ekranı vardır: tek sayılı müşteriden sonra sos, çift sayılıdan sonra mısır. Yakacak mısır ya da kıvılcım kalmayınca zincir beklemeden söner.

Zincir 10, 20, 35, 55 ve 80'de ses ve görüntü bir kademe atlar (`KAD`, `kaynak/ses.js`). Hedefe yaklaşırken ve son kıvılcımda davul hızlanır.

Mısırlar ve soslar toplam patlamayla açılır (`ACIL`, `SACIL`, `kaynak/arayuz.js`).

Günün tavası tarihten üretilir (`gunKur`): herkese aynı tava, iki sos, ek mısır. İnternet gerekmez; seri, kaçırma cezası ve hatırlatma bilerek yoktur.

Müşteri hedefleri `HEDEF`, tanelerin gittiği yol `menzil` içindedir.

| Dosya | İçerik |
|---|---|
| `index.html` | Oyunun birleşmiş hali. Elle düzenlenmez |
| `kaynak/` | Parçalar: kurallar, ses, çizim, arayüz, yazı tipleri. `python3 kaynak/yap.py` ile `index.html` üretilir |
| `ingilizce.html` | İngilizce sürüm (Kerpop); ödül ve ceza sistemi öncesinden kalma |
| `yenilikler/` | Her güncelleme için ayrı not sayfası. JSON yazılır, `python3 yenilikler/yap.py` sayfayı üretir ve kuralları denetler |
| `araclar/denge.js` | Botla denge ölçümü: `node araclar/denge.js dusunen 30`; sipariş türü `SIPARIS=risk` ile seçilir |

İlerleme yalnızca cihazda (`localStorage`, `patlak-1`) durur. Dış istek, reklam ve satın alma yoktur (not sayfaları yazı tipini internetten alır, internetsiz de açılır).

Yazı tipleri: Titan One ve Baloo 2, SIL Open Font License 1.1, dosyaya gömülüdür.
