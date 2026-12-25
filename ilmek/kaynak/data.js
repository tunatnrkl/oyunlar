// ===== VERİ: renkler, desenler, hediyeler, iğneler =====
const RENK=[
 {ad:'al',c:'#f0503f',d:'#9c2130',l:'#ff9a7a'},
 {ad:'çivit',c:'#4db2ea',d:'#1d5c97',l:'#a9e3ff'},
 {ad:'safran',c:'#f8c537',d:'#b0700f',l:'#ffeb9c'},
 {ad:'yeşil',c:'#5fca72',d:'#1f7a4a',l:'#b8f0a8'}];
const KREM='#f6e6c6', KOYU='#1a0c1e', AL='#b5273a', ALTIN='#ffe9a6';
const JOKER=4, DUZ=5; // altın güve her renge uyar; düz boncuk sıraya karışmaz

// Yarım desenler: son sütun eksen, sol yarı aynalanır. x ana, d koyu, l açık, w krem, k siyah
const SP={
 ugur:['...k...','....k..','....kkk','...kkkk','..xxxxk','.xxkkxk','kxxkkxk','.xxxxxk','kxxkxxk','.lxkkxk','k.xxkxk','..xxxxk','....xxx'],
 kelebek:['.....k.','ll....k','lxxl..k','xxxxl.k','xwwxxxk','xwwxxxk','.xxxxdk','..ddddk','.dxxxdk','.xwxxdk','.xxxd.k','..xx...','.......'],
 ari:['....k..','.....k.','.....kk','....kkk','www..xx','wwwwxxx','.wwwkkk','..wwxxx','....kkk','....xxx','....kkk','.....xx','......k'],
 yaprak:['......l','.....lx','....lxd','...lxxd','..lxxxd','k.xxdxd','.lxxxdd','k.xdxxd','..xxdxd','k..xxdd','....xxd','.....xd','......k'],
 bocek:['..k....','...k...','....kww','...kkkk','..xxxxk','k.xllxk','.xxllxk','kxxxxxk','.xddxxk','k.xddxk','..xxxxk','...xxxx','.......'],
 diken:['......w','.w....w','..w..dw','...dddd','....dxx','w..dxxk','.wddxkx','w..dxxk','....dxx','...dddd','..w..dw','.w....w','......w'],
 orumcek:['.k..k..','k..k...','k..k.kk','.kk.kkk','...kkwk','kk.kkkk','..kkxxk','kk.kxkx','..kkxxk','.k.kkkk','k.k.kkk','k..k...','.k..k..'],
 koza:['......w','.....ww','....wwx','...wwxx','...wxxw','..wwxwx','..wxxxw','..wwxwx','..wxxxw','...wxwx','...wwxw','....wwx','......w'],
 halka:['...xx','.xxll','.xlxx','xxxxx','xxxxx','xxxxd','.xxdd','.xxdx','...xx']
};
const DESEN=[
 {id:'goz',ad:'Göz',p:'ABA',m:1,i:'..x../.x.../x..xx/..xxw/x.xwk/..xxw/x..xx/.x.../..x..',s:'Kötü bakışı geri çevirir.'},
 {id:'kurt',ad:'Kurt İzi',p:'AAA',m:2,i:'x...x/xx..x/.xx.x/..xxx/xxxxw/..xxx/.xx.x/xx..x/x...x',s:'Sürüyü kurttan korur.'},
 {id:'cengel',ad:'Çengel',p:'AABB',m:2,i:'xxx../x.x../..x.x/xxxxx/...xw/xxxxx/..x.x/x.x../xxx..',s:'Uğursuzluğu tutup atar.'},
 {id:'akrep',ad:'Akrep',p:'ABBA',m:3,i:'xx..x/x..x./xx..x/.xxxx/...xw/.xxxx/xx..x/x..x./xx..x',s:'Akrep, akrebi görünce kaçar.'},
 {id:'yildiz',ad:'Yıldız',p:'ABCD',m:3,i:'....x/x..xx/.xxxx/.xxww/xxxwk/.xxww/.xxxx/x..xx/....x',s:'Dört renk, dört yön.'},
 {id:'suyolu',ad:'Su Yolu',p:'ABABA',m:4,i:'x...x/xx.xx/.xxx./w.x.w/ww.ww/.www./x.w.x/xx.xx/.xxx.',s:'Su akar, yolunu bulur.'},
 {id:'muska',ad:'Muska',p:'AABAA',m:4,i:'....x/...xx/..xxw/.xxww/xxwwx/.xxww/..xxw/...xx/....x',s:'Üçgenin içinde dua saklı.'},
 {id:'koc',ad:'Koçboynuzu',p:'ABCBA',m:5,i:'.xxx./xx.xx/x...x/x.x.x/xxx.x/....x/...xx/..xxw/.xxxx',s:'Güç ve bereket.'},
 {id:'bereket',ad:'Bereket',p:'AAABBB',m:6,i:'x...w/xx.ww/xxx.w/.xxxx/..xxw/.xxxx/xxx.w/xx.ww/x...w',s:'Ambarın dolu olsun.'},
 {id:'kus',ad:'Kuş',p:'ABCABC',m:6,i:'....x/...xw/x...x/xx.xx/xxxxx/.xxxw/..xxx/...x./..xx.',s:'Haber getirir. Çoğu iyi.'},
 {id:'pitrak',ad:'Pıtrak',p:'AAAAA',m:6,i:'x.x.x/.xxxx/xxxwx/.xwxx/xxxxw/.xwxx/xxxwx/.xxxx/x.x.x',s:'Dolu dolu, sımsıkı.'},
 {id:'sandik',ad:'Sandıklı',p:'AABBCC',m:8,i:'xxxxx/x.x.x/xxxxx/xw.ww/xwwwk/xw.ww/xxxxx/x.x.x/xxxxx',s:'Çeyiz sandığı, umut dolu.'},
 {id:'eli',ad:'Elibelinde',p:'ABCCBA',m:8,i:'...xx/...xw/x..xx/xx..x/.xxxx/..x.x/...xx/..xxx/.xxxx',s:'Elleri belinde, dünya ayağında.'},
 {id:'ejder',ad:'Ejder',p:null,len:18,m:10,i:'xx.../.xx.x/..xxx/x.xwx/xxxxx/x.xwx/..xxx/.xx.x/xx...',s:'Tek ipte 18 ilmek.',t:'Tek ipte 18 ilmek'},
 {id:'agac',ad:'Hayat Ağacı',p:null,pal:9,m:15,i:'....x/..x.x/...xx/x.x.x/.x.xx/..xxx/....x/....x/..xxx',s:'Baştan da aynı, sondan da.',t:'En az 9 ilmek, baştan sona simetrik'},
 {id:'sac',ad:'Saç Bağı',p:'AABBCCDD',m:20,i:'x.w.x/.x.x./w.x.w/.x.x./x.w.x/.x.x./w.x.w/.x.x./x.w.x',s:'Düğün günü örülür.'}];
