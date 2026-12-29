# Zirve İnadı

Dağa tırman, taş topla, köyde sat, malzemeni yükselt, 4.800 metredeki çanı yeniden çaldır. `index.html` tek başına, internetsiz çalışır.

## Dosyalar
`index.html` elle düzenlenmez. `kaynak/` değiştirilir, sonra `python3 kaynak/yap.py` çalıştırılır.

| Dosya | İçinde |
|---|---|
| `kaynak/veri.js` | Bütün sayılar ve yazılar: fiyat, bölge, tarif, takas |
| `kaynak/kural.js` | Kurallar. Oyun, botlar ve sınamalar aynı dosyayı kullanır |
| `kaynak/cizim.js`, `ses.js` | Kodla çizim ve ses |
| `kaynak/dokunma.js`, `arayuz.js`, `sayfa.html` | Dokunma, ekranlar, kayıt |

Gerçek reklam bağlanacaksa yalnızca `arayuz.js` içindeki `reklamGoster(bitince)` değişir.

## Sınamalar (`araclar/`)
- `node sina.js`: dokunma, malzeme sırası, sayılı uyarılar, kayıt
- `node dag.js 200`: 200 dağın hepsi bitirilebiliyor mu
- `node ekran.js [klasör]`: üç ekran boyutunda taşma, üst üste binme, küçük yazı ve düğme
- `node oyna.js [klasör]`: tarayıcıda dokunma, kapat-aç, final, bozuk kayıt
- `node olc.js 8 14`: iki botla süre ölçümü (yaklaşık 100 saniye)

## Ölçülen denge (8 dağ, iki bot)
| | Rahat bot | Usta bot |
|---|---|---|
| Bitirme | 8/8, ortalama 9,7 saat (8,5–13,4) | 8/8, ortalama 8,3 saat (6,7–10,1) |
| İlk yükseltme | 1,3–2,6 dakika | 1,0–2,1 dakika |
| Atölye | 2,6–3,3 saat | 2,3–3,2 saat |
| Çıkış: baş / orta / son | 0,9 / 3,3 / 4,7 dakika | 0,9 / 3,5 / 4,5 dakika |
| Uyarısız zarar | 0 | 0 |

Bilinen eksik: geç çıkışlar 6–8 dakika hedefinin altında. Yeni bir şey görmeden geçen en uzun süre çoğu dağda 20–30 dakika, bazı dağlarda 50–80 dakika.

## Kurallar
- Çadırda kaydedilir; düşünce para, eşya ve yükseltmeler son kayda döner. Harita, eserler ve kırılan yollar kalır.
- Uygulama kapanınca kalınan yer ayrıca sessizce saklanır (sürüm numaralı, bozuksa yeni oyun önerilir).
- Her zarar önceden, vuracağı sayıyla söylenir.

Yazı tipleri: Baloo 2 ve Titan One'dan türetilen "ZirveBaslik" ("İ" harfi eklendi), SIL Open Font License 1.1.
