# oyunlar

Her oyun kendi klasöründe durur ve internetsiz, tek başına çalışır. Kullanıcıyla Türkçe konuşulur.

## Şişir Patlat (`sisir-patlat/`)

Kurallar ve denge sabitleri `sisir-patlat/README.md` içindedir.

### Kullanıcının istekleri
- Oyunun adı "Dopamin Pompası" olmayacak; bu yalnızca istenen hissi anlatır.
- Oynayan sıkılmasın, ama seviye atlama ve yeni özellikler çok hızlı gelmesin.
- Puan ve elenme olsun.
- Her güncellemeden sonra: yeni maddeler `yenilikler.html` dosyasının en üstüne eklenir. Her maddenin başlığı bambaşka olur, madde en çok 13 kelimedir, ayrı sayfa olarak güncellenir.
- Oyun `cheers` deposunda durmayacak.

### Sayfalar (yalnızca sahibi görür)
- Oyun: https://claude.ai/artifact/1oEiNPzSYXsBgZ38EnbRuP
- Yenilikler: https://claude.ai/artifact/9pxzp9nbiCYQ1ULyDu3Nsc

### Durum
- Son güncelleme: günün havuzu, görünür parçalar, erken gelen tehlike.
- Zorluk yalnızca botlarla ayarlandı; gerçek oyuncu geri bildirimi bekleniyor.
- Açık seçenek: GitHub Pages ile telefona kurulum (kullanıcı onayı olmadan açma).
- Konuşulmuş ama yapılmamış fikirler: top albümü, yeni canavarlar ve özel turlar, daha az yazı, küçük puanlar, mola hatırlatması.

## Patlak (`patlak/`)

Kurallar ve dosya düzeni `patlak/README.md` içindedir. `index.html` elle düzenlenmez, `kaynak/` değiştirilip `yap.py` çalıştırılır.

### Kullanıcının istekleri
- Oyun Türkçe olsun. Her seçim ekranında tam 3 sade seçenek olsun.
- "Bir el daha" dedirtsin, ama hile, baskı ya da para tuzağıyla değil, eğlenceli olduğu için.
- Ödül ve ceza iyi otursun. Rastgele basan geçemesin, biraz düşünmek gereksin.
- Her güncellemeden sonra ayrı bir not sayfası oluşturulur: maddeler en çok 10 kelime, başlıklar birbirinden ve eskilerden bambaşka. `yenilikler/yap.py` bunu denetler.

### Sayfalar (yalnızca sahibi görür)
- Oyun: https://claude.ai/artifact/YCZiXZ2LK4SpRaAcmLcyS2
- Son notlar: https://claude.ai/artifact/TpTpGZjeNAhfuT56VzNJLT

### Durum
- Son güncelleme: kısa menzil, 10 patlama ceza sınırı, yolu gösteren ipucu.
- Bilinen kusur: 8. müşteriden sonra oyun kolaylaşıyor, 3 yıldız sıradanlaşıyor.
- Önerilen, henüz onaylanmamış paket: 8. müşteriden sonra dikleşen hedefler; ileride zayıf zincir 3 mısır yaksın; tek kıvılcımla iki kat ödüllü riskli sipariş; 3 yıldız eşiği 4 kat; büyük zincirde daha az yazı.
- Sonraya bırakılan fikir: günün tavası.
- Denge yalnızca botlarla ölçüldü; gerçek oyuncu ve telefon denemesi yok, sesler dinlenmedi.

## İlmek (`ilmek/`)

İlk oyun; bitti, açık iş yok. Sayfa (yalnızca sahibi görür): https://claude.ai/artifact/EKZMqiRLnjLKvs9NJwuMCU

## Halay (`halay/`)

Kurallar ve ölçümler `halay/README.md` içindedir. `index.html` doğrudan düzenlenir; tüm ayarlar baştaki `CONFIG` bloğundadır.

### Kullanıcının istekleri
- Dikey ekran, tek parmak, sonsuz, tek mekanik. Blok, ızgara ve Tetris mantığı yasak.
- Menüsüz açılır, tek dokunuşla yeni el başlar. Dark pattern yok.
- Misafir yok: halkaya yalnızca oyuncu ekler, kendiliğinden gelen hayvan olmaz. Alttaki sıradaki dansçılar kalır.
- Ayar değişince `node halay/araclar/test.js` çalıştırılır: ilk 30 saniyede büyük zincir olmalı, iyi bot rastgeleyi açık farkla geçmeli.

### Sayfa (yalnızca sahibi görür)
- Oyun: https://claude.ai/artifact/3VD7d63osxmdi3VWcgsxou

### Durum
- 2. tur: erken baskı, kurtuluş ödülü ve görünür seri. Kararlar `index.html` başındaki AUDIT LOG'da.
- 3. tur: uzun zincir ödülü, kapıda bekleyen misafir, yakın hedef basamakları.
- Misafirler kullanıcı isteğiyle kaldırıldı; baskı artık daralan meydandan geliyor.
- 4. tur: uzun zincir meydanı geri açar, zincir kuran hamle hissedilir, bitişte hazır kalan zincir söylenir.
- Denge yalnızca botlarla ölçüldü; gerçek oyuncu ve telefon denemesi yok, sesler dinlenmedi.
