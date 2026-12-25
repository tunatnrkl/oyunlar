// Kurallar: çizimden ve sesten bağımsız. Bot (araclar/denge.js) da aynı dosyayı kullanır.
// Konum hücre cinsindendir; tam sayı = hücrenin ortası. y=0 yüzey, zemin y=1'den başlar.
const EN=32,KAT=60,KATS=7,BOY=KAT*KATS+2,METRE=5,TAVAN=-6,ODA_Y=BOY-13;
const MADEN={ // f: göründüğü derinlik oranı
 a:{ad:'Demir',d:30,kg:10,f:0},b:{ad:'Bakır',d:60,kg:10,f:.03},c:{ad:'Gümüş',d:100,kg:10,f:.09},d:{ad:'Altın',d:250,kg:20,f:.16},e:{ad:'Platin',d:750,kg:30,f:.26},
 f:{ad:'Titan',d:2000,kg:40,f:.36},g:{ad:'Zümrüt',d:5000,kg:60,f:.47},h:{ad:'Yakut',d:20000,kg:80,f:.59},i:{ad:'Elmas',d:100000,kg:100,f:.71},j:{ad:'Yıldıztaşı',d:500000,kg:120,f:.84}};
const HAM='abcdefghij',isMaden=c=>c>='a'&&c<='j';
const HAZINE={1:{ad:'Dinozor kemiği',d:1000},2:{ad:'Hazine sandığı',d:5000},3:{ad:'Yaratık iskeleti',d:10000},4:{ad:'Kayıp tılsım',d:50000}};
const FY=[0,750,2000,5000,20000,100000,500000];
const PARCA={
 matkap:{ad:'Matkap',ne:'Daha hızlı kazar',b:'hız',v:[20,28,40,50,70,95,120],l:['Paslı uç','Çelik uç','Altın uç','Zümrüt uç','Yakut uç','Elmas uç','Yıldız uç']},
 govde:{ad:'Gövde',ne:'Daha çok hasar kaldırır',b:'can',v:[10,17,30,50,80,120,180],l:['Teneke','Demir','Tunç','Çelik','Platin','Titan','Kalkanlı']},
 motor:{ad:'Motor',ne:'Daha hızlı uçar, ağır yük taşır',b:'beygir',v:[150,160,170,180,190,200,210],l:['Eski motor','Dört silindir','Turbo','Altı silindir','Sekiz silindir','On iki silindir','Canavar']},
 depo:{ad:'Yakıt deposu',ne:'Daha uzun kalırsın',b:'litre',v:[10,15,25,40,60,100,150],l:['Bidon','Orta depo','Büyük depo','Dev depo','Tanker','Tır deposu','Sıkıştırılmış']},
 sogutucu:{ad:'Radyatör',ne:'Lav ve gaz daha az yakar',b:'% koruma',v:[0,10,25,40,60,80],l:['Yok','Çift fan','Türbin','Çift türbin','Buz gazı','Üçlü türbin'],f:[0,2000,5000,20000,100000,500000]},
 ambar:{ad:'Ambar',ne:'Daha çok maden taşır',b:'parça',v:[7,15,25,40,70,120],l:['Sepet','Orta kasa','Büyük kasa','Dev kasa','Konteyner','Vagon'],f:[0,750,2000,5000,20000,100000]}};
const ESYA={
 yedek:{ad:'Yedek yakıt',ne:'25 litre ekler',f:2000,k:'Yakıt'},tamir:{ad:'Tamir robotu',ne:'30 can onarır',f:7500,k:'Tamir'},
 dinamit:{ad:'Dinamit',ne:'Yakın çevreni patlatır',f:2000,k:'Dinamit'},buyuk:{ad:'Büyük patlayıcı',ne:'Geniş alanı patlatır',f:5000,k:'Bomba'},
 isin:{ad:'Işınlayıcı',ne:'Yüzeyde rastgele bir yere atar',f:2000,k:'Işınla'},aktar:{ad:'Güvenli ışınlayıcı',ne:'Yüzeye yumuşak indirir',f:10000,k:'Eve ışınla'}};
