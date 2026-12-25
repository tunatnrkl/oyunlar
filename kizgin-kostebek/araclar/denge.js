// Botla denge ölçümü: node araclar/denge.js [oyun sayısı] [dusunen|usta|rasgele|son]
const K=require('../kaynak/kural.js');const N=+process.argv[2]||1,TIP=process.argv[3]||'dusunen',GAZ=378,{EN,BOY,MADEN,isMaden}=K;
function hedef(o){const s=o.s,X=o.cx,Y=o.cy;let en=null,ep=0;for(let b=-3;b<=3;b++)for(let a=-4;a<=4;a++){const x=X+a,y=Y+b;if(y<1||!o.gor(x,y))continue;const c=o.c(x,y);let v=isMaden(c)?MADEN[c].d:K.HAZINE[c]?K.HAZINE[c].d:0;if(!v||o.yasak.has(y*EN+x))continue;if(b<0&&a==0)continue;if(v<MADEN[K.HAM[Math.min(9,Math.floor(o.enIyi*.62))]].d&&!K.HAZINE[c])continue;v/=(Math.abs(a)+Math.abs(b)*1.2+.6);if(v>ep){ep=v;en=[x,y]}}return en}
function oyna(){const o=new K.Oyun(K.yeniKayit()),s=o.s;if(TIP=='son'){for(const k in s.sv)s.sv[k]=K.PARCA[k].v.length-1;s.para=3e6;s.yakit=150;s.can=180}let t=0,al=[],inis=0,sure=[],iz=[],k50=null,ned={},kayit=JSON.stringify(s),der=[];o.yasak=new Set();o.enIyi=0;const dt=1/20;
 while(t<(TIP=='son'?1:5)*3600){ // yüzey işleri
  if(o.adet){const g=o.sat();iz.push(g.top)}o.yakitAl();
  for(;;){if(TIP=='usta'&&s.sv.govde>4&&s.sv.sogutucu>3&&s.sv.motor>3&&s.sv.depo>4&&s.sv.matkap>3)break;const u=Object.keys(K.PARCA).filter(k=>s.sv[k]+1<K.PARCA[k].v.length&&!(k=='sogutucu'&&s.derin<100)).sort((a,b)=>o.fiyat(a)-o.fiyat(b))[0];if(!u||s.para-o.fiyat(u)<30||!o.al(u))break;al.push((t/60).toFixed(1))}
  if(s.derin>=K.ODA_Y||o.dibe){while(s.esya.tamir<25&&o.esyaAl('tamir'));while(s.esya.buyuk<40&&o.esyaAl('buyuk'));}if(o.dukkandanCik())ned.deprem=(ned.deprem||0)+1;o.yakitAl();o.tamirAl();t+=14;if(TIP=='usta'&&s.sv.govde>4&&s.sv.sogutucu>3&&s.sv.motor>3&&s.sv.depo>4&&s.sv.matkap>3&&s.para>390000||s.sv.govde==6&&s.sv.matkap>4&&s.sv.sogutucu==5&&s.para>250000)o.dibe=1;if(!o.caresiz)kayit=JSON.stringify(s);
  inis++;const b0=t;let ip=0,yan=0;s.px=16;s.py=0;o.rota=null;let don=false,bekle=0,eski='';
  while(s.mod=='oyun'){o.enIyi=Math.max(0,K.HAM.split('').filter(k=>MADEN[k].m+25<=s.py).length-1);
   const gerek=(s.py/o.hiz*(o.pay||1.5)+2)*K.YAK*1.3+.4,eve=()=>o.git(o.adet?12:8,0);
   if(!don&&(o.adet>=o.v('ambar')||s.yakit<gerek||s.can<o.v('govde')*.35&&s.py>90)){don=true;eve()}
   if(don&&!o.rota&&!o.kaz&&s.py>0)eve();if(don&&s.py<=0&&!o.rota)break;
   if(s.dev&&!don){if(!s.k50){s.k50=1;k50=t/60}const u=Math.hypot(s.dev.x-s.px,s.dev.y-s.py);if(s.can<90)o.kullan('tamir');if(!s.esya.buyuk){don=true;eve()}else if(u<4&&t>(o.bb||0)){o.bb=t+.8;o.kullan('buyuk')}else if(u>4&&!o.rota)o.git(Math.round(s.dev.x+(s.px>s.dev.x?3:-3)),BOY-4)}
   else if(!don&&!o.rota&&!o.kaz){if(TIP=='rasgele')o.git(o.cx+Math.floor(Math.random()*7)-3,o.cy+Math.floor(Math.random()*6)-1);else{const h=o.dibe?null:hedef(o);if(h){o.git(...h);const i=h[1]*EN+h[0];ip=(eski==i?ip+1:0);eski=i;if(ip>1)o.yasak.add(i)}else o.git(o.cx+(o.sert(o.cx,o.cy+1)?(Math.random()<.5?-1:1):0),o.cy+(o.sert(o.cx,o.cy+1)?0:3))}}
   if(s.py>GAZ&&s.can<Math.min(o.v('govde')-30,(s.py*12.5-3000)/15*o.koruma+12))o.kullan('tamir');
   o.adim(dt);t+=dt*1.1;for(const e of o.ol){if(e.ad=='patladi'&&e.ned=='yakit')o.pay=Math.min(3,(o.pay||1.5)+.3);if(e.ad=='patladi')ned[e.ned]=(ned[e.ned]||0)+1}o.ol=[];if(t-b0>1500){s.takildi=1;break}}
  sure.push(t-b0);der.push(s.derin*5);if(s.mod=='son')break;if(s.mod=='bitti'){const y=JSON.parse(kayit);for(const k in s)delete s[k];Object.assign(s,y);s.mod='oyun';o.kaz=o.rota=null;o.sonAc=-1;t+=5}else if(s.takildi){s.px=16;s.py=0;o.kaz=o.rota=null;ned.takildi=(ned.takildi||0)+1;s.takildi=0}}
 return{t:t/60,son:s.mod,inis,al,sure,iz,k50,ned,der,sv:s.sv}}
for(let i=0;i<N;i++){const r=oyna(),o=[...r.sure].sort((a,b)=>a-b);console.log(r.son=='son'?'BİTTİ':'kaldı',r.t.toFixed(0)+'dk iniş',r.inis,'ölüm',JSON.stringify(r.ned),'dibe',r.k50?.toFixed(0),'iniş süresi orta/uzun',Math.round(o[o.length>>1])+'/'+Math.round(o[o.length*.9|0]),'\n  alışlar dk',r.al.join(' '),'\n  derinlik',r.der.filter((_,i)=>i%Math.ceil(r.der.length/14)==0).join(' '),'\n  satış',r.iz.slice(0,8).join(','),'…',r.iz.slice(-3).join(','),JSON.stringify(r.sv))}
