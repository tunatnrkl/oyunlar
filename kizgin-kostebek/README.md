# Kızgın Köstebek

Tek dosyalık, internetsiz bir kazı oyunu. Mekaniği Motherload'u (2004) izler; ad, çizim, ses, söz ve hikâye bize aittir.

**Açmak için:** `index.html` dosyasını tarayıcıda aç. Parmağını koyduğun yerde joystick çıkar, sen bırakana kadar yeri değişmez: yukarı uçar, aşağı ve yana kazar. Kayıt, yakıt, alım ve televizyon, önünde çıkan düğmeye ya da binanın kendisine basınca çalışır; fırın, garaj ve market önünde durunca açılır. Klavye: oklar ya da WASD, E istasyon düğmesi, F yedek yakıt, R tamir, X dinamit, C büyük patlayıcı, V yıldız bombası, Q ışınlayıcı, M güvenli ışınlayıcı, H harita, J defter.

**Döngü:** kaz, yakıt bitmeden yüzeye uç, madeni pişir ya da sat, makineyi büyüt, daha derine in.

| Kural | Yer (`kaynak/kural.js`) |
|---|---|
| 12 kat, 1316 kare (yaklaşık 5.000 m), 48 kare genişlik | `KSIN`, `KATAD`, `BOY` |
| 15 maden (30'dan 96.000'e), 4 hazine | `MADEN`, `HAZINE` |
| 6 parça, 12'şer seviye | `PARCA`, `FY` |
| 7 eşya | `ESYA` |
| Yüzeyde 7 bina: televizyon, kayıt, yakıt, alım, fırın, garaj, market | `BINA`, `binaBak`, `bas` |
| Fırın: tek maden külçe olur (1,5 kat), iki çeşit maden takı olur (2,1 kat); süre yalnızca oyun açıkken akar, kazarken de pişer; 6 fırın seviyesi | `TARIF`, `FIRIN`, `secenek`, `firinKoy` |
| Madenci seviyesi 1–50, beşin katlarında kalıcı ustalık | `sevXp`, `USTALIK` |
| Her katta 3 hedef; üçü bitince satışlar kalıcı %1 artar | `HEDEF`, `HODUL`, `pay` |
| Radyatör belli bir derinliğe kadar dayanır; altında gövde yavaş yavaş erir, sınır önceden yazılır | `ISI_Y`, `isiSinir` |
| Düşme hasarı, yük ağırlığı, aşağı itince dalış | `fizik`, `agir`, `hiz` |
| Kaya yalnızca patlatılır; lav ve gaz yakar, radyatör azaltır | `KAYA_Y`, `LAV_Y`, `GAZ_Y`, `lavH`, `gazH` |
| Deprem: en az 25 dakika arayla; tüneller kalır, aralarına yeni maden gelir | `dukkandanCik`, `tazele` |
| 7. katın dibinde Dayı (2000 ve 3500 can), yenilince kapı açılır; en dipte yerin kalbi (üç aşama, 4000'er can) | `dovus`, `devVur`, `kapiAc` |
| Bitince aynı ocakta devam edilir ya da yeni tura geçilir | `yeniTur` |
| Yakıt ya da can biterse patlar, son kayda dönülür; yükün yarısı enkazda kalır | `ol2`, `enkazBirak` |
| Gaz bölgesine girerken oyun durur, gazın götüreceği can yazılır | `gazTehlike`, `gazSor` |
| Yakıt çubuğundaki çizgi, yüzeye dönmeye yetecek yakıttır | `donus` |

**Reklam:** kendiliğinden hiç açılmaz. Oyuncu televizyona gidip düğmeye basar, üç armağandan birini seçer (dolu depo ve gövde, sonraki satışa %25, fırındakiler hemen pişer), sonra 20 dakika ara verilir. İlerlemek için gerekmez. Bu dosyada reklam ağı yoktur, 10 saniyelik "Deneme yayını" gösterilir. Mobil sürümde gerçek reklamı bağlamak için sayfaya `window.KizginReklam={goster(){return Promise}}` eklenir; reklam sonuna kadar izlendiyse `true` dönmelidir.

İlk 7 katın parça fiyatları ve ilk dört madenin değeri Motherload'dan (2004) gelir. Daha pahalı madenler, 8–12. seviyeler, fırın, hedefler ve alt katlar bizim ayarımızdır. Uçuş hızı, boştaki yakıt tüketimi, maden sıklığı ve rakip hasarları da tahmindir.

**Makine** `kaynak/makine.js` içindedir. Altı parçanın her seviyesi çizimde görünür: matkap ucu bakırdan kora 12 renk; gövde rengi, egzoz sayısı, depo boyu ve içindeki yakıt, pervane, sırttaki kasa ve içindeki madenler. Garajdaki büyük resim aynı koddur.

**Kasaba** `kaynak/kasaba.js` içindedir: tüplü televizyon (reklam), defter ve mühür (kayıt), köy tulumbası (yakıt), terazi (alım), kuzine (fırın), alet çantası (garaj), şeker makinesi (market).

| Dosya | İçerik |
|---|---|
| `index.html` | Oyunun birleşmiş hali. Elle düzenlenmez |
| `kaynak/` | Kurallar, ses, çizim, makine, kasaba, arayüz, yazı tipleri. `python3 kaynak/yap.py` ile `index.html` üretilir |
| `araclar/denge.js` | Botla denge ölçümü: `node araclar/denge.js 1 usta` ya da `orta` |
| `araclar/sina.js` | Fizik ve yol bulma sınaması: `node araclar/sina.js 30` |

Son ölçüm: durmadan oynayan `usta` bot 7,3, 7,4 ve 7,9 saatte, oyalanan `orta` bot 12,1 ve 12,9 saatte bitirdi. Gerçek oyuncu ölçümü yoktur.

İlerleme yalnızca cihazda (`localStorage`, `kizgin-kostebek-2`) durur. Eski kayıtlar (`v:3`, `v:4`) olduğu gibi taşınır, altına yeni katlar eklenir (`genislet`); `v:2`'den para, parçalar ve eşyalar gelir. Dış istek ve satın alma yoktur.

Yazı tipleri: Paytone One ve Nunito, SIL Open Font License 1.1, dosyaya gömülüdür.
