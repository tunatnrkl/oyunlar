// Kurallar: çizimden ve sesten bağımsız. Bot (araclar/denge.js) da aynı dosyayı kullanır.
const EN=32, KAT=34, KATS=7, BOY=1+KAT*KATS+2, METRE=10;
const KATLAR=[
 {ad:'Kızıl Toprak',soz:'Yumuşak, serin, bereketli.',yeni:'Kömür ve bakır'},
 {ad:'Islak Kil',soz:'Su cepleri makineyi serinletir.',yeni:'Kalay'},
 {ad:'Gazlı Kaya',soz:'Yeşil gaz patlar, çevresini de söker.',yeni:'Demir'},
 {ad:'Kristal Mağaralar',soz:'Büyük boşluklar, büyük sırlar.',yeni:'Gümüş'},
 {ad:'Kemik Yatağı',soz:'Dev solucanın kuyruğu para eder, kafası can yakar.',yeni:'Altın'},
 {ad:'Lav Damarları',soz:'Lav akar. Açtığın yol onun da yolu.',yeni:'Yakut'},
 {ad:'Çekirdek',soz:'Aşağıda bir şey atıyor.',yeni:'Elmas'}];
// ham madenler (a-h) ve alaşımlar
const CEVHER={
 a:{ad:'Kömür',d:4},b:{ad:'Bakır',d:7},c:{ad:'Kalay',d:11},d:{ad:'Demir',d:18},e:{ad:'Gümüş',d:32},f:{ad:'Altın',d:58},g:{ad:'Yakut',d:105},h:{ad:'Elmas',d:200},
 kb:{ad:'Kara bakır',d:28,n:'ab'},tu:{ad:'Tunç',d:48,n:'bc'},ce:{ad:'Çelik',d:60,n:'ad'},te:{ad:'Teneke',d:78,n:'cd'},ay:{ad:'Ay metali',d:115,n:'ce'},
 kg:{ad:'Kuyumcu gümüşü',d:105,n:'be'},ka:{ad:'Kızıl altın',d:175,n:'bf'},ma:{ad:'Mavi altın',d:205,n:'df'},el:{ad:'Elektrum',d:245,n:'ef'},
 ku:{ad:'Kan ayı',d:370,n:'eg'},gb:{ad:'Gün batımı',d:440,n:'fg'},kr:{ad:'Kara elmas',d:560,n:'ah'},go:{ad:'Göktaşı çeliği',d:600,n:'dh'},yo:{ad:'Yıldız özü',d:850,n:'gh'},
 // usta alaşımları: iki alaşımdan, kor ısıda
 za:{ad:'Ejder zırhı',d:210,n:['ce','tu'],u:1},ga:{ad:'Güneş altını',d:820,n:['el','ka'],u:1},ks:{ad:'Kırılmaz',d:1250,n:['ce','kr'],u:1},gg:{ad:'Gece göğü',d:2100,n:['ma','yo'],u:1}};
const HAM='abcdefgh', TARIF={}, ALASIM=Object.keys(CEVHER).filter(k=>CEVHER[k].n);
for(const k of ALASIM)TARIF[[...CEVHER[k].n].sort().join('+')]=k;
const ILIK=40, KOR=72;            // kaynama eşikleri (makine ısısı, 0-100)
const SAN=[1,3,10];               // ham, külçe, heykel çarpanı
const AGIRLIK=['a5b5','a2b4c5','a3b2c3d5','a1b3c2d3e5','a1b2d2e3f4','a1b1d2e2f3g4','a1d1e1f2g3h4'].map(s=>{const r=[];for(let i=0;i<s.length;i+=2)for(let j=0;j<+s[i+1];j++)r.push(s[i]);return r});
const GELISIM={
 matkap:{ad:'Matkap',ne:'Daha hızlı kazar',max:10,f:l=>70*2.02**l},
 sogutucu:{ad:'Soğutucu',ne:'Daha geç ısınır',max:10,f:l=>80*2.05**l},
 ambar:{ad:'Ambar',ne:'Bir göz daha',max:8,f:l=>120*2.3**l},
 far:{ad:'Far',ne:'Daha uzağı aydınlatır',max:5,f:l=>150*2.9**l,ac:1},
 sonar:{ad:'Sonar',ne:'Karanlıktaki madeni gösterir',max:4,f:l=>400*3.3**l,ac:2},
 buz:{ad:'Buz tüpü',ne:'Her inişte bir kez soğutur',max:3,f:l=>700*7**l,ac:3}};
const PARCA={
 raf:{ad:'Ek raf',ne:'Ambara 2 göz ekler'},
 buzkalp:{ad:'Buz kalbi',ne:'Su iki kat soğutur'},
 burun:{ad:'Köstebek burnu',ne:'Yakındaki maden siste parlar'},
 erken:{ad:'Erken ateş',ne:'Kaynama 10 derece erken başlar'},
 pazar:{ad:'Tatlı dil',ne:'Her satışta %12 fazla'},
 kormotor:{ad:'Kor motor',ne:'Kor ısıda iki kat hızlı kazar'},
 cift:{ad:'Çatal uç',ne:'Beş madenden biri çift çıkar'},
 sigorta:{ad:'Çelik kasa',ne:'Patlarsan yükün yarısı kurtulur'},
 deri:{ad:'Kalın deri',ne:'Lav ve solucan yarı yakar'},
 serin:{ad:'Yağlı palet',ne:'Açık tünelde yarı ısınırsın'},
 gazci:{ad:'Gaz maskesi',ne:'Gaz patlaması artık ısıtmaz'},
 kazan:{ad:'Usta kazan',ne:'Külçe ve heykel %30 değerli'},
 kapan:{ad:'Peynir torbası',ne:'Altın fare yavaş kaçar, çok öder'},
 duman:{ad:'Sıcak tezgâh',ne:'Dumanı üstünde ödülü iki kat'},
 zincir:{ad:'Buhar valfi',ne:'Her kaynama 3 derece soğutur'},
 vinc:{ad:'Yaylı makara',ne:'Vinç iki kat hızlı çeker'}};
