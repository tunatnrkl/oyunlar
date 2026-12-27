// ===== ÇİZİM =====
const tv=document.getElementById('t'),c=tv.getContext('2d');let tava_,W,H,DPR,YAN,TX,TY,TS,KX,KY,KB,MX,MY,MS,zem;
const BAS="'Titan One','Arial Black',sans-serif",GOV="'Baloo 2','Trebuchet MS',sans-serif",KRM='#fff3d6',SAR='#ffc629',KIR='#e23a2e',KO='#17302f';
let GU=0;
function boyut(){W=innerWidth;H=innerHeight;DPR=Math.min(2,devicePixelRatio||1);tv.width=W*DPR;tv.height=H*DPR;tv.style.width=W+'px';tv.style.height=H+'px';GU=parseFloat(getComputedStyle(document.getElementById('olc')).height)||0;YAN=W>H*1.05;
 if(YAN){const r=Math.min(H*.455,W*.3);TX=W-r-Math.max(24,(W*.62-2*r)/2);TY=H*.5+4;TS=r/312;KB=Math.min(H*.36,W*.2);KX=Math.min(W*.19,TX-r-KB*.6);KY=H*.86-20;MS=KB/150}
 else{const r=Math.min(W*.475,(H-GU)*.27);TX=W/2;TY=H-r-74;TS=r/312;const ust=GU+62,alt=TY-r-14;KB=Math.min((alt-ust)*.62,W*.42);KX=W*.69;KY=alt;MS=KB/165}
 MX=YAN?KX:W*.3;MY=YAN?KY-KB*.86:KY;
 zem=document.createElement('canvas');zem.width=tv.width;zem.height=tv.height;const x=zem.getContext('2d');x.scale(DPR,DPR);x.fillStyle='#12827f';x.fillRect(0,0,W,H);x.fillStyle='#0f7371';for(let i=0;i<20;i++){x.beginPath();x.moveTo(TX,TY);x.arc(TX,TY,W+H,i/20*TAU,(i+.5)/20*TAU);x.fill()}
 // tava ayrı katmanda: müşteri arkasında durur
 tava_=document.createElement('canvas');tava_.width=tv.width;tava_.height=tv.height;tavaCiz(tava_.getContext('2d'))}
function tavaCiz(x){x.scale(DPR,DPR);x.save();x.translate(TX,TY);x.scale(TS,TS);const kare=K&&K.tava==='kare',yol=(q,d=0)=>{x.beginPath();kare?x.roundRect(-262-q,-262-q+d,524+2*q,524+2*q,26+q*.4):x.arc(0,d,R+q,0,TAU)};
 x.fillStyle='rgba(8,40,40,.35)';yol(16,20);x.fill();
 if(!kare){x.save();x.rotate(YAN?.62:.95);x.fillStyle='#0c4a4a';x.beginPath();x.roundRect(R,-17,230,46,22);x.fill();x.fillStyle='#a0402a';x.beginPath();x.roundRect(R,-24,230,46,22);x.fill();x.fillStyle='#c9603c';x.beginPath();x.roundRect(R+4,-19,216,14,7);x.fill();x.restore()}
 x.fillStyle='#b5532f';yol(14,6);x.fill();x.fillStyle='#e58a4e';yol(14);x.fill();x.fillStyle='#ffbf85';yol(9);x.fill();x.fillStyle='#8c3d24';yol(5);x.fill();
 const g=x.createRadialGradient(-60,-80,30,0,0,R*1.1);g.addColorStop(0,'#52424f');g.addColorStop(1,'#2d2434');x.fillStyle=g;yol(0);x.fill();x.strokeStyle='rgba(255,255,255,.045)';x.lineWidth=3;for(let r=50;r<R;r+=48){x.beginPath();x.arc(0,0,r,0,TAU);x.stroke()}x.restore()}
