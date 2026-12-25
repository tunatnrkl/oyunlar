# Hece Lokum

Tek dosyalık, internetsiz ve süresiz bir hece bulmacası. Üstünde hece yazan lokumu bir sütuna bırakırsın; yan yana ya da üst üste gelen heceler kelime olunca patlar.

**Açmak için:** `index.html` dosyasını tarayıcıda aç. Sütuna dokun ya da tıkla; klavyede 1–5 veya ok tuşları ve boşluk.

**Kurallar**

- Hecelerin sırası fark etmez: KA, LEM'in solunda da sağında da KALEM olur.
- Patlayan kelimenin üstündekiler düşer, yeni kelime oluşursa zincirleme patlar ve puan katlanır.
- Noktalar bitince (6 hamle, ileride 4) alttan yeni sıra gelir. Tepsi taşarsa el biter.
- "Sıradaki" kutusuna dokunmak eldeki lokumla yer değiştirir.
- Çay, dokunulan yeri eritir; tepsi taşarsa kendiliğinden kurtarır. Her ele bir çayla başlanır.
- Resimli 196 kelime kelime kutusunda birikir ve iki kat puan verir.

`index.html` elle düzenlenmez; parçalar `kaynak/` içindedir, `python3 kaynak/yap.py` birleştirir.

| Dosya | İçerik |
|---|---|
| `kaynak/sayfa.html` | Sayfa ve stil |
| `kaynak/oyun.js` | Kurallar, ses, çizim, arayüz |
| `kaynak/kelimeler.js` | Hecelerine ayrılmış kelimeler |
| `kaynak/font/` | Gömülen yazı tipleri |

İlerleme yalnızca cihazda (`localStorage`, `hecelokum1`) durur. Dış istek, reklam ve satın alma yoktur.

Yazı tipleri: Paytone One ve Figtree, SIL Open Font License 1.1, dosyaya gömülüdür.

Kelimeler şu listelerden süzüldü: [FrequencyWords](https://github.com/hermitdave/FrequencyWords) (içerik CC BY-SA 4.0), [Turkce-Kelime-Listesi](https://github.com/CanNuhlar/Turkce-Kelime-Listesi) ve [turkish-word-list](https://github.com/mertemin/turkish-word-list).
