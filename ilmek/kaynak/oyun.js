// ===== OYUN MANTIĞI =====
let W=1100,H=700,UST=100,ALT=64,DAR=false;
const TAU=Math.PI*2, kis=(v,a,b)=>v<a?a:v>b?b:v, ara=(a,b)=>a+Math.random()*(b-a), uz=(a,b,c,d)=>Math.hypot(a-c,b-d);
const sec=(a,r=Math.random)=>a[Math.floor(r()*a.length)];
const KOLON=120;
let G=null, zar=Math.random;
function tohum(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

// ---- kalıcı kayıt ----
const KAYIT='ilmek-1';
let D={rekor:0,desen:[],tip:{},enBant:0,dolanan:0,enGece:1,oyun:0,sandik:[],igne:'celik',gece:1,acik:['celik'],gunluk:{},ses:true,tek:0};
try{Object.assign(D,JSON.parse(localStorage.getItem(KAYIT)||'{}'))}catch(e){}
const kaydet=()=>{try{localStorage.setItem(KAYIT,JSON.stringify(D))}catch(e){}};

// ---- desen tanıma ----
function uyar(s,o,p){const b={};for(let i=0;i<p.length;i++){const c=s[o+i];if(c===JOKER)continue;const h=p[i];
  if(b[h]===undefined){for(const k in b)if(b[k]===c)return null;b[h]=c}else if(b[h]!==c)return null}return b}
function desenler(s){const r=[];DESEN.forEach((d,i)=>{let v=false;
  if(d.p){for(let o=0;o+d.p.length<=s.length&&!v;o++)v=!!uyar(s,o,d.p)}
  else if(d.len)v=s.length>=d.len;
  else if(s.length>=d.pal){v=new Set(s.filter(c=>c<4)).size>1;for(let k=0;k<s.length>>1&&v;k++){const a=s[k],b=s[s.length-1-k];if(a!==b&&a!==JOKER&&b!==JOKER)v=false}}
  if(v)r.push(i)});return r}
function desenM(i){const d=DESEN[i],h=G.hed;let m=d.m;if((d.id==='kurt'||d.id==='pitrak')&&h.kurtdisi)m+=4*h.kurtdisi;
  if(h.ayna&&AYNA.includes(d.id))m+=3*h.ayna;if(h.cift&&CIFT.includes(d.id))m+=3*h.cift;return m}
const dizi=b=>b.map(x=>x.c).filter(c=>c<5);

function hesap(bon,gergin){let t=0,ek=0;const h=G.hed;
  bon.forEach((b,i)=>{let v=(b.c===JOKER?60:10)+i*(2+3*(h.dugum||0));if(b.c<4)v+=15*(h['k'+b.c]||0);
    if(b.olgun)v*=2*Math.pow(2,h.sabir||0);if(b.halka&&h.tig)v*=2*h.tig;t+=v;ek+=b.ek||0});
  const ds=desenler(dizi(bon));let m=1+ek;ds.forEach(i=>m+=desenM(i));
  if(gergin)m+=2+4*(h.gergin||0);if(h.zincir&&ds.length)m+=Math.min(6,G.zincir);
  return{t,m,ds,ek,gergin,p:Math.round(t*m*(G.olay&&(G.olay.id==='sis'||G.olay.id==='dikenli')?1.5:1))}}

// ---- koşu ----
const HEDEF=[0,700,2100,4600,0,9500,17000,28000,0];
function hedefPuan(b,g){let v=b<=8?HEDEF[b]:28000*Math.pow(1.5,b-7);return Math.round(v*(1+.3*(g-1))/10)*10}
const bossMu=b=>b%4===0;

function yeniOyun(o={}){
  zar=o.tohum?tohum(o.tohum):Math.random;
  G={mod:'oyun',gunluk:o.tohum?o.gun:null,gece:o.gece||1,igne:o.igne||'celik',bant:0,hed:{},hedSay:0,puan:0,ilk:0,ilerleme:0,yar:[],delik:[],yama:[],n:{x:W/2,y:H*.62,a:-Math.PI/2,sers:0,px:W/2,py:H*.62},
   tx:W/2,ty:H*.55,yol:[],bon:[],mak:[],fx:[],yazi:[],t:0,bt:0,sar:0,yavas:1,don:0,zincir:0,kilim:[],kes:0,say:0,
   st:{ilmek:0,cekis:0,enPuan:0,enCarpan:0,enDizi:0,yeni:[],dolanan:0,desenSay:{}},sinc:{},gorulen:{},bitti:0,son:null,istekNo:0,sayac:{},dizCizgi:0,afis:null};
  G.maks=6-(G.igne==='gumus'?1:0)-(G.gece>=5?1:0);
  ozellik();
  if(G.igne==='altin'){const h=HEDIYE.filter(h=>h.r<2&&!h.sart);for(let i=0;i<2;i++)hediyeAl(sec(h,zar).id)}
  bantBasla();
}
function ozellik(){const h=G.hed,i=G.igne;
  G.L=1900*(1+.22*(h.makara||0))*(i==='tig'?1.12:i==='kemik'?.85:1);
  G.hiz=680*(1+.12*(h.parmak||0))*(i==='gumus'?1.22:i==='cuvaldiz'?.86:1);
  G.r=13*(1+.35*(h.miknatis||0))*(i==='cuvaldiz'?1.75:i==='tig'?.8:1);
  G.boya=!!h.boya||i==='tig';G.devam=!!h.devam||i==='kemik'}
function hediyeAl(id){G.hed[id]=(G.hed[id]||0)+1;G.hedSay++;if(id==='yama')for(let k=0;k<2;k++)if(G.delik.length)yamala(G.delik[0]);ozellik()}
function hediyeSec(){const r=[],uy=HEDIYE.filter(h=>(G.hed[h.id]||0)<h.n&&!(h.sart&&!h.sart(G))&&!(h.id==='boya'&&G.igne==='tig')&&!(h.id==='devam'&&G.igne==='kemik'));
  while(r.length<3&&r.length<uy.length){const z=zar(),n=z<.09+.012*G.bant?2:z<.45?1:0,a=uy.filter(h=>h.r===n&&!r.includes(h));const s=a.length?sec(a,zar):sec(uy.filter(h=>!r.includes(h)),zar);r.push(s)}return r}

function bantBasla(){
  G.bant++;G.bt=0;G.ilerleme=0;G.bitti=0;G.yar.length=0;G.mak.length=0;G.yol=[];G.bon=[];G.nazar=G.hed.nazar||0;G.sayac={makas:9,koza:14,altin:16,orumcek:12};G.sar=0;
  G.boss=bossMu(G.bant);G.hedef=hedefPuan(G.bant,G.gece);G.bantPuan=0;G.kilim.push({seg:[],b:G.boss?1:0});
  const ol=G.boss||G.bant<2||zar()<.3?null:sec(OLAY.filter(o=>o.b<=G.bant&&(!G.olay||o.id!==G.olay.id)),zar);G.olay=ol;
  const r1=Math.floor(zar()*4);G.iki=[r1,(r1+1+Math.floor(zar()*3))%4];
  if(!G.istek)yeniIstek();
  G.zorluk=G.bant-1+(G.gece-1)*1.3;
  let ad=G.bant+'. bant',alt='';
  if(G.boss){ad='Güve Ana';alt='İpinle etrafını dolan! Desenli çekişler de onu yaralar.';const hp=2+G.bant/4+Math.min(3,G.gece-1);
    G.yar.push({k:'ana',x:W/2,y:-80,r:62,hp,mhp:hp,hal:'gel',t:0,cd:0,sar:[],n:0,vx:0,vy:0})}
  else if(ol){ad=ol.ad;alt=ol.a}
  else alt=G.bant===1?sec(NINE.bas):YENI[G.bant]||'';
  if(!ol&&YENI[G.bant]&&!G.boss)alt=YENI[G.bant];
  G.afis={ad,alt,t:0};
  const n=G.bant===1?6:8;for(let i=0;i<n&&!(G.boss&&i>2);i++){const y=bocekYap();y.x=ara(60,W-60);y.y=ara(UST+30,H-ALT-30);if(uz(y.x,y.y,G.n.x,G.n.y)<110)y.x=(y.x+W/2)%W;G.yar.push(y)}
  if(Ses)Ses.muzik(true,G.boss?8:G.bant);
}
const YENI={2:'Dikenler geldi. Dokunma, etrafından dolan.',3:'Makaslar geldi. İpini kesmeden çek!',5:'Renk değiştiren böcekler ve ip yiyen örümcekler.',6:'Kumaş inceliyor, güveler acıkıyor.',7:'Şafağa bir bant kaldı, sonra Güve Ana.'};

function yeniIstek(){const ilk=['goz','kurt','cengel','akrep','yildiz'];let id;
  if(G.istekNo<ilk.length&&D.oyun<3)id=ilk[G.istekNo];
  else{const top=3+G.bant*.9,a=DESEN.filter(d=>d.p&&d.m<=top&&(!G.istek||d.id!==G.istek.id)&&d.m>=Math.min(3,G.bant*.5));
    const uyg=G.olay&&G.olay.id==='ikirenk'?a.filter(d=>!/[CD]/.test(d.p)):a;id=sec(uyg.length?uyg:a,zar).id}
  G.istekNo++;G.istek=DESEN[DI[id]];G.istekT=0}

// ---- yaratıklar ----
function kenar(y){const k=Math.random()*(2*W+2*H);const m=40;if(k<W){y.x=k;y.y=UST-m}else if(k<2*W){y.x=k-W;y.y=H+m}else if(k<2*W+H){y.x=-m;y.y=ara(UST,H-ALT)}else{y.x=W+m;y.y=ara(UST,H-ALT)}return y}
const renkSec=()=>G.olay&&G.olay.id==='ikirenk'?sec(G.iki):Math.floor(Math.random()*4);
const omur=()=>Math.max(6.5,17-.95*G.zorluk)*(G.gece>=2?.88:1)*(G.igne==='altin'?.85:1)*(G.boss?1.35:1)*ara(.85,1.2);
function bocekYap(c){c=c===undefined?renkSec():c;return{k:'b',c,x:0,y:0,r:21,a:ara(0,TAU),t:ara(0,9),om:omur(),hal:'gez',vx:0,vy:0,d:0}}
function yap(k,o={}){return Object.assign({k,x:0,y:0,r:22,a:ara(0,TAU),t:0,om:omur(),hal:'gez',vx:0,vy:0,d:0},o)}
const say=k=>{let n=0;for(const y of G.yar)if(y.k===k)n++;return n};

function dogur(dt){
  if(G.bitti)return;const z=G.zorluk,ol=G.olay&&G.olay.id,S=G.sayac;
  const enc=G.boss?(G.bant>4?6:4):Math.min(22,8+1.2*z)*(ol==='dugun'?1.5:1)*(W*H<700000?.85:1);
  G.sar-=dt;
  if(G.sar<=0){G.sar=Math.max(.42,1.15-.075*z-G.bt*.004)*(ol==='dugun'?.5:1)*(G.boss?1.7:1);
    const n=G.yar.length;if(n<enc){const p=Math.random();
      if((G.bant>=3&&p<(ol==='tirtil'?.45:.08))||(ol==='tirtil'&&p<.45)){const A=renkSec(),B=renkSec();G.yar.push(kenar(yap('tirtil',{seg:sec([[A,B,A],[A,A,B],[A,A,A],[A,B,renkSec()]]),iz:[],r:17})))}
      else if(G.bant>=5&&p<.17)G.yar.push(kenar(yap('buka',{c:renkSec()})));
      else if(p>.88){const c=renkSec(),b=kenar(bocekYap(c));G.yar.push(b);for(let i=0;i<2;i++){const e=bocekYap(c);e.x=b.x+ara(-50,50);e.y=b.y+ara(-50,50);G.yar.push(e)}}
      else G.yar.push(kenar(bocekYap()))}
    const dk=ol==='dikenli'?7:G.bant>=2&&!G.boss?Math.min(4,1+(G.gece>=3?2:0)+Math.floor(G.bant/3)):0;
    if(say('diken')<dk&&Math.random()<.35)G.yar.push(kenar(yap('diken',{om:ara(16,26),r:19})))}
  for(const k in S)S[k]-=dt;
  if(G.bant>=3&&S.makas<=0){S.makas=Math.max(6,15-z*.8)*ara(.8,1.2);for(let i=0;i<(G.gece>=4?2:1);i++)makasGel()}
  if(G.bant>=2&&S.koza<=0&&!G.boss){S.koza=ara(22,34);if(!say('koza'))G.yar.push(yap('koza',{x:ara(80,W-80),y:ara(UST+50,H-ALT-50),can:3,om:17,r:26,cd:0,dog:0}))}
  if(S.altin<=0){S.altin=ara(17,28)/(1+(G.hed.ay||0))/(ol==='dolunay'?4:1);G.yar.push(kenar(yap('altin',{c:JOKER,om:8})));Ses.altin();ipucu('altin','Altın güve! Her rengin yerine geçer.')}
  if(G.bant>=5&&S.orumcek<=0){S.orumcek=ara(14,22);if(!say('orumcek'))G.yar.push(kenar(yap('orumcek',{om:20,r:20})))}
}
function makasGel(){const y=kenar(yap('makas',{r:26,om:9,hal:'bekle',bek:1.3}));let hx=W/2+ara(-W/4,W/4),hy=H/2+ara(-H/5,H/5);if(G.yol.length>4&&G.bon.length){const p=sec(G.yol);hx=p.x;hy=p.y}
  y.a=Math.atan2(hy-y.y,hx-y.x);y.hz=150+G.zorluk*9;G.yar.push(y);ipucu('makas','Makas geliyor! İpini kesmeden önce çek ya da etrafını dolan.')}

function yurut(y,dt){
  y.t+=dt;y.d=Math.min(1,y.d+dt*3);const ol=G.olay&&G.olay.id;
  if(y.k==='ana')return anaYurut(y,dt);
  if(y.k==='koza'){y.om-=dt;y.cd-=dt;if(y.om<=0)y.sil=1;return}
  if(y.k==='makas'){if(y.hal==='bekle'){y.bek-=dt;if(y.bek<=0)y.hal='gez';return}
    y.x+=Math.cos(y.a)*y.hz*dt;y.y+=Math.sin(y.a)*y.hz*dt;y.cd=(y.cd||0)-dt;y.om-=dt;
    if(y.cd<=0&&G.yol.length>3){const s=G.yol[G.yol.length-1].s;for(let i=1;i<G.yol.length;i++){const p=G.yol[i];if(s-p.s<30)break;if(uz(p.x,p.y,y.x+Math.cos(y.a)*16,y.y+Math.sin(y.a)*16)<17){y.cd=1.2;kes(i,y);break}}}
    if(y.t>2&&(y.x<-70||y.x>W+70||y.y<UST-80||y.y>H+70)||y.om<=0)y.sil=1;return}
  if(y.k==='orumcek'){y.om-=dt;if(y.om<=0&&!y.tir){y.sil=1;return}
    if(!G.bon.length||!G.yol.length)y.tir=0;
    let h=G.bon.length?G.yol[0]:{x:W/2+Math.sin(y.t*.6)*W*.3,y:(H+UST)/2+Math.cos(y.t*.45)*H*.25};
    const u=uz(h.x,h.y,y.x,y.y),v=y.tir?95:115;y.a=Math.atan2(h.y-y.y,h.x-y.x);
    if(u>4){const m=Math.min(u,v*dt);y.x+=Math.cos(y.a)*m;y.y+=Math.sin(y.a)*m}
    if(G.bon.length&&u<14){y.tir=1;ipucu('orumcek','Örümcek ipini kuyruğundan yiyor. İğneyi ona batır!');
      if(G.yol.length>4){G.yol.shift();while(G.bon.length&&G.bon[0].s<G.yol[0].s){const b=G.bon.shift();tane(b.x,b.y,renk(b.c),8);Ses.kemir();diziDegisti()}}}
    return}
  // kumaş yiyenler
  if(y.hal==='kemir'){y.kt+=dt;if(Math.random()<dt*7)Ses.kemir();if(Math.random()<dt*14)tane(y.x+ara(-14,14),y.y+ara(-8,16),'#6d3a57',1);
    if(y.kt>=y.ks){delikAc(y.x,y.y);y.sil=1}return}
  if(G.don>0)return;
  if(y.k==='buka'){y.rt=(y.rt||1.5)-dt;if(y.rt<=0){y.rt=1.5;y.c=(y.c+1)%4;y.d=.6}}
  const ic=y.x>20&&y.x<W-20&&y.y>UST&&y.y<H-ALT+10;
  if(ic&&ol!=='dugun'&&!(D.tip.cek===undefined&&G.bant===1))y.om-=dt;if(ol==='dugun'&&y.k==='altin')y.om-=dt;
  let v=50,a=y.a;
  if(y.k==='altin'){v=210;y.a+=Math.sin(y.t*3.1)*dt*4+ara(-3,3)*dt;if(Math.random()<dt*20)tane(y.x,y.y,ALTIN,1,20)}
  else if(y.k==='diken'){v=26;y.a+=Math.sin(y.t*.5)*dt*.4}
  else if(y.k==='tirtil'){v=62;y.a+=Math.sin(y.t*1.7)*dt*1.6}
  else if(y.k==='buka'){v=44;y.a+=ara(-2,2)*dt}
  else if(y.c===0){v=48;y.a+=ara(-1.6,1.6)*dt}
  else if(y.c===1){v=88;y.a+=Math.sin(y.t*2.3)*dt*3.2+ara(-3,3)*dt}
  else if(y.c===2){const f=(y.t%1.35);if(f<dt)y.a+=ara(-1.7,1.7);v=f<.32?300:8}
  else{v=52;a=y.a+Math.sin(y.t*1.9)*1.1}
  v*=1+Math.min(.5,G.zorluk*.035);
  const mx=36;let hx=0,hy=0;if(y.x<mx)hx=1;if(y.x>W-mx)hx=-1;if(y.y<UST+mx)hy=1;if(y.y>H-ALT-mx*.6)hy=-1;
  if(hx||hy){const h=Math.atan2(hy||Math.sin(y.a)*.3,hx||Math.cos(y.a)*.3);let f=((h-y.a+Math.PI*3)%TAU)-Math.PI;y.a+=f*Math.min(1,dt*6);if(y.c===2&&y.k==='b')v=Math.max(v,90)}
  y.vx=Math.cos(a)*v;y.vy=Math.sin(a)*v;y.x+=y.vx*dt;y.y+=y.vy*dt;
  if(ol==='ruzgar')y.x+=Math.sin(G.t*.35)*55*dt,y.y+=Math.cos(G.t*.27)*20*dt;
  if(ol==='ruzgar'){y.x=kis(y.x,-50,W+50);}
  if(y.k==='tirtil'){y.iz.unshift({x:y.x,y:y.y});if(y.iz.length>60)y.iz.pop()}
  if(y.om<=0){if(y.k==='altin'||y.k==='diken'){y.sil=1;tane(y.x,y.y,KREM,5)}else if(ic){y.hal='kemir';y.kt=0;y.ks=Math.max(2.3,4.2-.14*G.zorluk);ipucu('kemir','Kemirmeye başladı! Halka dolmadan yakala, iki kat değer.')}else y.om=1}
}
function anaYurut(y,dt){
  y.cd-=dt;y.ht=(y.ht||0)-dt;
  if(y.sersem>0){y.sersem-=dt;y.x+=Math.sin(y.t*40)*60*dt;return}
  if(y.hal==='gel'){y.y+=130*dt;if(y.y>UST+130){y.hal='gez';y.ht=3.5;y.a=ara(0,TAU)}}
  else if(y.hal==='gez'){const hx=W/2+Math.sin(y.t*.55)*(W/2-120),hy=(UST+H-ALT)/2+Math.sin(y.t*.83)*(H-UST-ALT)*.28;const u=uz(hx,hy,y.x,y.y),m=Math.min(u,(75+G.bant*3)*dt);if(u>1){y.x+=(hx-y.x)/u*m;y.y+=(hy-y.y)/u*m}
    if(y.ht<=0){if(++y.n%(G.bant>4?3:4)===0){y.hal='kemir';y.kt=0;y.ks=5}else{y.hal='nisan';y.ht=1;Ses.vur(160,.4,.7)}}}
  else if(y.hal==='nisan'){y.a=Math.atan2(G.n.y-y.y,G.n.x-y.x);if(y.ht<=0){y.hal='atil';y.ht=.55;Ses.his(700,.5,.4)}}
  else if(y.hal==='atil'){y.x=kis(y.x+Math.cos(y.a)*640*dt,60,W-60);y.y=kis(y.y+Math.sin(y.a)*640*dt,UST+50,H-ALT-40);
    if(G.yol.length>3){const s=G.yol[G.yol.length-1].s;for(let i=G.yol.length-1;i>0;i--){const p=G.yol[i];if(s-p.s<40)continue;if(uz(p.x,p.y,y.x,y.y)<42){kes(i,y);break}}}
    if(y.ht<=0){y.hal='gez';y.ht=ara(3.2,4.6)}}
  else if(y.hal==='kemir'){y.kt+=dt;if(Math.random()<dt*9)Ses.kemir();if(y.kt>=y.ks){delikAc(y.x,y.y);y.hal='gez';y.ht=4}}
}
function anaVur(y){if(y.cd>0||G.bitti||y.hal==='gel')return false;y.cd=.9;y.hp--;y.sersem=.8;if(y.hal!=='gez'){y.hal='gez';y.ht=2.6}y.sar.push([ara(-.5,.5),ara(-22,22)]);sars(9);Ses.buyuk(1);G.yavas=.25;tane(y.x,y.y,KREM,30,260);
  yaz(y.x,y.y-70,y.hp>0?'Dolandı!':'Güve Ana yenildi!',KREM,34);const p=G.ilerleme;G.ilerleme=1-y.hp/y.mhp;kilimIsle(p,G.ilerleme,G.bon.length>1?dizi(G.bon):[0,2,1,3],y.hp%8);
  if(y.hp<=0){y.sil=1;for(let i=0;i<5;i++)tane(y.x+ara(-60,60),y.y+ara(-50,50),RENK[i%4].c,16,320);G.puan+=1500*G.bant;if(G.delik.length)yamala(G.delik[0]);bantBitti()}return true}

function delikAc(x,y){if(G.bitti)return;if(G.nazar>0){G.nazar--;yaz(x,y,'Nazar boncuğu korudu',RENK[1].l,24);tane(x,y,RENK[1].c,24);Ses.yama();return}
  x=kis(x,50,W-50);y=kis(y,UST+45,H-ALT-45);for(let k=0;k<12;k++){const o=G.delik.find(d=>uz(d.x,d.y,x,y)<84);if(!o)break;x=kis(x+ara(-90,90),50,W-50);y=kis(y+ara(-90,90),UST+45,H-ALT-45)}
  const kn=[];for(let i=0;i<22;i++)kn.push(ara(.78,1.15));G.delik.push({x,y,r:34,kn,dk:0,cd:0,d:0});sars(10);Ses.delik();tane(x,y,'#7b4566',22,200);
  ipucu('delik','Delik açıldı! İpinle etrafını iki kez dolanırsan yamanır.');
  if(G.delik.length>=G.maks)bitir(false)}
function yamala(d){const i=G.delik.indexOf(d);if(i<0)return;G.delik.splice(i,1);G.yama.push({x:d.x,y:d.y,c:Math.floor(Math.random()*4),a:ara(-.25,.25)});tane(d.x,d.y,KREM,18);Ses.yama();yaz(d.x,d.y-20,'Yamandı',KREM,24)}

// ---- ip ----
const sonS=()=>G.yol.length?G.yol[G.yol.length-1].s:0, kullan=()=>G.yol.length?sonS()-G.yol[0].s:0;
const renk=c=>c<4?RENK[c].c:c===JOKER?ALTIN:'#a58ba3';
function noktaEkle(x,y){const Y=G.yol,p=Y[Y.length-1];const n={x,y,s:p?p.s+uz(x,y,p.x,p.y):0};Y.push(n);
  if(!G.bon.length){while(Y.length>2&&n.s-Y[0].s>G.L*.55)Y.shift()}
  if(Y.length>6&&p)halkaBak(p,n)}
function kesis(a,b,c,d){const x1=b.x-a.x,y1=b.y-a.y,x2=d.x-c.x,y2=d.y-c.y,q=x1*y2-y1*x2;if(!q)return null;const t=((c.x-a.x)*y2-(c.y-a.y)*x2)/q,u=((c.x-a.x)*y1-(c.y-a.y)*x1)/q;return t>=0&&t<=1&&u>=0&&u<=1?{x:a.x+t*x1,y:a.y+t*y1}:null}
function icinde(P,x,y){let w=0;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[j],b=P[i];if(a.y<=y){if(b.y>y&&(b.x-a.x)*(y-a.y)-(x-a.x)*(b.y-a.y)>0)w++}else if(b.y<=y&&(b.x-a.x)*(y-a.y)-(x-a.x)*(b.y-a.y)<0)w--}return w!==0}
function halkaBak(p,n){const Y=G.yol;for(let i=Y.length-5;i>0;i--){if(n.s-Y[i].s<70)continue;const k=kesis(p,n,Y[i-1],Y[i]);if(!k)continue;
  const P=[k,...Y.slice(i,-1)];let al=0;for(let a=0,b=P.length-1;a<P.length;b=a++)al+=P[b].x*P[a].y-P[a].x*P[b].y;if(Math.abs(al)/2<1500)continue;halka(P,i);return}}