let K=null;
function met(x,s,X,Y,b,r,h='center',f=BAS,kon){x.font=(f===GOV?'800 ':'')+b+'px '+f;x.textAlign=h;x.textBaseline='middle';if(kon){x.lineJoin='round';x.lineWidth=b*.22;x.strokeStyle=kon;x.strokeText(s,X,Y)}x.fillStyle=r;x.fillText(s,X,Y)}
const sayi=n=>Math.round(n).toLocaleString('tr-TR');
const kar=(h,o)=>{const n=parseInt(h.slice(1),16),f=v=>kis(Math.round(o>1?v+(255-v)*(o-1):v*o),0,255);return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};
// tane: gövde, yön okları, simge, yüz
function misirCiz(x,k,t,X,Y,a,b=1,hal={}){const T=TUR[t],r=KR*(T.b||1)*b;x.save();x.translate(X,Y);if(hal.sx)x.scale(hal.sx,2-hal.sx);
 x.fillStyle='rgba(10,4,16,.4)';x.beginPath();x.arc(2*b,5*b,r*1.02,0,TAU);x.fill();
 const ok=t==='topac'?[0,1,2,3,4,5,6,7].map(i=>a+i*TAU/8):t==='ayna'?[]:T.at.map(u=>a+u*TAU);x.fillStyle=kar(T.c,1.35);for(const o of ok){const u=T.men?1.62:1.42;x.beginPath();x.moveTo(Math.cos(o)*r*u,Math.sin(o)*r*u);x.lineTo(Math.cos(o+.36)*r*.97,Math.sin(o+.36)*r*.97);x.lineTo(Math.cos(o-.36)*r*.97,Math.sin(o-.36)*r*.97);x.fill()}
 x.fillStyle=kar(T.c,.72);x.beginPath();x.arc(0,0,r,0,TAU);x.fill();x.fillStyle=T.c;x.beginPath();x.arc(-r*.06,-r*.1,r*.9,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(-r*.42,-r*.52,r*.26,r*.14,-.7,0,TAU);x.fill();
 simge(x,t,r,k);
 // yüz
 const g=hal.bak||[0,0],kork=hal.kork;x.fillStyle='#2a1420';for(const s of[-1,1]){if(kork){x.fillStyle='#fff';x.beginPath();x.arc(s*r*.3,r*.02,r*.23,0,TAU);x.fill();x.fillStyle='#2a1420'}x.beginPath();x.ellipse(s*r*.3+g[0]*r*.07,r*.04+g[1]*r*.07,r*.11,hal.kirp?r*.02:r*.15,0,0,TAU);x.fill()}
 x.beginPath();if(kork)x.ellipse(0,r*.47,r*.12,r*.16,0,0,TAU);else x.arc(0,r*.28,r*.2,.15,Math.PI-.15);x.fill();
 if(k&&k.hp===1&&T.hp){x.strokeStyle='#5b6a8c';x.lineWidth=2*b;x.beginPath();x.moveTo(-r*.8,-r*.2);x.lineTo(-r*.3,-r*.45);x.lineTo(-r*.1,-r*.1);x.lineTo(r*.4,-r*.6);x.stroke()}
 x.restore()}
function simge(x,t,r){x.save();x.translate(0,-r*.55);const u=r*.3;x.lineWidth=r*.11;x.lineJoin=x.lineCap='round';const P=(p,f)=>{x.beginPath();p.forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](a*u,b*u));x.closePath();x.fillStyle=f;x.fill()};
 if(t==='aci'){x.fillStyle='#ffd23c';x.beginPath();x.moveTo(0,-2.7*u);x.quadraticCurveTo(1.9*u,-.6*u,0,.5*u);x.quadraticCurveTo(-1.9*u,-.6*u,0,-2.7*u);x.fill()}
 else if(t==='yildirim')P([[.5,-2],[-1.1,.2],[-.1,.2],[-.5,1.3],[1.1,-.7],[.1,-.7]],'#fff27a');
 else if(t==='seker'){x.strokeStyle='#fff';for(const s of[-1,0,1]){x.beginPath();x.moveTo(s*u*1.1-u*.3,-u*.2);x.lineTo(s*u*1.1+u*.3,u*.4);x.stroke()}}
 else if(t==='altin')P([[-1.6,.5],[-1.7,-1.3],[-.7,-.4],[0,-1.8],[.7,-.4],[1.7,-1.3],[1.6,.5]],'#ff9d00');
 else if(t==='tohum'){x.fillStyle='#4fae3d';for(const s of[-1,1]){x.beginPath();x.ellipse(s*u*.9,-u*1.2,u*1.1,u*.55,-s*.6,0,TAU);x.fill()}}
 else if(t==='miknatis'){x.strokeStyle='#ff4a4a';x.lineWidth=r*.2;x.beginPath();x.arc(0,-u*.2,u*.95,Math.PI,0);x.stroke()}
 else if(t==='ayna'){x.fillStyle='#fff3d6';for(const s of[-1,1]){x.beginPath();x.moveTo(s*u*.8,-u*.2);x.quadraticCurveTo(s*u*2.3,-u*.8,s*u*1.9,-u*2.4);x.quadraticCurveTo(s*u*3.5,-u*.3,s*u*1.9,u*.8);x.fill()}}
 else if(t==='anka'){for(const s of[-1,0,1]){x.fillStyle=s?'#ffc629':'#fff27a';x.beginPath();x.ellipse(s*u*.9,-u*(s?1:1.6),u*.4,u*1.2,s*.5,0,TAU);x.fill()}}
 else if(t==='ikiz'){x.strokeStyle='#4e7d10';x.beginPath();x.moveTo(0,-u*.8);x.lineTo(0,u*.7);x.stroke()}
 else if(t==='dev'){x.fillStyle='#5cae38';for(const s of[-1,1]){x.beginPath();x.ellipse(s*u*1.6,-u*.6,u*1.3,u*.5,s*.7,0,TAU);x.fill()}}
 else if(t==='yanik'){x.strokeStyle='rgba(220,210,215,.6)';for(const s of[-1,1]){x.beginPath();x.moveTo(s*u*.7,-u*1.4);x.quadraticCurveTo(s*u*1.5,-u*2.1,s*u*.7,-u*2.9);x.stroke()}}
 else if(t==='gizem')met(x,'?',0,-u*.9,r*1.25,'#fff',undefined,BAS,'#7a1fa0');
 else if(t==='cin'){x.fillStyle='#8a2be2';P([[-1.1,.1],[0,-2.4],[1.1,.1]],'#c4340f')}
 else if(t==='inci'){x.fillStyle='#8fb2ff';x.beginPath();x.arc(0,-u*.1,u*.55,0,TAU);x.fill()}
 else if(t==='topac'){x.strokeStyle='#d9d0ff';x.beginPath();x.arc(0,0,u*.8,-2.6,.6);x.stroke()}
 x.restore()}
