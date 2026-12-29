# Zirve İnadı

Dağın yüzünde joystick ile oyuktan oyuğa tırman, maden kaz, köyde sat, malzemeni yükselt, 4.800 metredeki çanı yeniden çaldır. `index.html` tek başına, internetsiz çalışır.

## Dosyalar
`index.html` elle düzenlenmez. `kaynak/` değiştirilir, sonra `python3 kaynak/yap.py` çalıştırılır.

| Dosya | İçinde |
|---|---|
| `kaynak/veri.js` | Bütün sayılar ve yazılar: fiyat, bölge, tarif, takas |
| `kaynak/kural.js` | Kurallar. Oyun, botlar ve sınamalar aynı dosyayı kullanır |
| `kaynak/kaya.js` | Kaya yüzü: yükseklik haritası, oyuklar, ışık, gölge, kabartma dokular |
| `kaynak/cizim.js`, `ses.js` | Dağcı, köy, tehlikeler ve ses; hepsi kodla |
| `kaynak/dokunma.js`, `arayuz.js`, `sayfa.html` | Joystick, ekranlar, kayıt |

Gerçek reklam bağlanacaksa yalnızca `arayuz.js` içindeki `reklamGoster(bitince)` değişir.

## Sınamalar (`araclar/`)
- `node sina.js`: joystick, oyuk, sıçrama, dinlenme, malzeme sırası, sayılı uyarılar, kayıt
- `node dag.js 200`: 200 dağın hepsi bitirilebiliyor mu
- `node ekran.js [klasör]`: üç ekran boyutunda taşma, üst üste binme, küçük yazı ve düğme
- `node oyna.js [klasör]`: tarayıcıda dokunma, kapat-aç, final, bozuk kayıt
- `node olc.js 8 14`: iki botla süre ölçümü (yaklaşık 65 saniye)

## Ölçülen denge (8 dağ, iki bot)
| | Rahat bot | Usta bot |
|---|---|---|
| Bitirme | 8/8, ortalama 9,7 saat (8,9–10,4) | 8/8, ortalama 7,9 saat (7,3–8,7) |
| İlk yükseltme | 1,3–2,4 dakika | 1,1–2,0 dakika |
| Atölye | 2,8–3,4 saat | 2,4–3,1 saat |
| Çıkış: baş / orta / son | 0,9 / 3,5 / 4,7 dakika | 0,8 / 3,6 / 4,3 dakika |
| Uyarısız zarar | 0 | 0 |

Bilinen eksikler:
- Geç çıkışlar 6–8 dakika hedefinin altında.
- Yeni bir şey görmeden geçen en uzun süre 19–43 dakika.
- "İnatçı fırtına" turunda (2. dağ) usta bot 93 kez düştü, 92'si yıldırımdan: canı iki yıldırıma yetmediği hâlde aynı yere döndü. Her yıldırım haber verilmişti.
- Ekran kartsız tarayıcıda, 4 kat yavaş işlemcide kare süresi 83–100 ms. Gerçek telefonda ölçülmedi. Kare 21 ms'yi aşarsa çözünürlük iki basamak iner.

## Kurallar
- Joystick itilen yöndeki en uygun oyuğu seçer (8 yön). Oyuk yoksa kazma kayaya ya da madene vurur.
- Sıçra düğmesi (klavyede boşluk) 1–2 karelik düz kayayı aşar; bedeli düğmede yazar.
- Derin oyukta güç yarıya kadar dolar. İnce çatlakta beklemek gücü 4 kat hızlı bitirir.
- Kayıt sürümü 2'dir; joystick'ten önceki kayıtlar açılmaz, oyun bunu söyler.
- Çadırda kaydedilir; düşünce para, eşya ve yükseltmeler son kayda döner. Harita, eserler ve kırılan yollar kalır.
- Uygulama kapanınca kalınan yer ayrıca sessizce saklanır (sürüm numaralı, bozuksa yeni oyun önerilir).
- Her zarar önceden, vuracağı sayıyla söylenir.

Yazı tipleri: Baloo 2 ve Titan One'dan türetilen "ZirveBaslik" ("İ" harfi eklendi), SIL Open Font License 1.1.
