// Acemi oyuncu: titreyen, yay çizen, bazen kalkıp yeniden konan bir başparmakla oynar; istediği yön ile makinenin yönü ne kadar tutuyor, kaç kare yanlışlıkla kazıldı?
// Kullanım: node araclar/acemi.js [dakika] [tohum]          kuralların üstünde hızlı ölçüm (tarayıcısız, gerçek giris.js)
//           node araclar/acemi.js gercek [dakika] [tohum]   http sunucusu (KAPI, yoksa 8765) açıkken tarayıcıda gerçek dokunuşla; YATAY=1: 844x390
const R=t=>{let a=t>>>0;return()=>{a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}};
const ACI={1:-90,2:0,3:90,4:180};
class El{constructor(r,w,h){Object.assign(this,{r,w,h,x:w*.6,y:h*.65,in:false,L:[],nx:0,ny:0,yn:0});this.n=()=>(r()+r()+r()+r()-2)*1.7}
 // yeni istek: yarı yarıya kaldırmadan döner; ekranın kenarına gelirse kaldırıp ortaya koyar
 iste(yon,t){const r=this.r;this.yon=yon;this.L=[];t+=30;const l=Math.max(16,46+this.n()*18),a0=ACI[yon]+this.n()*9,c=Math.cos(ACI[yon]/57.3)*l,s=Math.sin(ACI[yon]/57.3)*l,dis=(x,y)=>x<40||x>this.w-40||y<this.h*.3||y>this.h-50;let x=this.x,y=this.y;
  if(!this.in||r()<.35||dis(this.ox+c,this.oy+s)){if(this.in){this.L.push([t,'k']);t+=60+r()*70}x=this.w*(.5+r()*.25);y=this.h*(.55+r()*.15);this.ox=x;this.oy=y;this.L.push([t,'i',x,y])}
  const T=r()<.25?250+r()*300:70+r()*110,/* dörtte biri ağırdan alır */k=(r()<.5?-1:1)*(8+r()*24);/* başparmağın yayı: baştan sona iki k derece döner *//* joystick: parmak, ortaya göre istediği yöne gider */const x0=x,y0=y,hx=this.ox+Math.cos(a0/57.3)*l,hy=this.oy+Math.sin(a0/57.3)*l,n=Math.ceil(T/8);for(let i=1;i<=n;i++){const u=i/n,yay=Math.sin(u*Math.PI)*k/90*Math.hypot(hx-x0,hy-y0)*.5;x=x0+(hx-x0)*u-Math.sin(a0/57.3)*yay;y=y0+(hy-y0)*u+Math.cos(a0/57.3)*yay;t+=8;this.L.push([t,'h',x,y])}
  if(r()<.3){/* sonunda yana kaçan küçük kanca */const a=(ACI[yon]+(r()<.5?-1:1)*(50+r()*40))/57.3,m=5+r()*8;for(let i=0;i<4;i++){t+=10;x+=Math.cos(a)*m/4;y+=Math.sin(a)*m/4;this.L.push([t,'h',x,y])}}
  const g=3+r()*8;for(let i=1;i<9;i++){t+=16;this.L.push([t,'h',x-c/l*g*i/8,y-s/l*g*i/8])}}
 birak(t){this.yon=0;this.L=this.in?[[t,'k']]:[]}
 olay(t){const O=[];while(this.L.length&&this.L[0][0]<=t){const[,k,x,y]=this.L.shift();if(k=='k')this.in=false;else{this.in=true;this.x=x;this.y=y}O.push([k,this.x,this.y])}
  if(this.in&&!this.L.length){const s=this.r()<.02?5:.8;/* ara sıra seğirir */this.nx=this.nx*.88+this.n()*s;this.ny=this.ny*.88+this.n()*s;O.push(['h',this.x+this.nx,this.y+this.ny])}return O}}
