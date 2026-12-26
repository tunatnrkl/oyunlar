# Boncuk

Tek dosyalık, internetsiz, sonsuz bir telefon oyunu. İpe boncuk dizileri sokarsın; aynı renkten 3 boncuk yan yana gelince patlar. Kapanan iki uç aynı renkse zincir sürer.

**Açmak için:** `index.html` dosyasını tarayıcıda aç. Alttaki üç diziden birini halkadaki bir araya sürükle; dizi seçip araya dokunmak da olur.

**Derinlik nerede:** İpte iç içe simetri kurarsan (`sarı mavi kırmızı kırmızı mavi sarı`), ortaya koyacağın tek kırmızı hepsini patlatır. Kurdukça ip dolar, yani baskıyı oyuncu kendi biriktirir.

| Durum | Sonuç |
|---|---|
| Zincirin her katı | O katın boncukları kat sayısıyla çarpılır (1, 2, 3...) |
| Art arda patlatma | Seri çarpanı, en çok 8. Üç patlamasız hamlede biter; noktalar kalan hakkı gösterir |
| İpi tamamen boşaltmak | Seriyle çarpılan ek puan |
| Yer yokken patlatıp kurtulmak | Kıl payı ödülü. Ekran yalnızca çıkış olduğunu söyler, yerini göstermez |
| Hiçbir dizi sığmaz, patlatmaz | El biter. Son 12 hamlede kaçan en büyük patlama halkada tekrar oynar |
| Puan basamağı geçilir | Çubuk sıradaki hedefe döner; rekor araya giriyorsa hedef rekordur |

Nişan alırken yalnızca ilk patlama ışır; zincirin devamı oyuncunun hesabı ya da sürprizidir. Dizilerin dağıtımı yalnızca hamle sayısına bakar; puana, rekora ya da sıkışmaya göre değişmez.

Bütün ayarlar `index.html` içindeki `CONFIG` bloğundadır.

**Denge testi:** `node boncuk/test.js 100`. Kuralları denetler, üç botla 100'er el oynar. İyi bot ellerin %95'inde ilk 30 saniyede büyük patlama (3 zincir ya da 8 boncuk) yapmazsa veya rastgeleyi 5 kat geçemezse `KALDI` der. Süre, hamle başına 2,5 saniye varsayımıyla hesaplanır.

| Bot | Ortanca puan | Ortanca süre | İlk 30 sn büyük patlama |
|---|---|---|---|
| Rastgele | 1.992 | 1,2 dk | 41/100 |
| Acemi (yalnız ilk patlamayı görür) | 4.153 | 2,1 dk | 93/100 |
| İyi (simetri kurar, bir hamle ileri bakar) | 29.418 | 8,2 dk | 100/100 |

**Denetim:** `node boncuk/olcum.js 100` 12 oyun hissi tekniğinin sayılarını üç botla ölçer. Denenen ve elenen her şey `AUDIT_LOG.md` içindedir.

Rekor ve yarım kalan el yalnızca cihazda durur (`boncuk-1`, `localStorage` ve yedeği IndexedDB). Dış istek, reklam ve satın alma yoktur.
