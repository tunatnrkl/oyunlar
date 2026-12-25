// ===== KURALLAR: ekrandan bağımsız simülasyon =====
const TAU=Math.PI*2,R=300,KR=17;
const kis=(v,a,b)=>v<a?a:v>b?b:v,uz=(a,b,c,d)=>Math.hypot(a-c,b-d);
// at: patlayınca fırlayan tanelerin açıları (tur cinsinden), n: karttan kaç tane gelir, r: 0 sık 1 seyrek 2 nadir
const TUR={
 sari:{ad:'Sarı Mısır',a:'Üç yöne tane fırlatır.',p:1,at:[0,1/3,2/3],c:'#ffc629',n:4,r:0},
 cin:{ad:'Cin Mısırı',a:'İki yöne, iki kat uzağa fırlatır.',p:2,at:[0,.5],c:'#ff8a1f',men:2.1,n:3,r:0},
 aci:{ad:'Acı Mısır',a:'Yakınındaki herkesi patlatır.',p:1,at:[],c:'#e5352b',n:2,r:0},
 yassi:{ad:'Yassı Mısır',a:'Beş taneyi yelpaze gibi tek yöne saçar.',p:2,at:[-.1,-.05,0,.05,.1],c:'#ffa6b8',n:3,r:0},
 inci:{ad:'İnci Mısır',a:'İki darbe ister, değeri 9.',p:9,hp:2,at:[0,.25,.5,.75],c:'#e9f1ff',n:2,r:0},
 seker:{ad:'Şekerli Mısır',a:'Zinciri 3 birden büyütür.',p:1,at:[0,.5],c:'#ff5fa2',n:2,r:0},
 ikiz:{ad:'İkiz Mısır',a:'Patlayınca yerine iki sarı mısır bırakır.',p:1,at:[.25,.75],c:'#a7d129',n:2,r:1},
 topac:{ad:'Topaç Mısır',a:'Dönerek sekiz tane saçar.',p:2,at:[],c:'#7a5cff',n:2,r:1},
 ayna:{ad:'Boynuz Mısır',a:'Vurulduğu yönde dört tane delip geçer.',p:3,at:[],c:'#19b8b0',n:2,r:1},
 yildirim:{ad:'Elektrikli Mısır',a:'En uzaktaki üç mısırı çarpar.',p:2,at:[],c:'#38a8ff',n:1,r:1},
 tohum:{ad:'Tohumluk',a:'Her patladığında değeri kalıcı olarak 2 artar.',p:2,at:[0,1/3,2/3],c:'#b07a3a',n:1,r:1},
 miknatis:{ad:'Mıknatıs Mısır',a:'Patlamadan önce herkesi kendine çeker.',p:3,at:[0,.2,.4,.6,.8],c:'#5b6478',n:1,r:1},
 dev:{ad:'Dev Koçan',a:'On yöne birden fırlatır, değeri 6.',p:6,at:[0,.1,.2,.3,.4,.5,.6,.7,.8,.9],c:'#ffb000',b:1.55,n:1,r:2},
 altin:{ad:'Altın Mısır',a:'Değeri zincirle iki kez çarpılır.',p:1,at:[0,.5],c:'#ffe36b',n:1,r:2},
 anka:{ad:'Anka Mısır',a:'Patladıktan sonra bir kez daha doğar.',p:4,at:[0,.25,.5,.75],c:'#ff5a1f',n:1,r:2}};
const SOS={
 tereyag:{ad:'Eritilmiş Tereyağı',a:'Taneler %30 daha uzağa gider.'},
 lastik:{ad:'Lastik Kenar',a:'Taneler kenardan bir kez daha seker.'},
 tuz:{ad:'İri Tuz',a:'Her 10. patlama 5 kat puan verir.'},
 surup:{ad:'Akçaağaç Şurubu',a:'Her zincir 4 ile başlar.'},
 biber:{ad:'Pul Biber',a:'Her 5. patlama yakınındakileri de patlatır.'},
 kibrit:{ad:'Uzun Kibrit',a:'Her müşteride bir kıvılcım fazla.'},
 bilek:{ad:'Aşçı Bileği',a:'Üç sallama fazla.'},
 kepce:{ad:'Koca Kepçe',a:'Tavaya 6 mısır fazla sığar.'},
 kenar:{ad:'Çınlayan Kenar',a:'Kenardan her sekiş zinciri 1 büyütür.'},
 geri:{ad:'Kurnaz Çakmak',a:'20 zincire ulaşınca kıvılcım geri gelir (müşteri başına bir).'},
 sis:{ad:'Sivri Taneler',a:'Kıvılcım çaktığın mısırın taneleri herkesi delip geçer.'},
 sade:{ad:'Sade Sever',a:'Sarı mısırların değeri +2.'},
 karisik:{ad:'Karışık Çerez',a:'Zincirdeki her yeni çeşit zinciri 2 büyütür.'},
 kulp:{ad:'Bakır Kulp',a:'Zincir sürerken sallarsan zincir 5 büyür.'},
 sabir:{ad:'Kalın Taban',a:'Tava iki kat geç soğur, zincir daha zor söner.'},
 firin:{ad:'Kor Ateş',a:'Zincir 15 olunca kalan mısırların hepsi bir yöne daha fırlatır.'}};
