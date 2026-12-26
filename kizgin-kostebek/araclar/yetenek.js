// yeteneklerin kural sınaması
const K=require('../kaynak/kural.js');let kt=0;const ol=(a,c,e='')=>{if(!c)kt++;console.log(c?'✓':'✗',a,e)};
const kur=(sv,y=300)=>{const s=K.yeniKayit(5);Object.assign(s.sv,sv);s.yer=[];const o=new K.Oyun(s);o.r=()=>.5;for(let b=-9;b<=9;b++)for(let a=-9;a<=9;a++)o.koy(24+a,y+b,'#');o.koy(24,y,'.');s.px=24;s.py=y;s.can=o.v('govde');s.yakit=o.v('depo');s.derin=y;s.msj=99;s.ders.gaz=1;o.gazIzin=2;return o},git=(o,g,n)=>{for(let i=0;i<n*60;i++)o.adim(1/60,g)};
let o=kur({matkap:3});git(o,{x:1,y:0},3);const h1=o.kay;ol('ısınan uç',h1>1&&o.kazSure(300)<(o.kay=0,o.kazSure(300)),h1);
o=kur({matkap:6});o.koy(25,300,'G');git(o,{x:1,y:0},4);ol('7. seviye kayayı delemez',o.c(25,300)=='G');o=kur({matkap:7});o.koy(25,300,'G');git(o,{x:1,y:0},4);ol('kaya dişi',o.c(25,300)=='.');
o=kur({matkap:11});let n=0;git(o,{x:0,y:1},.5);ol('çift vuruş',o.ol.filter(e=>e.ad=='kir').length>=2);
o=kur({govde:3});o.hasar(8,'dusme');ol('yaylı palet',Math.abs(o.v('govde')-o.s.can-4)<.01);
o=kur({govde:7});o.hasar(50,'lav');const c=o.s.can;o.hasar(50,'lav');ol('kalkan bir kez',c==260&&o.s.can==210);
o=kur({govde:11});o.t=1;o.kalkT=99;o.hasar(9999,'gaz');ol('son nefes',o.s.mod=='oyun'&&o.s.py==0);
o=kur({motor:2});for(let i=1;i<6;i++)o.koy(24,300+i,'.');git(o,{x:1,y:-.0001},.6);ol('3. seviye havada kazamaz',o.c(25,300)=='#');o=kur({motor:3});for(let i=1;i<30;i++)o.koy(24,300+i,'.');git(o,{x:1,y:0},.6);ol('havada kazı',[0,1,2,3,4,5].some(i=>o.kaz||o.c(25,300+i)=='.'));
o=kur({motor:7});git(o,{x:0,y:-1},2.5);ol('tavan delen',o.s.py<299&&o.c(24,299)=='.',o.s.py.toFixed(1));o=kur({motor:6});git(o,{x:0,y:-1},2.5);ol('7. seviye tavanı delemez',o.c(24,299)=='#');
o=kur({motor:11});for(let i=1;i<20;i++)o.koy(24,300-i,'.');git(o,{x:0,y:-1},.5);ol('tüy motor',o.s.yakit>9.95,o.s.yakit);
o=kur({depo:3});o.s.yakit=10;o.koy(24,301,'d');o.kir(24,301);ol('damıtıcı',o.s.yakit>10);o=kur({depo:7});o.s.yakit=.001;git(o,{x:0,y:0},.2);ol('gizli hazne',o.s.yakit>15&&o.s.mod=='oyun');
o=kur({sogutucu:7});o.koy(24,301,'L');o.kir(24,301);ol('lav banyosu',o.s.can==o.v('govde')&&o.adet>0);o=kur({sogutucu:11});o.s.yakit=1;o.koy(24,301,'Z');o.kir(24,301);ol('gaz yutan',o.s.can==o.v('govde')&&o.s.yakit>1);
o=kur({ambar:3});o.s.yuk={a:40};o.koy(24,301,'g');o.kir(24,301);ol('elek',o.s.yuk.g==1&&o.s.yuk.a==39);
o=kur({ambar:7});o.koy(25,301,'g');o.koy(26,301,'g');git(o,{x:0,y:1},1.3);ol('mıknatıs bir kare',o.c(25,301)=='.'&&o.c(26,301)=='g');o=kur({ambar:11});o.koy(25,301,'g');o.koy(26,301,'g');git(o,{x:0,y:1},1.3);ol('dev mıknatıs iki kare',o.c(26,301)=='.');
o=kur({motor:7},2);o.koy(24,1,'#');git(o,{x:0,y:-1},2);ol('yüzeye alttan çıkar',o.s.py<1,o.s.py.toFixed(1));o=kur({motor:7},2);o.s.px=34;o.koy(34,2,'.');git(o,{x:0,y:-1},2);ol('dükkân tabanı delinmez',o.c(34,1)=='X');console.log('kusur',kt)
