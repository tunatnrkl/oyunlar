# Halay

Tek dosyalık, internetsiz, sonsuz bir halka oyunu. Dikey ekranda tek parmakla oynanır.

**Oynanış:** Sıradaki dansçıyı halkada bir boşluğa dokunarak araya sok. Basılı tutup sürüklemek yerini gösterir, ateşin üstünde ya da en altta bırakmak vazgeçirir.

| Kural | Sonuç |
|---|---|
| Yan yana üç aynı | Coşup gider, halka kapanır |
| Kapanan boşlukta aynılar buluşursa | İki dansçı yeter, zincir sürer. Halka başına puan katı 1, 2, 4, 7, 11... |
| Üst üste coşturmak | Seri çarpanı büyür (en çok 10), üç boş hamlede söner |
| Misafir | Üç hamle önceden görünür, sayısı bitince gösterdiği yere girer. Eşleşirse o da coşturur |
| Halkada en çok 3 yer kalmışken coşturmak | Kıl payı ödülü |
| 20 dansçıyı aşmak | El biter |

**Zorluk dalgası:** Her 20 hamle bir dalgadır. Dalganın başında misafir gelmez, sonra sıklaşır. Dalgalar ilerledikçe nefes kısalır, tür sayısı 4'ten 6'ya çıkar.

**Adalet:** Dansçılar torbadan çekilir (her türden ikişer), oyun oyuncunun durumuna göre sıra değiştirmez. Her el, içinde hazır bir zincir bulunan bir halkayla başlar; bunu başlatacak dansçı ilk üç sıradadır.

**Ayarlar:** Hepsi `index.html` başındaki `CONFIG` bloğunda. Değişiklikten sonra `node halay/araclar/test.js 100` çalıştırılır.

**Son ölçüm (bot başına 100 el, hamle 2 saniye sayıldı)**

| Bot | Ortanca puan | Ortanca hamle | İlk 30 saniyede 3+ zincir |
|---|---|---|---|
| Rastgele | 100 | 16 | %39 |
| Acemi (yalnızca o anki hamleye bakar) | 10.710 | 133 | %99 |
| Usta (görünen üç dansçıyı hesaplar) | 36.230 | 335 | %100 |

Rekor ve yarım kalan el yalnızca cihazda (`localStorage`, `halay-1`) durur. Dış istek, reklam ve satın alma yoktur.

Yazı tipi: Shrikhand, SIL Open Font License 1.1, dosyaya gömülüdür.