function halka(P,i){
  const ic=G.yar.filter(y=>!y.sil&&y.d>.3&&!(y.k==='makas'&&y.hal==='bekle')&&icinde(P,y.x,y.y));let is=0;
  const al=ic.filter(y=>y.k!=='ana'&&y.k!=='koza');
  // halkadakiler renge göre dizilir; dizideki son renkten başlar
  const sr=dizi(G.bon).pop()||0;const an=y=>y.k==='tirtil'?-1:y.c===undefined?9:y.c===JOKER?5:(y.c-sr+4)%4;al.sort((a,b)=>an(a)-an(b));
  if(!G.bon.length&&al.length)G.yol=G.yol.slice(Math.max(0,i-1));
  let bs=0;al.forEach(y=>{bs+=diz(y,true)});is+=al.length;
  if(al.length>=4)yaz(G.n.x,G.n.y-54,al.length+' böcek birden!',KREM,26);
  ic.forEach(y=>{if(y.k==='ana'){if(anaVur(y))is++}else if(y.k==='koza'){kozaAc(y);is++}});
  for(const d of [...G.delik])if(d.cd<=0&&icinde(P,d.x,d.y)){d.cd=.7;d.dk+=G.hed.yamaci?2:1;is++;if(d.dk>=2)yamala(d);else{Ses.halka();yaz(d.x,d.y-44,'Bir tur daha',KREM,20)}}
  if(is){G.fx.push({k:'halka',P,t:0,c:al.length&&al[0].c<5?renk(al[0].c):KREM});Ses.halka();G.st.dolanan+=al.length;D.dolanan+=al.length;G.yavas=Math.min(G.yavas,.5);ipucuBitti('halka')}
  else if(!G.fx.some(f=>f.k==='halka'))G.fx.push({k:'halka',P,t:.25,c:KREM})}
