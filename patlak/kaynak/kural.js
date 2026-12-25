// ===== KURALLAR: ekrandan bağımsız simülasyon =====
const TAU=Math.PI*2,R=300,KR=17;
const kis=(v,a,b)=>v<a?a:v>b?b:v,uz=(a,b,c,d)=>Math.hypot(a-c,b-d);
// at: patlayınca fırlayan tanelerin açıları (tur cinsinden), n: karttan kaç tane gelir, r: 0 sık 1 seyrek 2 nadir
const TUR={
 sari:{ad:'Classic',a:'Fires kernels in three directions.',p:1,at:[0,1/3,2/3],c:'#ffc629',n:4,r:0},
 cin:{ad:'Firecracker',a:'Fires two ways, twice as far.',p:2,at:[0,.5],c:'#ff8a1f',men:2.1,n:3,r:0},
 aci:{ad:'Hot Shot',a:'Blows up everyone nearby.',p:1,at:[],c:'#e5352b',n:2,r:0},
 yassi:{ad:'Shotgun',a:'Sprays five kernels one way.',p:2,at:[-.1,-.05,0,.05,.1],c:'#ffa6b8',n:3,r:0},
 inci:{ad:'Pearl',a:'Takes two hits. Worth 9.',p:9,hp:2,at:[0,.25,.5,.75],c:'#e9f1ff',n:2,r:0},
 seker:{ad:'Sugar Rush',a:'Grows the chain by 3.',p:1,at:[0,.5],c:'#ff5fa2',n:2,r:0},
 ikiz:{ad:'Twins',a:'Leaves two Classics behind.',p:1,at:[.25,.75],c:'#a7d129',n:2,r:1},
 topac:{ad:'Spinner',a:'Spins and sprays eight kernels.',p:2,at:[],c:'#7a5cff',n:2,r:1},
 ayna:{ad:'Ram',a:'Hit it and four piercing kernels charge onward.',p:3,at:[],c:'#19b8b0',n:2,r:1},
 yildirim:{ad:'Zapper',a:'Zaps the three farthest kernels.',p:2,at:[],c:'#38a8ff',n:1,r:1},
 tohum:{ad:'Seedling',a:'Each pop makes it worth 2 more for the whole night.',p:2,at:[0,1/3,2/3],c:'#b07a3a',n:1,r:1},
 miknatis:{ad:'Magnet',a:'Pulls everyone in, then blows.',p:3,at:[0,.2,.4,.6,.8],c:'#5b6478',n:1,r:1},
 dev:{ad:'Big Cob',a:'Fires in ten directions. Worth 6.',p:6,at:[0,.1,.2,.3,.4,.5,.6,.7,.8,.9],c:'#ffb000',b:1.55,n:1,r:2},
 altin:{ad:'Golden Kernel',a:'Its value is multiplied by the chain twice.',p:1,at:[0,.5],c:'#ffe36b',n:1,r:2},
 gizem:{ad:'Mystery',a:'Could be anything. It is always good.',p:3,at:[0,.25,.5,.75],c:'#d94fff',n:0,r:9},
 anka:{ad:'Phoenix',a:'Comes back to pop a second time.',p:4,at:[0,.25,.5,.75],c:'#ff5a1f',n:1,r:2}};
