// Alım tezgâhı: fiyatlar doğru mu, tek ve toplu satış, parça satışı, ayrılan maden, reklam payı, "yükün yetiyor" anı, seri kalmadı mı
const K=require('../kaynak/kural.js');let k=0;const ol=(a,x,e='')=>{if(!x)k++;console.log((x?'✓ ':'✗ ')+a+' '+e)};
const MF=Object.fromEntries(Object.entries(require('../kaynak/kural.js').MADEN).map(([k,m])=>[k,m.d]));
const yeni=ek=>{const o=new K.Oyun(K.yeniKayit());Object.assign(o.s,{mod:'oyun',msj:99,para:0},ek);return o};
{const o=yeni({yuk:{a:3,c:2},ust:{a:1}});const r=o.sat('a');ol('tek maden satışı',o.s.para==4*MF.a&&o.s.yuk.c==2&&!o.s.yuk.a&&!o.s.ust.a&&r.top==4*MF.a);o.sat();ol('hepsini sat',o.s.para==4*MF.a+2*MF.c&&!o.satDeger);ol('boşken satış yok',o.sat().top==0&&o.s.para==4*MF.a+2*MF.c)}
{const o=yeni({yuk:{a:10,c:10}});o.s.rek.x=1;o.sat('a');ol('tek satış reklam payını harcamaz',o.s.rek.x==1&&o.s.para==10*MF.a);o.sat();ol('toplu satış %25 fazla',o.s.para==10*MF.a+Math.floor(10*MF.c*1.25)&&!o.s.rek.x)}
{const o=yeni({yuk:{},para:700});o.s.sv.ambar=5;o.s.px=24;o.s.py=20;for(let i=0;i<8;i++){o.koy(24,21,'a');o.kir(24,21)}const n=o.ol.filter(e=>e.ad=='yetti').length;ol('yükün yetiyor bir kez',n==1);ol('kazmak para vermez, seri yok',o.s.para==700&&o.seri===undefined)}
{const o=yeni({yuk:{a:5}});o.s.px=20;o.s.py=0;o.yer=true;for(let i=0;i<60;i++)o.adim(1/60,{x:0,y:0});ol('durunca açılır, kendiliğinden satmaz',o.ol.some(e=>e.ad=='bina'&&e.k=='alim')&&o.s.para==0&&o.adet==5)}
{const o=yeni({yuk:{a:2},urun:{kolye:3,yuzuk:1}});const d=o.urunDeger('kolye');o.sat();ol('hepsini sat parçaları satmaz',o.s.urun.kolye==3&&o.s.urun.yuzuk==1&&o.s.para==2*MF.a);ol('parça satışı adetle',o.urunSat('kolye',2)&&o.s.para==2*MF.a+2*d&&o.s.urun.kolye==1);ol('olandan çok parça satılmaz',!(o.urunSat('kolye',9)&&o.s.para>60+3*d)&&(o.s.urun.kolye||0)>=0);const p=o.s.para;ol('olmayan parça satılmaz',!o.urunSat('vazo',1)&&o.s.para==p);
 const h=Object.entries(K.URUN.kolye.y).reduce((t,[c,n])=>t+o.deger(c)*n,0);ol('parça, madeninden çok eder',d>h,d+' > '+h)}
console.log('kusur',k);process.exit(k?1:0);