// ne istediğine oyunun durumuna bakarak karar verir. d: {y,yakit,dolu,hava,sag,sol}
class Kafa{constructor(r){this.r=r;this.bit=0;this.yon=0;this.eve=false}
 karar(t,d){const r=this.r;if(d.y<=0&&this.eve){this.eve=false;this.bit=0;this.yuzey=1}if(!this.eve&&d.y>0&&(d.yakit<.35||d.dolu||d.y>60)){this.eve=true;this.bit=0}
  if(t<this.bit)return null;this.bit=t+350+r()*1100;
  if(this.eve){/* çıkarken arada yandaki tünele sapar, sonra yine yukarı */if(this.yon==1&&(d.sag||d.sol)&&r()<.5){this.bit=t+300+r()*300;return this.yon=d.sag?2:4}return this.yon=1}
  if(this.yuzey){this.yuzey=0;this.bit=t+900;return this.yon=r()<.5?2:4}
  const q=r();return this.yon=q<.08?0:q<.5?3:q<.75?2:4}}
class Sayac{constructor(){Object.assign(this,{sure:0,uy:0,kaz:0,kotu:0,K:{},gec:[],px:[],is:[0,0]})}
 // eski istek değiştikten sonra 330 ms içinde biten iş sayılmaz: insan da makine de o kadar gecikir
 istek(t,y,e){this.is=[y,t,this.is[0]];this.tut=0;this.yol=0}
 kare(t,dt,v,kaz,yuk){const[y,t0,on]=this.is,u=t-t0,m=!y?!v.x&&!v.y:y==1?v.y<0:y==3?v.y>0:!v.y&&v.x==(y==2?1:-1)||v.y<0&&v.x==(y==2?1:-1);if(m&&!this.tut&&y){this.tut=1;this.gec.push(u)}if(u>330){this.sure+=dt;if(m)this.uy+=dt}
  if(kaz){this.kaz++;if(kaz!=y&&!(u<330&&kaz==on)){this.kotu++;const a=(u<330?'dönerken ':'sürerken ')+' _yukarı_sağ_aşağı_sol'.split('_')[y||0]+'>'+' _yukarı_sağ_aşağı_sol'.split('_')[kaz];this.K[a]=(this.K[a]||0)+1}}}
 get ozet(){const g=this.gec.sort((a,b)=>a-b);return{uyusma:+(this.uy/this.sure*100).toFixed(1),kazi:this.kaz,istenmeyen:this.kotu,oran:+(this.kotu/Math.max(1,this.kaz)*100).toFixed(1),yonGecikmeMs:[g[g.length>>1]|0,g[g.length*.95|0]|0],dokum:this.K}}}
const durum=o=>{const s=o.s,y=o.cy,ac=x=>y>0&&!o.dolu(x,y)&&o.dolu(x,y+1);return{y:s.py,yakit:s.yakit/o.v('depo'),dolu:o.adet>=o.v('ambar'),sag:ac(o.cx+1),sol:ac(o.cx-1)}};
const besle=o=>{const s=o.s;s.can=o.v('govde');if(s.py<=0){s.yakit=o.v('depo');s.yuk={}}};
module.exports={El,Kafa,Sayac,R,durum,besle};
if(require.main===module){const A=process.argv.slice(2),ger=A[0]=='gercek';if(ger)A.shift();const dk=+A[0]||3,toh=+A[1]||1;ger?gercek(dk,toh):console.log(JSON.stringify(hizli(dk,toh)))}
function hizli(dk,toh,degis=k=>k){const fs=require('fs'),K=require('../kaynak/kural.js'),r=R(toh);let now=0;const D={},bos=()=>{},tv={getContext:()=>({}),setPointerCapture:bos,addEventListener:bos,closest:()=>null},el={hidden:true,addEventListener:bos,className:'',firstElementChild:{style:{},animate:bos}};const o=new K.Oyun(K.yeniKayit(toh*77+5)),s=o.s;s.msj=99;o.sorma=1;s.sv.motor=toh%4;s.sv.matkap=1+toh%4;s.sv.depo=4;
 const giris=new Function('document','addEventListener','performance','oy','dur','asT','bin','REN','Ses','getComputedStyle','requestAnimationFrame',degis(fs.readFileSync(__dirname+'/../kaynak/giris.js','utf8'))+';return giris')({getElementById:i=>i=='tv'?tv:el,body:{style:{}}},(a,f)=>(D[a]=D[a]||[]).push(f),{now:()=>now},o,false,0,null,new Set(),{baslat:bos},bos,bos);
 const e=new El(r,...(process.env.YATAY?[844,390]:[390,844])),k=new Kafa(r),S=new Sayac(),yolla=(a,x,y)=>D[a].forEach(f=>f({type:a,pointerId:1,clientX:x,clientY:y,target:tv,button:0,timeStamp:now}));let eski=null;
 for(let i=0;i<dk*3600;i++){now=i*1000/60;besle(o);const y=k.karar(now,durum(o));if(y!=null){if(y!=S.is[0])S.istek(now,y);y?e.iste(y,now):e.birak(now)}for(const[a,x,b]of e.olay(now))yolla({i:'pointerdown',h:'pointermove',k:'pointerup'}[a],x,b);const v=giris();o.adim(1/60,v);o.ol=[];const kz=o.kaz&&o.kaz!=eski?o.yon:0;eski=o.kaz;S.kare(now,1/60,v,kz);if(s.mod!='oyun'){s.mod='oyun';s.yakit=o.v('depo');s.can=10}}
 return S.ozet}
