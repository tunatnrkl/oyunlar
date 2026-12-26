// Kurallar: çizimden ve sesten bağımsız. Bot (araclar/denge.js) da aynı dosyayı kullanır.
// Konum hücre cinsindendir; tam sayı = hücrenin ortası. y=0 yüzey, zemin y=1'den başlar.
// 1 hücre = 12,5 ft; m, f gibi derinlikler hücre sayısıdır (Motherload'daki ft / 12,5). p: puan, m: ilk göründüğü derinlik
// EN: ilk sürümler 32 kareydi; KEN kadar iki yana eklendi (genislet)
const EN=48,KEN=8,KAT=85,KATS=7,BOY=KAT*KATS+2,FT=12.5,METRE=3.81,TAVAN=-6,ODA_Y=BOY-13;
const MADEN={
 a:{ad:'Demir',d:30,kg:10,p:150,m:-130},b:{ad:'Bakır',d:60,kg:10,p:300,m:-80},c:{ad:'Gümüş',d:100,kg:10,p:500,m:-30},d:{ad:'Altın',d:250,kg:20,p:1250,m:0},e:{ad:'Platin',d:750,kg:30,p:3750,m:60},
 f:{ad:'Titan',d:2000,kg:40,p:10000,m:125},g:{ad:'Zümrüt',d:5000,kg:60,p:25000,m:190},h:{ad:'Yakut',d:20000,kg:80,p:100000,m:255},i:{ad:'Elmas',d:100000,kg:100,p:500000,m:320},j:{ad:'Yıldıztaşı',d:500000,kg:120,p:500000,m:385}};
const HAM='abcdefghij',isMaden=c=>c>='a'&&c<='j',HAZ_P=500000,ODUL=28500000,KAYA_Y=66,LAV_Y=240,GAZ_Y=380;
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
const BINA=[{x:10,k:'kayit',ad:'Kayıt'},{x:15,k:'yakit',ad:'Yakıt'},{x:20,k:'alim',ad:'Alım'},{x:29,k:'garaj',ad:'Garaj'},{x:34,k:'market',ad:'Market'}];
const BAS_X=24,YAKIT_F=1,YAK=.33,TAMIR_F=15;
// telsiz: derinlik (hücre), kim, söz, avans
const TELSIZ=[[40,'d','Ben Dayı, bu ocağın sahibi. İyi gidiyorsun! Al sana ikramiye.',1000],[80,'d','Bu derinliğe inen az. Kazmaya devam et, ikramiyen hesabında.',3000],[140,'m','Gözler... Karanlıkta gözler var! Beni duyan var mı?',0],
 [280,'d','Aşağıda gaz cepleri var. Toprağa benzer, kazınca patlar. Şu parayla makineni sağlamlaştır.',25000],[328,'m','Makinem sıkıştı, çıkamıyorum... Biri yardım etsin!',0],[360,'m','Bulduk! Aşağısı maden dolu! Dur, o ses de ne?',0],
 [464,'d','Bu kadar yeter. Göstergen bozuldu bile. Hemen geri dön!',0],[560,'d','Son kez söylüyorum, yukarı çık. Yoksa olacaklardan ben sorumlu değilim.',0]];