const TAVA={
 bakir:{ad:'Bakır Tava',a:'Dengeli, yuvarlak, güvenilir.'},
 kare:{ad:'Kare Tepsi',a:'Köşeler var. Taneler bir kez daha seker.',k:'4 müşteri doyur',f:s=>[s.enM,4]},
 vok:{ad:'Vok',a:'Mısırlar hep ortaya kayar. Bir sallama eksik.',k:'25 zincir yap',f:s=>[s.enZ,25]},
 plak:{ad:'Dönen Plak',a:'Tava durmadan döner. Bir kıvılcım fazla, tava daha küçük doldurulur.',k:'10 çeşit mısır patlat',f:s=>[s.cesit.length,10]}};
const MUS=[
 {ad:'Öğrenci Ece',s:'Param az, karnım aç.'},{ad:'Postacı Rıfat',s:'Beş dakikam var.'},
 {ad:'Müfettiş Nermin',s:'Bakalım temiz mi çalışıyorsunuz.',z:'salla',q:'Bu müşteride tava sallanmaz.'},
 {ad:'Kaptan Salih',s:'Denizde bunu özledim.'},{ad:'İkiz Kardeşler',s:'Bir kova, iki kişilik!'},
 {ad:'Dişçi Haluk',s:'Sarılar dişe yapışıyor.',z:'sari',q:'Sarı mısırlar yarım puan verir.'},
 {ad:'Şair Leyla',s:'Patlamanın da bir vezni var.'},{ad:'Şoför Bülent',s:'Yol uzun, kova büyük olsun.'},
 {ad:'Acelesi Olan Bey',s:'Film başladı bile!',z:'acele',q:'Bir kıvılcım eksik.'},
 {ad:'Opera Sanatçısı',s:'Kreşendo istiyorum!'},{ad:'Profesör Vural',s:'İlginç bir zincir tepkimesi.'},
 {ad:'Film Yıldızı',s:'Beni şaşırt.',z:'yildiz',q:'Zincirin ilk 6 patlaması puan vermez.'}];
const HEDEF=[45,110,190,300,440,600,880,1250,1800,2800,4000,5600];
const hedef=n=>n<=12?HEDEF[n-1]:Math.round(5600*Math.pow(1.5,n-12)/50)*50;
const musteri=n=>MUS[(n-1)%12];

function yeniKosu(tava='bakir',rng=Math.random){return{tava,rng,n:0,cuval:Array.from({length:26},()=>({t:'sari',e:0})).concat([{t:'cin',e:0},{t:'cin',e:0},{t:'aci',e:0},{t:'aci',e:0}]),sos:[],puan:0,enZ:0,enP:0,pat:0,ces:{}}}
const var_=(K,s)=>K.sos.includes(s);
function musteriBasla(K){K.n++;const m=musteri(K.n);K.z=m.z;K.hedef=hedef(K.n);K.mp=0;K.kiv=3+(var_(K,'kibrit')?1:0)+(K.tava==='plak'?1:0)-(K.z==='acele'?1:0);
 K.sal=K.z==='salla'?0:3+(var_(K,'bilek')?3:0)-(K.tava==='vok'?1:0);K.kap=20+(var_(K,'kepce')?6:0)-(K.tava==='plak'?3:0);K.geri=0;K.t=0;
 K.des=[...K.cuval];for(let i=K.des.length-1;i>0;i--){const j=Math.floor(K.rng()*(i+1));[K.des[i],K.des[j]]=[K.des[j],K.des[i]]}
 K.k=[];K.s=[];K.ol=[];K.zin=0;K.canli=false;K.sonuk=0;doldur(K)}