function patCiz(x,X,Y,b,a,yuz=1){x.save();x.translate(X,Y);x.rotate(a);const L=[[0,-.55,.62],[-.6,-.1,.6],[.6,-.08,.62],[-.32,.5,.55],[.38,.48,.56],[0,0,.6]];x.fillStyle='#e2ab4d';for(const[p,q,r]of L){x.beginPath();x.arc(p*b+b*.07,q*b+b*.13,r*b,0,TAU);x.fill()}x.fillStyle='#fff6df';for(const[p,q,r]of L){x.beginPath();x.arc(p*b,q*b,r*b*.93,0,TAU);x.fill()}x.fillStyle='#ffdf8e';x.beginPath();x.arc(.3*b,.12*b,b*.24,0,TAU);x.fill();if(yuz&&b>9){x.fillStyle='#5a3218';for(const s of[-1,1]){x.beginPath();x.arc(s*b*.24,-b*.06,b*.085,0,TAU);x.fill()}x.beginPath();x.arc(0,b*.1,b*.17,0,Math.PI);x.fill()}x.restore()}

// ---- müşteriler ----
const TIP=[['#f2b78c','#5a2d1a','uzun','#ffc629',''],['#d99a6c','#2b2b33','kasket','#2f6fb5','biyik'],['#f0c3a0','#7b7f8f','topuz','#5b6478','gozluk'],['#c98659','#f4efe4','kaptan','#26406b','sakal'],['#f2b78c','#d1591f','ikiz','#8bc34a',''],['#e8ae86','#3a2a24','kisa','#eef6f6','gozluk'],['#f4cba8','#1f1a2e','bere','#7a3f8f',''],['#d99a6c','#4a3728','kasket','#a8452e','biyik'],['#f0c3a0','#6b4a2e','fotr','#3e4a56','biyik'],['#e8ae86','#8f1f33','kabarik','#c22a5a',''],['#f4cba8','#e9e6df','dagin','#7a6a4a','gozluk'],['#c98659','#f5d469','uzun','#e23a2e','gozluk2']];
function musCiz(x,i,X,Y,s,m,t){const[ten,sac,st,giy,ek]=TIP[i];x.save();x.translate(X,Y+Math.sin(t*(m>1?12:2.2))*(m>1?5:1.5)*s);x.scale(s,s);const E=(a,b,p,q,f,r=0)=>{x.fillStyle=f;x.beginPath();x.ellipse(a,b,p,q,r,0,TAU);x.fill()};
 const kafa=(cx,k)=>{x.save();x.translate(cx,0);x.scale(k,k);if(st==='uzun'){E(0,-90,40,34,sac);E(-31,-64,14,40,sac,.12);E(31,-64,14,40,sac,-.12)}if(st==='kabarik'){E(-26,-100,30,30,sac);E(26,-100,30,30,sac);E(0,-116,32,30,sac);E(-36,-72,20,28,sac);E(36,-72,20,28,sac)}if(st==='dagin')for(let a=0;a<7;a++)E(-36+a*12,-108-(a%2)*12,13,18,sac,(a-3)*.3);
  E(-33,-74,8,10,ten);E(33,-74,8,10,ten);x.fillStyle=ten;x.beginPath();x.roundRect(-32,-114,64,78,30);x.fill();x.fillStyle=kar(ten,.88);x.beginPath();x.roundRect(-11,-42,22,18,6);x.fill();
  if(['uzun','kisa','topuz','ikiz','bere'].includes(st)){x.fillStyle=sac;x.beginPath();x.arc(0,-86,33,Math.PI,0);x.quadraticCurveTo(14,-98,-6,-96);x.quadraticCurveTo(-24,-94,-33,-86);x.fill()}if(st==='topuz')E(0,-124,15,13,sac);if(st==='ikiz'){E(-34,-104,10,15,sac,.5);E(34,-104,10,15,sac,-.5)}
  if(st==='kasket'||st==='kaptan'){x.fillStyle=st==='kaptan'?'#f8f5ec':giy;x.beginPath();x.ellipse(0,-108,40,20,0,Math.PI,0);x.lineTo(34,-98);x.lineTo(-34,-98);x.fill();x.fillStyle=st==='kaptan'?'#17263f':kar(giy,.7);x.beginPath();x.roundRect(-36,-102,72,9,4);x.fill();E(0,-94,28,6,kar('#17263f',.8))}
  if(st==='fotr'){x.fillStyle='#4e3a33';x.beginPath();x.roundRect(-27,-136,54,36,12);x.fill();E(0,-101,48,8,'#3b2a25');x.fillStyle=KIR;x.fillRect(-27,-111,54,7)}if(st==='bere'){E(4,-112,38,15,'#d23a46',-.12);E(8,-126,4,5,'#d23a46')}
  // gözler tavaya bakar
  const kr=Math.sin(t*1.1+cx)>.985,gx=YAN?3:2,gy=YAN?2:4;for(const q of[-13,13]){E(q,-76,8,kr?1:9,'#fff');if(!kr)E(q+(m<0?0:gx),-76+(m<0?4:gy),4,5,'#241a22');x.strokeStyle=kar(sac,.75);x.lineWidth=3.5;x.lineCap='round';x.beginPath();const w=m<0?4:m>.6?-4:0;x.moveTo(q-8,-91+(q<0?-w*.2:w*-1)*(q<0?1:-1)*-1+(m>.6?-3:0));x.lineTo(q+8,-91+(m<0?(q<0?4:-4):0)+(m>.6?-3:0));x.stroke()}
  if(ek==='gozluk'||ek==='gozluk2'){x.strokeStyle='#2a2430';x.lineWidth=3;for(const q of[-13,13]){x.beginPath();x.arc(q,-76,12,0,TAU);if(ek==='gozluk2'){x.fillStyle='rgba(30,20,40,.85)';x.fill()}x.stroke()}x.beginPath();x.moveTo(-2,-77);x.lineTo(2,-77);x.stroke()}
  E(0,-65,5,6,kar(ten,.85));x.fillStyle='#6d1f2a';x.strokeStyle='#6d1f2a';x.lineWidth=3.5;x.beginPath();if(m<0){x.arc(0,-43,9,Math.PI+.3,-.3);x.stroke()}else if(m<.15){x.moveTo(-8,-52);x.quadraticCurveTo(0,-49,8,-52);x.stroke()}else{x.arc(0,-55,6+7*Math.min(1,m),0,Math.PI);x.fill()}
  if(ek==='biyik'){x.fillStyle=sac;x.beginPath();x.moveTo(0,-60);x.quadraticCurveTo(12,-64,20,-54);x.quadraticCurveTo(8,-52,0,-56);x.quadraticCurveTo(-8,-52,-20,-54);x.quadraticCurveTo(-12,-64,0,-60);x.fill()}if(ek==='sakal'){x.fillStyle=sac;x.beginPath();x.arc(0,-60,32,.1,Math.PI-.1);x.quadraticCurveTo(0,-62,32,-57);x.fill();E(0,-49,8,4,'#6d1f2a')}x.restore()};
 x.fillStyle=giy;x.beginPath();x.moveTo(-58,40);x.quadraticCurveTo(-60,-24,-14,-32);x.lineTo(14,-32);x.quadraticCurveTo(60,-24,58,40);x.fill();x.fillStyle=kar(giy,.8);x.beginPath();x.moveTo(-14,-32);x.lineTo(0,-10);x.lineTo(14,-32);x.fill();
 if(st==='ikiz'){kafa(-25,.8);kafa(27,.8)}else kafa(0,1);x.restore()}
