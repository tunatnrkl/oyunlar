# Kor Zincir

Tek dosyalık, internetsiz bir Bitcoin madenciliği idle oyunu. Gerçek para, reklam ve satın alma yoktur.

**Oynanış:** Makineler kendi kendine ısınır. Kızaranları tek çizgide bağlayıp bırakırsın; hepsi sat ödeyip soğur, ısı son makinede **kor** olur.

| Durum | Sonuç | Sabit (`kaynak/kural.js`, `CONFIG`) |
|---|---|---|
| Zincir | Toplam ısı değeri × uzunluk × korun katı | `deger` |
| Kordan geçen 3+ zincir | Kor son makineye taşınır, katı 1 artar, daha hızlı ısınır | `korZincir`, `korHiz` |
| Kora dokunuş | Çevresini kat² ile öder, yanıkları onarır, kat sıfırlanır | `patlaDeger`, `yaricap` |
| Mavi elmas | Belirsiz ek değer; zincir ve katla çarpılır | `sansOran`, `sansOdul` |
| Blok dolar | Ödül ve kısa serinlik; sonraki blok daha sıcaktır | `blokIlk`, `isinmaArtis`, `serin` |
| Hazır makine azalır | Soğuklar hızlanır, boş bekleme olmaz | `azHazir`, `bosHiz` |
| Ekranda 3 yanık | Tur biter, son yanan gösterilir | `yanikSinir` |

Vazgeçmek için geri sürükle ya da tek makineden dışarı kaydırıp bırak.

**Idle katmanı:** Tesis her saniye, oyun kapalıyken de (en çok 8 saat) sat kazar. Tur puanı tesisin katıyla cüzdana yazılır. Tesis tahtayı kolaylaştırmaz; rekor yalnızca beceriyi ölçer.

**Bilerek yapılmayanlar:** Bildirim, giriş serisi, kaçırma cezası ve sahte "az kaldı" yoktur. Elmasın değeri ve kayıp nedeni gerçektir.

| Dosya | İçerik |
|---|---|
| `index.html` | Oyunun tamamı. Elle düzenlenmez |
| `kaynak/` | Kurallar, ses, çizim, arayüz, yazı tipi. `python3 kaynak/yap.py` ile birleşir |
| `araclar/denge.js` | Bot ölçümü: `node araclar/denge.js 100` |

**Son ölçüm (100'er tur, ortanca)**

| | Acemi | Temkinli usta (koru ×3'te patlatır) | Usta |
|---|---|---|---|
| Süre | 65 sn | 122 sn | 129 sn |
| Puan | 11.269 | 74.455 | 189.937 |
| İlk 30 sn'de büyük patlama (patlama ya da 6+ zincir) | %98 | %100 | %100 |
| 100 turdaki en uzun ödülsüz boşluk | 3,4 sn | 7,9 sn | 8,3 sn |

İlerleme yalnızca cihazda (`localStorage`, `kor-zincir-1`) durur. Yazı tipi: Barlow Condensed, SIL Open Font License 1.1, dosyaya gömülüdür.
