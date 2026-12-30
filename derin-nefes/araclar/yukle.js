// Oyunun mantık dosyalarını Node içinde açar (ekran ve ses yok).
const fs = require('fs'), path = require('path'); const K = path.join(__dirname, '..', 'kaynak');
const s = ['1-veri.js', '2-dunya.js', '3-kol.js', '4-oyun.js'].map(f => fs.readFileSync(path.join(K, f), 'utf8')).join('\n');
module.exports = new Function(s + '\nreturn {GW,GH,SON_DIP,BOLGE,bolgeNo,DEGERLI,URUN,MALZEME,AD,FIYAT,KG,DONANIM,DN,BINA,BN,MARKET,ISTASYON_F,FOSIL,DALGIC,BEKCI,bedel,TAS_SEV,dunyaKur,yogAt,uzaklik,Kol,Oyun,onar,bosKayit,rastgele,M,para,rampaY}')();
