# Fitil

Tek dosyalık, internetsiz, sonsuz bir zincirleme patlatma oyunu. Tek kural: **bir değiş fitili yakar, ikinci değiş patlatır.**

**Açmak için:** `index.html` dosyasını tarayıcıda aç. Ekranın herhangi bir yerinden çek, nişan al, bırak (yukarı iterek de nişan alınır). Parmağı başladığı yere geri getirmek atışı iptal eder.

**Kurallar**

- Kibrit başı ve patlamalar "değiş" sayılır. Patlama, erişimindeki uyuyan bombayı yakar, yanığı patlatır; iki patlamanın arasında kalan uyuyan bomba da patlar.
- Her atıştan sonra bombalar iner. Biri çizgiyi geçerse el biter; bir sonraki inişte geçecek olan önceden titrer.
- Zincirdeki n. patlama `10 × n × seri` puandır. Fitil biriktirmek bu yüzden kârlı, ama masa iner.
- Patlatan her atış seriyi 1 artırır (en çok ×8). Üst üste 3 patlamasız atış seriyi söndürür.
- Son anda patlatılan bomba "Kıl payı!" ek puanı verir.

**Ayarlar:** Hepsi `index.html` içindeki `CONFIG` bloğundadır.

**Denge ölçümü:** `node araclar/bot.js 100`. Bot, kuralları doğrudan `index.html` içinden okur. Ayar denemek için ikinci değer olarak JSON verilir: `node araclar/bot.js 24 '{"topOmur":1.3}'`.

100 elin ortancası (süre, atış başına 1,7 sn düşünme varsayımıyla):

| Bot | Puan | Süre | İlk 30 sn'de 8+ zincir |
|---|---|---|---|
| Rastgele | 21.210 | 86 sn | %89 |
| Sıradan (hesapsız nişan, 3° sapma) | 120.020 | 233 sn | %95 |
| İyi (16 açı dener, 1° sapma) | 116.450 | 245 sn | %98 |
| Sabırsız (iyi, ama fitil biriktirmez) | 90.330 | 226 sn | %97 |

İyi bot rastgele botu ellerin %95'inde geçer.

Rekor ve yarım kalan el yalnızca cihazda (`localStorage`, `fitil-1`) durur. Dış istek, reklam, satın alma, hatırlatma yoktur.

Yazı tipi: Alfa Slab One, SIL Open Font License 1.1, dosyaya gömülüdür.
