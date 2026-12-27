# Halay

Tek dosyalık, internetsiz, sonsuz bir halka oyunu. Dikey ekranda tek parmakla oynanır.

**Oynanış:** Sıradaki dansçıyı halkada bir boşluğa dokunarak araya sok. Basılı tutup sürüklemek yerini gösterir, ateşin üstünde ya da en altta bırakmak vazgeçirir.

| Kural | Sonuç |
|---|---|
| Yan yana üç aynı | Coşup gider, halka kapanır |
| Kapanan boşlukta aynılar buluşursa | İki dansçı yeter, zincir sürer. Halka başına puan katı 1, 4, 16, 36, 64... |
| Üst üste coşturmak | Seri çarpanı büyür (en çok 10), üç boş hamlede söner; ateşin altında sayacı görünür |
| Halkada en çok 1 yer kalmışken coşturmak | Kurtuluş: o hamlenin coşma puanı 3 kat (ek puan en az 500) |
| Meydana sığandan fazla dansçı | El biter |


**Zorluk:** Çembere yalnızca oyuncu ekler. Meydan 16 kişiyle başlar ve düzenli olarak bir kişi daralır (18 hamlede bir, giderek 8 hamlede bir; en az 9). Çevredeki yay daralmaya kalanı gösterir. 3 ve üstü zincir meydanı geri açar: 3 zincir +1, 4 zincir +2 (en çok 16). Tür sayısı 4'ten 6'ya çıkar.

**Adalet:** Dansçılar torbadan çekilir (her türden ikişer), oyun oyuncunun durumuna göre sıra değiştirmez. Her el, içinde hazır bir zincir bulunan bir halkayla başlar; bunu başlatacak dansçı ilk üç sıradadır.

**Ayarlar:** Hepsi `index.html` başındaki `CONFIG` bloğunda. Değişiklikten sonra `node halay/araclar/test.js 100` çalıştırılır.

**Son ölçüm (bot başına 100 el, hamle 2 saniye sayıldı)**

| Bot | Ortanca puan | Ortanca hamle | İlk 30 saniyede 3+ zincir |
|---|---|---|---|
| Rastgele | 90 | 10 | %36 |
| Acemi (yalnızca o anki hamleye bakar) | 6.630 | 110 | %99 |
| Usta (görünen üç dansçıyı hesaplar) | 40.420 | 233 | %100 |

**Hedef:** Ekranda hep yakın bir basamak görünür (100, 150, 250, 400, 600 ve 10 katları); rekor daha yakınsa hedef rekordur.

Rekor ve yarım kalan el yalnızca cihazda (`localStorage`, `halay-1`) durur. Dış istek, reklam ve satın alma yoktur.

Yazı tipi: Shrikhand, SIL Open Font License 1.1, dosyaya gömülüdür.
