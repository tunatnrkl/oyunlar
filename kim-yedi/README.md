# Kim Yedi?

Tek dosyalık, internetsiz, sonsuz bir mantık bilmecesi. Bir yiyecek kaybolur, hayvanlar ifade verir, bazıları yalan söyler. Tek hamle: yiyeni bul.

**Açmak için:** `index.html` dosyasını tarayıcıda aç. Bir hayvanı seç, "o yediyse kim yalan söylüyor?" diye sözleri işaretle, kurala uyuyorsa suçla. Her şüphelinin işaretleri ayrı saklanır.

**Kurallar**

- Her dosyanın tek çözümü vardır. `coz`, her varsayımın tek sonuca çıktığını ve yalnız bir şüphelinin kurala uyduğunu bütün olasılıkları deneyerek kanıtlar; kanıtlanamayan dosya oyuna girmez.
- Suçlanınca sözler o varsayıma göre tek tek damgalanır; yanlışsa neden olamayacağı yazılır, cevap söylenmez, dosya sürer.
- Üç hak vardır. Her beşinci dosya büyük dosyadır, çözünce bir hak geri gelir. Süre sınırı yoktur.
- "Şansla bilme ihtimali", üst üste ilk denemede çözülen dosyalardaki şüpheli sayılarının çarpımıdır; gerçek olasılıktır. Uydurma zekâ puanı bilerek yoktur.

**Ayarlar:** `index.html` içindeki `CONFIG` bloğu. Yeni kural `KURAL`, yeni söz `IFADE` tablosuna eklenir.

**Denge ölçümü:** `node araclar/bot.js 100` (örnek dosyaları da görmek için sona `ornek` ekle). 100 elin ortancası:

| Bot | Çözülen dosya | İlk denemede doğru |
|---|---|---|
| Rastgele | 2 | %31 |
| En çok suçlananı seçen | 2 | %28 |
| Adı en çok / hiç geçmeyeni seçen | 2 | %24 / %26 |
| Dalgın akıl (her sözde %12 hata) | 7 | %64 |
| Dikkatli akıl (her sözde %3 hata) | 37 | %85 |

Rekor ve yarım kalan el yalnızca cihazda (`localStorage`, `kim-yedi-1`) durur. Dış istek, reklam, satın alma, hatırlatma yoktur.

Yazı tipi: Grandstander, SIL Open Font License 1.1, dosyaya gömülüdür.