const DI=Object.fromEntries(DESEN.map((d,i)=>[d.id,i]));
const AYNA=['goz','akrep','muska','koc','eli','agac'], CIFT=['cengel','bereket','sandik','sac'];

// n: en çok kaç kez, r: 0 sık 1 seyrek 2 nadir
const HEDIYE=[
 {id:'makara',ad:'Uzun Makara',r:0,n:4,a:'İpin %22 daha uzun.',i:'xxxxx/.xxxx/..www/..www/..www/..www/..www/.xxxx/xxxxx',c:2},
 {id:'parmak',ad:'Çevik Parmak',r:0,n:3,a:'İğne %12 daha hızlı.',i:'....w/....w/...ww/...ww/...ww/...ww/...w./...w./...ww',c:1},
 {id:'miknatis',ad:'Mıknatıs Taşı',r:0,n:3,a:'İğnen %35 daha geniş alandan böcek tutar.',i:'ww.../ww.../xx.../xx.../xx.../xxx../xxxxx/.xxxx/..xxx',c:0},
 {id:'k0',ad:'Al Kına',r:0,n:3,a:'Al böcekler +15 değer.',i:'....x/...xx/...xl/..xxl/.xxxx/.xxxx/.xxxx/..xxx/...xx',c:0},
 {id:'k1',ad:'Çivit Otu',r:0,n:3,a:'Çivit böcekler +15 değer.',i:'....x/...xx/...xl/..xxl/.xxxx/.xxxx/.xxxx/..xxx/...xx',c:1},
 {id:'k2',ad:'Safran Teli',r:0,n:3,a:'Safran böcekler +15 değer.',i:'....x/...xx/...xl/..xxl/.xxxx/.xxxx/.xxxx/..xxx/...xx',c:2},
 {id:'k3',ad:'Ceviz Yaprağı',r:0,n:3,a:'Yeşil böcekler +15 değer.',i:'....x/...xx/...xl/..xxl/.xxxx/.xxxx/.xxxx/..xxx/...xx',c:3},
 {id:'dugum',ad:'Sıkı Düğüm',r:0,n:3,a:'Dizideki her ilmek bir öncekinden +3 daha değerli.',i:'x...x/xx.xx/.xxx./..xxx/.xxww/..xxx/.xxx./xx.xx/x...x',c:3},
 {id:'sabir',ad:'Sabır Taşı',r:0,n:2,a:'Kumaşı kemirirken yakalanan böcek 2 kat daha değerli.',i:'...ww/..wxx/.wxxx/wxxxl/wxxll/wxxxl/.wxxx/..wxx/...ww',c:1},
 {id:'yama',ad:'Yama Bohçası',r:0,n:9,a:'Hemen iki delik kapanır.',i:'x.x.x/.xxxx/xxwxx/.xxwx/xxwxw/.xxwx/xxwxx/.xxxx/x.x.x',c:3,sart:g=>g.delik.length>0},
 {id:'kalin',ad:'Mumlu İplik',r:1,n:1,a:'Her dizide ilk kesiği savuşturur.',i:'....x/....l/...lx/...ww/...ww/...ww/...ww/...ww/..www',c:2},
 {id:'nazar',ad:'Nazar Boncuğu',r:1,n:2,a:'Her bantta açılacak ilk delik açılmaz.',i:'...xx/.xxxx/.xxww/xxwwl/xxwlk/xxwwl/.xxww/.xxxx/...xx',c:1},
 {id:'kurtdisi',ad:'Kurt Dişi',r:1,n:2,a:'Kurt İzi ve Pıtrak çarpanları +4.',i:'xxxxx/wwwxx/wwwxw/.ww.w/.ww../.ww../..w../..w../.....',c:0},
 {id:'ayna',ad:'Gümüş Ayna',r:1,n:2,a:'Simetrik desenlerin çarpanı +3 (Göz, Akrep, Muska…).',i:'...xx/..xww/.xwww/.xwwl/.xwll/..xww/...xx/....x/....x',c:1},
 {id:'cift',ad:'Çifte Kumru',r:1,n:2,a:'İkili desenlerin çarpanı +3 (Çengel, Bereket…).',i:'...../.xx../xxwx./.xxxx/.xxxx/..xxx/..x.x/.xx../.....',c:3},
 {id:'tig',ad:'Dantel Tığı',r:1,n:2,a:'Etrafını dolanarak tuttukların 2 kat değerli.',i:'...ww/....w/...ww/....w/....w/...xx/...xx/...xx/....x',c:0},
 {id:'yamaci',ad:'Yamacı Yüksüğü',r:1,n:1,a:'Deliğin etrafını bir kez dolanman yeter.',i:'...ww/..www/.wxwx/.wwxw/.wxwx/.wwxw/.wxwx/xxxxx/xxxxx',c:2},
 {id:'pamuk',ad:'Pamuk Uykusu',r:1,n:1,a:'8 ve üzeri ilmek çekince herkes 2 saniye donar.',i:'...ww/.wwww/wwwww/wwwww/.wwww/..xxx/...xx/....x/....x',c:3},
 {id:'kahve',ad:'Köpüklü Kahve',r:1,n:1,a:'İpin azalınca zaman yavaşlar.',i:'..w.w/...w./..w.w/...../xxxxx/xwwww/xxxxx/.xxxx/..xxx',c:0},
 {id:'ay',ad:'Ay Işığı',r:1,n:2,a:'Altın güveler iki kat sık gelir.',i:'...xx/.xxxx/.xx../xx.../xx.../xx.../.xx../.xxxx/...xx',c:2},
 {id:'gergin',ad:'Kasnak',r:1,n:2,a:'Gergin çekiş çarpanı +4 daha.',i:'...xx/.xx../.x.w./x.w.w/x..w./x.w.w/.x.w./.xx../...xx',c:2},
 {id:'devam',ad:'Kopmayan İp',r:1,n:1,a:'Çekince son böcek yeni dizinin ilk ilmeği olur.',i:'..x../.x.x./x...x/x...x/.x.x./..x../.x.x./x...x/x...x',c:3},
 {id:'boya',ad:'Boya Kazanı',r:2,n:1,a:'Etrafını dolandığın böcekler dizindeki son rengi alır.',i:'..l.l/...l./xxxxx/kllll/kkkkk/kkkkk/.kkkk/..kkk/.x.x.',c:0},
 {id:'ikiz',ad:'İkiz İlmek',r:2,n:1,a:'Dizdiğin her 5. böcek iki ilmek sayılır.',i:'.xx../xllx./xllx./.xx../..x../.xx../xllx./xllx./.xx..',c:1},
 {id:'zincir',ad:'Zincir Oya',r:2,n:1,a:'Arka arkaya desenli her çekiş +1 çarpan (en çok +6).',i:'..xx./.x..x/.x..x/..xx./..ww./.w..w/.w..w/..ww./..xx.',c:2},
 {id:'kivilcim',ad:'Kıvılcım İpi',r:2,n:1,a:'Gerilen ip, değdiği böcekleri de toplar.',i:'....l/..x.l/...lx/x.xlx/.llww/x.xlx/...lx/..x.l/....l',c:0}];