function diz(y,hal){ // yaratığı ipe geçir
  y.sil=1;const s=sonS(),N=G.n;const ek=(c,o={})=>{const b=Object.assign({c,s,x:y.x,y:y.y,hx:hal?null:y.x,halka:hal,t:0,olgun:y.hal==='kemir',k:y.k,ox:y.x,oy:y.y},o);
     if(hal&&G.boya&&c<4){const l=dizi(G.bon).pop();if(l!==undefined&&l<4)b.c=l}
     if(!G.bon.length&&!hal){const l=G.yol[G.yol.length-1];if(G.yol.length>3)G.fx.push({k:'gevsek',P:G.yol,t:0});G.yol=l?[l]:[{x:N.x,y:N.y,s:0}]}
     G.bon.push(b);G.say++;G.st.ilmek++;
     if(G.hed.ikiz&&c<5&&G.say%5===0){G.bon.push(Object.assign({},b));yaz(y.x,y.y-26,'İkiz!',RENK[1].l,20)}};
  if(y.k==='tirtil'){let q=y.seg;if(y.vur===2)q=[...q].reverse();q.forEach((c,i)=>{const z=y.iz[Math.min(y.iz.length-1,i*9)]||y;ek(c,{ox:z.x,oy:z.y})})}
  else if(y.k==='diken')ek(DUZ,{ek:1});else if(y.k==='makas'){ek(DUZ,{ek:3});yaz(y.x,y.y-30,'Makas bağlandı: çarpan +3',KREM,22);sars(5)}
  else if(y.k==='orumcek')ek(DUZ,{ek:2});else ek(y.c);
  // aynı anda dizilenleri ip boyunca yay
  const T=G.bon,n=T.length,mn=G.yol[0].s;let k=0;for(let i=n-1;i>=0&&T[i].s>=s-.01&&!T[i].yer;i--)k++;
  if(hal)for(let i=0;i<k;i++)T[n-1-i].s=Math.max(mn,s-i*19);
  tane(y.x,y.y,renk(y.c===undefined?5:y.c),hal?6:10,150);Ses.diz(T.length);if(y.hal==='kemir')yaz(y.x,y.y-24,'Kıl payı! ×2',ALTIN,22);
  diziDegisti();ipucuBitti('gez',T.length>=3);return 1}