module.exports.hizli=hizli;
async function gercek(dk,toh){const[W,H]=process.env.YATAY?[844,390]:[390,844],{chromium}=require('playwright'),b=await chromium.launch(),c=await b.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:true}),p=await c.newPage();p.on('pageerror',e=>console.log('HATA',e.message));await p.goto('http://localhost:'+(process.env.KAPI||8765)+'/index.html');await p.waitForTimeout(400);await p.locator('#basla').tap();const r=R(toh),e=new El(r,W,H),k=new Kafa(r),S=new Sayac(),s=await c.newCDPSession(p),T=(a,L)=>s.send('Input.dispatchTouchEvent',{type:a,touchPoints:L});
 await p.evaluate(()=>{const o=__o(),ad=o.adim.bind(o);o.s.msj=99;o.sorma=1;o.s.sv.depo=4;o.s.sv.matkap=2;o.s.yakit=60;window.iz=[];let es=null;o.adim=(dt,g)=>{ad(dt,g);iz.push([performance.now(),dt,g.x,g.y,o.kaz&&o.kaz!=es?o.yon:0]);es=o.kaz};window.dr=()=>{const s=o.s,y=o.cy,ac=x=>y>0&&!o.dolu(x,y)&&o.dolu(x,y+1);s.can=o.v('govde');if(s.py<=0){s.yakit=60;s.yuk={}}s.esya={...s.esya};const L=iz;iz=[];if(!document.getElementById('perde').hidden)document.querySelector('#perde button')?.click();return{t:performance.now(),L,d:{y:s.py,yakit:s.yakit/60,dolu:o.adet>=o.v('ambar'),sag:ac(o.cx+1),sol:ac(o.cx-1)}}}});
 const son=Date.now()+dk*6e4;let kare=0,tur=0,bek=null;while(Date.now()<son){const{t,L,d}=await p.evaluate(()=>dr());tur++;kare+=L.length;for(const[t,dt,x,y,z]of L)S.kare(t,dt,{x,y},z);const y=k.karar(t,d);if(y!=null){if(y!=S.is[0])bek=y;y?e.iste(y,t):e.birak(t)}const O=e.olay(t).filter((q,i,A)=>q[0]!='h'||A[i+1]?.[0]!='h');/* ağır makinede ara noktalar atlanır, kayış uzamaz */if(bek!=null&&(O.length||!bek)){S.istek(t,bek);bek=null}for(const[a,x,b]of O)await T({i:'touchStart',h:'touchMove',k:'touchEnd'}[a],a=='k'?[]:[{x,y:b}]).catch(()=>{});await p.waitForTimeout(5)}
 console.log(JSON.stringify({...S.ozet,kareSn:+(kare/dk/60).toFixed(1),turSn:+(tur/dk/60).toFixed(1)}));await b.close()}
