// Botla denge ölçümü: node araclar/denge.js [oyun sayısı] [usta|orta] [en çok saat] [tohum]
// usta: durmadan ve iyi oynar. orta: daha çok oyalanır, ambarı dolmadan döner, fırını yarı yarıya kullanır
// ILK=dakika: yalnızca ilk dakikaların olay çizgisi. IZ=1: ara durum. CIZGI=1: bütün yenilikler zamanıyla
const K=require('../kaynak/kural.js');const N=+process.argv[2]||1,TIP=process.argv[3]||'usta',ILK=+process.env.ILK||0,SAAT=ILK?ILK/60:+process.argv[4]||16,TOH=process.argv[5],{EN,BOY,MADEN,isMaden,PARCA}=K,ORTA=TIP!='usta',ACEMI=TIP=='acemi';
// tohum verilince ölçüm tekrarlanabilir olur
if(TOH){let a=+TOH>>>0;Math.random=()=>{a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
const YAVAS=ACEMI?2:ORTA?1.4:1.15,MOLA=ORTA?40:24,YERINDE=[...'RYNIBKDVCW'];
function hedef(o,mak){const s=o.s,X=o.cx,Y=o.cy;let en=null,ep=0;for(let b=-4;b<=4;b++)for(let a=-4;a<=4;a++){const x=X+a,y=Y+b;if(y<1||y>mak||!o.gor(x,y)||b<0&&a==0)continue;const c=o.c(x,y);let v=isMaden(c)?MADEN[c].d:K.HAZINE[c]?K.HAZINE[c].d*3:c=='S'?1e6:YERINDE.includes(c)?1e7:0;if(isMaden(c)&&o.ist&&o.ist==c)v=Math.max(v*6,o.enAz);if(!v||o.yasak.has(y*EN+x))continue;if(isMaden(c)&&v<o.enAz)continue;v/=(Math.abs(a)+Math.abs(b)*1.2+.6);if(v>ep){ep=v;en=[x,y]}}return en}
// haritada en yakın görülmemiş yer: gerçek oyuncu gibi kazılmış galeride dolanmaz
function kesif(o,mak,es,yas){const G=o.s.G,gorm=(x,y)=>{let n=0;for(let b=-2;b<=2;b++)for(let a=-3;a<=3;a++){const X=x+a,Y=y+b;if(X>0&&X<EN-1&&Y>0&&Y<=mak&&!G[Y*EN+X]&&!yas.has(Y*EN+X))n++}return n};if(es&&es[1]>=o.cy-2&&gorm(...es)>14&&Math.hypot(es[0]-o.cx,es[1]-o.cy)>1.5)return es;let en=null,ep=-9;for(let y=mak-2;y>Math.max(20,mak-170,o.cy-2);y-=3)for(let x=4;x<EN-4;x+=3){const n=gorm(x,y);if(n<18)continue;const p=n/35-(Math.abs(x-o.cx)+Math.abs(y-o.cy)*1.3)/45-(mak-y)/260;if(p>ep){ep=p;en=[x,y]}}return en}
// kayda değer olay: oyuncunun durup baktığı şeyler
const DEGER=new Set('hazine eser sandik madenci kurtuldu telsiz hedef yapi evBuyudu depoAc deprem devGeldi kapi yer not ivir dize iskelet vagon bayram cam isik baca ayrildi ALDI kat seviye rekor'.split(' '));
function oyna(no){const o=new K.Oyun(K.yeniKayit(TOH?+TOH+no:undefined)),s=o.s;o.sorma=1;let t=0,inis=0,sure=[],ned={},kayit=JSON.stringify(s),kaz=[],sevT={},cz=[],ilkler={},sonKat=0;o.yasak=new Set();const dt=1/22;
 const yaz=(ad,e='')=>{cz.push([t,ad,e]);if(ILK)console.log((t/60).toFixed(1).padStart(5),ad,e,'y'+s.derin,'para '+Math.round(s.para))};
 const topla=()=>{for(let i=0;i<4;i++)o.firinAl(i)};
 while(t<SAAT*3600){topla();if(o.ayir)o.ayir();while(o.adet&&s.firin.y.filter(Boolean).length<o.firGoz){const q=o.secenek().filter(q=>q.deger-q.ham>o.yukDeger*.03)[0];if(!q||ORTA&&Math.random()<.5||!o.firinKoy(q.t,q.id))break}
  if(s.sandik)o.sandikAl(0);
  if(o.adet||o.satDeger)o.sat();if(!s.yakit&&!s.para)s.para=5;o.yakitAl();
  const hz=s.sv.govde>=(s.yendi?10:6)&&s.sv.sogutucu>=(s.yendi?10:4)&&s.sv.motor>4;let sav=0;o.ist=null;
  if(!s.yendi&&hz&&(s.para>330000||s.esya.buyuk>19)){sav=1;while(s.esya.tamir<10&&o.esyaAl('tamir'));while(s.esya.buyuk<32&&o.esyaAl('buyuk'));}
  if(s.yendi&&hz&&(s.para>5e6||s.esya.yildiz>19)&&s.sv.govde>10){sav=2;while(s.esya.tamir<30&&o.esyaAl('tamir'));while(s.esya.yildiz<24&&o.esyaAl('yildiz'));}
  if(!sav)for(;;){const L=Object.keys(PARCA).filter(k=>s.sv[k]+1<PARCA[k].v.length&&!(k=='sogutucu'&&s.derin<140)).map(k=>[o.fiyat(k),k,()=>o.al(k)]);if(K.FIRIN.f[s.firin.l+1])L.push([K.FIRIN.f[s.firin.l+1],'firin',()=>o.firinBuyut()]);if(K.YAPI[s.koy]&&(s.koy<8||s.para>K.YAPI[s.koy].f*1.5))L.push([K.YAPI[s.koy].f*1.01,'yapi',()=>o.yapiKur()]);for(const n of s.kurt)if(o.evF(n))L.push([o.evF(n)*1.01,'ev',()=>o.evBuyut(n)]);L.sort((a,b)=>a[0]-b[0]);
   // madeni eksik olanı atlar, eksik madeni arar
   const eks=u=>{const m=PARCA[u[1]]&&o.malz(u[1]);return m&&m.v<m.n?m.c:null};const u=L.find(u=>!eks(u)),e0=L.find(u=>eks(u)&&s.para>=u[0]*.6);if(e0)o.ist=eks(e0);
   if(!u||s.para-u[0]<30+o.v('depo')||e0&&e0[0]*3<u[0])break;u[2]();yaz('ALDI',u[1]+(PARCA[u[1]]?s.sv[u[1]]:''));const l=u[1]=='firin'?'f'+s.firin.l:PARCA[u[1]]?s.sv[u[1]]:u[1]+'';if(!sevT[l])sevT[l]=(t/3600).toFixed(1)}
  if(s.derin>400)while(s.esya.tamir<4&&s.para>60000&&o.esyaAl('tamir'));
  o.yakitAl();o.tamirAl();s.sure=t;/* oyunun saati insan hızına göre işler */if(o.dukkandanCik())ned.deprem=(ned.deprem||0)+1;t+=MOLA;for(const f of s.firin.y)if(f)f.kal=Math.max(0,f.kal-MOLA);const ele=()=>{for(const e of o.ol){if(e.ad=='patladi'){ned[e.ned]=(ned[e.ned]||0)+1;if(e.ned=='gaz')o.kork=Math.min(o.v('govde')*.4,(o.kork||0)+o.v('govde')*.08);if(e.ned=='yakit')o.yPay=Math.min(3,(o.yPay||1.35)+.25)}
    if(ILK&&e.ad=='maden'&&!ilkler.maden){ilkler.maden=1;yaz('ilk maden',e.c)}
    if(DEGER.has(e.ad))yaz(e.ad,e.ad=='yer'?e.t:e.ad=='kat'?e.k:e.i??e.n??'')}o.ol=[];const kt=K.katOf(Math.max(1,s.derin));if(kt!=sonKat){sonKat=kt;yaz('kat',kt+1)}};ele();if(!o.caresiz)kayit=JSON.stringify(s);
  inis++;const b0=t;s.px=K.BAS_X;s.py=0;o.rota=null;o.kaz=null;let kx=0,ky=0,tk=0,don=false,dene={},sonA=0,sonT=t;
  let dmN=0;let mak=Math.min(K.ISI_Y[s.sv.sogutucu]+8,BOY-4);while(mak>380&&o.gazH(mak)>o.v('govde')*.8-(o.kork||0))mak-=10;if(!s.yendi&&!sav)mak=Math.min(mak,K.ODA_Y-3);else if(!s.kalp&&!sav)mak=Math.min(mak,K.KALP_Y-3);if(o.ist&&!sav)mak=Math.min(mak,Math.max(60,MADEN[o.ist].m+190));if(sav)mak=BOY-4;if(ACEMI)mak=Math.min(mak,s.derin+45);
  // bekçi: dayanacak hâldeyse haritadaki notaya gider, yorulunca matkapla vurur
  const BQ=!sav&&s.yer.filter(q=>q.t=='bekci'&&!s.nin[q.b]&&q.y+4<mak&&K.KSIN[q.k]<=s.derin&&o.v('matkap')>=K.BEKCI[q.b].ref*.75&&s.can>=K.BEKCI[q.b].z*4.5&&(s.sv.sogutucu>10||s.can>=o.gazH(q.y)*1.4+K.BEKCI[q.b].z*2)&&(o.bkB?.[q.b]||0)<t).sort((a,b)=>a.b-b.b)[0];
  {const di=K.DEPO.reduce((a,D,i)=>s.dpo[i].ac&&D.y<=(BQ?BQ.y:mak)-4?i:a,-1);if(di>=0&&o.asansorIn(di)){t+=3;globalThis.AS=(globalThis.AS||0)+1}}
  // depolar: parası yetince onarır, sonra ambar dolunca yükü oradan yollar ve kazmaya devam eder
  let dep=-1,yol=0,kes=null,dpT=0,kesN=0,kesY='';const yas=new Set();if(!sav&&!ACEMI)dep=K.DEPO.findIndex((D,i)=>!s.dpo[i].ac&&D.y<=mak-6&&D.y<=s.derin&&s.para>D.f*1.15);
  // en iyi iki üç madeni kovalar
  const ys=K.HAM.split('').filter(k=>MADEN[k].m+30<=mak),iyi=MADEN[ys[ys.length-1]||'a'].d;let yon=1;
  while(s.mod=='oyun'){o.enAz=s.py>mak*.8?iyi*.18:iyi*.4;if(s.derin<60)o.enAz=0;if(s.sandik)o.sandikAl(0);
   const eve=()=>o.git(o.adet?20:15,0);
   if(dep>=0&&!don&&!s.dev){const D=K.DEPO[dep];if(o.depoda==dep){if(!s.dpo[dep].ac)o.depoIs('ac')&&yaz('depoAc',dep);if(o.adet)o.depoIs('yolla');o.depoIs('al');while(o.depoIs('varil'));o.depoIs('al');yol++;dpT=0;dep=-1;o.rota=null;t+=4;sonT=t;continue}
    if(!o.rota&&!o.kaz){o.git(K.DEPO_X,D.y);dpT+=150}if(++dpT>3000){dep=-1;yol=9}if(s.yakit<o.donus*(o.yPay||1.35)+.4||s.can<o.v('govde')*.35){dep=-1;don=true;eve()}o.adim(dt);t+=dt*YAVAS;ele();continue}
   if(!don&&!sav&&!s.dev&&yol<3&&o.adet>=o.v('ambar')){const i=s.dpo.findIndex((d,i)=>d.ac&&Math.abs(K.DEPO[i].y-s.py)<110&&s.yakit>Math.max(o.donus*2,o.v('depo')*.35));if(i>=0){dep=i;o.rota=null;continue}}
   // çevre boşaldıysa oyalanmaz: yükü varsa döner, yoksa biraz yukarıda arar
   if((t-b0>960&&!s.dev||t-b0>1500&&s.dev?.tip!=2)&&!don&&!sav){don=true;eve()}
   if(o.adet!=sonA){sonA=o.adet;sonT=t}else if(t-sonT>75&&!don&&!sav&&!s.dev&&s.py>mak-30){sonT=t;if(o.adet>o.v('ambar')*.35&&!o.ist||o.adet>o.v('ambar')*.7){don=true;eve()}else mak=Math.max(40,mak-14)}
   if(!don&&(o.adet>=o.v('ambar')*(ORTA?.8:1)||s.yakit<o.donus*(o.yPay||1.35)+.4||s.can<o.v('govde')*.35&&s.py>90&&!s.dev)){don=true;eve()}
   if(sav==1&&s.yendi&&!s.dev&&!s.kalp&&!don&&mak>=BOY-4){don=true;eve()}/* Kor yenildi: kaydetmek için döner */
   if(!don&&!sav&&!s.dev&&o.bosD===(s.dep||0)&&!hedef(o,mak)){don=true;eve()}/* telsiz: burası bitti, yüzeye çık */
   if(don&&!o.rota&&!o.kaz&&s.py>0)eve();if(don&&s.py<=0&&!o.rota)break;
   if(!s.dev&&s.py>370&&s.can<Math.min(o.v('govde')*.8,o.gazH(mak)*1.15))o.kullan('tamir');
   if((s.dev?.tip==3||s.dev&&s.dev.tip!=2&&!s.esya.buyuk&&s.py>500)&&!don){const d=s.dev,OX=d.ox??d.x,dx=d.x-s.px,h=d.haz,g={x:0,y:0};if(!don)o.rota=null;if(!don&&s.can<(K.BEKCI[d.b]?.z||45)*1.3&&!o.kullan('tamir')){(o.bkB??={})[d.b]=t+2400;don=true;g.x=s.px<OX?-1:1;eve();t+=2}else if(d.yor>.15){g.x=Math.sign(dx);if(d.y<s.py-1)g.y=-1}else if(h&&h.ad=='dalga'&&h.t<.35||h&&h.ad=='lazer'&&h.t<.4||o.ates.some(f=>f.yer?Math.abs(f.x-s.px)<2.5:!f.tas&&Math.hypot(f.x-s.px,f.y-s.py)<2.4))g.y=Math.random()<.85?-1:0;else if(h&&h.ad=='tas'&&h.x.some(x=>Math.abs(x-s.px)<1.2))g.x=s.px>OX?-1:1;else if(Math.abs(dx)<4&&Math.abs(s.px-OX)<6)g.x=-Math.sign(dx);o.adim(dt,g);t+=dt*YAVAS;ele();if(d.b!=null&&s.nin[d.b])yaz('bekci',d.b);continue}
   if(BQ&&!don&&!o.rota&&!o.kaz&&!s.nin[BQ.b]&&(o.bkB?.[BQ.b]||0)<t){if(Math.abs(s.px-BQ.x)<8&&Math.abs(s.py-BQ.y)<3.5)o.git(BQ.x+(s.px<BQ.x?-3:3),BQ.y+2);else o.git(BQ.x-7,BQ.y+2);o.bkD=(o.bkD||0)+1;if(o.bkD>400){o.bkD=0;(o.bkB??={})[BQ.b]=t+1200}if(!o.rota)o.git(o.cx+(Math.random()<.5?-2:2),Math.min(mak,o.cy+3))}
   if(s.dev&&s.dev.tip!=3&&!don&&s.py>500&&s.dev.yor>.15&&Math.hypot(s.dev.x-s.px,s.dev.y-s.py)<7&&s.can>o.v('govde')*.3){o.rota=null;o.adim(dt,{x:Math.sign(s.dev.x-s.px),y:s.dev.y<s.py-1?-1:0});t+=dt*YAVAS;ele();continue}
   if(s.dev&&!don&&s.py>500){const d=s.dev,B=d.tip==2?'yildiz':'buyuk',u=Math.hypot(d.x-s.px,d.y-s.py);if(s.can<o.v('govde')*.55)o.kullan('tamir');if(!s.esya[B]||s.can<o.v('govde')*.25&&!s.esya.tamir){don=true;eve()}else if(u<4&&t>(o.bb||0)){o.bb=t+.8;o.kullan(B)}else if(u>4&&!o.rota)o.git(Math.round(d.x+(s.px>d.x?3:-3)),Math.round(d.y))}
   else if(!don&&!o.rota&&!o.kaz&&(o.cx==kx&&o.cy==ky?++tk:(kx=o.cx,ky=o.cy,tk=0))>3){ // sıkıştı: birkaç kare öteden dolanır
     if(tk>30){don=true;eve()}else{o.git(o.cx+Math.floor(Math.random()*13)-6,Math.min(mak,o.cy+Math.floor(Math.random()*7)-4));o.adim(dt);t+=.4}}
   else if(!don&&!o.rota&&!o.kaz){const h=sav?null:hedef(o,mak);if(h){o.git(...h);const i=h[1]*EN+h[0];dene[i]=(dene[i]||0)+1;if(dene[i]>2)o.yasak.add(i)}
     else if(!sav&&s.derin>60&&o.cy>mak-172&&(kes=s.dmr&&dmN<40&&s.dmr.y<=mak&&++dmN&&!yas.has(s.dmr.y*EN+s.dmr.x)&&(s.dmr.y>=o.cy-6||o.cy<s.derin-60)?[s.dmr.x,s.dmr.y]:kesif(o,mak,kes,yas))){const dx=kes[0]-o.cx,dy=kes[1]-o.cy,u=Math.max(1,Math.hypot(dx,dy)/6);let gx=Math.round(o.cx+dx/u),gy=Math.min(mak,Math.round(o.cy+dy/u));for(let i=0;i<4&&o.sert(gx,gy);i++)gx+=i%2?-i-1:i+1;const kA=kes.join();if(o.kesA!=kA){o.kesA=kA;o.kesB=t}if(++kesN>6||o.sert(gx,gy)||t-o.kesB>45){kesN=0;o.G2=1;for(let b=-2;b<=2;b++)for(let a=-3;a<=3;a++)yas.add((kes[1]+b)*EN+kes[0]+a);kes=null}else o.git(gx,gy);if(o.cx+','+o.cy!=kesY){kesY=o.cx+','+o.cy;kesN=0}}
     else if(!sav&&s.derin>60&&o.cy>mak-172&&o.adet>o.v('ambar')*.2){don=true;eve()}
     else if(o.cy<mak-3){const b=o.sert(o.cx,o.cy+1);
       // açık tünelden hızla iner
       let y=o.cy;while(y<mak-4&&o.gor(o.cx,y+1)&&o.c(o.cx,y+1)=='.')y++;if(sav&&!s.yendi&&o.cy>=K.ODA_Y-2)o.git(o.cx,o.cy+2);else if(sav==2&&o.cy<K.ODA_Y&&o.cy>K.ODA_Y-9)o.git(24,K.ODA_A+1);else {if(o.cx<5)yon=1;if(o.cx>EN-6)yon=-1;o.git(o.cx+(b?yon:0),b?o.cy:Math.max(y,o.cy+3))}}
     else{if(o.cx<5)yon=1;if(o.cx>EN-6)yon=-1;if(o.sert(o.cx+yon,o.cy))o.git(o.cx+yon*2,o.cy+(Math.random()<.5?-2:1));else o.git(o.cx+yon*3,o.cy+(Math.random()<.2?-1:0))}}
   o.adim(dt);t+=dt*YAVAS;ele();
   if(t-b0>2400){ned.takildi=(ned.takildi||0)+1;don=true;s.px=K.BAS_X;s.py=0;o.kaz=o.rota=null;break}}
  if(s.mod=='oyun'&&o.yPay)o.yPay=Math.max(1.35,o.yPay*.93);sure.push(t-b0);if(s.mod=='son'){topla();break}
  if(s.mod=='bitti'){const y=JSON.parse(kayit);for(const k in s)delete s[k];Object.assign(s,y);s.mod='oyun';o.kaz=o.rota=null;o.sonAc=-1;t+=15}
  if(inis%8==0&&process.env.IZ)console.log(no,(t/3600).toFixed(1),'y'+s.derin,'m'+mak,Math.round(s.para/1000)+'k',Object.values(s.sv).join(),'f'+s.firin.l,'sev'+s.sev,'ist'+o.ist,'koy'+s.koy,JSON.stringify(ned));if(inis%8==0)kaz.push((t/3600).toFixed(1)+'sa y'+s.derin+' m'+mak)}
 // kayda değer olay sıklığı ve en uzun boşluk; "yeni": ilk kez olan şeyler
 let son=0,uz=0,uzT=0;for(const[z]of cz){if(z-son>uz){uz=z-son;uzT=z}son=z}const gor=new Set,yeni=cz.filter(([z,a,e])=>{if('seviye hedef deprem telsiz ayrildi ivir'.includes(a)&&a!='hedef')return false;const k=a=='hazine'||a=='sandik'||a=='yer'&&!e?a:a+e;if(gor.has(k))return false;gor.add(k);return true});let ys=0,yb=0,yT=0;const L=[];for(const[z,a,e]of yeni){if(z-ys>1200)L.push((ys/3600).toFixed(1)+'-'+(z/3600).toFixed(1));if(z-ys>yb){yb=z-ys;yT=z}ys=z}
 if(process.env.CIZGI)console.log(yeni.map(([z,a,e])=>(z/60|0)+' '+a+' '+e).join(' | '));
 const sy={};for(const[,a]of cz)sy[a]=(sy[a]||0)+1;const q=[...sure].sort((a,b)=>a-b);return`#${no} ${TIP} ${s.mod=='son'?'BİTTİ':'kaldı'} ${(t/3600).toFixed(2)} saat, iniş ${inis}, iniş orta/uzun ${(q[q.length>>1]/60).toFixed(1)}/${(q[q.length*.9|0]/60).toFixed(1)} dk, ${JSON.stringify(ned)}, sev ${s.sev}, para ${Math.round(s.para/1e6)}M, hedef ${Object.keys(s.hed).length}/36, eser ${Object.keys(s.eser).length}, kurt ${s.kurt.length}, koy ${s.koy}, ev ${s.ev}, seri ${s.rk.seri}, parça ${s.say.parca}\n  olay ${cz.length}, ortalama ${(t/60/cz.length).toFixed(2)} dk, en uzun olaysız ${(uz/60).toFixed(1)} dk (${(uzT/3600).toFixed(1)}sa), yenilik ${yeni.length}, en uzun yeniliksiz ${(yb/60).toFixed(0)} dk (${(yT/3600).toFixed(1)}sa) 20dk üstü: ${L.join(', ')}\n  ${JSON.stringify(sevT)}\n  ${JSON.stringify(sy)}\n  ${kaz.join(' | ')}`}
if(require.main===module)for(let i=0;i<N;i++)console.log(oyna(i+1));