const BINA=[{x:4,k:'kayit',ad:'Kayıt'},{x:8,k:'yakit',ad:'Yakıt'},{x:12,k:'alim',ad:'Alım'},{x:20,k:'garaj',ad:'Garaj'},{x:24,k:'market',ad:'Market'}];
const BAS_X=16,YAKIT_F=1,TAMIR_F=15;
// telsiz: derinlik (hücre), kim, söz, avans
const TELSIZ=[[8,'d','Ben Dayı, bu ocağın sahibi. Kaz, sat, makineni büyüt. Al sana avans.',200],[40,'d','Aferin! Dibe indikçe madenin iyisi çıkar. Bu da harçlığın.',1000],[75,'m','Kimse var mı? Kaya düştü, yol kapandı. Patlayıcı getirin!',0],[110,'d','Az önceki sesi duymadın, tamam mı? Kazmana bak.',3000],
 [140,'m','Lav! Her yer lav! Radyatörsüz inmeyin!',0],[175,'d','Gazlı bölgeye geldin. Toprak gibi durur, sonra bir bakmışsın yoksun.',10000],[230,'m','Dayı bizi bilerek gönderdi. Duyan varsa geri dönsün.',0],[270,'d','O telsizi kapat. Kıskanç insanlar. Al şunu da sus.',50000],
 [320,'m','Burası çok sıcak... Aşağıda biri gülüyor...',0],[365,'d','Bu kadar inen olmadı. Merak ettin değil mi? Gel, tanışalım.',200000],[400,'d','Bir adım daha. Seni bekliyorum.',0]];
