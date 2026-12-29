# Derin Nefes

Solukburnu'ndan dalan bir dalgıcın hikâyesi. Dal, topla, havan bitmeden çık, sat, güçlen, daha derine in. Telefonda dik ve yatay oynanır, internetsiz çalışır: `index.html` dosyasını açmak yeter.

## Dosya düzeni

`index.html` elle düzenlenmez. `kaynak/` değiştirilir, `python3 yap.py` çalıştırılır.

| Dosya | İçinde |
|---|---|
| `kaynak/1-veri.js` | Bölgeler, fiyatlar, tarifler, bekçiler, yazılar. Denge buradan ayarlanır |
| `kaynak/2-dunya.js` | Dünyayı kuran kod (72 × 660 m, hep aynı dünya) ve yol bulma |
| `kaynak/3-kol.js` | Görünmez kol: parmağın titremesini süzer |
| `kaynak/4-oyun.js` | Kurallar: yüzme, hava, basınç, soğuk, satış, bekçiler. Ekrandan bağımsızdır |
| `kaynak/5-cizim.js`, `6-sahne.js` | Çizim |
| `kaynak/7-ses.js` | Kodla üretilen sesler |
| `kaynak/8-arayuz.js`, `sayfa.html` | Göstergeler, dükkânlar, harita, günlük |
| `kaynak/9-basla.js` | Açılış, kayıt, dokunma |
| `kaynak/resim/`, `kaynak/yazi/` | Görseller (`araclar/resim/` içindeki Blender betikleriyle üretildi) ve yazı tipleri (OFL) |

## Bozulmaması gereken kurallar

- 7. donanım seviyesinden sonra para değil, yalnızca malzeme istenir.
- Hava dolumu, kayıt ve satış yalnızca basınca çalışır. Dükkânda "Çık" düğmesi yoktur, yürüyünce kapanır.
- Her tehlike ilk karşılaşmadan önce sayısıyla anlatılır (`TEHLIKE`). Can değerini değiştiren, yazısını da kontrol etsin.
- Süreli iş, seri, sandık, günlük ödül, enerji ve kendiliğinden açılan reklam yoktur.

## Kayıt

`localStorage` anahtarları: `derin-nefes-1` (çan), `derin-nefes-1-yedek`, `derin-nefes-1-devam` (kapanınca kaldığın yer), `derin-nefes-ayar`. Eksik ya da saçma alanlar açılışta onarılır. Yeni alan eklenince varsayılan değeri de eklenmeli.

## Reklam

Yalnızca satıştaki düğmeyle açılır. Şu an gerçek reklam yoktur, 5 saniyelik bir yer tutucu vardır. Reklam ağı bağlamak için sayfaya `window.reklamGoster = bitince => …` eklenir. `bitince()` çağrılınca %25 fazla para verilir.

## Denemeler (`araclar/`)

Tarayıcı isteyenlerden önce: `export NODE_PATH=$(npm root -g)`

| Komut | Ne dener |
|---|---|
| `bash araclar/toplu.sh 170` | 4 bot oyunu baştan sona oynar, süreyi ve boşlukları yazar |
| `node araclar/parmak.js` | Titreyen, geç kalan sahte parmak; dar ağızlar; savurma |
| `node araclar/yol-testi.js` | Dünyada takılınan yer var mı |
| `node araclar/dokunus.js tur` (ya da `dugme`, `kayit`) | Gerçek dokunuşla ilk tur, bütün düğmeler, kayıt onarımı |
| `node araclar/dukkanlar.js <klasör> 320 568` | Dükkân ekranları; taşan yazı ve küçük düğme |
| `node araclar/bolgeler.js <klasör>`, `bekciler.js` | Bölge ve bekçi görüntüleri |
| `node araclar/hiz.js` | Kare başına işlemci süresi (ekran kartı hariç) |