function mk(K,o,x,y){const T=TUR[o.t];return{t:o.t,o,x,y,vx:0,vy:0,a:K.rng()*TAU,hp:T.hp||1,r:KR*(T.b||1),st:0,tm:0,y0:0}}
const icte=(K,x,y,p)=>K.tava==='kare'?Math.abs(x)<=262-p&&Math.abs(y)<=262-p:Math.hypot(x,y)<=R-p;
function doldur(K){let n=0;while(K.k.length<K.kap&&K.des.length){const o=K.des.pop();let en=null,ed=-1;for(let i=0;i<9;i++){let x,y;do{x=(K.rng()*2-1)*R;y=(K.rng()*2-1)*R}while(!icte(K,x,y,34));let d=1e9;for(const k of K.k)d=Math.min(d,uz(k.x,k.y,x,y));if(d>ed){ed=d;en=[x,y]}if(d>70)break}const k=mk(K,o,en[0],en[1]);k.y0=n*.035;K.k.push(k);n++}return n}
const deger=(K,k)=>TUR[k.t].p+k.o.e+(k.t==='sari'&&var_(K,'sade')?2:0);
const menzil=(K,k)=>225*(TUR[k.t].men||1)*(var_(K,'tereyag')?1.3:1);
const sekme=K=>1+(var_(K,'lastik')?1:0)+(K.tava==='kare'?1:0);
function atis(K,k){const v=TUR[k.t].at.map(u=>k.a+u*TAU);if(k.t==='ayna'){const y=k.yon===undefined?k.a:k.yon;return[-.12,-.04,.04,.12].map(d=>y+d)}if(k.t==='topac')return[0,1,2,3,4,5,6,7].map(i=>k.a+i*TAU/8);if(K.kor)v.push(k.a+.41*TAU);return v}
function firlat(K,k,a,del){K.s.push({x:k.x,y:k.y,vx:Math.cos(a)*640,vy:Math.sin(a)*640,m:menzil(K,k),sek:sekme(K),del,src:k,c:TUR[k.t].c,g:[]})}

function vur(K,k,yon,guc){if(k.st)return;k.hp--;if(yon!==undefined)k.yon=yon;if(k.hp>0){if(yon!==undefined){k.vx+=Math.cos(yon)*90;k.vy+=Math.sin(yon)*90}K.ol.push({e:'catla',k});return}k.st=1;k.tm=k.t==='miknatis'?.34:.055;k.ilk=guc}
function kivilcim(K,k){if(K.kiv<=0||k.st||k.y0>0)return false;K.kiv--;if(!K.canli){K.zin=var_(K,'surup')?3:0;K.zp=0;K.zn=0;K.zc={};K.kor=false;K.canli=true}K.sonuk=0;k.hp=1;vur(K,k,undefined,1);K.ol.push({e:'kiv',k});return true}
function salla(K,dx,dy){if(K.sal<=0)return false;K.sal--;const u=Math.hypot(dx,dy)||1;for(const k of K.k)if(!k.st){const g=520*(.75+.5*K.rng());k.vx+=dx/u*g+(K.rng()-.5)*160;k.vy+=dy/u*g+(K.rng()-.5)*160}if(K.canli){K.sonuk=0;if(var_(K,'kulp'))K.zin+=5}K.ol.push({e:'salla'});return true}
function yakin(K,k,r){for(const q of K.k)if(q!==k&&!q.st&&uz(q.x,q.y,k.x,k.y)<r+q.r)vur(K,q,Math.atan2(q.y-k.y,q.x-k.x))}
function patla(K,k){k.st=2;K.zn++;K.zin++;const T=TUR[k.t];if(k.t==='seker')K.zin+=2;if(!K.zc[k.t]){K.zc[k.t]=1;if(var_(K,'karisik'))K.zin+=2}
 let p=deger(K,k)*K.zin;if(k.t==='altin')p*=K.zin;if(var_(K,'tuz')&&K.zn%10===0)p*=5;if(K.z==='sari'&&k.t==='sari')p=Math.ceil(p/2);if(K.z==='yildiz'&&K.zn<=6)p=0;
 K.mp+=p;K.puan+=p;K.zp+=p;K.pat++;K.ces[k.t]=1;K.enZ=Math.max(K.enZ,K.zin);K.enP=Math.max(K.enP,K.zp);
 K.ol.push({e:'pat',k,p,z:K.zin,x:k.x,y:k.y});
 const del=k.t==='ayna'?9:k.ilk&&var_(K,'sis')?9:0;
 if(k.t==='topac')k.don=0;else for(const a of atis(K,k))firlat(K,k,a,del);
 if(k.t==='aci'){yakin(K,k,112);K.ol.push({e:'alev',x:k.x,y:k.y,r:112})}
 if(var_(K,'biber')&&K.zn%5===0){yakin(K,k,85);K.ol.push({e:'alev',x:k.x,y:k.y,r:85})}
 if(k.t==='yildirim'){const v=K.k.filter(q=>!q.st&&q!==k).sort((a,b)=>uz(b.x,b.y,k.x,k.y)-uz(a.x,a.y,k.x,k.y)).slice(0,3);v.forEach(q=>{K.ol.push({e:'cak',x:k.x,y:k.y,x2:q.x,y2:q.y});q.hp=1;vur(K,q)})}
 if(k.t==='tohum')k.o.e+=2;
 if(k.t==='ikiz')for(const s of[-1,1]){const q=mk(K,{t:'sari',e:0},k.x+s*9,k.y);q.vx=s*210;q.vy=-60*s;q.y0=.22;K.k.push(q)}
 if(k.t==='anka'&&!k.o.don){const q=mk(K,{t:'anka',e:k.o.e,don:1},k.x,k.y);q.y0=.7;K.k.push(q)}
 if(var_(K,'firin')&&K.zin>=15&&!K.kor){K.kor=true;K.ol.push({e:'kor'})}
 if(var_(K,'geri')&&K.zin>=20&&!K.geri){K.geri=1;K.kiv++;K.ol.push({e:'geri'})}}