const DX=[0,0,1,0,-1],DY=[0,-1,0,1,0];
const katOf=y=>Math.max(0,Math.min(KATS-1,Math.floor((y-1)/KAT)));
function rasgele(t){let a=t>>>0;return()=>{a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
function madenSec(y,r){let t=0;const w=[];for(const k of HAM){const u=y-MADEN[k].m;const v=u<0?0:Math.min(1,.05+u/110)*Math.max(.05,1-Math.max(0,u-170)/240);w.push(v);t+=v}let q=r()*t;for(let i=0;i<w.length;i++)if((q-=w[i])<0)return HAM[i];return'a'}
function haritaYap(tohum){const r=rasgele(tohum),h=Array(EN*BOY).fill('#');
 for(let y=2;y<BOY;y++)for(let x=1;x<EN-1;x++){const q=r(),art=(b,a,k,u)=>y<b?0:Math.min(u,a+(y-b)*k);
  let c='#',p=.085;if(q<p)c=madenSec(y,r);else if(q<(p+=.055))c='.';else if(q<(p+=art(KAYA_Y,.015,.00015,.075)))c='G';else if(q<(p+=art(LAV_Y,.012,.0003,.07)))c='L';else if(q<(p+=art(GAZ_Y,.008,.00015,.03)))c='Z';h[y*EN+x]=c}
 // damar: madenin yanında aynısı olabilir
 for(let y=3;y<BOY-14;y++)for(let x=1;x<EN-2;x++)if(isMaden(h[y*EN+x])&&r()<.16)h[y*EN+x+1]=h[y*EN+x];
 [['1',10,76],['2',9,76],['3',7,104],['4',4,88]].forEach(([c,n,a])=>{while(n--){const y=Math.floor(a+r()*(ODA_Y-6-a)),x=2+Math.floor(r()*(EN-4));h[y*EN+x]=c}});
 for(let x=0;x<EN;x++){h[x]='.';h[(BOY-1)*EN+x]='X';h[(BOY-2)*EN+x]='X'}for(let y=1;y<BOY;y++)h[y*EN]=h[y*EN+EN-1]='X';
 for(const b of BINA)for(let a=-1;a<=1;a++)h[EN+b.x+a]='X';
 for(let y=ODA_Y;y<BOY-2;y++)for(let x=KEN+3;x<EN-KEN-3;x++)h[y*EN+x]='.';
 return h}
const yeniKayit=(tohum=Math.random()*2**32>>>0)=>{const G=Array(EN*BOY).fill(0);for(let i=0;i<EN*2;i++)G[i]=1;return{v:4,tur:1,tohum,H:haritaYap(tohum),G,px:BAS_X,py:0,para:20,puan:0,yakit:10,can:10,yuk:{},sv:{matkap:0,govde:0,motor:0,depo:0,sogutucu:0,ambar:0},esya:{yedek:0,tamir:0,dinamit:0,buyuk:0,isin:0,aktar:0},msj:0,derin:0,sure:0,dev:null,yendi:0,ders:{},enkaz:null,kaza:null,isaret:[],mod:'oyun'}};
// 32 karelik kaydı 48'e taşır: eski harita ortada kalır, iki yanı yeni kazılır, binalar yeni yerine geçer
function genislet(s){const W=32,H=haritaYap((s.tohum^0x5bd1e995)>>>0),G=Array(EN*BOY).fill(0);for(let i=0;i<EN*2;i++)G[i]=1;
 for(let y=1;y<BOY;y++)for(let x=1;x<W-1;x++){const c=s.H[y*W+x],j=y*EN+x+KEN;if(s.G[y*W+x])G[j]=1;if(y==1){if(H[j]!='X')H[j]=c=='X'?'#':c}else H[j]=c}
 const o=yeniKayit(s.tohum);Object.assign(o,s,{v:4,H,G,px:s.px+KEN,dev:s.dev?{...s.dev,x:s.dev.x+KEN}:null});if(o.py>0&&o.py<1.6&&H[EN+Math.round(o.px)]=='X')o.py=0;return o}
// patlayan makinenin yükünün yarısı, patladığı yerde kalır
function enkazBirak(olu,s){const yuk={};let n=0;for(const[c,a]of Object.entries(olu.yuk||{}))if(a>(s.yuk[c]||0)){yuk[c]=Math.ceil((a-(s.yuk[c]||0))/2);n+=yuk[c]}
 const x=Math.max(1,Math.min(EN-2,Math.round(olu.px))),y=Math.min(BOY-3,Math.round(olu.py));s.enkaz=n&&y>0?{x,y,yuk}:olu.enkaz||null;s.isaret=olu.isaret||s.isaret;return s}

class Oyun{
 constructor(s){this.s=s;this.ol=[];this.r=Math.random;this.t=0;this.vx=this.vy=0;this.yer=false;this.kaz=null;this.rota=null;this.yon=2;this.ucus=0;this.ates=[];this.bek=0;this.bina=null;this.devBek=2;this.gazIzin=0;this.pompa=0;this.onar=false;this.akis=0;this.ac(true)}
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
 get yukDeger(){return Object.entries(this.s.yuk).reduce((t,[k,n])=>t+this.deger(k)*n,0)}
 deger(c){return Math.floor(MADEN[c].d/this.s.tur)} // her yeni turda madenler ucuzlar
 get far(){return 3.3}
 derece(y=this.s.py){const q=Math.max(0,y)*.7;return Math.round(18+q*.9+(q/52)**3)}
 get agir(){return 1/(1+this.kg/(700*1.55**this.s.sv.motor))} // yük makineyi yavaşlatır
 get hiz(){return[8,9.4,11,12.8,14.8,17,19.5][this.s.sv.motor]*Math.max(.45,this.agir)}
 kazSure(y){return .6*20/this.v('matkap')*(1+1.9*y/BOY)}
 get koruma(){return 1-this.v('sogutucu')/100}
 lavH(){return Math.round((this.r()<.5?58:41)*this.koruma)}
 gazH(y){return Math.round((y*FT-3000)/15*this.koruma)}
 // bir gaz cebinin şu an götüreceği can; ol: öldürür mü
 gazTehlike(y=this.cy){const n=this.gazH(Math.max(GAZ_Y,y));return{n,ol:n>=this.s.can}}
 // gaz bölgesine girmeden sorulur: 1 ilk kez, 2 ölümcülken. true dönerse makine durur
 gazSor(y){const s=this.s;if(this.sorma||y<GAZ_Y||s.dev)return false;const g=this.gazTehlike(y),k=g.ol?2:s.ders.gaz?0:1;if(k<=this.gazIzin)return false;this.gazSordu=1;this.olay('gazUyari',{n:g.n,ol:g.ol,can:s.can,y});return true}
 // yüzeye çıkmaya yetecek yakıt, biraz payıyla
 get donus(){const s=this.s;return s.py<=0?0:(s.py/this.hiz*1.25+1.2)*YAK*(1+.5*(1-this.agir))}
 ac(hep){const s=this.s,x=this.cx,y=this.cy;if(!hep&&this.sonAc==y*EN+x)return;this.sonAc=y*EN+x;const R=this.far;let yeni=0;for(let b=-4;b<=4;b++)for(let a=-4;a<=4;a++){const p=x+a,q=y+b;if(Math.hypot(a,b)>R||p<0||p>=EN||q<0||q>=BOY)continue;const i=q*EN+p;if(!s.G[i]){s.G[i]=1;yeni++}}
  if(y>s.derin){s.derin=y;const m=TELSIZ[s.msj];if(m&&y>=m[0]){s.msj++;s.para+=m[3];this.olay('telsiz',{kim:m[1],s:m[2],p:m[3]})}}
  if(y>=GAZ_Y&&!this.gazSordu)this.gazSor(y);
  const e=s.enkaz;if(e&&e.x==x&&e.y==y){let n=0;for(const c of Object.keys(e.yuk).sort().reverse())while(e.yuk[c]>0&&this.adet<this.v('ambar')){e.yuk[c]--;s.yuk[c]=(s.yuk[c]||0)+1;n++}if(!Object.values(e.yuk).some(q=>q>0))s.enkaz=null;this.olay('enkaz',{n,kaldi:!!s.enkaz,x,y})}
  if(y>=ODA_Y&&!s.dev&&!s.yendi){s.dev={x:EN/2,y:BOY-4.2,can:1000*s.tur,top:1000*s.tur,faz:1};this.odaAc();this.rota=null;this.olay('devGeldi',{faz:1})}
  return yeni}
 hasar(n,ned){const s=this.s;if(s.mod!='oyun'||n<=0)return;s.kaza={ned,n,can:s.can,y:s.py};s.can-=n;this.olay('hasar',{n,ned,x:s.px,y:s.py});if(s.can<=0){s.can=0;this.ol2(ned)}}
 ol2(ned){const s=this.s;s.mod='bitti';this.rota=this.kaz=null;this.olay('patladi',{ned,x:s.px,y:s.py})}
 yak(l){const s=this.s;if(s.mod!='oyun')return;s.yakit-=l;if(s.yakit<=0){s.yakit=0;s.kaza={ned:'yakit',n:Math.ceil(this.donus),can:s.can,y:s.py};this.ol2('yakit')}}
 // ---- hareket: g={x:-1..1,y:-1 uç / 1 kaz}
 adim(dt,g={x:0,y:0}){const s=this.s;this.t+=dt;if(s.mod!='oyun')return;s.sure+=dt;this.ucus=0;
  if(g.x||g.y)this.rota=null;
  if(this.kaz)this.kazAdim(dt);
  else if(this.rota)this.rotaAdim(dt);
  else this.fizik(dt,g);
  if(s.mod!='oyun')return;
  this.yak((this.kaz||this.ucus?YAK:s.py<=0?0:.05)*dt*(1+.5*(1-this.agir)));
  this.ac();this.binaBak(g,dt);if(s.dev)this.dovus(dt)}
 fizik(dt,g){const s=this.s,V=this.hiz,yer0=this.yer;
  if(g.x)this.yon=g.x>0?2:4;
  const uc=g.y<0&&s.yakit>0;const hx=g.x*V*.85*(s.yakit>0?1:.4);this.vx+=(hx-this.vx)*Math.min(1,dt*(yer0?14:7));
  if(uc){this.vy-=(16+16*this.agir)*dt;this.vy=Math.max(-V,this.vy);this.ucus=1}else if(g.x&&!yer0)this.ucus=.5;
  this.vy=Math.min(17,this.vy+12.5*dt);
  if(uc||this.vy<=0){this.vs=Math.max(0,this.vy);if(this.vy<=0)this.firla=0}else this.vs=Math.min(34,(this.vs||0)+12.5*dt); // vs: serbest düşüş hızı
  // yatay
  let nx=s.px+this.vx*dt,duv=0;const y0=Math.round(s.py-.37),y1=Math.round(s.py+.44),d=Math.sign(this.vx);
  if(d){const kx=Math.round(nx+d*.38);if(kx!=Math.round(s.px))for(let y=y0;y<=y1;y++)if(this.dolu(kx,y)){nx=kx-d*.88;this.vx=0;duv=d;break}}s.px=nx;
  // dikey
  let ny=s.py+this.vy*dt;const x0=Math.round(s.px-.34),x1=Math.round(s.px+.34);this.yer=false;
  if(this.vy>=0){const ky=Math.floor(ny+1);if(ky>Math.floor(s.py+.93))for(let x=x0;x<=x1;x++)if(this.dolu(x,ky)){ny=ky-1;const v=this.vs;this.vy=this.vs=0;this.yer=true;if(this.firla||v>7.5){this.hasar(this.firla?5+Math.floor(this.r()*5):Math.min(8,3+Math.floor((v-7.5)/5.2)),'dusme');this.firla=0;if(s.mod!='oyun')return}else if(v>4)this.olay('kon');break}}
  else{const ky=Math.round(ny-.38);if(ky!=Math.round(s.py))for(let x=x0;x<=x1;x++)if(this.dolu(x,ky)){ny=ky+.88;this.vy=0;break}if(ny<TAVAN){ny=TAVAN;this.vy=0}}
  s.py=ny;
  // kazmaya başla
  if(this.yer){const x=this.cx,y=this.cy;if(g.y>0)this.kazBas(x,y+1,3);else if(g.x&&duv==Math.sign(g.x)&&y>0)this.kazBas(x+duv,y,duv>0?2:4)}}
 kazBas(x,y,yon){const s=this.s;if(s.yakit<=0||this.c(x,y)=='.')return false;if(this.sert(x,y)){if(this.t>this.bek){this.bek=this.t+.7;this.olay('sert',{x,y,c:this.c(x,y)})}return false}
  if(this.gazSor(y))return false;
  this.yon=yon;this.kaz={x,y,p:0,x0:s.px,y0:s.py,c:this.c(x,y)};this.vx=this.vy=this.vs=0;return true}
 kazAdim(dt){const s=this.s,k=this.kaz;k.p+=dt/this.kazSure(k.y);const p=Math.min(1,k.p);if(this.yon==3){s.px+=(k.x-s.px)*Math.min(1,dt*18);s.py=k.y0+(k.y-k.y0)*p}else{s.px=k.x0+(k.x-k.x0)*p;s.py=k.y}
  if(p>=1){s.px=k.x;s.py=k.y;this.kaz=null;this.yer=this.dolu(k.x,k.y+1);this.kir(k.x,k.y);if(this.rota)this.rota.yol=null}}
 kir(x,y){const s=this.s,c=this.c(x,y);this.koy(x,y,'.');this.olay('kir',{x,y,c});
  if(isMaden(c)){if(this.adet<this.v('ambar')){s.yuk[c]=(s.yuk[c]||0)+1;s.puan+=MADEN[c].p*s.tur;this.olay('maden',{x,y,c})}else this.olay('dolu',{x,y,c})}
  else if(HAZINE[c]){const h=HAZINE[c];s.para+=h.d;s.puan+=HAZ_P*s.tur;this.olay('hazine',{x,y,c})}
  else if(c=='L'){this.olay('lav',{x,y});this.hasar(this.lavH(y),'lav')}
  else if(c=='Z'){this.olay('gaz',{x,y});this.hasar(this.gazH(y),'gaz')}}
 // ---- hedefe kendi gitme: yalnızca bot ve sınama kullanır, oyunda yoktur
 git(x,y){const s=this.s;if(s.mod!='oyun')return false;this.rota={x:Math.max(1,Math.min(EN-2,x)),y:Math.max(-4,Math.min(BOY-3,y)),yol:null,h:Math.hypot(this.vx,this.vy),ilk:true};return true}
 // yukarı ve havadayken yana kazılamaz; görülmeyen hücre toprak sayılır, gizli gaz ele verilmez
 yolBul(hx,hy,uzak){const X=this.cx,Y=this.cy,W=EN,o=5,id=(x,y)=>(y+o)*W+x,H=[[0,X,Y]],u=new Map([[id(X,Y),0]]),il=new Map(),hd=id(hx,hy),dol=this.adet>=this.v('ambar');let en=id(X,Y),ed=Math.hypot(hx-X,hy-Y);
  const gc=(x,y)=>y<=0?'.':this.s.G[y*EN+x]?(this.s.H[y*EN+x]=='Z'?'#':this.s.H[y*EN+x]):'#';
  const it=n=>{let i=H.push(n)-1;while(i){const p=i-1>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}},al=()=>{const b=H[0],s=H.pop();if(H.length){H[0]=s;let i=0;for(;;){let k=2*i+1;if(k>=H.length)break;if(k+1<H.length&&H[k+1][0]<H[k][0])k++;if(H[i][0]<=H[k][0])break;[H[k],H[i]]=[H[i],H[k]];i=k}}return b};
  let n=0,bul=false;while(H.length&&n++<(uzak?30000:2600)){const[d,x,y]=al(),i=id(x,y);if(d>u.get(i))continue;const e=Math.hypot(hx-x,hy-y);if(e<ed-.01){ed=e;en=i}if(i==hd){bul=true;break}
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
 rotaBit(){this.rota=null;this.vs=this.firla=0;this.ucus=0;this.vx=this.vy=0;this.yer=this.dolu(this.cx,this.cy+1);this.olay('vardi')}
 // ---- yüzey
 // Dükkânlar oyunu durdurmaz: kayıt ve alım geçerken, yakıt durunca akar; garaj ve market durunca açılır
 binaBak(g,dt){const s=this.s;this.akis=0;if(s.py<=.01)this.gazIzin=this.gazSordu=0;const b=s.py>-.9&&s.py<=.01?BINA.find(b=>Math.abs(b.x-s.px)<(this.bina==b.k?1.75:1.35)):null;
  if((b?b.k:null)!=this.bina){const e=this.bina,h=this.hizmet;this.bina=b?b.k:null;this.hizmet=0;this.durak=0;this.onar=false;this.pompa=0;if(e){this.olay('binaCik',{k:e});if(h&&e!='kayit')this.dukkandanCik()}}
  if(!b||this.rota)return;const dur=!g.x&&!g.y&&this.yer;
  if(b.k=='kayit'){if(!this.hizmet){this.hizmet=1;this.olay('kayit',{ok:!this.caresiz})}}
  else if(b.k=='alim'){if(this.adet){this.hizmet=1;this.sat()}}
  else if(b.k=='yakit'){if(dur&&s.para>0&&s.yakit<this.v('depo')-.01){this.akis=1;this.hizmet=1;this.pompa+=Math.max(9,this.v('depo')/1.8)*dt;const n=Math.floor(this.pompa);if(n){this.pompa-=n;this.yakitAl(n)}if(s.yakit>=this.v('depo')-.01||s.para<=0)this.olay('pompaBitti',{dolu:s.yakit>=this.v('depo')-.01})}}
  else{if(dur&&!this.durak){this.durak=1;this.hizmet=1;this.olay('bina',{k:b.k})}
   if(this.onar){this.pompa+=Math.max(120,this.v('govde')*TAMIR_F/2)*dt;const n=Math.floor(this.pompa);if(n){this.pompa-=n;this.tamirAl(n)}if(!this.tamirF()||s.para<1){this.onar=false;this.olay('onarBitti',{tam:!this.tamirF()})}}}}
 sat(){const s=this.s,L=Object.entries(s.yuk).filter(q=>q[1]).sort((a,b)=>a[0]<b[0]?-1:1).map(([c,n])=>({c,n,p:this.deger(c)*n})),top=L.reduce((t,l)=>t+l.p,0);s.para+=top;s.yuk={};if(top)this.olay('satis',{L,top});return{L,top}}
 get caresiz(){const s=this.s;return s.yakit<3&&s.para<3&&!this.adet} // bu halde kayıt alınırsa oyun kilitlenir
 yakitF(){return Math.ceil((this.v('depo')-this.s.yakit)*YAKIT_F-1e-6)}
 yakitAl(l=1e9){const s=this.s,b=this.v('depo')-s.yakit,n=Math.min(b,l,s.para/YAKIT_F);if(n<=.01)return false;s.yakit=Math.min(this.v('depo'),s.yakit+n);s.para=Math.max(0,Math.floor(s.para-n*YAKIT_F+1e-6));return true}
 tamirF(){return Math.ceil((this.v('govde')-this.s.can)*TAMIR_F-1e-6)}
 tamirAl(l=1e9){const s=this.s,n=Math.min(this.tamirF(),l,s.para);if(n<1)return false;s.can=Math.min(this.v('govde'),s.can+n/TAMIR_F);if(!this.tamirF())s.can=this.v('govde');s.para-=n;return true}
 fiyat(k,l=this.s.sv[k]+1){return(PARCA[k].f||FY)[l]}
 al(k,l=this.s.sv[k]+1){const s=this.s,f=this.fiyat(k,l);if(l>=PARCA[k].v.length||l<=s.sv[k]||s.para<f)return false;s.para-=f;s.sv[k]=l;if(k=='depo')s.yakit=this.v('depo');if(k=='govde')s.can=this.v('govde');this.olay('aldi',{k});return true}
 esyaAl(k){const s=this.s;if(s.para<ESYA[k].f||s.esya[k]>=99)return false;s.para-=ESYA[k].f;s.esya[k]++;this.olay('aldi',{k});return true}
 kullan(k){const s=this.s;if(s.mod!='oyun'||!s.esya[k])return false;
  if(k=='yedek'){if(s.yakit>this.v('depo')-1)return false;s.yakit=Math.min(this.v('depo'),s.yakit+25)}
  if(k=='tamir'){if(s.can>this.v('govde')-1)return false;s.can=Math.min(this.v('govde'),s.can+30)}
  if(k=='dinamit'||k=='buyuk'){if(s.py<.5)return false;this.patlat(this.cx,this.cy,k=='buyuk'?2.9:1.5,k=='buyuk'?240:120)}
  if(k=='isin'||k=='aktar'){this.kaz=this.rota=null;this.vx=this.vy=0;this.ates=[];if(k=='aktar'){s.px=BAS_X;s.py=0;this.yer=true}else{s.px=2+Math.floor(this.r()*(EN-4));s.py=-4.6-this.r()*1.2;this.firla=1;this.vs=0}this.bina=null}
  s.esya[k]--;this.olay('kullandi',{k,x:s.px,y:s.py});return true}
 patlat(x,y,R,g){const s=this.s;this.kaz=null;s.px=x;s.py=y;if(this.rota)this.rota.yol=null;for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++){const p=x+a,q=y+b;if(Math.hypot(a,b)>R||q<1||q>BOY-3||p<1||p>EN-2||q==1&&this.c(p,q)=='X')continue;if(this.c(p,q)!='.')this.koy(p,q,'.')}this.sonAc=-1;
  if(s.dev){const u=Math.hypot(s.dev.x-x,s.dev.y-y)-(s.dev.faz==1?1:1.6);if(u<R+.8)this.devVur(Math.round(g*Math.max(.3,Math.min(1,1.25-u*.3))))}}
 odaAc(){for(let q=ODA_Y-1;q<BOY;q++)for(let p=KEN+2;p<EN-KEN-2;p++)this.s.G[q*EN+p]=1}
 // ---- deprem: puan 100.000 olunca, dükkândan her çıkışta %5; yeraltı baştan karışır
 dukkandanCik(){const s=this.s;if(s.puan<1e5||this.r()>=.05)return false;s.tohum=this.r()*2**32>>>0;s.H=haritaYap(s.tohum);s.G.fill(0);for(let i=0;i<EN*2;i++)s.G[i]=1;if(s.dev)this.odaAc();s.isaret=[];this.rota=this.kaz=null;this.sonAc=-1;this.ac();this.olay('deprem');return true}
 // ---- dipteki kapışma: yalnızca patlayıcı işler
 devVur(n){const s=this.s,d=s.dev;if(!d||this.t<(d.don||0))return;d.can-=n;this.olay('devVuruldu',{n,x:d.x,y:d.y});if(d.can>0)return;
  if(d.faz==1){Object.assign(d,{faz:2,can:2000*s.tur,top:2000*s.tur,lz:null,kol:0});d.don=this.t+2.5;this.ates=[];this.olay('devGeldi',{faz:2})}else{s.dev=null;s.yendi=1;this.ates=[];s.mod='son';this.olay('yendi',{x:d.x,y:d.y})}}
 dovus(dt){const s=this.s,d=s.dev,T=s.tur,iki=d.faz==2,R=iki?1.6:1;if(s.py<ODA_Y-1){this.ates=[];d.lz=null;d.kol=0;return}
  if(this.t>=(d.don||0)){const dx=s.px-d.x,dy=s.py-d.y,u=Math.hypot(dx,dy);d.y=BOY-3.6-R*.6;d.yon=dx<0?-1:1;if(!d.lz&&!d.kol&&Math.abs(dx)>.6)d.x=Math.max(KEN+4.5,Math.min(EN-KEN-5.5,d.x+Math.sign(dx)*(iki?2.2:1.8)*dt));
   if(d.lz){const l=d.lz;l.t-=dt;if(l.t<.3&&!l.v){l.v=1;this.olay('ates',{x:d.x,y:d.y});if(dx*Math.cos(l.a)+dy*Math.sin(l.a)>0&&Math.abs(dy*Math.cos(l.a)-dx*Math.sin(l.a))<.7)this.hasar(20*T,'lazer')}if(l.t<=0)d.lz=null}
   else if(d.kol){d.kol-=dt;if(d.kol<=.2&&!d.kv){d.kv=1;if(u<R+1.8)this.hasar((iki?25:15)*T,'kol')}if(d.kol<=0)d.kol=0}
   else if((this.devBek-=dt)<=0){if(u<R+1.6){d.kol=.65;d.kv=0;this.devBek=1.1}else if(iki){this.ates.push({x:d.x+d.yon*1.2,y:d.y,vx:d.yon*3.6,vy:-3,o:7});this.devBek=2.2;this.olay('ates',{x:d.x,y:d.y})}else{d.lz={t:1.1,a:Math.atan2(dy,dx),v:0};this.devBek=1.8}}
   if(u<R+.5&&this.t>(this.temas||0)&&s.mod=='oyun'){this.temas=this.t+.7;this.hasar(4*T,'dev');this.rota=this.kaz=null;this.vx=(dx<0?-1:1)*8;this.vy=-3.5}}
  this.ates=this.ates.filter(f=>{f.vy+=12*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.o-=dt;if(f.y>BOY-3.3){f.y=BOY-3.3;f.vy=-6.8}if(s.mod=='oyun'&&Math.hypot(f.x-s.px,f.y-s.py)<.75){this.hasar(25*T,'ates');return false}return f.o>0&&f.x>KEN+2.6&&f.x<EN-KEN-3.6})}
}
// kazanınca: yalnızca puan ve tur sayısı kalır
const yeniTur=s=>Object.assign(yeniKayit(),{puan:s.puan,tur:Math.min(99,s.tur+1)});
if(typeof module!='undefined')module.exports={genislet,enkazBirak,GAZ_Y,BAS_X,KEN,YAK,Oyun,yeniKayit,yeniTur,MADEN,HAZINE,PARCA,ESYA,BINA,EN,BOY,KAT,ODA_Y,DX,DY,isMaden,katOf,HAM};
