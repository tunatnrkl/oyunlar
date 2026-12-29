# Zirve İnadı

Sekiz dağı sırayla aş: oyuktan oyuğa tırman, ipinle istasyon kurarak çık, maden kaz, molada dinlen, mağaraya gir, 25.200 metredeki çanı yeniden çaldır. `index.html` tek başına, internetsiz çalışır.

## Dosyalar
`index.html` elle düzenlenmez. `kaynak/` değiştirilir, sonra `python3 kaynak/yap.py` çalıştırılır.

| Dosya | İçinde |
|---|---|
| `kaynak/veri.js` | Bütün sayılar ve yazılar: dağlar, ip, kamp, fiyat, bölge, tarif, takas |
| `kaynak/kural.js` | Kurallar. Oyun, botlar ve sınamalar aynı dosyayı kullanır |
| `kaynak/kaya.js` | Kaya yüzü: yükseklik haritası, oyuklar, ışık, gölge, kabartma dokular |
| `kaynak/cizim.js`, `ses.js` | Dağcı, köy, tehlikeler ve ses; hepsi kodla |
| `kaynak/dokunma.js`, `arayuz.js`, `sayfa.html` | Joystick, ekranlar, kayıt |

Gerçek reklam bağlanacaksa yalnızca `arayuz.js` içindeki `reklamGoster(bitince)` değişir.

## Sınamalar (`araclar/`)
- `node sina.js`: joystick, oyuk, ip, mola, hava, lamba, mağara, yatay hat, sallanma, sahanlık, kamp ekleri, yayla, dağ değiştirme, malzeme sırası, sayılı uyarılar, kayıt
- `node dag.js 5`: 131 bölümün her birinden 5 harita bitirilebiliyor mu
- `node ekran.js [klasör]`: üç ekran boyutunda taşma, üst üste binme, küçük yazı ve düğme
- `node oyna.js [klasör]`: tarayıcıda dokunma, ip, mola, mağara, hat, sallanma, yayla, zirve, kapat-aç, final, bozuk kayıt
- `node olc.js 2`: iki botla baştan sona süre ölçümü (dört koşu yaklaşık 8 dakika)
- `node tur.js`: sonraki turların üç kuralıyla her dağın ilk ve son bölümü bitirilebiliyor mu

## Ölçülen denge
Dört baştan sona koşu (iki rahat, iki usta bot, farklı haritalar), dakika:

| Dağ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Hedef | 30 | 60 | 120 | 240 | 480 | 960 | 1920 | 3840 |
| Ortalama | 29 | 66 | 129 | 232 | 476 | 915 | 1923 | 3666 |
| En az – en çok | 25–31 | 53–79 | 93–207 | 157–341 | 436–494 | 839–976 | 1877–1973 | 3417–3866 |

- 3. dağın fiyatı baştan sona koşulardan sonra değişti (7.300 → 8.700); onun sayıları yalnız o dağın beş yeni koşusundandır.
- Bütün oyun 117–129 saat. Kayma 6–7 dakikada bir. İlk yükseltme 0,5–1,6 dakikada. Uyarısız zarar 0.
- Yeni bir şey görmeden geçen en uzun süre 91–130 dakika, 7. ve 8. dağda.
- 131 bölümün 655 haritasının hepsi bitirilebilir.

Bilinen eksikler:
- Denge yalnızca botlarla ölçüldü. Gerçek oyuncunun süresi farklı çıkabilir.
- Gerçek telefonda denenmedi, sesler ve müzik dinlenmedi. Ekran kartsız tarayıcıda, 4 kat yavaş işlemcide kare süresi 150 ms. Kare 21 ms'yi aşarsa çözünürlük iki basamak iner.
- 3. ve 4. dağın süresi haritaya göre çok oynuyor.
- Son iki dağda bir buçuk iki saat yeni bir şey açılmayan yerler var.
- Rüzgâr yalnızca 7. dağda eser; mont 15. seviyeden sonra itmediği için ilk turda etkisi azdır.
- Sonraki turların tamamı baştan sona ölçülmedi, yalnızca bölüm örnekleri denendi.