function kovaYer(x){const s=1+nabiz*gergin*.09+kovaV*.22;x.save();x.translate(KX+Math.sin(T*47)*gergin*gergin*KB*.025,KY);x.scale(s,s)}
function kovaCiz(x,o){const b=KB,w=b*.43,al=b*.33;kovaYer(x);x.fillStyle='rgba(8,40,40,.35)';x.beginPath();x.ellipse(4,0,w,b*.08,0,0,TAU);x.fill();
 // dolan mısırlar
 const n=Math.min(64,Math.floor(o*42));for(let i=0;i<n;i++){let sr=Math.floor(i/6),q=i%6;const y=i<42?-b*.06-sr*b*.115:-b*.84-(Math.floor((i-42)/5))*b*.085,ge=i<42?al+(w-al)*(-y/b/.84):w*(1-.16*Math.floor((i-42)/5));if(y>-b*.72)continue;const qq=i<42?(q-2.5)/2.7:((i-42)%5-2)/2.3;patCiz(x,qq*ge+Math.sin(i*7)*2,y,b*.085,i*1.7,0)}
 const Y=-b*.82;x.save();x.beginPath();x.moveTo(-w,Y);x.lineTo(w,Y);x.lineTo(al,0);x.quadraticCurveTo(0,b*.05,-al,0);x.closePath();x.clip();x.fillStyle=KRM;x.fillRect(-b,-b,2*b,1.2*b);x.fillStyle=KIR;for(let i=-3;i<3;i+=2){const p=i/3,q=(i+1)/3;x.beginPath();x.moveTo(p*w,Y);x.lineTo(q*w,Y);x.lineTo(q*al,b*.1);x.lineTo(p*al,b*.1);x.fill()}
 // doluluk: alttan yükselen tereyağı bandı
 const f=kis(o,0,1);x.fillStyle='rgba(30,40,60,.5)';x.fillRect(-b,-b,2*b,b*(1-.82*f));x.globalAlpha=.72;x.fillStyle=o>=1?'#3fbf5f':'#ffa400';x.fillRect(-b,-b*.82*f,2*b,b);x.globalAlpha=1;if(f>0){x.fillStyle='#fff6c8';x.fillRect(-b,-b*.82*f,2*b,b*.035)}x.fillStyle='rgba(60,0,0,.14)';x.beginPath();x.moveTo(w*.55,Y);x.lineTo(w,Y);x.lineTo(al,b*.1);x.lineTo(al*.55,b*.1);x.fill();x.restore();
 x.fillStyle='#fff';for(let i=0;i<9;i++){x.beginPath();x.arc(-w+w*2*(i+.5)/9,Y,w/9,0,Math.PI);x.fill()}
 x.restore()}