function konum(Y,s){if(!Y.length)return{x:0,y:0};if(s<=Y[0].s)return Y[0];let a=0,b=Y.length-1;if(s>=Y[b].s)return Y[b];while(b-a>1){const m=a+b>>1;Y[m].s<s?a=m:b=m}const t=(s-Y[a].s)/(Y[b].s-Y[a].s||1);return{x:Y[a].x+(Y[b].x-Y[a].x)*t,y:Y[a].y+(Y[b].y-Y[a].y)*t}}
function diziDegisti(){const o=G.son?G.son.ds:[],h=G.bon.length?hesap(G.bon,false):null;G.son=h;if(!h){G.istekN=0;G.istekT=0;return}
  let k=0;h.ds.forEach(i=>{if(!o.includes(i)){yaz(G.n.x+20,G.n.y-34-26*k,DESEN[i].ad+'  +'+desenM(i),KREM,24+Math.min(14,DESEN[i].m*1.5));if(!k)Ses.desen(Math.min(5,h.ds.length-1));k++}});
  // istek ilerlemesi
  const s=dizi(G.bon),p=G.istek.p;G.istekHazir=h.ds.includes(DI[G.istek.id]);G.istekN=0;G.istekB={};
  if(G.istekHazir)G.istekN=p.length;else for(let n=Math.min(p.length-1,s.length);n>0;n--){const b=uyar(s,s.length-n,p.slice(0,n));if(b){G.istekN=n;G.istekB=b;break}}
  if(G.istekHazir)for(let o=0;o+p.length<=s.length;o++){const b=uyar(s,o,p);if(b){G.istekB=b;break}}}