const SOS={
 tereyag:{ad:'Melted Butter',a:'Kernels fly 30% farther.'},
 lastik:{ad:'Rubber Rim',a:'Kernels bounce off the rim one more time.'},
 tuz:{ad:'Rock Salt',a:'Every 10th pop scores 5 times.'},
 surup:{ad:'Maple Syrup',a:'Every chain starts at 4.'},
 biber:{ad:'Chili Flakes',a:'Every 5th pop also blasts its neighbours.'},
 kibrit:{ad:'Long Match',a:'One extra spark per customer.'},
 bilek:{ad:"Chef's Wrist",a:'Three extra shakes.'},
 kepce:{ad:'Giant Scoop',a:'The pan holds 6 more kernels.'},
 kenar:{ad:'Ringing Rim',a:'Every rim bounce grows the chain by 1.'},
 geri:{ad:'Sly Lighter',a:'Reach a chain of 20 and get a spark back (once per customer).'},
 sis:{ad:'Sharp Kernels',a:'The kernel you spark fires shots that pierce everyone.'},
 sade:{ad:'Old School',a:'Classics are worth 2 more.'},
 karisik:{ad:'Party Mix',a:'Each new kind in a chain grows it by 2.'},
 kulp:{ad:'Copper Handle',a:'Shake during a chain to grow it by 5.'},
 sabir:{ad:'Thick Base',a:'The pan cools half as fast.'},
 sans:{ad:'Lucky Charm',a:'Mystery kernels show up twice as often.'},
 bulut:{ad:'Storm Cloud',a:'Popcorn showers drop 4 more kernels.'},
 havai:{ad:'Fireworks',a:'Every 7th pop bursts in eight directions.'},
 midas:{ad:'Golden Touch',a:'A quarter of all shower kernels are golden.'},
 firin:{ad:'White Heat',a:'From a chain of 15, every kernel fires one extra shot.'}};
const TAVA={
 bakir:{ad:'Copper Pan',a:'Round, balanced, reliable.'},
 kare:{ad:'Square Tray',a:'Corners! Kernels bounce one more time.',k:'Serve 4 customers',f:s=>[s.enM,4]},
 vok:{ad:'Wok',a:'Kernels slide to the middle. One less shake.',k:'Make a chain of 25',f:s=>[s.enZ,25]},
 plak:{ad:'Turntable',a:'Never stops spinning. One extra spark, fewer kernels.',k:'Pop 10 different kinds',f:s=>[s.cesit.length,10]}};
const MUS=[
 {ad:'Ellie the student',s:'Broke and starving.'},{ad:'Ralph the mailman',s:'I have five minutes.'},
 {ad:'Inspector Norma',s:'Hands off that pan.',z:'salla',q:'No shaking for this customer.'},
 {ad:'Captain Sully',s:'Missed this out at sea.'},{ad:'The twins',s:'One bucket, two mouths!'},
 {ad:'Dr. Hal, dentist',s:'Classics stick to teeth.',z:'sari',q:'Classics score half.'},
 {ad:'Layla the poet',s:'Even popping has a rhythm.'},{ad:'Big Ben, trucker',s:'Long road. Big bucket.'},
 {ad:'Mr. In-a-Hurry',s:'The movie already started!',z:'acele',q:'One less spark.'},
 {ad:'The opera singer',s:'I want a crescendo!'},{ad:'Professor Volt',s:'A fascinating chain reaction.'},
 {ad:'The movie star',s:'Surprise me.',z:'yildiz',q:'The first 6 pops of a chain score nothing.'}];
const HEDEF=[90,260,480,850,1300,2000,3000,4500,6500,9500,14000,20000];
const hedef=n=>n<=12?HEDEF[n-1]:Math.round(20000*Math.pow(1.6,n-12)/50)*50;
const musteri=n=>MUS[(n-1)%12];

function yeniKosu(tava='bakir',rng=Math.random){return{tava,rng,n:0,cuval:Array.from({length:26},()=>({t:'sari',e:0})).concat([{t:'cin',e:0},{t:'cin',e:0},{t:'aci',e:0},{t:'aci',e:0}]),sos:[],puan:0,enZ:0,enP:0,pat:0,ces:{}}}
const var_=(K,s)=>K.sos.includes(s);
function musteriBasla(K){K.n++;const m=musteri(K.n);K.z=m.z;K.hedef=hedef(K.n);K.mp=0;K.kiv=3+(var_(K,'kibrit')?1:0)+(K.tava==='plak'?1:0)-(K.z==='acele'?1:0);
 K.sal=K.z==='salla'?0:3+(var_(K,'bilek')?3:0)-(K.tava==='vok'?1:0);K.kap=20+(var_(K,'kepce')?6:0)-(K.tava==='plak'?3:0);K.geri=0;K.t=0;
 K.des=[...K.cuval];for(let i=K.des.length-1;i>0;i--){const j=Math.floor(K.rng()*(i+1));[K.des[i],K.des[j]]=[K.des[j],K.des[i]]}
 K.k=[];K.s=[];K.ol=[];K.zin=0;K.canli=false;K.sonuk=0;doldur(K)}
