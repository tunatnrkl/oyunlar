# Kızgın Köstebek

Tek dosyalık, internetsiz bir kazı oyunu. Mekaniği Motherload'u (2004) izler; ad, çizim, ses, söz ve hikâye bize aittir.

**Açmak için:** `index.html` dosyasını tarayıcıda aç. Parmağını koyduğun yerde joystick çıkar, sen bırakana kadar yeri değişmez: yukarı uçar, aşağı ve yana kazar. Kayıt, yakıt, alım ve yeraltı depoları, önünde çıkan düğmeye ya da binanın kendisine basınca çalışır; ilan panosu, fırın, garaj ve market önünde durunca açılır. Klavye: oklar ya da WASD, E istasyon düğmesi, F yedek yakıt, R tamir, X dinamit, C büyük patlayıcı, V yıldız bombası, Q ışınlayıcı, M güvenli ışınlayıcı, H harita, J defter.

**Döngü:** kaz, yakıt bitmeden yüzeye uç, madeni pişir ya da sat, makineyi büyüt, daha derine in.

| Kural | Yer (`kaynak/kural.js`) |
|---|---|
| 12 kat, 1316 kare (yaklaşık 5.000 m), 48 kare genişlik | `KSIN`, `KATAD`, `BOY` |
| 15 maden (30'dan 96.000'e), 4 hazine | `MADEN`, `HAZINE` |
| 6 parça, 12'şer seviye | `PARCA`, `FY` |
| 8 eşya | `ESYA` |
| Yüzeyde 7 bina: ilan panosu, kayıt, yakıt, alım, fırın, garaj, market | `BINA`, `binaBak`, `bas` |
| Fırın: tek maden külçe olur (1,5 kat), iki çeşit maden takı olur (2,1 kat); kazarken ve oyun kapalıyken de pişer; 6 fırın seviyesi | `TARIF`, `FIRIN`, `secenek`, `firinKoy`, `donusSure` |
| Madenci seviyesi 1–50, beşin katlarında kalıcı ustalık | `sevXp`, `USTALIK` |
| Her katta 3 hedef; üçü bitince satışlar kalıcı %1 artar. Hedef, katına inilmeden tamamlanmaz | `HEDEF`, `HODUL`, `hedBak`, `pay` |
| Seri: 4,5 saniye ara vermeden bulunan maden, üçüncüden sonra artan ek para verir (en çok %15, kristalde 2, dipte 3 katı) | `seri` |
| İlan panosu: üç siparişten biri seçilir, süresi yoktur, teslim başlayana kadar değiştirilebilir | `sipBak`, `teslim` |
| Her katın bir kuralı vardır | `KATK` |
| Her katta gizli odada bir eser; yaklaşınca halka ve bip hızlanır. Eser makineye boya açar, on ikisi altın yapar. Ölünce kaybolmaz | `ESER`, `sinyal`, `BOYA` |
| 8 kayıp madenci: yüzeye çıkarılınca kasabaya yerleşir, kalıcı bir iyilik yapar | `KURT`, `dost` |
| Yeraltı deposu 1000, 2000, 3000 ve 4000 metrede: onarılır, tankı varille doldurulur, yük asansörle yüzeye gider; satış, onarım ve kayıt yoktur | `DEPO`, `depoIs` |
| Her katta iki sandık (içindeki üç şeyden biri seçilir) ve bir zengin damar | `odalar`, `sandikAl` |
| Radyatör belli bir derinliğe kadar dayanır; altında gövde yavaş yavaş erir, sınır önceden yazılır | `ISI_Y`, `isiSinir` |
| Düşme hasarı, yük ağırlığı, aşağı itince dalış | `fizik`, `agir`, `hiz` |
| Kaya yalnızca patlatılır; lav ve gaz yakar, radyatör azaltır | `KAYA_Y`, `LAV_Y`, `GAZ_Y`, `lavH`, `gazH` |
| Deprem: en az 25 dakika arayla; tüneller kalır, aralarına yeni maden gelir | `dukkandanCik`, `tazele` |
| 7. katın dibinde Dayı (2000 ve 3500 can), yenilince kapı açılır; en dipte yerin kalbi (üç aşama, 4000'er can) | `dovus`, `devVur`, `kapiAc` |
| Bitince aynı ocakta devam edilir ya da yeni tura geçilir | `yeniTur` |
| Yakıt ya da can biterse patlar, son kayda dönülür; yükün yarısı enkazda kalır | `ol2`, `enkazBirak` |
| Gaz bölgesine girerken oyun durur, gazın götüreceği can yazılır | `gazTehlike`, `gazSor` |
| Yakıt çubuğundaki çizgi, yüzeye dönmeye yetecek yakıttır | `donus` |

**Reklam:** kendiliğinden hiç açılmaz. Yakıt, alım ve fırının yanında küçük bir düğmedir; basınca önce sorulur. Armağanları: yakıt 5 dakika 1,5 kat gider, o satış %25 fazla olur, fırındakiler hemen pişer. Kullanılınca düğme 15 dakika görünmez. İlerlemek için gerekmez. Bu dosyada reklam ağı yoktur, 10 saniyelik "Deneme yayını" gösterilir. Mobil sürümde gerçek reklamı bağlamak için sayfaya `window.KizginReklam={goster(){return Promise}}` eklenir; reklam sonuna kadar izlendiyse `true` dönmelidir.

İlk 7 katın parça fiyatları ve ilk dört madenin değeri Motherload'dan (2004) gelir. Daha pahalı madenler, 8–12. seviyeler, fırın, hedefler ve alt katlar bizim ayarımızdır. Uçuş hızı, boştaki yakıt tüketimi, maden sıklığı ve rakip hasarları da tahmindir.

**Makine** `kaynak/makine.js` içindedir. Altı parçanın her seviyesi çizimde görünür: matkap ucu bakırdan kora 12 renk; gövde rengi, egzoz sayısı, depo boyu ve içindeki yakıt, pervane, sırttaki kasa ve içindeki madenler. Garajdaki büyük resim aynı koddur.

**Kasaba** `kaynak/kasaba.js` içindedir: ilan panosu, defter ve mühür (kayıt), köy tulumbası (yakıt), terazi (alım), kuzine (fırın), alet çantası (garaj), şeker makinesi (market).

| Dosya | İçerik |
|---|---|
| `index.html` | Oyunun birleşmiş hali. Elle düzenlenmez |
| `kaynak/` | Kurallar, ses, çizim, makine, kasaba, arayüz, yazı tipleri. `python3 kaynak/yap.py` ile `index.html` üretilir |
| `araclar/denge.js` | Botla denge ölçümü: `node araclar/denge.js 1 usta` ya da `orta` |
| `araclar/sina.js` | Fizik ve yol bulma sınaması: `node araclar/sina.js 30` |

Son ölçüm: durmadan oynayan `usta` bot 7,0 ve 8,1 saatte, oyalanan `orta` bot 8,5 ve 10,9 saatte bitirdi. Gerçek oyuncu ölçümü yoktur.

İlerleme yalnızca cihazda (`localStorage`, `kizgin-kostebek-2`) durur. Eski kayıtlar (`v:3`, `v:4`, `v:5`) olduğu gibi taşınır, altına yeni katlar eklenir (`genislet`); depolar, eserler ve madenciler kazılmamış yerlere konur (`sur6`); `v:2`'den para, parçalar ve eşyalar gelir. Dış istek ve satın alma yoktur.

Yazı tipleri: Paytone One ve Nunito, SIL Open Font License 1.1, dosyaya gömülüdür.