function serbest(b){if(b.c===DUZ)return;const y=b.c===JOKER?yap('altin',{c:JOKER,om:4}):bocekYap(b.c);y.x=b.x;y.y=b.y;y.d=1;y.om=omur()*.6;G.yar.push(y)}
function kes(i,kim){if(!G.bon.length){G.yol=G.yol.slice(i);return}
  if(G.hed.kalin&&!G.kalinK){G.kalinK=1;yaz(kim.x,kim.y-30,'Mumlu iplik dayandı',RENK[2].l,22);Ses.not(0,.3);tane(kim.x,kim.y,ALTIN,14);return}
  const p=G.yol[i],k=G.bon.filter(b=>b.s<=p.s);G.fx.push({k:'gevsek',P:G.yol.slice(0,i+1),t:0});G.bon=G.bon.filter(b=>b.s>p.s);G.yol=G.yol.slice(i);if(!G.bon.length){}
  k.forEach(serbest);Ses.kop();sars(6);tane(p.x,p.y,KREM,14);if(k.length)yaz(p.x,p.y-24,k.length+' ilmek kaçtı!','#ff9a7a',24);diziDegisti()}
function kopar(neden){const N=G.n;if(N.sers>0)return;N.sers=.45;Ses.kop();sars(8);tane(N.x,N.y,KREM,18);const b=G.bon;if(G.yol.length>2)G.fx.push({k:'gevsek',P:G.yol,t:0});
  if(b.length){yaz(N.x,N.y-34,neden,'#ff9a7a',26);b.forEach(serbest)}G.bon=[];G.yol=[{x:N.x,y:N.y,s:0}];G.kalinK=0;diziDegisti()}

