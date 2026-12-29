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

## Zirve İnadı (`zirve-inadi/`)

Kurallar, sınamalar ve ölçülen denge `zirve-inadi/README.md` içindedir. `index.html` elle düzenlenmez, `kaynak/` değiştirilip `yap.py` çalıştırılır.

### Kullanıcının istekleri
- Dağa tırmanma oyunu. Arka plan baştan sona dağ yüzü; joystick ile oyuktan oyuğa tırmanılır, asıl mekanik budur. Maden kazma kalır. Zıplama yok (kullanıcı kaldırttı).
- İp ve bağlama takımı satın alınır, istasyon kurdukça biter; ip fiyatı uzunluğuyla orantılı. İstasyon istasyon inilir, çıkılır; çıkmak biraz yavaş. Son istasyondan en çok bir ip boyu gidilir, tutan ip bağlanmaz.
- Mont yükselmeden yükseğe çıkılmaz. Yükseldikçe kayma artar, eldiven düşürür. Düşeni son istasyon tutar, ip boyu kadar düşer, istasyona geri çıkabilir.
- Prestij: toplam 8 dağ, ilki 30 dakika, her biri öncekinin tam iki katı sürer. Kamp ancak yerine varınca kurulur. Yük asansörü 2. ya da 3. dağda açılır (şimdi 3).
- Bütün düğmeler temaya uygun ama sade; oyuklar net seçilir; çadır, aşevi ve öteki binalar güzel durur.
- Yeni özellik fikirleri önce madde madde sorulur, kullanıcı seçmeden eklenmez.
- Grafikler çok daha gerçekçi olsun; çizgi film görünümüne dönme.
- Üretim ve takas süreli sipariş olmadan.
- Her tehlike önceden, sayıyla söylenir. Hile, baskı, ganimet kutusu, günlük giriş, gerçek para yok. Reklam yalnızca oyuncu isterse.
- Denge iki botla 8 dağın hepsinde ölçülür (toplam yaklaşık 127 saat).
- Dağda yaklaşık 10 dakikada bir mola yeri olur: kayıt, dinlenme, ücretsiz istasyon, küçük dükkân.
- Mont, eldiven, bot ve kafa lambası yükseldikçe görünüşü değişir: her seviyede ayrıntı, her 5 seviyede yeni model.
- Kafa lambası hep yanar, pili yok. Yukarı çıktıkça görüş kısalır, lamba seviyesi açar; ilk dağın başında önemsizdir.
- Kayma seyrek olur, yaklaşık 6 dakikada bir. Oyun kapalıyken hiçbir şey ilerlemez.
- Kullanıcının istemediği fikirler: istasyon sökme, son anda tutunma, sağlam/çürük kaya, canlı dağ, ek hedef ve ödül sistemleri.
- Denenmemiş şeye "çalışıyor" denmez.

### Sayfa (yalnızca sahibi görür)
- Oyun: https://claude.ai/artifact/AUr3bQPQa21LVWg2A7DSe7

### Durum
- Son güncelleme: iki kat uzayan dağlar, bölüm ve yaylalar, mola, kafa lambası ve karanlık, hava, mağara, yatay hat, sallanma, sahanlık, kamp ekleri, 30 seviye, müzik.
- Denge yalnızca botlarla ölçüldü; gerçek oyuncu ve telefon denemesi yok, sesler ve müzik dinlenmedi.
- Bilinen eksik: rüzgâr ilk turda etkisiz sayılır; sonraki turlar baştan sona ölçülmedi; 3. ve 4. dağın süresi haritaya göre oynuyor; son iki dağda yeniliksiz en uzun boşluk 91–130 dakika; telefonda akıcılık bilinmiyor.
- Açık soru yok; kullanıcının geri bildirimi bekleniyor.

## İlmek (`ilmek/`)

İlk oyun; bitti, açık iş yok. Sayfa (yalnızca sahibi görür): https://claude.ai/artifact/EKZMqiRLnjLKvs9NJwuMCU
