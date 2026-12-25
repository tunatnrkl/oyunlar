# Çatlak Nar

Tek dosyalık, internetsiz, sonsuz bir zincirleme patlatma oyunu. Geri çek, bırak, narı fırlat.

**Açmak için:** `index.html` dosyasını tarayıcıda aç.

## Kurallar

- Her çarpışma iki narı da bir kademe olgunlaştırır: ham → kızarmış → çatlak. Üçüncüsünde patlar, çevresini savurur ve olgunlaştırır.
- Zincirin n'inci narı `10 × n × seri` puan yazar. Art arda patlatan atışlar seriyi büyütür (en çok ×10); iki boş atış hoş görülür, üçüncüsü sıfırlar.
- Altın çekirdekli narın vakti sürprizdir ama 8 ile 16 nar arasında kesin gelir; patlayınca tepsinin tamamını bir kademe olgunlaştırır.
- Daldan nar düşer; hangisinin düşeceği ve kaç atış kaldığı görünür. Zamanla sıklaşır.
- Durduğunda çizginin altında kalan nar uyarı verir. Aynı nar bir atış sonra hâlâ oradaysa el biter. İlk 4 atışta elenme yoktur.
- Uyarı varken eldeki nar hep çatlaktır (son atışta kurtuluş). Narlar dururken verilen atış sırada bekler; uyarı çıkarsa düşer, oyuncu yeniden nişan alır.
- Puanın altında hep bir hedef görünür: rekor ya da sıradaki yuvarlak basamak (1.000, 2.500, 5.000, 10.000...).
- Süre sınırı, reklam, enerji ve satın alma yoktur. Rekor ve yarım kalan el yalnızca cihazda (`localStorage`, `catlak-nar-1`) durur.

## Ayarlar

Hepsi `index.html` içindeki tek `CONFIG` bloğundadır.

## Denge

`node araclar/denge.js <rastgele|duz|dusunen|usta> <el sayısı>` aynı kurallarla botlara oynatır. Son ölçümde orta değer: rastgele basan 11 atış, en olgun nara nişan alan basit bot 17-30 atış (örnekten örneğe oynuyor); 30 saniye içindeki en uzun zincir 9-10.

Yazı tipi: Coiny, SIL Open Font License 1.1, dosyaya gömülüdür.