## Kurallar
- Süre: ilk dağ 30 dakika, sonraki her dağ bir öncekinin iki katı. Fiyatlar `veri.js` içindeki `BEDEL` dizisine bağlıdır, süre oradan ayarlanır.
- Bölüm ve yayla: her dağ bölümlere ayrılır (1, 2, 3, 5, 8, 16, 32, 64). Bölümün sonundaki geçide varınca akçe, dağ taşı, bir ip ve bir takım verilir; bölüm hedefi tamamsa ödül iki kattan fazladır. Sıradaki yayla akçeyle ve yeterli montla kurulur, köy oraya taşınır, taş ve akçe yanında gelir.
- Her dağın kendi taşı ve kuralı vardır; dağ istasyonunda yazar. Dağ taşı ağırlıksızdır, her 5. seviye yükseltmesi ister.
- 30 seviye: her seviyede küçük ayrıntı, her 5 seviyede yepyeni görünüş (mont, eldiven, bot, kafa lambası). Yetenekler 5, 15 ve 25. seviyede.
- Kafa lambası: hep yanar, pili yoktur. Karanlık yalnızca yükseklikle artar; lambanın metresi aşılınca görüş 1,9 kareye kadar kısalır. Tehlike işaretleri karanlıkta da görünür.
- Mola: yaklaşık 10 dakikada bir. Güç ve can dolar, üşüme geçer, kaydeder, ücretsiz istasyondur; ip ve takımı köyden %30 pahalı satar. Can bitince son moladan ya da kamptan sürülür.
- Mağara (2. dağdan): ağzından girilir, içi bol madenlidir, kayma yoktur. Gücü biten dışarı çıkar. Maden 10 dakikada yeniden büyür.
- Hava (2. dağdan): güneş, yağmur, sis, kar fırtınası. Ne geleceği 25 saniye önce sayısıyla yazar.
- Yatay hat (3. dağdan): yan yana iki istasyon arasına bir iple gerilir, iki yöne kayılır.
- Sallanma: ipte asılıyken yana itilir, bırakınca yakındaki oyuğa tutunur. Düz sahanlıkta kayma yok, durmak güç yemez.
- Joystick itilen yöndeki en uygun oyuğu seçer (8 yön). Oyuk yoksa kazma kayaya ya da madene vurur.
- İp ve istasyon: istasyon kurmak (Bağla, klavyede boşluk) bir yedek ip ve bir bağlama takımı harcar. İp fiyatı uzunluğuyla doğru orantılıdır. Dağcıyı tutan son ip bağlanmaz. Bir istasyondan en çok bir ip boyu gidilir.
- İn ve Çık: her basış bir istasyon; basılı tutunca devam eder. Çıkmak biraz yavaştır, tırmanmanın dörtte biri kadar güç yer.
- Kayma: ekranda 100 metredeki ihtimal yazar, eldiven düşürür. Kayan ya da gücü biten dağcıyı son istasyon tutar, en çok canının %4'ü gider. Kayma tek başına canı bitirmez.
- Mont soğuk sınırını yükseltir, sınırın üstünde donulur.
- Kamp (2. dağdan): yerine varınca kurulur. Sandık, taş alıcısı (köy fiyatının %85'i) ve 3. dağdan sonra tamir tezgâhı eklenir. Yük asansörü 3. dağda, ilk kamptan sonra açılır.
- Atölyede eksik taş, daha önce bulunmuşsa iki kat fiyata alınır.
- Zirve 2 inat puanı verir, o dağın kayıp dağcısı kurtarılmışsa 3; 4. dağdan sonra bölümler de puan verir. Yeni dağda malzeme, ip, takım, bina, eser, eşya, dağ taşı ve inat yanında gelir; akçe, ham taş, kamp ve istasyonlar geride kalır.
- Oyun kapalıyken hiçbir şey ilerlemez. Köyde, molada ve kampta kendiliğinden kaydedilir.
- Sekizinci dağdan sonra yeni tur ilk dağdan, seçilen bir kuralla başlar.
- Kayıt sürümü 5'tir. 3. ve 4. sürüm kayıtları aynı dağın ilk bölümünden, karşılık gelen seviyelerle açılır; daha eskileri açılmaz.
- Her zarar önceden, vuracağı sayıyla söylenir.

Yazı tipleri: Baloo 2 ve Titan One'dan türetilen "ZirveBaslik" ("İ" harfi eklendi), SIL Open Font License 1.1.