function tasi(K,s,dt){ // taneyi ilerlet; kenarda sektir. false: bitti
 s.x+=s.vx*dt;s.y+=s.vy*dt;s.m-=640*dt;let c=false;
 if(K.tava==='kare'){if(Math.abs(s.x)>258){s.vx*=-1;s.x=kis(s.x,-258,258);c=true}if(Math.abs(s.y)>258){s.vy*=-1;s.y=kis(s.y,-258,258);c=true}}
 else{const u=Math.hypot(s.x,s.y);if(u>R-5){const nx=s.x/u,ny=s.y/u,d=s.vx*nx+s.vy*ny;if(d>0){s.vx-=2*d*nx;s.vy-=2*d*ny;s.x=nx*(R-5);s.y=ny*(R-5);c=true}}}
 if(c){if(s.sek--<=0)return false;s.m=Math.max(s.m,120);s.src=null;s.cin=1}return s.m>0}
const ADIM=1/120;
function adimla(K){const dt=ADIM;K.t+=dt;
 for(const k of K.k){if(k.y0>0){k.y0-=dt;continue}
  if(k.st===1){k.tm-=dt;if(k.t==='miknatis')for(const q of K.k)if(!q.st&&q!==k){const u=uz(q.x,q.y,k.x,k.y)||1;q.vx+=(k.x-q.x)/u*1500*dt;q.vy+=(k.y-q.y)/u*1500*dt}if(k.tm<=0)patla(K,k)}
  else if(k.st===2&&k.don!==undefined&&k.don<8){k.tm-=dt;if(k.tm<=0){firlat(K,k,k.a+k.don*TAU/8,0);k.don++;k.tm=.07}}
  else if(!k.st){if(K.tava==='vok'){const u=Math.hypot(k.x,k.y);if(u>70){k.vx-=k.x/u*70*dt;k.vy-=k.y/u*70*dt}}
   if(K.tava==='plak'){const w=.16*dt,x=k.x,y=k.y;k.x=x*Math.cos(w)-y*Math.sin(w);k.y=x*Math.sin(w)+y*Math.cos(w);k.a+=w}
   k.x+=k.vx*dt;k.y+=k.vy*dt;const h=Math.hypot(k.vx,k.vy);k.a+=h*dt*.012;const f=Math.max(0,1-3.1*dt);k.vx*=f;k.vy*=f;if(h<4&&K.tava!=='vok')k.vx=k.vy=0;
   if(K.tava==='kare'){const m=258-k.r;if(Math.abs(k.x)>m){k.x=kis(k.x,-m,m);k.vx*=-.6}if(Math.abs(k.y)>m){k.y=kis(k.y,-m,m);k.vy*=-.6}}
   else{const u=Math.hypot(k.x,k.y),m=R-6-k.r;if(u>m){const nx=k.x/u,ny=k.y/u,d=k.vx*nx+k.vy*ny;k.x=nx*m;k.y=ny*m;if(d>0){k.vx-=1.6*d*nx;k.vy-=1.6*d*ny}}}}}
 const C=K.k;for(let i=0;i<C.length;i++){const a=C[i];if(a.st||a.y0>0)continue;for(let j=i+1;j<C.length;j++){const b=C[j];if(b.st||b.y0>0)continue;const m=a.r+b.r,dx=b.x-a.x,dy=b.y-a.y;if(Math.abs(dx)>m||Math.abs(dy)>m)continue;const u=Math.hypot(dx,dy)||.01;if(u<m){const nx=dx/u,ny=dy/u,o=(m-u)/2;a.x-=nx*o;a.y-=ny*o;b.x+=nx*o;b.y+=ny*o;const d=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(d>0){a.vx-=d*nx*.85;a.vy-=d*ny*.85;b.vx+=d*nx*.85;b.vy+=d*ny*.85}}}}
 K.s=K.s.filter(s=>{if(!tasi(K,s,dt))return false;if(s.cin){s.cin=0;K.ol.push({e:'cin',x:s.x,y:s.y});if(var_(K,'kenar'))K.zin++}
  for(const k of C)if(!k.st&&k.y0<=0&&k!==s.src&&!s.g.includes(k)&&uz(s.x,s.y,k.x,k.y)<k.r+5){vur(K,k,Math.atan2(s.vy,s.vx));s.g.push(k);if(s.del--<=0)return false}return true});
 K.k=K.k.filter(k=>k.st<2||(k.don!==undefined&&k.don<8));
 if(K.canli){const mesgul=K.s.length||K.k.some(k=>k.st||(k.t==='anka'&&k.y0>0));if(mesgul)K.sonuk=0;else{K.sonuk+=dt;if(K.sonuk>=(var_(K,'sabir')?2.6:1.3)){K.canli=false;K.ol.push({e:'sondu',z:K.zin,p:K.zp});if(K.mp>=K.hedef)K.ol.push({e:'doydu'});else if(K.kiv<=0)K.ol.push({e:'gitti'});else{doldur(K);if(!K.k.length)K.ol.push({e:'gitti'})}}}}}
