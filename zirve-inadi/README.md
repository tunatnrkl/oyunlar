# Zirve İnadı

Sekiz dağı sırayla aş: oyuktan oyuğa tırman, ipini bağlaya bağlaya çık, maden kaz, kamp kur, 4.800 metredeki çanı yeniden çaldır. `index.html` tek başına, internetsiz çalışır.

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
| Bitirme | 8/8, ortalama 10,3 saat (9,6–11,7) | 8/8, ortalama 8,5 saat (7,5–9,7) |
| Dağ başına dakika (1–8) | 16, 21, 46, 47, 71, 60, 160, 198 | 13, 16, 35, 42, 65, 63, 177, 96 |
| İlk yükseltme | 1,2–2,6 dakika | 1,1–2,8 dakika |
| Yük asansörü kullanımı | 8–18 kez | 6–19 kez |
| Uyarısız zarar | 0 | 0 |

Sonraki turlar (usta bot, birer harita): Buz çağı 9,9 saat, Tüy çanta 6,0 saat, İnatçı fırtına 9,7 saat.

Bilinen eksikler:
- 6. dağ 5. dağdan biraz kısa sürüyor; usta bot 8. dağı 7. dağdan çabuk bitiriyor. Boyları uzuyor, süreleri her zaman uzamıyor.
- Yeni bir şey görmeden geçen en uzun süre 21–43 dakika.
- Uzun sarkmada çevredeki kaya parçaları tekrar eder; hız çizgileri altında geçer.
- Ekran kartsız tarayıcıda, 4 kat yavaş işlemcide kare süresi 83–100 ms. Gerçek telefonda ölçülmedi. Kare 21 ms'yi aşarsa çözünürlük iki basamak iner.

## Kurallar
- Joystick itilen yöndeki en uygun oyuğu seçer (8 yön). Oyuk yoksa kazma kayaya ya da madene vurur.
- İp: en üst düğümden (ya da kurulu kamptan) bir ip boyundan yukarı çıkılmaz. Bağla düğmesi (klavyede boşluk) yeni düğüm atar; düğümler dağda kalır. İp 56 metreden başlar, 12. seviyede 300 metre olur. Yalnızca yükseklik sayılır, yana gidiş serbesttir.
- İn düğmesi: ipten tek seferde köye sarkılır. En çok 6 saniye sürer, güç yemez, yolda zarar gelmez.
- Kamp: yerine varınca, parası verilince kurulur. Kurulu kamp oyunu kaydeder, güç ve can doldurur, ipi oradan başlatır; köyden oraya çıkılır.
- Yük asansörü: 3. dağda, ilk kamptan sonra açılır. Kamptaki taşları köydeki sandığa indirir; yük yoldayken düşülse de kaybolmaz.
- Dağ değiştirme: zirve 2 inat puanı verir, o dağın kayıp dağcısı da kurtarılmışsa 3. Malzeme, binalar, eserler, eşya ve inat yanında gelir; akçe, ham taş, kamplar ve düğümler geride kalır. Bulunmayan eser, not ve dağcı sıradaki dağa taşınır.
- Sekizinci dağdan sonra yeni tur ilk dağdan, seçilen bir kuralla başlar; inat puanları kalır.
- Derin oyukta güç yarıya kadar dolar. İnce çatlakta beklemek gücü 4 kat hızlı bitirir.
- Kayıt sürümü 3'tür; ipten önceki kayıtlar açılmaz, oyun bunu söyler.
- Çadırda kaydedilir; düşünce para, eşya ve yükseltmeler son kayda döner. Harita, düğümler, eserler ve kırılan yollar kalır.
- Uygulama kapanınca kalınan yer ayrıca sessizce saklanır (sürüm numaralı, bozuksa yeni oyun önerilir).
- Her zarar önceden, vuracağı sayıyla söylenir.

Yazı tipleri: Baloo 2 ve Titan One'dan türetilen "ZirveBaslik" ("İ" harfi eklendi), SIL Open Font License 1.1.
