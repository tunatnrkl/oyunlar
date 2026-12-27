# Pulp!

Tek dosyalık, internetsiz bir aksiyon oyunu; oyun dili İngilizce. Minik bir karınca zincirin ucundaki gülleyi savurup üstüne gelen meyveleri ezer.

**Açmak için:** `index.html` dosyasını tarayıcıda aç. Telefonda parmağını sürükle, bilgisayarda fareyi oynat ya da ok tuşlarını kullan.

**Ödül ve ceza**

| Durum | Sonuç | Yeri (`kaynak/engine.js`) |
|---|---|---|
| Çekirdek toplamak | Seviye atlar, 3 güçten biri seçilir | `need`, `cards` |
| Peş peşe ezmek | Kombo: her 10 ezişte puan katı +1, en çok 20 kat | `kill` |
| Frenzy çubuğu dolar | Ekranı süpüren patlama, 6 saniye dev gülle ve dokunulmazlık; kombo süresi donar | `fzNeed`, `fzT`, `kill` |
| Gülle meyveyi sert savurur | Savrulan meyve çarptığını ezer, zincir sürebilir | `bowl` |
| Durian yenilir | Bir üst Spice kademesi açılır (en çok 5): meyveler daha sağlam ve hızlı, şeker kademe başına +%25 | `spice`, `hot` |
| Boss yenilir | Hediye: 1 güç (oyuncu seçer), 3 ya da 5 güç (sürpriz) | `giftSize` |
| Meyve ya da diken değer | 1 kalp gider, kombo yarıya iner | `ouch` |
| Tek kalbe düşülür | Frenzy çubuğu en az %70'e sıçrar; kırmızı nabız ve kalp atışı | `ouch` |
| Kalpler biter | El biter, kazanılan şeker kalır | `payout` |

İlk üç boss (55, 115, 175. saniye) her elde karışık sırada gelir; ilk elde sıra sabittir. Güçleri türe değil sıraya bağlıdır (`SLOT`). 240. saniyede Durian gelir, yenilince sonsuz mod başlar.

| Dosya | İçerik |
|---|---|
| `index.html` | Oyunun birleşmiş hali. Elle düzenlenmez |
| `kaynak/` | Parçalar: kurallar, çizim, ses, arayüz, sayfa, yazı tipleri. `python3 kaynak/yap.py` ile `index.html` üretilir |
| `araclar/denge.js` | Botla denge ölçümü: `node araclar/denge.js 20 0` |

İlerleme yalnızca cihazda (`localStorage`, `pulp.v1`) durur. Dış istek, reklam ve satın alma yoktur.

Yazı tipleri: Lilita One ve Nunito, SIL Open Font License 1.1, dosyaya gömülüdür.