function cek(oto){
  if(!G||G.mod!=='oyun'||!G.bon.length||G.bitti===2)return;
  const u=kullan(),ger=!oto&&u>=G.L*.82,h=hesap(G.bon,ger),bon=G.bon,Y=G.yol;
  if(bon.length>=3)ipucuBitti('cek',true);
  G.st.cekis++;G.st.enDizi=Math.max(G.st.enDizi,bon.length);G.zincir=h.ds.length?G.zincir+1:0;
  G.mak.push({Y,bon:bon.map(b=>Object.assign({},b)),kuy:Y[0].s,son:sonS(),t:0,top:0,h,hal:0,x:G.n.x,y:G.n.y,ist:h.ds.includes(DI[G.istek.id]),gs:0});
  if(G.hed.kivilcim){for(const y of [...G.yar])if(!y.sil&&y.k!=='ana'&&y.k!=='makas'&&y.k!=='koza'&&y.d>.5&&Y.some(p=>uz(p.x,p.y,y.x,y.y)<34)){y.sil=1;h.t+=25;h.p+=Math.round(25*h.m);tane(y.x,y.y,ALTIN,14,220);yaz(y.x,y.y,'+'+Math.round(25*h.m),ALTIN,20)}}
  G.yol=[{x:G.n.x,y:G.n.y,s:0}];G.bon=[];G.kalinK=0;
  if(G.devam&&bon.length>1){const s=[...bon].reverse().find(b=>b.c<5);if(s)G.bon=[{c:s.c,s:0,x:G.n.x,y:G.n.y,ox:G.n.x,oy:G.n.y,t:1,k:s.k}]}
  Ses.cek();if(ger)yaz(G.n.x,G.n.y+46,'Gergin çekiş! +'+(2+4*(G.hed.gergin||0)),ALTIN,24);
  if(G.hed.pamuk&&bon.length>=8){G.don=2;yaz(W/2,H/2,'Şşş…',KREM,40)}
  if(h.m>=6)G.yavas=.35;diziDegisti()}

