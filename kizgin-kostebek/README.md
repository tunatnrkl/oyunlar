# Kızgın Köstebek

Tek dosyalık, internetsiz bir kazı oyunu. Köstebek suratlı makineyle karanlık yeraltına inilir, maden toplanır, satılır, makine güçlenir.

**Asıl fikir: ısı hem düşman hem fırın.** Derine indikçe ısı artar. Isınan ambarda yan yana duran madenler birbirine kaynar: iki aynısı külçe, bazı farklı ikililer gizli alaşım olur. Isı dolarsa makine patlar.

**Açmak için:** `index.html` dosyasını tarayıcıda aç. Parmağı ya da fareyi basılı tut veya ok tuşlarını kullan. Boşluk yukarı çeker, Q buz, R sonar, M ses, P mola.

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
| Dipteki dev uyanınca yeni ocak | %12 sıcak, %25 değerli | `yeniOcak`, `OCAKLAR` |

| Dosya | İçerik |
|---|---|
| `index.html` | Oyunun birleşmiş hali. Elle düzenlenmez |
| `kaynak/` | Kurallar, ses, çizim, arayüz, yazı tipleri. `python3 kaynak/yap.py` ile `index.html` üretilir |
| `araclar/denge.js` | Botla denge ölçümü: `node araclar/denge.js 1` (düşünen), `node araclar/denge.js 1 rasgele` |

Son ölçüm: düşünen bot ocağı 34–41 dakikada bitirdi, inişler çoğunlukla 40–80 saniye sürdü.

İlerleme yalnızca cihazda (`localStorage`, `kizgin-kostebek-1`) durur. Dış istek, reklam ve satın alma yoktur.

Yazı tipleri: Paytone One ve Nunito, SIL Open Font License 1.1, dosyaya gömülüdür.
