# AUDIT LOG: Boncuk

Ölçüm: `node boncuk/olcum.js 100` (acemi, orta, usta). Botlar his ölçemez; "bir el daha" isteği gerçek oyuncuyla ölçülmedi.

## Tanımlar (her turda aynı)
- **Tür:** sıra tabanlı, sonsuz zincir bulmacası
- **Hamle:** hangi diziyi hangi araya sokacağı
- **Tur:** bir el (acemi yaklaşık 2, usta yaklaşık 8 dakika)
- **Baskı:** dolan ip ve patlatılmayı bekleyen iç içe desen
- **Patlama:** tek hamlenin zincirle ipi boşaltması
- **Kayıp:** hiçbir dizinin sığmaması

## Tur 1 (2026-12-26)

Sıralama, zayıftan güçlüye: 1 Open loop, 2 Self-blame, 3 Flow, 4 Clutch, 5 Anticipation, 6 Agency, 7 Reward prediction error, 8 Relief-problem, 9 Juice, 10 Combo, 11 Self-made tension, 12 Zero friction. İlk üçü sayılara, gerisi sayılar ve yoruma dayanır.

| Teknik | Deneme | Sonuç (acemi / orta / usta) | Karar |
|---|---|---|---|
| Self-blame | Eski: "İp doldu" yazısı | Hatası gösterilen kayıp %0 | - |
| Self-blame | Tek hamlelik kaçan fırsat | %5 / %23 / %23 | Elendi: kapsam düşük, ortada ek yaşam -0,5 hamle |
| Self-blame | **İki hamlelik kaçan fırsat, halkada tekrar** | %93 / %76 / %41; o hamle oynansaydı +5,9 / +7,8 / +10,5 hamle | **Tutuldu** |
| Self-blame | `hata.fark` 4, 5, 6 | Doğruluk aynı, kapsam %79 / %69 / %48'e düşüyor (acemi) | Elendi, 3 kaldı |
| Flow | A1, A2: yalnızca sertleştirme | Acemi eli 59'dan 36 / 44 hamleye, nefeste doluluk hâlâ artıyor | Elendi |
| Flow | B1, B2: kapasite 17 / 19 | Sıkış-nefes farkı değişmedi | Elendi |
| Flow | C1, C2, C4, C5: 3 renkli nefes, başka oranlar | Fark daha küçük ya da el daha kısa | Elendi |
| Flow | **C3: 3 renkli nefes, uzun dizili sıkış** | Aşağıdaki tablo | **Tutuldu** |
| Open loop | A: kendi eski puanların | Yakın hedefli süre %31 / %18 / %10 | Elendi |
| Open loop | B2: 1-2-5 basamak | %49 / %38 / %23 | Elendi |
| Open loop | **B: 1-1,5-2-3-5-7 basamak, araya rekor girer** | Eski %2 / %1 / %1, yeni %66 / %55 / %38 (tek başına, eski dalgayla %59 / %48 / %38) | **Tutuldu** |

| Flow ölçüsü | Eski | C3 |
|---|---|---|
| Sıkış ile nefes arasındaki doluluk eğimi farkı | 0,24 / 0,43 / 0,34 | 0,46 / 0,91 / 0,91 |
| İpin ilk %60 doluşu (hamle) | 39 / 57 / 15 | 27 / 42 / 12 |
| Sönük süre (ip %35'ten boş) | %39 / %47 / %41 | %29 / %41 / %38 |
| El uzunluğu (hamle) | 59 / 104 / 183 | 46 / 86 / 176 |

**Bedel:** Acemide dar andan sonra 10 hamle daha yaşama %20'den %13'e indi. Nefes evresi acemide doluluğu yavaşlatıyor ama düşürmüyor (+0,16).

**Sıradaki en zayıf halka:** Clutch. Kıl payı ödülü sıradan bir patlamanın ancak 1,00 / 1,12 / 1,35 katı; acemi dar andan nadiren çıkıyor. Ardından Anticipation: orta ve ustada sürenin %37'sinde desen hazır, tetik bekleniyor, ama ekran bu umudu hiç göstermiyor.