function makaraYurut(m,dt){m.t+=dt;
  if(m.hal===0){const L=m.son-m.Y[0].s,d=.34+Math.min(.5,m.bon.length*.032),q=kis(m.t/d,0,1),e=q*q*(3-2*q);m.kuy=m.Y[0].s+L*e;
    let n=0;for(const b of m.bon){if(b.s<=m.kuy+.5&&!b.al){b.al=1;Ses.topla(m.top++);tane(b.x,b.y,renk(b.c),5,110)}if(b.al)n++}
    if(q>=1){m.hal=1;m.t=0;m.i=0;sars(Math.min(14,2+m.h.m*.7));G.fx.push({k:'dalga',x:m.x,y:m.y,t:0,r:60+Math.min(200,m.h.m*12)});m.bon.forEach(b=>tane(m.x,m.y,renk(b.c),4,120+m.h.m*12))}}
  else if(m.hal===1){ // desenleri tek tek aç
    const n=m.h.ds.length;if(m.i<n&&m.t>.13*(m.i+1)){const i=m.h.ds[m.i++];Ses.desen(m.i);if(!D.desen.includes(DESEN[i].id)){D.desen.push(DESEN[i].id);G.st.yeni.push(i);G.kesif={i,t:0};kaydet()}G.st.desenSay[i]=(G.st.desenSay[i]||0)+1}
    if(m.i>=n&&m.t>.13*n+.28){m.hal=2;m.t=0;const p=m.h.p;G.puan+=p;G.st.enPuan=Math.max(G.st.enPuan,p);G.st.enCarpan=Math.max(G.st.enCarpan,m.h.m);D.tek=Math.max(D.tek,p);Ses.buyuk(Math.min(1.1,.3+m.h.m*.06));
      if(!G.bitti){const q0=G.ilerleme;
        if(G.boss){const a=G.yar.find(y=>y.k==='ana');if(m.h.m>=6&&a)anaVur(a)}
        else{let art=p/G.hedef;if(m.ist)art+=.15;G.ilerleme=Math.min(1,q0+art);kilimIsle(q0,G.ilerleme,dizi(m.bon),m.h.ds.length?m.h.ds[m.h.ds.length-1]:0)}
        if(m.ist){istekTamam(m)}
        if(!G.boss&&G.ilerleme>=1)bantBitti(p>=G.hedef*.9)}}}
  else if(m.t>.9)m.sil=1}
function istekTamam(m){yaz(m.x,m.y+58,'Ninenin isteği tamam',ALTIN,26);if(G.delik.length)yamala(G.delik[0]);G.puan+=100*G.bant;G.istekPar=1;ipucuBitti('istek',true);yeniIstek();diziDegisti()}
function kilimIsle(a,b,s,sk){const i=Math.floor(a*KOLON),j=b>=1?KOLON:Math.floor(b*KOLON);if(j>i)G.kilim[G.kilim.length-1].seg.push([i,j,s.slice(0,40).map(c=>c===JOKER?2:c).join('')||'0',sk]);G.kilimPar=1}
function bantBitti(tek){if(G.bitti)return;G.bitti=1;G.bitT=0;G.yavas=.3;Ses.bant();yaz(W/2,H*.42,tek?'Tek çekişte!':'Bant tamam!',KREM,56,1.6);if(G.bant>D.enBant)D.enBant=G.bant;
  for(const y of G.yar)if(!y.sil&&y.k!=='ana'){y.sil=1;tane(y.x,y.y,renk(y.c===undefined?5:y.c),7,160)}G.bon=[];G.yol=[];diziDegisti()}
function kozaAc(y){y.sil=1;tane(y.x,y.y,KREM,30,240);sars(5);const z=Math.random();const cik=(f,n)=>{for(let i=0;i<n;i++){const b=f(i),a=i/n*TAU;b.x=y.x+Math.cos(a)*46;b.y=y.y+Math.sin(a)*46;b.a=a;b.d=1;G.yar.push(b)}};
  if(z<.42){const c=renkSec();cik(()=>bocekYap(c),6);yaz(y.x,y.y-40,'Altı kardeş!',RENK[c].l,28)}
  else if(z<.65){cik(()=>yap('altin',{c:JOKER,om:7}),3);yaz(y.x,y.y-40,'Altın sürüsü!',ALTIN,28)}
  else if(z<.85){const h=sec(HEDIYE.filter(h=>h.r<2&&!h.sart&&(G.hed[h.id]||0)<h.n));if(h){hediyeAl(h.id);yaz(y.x,y.y-40,'Hediye: '+h.ad,ALTIN,30,1.8);Ses.yama()}}
  else if(z<.95||G.bant<3){G.puan+=250*G.bant;yaz(y.x,y.y-40,'+'+250*G.bant,KREM,34)}
  else{makasGel();yaz(y.x,y.y-40,'İçinden makas çıktı!','#ff9a7a',26)}}

// ---- efekt yardımcıları ----
let azHar=false;
function sars(n){if(!azHar)G.sarsinti=Math.max(G.sarsinti||0,n)}
function tane(x,y,c,n,v=120){if(G.fx.length>420)return;for(let i=0;i<n;i++){const a=ara(0,TAU),h=ara(.2,1)*v;G.fx.push({k:'t',x,y,vx:Math.cos(a)*h,vy:Math.sin(a)*h,c,t:0,o:ara(.35,.8),r:ara(2.5,5),a:ara(0,3)})}}
function yaz(x,y,s,c,b,o=1.1){if(DAR)b*=.92;G.yazi.push({x,y:Math.max(UST+20,y),s,c,b,t:0,o})}
const SIRA={gez:0,cek:1};
function ipucu(id,s){if(D.tip[id]||G.mod!=='oyun')return;if(G.ip&&G.ip.id!==id&&G.ip.t<4)return;D.tip[id]=1;G.ip={id,s,t:0,o:5.5}}
function ipucuBitti(id,kos=true){if(kos){D.tip[id]=1;if(G.ip&&G.ip.id===id&&G.ip.sab)G.ip=null}}
function ogret(dt){if(G.ip){G.ip.t+=dt;if(!G.ip.sab&&G.ip.t>G.ip.o)G.ip=null;else if(G.ip.t>11&&(G.ip.id==='istek'||G.ip.id==='halka')){D.tip[G.ip.id]=1;G.ip=null}if(G.ip)return}
  if(G.t<1.2||G.boss)return;const s=(id,x)=>{G.ip={id,s:x,t:0,sab:1}};const dk=G.dokun;
  if(!D.tip.gez)s('gez',dk?'Parmağını kaydır: iğneyi böceklerin içinden geçir.':'Fareyi gezdir: iğneyi böceklerin içinden geçir.');
  else if(!D.tip.cek)s('cek',dk?'Parmağını kaldır: ip çekilir, dizdiklerin ilmek olur.':'Tıkla: ip çekilir, dizdiklerin ilmek olur.');
  else if(!D.tip.istek)s('istek','Sıra önemli! Yukarıdaki isteğin renk sırasını tuttur, sonra çek.');
  else if(!D.tip.halka)s('halka','İpinle bir grubun etrafını dolan: hepsi birden, renk renk dizilir.')}

