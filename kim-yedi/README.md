# Kim Yedi?

Tek dosyalık, internetsiz, sonsuz bir zeka soruları oyunu. Hayvanlar ve yiyeceklerle altı tür soru karışık gelir; tek hamle: doğru şıkkı bul.

**Açmak için:** `index.html` dosyasını tarayıcıda aç.

| Tür | Soru | Tek cevap nasıl kanıtlanır |
|---|---|---|
| `kim` | İfadelere ve kurala göre yiyen kim? | Her varsayım tek sonuca çıkar, yalnız biri kurala uyar (`coz`) |
| `oruntu` | 3x3 tabloda boş kareye kim gelir? | Görünen karelere uyan bütün desenler aynı cevabı verir (`tekDesen`) |
| `terazi` | En ağır / en hafif hangisi? | Tartılara uyan bütün ağırlıklarda aynı yiyecek uçtadır (`tekUc`) |
| `sira` | Kuyrukta şu sırada kim var? | İpuçlarına uyan bütün dizilişlerde aynı kişi oradadır (`tekKisi`) |
| `hesap` | Yiyecekler sayı, soru işareti kaç? | Satırlara uyan bütün değerler aynı sonucu verir (`tekSonuc`) |
| `uymayan` | Hangisi ortak kurala uymuyor? | Kural listesinde başka hiçbir kural başka birini ayırmaz (`ayiran`) |

**Kurallar**

- Beş soruluk paketler: dört farklı tür, sonda büyük soru ("kim yedi"). Büyük soru bir hak geri getirir. Üç hak vardır, süre sınırı yoktur.
- Yanlışta cevap söylenmez, düşünmeye yarayan bir ipucu yazılır ve soru sürer. Doğruda sorunun püf noktası gösterilir.
- "Şansla bilme ihtimali", üst üste ilk denemede çözülen soruların şık sayılarının çarpımıdır. Uydurma zekâ puanı bilerek yoktur.
- Zorluk paketten pakete artar, paket içinde dalgalanır (`CONFIG.dalga`). Yeni desen, ifade ve ipuçları zorluğa göre açılır.

**Ayarlar:** `index.html` içindeki `CONFIG`. Yeni tür eklemek için: `YAZAR` tablosuna üretici, `cevap` işlevine çözücü, `TUR` tablosuna çizim ve açıklama.

**Denge ölçümü:** `node araclar/bot.js 100`. Her soruyu baştan çözüp doğrular, sonra botları oynatır (en çok 60 soru). 100 elin ortancası:

| Bot | Çözülen soru | İlk denemede doğru |
|---|---|---|
| Rastgele | 1 | %27 |
| Ezberci (görünüşe bakıp seçen) | 1 | %26 |
| Dalgın akıl (adımda %12 hata) | 14 | %76 |
| Dikkatli akıl (adımda %3 hata) | 60 (sınır) | %92 |

Rekor ve yarım kalan el yalnızca cihazda (`localStorage`, `kim-yedi-1`) durur. Dış istek, reklam, satın alma, hatırlatma yoktur.

Yazı tipi: Grandstander, SIL Open Font License 1.1, dosyaya gömülüdür.