function mk(K,o,x,y){const T=TUR[o.t];return{t:o.t,o,x,y,vx:0,vy:0,a:K.rng()*TAU,hp:T.hp||1,r:KR*(T.b||1),st:0,tm:0,y0:0}}
const icte=(K,x,y,p)=>K.tava==='kare'?Math.abs(x)<=262-p&&Math.abs(y)<=262-p:Math.hypot(x,y)<=R-p;
function doldur(K){let n=0;while(K.k.length<K.kap&&K.des.length){const o=K.des.pop();let en=null,ed=-1;for(let i=0;i<9;i++){let x,y;do{x=(K.rng()*2-1)*R;y=(K.rng()*2-1)*R}while(!icte(K,x,y,34));let d=1e9;for(const k of K.k)d=Math.min(d,uz(k.x,k.y,x,y));if(d>ed){ed=d;en=[x,y]}if(d>70)break}const k=mk(K,o,en[0],en[1]);k.y0=n*.035;K.k.push(k);n++}
 if(n&&K.k.length>4&&K.rng()<(var_(K,'sans')?.75:.38)&&!K.k.some(k=>k.t==='gizem'))yagdir(K,1,'gizem');return n}
// canlı zincire yukarıdan mısır düşür (çuvaldan kopya, kalıcı değil)
function yagdir(K,n,t){for(let i=0;i<n;i++){let en=null,ed=-1;for(let q=0;q<6;q++){let x,y;do{x=(K.rng()*2-1)*R;y=(K.rng()*2-1)*R}while(!icte(K,x,y,34));let d=1e9;for(const k of K.k)if(k.st<2)d=Math.min(d,uz(k.x,k.y,x,y));if(d>ed){ed=d;en=[x,y]}}
 const tt=t||(var_(K,'midas')&&K.rng()<.25?'altin':K.cuval[Math.floor(K.rng()*K.cuval.length)].t);const k=mk(K,{t:tt,e:0},en[0],en[1]);k.y0=.05+i*.05;K.k.push(k)}}
const yagSay=K=>7+(var_(K,'bulut')?4:0);
const ATES=20; // bu kadar patlamada ateş modu: puanlar iki kat
const deger=(K,k)=>TUR[k.t].p+k.o.e+(k.t==='sari'&&var_(K,'sade')?2:0);
const menzil=(K,k)=>225*(TUR[k.t].men||1)*(var_(K,'tereyag')?1.3:1);
const sekme=K=>1+(var_(K,'lastik')?1:0)+(K.tava==='kare'?1:0);
function atis(K,k){const v=TUR[k.t].at.map(u=>k.a+u*TAU);if(k.t==='ayna'){const y=k.yon===undefined?k.a:k.yon;return[-.12,-.04,.04,.12].map(d=>y+d)}if(k.t==='topac')return[0,1,2,3,4,5,6,7].map(i=>k.a+i*TAU/8);if(K.kor)v.push(k.a+.41*TAU);return v}
function firlat(K,k,a,del){K.s.push({x:k.x,y:k.y,vx:Math.cos(a)*640,vy:Math.sin(a)*640,m:menzil(K,k),sek:sekme(K),del,src:k,c:TUR[k.t].c,g:[]})}