const HI=Object.fromEntries(HEDIYE.map(h=>[h.id,h]));

const IGNE=[
 {id:'celik',ad:'Çelik İğne',a:'Ninenin ilk iğnesi. Dengeli.',c:'#e8e6ef',k:'',f:()=>[1,1]},
 {id:'cuvaldiz',ad:'Çuvaldız',a:'Kocaman ama ağır. Yakınından geçtiğini tutar.',c:'#d9a066',k:'4. banda ulaş',f:s=>[s.enBant,4]},
 {id:'tig',ad:'Tığ',a:'Dolanınca böcekler son rengini alır. İp uzun, iğne dar.',c:'#f39ac0',k:'Dolanarak 40 böcek tut',f:s=>[s.dolanan,40]},
 {id:'gumus',ad:'Gümüş İğne',a:'Şimşek gibi. Kumaşın bir delik daha az dayanır.',c:'#aee9ff',k:'8 desen keşfet',f:s=>[s.desen.length,8]},
 {id:'kemik',ad:'Kemik İğne',a:'İp kısa, ama son böcek hep sende kalır.',c:'#f6e6c6',k:'Bir geceyi sabaha çıkar',f:s=>[s.enGece-1,1]},
 {id:'altin',ad:'Altın İğne',a:'İki hediyeyle başlar. Güveler daha aç.',c:'#ffd75e',k:'14 desen keşfet',f:s=>[s.desen.length,14]}];

