# Halay

Tek dosyalık, internetsiz, sonsuz bir halka oyunu. Dikey ekranda tek parmakla oynanır.

**Oynanış:** Sıradaki dansçıyı halkada bir boşluğa dokunarak araya sok. Basılı tutup sürüklemek yerini gösterir, ateşin üstünde ya da en altta bırakmak vazgeçirir.

| Kural | Sonuç |
|---|---|
| Yan yana üç aynı | Coşup gider, halka kapanır |
| Kapanan boşlukta aynılar buluşursa | İki dansçı yeter, zincir sürer. Halka başına puan katı 1, 4, 16, 36, 64... |
| Üst üste coşturmak | Seri çarpanı büyür (en çok 10), üç boş hamlede söner; ateşin altında sayacı görünür |
| Misafir | Üç hamle önceden görünür, sayısı bitince gösterdiği yere girer. Eşleşirse o da coşturur |
| Halkada en çok 3 yer kalmışken coşturmak | Kurtuluş: o hamlenin coşma puanı 3 kat (ek puan en az 500) |
| Halka doluyken misafir | Kapıda bekler (en çok 2), yer açılınca girer |
| Kendi dansçınla 20'yi aşmak | El biter |

**Zorluk dalgası:** Her 10 hamle bir dalgadır. Dalganın başında misafir gelmez, sonra sıklaşır. Nefes 5, 4, 3 ve sonra 1 hamleye iner, tür sayısı 4'ten 6'ya çıkar.

**Adalet:** Dansçılar torbadan çekilir (her türden ikişer), oyun oyuncunun durumuna göre sıra değiştirmez. Her el, içinde hazır bir zincir bulunan bir halkayla başlar; bunu başlatacak dansçı ilk üç sıradadır.

**Ayarlar:** Hepsi `index.html` başındaki `CONFIG` bloğunda. Değişiklikten sonra `node halay/araclar/test.js 100` çalıştırılır.

**Son ölçüm (bot başına 100 el, hamle 2 saniye sayıldı)**

| Bot | Ortanca puan | Ortanca hamle | İlk 30 saniyede 3+ zincir |
|---|---|---|---|
| Rastgele | 430 | 15 | %33 |
| Acemi (yalnızca o anki hamleye bakar) | 13.750 | 90 | %99 |
| Usta (görünen üç dansçıyı hesaplar) | 117.290 | 342 | %100 |

**Hedef:** Ekranda hep yakın bir basamak görünür (100, 150, 250, 400, 600 ve 10 katları); rekor daha yakınsa hedef rekordur.

Rekor ve yarım kalan el yalnızca cihazda (`localStorage`, `halay-1`) durur. Dış istek, reklam ve satın alma yoktur.

Yazı tipi: Shrikhand, SIL Open Font License 1.1, dosyaya gömülüdür.