function vur(K,k,yon,guc){if(k.st)return;k.hp--;if(yon!==undefined)k.yon=yon;if(k.hp>0){if(yon!==undefined){k.vx+=Math.cos(yon)*90;k.vy+=Math.sin(yon)*90}K.ol.push({e:'catla',k});return}k.st=1;k.tm=k.t==='miknatis'?.34:.055;k.ilk=guc}
function kivilcim(K,k){if(K.kiv<=0||k.st||k.y0>0)return false;K.kiv--;if(!K.canli){K.zin=var_(K,'surup')?3:0;K.zp=0;K.zn=0;K.zc={};K.kor=false;K.ates=false;K.yagN=12;K.yagA=16;K.canli=true}K.sonuk=0;k.hp=1;vur(K,k,undefined,1);K.ol.push({e:'kiv',k});return true}
function salla(K,dx,dy){if(K.sal<=0)return false;K.sal--;const u=Math.hypot(dx,dy)||1;for(const k of K.k)if(!k.st){const g=520*(.75+.5*K.rng());k.vx+=dx/u*g+(K.rng()-.5)*160;k.vy+=dy/u*g+(K.rng()-.5)*160}if(K.canli){K.sonuk=0;if(var_(K,'kulp'))K.zin+=5}K.ol.push({e:'salla'});return true}
function yakin(K,k,r){for(const q of K.k)if(q!==k&&!q.st&&uz(q.x,q.y,k.x,k.y)<r+q.r)vur(K,q,Math.atan2(q.y-k.y,q.x-k.x))}
function patla(K,k){k.st=2;K.zn++;K.zin++;const T=TUR[k.t];if(k.t==='seker')K.zin+=2;if(!K.zc[k.t]){K.zc[k.t]=1;if(var_(K,'karisik'))K.zin+=2}
 let p=deger(K,k)*K.zin;if(k.t==='altin')p*=K.zin;if(var_(K,'tuz')&&K.zn%10===0)p*=5;if(K.z==='sari'&&k.t==='sari')p=Math.ceil(p/2);if(K.zn>=ATES&&!K.ates){K.ates=true;K.atesS=(K.atesS||0)+1;K.ol.push({e:'ates'})}if(K.ates)p*=2;
 let giz=null;if(k.t==='gizem'){K.gizS=(K.gizS||0)+1;giz=['yag','zin','cak','kiv','para'][Math.floor(K.rng()*5)];if(giz==='zin')K.zin+=8;if(giz==='para')p+=20*K.zin;if(giz==='kiv')K.kiv++;if(giz==='yag')yagdir(K,yagSay(K));K.ol.push({e:'giz',g:giz,x:k.x,y:k.y})}
 if(K.z==='yildiz'&&K.zn<=6)p=0;
 K.mp+=p;K.puan+=p;K.zp+=p;K.pat++;K.ces[k.t]=(K.ces[k.t]||0)+1;K.enZ=Math.max(K.enZ,K.zin);K.enP=Math.max(K.enP,K.zp);
 K.ol.push({e:'pat',k,p,z:K.zin,x:k.x,y:k.y});
 const del=k.t==='ayna'?9:k.ilk&&var_(K,'sis')?9:0;
 if(k.t==='topac')k.don=0;else for(const a of atis(K,k))firlat(K,k,a,del);
 if(k.t==='aci'){yakin(K,k,112);K.ol.push({e:'alev',x:k.x,y:k.y,r:112})}
 if(var_(K,'biber')&&K.zn%5===0){yakin(K,k,85);K.ol.push({e:'alev',x:k.x,y:k.y,r:85})}
 if(K.zn>=K.yagN){K.yagN+=K.yagA;K.yagA+=5;K.yagS=(K.yagS||0)+1;yagdir(K,yagSay(K));K.ol.push({e:'yag'})}
 if(var_(K,'havai')&&K.zn%7===0)for(let i=0;i<8;i++)firlat(K,k,k.a+i*TAU/8,0);
 if(k.t==='yildirim'||giz==='cak'){const v=K.k.filter(q=>!q.st&&q!==k).sort((a,b)=>uz(b.x,b.y,k.x,k.y)-uz(a.x,a.y,k.x,k.y)).slice(0,3);v.forEach(q=>{K.ol.push({e:'cak',x:k.x,y:k.y,x2:q.x,y2:q.y});q.hp=1;vur(K,q)})}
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
 if(K.canli){const mesgul=K.s.length||K.k.some(k=>k.st||k.y0>0);if(mesgul)K.sonuk=0;else{K.sonuk+=dt;if(K.sonuk>=(var_(K,'sabir')?2.6:1.3)){K.canli=false;K.ol.push({e:'sondu',z:K.zin,p:K.zp});if(K.mp>=K.hedef)K.ol.push({e:'doydu'});else if(K.kiv<=0){if(!K.sans&&K.mp>=K.hedef*.65){K.sans=1;K.kiv=1;if(!K.des.length)K.des=[...K.cuval].slice(0,14);doldur(K);K.ol.push({e:'sans'})}else K.ol.push({e:'gitti'})}else{doldur(K);if(!K.k.length)K.ol.push({e:'gitti'})}}}}}