const OLAY=[
 {id:'dolunay',ad:'Dolunay',a:'Altın güveler ışığa geliyor.',b:2},
 {id:'ikirenk',ad:'İki Renk',a:'Bu bantta yalnızca iki renk var.',b:2},
 {id:'dugun',ad:'Düğün Gecesi',a:'Herkes burada, kimse kumaşa dokunmuyor!',b:3},
 {id:'ruzgar',ad:'Poyraz',a:'Rüzgâr herkesi sürüklüyor.',b:3},
 {id:'tirtil',ad:'Tırtıl Göçü',a:'Tırtıllar hazır dizi taşır.',b:3},
 {id:'sis',ad:'Sis',a:'Uzağı seçmek zor. Puanlar 1,5 kat.',b:5},
 {id:'dikenli',ad:'Dikenli Tarla',a:'Her yer diken. Puanlar 1,5 kat.',b:5}];
const GECE=['','Sakin bir gece.','Güveler daha aç.','Dikenler çoğaldı.','Makaslar çift dolaşıyor.','Kumaş inceldi: bir delik daha az.'];

const NINE={
 bas:['Hadi bakalım, sabaha yetişsin.','Işığı yaktım, iğne sende.','Bu gece güve çok, gözünü aç.'],
 iyi:['Maşallah, ilmek gibi ilmek!','Elin alıştı senin.','Bunu komşuya göstereceğim.'],
 son0:['Olsun. Benim ilk kilimim de böyleydi.','Söküp yeniden başlarız.','İlk bant hep zordur.'],
 son1:['Fena değil. Biraz daha sabır.','Desenlerin oturmaya başlamış.','Güveler doydu, sen de dinlen. Ya da dinlenme.'],
 son2:['Bunu sandığın en üstüne koyuyorum.','Ustalar böyle dokurdu.','Gözüm yaşardı, tozdandır.'],
 zafer:['Güneş doğdu, kilim bitti. Ellerine sağlık.']};
