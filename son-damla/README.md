# Son Damla

Tek parmakla, dikey ekranda oynanan sonsuz bir zincirleme patlatma oyunu. `index.html` tek başına, internetsiz çalışır.

**Oynanış:** Basılı tut, parmağını kaydır: damlan kaçar, diğer damlalar peşine takılır. Kalabalık yanındayken basınç dolar. Parmağını kaldır: patlarsın, yakındakiler birbirini tutuşturur. Sana bir damla değerse el biter.

| Kural | Ayar (`CONFIG`) |
|---|---|
| Basınç yakındaki damla sayısıyla hızlı dolar; patlama alanı basınçla büyür | `basinc` |
| Zincirdeki her damla tutuşturma menzilini biraz uzatır | `zincir` |
| Puan zincirin karesiyle büyür; 8+ zincirler çarpanı artırır, küçüğü sıfırlar | `puan.seri*` |
| Damla dibindeyken bırakmak (kıl payı) puanı ikiye katlar | `puan.kilPayi*` |
| Çubuk sıradaki hedefi gösterir: 100, 200, 500, 1.000... ya da daha yakınsa rekor | `puan.ilkHedef`, `puan.hedefBasamak` |
| Son anda zaman kısa süre yavaşlar | `kurtulus` |
| 13 saniye sıkışma, 5 saniye nefes; her dalga öncekinden kalabalık | `dalga` |

Tüm ayarlar `index.html` içindeki tek `CONFIG` bloğundadır. Kurallar aynı dosyada `<script id="cekirdek">` içindedir; botlar da onu oynar:

```bash
node son-damla/araclar/denge.js 100
```

**Ölçüm (100 el, ortanca):**

| Bot | Puan | El süresi |
|---|---|---|
| Rastgele | 0 | 3 sn |
| Aceleci (dolar dolmaz bırakır) | 9.131 | 150 sn |
| İyi (kalabalığı bekler) | 74.648 | 180 sn |

İyi bot, ellerin tamamında ilk 30 saniyede 12 ve üstü zincir kurdu. Botlar insan değildir: gerçek oyuncu, telefon ve ses denemesi yapılmadı.

Yalnızca rekor, en büyük zincir ve ses tercihi cihazda durur (`sondamla-1`). Reklam, satın alma, seri cezası, hatırlatma yoktur.

Yazı tipi: Unbounded, SIL Open Font License 1.1, dosyaya gömülüdür.