// ---- ana adım ----
function adim(gdt){
  if(!G||G.dur)return;
  G.yavas+=(1-G.yavas)*Math.min(1,gdt*2.6);let dt=gdt*G.yavas;
  if(G.hed.kahve&&G.bon.length&&kullan()>G.L*.65)dt*=.62;
  G.t+=dt;if(!G.bitti)G.bt+=dt;G.don-=dt;
  if(G.afis){G.afis.t+=gdt;if(G.afis.t>3)G.afis=null}
  if(G.kesif){G.kesif.t+=gdt;if(G.kesif.t>3)G.kesif=null}
  if(G.mod==='oyun'){ogret(gdt);dogur(dt);if(!G.bitti)igneYurut(dt)}
  for(const y of [...G.yar])if(!y.sil)yurut(y,dt);
  G.yar=G.yar.filter(y=>!y.sil);
  for(const m of [...G.mak])if(!m.sil)makaraYurut(m,dt);G.mak=G.mak.filter(m=>!m.sil);
  for(const d of G.delik){d.cd-=dt;d.d=Math.min(1,d.d+dt*4)}
  for(const b of G.bon){b.t=Math.min(1,b.t+dt*6);const p=konum(G.yol,b.s);b.x=b.ox+(p.x-b.ox)*b.t;b.y=b.oy+(p.y-b.oy)*b.t}
  for(const f of G.fx){f.t+=dt;if(f.k==='t'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=1-2.5*dt;f.vy*=1-2.5*dt;f.vy+=90*dt}}
  G.fx=G.fx.filter(f=>f.t<(f.k==='t'?f.o:.5));
  for(const y of G.yazi){y.t+=gdt;y.y-=gdt*26*(1-y.t/y.o)}G.yazi=G.yazi.filter(y=>y.t<y.o);
  G.sarsinti=(G.sarsinti||0)*Math.max(0,1-gdt*9);G.istekPar=Math.max(0,(G.istekPar||0)-gdt);G.kilimPar=Math.max(0,(G.kilimPar||0)-gdt*1.5);
  if(G.bitti===1){G.bitT+=gdt;if(G.bitT>1.9&&!G.mak.length){G.dur=1;olayBant()}}
  if(G.bitti===2){G.bitT+=gdt;if(G.bitT>2.1){G.dur=1;olayBitis(false)}}
}
function igneYurut(dt){const N=G.n;if(N.sers>0){N.sers-=dt;return}
  if(G.tus){const t=G.tus;G.tx=kis(G.tx+t.x*G.hiz*1.05*dt,10,W-10);G.ty=kis(G.ty+t.y*G.hiz*1.05*dt,UST,H-14);const u=uz(G.tx,G.ty,N.x,N.y);if(u>90){G.tx=N.x+(G.tx-N.x)/u*90;G.ty=N.y+(G.ty-N.y)/u*90}}
  const dx=G.tx-N.x,dy=G.ty-N.y,u=Math.hypot(dx,dy);if(u<1)return;
  const v=Math.min(G.hiz,u*13),m=Math.min(u,v*dt),ox=N.x,oy=N.y;N.x+=dx/u*m;N.y+=dy/u*m;
  const h=Math.atan2(dy,dx);let f=((h-N.a+Math.PI*3)%TAU)-Math.PI;if(u>5)N.a+=f*Math.min(1,dt*18);
  const Y=G.yol,p=Y[Y.length-1];if(!p||uz(p.x,p.y,N.x,N.y)>=6)noktaEkle(N.x,N.y);if(G.bitti)return;
  // batırma
  for(const y of [...G.yar]){if(y.sil||y.d<.4)continue;let r=G.r+y.r-6,tx=y.x,ty=y.y;
    if(y.k==='tirtil'){y.vur=0;let v=false;for(let i=0;i<3;i++){const z=y.iz[Math.min(y.iz.length-1,i*9)]||y;if(parcaUz(z.x,z.y,ox,oy,N.x,N.y)<G.r+9){y.vur=i;v=true;break}}if(v)diz(y);continue}
    if(y.k==='diken')r=y.r+1;if(y.k==='makas'){if(y.hal==='bekle')continue;r=y.r-3}if(y.k==='ana')r=46;
    if(parcaUz(tx,ty,ox,oy,N.x,N.y)>r)continue;
    if(y.k==='diken'){kopar('Diken ipini kopardı!');ipucu('diken','Dikene batırma, ipinle etrafından dolan: çarpan +1.');itele(y);return}
    if(y.k==='makas'){kopar('Makas kesti!');return}
    if(y.k==='ana'){if(y.sersem>0||y.hal==='gel')continue;kopar('Güve Ana ipi kopardı!');itele(y);return}
    if(y.k==='koza'){if(y.cd<=0){y.cd=.25;y.can--;y.d=.55;tane(y.x,y.y,KREM,10);Ses.not(3+3-y.can,.35);if(y.can<=0)kozaAc(y);else ipucu('koza','Bir koza! Üç kez batır ya da etrafını dolan, içinden ne çıkacak?')}continue}
    diz(y);if(G.bitti)return}
  if(G.bon.length&&kullan()>=G.L)cek(true)}
function itele(y){const N=G.n,a=Math.atan2(N.y-y.y,N.x-y.x);N.x=kis(y.x+Math.cos(a)*(y.r+44),10,W-10);N.y=kis(y.y+Math.sin(a)*(y.r+44),UST,H-14);if(G.dokun){G.tx=N.x;G.ty=N.y}G.yol=[{x:N.x,y:N.y,s:0}]}
function parcaUz(px,py,ax,ay,bx,by){const x=bx-ax,y=by-ay,l=x*x+y*y,t=l?kis(((px-ax)*x+(py-ay)*y)/l,0,1):0;return uz(px,py,ax+x*t,ay+y*t)}
function bitir(){if(G.bitti)return;G.bitti=2;G.bitT=0;G.yavas=.2;Ses.muzik(false);Ses.bitis();sars(18);if(G.bon.length)G.bon.forEach(serbest);G.bon=[];G.yol=[];
  for(const m of G.mak)if(m.hal<2){G.puan+=m.h.p;m.hal=2;m.t=0}}