const OCAKLAR=[
 {ad:'Köstebek Tepesi',ne:'Her şeyin başladığı yer'},
 {ad:'Derin Dere',ne:'Su bol, maden seyrek',su:2.4,maden:.85},
 {ad:'Gaz Çukuru',ne:'Her yer gaz, maden %25 değerli',gaz:3,deger:1.25},
 {ad:'Kor Yatağı',ne:'Çok sıcak, maden %50 değerli',isi:1.25,deger:1.5},
 {ad:'Kör Kuyu',ne:'Işık kısa, sandık iki kat',far:-.7,sandik:2},
 {ad:'Damar Vadisi',ne:'Maden bol, granit bol',maden:1.35,granit:3},
 {ad:'Fare Yuvası',ne:'Altın fareler kaynıyor',fare:4}];
// gizli yerler: siste görünmez, yakındayken yönü sezilir
const ODA={M:{ad:'Yeraltı tüccarı'},F:{ad:'Eski ocak'},E:{ad:'Makine enkazı'},B:{ad:'Kristal çan'},A:{ad:'Eski bir şey'}},ODALAR=['FBF','MEF','MFBE','MFBE','MFBEM','MFBEM','MFBEMF'],OZEL='CMFEBA';
const BULUNTU=['Kırık testi','Paslı miğfer','Madenci feneri','Ay maskesi','Dinozor kafası','Lav camı hançer','Devin süt dişi'];
// patronun telsiz mesajları: derinlik (hücre), söz
const TELSIZ=[[12,'Ben Dayı, kulübedeki. Güzel iniyorsun. Al sana avans.'],[27,'Eskiden burada başka bir makine çalışırdı. Enkazını görürsen selam söyle.'],[50,'Çamur mu var? İyi. Çamur varsa su da var.'],[84,'Yeşil taşlara dikkat. Benim kaşlar öyle gitti.'],[118,'Kristaller çınlıyorsa korkma. Çınlamazsa kork.'],[152,'Kemikler kocaman, değil mi? Onlar küçük olanlarıydı.'],[186,'Bir horultu duyarsan... Neyse, sen kazmana bak.'],[215,'Tamam, anlatıyorum. Aşağıda biri uyuyor. Çok uzun zamandır.'],[232,'Onu ben uyuttum. Artık uyanma vakti. Kaz!']];
const DX=[0,0,1,0,-1],DY=[0,-1,0,1,0];
const katOf=y=>Math.max(0,Math.min(KATS-1,Math.floor((y-1)/KAT)));
function rasgele(t){let a=t>>>0;return()=>{a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
const isMaden=c=>c>='a'&&c<='h';

function haritaYap(tohum,oc){
 const r=rasgele(tohum),h=Array(EN*BOY).fill('#'),i=(x,y)=>y*EN+x,ri=(a,b)=>a+Math.floor(r()*(b-a+1));
 const kon=(x,y,c,us='#')=>{if(x>0&&x<EN-1&&y>1&&y<BOY-1&&us.includes(h[i(x,y)])){h[i(x,y)]=c;return 1}return 0};
 const leke=(k,n,c,us)=>{let x=ri(2,EN-3),y=1+k*KAT+ri(4,KAT-2),x0=x,y0=y,s=0;for(let j=0;j<n*6&&s<n;j++){s+=kon(x,y,c,us);const d=ri(1,4);x=Math.max(1,Math.min(EN-2,x+DX[d]));y=Math.max(k*KAT+3,Math.min((k+1)*KAT,y+DY[d]))}return[x0,y0]};
 const fareler=[],solucan=[],kac=n=>Math.floor(n)+(r()<n%1?1:0);
 for(let k=0;k<KATS;k++){
  const al=AGIRLIK[k];
  for(let n=kac(66*(oc.maden||1));n--;)leke(k,ri(1,3),al[ri(0,al.length-1)],'#');
  for(let n=[3,4,4,8,5,5,5][k];n--;){const m=leke(k,k==3?ri(18,42):ri(7,18),'.','#abcdefgh');if(k&&r()<.22*(oc.fare||1))fareler.push({x:m[0],y:m[1]})}
  for(let n=kac([2,8,5,5,6,7,8][k]*(oc.su||1));n--;)leke(k,ri(1,3),'W','#');
  for(let n=kac([0,1,9,5,5,5,5][k]*(oc.gaz||1));n--;)leke(k,ri(1,2),'Z','#');
  for(let n=kac([1,3,8,5,8,7,9][k]*(oc.granit||1));n--;)leke(k,ri(3,8),'G','#');
  for(let n=[0,0,0,0,1,10,12][k];n--;)leke(k,ri(4,9),'L','#');
  for(let n=kac([2,2,2,2,2,2,3][k]*(oc.sandik||1)),j=0;j<n;j++){ // sandık odası: küçük boşluk, biri granit kabuklu
   const ilk=!k&&!j,x=ilk?EN/2+(r()<.5?-3:3):ri(4,EN-5),y=ilk?ri(8,10):1+k*KAT+ri(6,KAT-6);
   for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const ic=Math.abs(a)<2&&b>-2&&b<2;if(h[i(x+a,y+b)]=='C')continue;if(ic)kon(x+a,y+b,b==1?'#':'.','#abcdefghGWZL');else if(j==1)kon(x+a,y+b,'G','#abcdefghWZL')}
   h[i(x,y)]='C'}
  if(k>=4)for(let n=k-2;n--;)solucan.push({y:1+k*KAT+ri(5,KAT-4),x:ri(6,EN-7),d:r()<.5?-1:1,f:r()*9,dalga:ri(1,3),kuy:1});
 }
 // başlangıç: ilk iniş boş geçmesin, ilk alaşım elde olsun
 const c=EN/2;for(const[x,y,m]of[[c,2,'a'],[c,3,'b'],[c,5,'b'],[c+1,6,'a'],[c-1,7,'b'],[c,8,'a']])if(h[i(x,y)]!='C')h[i(x,y)]=m;
 for(let x=0;x<EN;x++){h[x]='.';h[i(x,BOY-1)]='X'}
 for(let y=1;y<BOY;y++)h[i(0,y)]=h[i(EN-1,y)]='X';
 // kalbin odası
 const ky=BOY-4;for(let y=ky-4;y<=ky+2;y++)for(let x=c-6;x<=c+6;x++)if(Math.hypot((x-c)*.75,y-ky)<4.4)h[i(x,y)]='.';
 for(let y=ky-1;y<=ky+1;y++)for(let x=c-1;x<=c+1;x++)h[i(x,y)]='K';
 return{h,fareler,solucan};
}

const yeniKayit=(tohum=Math.random()*2**32>>>0)=>{const s={v:1,no:1,ocak:0,tohum,para:0,sv:{matkap:0,sogutucu:0,ambar:0,far:0,sonar:0,buz:0},parca:[],durak:[],defter:{},inis:0,derin:0,katE:0,rekor:0,toplam:0,sip:null,biten:0,sipSay:0,fareSay:0,ders:{},mod:'ust',yuk:[],isi:0};ocakKur(s);return s};
// keşfedilmemiş bir yere 3x3 oda açar (eski kayıtlara da böyle eklenir)
function odaKoy(s,k,c,r=Math.random){for(let n=0;n<80;n++){const x=3+Math.floor(r()*(EN-6)),y=1+k*KAT+4+Math.floor(r()*(KAT-8));let ok=y<BOY-10;for(let b=-1;b<=1&&ok;b++)for(let a=-1;a<=1;a++){const i=(y+b)*EN+x+a;if(s.G[i]||(OZEL+'XK').includes(s.H[i])){ok=false;break}}if(!ok)continue;
 for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)s.H[(y+b)*EN+x+a]=b==1?'#':'.';s.H[y*EN+x]=c;return true}return false}