// etiket en son çizilir: uçan mısırlar sayıyı örtmesin
function kovaYazi(x,o,g,h){const b=KB;kovaYer(x);
 x.fillStyle=KRM;x.beginPath();x.roundRect(-b*.33,-b*.57,b*.66,b*.36,b*.08);x.fill();met(x,sayi(g),0,-b*.44,b*.17,o>=1?'#1d8a4a':KO);met(x,o<1?sayi(h-Math.floor(g))+' kaldı':'/ '+sayi(o>=2?h*YIL3:h*2),0,-b*.29,b*.105,'#8b2a20',undefined,GOV);for(let i=0;i<3;i++)yildiz(x,(i-1)*b*.2,-b*.11,b*.085,o>=[1,2,YIL3][i]);x.restore()}
function yildiz(x,X,Y,r,v){x.beginPath();for(let i=0;i<10;i++){const a=i*TAU/10-Math.PI/2,q=i%2?r*.45:r;x.lineTo(X+Math.cos(a)*q,Y+Math.sin(a)*q)}x.closePath();x.lineJoin='round';x.lineWidth=r*.35;x.strokeStyle='#5a2014';x.stroke();x.fillStyle=v?SAR:'#e9d3b0';x.fill()}
function kibritCiz(x,X,Y,b,v,t){x.save();x.translate(X,Y);x.rotate(.25);x.globalAlpha=v?1:.28;x.fillStyle='#f0c98a';x.fillRect(-b*.07,-b*.35,b*.14,b*.85);x.fillStyle=KIR;x.beginPath();x.ellipse(0,-b*.42,b*.13,b*.19,0,0,TAU);x.fill();if(v){x.fillStyle='#ffb52e';x.beginPath();const y=-b*.45,s=1+Math.sin(t*11+X)*.09;x.moveTo(0,y-b*.6*s);x.quadraticCurveTo(b*.34,y-b*.05,0,y+b*.14);x.quadraticCurveTo(-b*.34,y-b*.05,0,y-b*.6*s);x.fill();x.fillStyle='#fff3a8';x.beginPath();x.ellipse(0,y-b*.03,b*.08,b*.15,0,0,TAU);x.fill()}x.restore()}