const DX=[0,0,1,0,-1],DY=[0,-1,0,1,0];
const katOf=y=>Math.max(0,Math.min(KATS-1,Math.floor((y-1)/KAT)));
function rasgele(t){let a=t>>>0;return()=>{a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
function madenSec(f,r){let t=0;const w=[];for(const k of HAM){const u=f-MADEN[k].f;const v=u<0?0:u<.1?.25+u*7.5:u<.2?1:Math.max(.05,1-(u-.2)*3.6);w.push(v);t+=v}let q=r()*t;for(let i=0;i<w.length;i++)if((q-=w[i])<0)return HAM[i];return'a'}
function haritaYap(tohum){const r=rasgele(tohum),h=Array(EN*BOY).fill('#');
 for(let y=1;y<BOY;y++)for(let x=1;x<EN-1;x++){const i=y*EN+x,f=y/BOY,q=r();if(y<3)continue;
  let c='#',p=.085;if(q<p)c=madenSec(f,r);else if(q<(p+=.055))c='.';else if(q<(p+=f<.07?0:Math.min(.05,.012+f*.05)))c='G';else if(q<(p+=f<.28?0:Math.min(.075,(f-.28)*.16+.012)))c='L';else if(q<(p+=f<.4?0:Math.min(.05,(f-.4)*.1+.008)))c='Z';h[i]=c}
 // damar: madenin yanında aynısı olabilir
 for(let y=3;y<BOY-14;y++)for(let x=1;x<EN-2;x++)if(isMaden(h[y*EN+x])&&r()<.16)h[y*EN+x+1]=h[y*EN+x];
 [['1',7,.05,.9],['2',6,.2,.95],['3',5,.4,.95],['4',3,.65,.95]].forEach(([c,n,a,b])=>{while(n--){const y=Math.floor((a+r()*(b-a))*(ODA_Y-4)),x=2+Math.floor(r()*(EN-4));h[y*EN+x]=c}});
 // ilk iniş boş geçmesin
 for(const[x,y,c]of[[16,2,'a'],[15,3,'a'],[17,4,'b'],[16,5,'a'],[18,5,'a'],[14,5,'b']])h[y*EN+x]=c;
 for(let x=0;x<EN;x++){h[x]='.';h[(BOY-1)*EN+x]='X';h[(BOY-2)*EN+x]='X'}for(let y=1;y<BOY;y++)h[y*EN]=h[y*EN+EN-1]='X';
 for(const b of BINA)for(let a=-1;a<=1;a++)h[EN+b.x+a]='X';
 for(let y=ODA_Y;y<BOY-2;y++)for(let x=3;x<EN-3;x++)h[y*EN+x]='.';
 return h}
const yeniKayit=(tohum=Math.random()*2**32>>>0)=>{const G=Array(EN*BOY).fill(0);for(let i=0;i<EN*2;i++)G[i]=1;return{v:2,tohum,H:haritaYap(tohum),G,px:BAS_X,py:0,para:20,puan:0,yakit:10,can:10,yuk:{},sv:{matkap:0,govde:0,motor:0,depo:0,sogutucu:0,ambar:0},esya:{yedek:0,tamir:0,dinamit:0,buyuk:0,isin:0,aktar:0},msj:0,derin:0,sure:0,dep:200,dev:null,yendi:0,ders:{},mod:'oyun'}};

class Oyun{
 constructor(s){this.s=s;this.ol=[];this.r=Math.random;this.t=0;this.vx=this.vy=0;this.yer=false;this.kaz=null;this.rota=null;this.yon=2;this.ucus=0;this.ates=[];this.bek=0;this.bina=null;this.devBek=2;this.ac(true)}
 olay(ad,v={}){v.ad=ad;this.ol.push(v)}
 c(x,y){return x<0||x>=EN||y>=BOY?'X':y<=0?'.':this.s.H[y*EN+x]}
 koy(x,y,c){this.s.H[y*EN+x]=c}
 gor(x,y){return y<=0||x>=0&&x<EN&&y<BOY&&this.s.G[y*EN+x]}
 sert(x,y){return'XG'.includes(this.c(x,y))}
 dolu(x,y){return x<0||x>=EN||this.c(x,y)!='.'}
 v(k){return PARCA[k].v[this.s.sv[k]]}
 get cx(){return Math.round(this.s.px)}get cy(){return Math.round(this.s.py)}
 get px(){return this.s.px}get py(){return this.s.py}
 get adet(){return Object.values(this.s.yuk).reduce((a,b)=>a+b,0)}
 get kg(){return Object.entries(this.s.yuk).reduce((t,[k,n])=>t+MADEN[k].kg*n,0)}
 get yukDeger(){return Object.entries(this.s.yuk).reduce((t,[k,n])=>t+MADEN[k].d*n,0)}
 get far(){return 3.3}
 derece(y=this.s.py){return Math.round(18+Math.max(0,y)*.9+(Math.max(0,y)/52)**3)}
 get agir(){return 1/(1+this.kg/(700*1.55**this.s.sv.motor))} // yük makineyi yavaşlatır
 get hiz(){return[6.5,7.7,9,10.5,12.3,14.3,16.5][this.s.sv.motor]*Math.max(.45,this.agir)}
 kazSure(y){return .6*20/this.v('matkap')*(1+1.9*y/BOY)}
 get koruma(){return 1-this.v('sogutucu')/100}
 lavH(y){return(3+34*y/BOY)*this.koruma}
 gazH(y){return(6+95*(y/BOY)**2)*this.koruma}
 ac(hep){const s=this.s,x=this.cx,y=this.cy;if(!hep&&this.sonAc==y*EN+x)return;this.sonAc=y*EN+x;const R=this.far;let yeni=0;for(let b=-4;b<=4;b++)for(let a=-4;a<=4;a++){const p=x+a,q=y+b;if(Math.hypot(a,b)>R||p<0||p>=EN||q<0||q>=BOY)continue;const i=q*EN+p;if(!s.G[i]){s.G[i]=1;yeni++;if(HAZINE[s.H[i]])this.olay('hazineGor',{x:p,y:q})}}
  if(y>s.derin){s.derin=y;const m=TELSIZ[s.msj];if(m&&y>=m[0]){s.msj++;s.para+=m[3];this.olay('telsiz',{kim:m[1],s:m[2],p:m[3]})}}
  if(y>=ODA_Y&&!s.dev&&!s.yendi){s.dev={x:EN/2,y:BOY-4,can:260,top:260,faz:1};for(let q=ODA_Y-1;q<BOY;q++)for(let p=0;p<EN;p++)s.G[q*EN+p]=1;this.rota=null;this.olay('devGeldi',{faz:1})}
  return yeni}
 hasar(n,ned){const s=this.s;if(s.mod!='oyun'||n<=0)return;s.can-=n;this.olay('hasar',{n,ned,x:s.px,y:s.py});if(s.can<=0){s.can=0;this.ol2(ned)}}
 ol2(ned){const s=this.s;s.mod='bitti';this.rota=this.kaz=null;this.olay('patladi',{ned,x:s.px,y:s.py})}
 yak(l){const s=this.s;if(s.mod!='oyun')return;s.yakit-=l;if(s.yakit<=0){s.yakit=0;if(s.py>0)this.ol2('yakit');}}
 // ---- hareket: g={x:-1..1,y:-1 uç / 1 kaz}
 adim(dt,g={x:0,y:0}){const s=this.s;this.t+=dt;if(s.mod!='oyun')return;s.sure+=dt;this.ucus=0;
  if(g.x||g.y)this.rota=null;
  if(this.kaz)this.kazAdim(dt);
  else if(this.rota)this.rotaAdim(dt);
  else this.fizik(dt,g);
  if(s.mod!='oyun')return;
  this.yak((this.kaz?.115:this.ucus?.13:s.py<=0?0:.02)*dt*(1+.5*(1-this.agir)));
  this.ac();this.binaBak(g);this.deprem(dt);if(s.dev)this.dovus(dt)}
 fizik(dt,g){const s=this.s,V=this.hiz,yer0=this.yer;
  if(g.x)this.yon=g.x>0?2:4;
  const uc=g.y<0&&s.yakit>0;const hx=g.x*V*.85*(s.yakit>0?1:.4);this.vx+=(hx-this.vx)*Math.min(1,dt*(yer0?14:7));
  if(uc){this.vy-=(13+15*this.agir)*dt;this.vy=Math.max(-V,this.vy);this.ucus=1}else if(g.x&&!yer0)this.ucus=.5;
  this.vy=Math.min(17,this.vy+12.5*dt);
  // yatay
  let nx=s.px+this.vx*dt,duv=0;const y0=Math.round(s.py-.37),y1=Math.round(s.py+.44),d=Math.sign(this.vx);
  if(d){const kx=Math.round(nx+d*.38);if(kx!=Math.round(s.px))for(let y=y0;y<=y1;y++)if(this.dolu(kx,y)){nx=kx-d*.88;this.vx=0;duv=d;break}}s.px=nx;
  // dikey
  let ny=s.py+this.vy*dt;const x0=Math.round(s.px-.34),x1=Math.round(s.px+.34);this.yer=false;
  if(this.vy>=0){const ky=Math.floor(ny+1);if(ky>Math.floor(s.py+.93))for(let x=x0;x<=x1;x++)if(this.dolu(x,ky)){ny=ky-1;const v=this.vy;this.vy=0;this.yer=true;if(v>9.5){this.hasar((v-9.5)*.85,'dusme');if(s.mod!='oyun')return}else if(v>4)this.olay('kon');break}}
  else{const ky=Math.round(ny-.38);if(ky!=Math.round(s.py))for(let x=x0;x<=x1;x++)if(this.dolu(x,ky)){ny=ky+.88;this.vy=0;break}if(ny<TAVAN){ny=TAVAN;this.vy=0}}
  s.py=ny;
  // kazmaya başla
  if(this.yer){const x=this.cx,y=this.cy;if(g.y>0)this.kazBas(x,y+1,3);else if(g.x&&duv==Math.sign(g.x)&&y>0)this.kazBas(x+duv,y,duv>0?2:4)}}
 kazBas(x,y,yon){const s=this.s;if(s.yakit<=0||this.c(x,y)=='.')return false;if(this.sert(x,y)){if(this.t>this.bek){this.bek=this.t+.7;this.olay('sert',{x,y,c:this.c(x,y)})}return false}
  this.yon=yon;this.kaz={x,y,p:0,x0:s.px,y0:s.py,c:this.c(x,y)};this.vx=this.vy=0;return true}
 kazAdim(dt){const s=this.s,k=this.kaz;k.p+=dt/this.kazSure(k.y);const p=Math.min(1,k.p);if(this.yon==3){s.px+=(k.x-s.px)*Math.min(1,dt*18);s.py=k.y0+(k.y-k.y0)*p}else{s.px=k.x0+(k.x-k.x0)*p;s.py=k.y}
  if(p>=1){s.px=k.x;s.py=k.y;this.kaz=null;this.yer=this.dolu(k.x,k.y+1);this.kir(k.x,k.y);if(this.rota)this.rota.yol=null}}
 kir(x,y){const s=this.s,c=this.c(x,y);this.koy(x,y,'.');this.olay('kir',{x,y,c});
  if(isMaden(c)){if(this.adet<this.v('ambar')){s.yuk[c]=(s.yuk[c]||0)+1;s.puan+=MADEN[c].d/10;this.olay('maden',{x,y,c})}else this.olay('dolu',{x,y,c})}
  else if(HAZINE[c]){const h=HAZINE[c];s.para+=h.d;s.puan+=h.d/5;this.olay('hazine',{x,y,c})}
  else if(c=='L'){this.olay('lav',{x,y});this.hasar(this.lavH(y),'lav')}
  else if(c=='Z'){this.olay('gaz',{x,y});this.hasar(this.gazH(y),'gaz')}}
 // ---- dokunulan yere kendi gitsin
 git(x,y){const s=this.s;if(s.mod!='oyun')return false;this.rota={x:Math.max(1,Math.min(EN-2,x)),y:Math.max(-4,Math.min(BOY-3,y)),yol:null,h:Math.hypot(this.vx,this.vy),ilk:true};return true}
 // yukarı ve havadayken yana kazılamaz; görülmeyen hücre toprak sayılır, gizli gaz ele verilmez
 yolBul(hx,hy,uzak){const X=this.cx,Y=this.cy,W=EN,o=5,id=(x,y)=>(y+o)*W+x,H=[[0,X,Y]],u=new Map([[id(X,Y),0]]),il=new Map(),hd=id(hx,hy),dol=this.adet>=this.v('ambar');let en=id(X,Y),ed=Math.hypot(hx-X,hy-Y);
  const gc=(x,y)=>y<=0?'.':this.s.G[y*EN+x]?(this.s.H[y*EN+x]=='Z'?'#':this.s.H[y*EN+x]):'#';
  const it=n=>{let i=H.push(n)-1;while(i){const p=i-1>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}},al=()=>{const b=H[0],s=H.pop();if(H.length){H[0]=s;let i=0;for(;;){let k=2*i+1;if(k>=H.length)break;if(k+1<H.length&&H[k+1][0]<H[k][0])k++;if(H[i][0]<=H[k][0])break;[H[k],H[i]]=[H[i],H[k]];i=k}}return b};
  let n=0,bul=false;while(H.length&&n++<(uzak?14000:2600)){const[d,x,y]=al(),i=id(x,y);if(d>u.get(i))continue;const e=Math.hypot(hx-x,hy-y);if(e<ed-.01){ed=e;en=i}if(i==hd){bul=true;break}
   const c0=gc(x,y+1);for(let k=1;k<5;k++){const a=x+DX[k],b=y+DY[k];if(a<1||a>EN-2||b<-4||b>BOY-3)continue;const c=gc(a,b);let m;
    if(c=='.')m=k==1?.13:.12;else{if('XG'.includes(c)||k==1||(k!=3&&c0=='.'))continue;m=1+(c=='L'?25:0)+(isMaden(c)&&dol?2:0)}
    const j=id(a,b),t=d+m;if(t<(u.get(j)??1e9)){u.set(j,t);il.set(j,i);it([t,a,b])}}}
  const son=bul?hd:en;if(son==id(X,Y))return null;const yol=[];for(let i=son;i!=null&&i!=id(X,Y);i=il.get(i))yol.unshift([i%W,Math.floor(i/W)-o]);return yol}
 rotaAdim(dt){const s=this.s,r=this.rota;
  if(!r.yol||r.i>=r.yol.length){const uz=r.y<=0;const y=this.yolBul(r.x,r.y,uz);if(r.son&&y&&y.length>=r.son&&!r.kaz){this.rotaBit();return}if(!y){if(r.ilk)this.olay('yolYok',{x:r.x,y:r.y});this.rotaBit();return}
   r.yol=[[this.cx,this.cy],...y];r.i=0;r.ilk=false;r.son=r.kaz?0:0}
  const[x,y]=r.yol[r.i];
  if(this.dolu(x,y)){const X=this.cx,Y=this.cy;if(this.sert(x,y)||y<Y){if(r.hata){this.rotaBit();return}r.hata=1;r.yol=null;return}
   if(y==Y&&!this.dolu(X,Y+1)){r.hata=(r.hata||0)+1;r.yol=null;if(r.hata>2)this.rotaBit();return}
   s.px=X;s.py=Y;this.yer=true;r.h=0;r.kaz=1;if(!this.kazBas(x,y,y>Y?3:x>X?2:4))this.rotaBit();return}
  const dx=x-s.px,dy=y-s.py,u=Math.hypot(dx,dy),V=this.hiz;r.h=Math.min(V,(r.h||0)+dt*22);const a=r.h*dt;if(Math.abs(dx)>.05)this.yon=dx>0?2:4;this.ucus=1;
  if(u<=a){s.px=x;s.py=y;r.i++;this.vx=this.vy=0;if(r.i>=r.yol.length){const[p,q]=r.yol[r.yol.length-1];if(p==r.x&&q==r.y||!r.kaz&&true)this.rotaBit();else r.yol=null}}
  else{s.px+=dx/u*a;s.py+=dy/u*a;this.vx=0;this.vy=0}}
 rotaBit(){this.rota=null;this.ucus=0;this.vx=this.vy=0;this.yer=this.dolu(this.cx,this.cy+1);this.olay('vardi')}
 eve(){const a=this.adet?'alim':'yakit';return this.git(BINA.find(b=>b.k==a).x,0)}
 // ---- yüzey
 binaBak(g){const s=this.s,b=s.py>-.1&&s.py<=.01?BINA.find(b=>Math.abs(b.x-s.px)<1.25):null;if(!b){this.bina=null;return}if(this.bina==b.k||this.rota||g.x||g.y||!this.yer&&this.dolu(this.cx,1)&&this.vy>.5)return;this.bina=b.k;
  if(b.k=='yakit'&&s.yakit<2&&s.para<2&&!this.adet){s.yakit=Math.max(s.yakit,4);this.olay('veresiye')}
  this.olay('bina',{k:b.k})}
 sat(){const s=this.s,L=Object.entries(s.yuk).filter(q=>q[1]).sort((a,b)=>a[0]<b[0]?-1:1).map(([c,n])=>({c,n,p:MADEN[c].d*n})),top=L.reduce((t,l)=>t+l.p,0);s.para+=top;s.yuk={};if(top)this.olay('satis',{L,top});return{L,top}}
 yakitF(){return Math.ceil((this.v('depo')-this.s.yakit)*YAKIT_F-1e-6)}
 yakitAl(l=1e9){const s=this.s,b=this.v('depo')-s.yakit,n=Math.min(b,l,s.para/YAKIT_F);if(n<=.01)return false;s.yakit=Math.min(this.v('depo'),s.yakit+n);s.para=Math.max(0,Math.floor(s.para-n*YAKIT_F+1e-6));this.olay('aldi',{k:'yakit'});return true}
 tamirF(){return Math.ceil(this.v('govde')-this.s.can-1e-6)*TAMIR_F}
 tamirAl(){const s=this.s,n=Math.min(Math.ceil(this.v('govde')-s.can),Math.floor(s.para/TAMIR_F));if(n<1)return false;s.can=Math.min(this.v('govde'),s.can+n);s.para-=n*TAMIR_F;this.olay('aldi',{k:'tamir'});return true}
 fiyat(k,l=this.s.sv[k]+1){return(PARCA[k].f||FY)[l]}
 al(k,l=this.s.sv[k]+1){const s=this.s,f=this.fiyat(k,l);if(l>=PARCA[k].v.length||l<=s.sv[k]||s.para<f)return false;s.para-=f;s.sv[k]=l;if(k=='depo')s.yakit=this.v('depo');if(k=='govde')s.can=this.v('govde');this.olay('aldi',{k});return true}
 esyaAl(k){const s=this.s;if(s.para<ESYA[k].f||s.esya[k]>=9)return false;s.para-=ESYA[k].f;s.esya[k]++;this.olay('aldi',{k});return true}
 kullan(k){const s=this.s;if(s.mod!='oyun'||!s.esya[k])return false;
  if(k=='yedek'){if(s.yakit>this.v('depo')-1)return false;s.yakit=Math.min(this.v('depo'),s.yakit+25)}
  if(k=='tamir'){if(s.can>this.v('govde')-1)return false;s.can=Math.min(this.v('govde'),s.can+30)}
  if(k=='dinamit'||k=='buyuk'){if(s.py<.5)return false;this.patlat(this.cx,this.cy,k=='buyuk'?2.9:1.5,k=='buyuk'?95:38)}
  if(k=='isin'||k=='aktar'){this.kaz=this.rota=null;this.vx=this.vy=0;this.ates=[];if(k=='aktar'){s.px=BAS_X;s.py=0;this.yer=true}else{s.px=2+Math.floor(this.r()*(EN-4));s.py=-4.6-this.r()*1.2}this.bina=null}
  s.esya[k]--;this.olay('kullandi',{k,x:s.px,y:s.py});return true}
 patlat(x,y,R,g){const s=this.s;this.kaz=null;s.px=x;s.py=y;if(this.rota)this.rota.yol=null;for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++){const p=x+a,q=y+b;if(Math.hypot(a,b)>R||q<1||q>BOY-3||p<1||p>EN-2||q==1&&this.c(p,q)=='X')continue;if(this.c(p,q)!='.')this.koy(p,q,'.')}this.sonAc=-1;
  if(s.dev&&Math.hypot(s.dev.x-x,s.dev.y-y)<R+2.2)this.devVur(g)}
 // ---- deprem: bazı tüneller çöker, ama yüzeye giden yol hep kalır
 deprem(dt){const s=this.s;if(s.py<12||s.dev)return;if((s.dep-=dt)>0)return;s.dep=170+this.r()*190;const X=this.cx,Y=this.cy,ac=[];for(let y=4;y<ODA_Y-1;y++)for(let x=1;x<EN-1;x++)if(s.H[y*EN+x]=='.'&&s.G[y*EN+x]&&Math.hypot(x-X,y-Y)>5&&this.r()<.07)ac.push([x,y]);
  for(const[x,y]of ac)this.koy(x,y,'#');
  const yol=()=>{const g=new Set([Y*EN+X]),q=[[X,Y]];while(q.length){const[x,y]=q.pop();if(y<=0)return true;for(let d=1;d<5;d++){const a=x+DX[d],b=y+DY[d],i=b*EN+a;if(!g.has(i)&&this.c(a,b)=='.'){g.add(i);q.push([a,b])}}}return false};
  let n=ac.length;while(n&&!yol()){const[x,y]=ac[--n];this.koy(x,y,'.')}
  if(this.rota)this.rota.yol=null;this.olay('deprem',{n})}
 // ---- dipteki kapışma
 devVur(n){const d=this.s.dev;if(!d||this.t<(d.don||0))return;d.can-=n;this.olay('devVuruldu',{n,x:d.x,y:d.y});if(d.can>0)return;
  if(d.faz==1){Object.assign(d,{faz:2,can:420,top:420});d.don=this.t+2.5;this.ates=[];this.olay('devGeldi',{faz:2})}else{const s=this.s;s.dev=null;s.yendi=1;this.ates=[];s.para+=1000000;s.puan+=1000000;s.mod='son';this.olay('yendi',{x:d.x,y:d.y})}}
 dovus(dt){const s=this.s,d=s.dev,oda=s.py>ODA_Y-1;if(!oda){this.ates=[];return}const don=this.t<(d.don||0),R=d.faz==1?1:1.6;
  if(!don){const h=(d.faz==1?2.4:3.1),yn=Math.sin(this.t*.7)>-.35?Math.sign(s.px-d.x):-Math.sign(s.px-d.x);d.x=Math.max(4.5,Math.min(EN-5.5,d.x+yn*h*dt));d.y=BOY-3.6-R*.6-Math.abs(Math.sin(this.t*(d.faz==1?2.4:1.7)))*(d.faz==1?.8:2.2);
   this.devBek-=dt;if(this.devBek<=0){this.devBek=d.faz==1?1.7:1.5;const a=Math.atan2(s.py-d.y,s.px-d.x);for(const e of d.faz==1?[0]:[-.32,0,.32])this.ates.push({x:d.x,y:d.y,vx:Math.cos(a+e)*5.6,vy:Math.sin(a+e)*5.6,o:4});this.olay('ates',{x:d.x,y:d.y})}
   const u=Math.hypot(s.px-d.x,s.py-d.y);if(u<R+.75){this.devVur((8+7*s.sv.matkap)*dt);if(!s.dev)return;this.hasar((d.faz==1?5:8)*dt,'dev');this.deliyor=true}else this.deliyor=false}
  this.ates=this.ates.filter(f=>{f.x+=f.vx*dt;f.y+=f.vy*dt;f.o-=dt;if(s.mod=='oyun'&&Math.hypot(f.x-s.px,f.y-s.py)<.62){this.hasar((d.faz==1?11:15)*(.45+.55*this.koruma),'ates');return false}return f.o>0&&this.c(Math.round(f.x),Math.round(f.y))=='.'})}
}
if(typeof module!='undefined')module.exports={Oyun,yeniKayit,MADEN,HAZINE,PARCA,ESYA,BINA,EN,BOY,KAT,ODA_Y,DX,DY,isMaden,katOf,HAM};