function odalariKur(s){const r=rasgele(s.tohum^0x5eed);ODALAR.forEach((l,k)=>{for(const c of(s.oda==1?'':l)+'A')odaKoy(s,k,c,r)});s.oda=2}
function ocakKur(s){const m=haritaYap(s.tohum,OCAKLAR[s.ocak]);s.H=m.h;s.G=Array(EN*BOY).fill(0);s.fare=m.fareler;s.sol=m.solucan;s.m={x:EN/2,y:0};for(let i=0;i<EN*2;i++)s.G[i]=1;s.sip=null;s.oda=0;odalariKur(s)}

class Oyun{
 constructor(s){this.s=s;this.o=OCAKLAR[s.ocak];this.ol=[];this.r=Math.random;this.t=0;this.lavT=0;this.kayT=0;this.sonar=null;this.kaz=null;this.git=null;this.vinc=null;this.fareC=[];this.hasar=0;this.bek=0;this.sec=null;
  const m=s.m;this.px=m.x;this.py=m.y;this.yon=3;this.basladi=false;if(s.oda!=2)odalariKur(s);s.bulun??={};s.msj??=s.derin>12?TELSIZ.filter(q=>q[0]<=s.derin).length:0;s.dinamit??=0;this.rota=null;if(!s.sip)this.siparisYap();this.kulBuz=s.kulBuz||0;this.kulSonar=s.kulSonar||0}
 olay(ad,v={}){v.ad=ad;this.ol.push(v)}
 c(x,y){return x<0||y<0||x>=EN||y>=BOY?'X':this.s.H[y*EN+x]}
 koy(x,y,c){this.s.H[y*EN+x]=c}
 gor(x,y){return x>=0&&y>=0&&x<EN&&y<BOY&&this.s.G[y*EN+x]}
 var(p){return this.s.parca.includes(p)}
 get goz(){return Math.min(20,6+this.s.sv.ambar+2*this.s.parca.filter(p=>p=='raf').length)}
 get far(){return 2.5+.55*this.s.sv.far+(this.o.far||0)}
 get ilik(){return ILIK-(this.var('erken')?10:0)}
 get kor(){return KOR-(this.var('erken')?10:0)}
 get matkap(){return 1.31**this.s.sv.matkap*(this.var('kormotor')&&this.s.isi>=this.kor?2:1)}
 ortam(y){return y<=0?0:1.45*1.6**(y/KAT)*(this.o.isi||1)*1.12**(this.s.no-1)/1.34**this.s.sv.sogutucu}
 derece(y){return Math.round(18+y*1.1+(y/24)**2.75)}
 vincSure(y){return Math.max(.7,Math.min(4.5,y/16))/(this.var('vinc')?2:1)}
 donusIsi(y=this.s.m.y){if(y<=0)return 0;const u=Math.log(1.6)*y/KAT;return this.ortam(0.0001)*(Math.exp(u)-1)/u*this.vincSure(y)} // çekilirken binecek ısı
 sure(c,y){const u=(y-1)/KAT,k=1.66**(u>5.4?5.4+(u-5.4)*.35:u),z={W:.12,L:.1,C:.3,M:.2,F:.2,E:.3,B:.2,A:.3,G:2.1,K:3.2,Z:.3}[c]??(isMaden(c)?.55:.46);return z*(c=='W'||c=='L'?1:k)*1.06**(this.s.no-1)/(c=='W'||c=='L'?1:this.matkap)}
 deger(it){return CEVHER[it.id].d*SAN[it.t]*(it.t&&this.var('kazan')?1.3:1)}
 get carpan(){return(1+.02*Object.keys(this.s.defter).length)*(this.var('pazar')?1.12:1)*(this.o.deger||1)*1.25**(this.s.no-1)}
 // iki komşu yükten ne çıkar?
 birles(a,b){if(a.id==b.id&&a.t==b.t)return a.t<2?{it:{id:a.id,t:a.t+1},e:a.t||CEVHER[a.id].n?this.kor:this.ilik}:null;
  if(a.t||b.t)return null;const k=TARIF[[a.id,b.id].sort().join('+')];return k?{it:{id:k,t:0},e:CEVHER[k].u?this.kor:this.ilik,yeni:!this.s.defter[k]}:null}
 inisBasla(durak=-1){const s=this.s;s.mod='kaz';s.isi=s.inis?0:24;s.inis++;this.kulBuz=0;this.kulSonar=0;this.basladi=false;this.duman=this.indi=false;const d=s.durak[durak];s.m=d?{x:d.x,y:d.y}:{x:EN/2,y:0};this.koy(s.m.x,s.m.y,'.');this.px=s.m.x;this.py=s.m.y;this.git=this.kaz=this.vinc=null;this.firin=0;this.tuc=false;this.rota=null;this.iz=null;this.yon=3;this.enBas=s.yuk.length;this.ac(s.m.x,s.m.y);this.fareC=[];this.olay('inis',{durak});if(s.inis%5==0)this.sarsinti()}
 // eski katlar kurumasın: toprağın bir kısmı madene döner, birkaç su cebi dolar
 sarsinti(){const s=this.s;for(let k=0;k<=s.katE;k++)for(let n=0;n<44;n++){const x=1+Math.floor(this.r()*(EN-2)),y=3+k*KAT+Math.floor(this.r()*(KAT-3));if(this.c(x,y)=='#')this.koy(x,y,n<5&&k?'W':AGIRLIK[k][Math.floor(this.r()*AGIRLIK[k].length)])}for(let k=0;k<=s.katE;k++)if(k==s.katE||this.r()<.4)odaKoy(s,k,'MFBE'[Math.floor(this.r()*4)]);this.olay('sarsinti')}
 ac(x,y){ // çevreyi aydınlat; açık boşlukta ışık biraz daha gider
  const G=this.s.G,R=this.far;let yeni=0;const at=(a,b)=>{if(a<0||b<0||a>=EN||b>=BOY)return;const i=b*EN+a;if(!G[i]){G[i]=1;yeni++;if(this.s.H[i]=='C')this.olay('sandikGor',{x:a,y:b});if(ODA[this.s.H[i]])this.olay('odaGor',{x:a,y:b,c:this.s.H[i]});if(this.s.H[i]=='K'&&!this.s.kalpG){this.s.kalpG=1;this.olay('kalpGor')}}};
  for(let b=-5;b<=5;b++)for(let a=-5;a<=5;a++)if(Math.hypot(a,b)<=R)at(x+a,y+b);
  const kuy=[[x,y,0]],g=new Set([y*EN+x]);while(kuy.length){const[a,b,n]=kuy.shift();for(let d=1;d<5;d++)at(a+DX[d],b+DY[d]);if(n>R+2)continue;for(let d=1;d<5;d++){const p=a+DX[d],q=b+DY[d];if(q>0&&this.c(p,q)=='.'&&!g.has(q*EN+p)){g.add(q*EN+p);kuy.push([p,q,n+1])}}}
  this.s.fare=this.s.fare.filter(f=>{if(!this.gor(f.x,f.y))return true;this.fareC.push({x:f.x,y:f.y,px:f.x,py:f.y,o:14,git:null});this.olay('fareGor',{x:f.x,y:f.y});return false});
  return yeni}
 yukle(id,x,y,n=1){const s=this.s,it={id,t:0};
  if(s.yuk.length<this.goz){s.yuk.push(it);this.kayT=Math.max(this.kayT,.28);this.olay('maden',{id,x,y});if(n>1&&s.yuk.length<this.goz){s.yuk.push({id,t:0});this.olay('cift',{x,y})}return true}
  const b=this.birles(s.yuk[s.yuk.length-1],it);if(b&&(s.isi>=b.e||this.firin>0)){this.olay('maden',{id,x,y});this.kaynat(s.yuk.length-1,b,1);return true}return false}
 kaynat(i,b,tek){const s=this.s;s.yuk.splice(i,tek?1:2,b.it);if(this.var('zincir'))s.isi=Math.max(0,s.isi-3);this.zin=(this.t-(this.zinT??-9)<1.6?(this.zin||0)+1:1);this.zinT=this.t;
  const y=CEVHER[b.it.id].n&&!s.defter[b.it.id];if(y)s.defter[b.it.id]=1;this.olay('kaynadi',{i,it:b.it,yeni:y,n:this.zin})}
 at(i){const s=this.s;if(s.mod!='kaz'||!s.yuk[i])return;const it=s.yuk.splice(i,1)[0];this.olay('atti',{it})}
 isit(n){if(n>0&&this.firin>0)return;const s=this.s,e=s.isi;s.isi=Math.max(0,s.isi+n);if(e<this.ilik&&s.isi>=this.ilik)this.olay('ilik');if(e<this.kor&&s.isi>=this.kor)this.olay('kor')}
 kir(x,y){const c=this.c(x,y),s=this.s;
  if(isMaden(c)){if(!this.yukle(c,x,y,this.var('cift')&&this.r()<.2?2:1)){if(this.t>this.bek){this.bek=this.t+1.2;this.rota=null;this.olay('dolu',{x,y})}return false}}
  this.koy(x,y,'.');this.olay('kir',{x,y,c});
  if(c=='W'){this.isit(this.var('buzkalp')?-44:-22);this.olay('su',{x,y})}
  if(c=='L')this.lavYak(x,y);
  if(c=='Z')this.gaz(x,y);
  if(c=='C'){const h=Object.keys(PARCA).filter(p=>p=='raf'?s.parca.filter(q=>q==p).length<3:!s.parca.includes(p));const u=[];while(u.length<3&&h.length)u.push(h.splice(Math.floor(this.r()*h.length),1)[0]);this.sec=u.length?u:null;
   if(!u.length){const p=Math.round(150*2.2**katOf(y));s.para+=p;this.olay('para',{x,y,p})}else this.olay('sandik',{x,y,u})}
  if(ODA[c])this.odaAc(x,y,c);
  if(c=='K'){for(let a=0;a<s.H.length;a++)if(s.H[a]=='K')s.H[a]='.';s.mod='son';s.bitti=1;this.olay('kalp',{x,y})}
  return true}
 odaAc(x,y,c){const s=this.s;this.olay('oda',{x,y,c});
  if(c=='A'){const k=katOf(y),p=Math.round(110*2.1**k*this.carpan);s.bulun[k]=1;s.para+=p;s.toplam+=p;this.olay('buluntu',{x,y,k,p})}
  if(c=='M')this.tuc=true;
  if(c=='F'){this.firin=5;this.kayT=.3}
  if(c=='B'){for(let b=-9;b<=9;b++)for(let a=-9;a<=9;a++){const p=x+a,q=y+b;if(p>0&&p<EN-1&&q>0&&q<BOY-1&&Math.hypot(a,b)<=9.2)s.G[q*EN+p]=1}this.izBul()}
  if(c=='E'){const u=Object.keys(GELISIM).filter(k=>this.acik(k)&&s.sv[k]<GELISIM[k].max).sort((a,b)=>this.fiyat(a)-this.fiyat(b)).slice(0,3),k=u[Math.floor(this.r()*u.length)];if(k){s.sv[k]++;this.olay('bedava',{x,y,k})}else{const p=Math.round(150*2.2**katOf(y));s.para+=p;s.toplam+=p;this.olay('para',{x,y,p})}}}
 // tüccar: üç tekliften biri
 yukDeger(){return Math.round(this.s.yuk.reduce((t,i)=>t+this.deger(i),0)*this.carpan*1.5)}
 tuccarSec(i){const s=this.s;this.tuc=false;
  if(i==0){const p=this.yukDeger();s.para+=p;s.toplam+=p;s.yuk=[];this.olay('takas',{p})}
  if(i==1){s.isi=0;this.olay('ayran')}
  if(i==2){const g=[...new Set(AGIRLIK.slice(0,s.katE+2).flat())],v=ALASIM.filter(k=>!s.defter[k]),k=v.find(k=>[...CEVHER[k].n].every(q=>g.includes(q)||s.defter[q]))||v[0];if(k){s.defter[k]=1;this.olay('sir',{k})}}}
 // dokunulan yere yol: görülmeyen hücre hep toprak sayılır, karanlık ele verilmez
 git_(x,y){const s=this.s;if(s.mod!='kaz'||this.vinc)return false;x=Math.max(1,Math.min(EN-2,x));y=Math.max(0,Math.min(BOY-2,y));
  if(y==s.m.y&&x==s.m.x){this.rota=null;return false}this.rota={x,y};this.basladi=true;return true}
 yolBul(hx,hy){const m=this.s.m,H=[[0,m.x,m.y]],u=new Map([[m.y*EN+m.x,0]]),il=new Map(),hedef=hy*EN+hx,dolu=this.s.yuk.length>=this.goz;
  const it=n=>{let i=H.push(n)-1;while(i){const p=i-1>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}},al=()=>{const b=H[0],s=H.pop();if(H.length){H[0]=s;let i=0;for(;;){let k=2*i+1;if(k>=H.length)break;if(k+1<H.length&&H[k+1][0]<H[k][0])k++;if(H[i][0]<=H[k][0])break;[H[k],H[i]]=[H[i],H[k]];i=k}}return b};
  while(H.length){const[d,x,y]=al(),i=y*EN+x;if(d>u.get(i))continue;if(i==hedef)break;
   for(let k=1;k<5;k++){const a=x+DX[k],b=y+DY[k];if(a<1||a>EN-2||b<0||b>BOY-2||b==0&&hy>0&&m.y>0)continue;const j=b*EN+a,c=this.s.G[j]?this.s.H[j]:'#';if(c=='X')continue;
    let g=c=='.'?.12:this.sure(c,b)+.1;if(j!=hedef){if(c=='L')g+=14;if(c=='Z')g+=9;if(isMaden(c))g+=dolu?40:1.6;if(c=='W')g+=1;if(OZEL.includes(c))g+=2}
    const n=d+g;if(n<(u.get(j)??1e9)){u.set(j,n);il.set(j,i);it([n,a,b])}}}
  if(!il.has(hedef))return null;const yol=[];for(let i=hedef;i!=null&&i!=m.y*EN+m.x;i=il.get(i))yol.unshift([i%EN,Math.floor(i/EN)]);return yol}
 rotaYon(){const r=this.rota,m=this.s.m;if(!r)return 0;if(m.x==r.x&&m.y==r.y){this.rota=null;return 0}
  if(this.kaz&&r.k==m.y*EN+m.x)return r.d;
  r.yol=this.yolBul(r.x,r.y);if(!r.yol){this.rota=null;return 0}const[x,y]=r.yol[0];r.k=m.y*EN+m.x;for(let d=1;d<5;d++)if(m.x+DX[d]==x&&m.y+DY[d]==y)r.d=d;return r.d}
 // dinamit
 dinFiyat(){return Math.round(45*1.75**this.s.katE/5)*5}
 dinAl(){const s=this.s,f=this.dinFiyat();if(s.dinamit>=5||s.para<f)return false;s.para-=f;s.dinamit++;this.olay('aldi',{k:'dinamit'});return true}
 dinamitle(){const s=this.s,m=s.m;if(s.mod!='kaz'||!s.dinamit||m.y<1||this.vinc)return false;s.dinamit--;this.basladi=true;this.olay('dinamit',{x:m.x,y:m.y});const son=[];
  for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const x=m.x+a,y=m.y+b,c=this.c(x,y);if(Math.hypot(a,b)>2.3||y<1||'XK.L'.includes(c)||OZEL.includes(c))continue;if(isMaden(c)&&!this.yukle(c,x,y))continue;this.koy(x,y,'.');if(c=='Z')son.push([x,y]);if(c=='W')this.isit(-10)}
  for(const[x,y]of son)this.gaz(x,y);this.kaz=null;this.ac(m.x,m.y);this.izBul();return true}
 izBul(){const m=this.s.m;this.iz=null;let en=10.5;for(let b=-10;b<=10;b++)for(let a=-10;a<=10;a++){const x=m.x+a,y=m.y+b;if(x<1||x>EN-2||y<1||y>=BOY||this.s.G[y*EN+x]||!OZEL.includes(this.s.H[y*EN+x]))continue;const d=Math.hypot(a,b);if(d<en){en=d;this.iz={a:Math.atan2(b,a),d}}}}
 parcaSec(i){const p=this.sec[i];this.s.parca.push(p);this.sec=null;this.olay('parca',{p})}
 lavYak(x,y){this.isit(this.var('deri')?7:14);this.olay('lav',{x,y})}
 gaz(x,y){this.olay('gaz',{x,y});if(!this.var('gazci'))this.isit(9);
  const son=[];for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const p=x+a,q=y+b,c=this.c(p,q);if(q<1||'XK.L'.includes(c)||OZEL.includes(c))continue;if(isMaden(c)){if(!this.yukle(c,p,q))continue}this.koy(p,q,'.');if(c=='Z')son.push([p,q]);if(c=='W')this.isit(-10)}
  for(const[p,q]of son)this.gaz(p,q);this.ac(x,y)}
 varis(){const s=this.s,m=s.m;if(m.y>s.derin){s.derin=m.y;const q=TELSIZ[s.msj];if(q&&m.y>=q[0]){const p=Math.round(25*1.9**katOf(m.y));s.msj++;s.para+=p;s.toplam+=p;this.olay('telsiz',{s:q[1],p})}}
  this.ac(m.x,m.y);const vi=!!this.iz;this.izBul();if(this.iz&&!vi)this.olay('sezdi');const k=katOf(m.y);
  const yk=Math.floor((m.y-1)/(KAT/2));if(m.y>0&&yk>(s.yarim||0)){s.yarim=yk;s.durak.push({x:m.x,y:m.y,k});if(k>s.katE){s.katE=k;this.olay('kat',{k})}else this.olay('durak',{k})}
  if(m.y==0){if(this.indi)this.ust()}else this.indi=true}
 ust(){const s=this.s;if(s.mod!='kaz')return;if(!this.duman)this.duman=s.isi>=this.kor;this.vinc=this.git=this.kaz=null;s.m={x:EN/2,y:0};this.px=s.m.x;this.py=0;s.mod='ust';this.sat()}
 sat(){const s=this.s,L=[],y=this.duman&&s.yuk.length?(this.var('duman')?.5:.25):0;let top=0;
  for(const it of s.yuk){const p=Math.round(this.deger(it)*this.carpan);top+=p;const l={it,p};if(s.sip&&it.id==s.sip.id&&it.t==s.sip.t){l.sip=s.sip.odul;top+=l.sip;s.biten++;this.siparisYap()}L.push(l)}
  const ek=Math.round(top*y);top+=ek;s.para+=top;s.toplam+=top;const rek=top>s.rekor&&s.rekor>0;if(top>s.rekor)s.rekor=top;s.yuk=[];s.isi=0;this.basladi=false;this.olay('satis',{L,ek,top,rek})}
 siparisYap(){const s=this.s,k=s.katE,var_=[...new Set(AGIRLIK[k])],a=[];
  for(const id of var_){a.push({id,t:1});if(k>1||s.inis>8)a.push({id,t:2})}
  for(const id of ALASIM){const n=[...CEVHER[id].n];const h=CEVHER[id].u?n.every(q=>s.defter[q]&&[...CEVHER[q].n].every(z=>var_.includes(z))):n.every(z=>var_.includes(z));if(h)for(let j=0;j<(s.defter[id]?1:3);j++)a.push({id,t:0})}
  const es=s.sip,f=a.filter(q=>!es||q.id!=es.id||q.t!=es.t),q=f[Math.floor(this.r()*f.length)];q.odul=Math.round(CEVHER[q.id].d*SAN[q.t]*2.2*this.carpan+15);s.sip=q}
 siparisDegis(){const s=this.s;if(s.sipSay==s.inis+1)return false;s.sipSay=s.inis+1;this.siparisYap();return true}
 fiyat(k){return Math.round(GELISIM[k].f(this.s.sv[k])/5)*5}
 acik(k){return(GELISIM[k].ac||0)<=this.s.katE||this.s.no>1}
 al(k){const s=this.s,f=this.fiyat(k);if(s.sv[k]>=GELISIM[k].max||s.para<f||!this.acik(k))return false;s.para-=f;s.sv[k]++;this.olay('aldi',{k});return true}
 vincle(){const s=this.s;if(s.mod!='kaz'||this.vinc||s.m.y<=0)return false;
  this.duman=s.isi>=this.kor;this.git=this.kaz=this.rota=null;
  // tünelden yukarı yol
  const g=new Map([[s.m.y*EN+s.m.x,-1]]),q=[[s.m.x,s.m.y]];let son=null;while(q.length){const[x,y]=q.shift();if(y==0){son=y*EN+x;break}for(let d=1;d<5;d++){const a=x+DX[d],b=y+DY[d],i=b*EN+a;if(b<0||g.has(i)||a<0||a>=EN)continue;if('.LWZ'.includes(this.c(a,b))){g.set(i,y*EN+x);q.push([a,b])}}}
  let yol=[];if(son!=null)for(let i=son;i!=-1;i=g.get(i))yol.unshift([i%EN,Math.floor(i/EN)]);
  else for(let y=s.m.y;y>=0;y--)yol.push([s.m.x,y]);
  yol[0]=[this.px,this.py];this.vinc={yol,t:0,sure:this.vincSure(s.m.y),y0:s.m.y};this.basladi=true;this.olay('vinc',{duman:this.duman});return true}
 buzKullan(){const s=this.s;if(s.mod!='kaz'||this.kulBuz>=s.sv.buz)return false;this.kulBuz++;this.isit(-35);this.olay('buz');return true}
 sonarKullan(){const s=this.s;if(s.mod!='kaz'||!s.sv.sonar||this.kulSonar>=1+s.sv.sonar)return false;this.kulSonar++;this.sonar={x:s.m.x,y:s.m.y,r:6+1.5*s.sv.sonar,t:7};this.olay('sonar');return true}
 patla(){const s=this.s;s.isi=100;const y=[...s.yuk].sort((a,b)=>this.deger(b)-this.deger(a)),kalan=y.slice(0,this.var('sigorta')?Math.ceil(y.length/2):1);const kayip=y.length-kalan.length;s.yuk=kalan;this.vinc=this.git=this.kaz=this.rota=null;this.duman=false;this.olay('patladi',{x:this.px,y:this.py,kayip});s.mod='enkaz';this.enkazT=2.1}
 adim(dt,yon=0){const s=this.s;this.t+=dt;
  if(s.mod=='enkaz'){this.enkazT-=dt;if(this.enkazT<=0){s.mod='ust';this.basladi=false;s.m={x:EN/2,y:0};this.px=s.m.x;this.py=0;this.sat()}return}
  if(s.mod!='kaz'||this.sec||this.tuc)return;
  if(yon){this.basladi=true;this.rota=null}if(!this.basladi)return;
  let kazi=false,acikta=false;
  if(this.vinc){const v=this.vinc;v.t+=dt;const p=Math.min(1,v.t/v.sure)*(v.yol.length-1),i=Math.floor(p),a=v.yol[i],b=v.yol[Math.min(v.yol.length-1,i+1)];this.px=a[0]+(b[0]-a[0])*(p-i);this.py=a[1]+(b[1]-a[1])*(p-i);
   this.isit(this.ortam(v.y0*(1-Math.min(1,v.t/v.sure)))*dt);
   if(s.isi>=100)return this.patla();
   if(v.t>=v.sure){s.m={x:Math.round(this.px),y:0};this.py=0;this.vinc=null;this.basladi=true;return this.ust()}}
  else{const m=s.m;
   if(this.git){const g=this.git;g.t+=dt*g.h;const e=Math.min(1,g.t);this.px=g.x0+(g.x-g.x0)*e;this.py=g.y0+(g.y-g.y0)*e;acikta=!g.k;kazi=g.k;if(g.t>=1){m.x=g.x;m.y=g.y;this.git=null;this.varis();if(s.mod!='kaz')return}}
   if(!this.git){if(this.rota)yon=this.rotaYon();
    if(yon){this.yon=yon;const x=m.x+DX[yon],y=m.y+DY[yon],c=this.c(x,y);
     if(c=='.')this.gitB(x,y,8.5,false);
     else if(c=='X'){this.kaz=null;this.px=m.x;this.py=m.y}
     else{if(!this.kaz||this.kaz.x!=x||this.kaz.y!=y)this.kaz={x,y,p:0,c};kazi=true;const k=this.kaz;k.c=c;k.p+=dt/this.sure(c,y);const g=Math.min(1,k.p)*.34;this.px=m.x+DX[yon]*g;this.py=m.y+DY[yon]*g;
      if(k.p>=1){if(this.kir(x,y)){this.kaz=null;if(this.sec||this.tuc||s.mod!='kaz'){this.px=m.x;this.py=m.y;return}this.gitB(x,y,10,true)}else{k.p=.85;kazi=false}}}
    }else{this.kaz=null;this.px+=(m.x-this.px)*Math.min(1,dt*14);this.py+=(m.y-this.py)*Math.min(1,dt*14)}}
   const mm=s.m;if(mm.y>0)this.isit(this.ortam(mm.y)*(kazi?1.35:acikta?(this.var('serin')?.5:1):.8)*dt);else s.isi=Math.max(0,s.isi-20*dt);
   if(s.isi>=100)return this.patla()}
  this.kazi=kazi;
  // ambarda kaynama
  if(this.firin>0)this.firin-=dt;this.kayT-=dt;if(this.kayT<=0&&s.yuk.length>1)for(let i=s.yuk.length-2;i>=0;i--){const b=this.birles(s.yuk[i],s.yuk[i+1]);if(b&&(s.isi>=b.e||this.firin>0)){this.kaynat(i,b);this.kayT=.42;break}}
  if(this.sonar&&(this.sonar.t-=dt)<=0)this.sonar=null;
  this.lavT+=dt;if(this.lavT>.24){this.lavT=0;this.lavAk()}
  this.fareler(dt);this.solucanlar(dt)}
 gitB(x,y,h,k){this.git={x,y,x0:this.px,y0:this.py,t:0,h,k};this.kaz=null}
 lavAk(){const m=this.s.m;if(m.y<KAT*4-14)return;for(let y=Math.min(BOY-2,m.y+15);y>=Math.max(2,m.y-15);y--)for(let x=1;x<EN-1;x++)if(this.c(x,y)=='L'){
   const git=(a,b)=>{this.koy(x,y,'.');if(a==m.x&&b==m.y&&!this.vinc)this.lavYak(a,b);else this.koy(a,b,'L')};
   if(this.c(x,y+1)=='.')git(x,y+1);else if(this.c(x,y+1)=='W'){this.koy(x,y,'.');this.koy(x,y+1,'G');this.olay('kati',{x,y:y+1})}
   else{const d=this.r()<.5?1:-1;for(const e of[d,-d])if(this.c(x+e,y)=='.'&&(this.c(x+e,y+1)=='.'||(this.c(x,y-1)=='L'))){git(x+e,y);break}}}}
 fareler(dt){const m=this.s.m;this.fareC=this.fareC.filter(f=>{f.o-=dt;
   if(!f.git){let en=null,ep=-1e9;for(let d=1;d<5;d++){const x=f.x+DX[d],y=f.y+DY[d],c=this.c(x,y);if(y<2||!('.#'.includes(c)||isMaden(c)))continue;const p=Math.hypot(x-this.px,y-this.py)+this.r()*1.3+(c=='.'?1.1:0)-(f.gx==x&&f.gy==y?1.5:0);if(p>ep){ep=p;en={x,y,c}}}
    if(en){const uz=Math.hypot(f.x-this.px,f.y-this.py)>7;f.git={...en,t:0,h:uz?.01:(en.c=='.'?5.4:3)*(this.var('kapan')?.55:1)};if(uz)f.git=null}}
   else{const g=f.git;g.t+=dt*g.h;f.px=f.x+(g.x-f.x)*Math.min(1,g.t);f.py=f.y+(g.y-f.y)*Math.min(1,g.t);if(g.t>=1){if(g.c!='.'&&this.c(g.x,g.y)==g.c)this.koy(g.x,g.y,'.');f.gx=f.x;f.gy=f.y;f.x=g.x;f.y=g.y;f.git=null;if(this.gor(m.x,m.y)&&Math.hypot(f.x-m.x,f.y-m.y)<=this.far+1)this.s.G[f.y*EN+f.x]=1}}
   if(Math.hypot(f.px-this.px,f.py-this.py)<.85&&!this.vinc){const p=Math.round(38*1.95**katOf(f.y)*(this.var('kapan')?2:1)*this.carpan);this.s.para+=p;this.s.toplam+=p;this.s.fareSay++;this.olay('fare',{x:f.px,y:f.py,p});return false}
   if(f.o<=0){this.olay('fareKac',{x:f.px,y:f.py});return false}return true})}
 solParca(w,n){const f=w.f-n*.55*w.d;return[w.x-n*.62*w.d,w.y+Math.sin(w.x*.55-n*.34*w.d)*w.dalga*.5]}
 solucanlar(dt){for(const w of this.s.sol){if(Math.abs(w.y-this.py)>13)continue;w.x+=w.d*2.1*dt;if(w.x<3||w.x>EN-4){w.x=Math.max(3,Math.min(EN-4,w.x));w.d*=-1}w.bek=Math.max(0,(w.bek||0)-dt);
   if(w.bek||this.vinc||!w.kuy&&!this.gor(Math.round(w.x),Math.round(w.y)))continue;
   for(let n=0;n<7;n++){const[x,y]=this.solParca(w,n);if(Math.hypot(x-this.px,y-this.py)<.8){w.bek=2.6;
     if(n>=5&&w.kuy){w.kuy=0;const p=Math.round(45*1.95**katOf(w.y)*this.carpan);this.s.para+=p;this.s.toplam+=p;this.olay('kuyruk',{x,y,p})}
     else{this.isit(this.var('deri')?7:14);this.olay('isirik',{x,y});w.d*=-1}break}}}}
 yeniOcak(oc,tut){const s=this.s;s.no++;s.ocak=oc;s.tohum=Math.random()*2**32>>>0;s.parca=tut?[tut]:[];s.bulun={};s.msj=0;s.dinamit=0;s.sv={matkap:0,sogutucu:0,ambar:0,far:0,sonar:0,buz:0};s.para=0;s.durak=[];s.derin=0;s.katE=0;s.yarim=0;s.rekor=0;s.yuk=[];s.isi=0;s.mod='ust';s.kalpG=0;s.bitti=0;ocakKur(s)}
}
if(typeof module!='undefined')module.exports={Oyun,yeniKayit,KATLAR,CEVHER,GELISIM,PARCA,OCAKLAR,TARIF,ALASIM,EN,BOY,KAT,KATS,DX,DY,isMaden,katOf};