// kıvılcım önizlemesi: tanelerin yolları ve ilk vuracakları
// iki kuşak: y/h kıvılcımın kendisi, y2/h2 onun patlatacaklarının etkisi
function onizle(K,k){const A=izle(K,k,true),y2=[],h2=[];for(const q of new Set(A.h)){if(q.hp>1)continue;const B=izle(K,q,false);y2.push(...B.y);for(const z of B.h)if(z!==k&&!A.h.includes(z)&&!h2.includes(z))h2.push(z)}return{y:A.y,h:A.h,y2,h2}}
function izle(K,k,ilk){const y=[],h=[];for(const a of atis(K,k)){const s={x:k.x,y:k.y,vx:Math.cos(a)*640,vy:Math.sin(a)*640,m:menzil(K,k),sek:sekme(K),src:k},P=[[s.x,s.y]];let d=(k.t==='ayna'||(ilk&&var_(K,'sis')))?9:0,q=0,g=[];while(q++<300){const x=s.x,yy=s.y;const dv=tasi(K,s,ADIM);if(s.cin){s.cin=0;P.push([s.x,s.y])}if(!dv)break;const z=K.k.find(z=>!z.st&&z.y0<=0&&z!==s.src&&!g.includes(z)&&uz(s.x,s.y,z.x,z.y)<z.r+5);if(z){g.push(z);h.push(z);if(d--<=0)break}}P.push([s.x,s.y]);y.push(P)}
 if(k.t==='aci')for(const q of K.k)if(q!==k&&!q.st&&uz(q.x,q.y,k.x,k.y)<112+q.r)h.push(q);return{y,h}}
function secenekM(K,n,acik){const r=[],A=acik||Object.keys(TUR);while(r.length<Math.min(n,A.length-1)){const z=K.rng(),s=z<.08+.01*K.n?2:z<.42?1:0;let a=A.filter(t=>TUR[t].r===s&&!r.includes(t)&&(t!=='sari'));if(!a.length)a=A.filter(t=>!r.includes(t)&&t!=='sari');r.push(a[Math.floor(K.rng()*a.length)])}return r}
function secenekS(K){const a=Object.keys(SOS).filter(s=>!K.sos.includes(s)),r=[];while(r.length<3&&a.length)r.push(a.splice(Math.floor(K.rng()*a.length),1)[0]);return r}
function ekle(K,t){for(let i=0;i<TUR[t].n;i++)K.cuval.push({t,e:0})}
function cikar(K){let n=0;for(let i=K.cuval.length-1;i>=0&&n<5;i--)if(K.cuval[i].t==='sari'){K.cuval.splice(i,1);n++}}
