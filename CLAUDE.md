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

## Kızgın Köstebek (`kizgin-kostebek/`)

Kurallar ve dosya düzeni `kizgin-kostebek/README.md` içindedir. `index.html` elle düzenlenmez, `kaynak/` değiştirilip `yap.py` çalıştırılır.

### Kullanıcının istekleri
- Kazı makinesiyle maden çıkarılsın, satılsın, makine güçlensin.
- Derine indikçe daha sıcak olsun. Yeraltı keşfedilsin, keşfedilmeyen yer görünmesin.
- "Bir el daha" dedirtsin; hile, baskı ya da para tuzağı olmasın.
- Temel Motherload'dan (2004) gelir. Kullanıcı sonra onun ötesine geçme izni verdi; yeni özellikler birlikte elenir, paket paket eklenir.
- Ölüm sürpriz olmasın: gaz gibi tehlikeler sayılarla önceden söylensin.
- Yakıt, kayıt ve alım geçerken değil, basınca çalışsın.
- Madenler işlenip de satılabilsin (fırın).
- Oyun yaklaşık 10 saat sürsün, durmadan gelişen 8 saatte bitirsin; para çok hızlı gelmesin.
- Mobil oyun olacak. Reklam kendiliğinden hiç açılmasın, yalnızca oyuncu isterse izlensin.
- Reklam için ayrı bina olmasın; başka, izinli bir yolla sunulsun.
- Sipariş ve ilan panosu olmayacak. Kazarken seri (ardışık maden) özelliği de olmayacak.
- Satarken her madenin adedi, tane fiyatı ve toplamı görünsün, oyuncu görüp öyle satsın.
- Yeraltındaki altın sandık kalkacak. Oyunun başı sade olacak: yalnızca kayıt, yakıt, alım, garaj; dinamit bile sonra açılacak.
- Karmaşık şeyler sade hali sıkınca açılacak: paralı kaynakçı (madenler birleşip parça olur), paralı köy.
- Köyde neyin karşılığında ne verildiğini gösteren sabit bir takas tablosu olacak (1 kolye + 1 yüzük = 1 kalas gibi). Alınan malzeme makineyi yükseltecek: 13 çeşit malzeme; belli bir seviyeden (7) sonra yükseltme para değil yalnızca malzeme isteyecek. Süreli sipariş yine olmayacak.
- Rahat oynayan 10 saatte bitirsin.
- Bu oyunda ana model yönetici olsun, belirli işler için alt ajanlar kursun.
- Oyun bağımlılık yapacak kadar sürükleyici olsun (yukarıdaki sınırlar içinde).
- Dükkânlar oyunu durdurmasın, "Çık" düğmesi olmasın; makine yürüyünce kapansın. Ekranlar sıradan liste gibi durmasın, kendine özgü olsun.
- Makine özenle çizilsin; matkap ucu ve parçalar seviyeye göre değişsin.
- Matkap huyu, yavru köstebek ve günün madeni eklenmeyecek.
- Telefonda makineyi hareket ettirmek kolay olsun. Ekranda saydam bir joystick görünsün, parmağın değdiği yerde çıksın ve yeri kaymasın; havada her açıya gidilsin (29 Aralık).
- Grafikler gerçekçi olsun (29 Aralık).
- **İstenmeyen hiçbir özellik eklenmez, var olan hiçbir şey kaldırılmaz ya da kilitlenmez.** Ek fikirler önce madde madde sorulur, seçilenler yapılır (29 Aralık, kullanıcı buna kızdı). 30 Aralık gecesi için, sabaha kadar geçerli istisna: yeni özellik ve tasarım serbest, eklenen her şey sınanır, saçma bulunan geri alınır.
- Düğmeler kayan başparmakla da basılsın (`araclar/basis.js`). Joystick ortada dursun, ortaya yaklaştıkça yavaşlasın; sonuna kadar itilmeden kazı başlamasın.
- Can yenileme yeri oyunun başından beri açık olsun (garajda).
- Parmak kalkınca makine hemen düşsün; uçmaya devam etmesin, havada asılı kalmasın.
- Az para kazandırsın, yavaş kazılsın; ısıyla sığda boğuşulsun, radyatör hissedilsin, başta her parça gereksin (29 Aralık).
- Seviye fiyatları Motherload'dan geldi; kullanıcı sonra ekonominin süreye göre yeniden ayarlanmasını istedi.

### Sayfa (yalnızca sahibi görür)
- Oyun: https://claude.ai/artifact/H48Sv9UdkMqea4BBHqbZrr
- Herkese açık: https://tunatnrkl.github.io/oyunlar/kizgin-kostebek/ (kullanıcı istedi, 29 Aralık). Pages şu an deponun kökünden yayın yapıyor, yani öteki oyunlar ve bu dosya da adresi bilene açık (30 Aralık'ta fark edildi, kullanıcıya söylenecek); `docs/` içinde aynı kopya hazır durur. Güncelleme `main` dalına itilince açılır. Pages ayarını kullanıcı açar. Öteki oyunlar `docs/` içine onaysız konmaz.

### Durum
- Son güncelleme (4 saatlik geliştirme, ayrıntısı `kizgin-kostebek/GUNLUK.md`): katların kendi ses, ışık ve kuralları; gizli yerler, notlar ve ninni; 6 bekçi; 12 kasaba yapısı ve yaşayan madenciler; yüzeyden depoya "İn" asansörü; madeni yenileyen deprem ve zengin damar; kolay sürüş (yukarı basılı tut, eve dön); kayıt hatırlatması; her tutuşta sığan ekranlar.
- Sonra: seri kaldırıldı; fiyatları gösteren alım tezgâhı; yük sıradaki parçaya yetince haber; dev mantar artık her düşüşte zıplatır.
- Bot ölçümü (29 Aralık): rahat oynayan ortalama 10,1 saat (9,3–11,1, 8 bot), durmadan oynayan 6,2 ve 6,3 saat (yalnızca 2 bot; hedef 8 saatin altında).
- `kizgin-kostebek/IS-EMRI.md` uygulandı; kalan: sıkılan oyuncu denemesi. İlerleme `GUNLUK.md` içinde.
- 29 Aralık'ta kullanıcının seçtiği altı özellik eklendi: soğuk su cepleri, kayıp madenciler (aynı anda en çok 1), ısı çubuğu, ağır madenler, artısı olan fosil müzesi, yardımcı köylüler. Seçmedikleri: yeraltı nehri, kaçmalı deprem, farklı topraklar, ısı kalkanı, maden rayı, akılla yenilen bekçiler.
- 29 Aralık: havada her açıya uçuş ve gerçekçi görünüm (`kaynak/doku.js`) eklendi; Cam Bekçi yumuşadı.
- 30 Aralık gecesi: kayan parmakla basılan düğmeler, içine göre boylanan dükkânlar, kısa ekran düzeltmesi, kayıt taşıma, telefona kurma (`kaynak/kur/`, yalnızca github.io adresinde), yeraltı canlıları (`kaynak/canlilar.js`), ek yeri görünmeyen kaya kenarları.
- Gerçek reklam bağlı değil: `window.KizginReklam` kancası hazır, şimdilik deneme yayını çıkar.
- Yeraltı deposunda satış, garaj, onarım ve kayıt olmaz; yakıtı oyuncu taşır, madenler yüzeyde satılır.
- Ad, çizim, söz ve hikâye bize ait kalır; Motherload'dan kopyalanmaz.
- Denge yalnızca botlarla ölçüldü; gerçek oyuncu ve telefon denemesi yok, sesler dinlenmedi.