// ---- sahne ----
let fx=[],uc=[],yz=[],bak=[0,0],sar=0,sec=null,T=0,gos=0,flas=0,buZ=0,ruh=0,ip=null,isi=0,atesli=0,yakinZ=0,yakX=0,yakY=0;
const ex=x=>TX+x*TS,ey=y=>TY+y*TS;
const KADR=['#ffc629','#ffd23c','#ff9d2e','#ff6a4a','#ff5fa2','#d94fff'];let kad=0,vurus=0,gergin=0,nabiz=0,beyaz=0,kovaV=0;
// gerilim kenarı ayrı katman: tuvale her karede tam ekran boyamak yavaş telefonda takılıyor
const kenar_=document.getElementById('ger');let kenarO=0;
function kenarYaz(){const o=ekr===null&&gergin>.03?Math.round((hareketAz?gergin*.6:gergin*(.35+.65*nabiz)*.95)*50)/50:0;if(o!==kenarO){kenarO=o;kenar_.style.opacity=o}}
function ciz(){kenarYaz();c.setTransform(DPR,0,0,DPR,0,0);const q=hareketAz?0:sar;c.drawImage(zem,0,0,W,H);if(!K||!K.k)return;
 if(isi>.02&&!demoMu){c.globalAlpha=isi;c.fillStyle=atesli>.02?'#d8431c':'#1a6f8a';c.fillRect(0,0,W,H);c.fillStyle=atesli>.02?'#f07a1f':'#175f78';const d=hareketAz?0:T*(.15+atesli*.7);for(let i=0;i<14;i++){c.beginPath();c.moveTo(TX,TY);c.arc(TX,TY,W+H,(i/14)*TAU+d,((i+.5)/14)*TAU+d);c.fill()}c.globalAlpha=1}
 if(yakinZ>.003){const z=1+yakinZ;c.translate(yakX,yakY);c.scale(z,z);c.translate(-yakX,-yakY)}c.translate((Math.random()-.5)*q,(Math.random()-.5)*q);
 const oy=K.n>0&&!demoMu;
 if(oy){musCiz(c,(K.n-1)%12,MX,MY,MS*(YAN?1:1.05),ruh,T);kovaCiz(c,gos/K.hedef)}
 c.drawImage(tava_,0,0,W,H);c.save();c.translate(TX,TY);c.scale(TS,TS);
 // sıcaklık halkası
 if(K.canli){const top=var_(K,'sabir')?2.6:1.3,o=1-kis(K.sonuk/top,0,1);c.strokeStyle=o<.35?'#ff6a4a':'#ffd23c';c.lineWidth=9;c.lineCap='round';c.beginPath();if(K.tava==='kare'){c.moveTo(-262*o,-270);c.lineTo(262*o,-270)}else c.arc(0,0,R+5,-Math.PI/2-Math.PI*o,-Math.PI/2+Math.PI*o);c.stroke();
  buZ+=(1-buZ)*.2;const b=100+Math.min(90,K.zin*2.6)+kad*9;c.globalAlpha=Math.min(.74,.3+kad*.08+.2*buZ*(flas>0?1:0)+vurus*.3);met(c,'×'+K.zin,0,8,b*(1+flas*.1+vurus*.45),KADR[kad],'center',BAS,kad>1?'#3a1020':undefined);c.globalAlpha=1;if(!demoMu){const o=kis(1-(K.yagN-K.zn)/K.yagA,0,1);const zy=K.zn<ESIK&&K.n>1;c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.roundRect(-80,84,160,16,8);c.fill();c.fillStyle=zy?'#ff7a5c':'#7fd8ff';c.beginPath();c.roundRect(-80,84,Math.max(16,160*(zy?K.zn/ESIK:o)),16,8);c.fill();c.globalAlpha=.85;met(c,zy?`yanmasın: ${ESIK-K.zn} patlama`:`yağmura ${Math.max(0,K.yagN-K.zn)}`,0,116,21,zy?'#ffc2b0':'#cfeeff','center',GOV);c.globalAlpha=1}}else buZ=0;
 if(sec&&!sec.st&&hak(K)>0){const P=onizle(K,sec);c.lineCap='round';c.setLineDash([3,13]);c.lineDashOffset=-T*60;c.lineWidth=5;c.strokeStyle='rgba(255,243,214,.85)';for(const y of P.y){c.beginPath();y.forEach(([a,b],i)=>c[i?'lineTo':'moveTo'](a,b));c.stroke()}c.lineWidth=3;c.strokeStyle='rgba(255,198,41,.4)';for(const y of P.y2){c.beginPath();y.forEach(([a,b],i)=>c[i?'lineTo':'moveTo'](a,b));c.stroke()}c.setLineDash([]);for(const h of P.h2){c.strokeStyle='rgba(255,198,41,.75)';c.lineWidth=2.5;c.beginPath();c.arc(h.x,h.y,h.r+7,0,TAU);c.stroke()}if(sec.t==='aci'){c.fillStyle='rgba(255,110,60,.2)';c.beginPath();c.arc(sec.x,sec.y,112,0,TAU);c.fill()}for(const h of P.h){c.strokeStyle='#fff3d6';c.lineWidth=4;c.beginPath();c.arc(h.x,h.y,h.r+8,0,TAU);c.stroke()}c.fillStyle='rgba(255,210,60,.4)';c.beginPath();c.arc(sec.x,sec.y,sec.r+13+Math.sin(T*9)*2,0,TAU);c.fill();sec.koru=P.h}
 const kork=sec&&sec.koru||[];
 for(const k of K.k){let b=1,y=k.y;if(k.y0>0){const u=k.t==='anka'?k.y0/.7:kis(k.y0/.3,0,1);if(k.t==='anka')b=1-u;else{if(k.y0>.3)continue;y-=u*u*200;b=1+u*.5}}if(k.st===1)b*=1.3;if(k.st===2&&k.don===undefined)continue;
  misirCiz(c,k,k.t,k.x,y,k.st===2?T*14:k.a,b,{bak,kork:kork.includes(k)||k.st===1,kirp:Math.sin(T*1.3+k.a*9)>.985,sx:K.canli&&!k.st?1+Math.sin(T*22+k.a*5)*.035:0})}
 for(const s of K.s){c.strokeStyle=s.c;c.lineWidth=7;c.lineCap='round';c.globalAlpha=.55;c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.x-s.vx*.045,s.y-s.vy*.045);c.stroke();c.globalAlpha=1;c.fillStyle='#fffbe8';c.beginPath();c.arc(s.x,s.y,5.5,0,TAU);c.fill()}
 for(const f of fx){const o=f.t/f.o;if(f.k==='alev'){c.globalAlpha=(1-o)*.65;c.fillStyle='#ff6a2e';c.beginPath();c.arc(f.x,f.y,f.r*(.4+.6*Math.sqrt(o)),0,TAU);c.fill();c.fillStyle='#ffd23c';c.beginPath();c.arc(f.x,f.y,f.r*.6*(1-o),0,TAU);c.fill()}else if(f.k==='cak'){c.globalAlpha=1-o;c.strokeStyle='#d8f0ff';c.lineWidth=6*(1-o)+1;c.beginPath();c.moveTo(f.x,f.y);for(let i=1;i<6;i++)c.lineTo(f.x+(f.x2-f.x)*i/6+(Math.random()-.5)*34,f.y+(f.y2-f.y)*i/6+(Math.random()-.5)*34);c.lineTo(f.x2,f.y2);c.stroke()}else if(f.k==='t'){c.globalAlpha=1-o;c.fillStyle=f.c;c.beginPath();c.arc(f.x,f.y,f.r*(1-o*.6),0,TAU);c.fill()}else if(f.k==='hal'){c.globalAlpha=1-o;c.strokeStyle='#fff8e0';c.lineWidth=7*(1-o)*(f.b?2:1);c.beginPath();c.arc(f.x,f.y,14+34*(f.b||1)*Math.sqrt(o),0,TAU);c.stroke()}c.globalAlpha=1}
 if(K.z==='salla'){}c.restore();
 for(const u of uc){const o=kis((u.t-u.b)/.55,0,1),e=o*o,x=u.x+(KX+u.s-u.x)*e,y=u.y+(KY-KB*.9-u.y)*e-Math.sin(o*Math.PI)*70*(YAN?1:.6),b=(o?1:Math.min(1.25,u.t*14))*17*TS*1.25*(1-.35*o);patCiz(c,x,y,b,u.a+o*5)}
 if(oy)kovaYazi(c,gos/K.hedef,gos,K.hedef);
 if(beyaz>.02&&!hareketAz){c.fillStyle='rgba(255,246,214,'+(beyaz*.6).toFixed(3)+')';c.fillRect(-40,-40,W+80,H+80)}
 if(oy){gosterge()}
 if(duy.length&&oy){const d=duy[0],o=d.t/1.15;let b=d.b*(1+.7*Math.max(0,1-d.t*8));c.font=d.b+'px '+BAS;b*=Math.min(1,(Math.min(W,R*TS*2.3)-30)/c.measureText(d.s).width);c.globalAlpha=1-Math.max(0,o-.75)/.25;c.save();c.translate(TX,TY-R*TS*.62);c.rotate(-.045);met(c,d.s,0,0,b,d.c,'center',BAS,'#3a1020');c.restore();c.globalAlpha=1}
 for(const y of yz){const o=y.t/y.o;c.globalAlpha=1-Math.max(0,o-.6)/.4;const b=y.b*(1+.5*Math.max(0,1-y.t*9));c.font=b+'px '+BAS;const g=c.measureText(y.s).width/2+8;met(c,y.s,g*2>W?W/2:kis(y.x,g,W-g),y.y,b,y.c,'center',BAS,'#17302f')}c.globalAlpha=1}
