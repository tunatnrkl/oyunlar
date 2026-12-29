# Zirve İnadı

Sekiz dağı sırayla aş: oyuktan oyuğa tırman, ipinle istasyon kurarak çık, maden kaz, kamp kur, 4.800 metredeki çanı yeniden çaldır. `index.html` tek başına, internetsiz çalışır.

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
- `node sina.js`: joystick, oyuk, ip, sarkma, kamp, asansör, dağ değiştirme, malzeme sırası, sayılı uyarılar, kayıt
- `node dag.js 25`: 8 dağın her birinden 25 harita bitirilebiliyor mu
- `node ekran.js [klasör]`: üç ekran boyutunda taşma, üst üste binme, küçük yazı ve düğme
- `node oyna.js [klasör]`: tarayıcıda dokunma, ip, zirve, dağ değiştirme, kapat-aç, final, bozuk kayıt
- `node olc.js 8 16`: iki botla süre ölçümü (dört çekirdekte yaklaşık 3 dakika)
- `node tur.js`: sonraki turların üç kuralı bitirilebiliyor mu

## Ölçülen denge (8 harita, iki bot)
| | Rahat bot | Usta bot |
|---|---|---|
| Bitirme | 8/8, ortalama 8,5 saat (7,4–9,2) | 8/8, ortalama 8,5 saat (8,1–9,1) |
| Dağ başına dakika (1–8) | 9, 30, 42, 49, 61, 31, 145, 144 | 7, 22, 33, 51, 63, 25, 156, 154 |
| İlk yükseltme | 2,4–4,0 dakika | 1,8–2,7 dakika |
| Oyun boyunca kayma | 142–198 | 177–238 |
| Yük asansörü kullanımı | 22–64 kez | 39–82 kez |
| Uyarısız zarar | 0 | 0 |

Sonraki turlar (usta bot, birer harita): Buz çağı 9,5 saat, Tüy çanta 4,9 saat, İnatçı fırtına 10,1 saat.

Bilinen eksikler:
- Rahat bot 10 saatlik hedeften kısa bitiriyor, iki botun süresi aynı çıktı.
- 6. dağ 5. dağdan kısa sürüyor. Boyları uzuyor, süreleri her zaman uzamıyor.
- Yeni bir şey görmeden geçen en uzun süre 13–31 dakika.
- Ekran kartsız tarayıcıda, 4 kat yavaş işlemcide kare süresi 100–117 ms. Gerçek telefonda ölçülmedi. Kare 21 ms'yi aşarsa çözünürlük iki basamak iner.

## Kurallar
- Joystick itilen yöndeki en uygun oyuğu seçer (8 yön). Oyuk yoksa kazma kayaya ya da madene vurur.
- İp ve istasyon: istasyon kurmak (Bağla, klavyede boşluk) bir yedek ip ve bir bağlama takımı harcar. İkisi de dükkânda satılır, ip fiyatı uzunluğuyla doğru orantılıdır. Dağcıyı tutan son ip bağlanmaz. İstasyonlar dağda kalır.
- Menzil: bir istasyondan her yöne en çok bir ip boyu gidilir. İp 56 metreden başlar, 12. seviyede 300 metre olur.
- İn ve Çık: her basış bir istasyon indirir ya da çıkarır; basılı tutunca devam eder. Çıkmak biraz daha yavaştır, tırmanmanın dörtte biri kadar güç yer. İpte giderken zarar gelmez.
- Kayma: 100 metredeki ihtimal rakım / 10.000'dir, eldiven bunu %91'e kadar düşürür; sayı ekranda yazar. Kayan ya da gücü biten dağcıyı son istasyon tutar: açılmış ip kadar aşağıda asılı kalır, en çok canının %4'ü gider, Çık ile istasyona bedava döner. İstasyon yoksa yere iner. Kayma tek başına canı bitirmez.
- Mont: soğuk sınırını yükseltir; sınırın üstünde donulur, yükseğe çıkmak için mont gerekir.
- Her yeni dağa en az 5 ip ve 4 takımla başlanır. Parası, taşı ve eşyası kalmayana dükkâncı bir istasyonluk malzeme verir.
- Kamp: yerine varınca, parası verilince kurulur. Kurulu kamp oyunu kaydeder, güç ve can doldurur, istasyon sayılır; köyden oraya çıkılır.
- Yük asansörü: 3. dağda, ilk kamptan sonra açılır. Kamptaki taşları köydeki sandığa indirir; yük yoldayken düşülse de kaybolmaz.
- Dağ değiştirme: zirve 2 inat puanı verir, o dağın kayıp dağcısı da kurtarılmışsa 3. Malzeme, yedek ip ve takım, binalar, eserler, eşya ve inat yanında gelir; akçe, ham taş, kamplar ve istasyonlar geride kalır. Bulunmayan eser, not ve dağcı sıradaki dağa taşınır.
- Sekizinci dağdan sonra yeni tur ilk dağdan, seçilen bir kuralla başlar; inat puanları kalır.
- Derin oyukta güç yarıya kadar dolar. İnce çatlakta beklemek gücü 4 kat hızlı bitirir.
- Kayıt sürümü 4'tür; 3. sürüm kayıtları açılır (5 ip, 4 takım ve mont seviyesinde eldiven eklenir), daha eskileri açılmaz.
- Çadırda kaydedilir; düşünce para, eşya ve yükseltmeler son kayda döner. Harita, istasyonlar, eserler ve kırılan yollar kalır.
- Uygulama kapanınca kalınan yer ayrıca sessizce saklanır (sürüm numaralı, bozuksa yeni oyun önerilir).
- Her zarar önceden, vuracağı sayıyla söylenir.

Yazı tipleri: Baloo 2 ve Titan One'dan türetilen "ZirveBaslik" ("İ" harfi eklendi), SIL Open Font License 1.1.
