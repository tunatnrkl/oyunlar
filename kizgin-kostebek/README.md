# Kızgın Köstebek

Tek dosyalık, internetsiz bir kazı oyunu. Köstebek suratlı makineyle karanlık yeraltına inilir, maden toplanır, satılır, makine güçlenir.

**Asıl fikir: ısı hem düşman hem fırın.** Derine indikçe ısı artar. Isınan ambarda yan yana duran madenler birbirine kaynar: iki aynısı külçe, bazı farklı ikililer gizli alaşım olur. Isı dolarsa makine patlar.

**Açmak için:** `index.html` dosyasını tarayıcıda aç. Gitmek istediğin yere dokun, makine yolu bulup kazar. Sürükleyince elle sürülür; ok tuşları da çalışır. Mola ekranından ekrana yön tuşları açılır. Boşluk yukarı çeker, Q buz, R sonar, F dinamit, M ses, P mola.

| Kural | Değer | Yer (`kaynak/kural.js`) |
|---|---|---|
| Kaynama / kor eşiği | 40 / 72 (100 üzerinden) | `ILIK`, `KOR` |
| Külçe / heykel | 3 / 10 kat değer | `SAN` |
| Kor ısıda dönüş | Satışa +%25 | `sat` |
| Patlama | En değerli yük kalır, gerisi yanar; para gitmez | `patla` |
| Isınma, kat başına | 1,6 kat | `ortam` (`donusIsi` ile aynı tabanı kullanmalı) |
| Kayanın sertliği, kat başına | 1,66 kat, son katta yavaşlar | `sure` |
| Alaşımlar (18), her biri kalıcı +%2 satış | | `CEVHER`, `TARIF` |
| Sandıktan 3 parçadan 1'i (16 çeşit) | | `PARCA` |
| Her 5 inişte sarsıntı, eski katlarda yeni damar | | `sarsinti` |
| Gizli yerler: tüccar, eski ocak, enkaz, kristal çan | 10 hücreden sezilir, ne olduğu söylenmez | `ODALAR`, `odaAc`, `izBul` |
| Dokunulan yere yol: istenmeyen madenden, gazdan, lavdan kaçınır; görülmeyen hücreyi toprak sayar | | `yolBul`, `rotaYon` |
| Dinamit (en çok 5), 7 buluntu, telsiz mesajları | | `dinamitle`, `BULUNTU`, `TELSIZ` |
| Dipteki dev uyanınca yeni ocak | %12 sıcak, %25 değerli | `yeniOcak`, `OCAKLAR` |

| Dosya | İçerik |
|---|---|
| `index.html` | Oyunun birleşmiş hali. Elle düzenlenmez |
| `kaynak/` | Kurallar, ses, çizim, arayüz, yazı tipleri. `python3 kaynak/yap.py` ile `index.html` üretilir |
| `araclar/denge.js` | Botla denge ölçümü: `node araclar/denge.js 1` (düşünen), `node araclar/denge.js 1 rasgele` |

Son ölçüm: düşünen bot ocağı 27–40 dakikada, rastgele oynayan 147 dakikada bitirdi. İlk alaşım 20–29 saniyede geliyor. Araç, kata göre olaysız geçen süreyi de yazar.

İlerleme yalnızca cihazda (`localStorage`, `kizgin-kostebek-1`) durur. Dış istek, reklam ve satın alma yoktur.

Yazı tipleri: Paytone One ve Nunito, SIL Open Font License 1.1, dosyaya gömülüdür.
