// Botla denge ölçümü: node araclar/denge.js [oyun sayısı] [usta|orta] [en çok saat]
// usta: durmadan ve iyi oynar. orta: daha çok oyalanır, ambarı dolmadan döner, fırını yarı yarıya kullanır
const K=require('../kaynak/kural.js');const N=+process.argv[2]||1,TIP=process.argv[3]||'usta',SAAT=+process.argv[4]||14,{EN,BOY,MADEN,isMaden,PARCA}=K,ORTA=TIP=='orta';
const YAVAS=ORTA?1.4:1.15,MOLA=ORTA?40:24;
function hedef(o,mak){const s=o.s,X=o.cx,Y=o.cy;let en=null,ep=0;for(let b=-4;b<=4;b++)for(let a=-4;a<=4;a++){const x=X+a,y=Y+b;if(y<1||y>mak||!o.gor(x,y)||b<0&&a==0)continue;const c=o.c(x,y);let v=isMaden(c)?MADEN[c].d:K.HAZINE[c]?K.HAZINE[c].d*3:c=='R'||c=='Y'?1e7:0;if(!v||o.yasak.has(y*EN+x))continue;if(!K.HAZINE[c]&&v<o.enAz)continue;v/=(Math.abs(a)+Math.abs(b)*1.2+.6);if(v>ep){ep=v;en=[x,y]}}return en}
function oyna(no){const o=new K.Oyun(K.yeniKayit()),s=o.s;o.sorma=1;let t=0,al=[],inis=0,sure=[],ned={},kayit=JSON.stringify(s),olay=[],kaz=[],sevT={};o.yasak=new Set();const dt=1/22;
 const topla=()=>{for(let i=0;i<4;i++)o.firinAl(i)};
 while(t<SAAT*3600){topla();while(o.adet&&s.firin.y.filter(Boolean).length<o.firGoz){const q=o.secenek().filter(q=>q.deger-q.ham>o.yukDeger*.03)[0];if(!q||ORTA&&Math.random()<.5||!o.firinKoy(q.t,q.id))break}
  o.sipBak();if(s.sip.sec==null){const i=s.sip.L.map((q,i)=>[(s.yuk[q.c]||0)/q.n+(ORTA?Math.random():0),i]).sort((a,b)=>b[0]-a[0])[0];o.sipSec(i[1])}for(let i=0;i<3&&o.teslim();i++)o.sipSec(1);
  if(s.sandik)o.sandikAl(0);
  if(o.adet)o.sat();if(!s.yakit&&!s.para)s.para=5;o.yakitAl();
  const hz=s.sv.govde>=(s.yendi?10:6)&&s.sv.sogutucu>=(s.yendi?10:4)&&s.sv.motor>4;let sav=0;
  if(!s.yendi&&hz&&(s.para>330000||s.esya.buyuk>19)){sav=1;while(s.esya.tamir<10&&o.esyaAl('tamir'));while(s.esya.buyuk<32&&o.esyaAl('buyuk'));}
  if(s.yendi&&hz&&(s.para>5e6||s.esya.yildiz>19)){sav=2;while(s.esya.tamir<30&&o.esyaAl('tamir'));while(s.esya.yildiz<24&&o.esyaAl('yildiz'));}
  if(!sav)for(;;){const L=Object.keys(PARCA).filter(k=>s.sv[k]+1<PARCA[k].v.length&&!(k=='sogutucu'&&s.derin<140)).map(k=>[o.fiyat(k),k]);if(K.FIRIN.f[s.firin.l+1])L.push([K.FIRIN.f[s.firin.l+1],'firin']);L.sort((a,b)=>a[0]-b[0]);const u=L[0];if(!u||s.para-u[0]<30+o.v('depo'))break;u[1]=='firin'?o.firinBuyut():o.al(u[1]);const l=u[1]=='firin'?'f'+s.firin.l:s.sv[u[1]];if(!sevT[l])sevT[l]=0;sevT[l]=(t/3600).toFixed(1)}
  if(s.derin>400)while(s.esya.tamir<4&&s.para>60000&&o.esyaAl('tamir'));
  o.yakitAl();o.tamirAl();if(o.dukkandanCik())ned.deprem=(ned.deprem||0)+1;t+=MOLA;for(const f of s.firin.y)if(f)f.kal=Math.max(0,f.kal-MOLA);o.ol=[];if(!o.caresiz)kayit=JSON.stringify(s);
  inis++;const b0=t,p0=s.para;s.px=K.BAS_X;s.py=0;o.rota=null;o.kaz=null;let kx=0,ky=0,tk=0,don=false,ip=0,eski='',sonY=0;
  let mak=Math.min(K.ISI_Y[s.sv.sogutucu]+8,BOY-4);while(mak>380&&o.gazH(mak)>o.v('govde')*.8-(o.kork||0))mak-=10;if(!s.yendi&&!sav)mak=Math.min(mak,K.ODA_Y-3);else if(!s.kalp&&!sav)mak=Math.min(mak,K.KALP_Y-3);if(sav)mak=BOY-4;
  // en iyi iki üç madeni kovalar
  const ys=K.HAM.split('').filter(k=>MADEN[k].m+30<=mak),iyi=MADEN[ys[ys.length-1]||'a'].d;let yon=1;
  while(s.mod=='oyun'){o.enAz=s.py>mak*.8?iyi*.18:iyi*.4;
   const eve=()=>o.git(o.adet?20:15,0);
   if(!don&&(o.adet>=o.v('ambar')*(ORTA?.8:1)||s.yakit<o.donus*(o.pay||1.35)+.4||s.can<o.v('govde')*.35&&s.py>90&&!s.dev)){don=true;eve()}
   if(don&&!o.rota&&!o.kaz&&s.py>0)eve();if(don&&s.py<=0&&!o.rota)break;
   if(!s.dev&&s.py>370&&s.can<Math.min(o.v('govde')*.8,o.gazH(mak)*1.15))o.kullan('tamir');
   if(s.dev&&!don){const d=s.dev,B=d.tip==2?'yildiz':'buyuk',u=Math.hypot(d.x-s.px,d.y-s.py);if(s.can<o.v('govde')*.55)o.kullan('tamir');if(!s.esya[B]||s.can<o.v('govde')*.25&&!s.esya.tamir){don=true;eve()}else if(u<4&&t>(o.bb||0)){o.bb=t+.8;o.kullan(B)}else if(u>4&&!o.rota)o.git(Math.round(d.x+(s.px>d.x?3:-3)),Math.round(d.y))}
   else if(!don&&!o.rota&&!o.kaz&&(o.cx==kx&&o.cy==ky?++tk:(kx=o.cx,ky=o.cy,tk=0))>3){ // sıkıştı: birkaç kare öteden dolanır
     if(tk>30){don=true;eve()}else{o.git(o.cx+Math.floor(Math.random()*13)-6,Math.min(mak,o.cy+Math.floor(Math.random()*7)-4));o.adim(dt);t+=.4}}
   else if(!don&&!o.rota&&!o.kaz){const h=sav?null:hedef(o,mak);if(h){o.git(...h);const i=h[1]*EN+h[0];ip=(eski==i?ip+1:0);eski=i;if(ip>1)o.yasak.add(i)}
     else if(o.cy<mak-3){const b=o.sert(o.cx,o.cy+1);
       // açık tünelden hızla iner
       let y=o.cy;while(y<mak-4&&o.gor(o.cx,y+1)&&o.c(o.cx,y+1)=='.')y++;if(sav&&!s.yendi&&o.cy>=K.ODA_Y-2)o.git(o.cx,o.cy+2);else if(sav==2&&o.cy<K.ODA_Y&&o.cy>K.ODA_Y-9)o.git(24,K.ODA_A+1);else {if(o.cx<5)yon=1;if(o.cx>EN-6)yon=-1;o.git(o.cx+(b?yon:0),b?o.cy:Math.max(y,o.cy+3))}}
     else{if(o.cx<5)yon=1;if(o.cx>EN-6)yon=-1;if(o.sert(o.cx+yon,o.cy))o.git(o.cx+yon*2,o.cy+(Math.random()<.5?-2:1));else o.git(o.cx+yon*3,o.cy+(Math.random()<.2?-1:0))}}
   o.adim(dt);t+=dt*YAVAS;for(const e of o.ol){if(e.ad=='patladi'){ned[e.ned]=(ned[e.ned]||0)+1;if(e.ned=='gaz')o.kork=Math.min(o.v('govde')*.4,(o.kork||0)+o.v('govde')*.08);if(e.ned=='yakit')o.pay=Math.min(3,(o.pay||1.35)+.25)}if(e.ad=='kapi')olay.push('DAYI '+(t/3600).toFixed(1)+'sa');if(e.ad=='hedef')olay.push('h'+e.i+'@'+(t/60|0));if(e.ad=='seviye'&&e.n%10==0)olay.push('SEV'+e.n+'@'+(t/60|0))}o.ol=[];
   if(t-b0>2400){ned.takildi=(ned.takildi||0)+1;don=true;s.px=K.BAS_X;s.py=0;o.kaz=o.rota=null;break}}
  if(s.mod=='oyun'&&o.pay)o.pay=Math.max(1.35,o.pay*.93);sure.push(t-b0);if(s.mod=='son'){topla();break}
  if(s.mod=='bitti'){const y=JSON.parse(kayit);for(const k in s)delete s[k];Object.assign(s,y);s.mod='oyun';o.kaz=o.rota=null;o.sonAc=-1;t+=15}
  if(inis%8==0&&process.env.IZ)console.log(no,(t/3600).toFixed(1),'y'+s.derin,'m'+mak,Math.round(s.para/1000)+'k',Object.values(s.sv).join(),'f'+s.firin.l,'sev'+s.sev,JSON.stringify(ned));if(inis%8==0)kaz.push((t/3600).toFixed(1)+'sa y'+s.derin+' m'+mak+' +'+Math.round(o.yukDeger/1000)+'k')}
 const q=[...sure].sort((a,b)=>a-b);return`#${no} ${TIP} ${s.mod=='son'?'BİTTİ':'kaldı'} ${(t/3600).toFixed(1)} saat, iniş ${inis}, ölüm ${JSON.stringify(ned)}, iniş süresi orta/uzun ${q[q.length>>1]|0}/${q[q.length*.9|0]|0} sn, madenci ${s.sev}, kalan para ${Math.round(s.para/1e6)}M, hedef ${Object.keys(s.hed).length}/36, sipariş ${s.tes}, eser ${Object.keys(s.eser).length}, madenci ${s.kurt.length}, seri ${s.rk.seri}, parça ${s.say.parca}, taki ${s.say.taki}\n  seviye saatleri ${JSON.stringify(sevT)}\n  ${olay.join(' ')}\n  ${kaz.join(' | ')}\n  ${JSON.stringify(s.sv)}`}
for(let i=0;i<N;i++)console.log(oyna(i+1));
