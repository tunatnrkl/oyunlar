# Kızgın Köstebek

Tek dosyalık, internetsiz bir kazı oyunu. Mekaniği Motherload'u (2004) izler; ad, çizim, ses, söz ve hikâye bize aittir.

**Açmak için:** `index.html` dosyasını tarayıcıda aç. Parmağını koyduğun yerde joystick çıkar, sen bırakana kadar yeri değişmez: yukarı uçar, aşağı ve yana kazar; parmağı çekince ya da joystick ortaya dönünce makine hemen düşer. Joystick ortaya yaklaştıkça yavaşlar, ortada durur; kazı yalnızca sonuna kadar itilince başlar (`araclar/kol.js`). Kayıt, yakıt ve yeraltı depoları, önünde çıkan düğmeye ya da binanın kendisine basınca çalışır; alım, fırın, garaj ve market önünde durunca açılır. Klavye: oklar ya da WASD, E istasyon düğmesi, F yedek yakıt, R tamir, X dinamit, C büyük patlayıcı, V yıldız bombası, Q ışınlayıcı, M güvenli ışınlayıcı, H harita, J defter.

**Döngü:** kaz, yakıt bitmeden yüzeye uç, madeni pişir ya da sat, makineyi büyüt, daha derine in.

| Kural | Yer (`kaynak/kural.js`) |
|---|---|
| 12 kat, 1316 kare (yaklaşık 5.000 m), 48 kare genişlik | `KSIN`, `KATAD`, `BOY` |
| 15 maden (30'dan 96.000'e), 4 hazine | `MADEN`, `HAZINE` |
| 6 parça, 12'şer seviye; ilk 6 seviye para, 7. seviyeden sonra yalnızca malzeme ister | `PARCA`, `FY`, `ISTEK`, `istek` |
| 8 eşya | `ESYA` |
| Yüzeyde 6 bina: kayıt, yakıt, alım, fırın, garaj, market | `BINA`, `binaBak`, `bas` |
| Fırın: tek maden külçe olur (1,35 kat), iki çeşit maden takı olur (1,8 kat); kazarken ve oyun kapalıyken de pişer; 6 fırın seviyesi | `TARIF`, `FIRIN`, `secenek`, `firinKoy`, `donusSure` |
| Madenci seviyesi 1–50, beşin katlarında kalıcı ustalık | `sevXp`, `USTALIK` |
| Her katta 3 hedef; üçü bitince satışlar kalıcı %1 artar. Hedef, katına inilmeden tamamlanmaz | `HEDEF`, `HODUL`, `hedBak`, `pay` |
| Kazarken para gelmez, seri yoktur. İlk bulunan madenin adı ve tane fiyatı yazar; ambar düğmesi yükün değerini, üstteki halkanın yeşili yükle birlikte sıradaki parçaya ne kadar kaldığını gösterir. Yük parçaya yettiği anda bir kez kutlanır | `yukSat`, `yeter` |
| Alım tezgâhı: önünde durunca açılır, her madenin adedi, tane fiyatı ve toplamı yazar. Satış yalnızca basınca: sandığa basınca o maden, büyük düğmeyle hepsi. Ambar boşken fiyat tahtası durur | `sat`, `satilik` |
| Her katın bir kuralı vardır | `KATK` |
| Her katta gizli odada bir eser; yaklaşınca halka ve bip hızlanır. Eser makineye boya açar, on ikisi altın yapar. Ölünce kaybolmaz | `ESER`, `sinyal`, `BOYA` |
| 8 kayıp madenci: yüzeye çıkarılınca kasabaya yerleşir, kalıcı bir iyilik yapar; evleri 4 kez büyür | `KURT`, `dost`, `iyi` |
| 12 kasaba yapısı (4 bin – 12 milyon), her biri kalıcı bir kolaylık | `YAPI` |
| Her katta iki gizli yer: kamp, çökük maden, bozuk makine ya da göl; ayrıca vagon, baca, iskelet, notlar ve ıvır zıvır | `YER_K`, `YER_AD`, `dunya` |
| 6 uyuyan bekçi: yenilen her biri ninninin bir dizesini verir, altı dize dipteki kapıyı açar | `BEKCI`, `bekciKoy`, `kapT` |
| Yeraltı deposu 1000, 2000, 3000 ve 4000 metrede: onarılır, tankı varille doldurulur, yük asansörle yüzeye gider; satış, onarım ve kayıt yoktur. Açılan depoya yüzeyden "İn" düğmesiyle bedava inilir | `DEPO`, `depoIs`, `asansorIn` |
| Her katta iki sandık (içindeki üç şeyden biri seçilir) ve bir zengin damar | `odalar`, `sandikAl` |
| Isı çubuğu: radyatörün sınırına yaklaşınca çalıştıkça dolar, durunca ya da yukarı çıkınca boşalır. Yarıdan sonra kazı en çok %35 yavaşlar, dolunca gövde erir; ekran saniyedeki can kaybını yazar. İlk sınır 182 m. Dövüşte dolmaz | `ISI_Y`, `isiAdim`, `isiZor`, `isiH` |
| Soğuk su cebi: içine girince çubuk boşalır, 20 saniye ısınmazsın. Her 28 karede bir, 200. kareye kadar 16 karede bir | `serpi` (harf O) |
| Ağır madenler: demir–platin 1, titan–yıldıztaşı 2, gerisi 3 yer kaplar. Yeraltında ambar düğmesinden istenen maden bırakılır; elek yer başına en ucuzu atar | `MYER`, `hacim`, `sigar`, `birak` |
| Gerçekçi görünüm: Kaya, duvar, lav, sert kaya ve madenleri piksel piksel üretip ışıklandırır; `kabart` öteki çizimlere kabartma ve kir verir, `isikli` kıpırdayanları (makine, bekçi, köylü) aynı ışıktan geçirir. Renkler altı haneli yazılır (`kar` kısa kodu okuyamaz). | `kaynak/doku.js` |
| Fosil müzesi: üç iskelet, beşer kemik (0–4., 5–8., 9–12. kat). Tamamlanan iskelet köy açıkken kalıcı güç verir: %10 hızlı kazı, %30 yavaş ısınma, %15 geniş ambar | `FOSIL`, `fosTam` (harf F), `kaynak/muze.js` |
| Yardımcı köylüler: 6 takastan sonra gelir, malzemeyle bir kez tutulur, hep çalışır | `YARD`, `yardimlar`, `yardimAl` |
| Kayıp madenciler 5. kattan başlar; makinede tek kişilik yer vardır, ikincisi yerinde bekler | `KURT`, `yolcu` |
| Düşme hasarı, yük ağırlığı, aşağı itince dalış | `fizik`, `agir`, `hiz` |
| Kaya yalnızca patlatılır; lav ve gaz yakar, radyatör azaltır | `KAYA_Y`, `LAV_Y`, `GAZ_Y`, `lavH`, `gazH` |
| Deprem: çalışılan katın yarısı boşalınca (en az 7 dakika arayla) ya da 22 dakikadan sonra şansla, dükkândan çıkarken olur. Kuyular ve dönüş yolu kalır, eski yan galeriler çöküp yeni madenle dolar, haritada parlayan zengin bir damar açılır | `dukkandanCik`, `bitik`, `tazele`, `gocuk`, `damarKoy` |
| Kolay sürüş: yukarı basılı tutunca tavana dayanan makine en yakın açıklığa kayar, çıkış görünmüyorsa kazılmış tünellerden yüzeye giden yolu izler (7. seviye motordan sonra yukarı kazar); aşağı basılı tutunca çukura ortalanır, dökme zeminden kazılabilir yere kayar; düşerken yana itince tünel ağzına tutunur; çapraz itişte takılmaz | `acikYan`, `eveTut`, `asagiYan`, `fizik` |
| Yüzeyde yana sürerken çukurun üstünden geçer; ilk hızlı düşüş önceden uyarılır; yüzeye iniş zarar vermez; düz yukarı uçtukça hız birikir | `fizik`, `ruzBak` |
| Kayıt yalnızca basınca. Yeni parça ya da 8 dakikalık oyun birikince defterin yanında ünlem çıkar | `emek` |
| 7. katın dibinde Dayı (2000 ve 3500 can), yenilince kapı açılır; en dipte yerin kalbi (üç aşama, 4000'er can) | `dovus`, `devVur`, `kapiAc` |
| Bitince aynı ocakta devam edilir ya da yeni tura geçilir | `yeniTur` |
| Yakıt ya da can biterse patlar, son kayda dönülür; yükün yarısı enkazda kalır | `ol2`, `enkazBirak` |
| Gaz bölgesine girerken oyun durur, gazın götüreceği can yazılır; çantadaki tamir robotu yetiyorsa "Onar" önerilir | `gazTehlike`, `gazSor` |
| Yakıt çubuğundaki çizgi, yüzeye dönmeye yetecek yakıttır | `donus` |

**Reklam:** kendiliğinden hiç açılmaz. Yakıt, alım ve fırının yanında küçük bir düğmedir; basınca önce sorulur. Armağanları: yakıt 5 dakika 1,5 kat gider, o satış %25 fazla olur, fırındakiler hemen pişer. Kullanılınca düğme 15 dakika görünmez. İlerlemek için gerekmez. Bu dosyada reklam ağı yoktur, 10 saniyelik "Deneme yayını" gösterilir. Mobil sürümde gerçek reklamı bağlamak için sayfaya `window.KizginReklam={goster(){return Promise}}` eklenir; reklam sonuna kadar izlendiyse `true` dönmelidir.

Maden değerleri ve parça fiyatları süreye göre bizim ayarımızdır. Daha pahalı madenler, 8–12. seviyeler, fırın, hedefler ve alt katlar bizim ayarımızdır. Uçuş hızı, boştaki yakıt tüketimi, maden sıklığı ve rakip hasarları da tahmindir.

**Makine** `kaynak/makine.js` içindedir. Altı parçanın her seviyesi çizimde görünür: matkap ucu bakırdan kora 12 renk; gövde rengi, egzoz sayısı, depo boyu ve içindeki yakıt, pervane, sırttaki kasa ve içindeki madenler. Garajdaki büyük resim aynı koddur.

**Kasaba** `kaynak/kasaba.js` içindedir: defter ve mühür (kayıt), köy tulumbası (yakıt), terazi (alım), kuzine (fırın), alet çantası (garaj), şeker makinesi (market).

| Dosya | İçerik |
|---|---|
| `index.html` | Oyunun birleşmiş hali. Elle düzenlenmez |
| `kaynak/` | Kurallar, ses, çizim, yeraltı yerleri, makine, kasaba, arayüz, yazı tipleri. `python3 kaynak/yap.py` ile `index.html` üretilir |
| `araclar/denge.js` | Botla denge ölçümü: `node araclar/denge.js 1 usta` ya da `orta` |
| `araclar/sina.js` | Fizik ve yol bulma sınaması: `node araclar/sina.js 30` |
| `araclar/tavan.js`, `asagi.js`, `yandan.js` | Sürüş takılması var mı: tavan köşesi, çukur kenarı, tünel ağzı |
| `araclar/ucus.js` | Parmağın açısı ile makinenin havada gittiği açı aynı mı, gerçek dokunuşla |
| `araclar/hedef.js` | Titreyen, geciken sahte parmak havada hedefe ve tek karelik tünele kaç saniyede varıyor, kaç yanlış kare kazıyor |
| `araclar/birak.js` | Parmak kalkınca makine kaç kare daha gidiyor, her motorla |
| `araclar/basis.js` | Düğmeye basarken parmak kayarsa da tam bir kez basılıyor mu |
| `araclar/tasi.js` | Kayıt taşıma, bozuk kodu geri çevirme, telefona kurma ve internetsiz açılış |
| `araclar/savur.js` | Çok sert savurmalarda konum sağlam kalıyor mu, bozuk kayıt onarılıyor mu |
| `araclar/dugme.js` | Her ekrandaki her düğmeye parmak ulaşıyor mu, üç ekran boyutunda |
| `araclar/dokunma.js`, `arayuz.js`, `kare.js` | Dokunma ve arayüz sınamaları (eski kayıtlar dahil), kare süresi |
| `araclar/yetenek.js`, `bekci.js` | Yetenek kuralları ve bekçilerin yenilebilirliği |
| `araclar/alim.js`, `mantar.js` | Satış kuralları ve fiyatlar; dev mantarın her düşüşte zıplatması |
| `araclar/deprem.js` | Depremden sonra depolardan yüzeye yol kalıyor mu: `node araclar/deprem.js KAYIT_KLASÖRÜ` |
| `GUNLUK.md` | Geliştirme günlüğü: her turda sıkan şeyler, yapılanlar, ölçümler |

**Son ölçüm (29 Aralık 2026, kaynakçı 95.000 paraya indikten sonra):** rahat oynayan 8 bot ortalama 10,1 saatte (9,3–11,1) bitirdi. Durmadan oynayan 2 bot 6,2 ve 6,3 saatte bitirdi; önceki ayarda 8 bot ortalaması 7,0 saatti. Rahat botta yeni bir şey görmeden geçen en uzun süre 37 dakika.

Tarayıcı isteyen denetimlerden önce bu klasörde `python3 -m http.server 8765` çalıştırılır.

İlerleme yalnızca cihazda (`localStorage`, `kizgin-kostebek-2`) durur. Eski kayıtlar (`v:3`, `v:4`, `v:5`) olduğu gibi taşınır, altına yeni katlar eklenir (`genislet`); depolar, eserler ve madenciler kazılmamış yerlere konur (`sur6`); `v:2`'den para, parçalar ve eşyalar gelir. Dış istek ve satın alma yoktur.

Yazı tipleri: Paytone One ve Nunito, SIL Open Font License 1.1, dosyaya gömülüdür.

## Kayıt taşıma, kurulum ve canlılar

- `kaynak/tasi.js`: Mola'daki "Kaydı taşı". Kayıt sıkıştırılıp `KOSTEBEK1:` ile başlayan koda çevrilir (yaklaşık 28 bin karakter); kopyalanır ya da dosyaya yazılır. Gelen kod önce açılıp denenir, bozuksa oyuna dokunmaz.
- `kaynak/kur/`: telefona kurma. Kod `index.html` içindedir ama yalnızca github.io adresinde devreye girer. Simgeler, tanım dosyası ve `sw.js` hem bu klasöre hem `docs/kizgin-kostebek/` içine yazılır, çünkü Pages ikisinden de yayın yapabilir. Oyun bu dosyalar olmadan da tek başına çalışır.
- `kenarS` (`kaynak/doku.js`): tünel kenarı, yandaki kayanın dokusunu sürdürür; ek yeri görünmez.
- `kaynak/canlilar.js`: yeraltındaki zararsız canlılar. Yalnızca çizimdir, kurala ve kayda dokunmaz.