function gosterge(){const y0=GU+30;met(c,sayi(K.puan),16,y0,YAN?34:28,KRM,'left',BAS,'#0b4f4e');met(c,K.n+'. müşteri',16,y0+(YAN?32:27),YAN?19:17,'#c9f0e6','left',GOV);
 if(K.seri>0){const y=y0+(YAN?66:56),b=YAN?22:18;kibritCiz(c,24,y+4,b*1.1,1,T);met(c,`Seri ${K.seri}: +%${Math.round((seriKat(K)-1)*100)} puan`,38,y,b,SAR,'left',BAS,'#0b4f4e')}
 const m=musteri(K.n),b=YAN?Math.min(40,H*.06):36,X=YAN?KX:W/2,Y=YAN?Math.min(H-34,KY+44):H-34;
 const hk=hak(K),n=Math.max(3,hk),s=K.sal,w=n*b*.62+22+(K.z==='salla'?70:Math.max(1,s)*25+20);let x=X-w/2+b*.3;c.fillStyle='rgba(7,56,56,.72)';c.beginPath();c.roundRect(X-w/2-12,Y-27,w+24,54,12);c.fill();for(let i=0;i<n;i++){const bd=i>=K.kiv&&i<hk;kibritCiz(c,x,Y+7,b*.92*(bd?1.2+.12*Math.sin(T*12):1),i<hk,T);x+=b*.62}x+=16;
 c.strokeStyle=KRM;c.lineCap='round';if(K.z==='salla')met(c,'sallama yok',x+22,Y,14,KRM,'center',GOV);else for(let i=0;i<Math.max(1,s);i++){c.globalAlpha=s?1:.3;c.lineWidth=3.4;c.beginPath();c.moveTo(x-8,Y);c.lineTo(x+8,Y);c.moveTo(x-4,Y-5);c.lineTo(x-9,Y);c.lineTo(x-4,Y+5);c.moveTo(x+4,Y-5);c.lineTo(x+9,Y);c.lineTo(x+4,Y+5);c.stroke();c.globalAlpha=1;x+=25}
 if(K.sos.length){const g=YAN?24:20;let x=YAN?W-26:W-22,y=YAN?H-30:GU+80;for(const s of[...K.sos].reverse()){soscCiz(c,s,x,y,g);if(YAN)y-=g*1.75;else x-=g*1.05}}
 if(kart){const o=Math.min(1,kart.t*5,(kart.o-kart.t)*4);c.globalAlpha=Math.max(0,o);const X=TX,Y=TY,w=Math.min(W-28,430);c.fillStyle=KRM;c.beginPath();c.roundRect(X-w/2,Y-68,w,136,16);c.fill();met(c,m.ad,X,Y-36,Math.min(30,w/12),KIR);met(c,'“'+m.s+'”',X,Y,Math.min(19,w/20),KO,'center',GOV);met(c,m.q||`Kovayı doldur: ${sayi(K.hedef)} puan.`,X,Y+34,Math.min(20,w/19),m.q?'#b3261c':'#0c6463','center',GOV);c.globalAlpha=1}
 if(ip&&!kart){const f=YAN?20:17;c.font='800 '+f+'px '+GOV;const w0=Math.min(W-28,YAN?TS*600:W);const L=[];let t='';for(const k of ip.s.split(' ')){if(t&&c.measureText(t+' '+k).width>w0-36){L.push(t);t=k}else t=t?t+' '+k:k}L.push(t);const w=Math.max(...L.map(l=>c.measureText(l).width))+34,h=L.length*(f+5)+16,X=TX,Y=YAN?TY+R*TS*.72:TY-R*TS-4;c.fillStyle=SAR;c.beginPath();c.roundRect(X-w/2,Y-h/2,w,h,10);c.fill();L.forEach((l,i)=>met(c,l,X,Y-h/2+8+(f+5)*(i+.5)+1,f,'#3b1a10','center',GOV))}}