// kıvılcım önizlemesi: tanelerin yolları ve ilk vuracakları
// iki kuşak: y/h kıvılcımın kendisi, y2/h2 onun patlatacaklarının etkisi
function onizle(K,k){const A=izle(K,k,true),y2=[],h2=[];for(const q of new Set(A.h)){if(q.hp>1)continue;const B=izle(K,q,false);y2.push(...B.y);for(const z of B.h)if(z!==k&&!A.h.includes(z)&&!h2.includes(z))h2.push(z)}return{y:A.y,h:A.h,y2,h2}}
function izle(K,k,ilk){const y=[],h=[];for(const a of atis(K,k)){const s={x:k.x,y:k.y,vx:Math.cos(a)*640,vy:Math.sin(a)*640,m:menzil(K,k),sek:sekme(K),src:k},P=[[s.x,s.y]];let d=(k.t==='ayna'||(ilk&&var_(K,'sis')))?9:0,q=0,g=[];while(q++<300){const x=s.x,yy=s.y;const dv=tasi(K,s,ADIM);if(s.cin){s.cin=0;P.push([s.x,s.y])}if(!dv)break;const z=K.k.find(z=>!z.st&&z.y0<=0&&z!==s.src&&!g.includes(z)&&uz(s.x,s.y,z.x,z.y)<z.r+5);if(z){g.push(z);h.push(z);if(d--<=0)break}}P.push([s.x,s.y]);y.push(P)}
 if(k.t==='aci')for(const q of K.k)if(q!==k&&!q.st&&uz(q.x,q.y,k.x,k.y)<112+q.r)h.push(q);return{y,h}}
function secenekM(K,n,acik){const r=[],A=acik||Object.keys(TUR);while(r.length<Math.min(n,A.length-2)){const z=K.rng(),s=z<.08+.01*K.n?2:z<.42?1:0;let a=A.filter(t=>TUR[t].r===s&&!r.includes(t)&&(t!=='sari'&&t!=='gizem'));if(!a.length)a=A.filter(t=>!r.includes(t)&&t!=='sari'&&t!=='gizem');r.push(a[Math.floor(K.rng()*a.length)])}return r}
function secenekS(K){const a=Object.keys(SOS).filter(s=>!K.sos.includes(s)),r=[];while(r.length<3&&a.length)r.push(a.splice(Math.floor(K.rng()*a.length),1)[0]);return r}
function ekle(K,t){for(let i=0;i<TUR[t].n;i++)K.cuval.push({t,e:0})}
function cikar(K){let n=0;for(let i=K.cuval.length-1;i>=0&&n<5;i--)if(K.cuval[i].t==='sari'){K.cuval.splice(i,1);n++}}