const SR={tereyag:'#ffd23c',lastik:'#5b6478',tuz:'#f4f7ff',surup:'#a8501e',biber:'#e23a2e',kibrit:'#ff8a1f',bilek:'#f2b78c',kepce:'#9fb4bd',kenar:'#e58a4e',geri:'#38a8ff',sis:'#19b8b0',sade:'#ffc629',karisik:'#ff5fa2',kulp:'#c9603c',sabir:'#3b3444',sans:'#d94fff',bulut:'#8fb8d8',havai:'#7a5cff',midas:'#ffd700',firin:'#ff5a1f'};
function soscCiz(x,s,X,Y,b,p=0){const r=SR[s];x.save();x.translate(X,Y);if(K&&K.par&&K.par[s]>0)x.scale(1.3,1.3);x.fillStyle='rgba(8,40,40,.35)';x.beginPath();x.ellipse(2,b*.72,b*.42,b*.12,0,0,TAU);x.fill();x.fillStyle=r;x.beginPath();x.moveTo(-b*.16,-b*.5);x.lineTo(b*.16,-b*.5);x.quadraticCurveTo(b*.18,-b*.22,b*.4,-b*.05);x.lineTo(b*.4,b*.6);x.quadraticCurveTo(b*.4,b*.72,b*.26,b*.72);x.lineTo(-b*.26,b*.72);x.quadraticCurveTo(-b*.4,b*.72,-b*.4,b*.6);x.lineTo(-b*.4,-b*.05);x.quadraticCurveTo(-b*.18,-b*.22,-b*.16,-b*.5);x.fill();x.fillStyle='rgba(255,255,255,.3)';x.fillRect(-b*.3,b*.02,b*.09,b*.5);x.fillStyle=KIR;x.beginPath();x.roundRect(-b*.2,-b*.76,b*.4,b*.27,b*.06);x.fill();x.fillStyle=KRM;x.beginPath();x.roundRect(-b*.3,b*.1,b*.6,b*.38,b*.05);x.fill();met(x,SOS[s].ad[0],0,b*.31,b*.33,'#5a2014');x.restore()}
