// Kontrol: parmak, klavye ve dokunuş. giris() her karede yönü verir: {x:-1..1,y:-1..1}
const $=i=>document.getElementById(i),tv=$('tv'),g=tv.getContext('2d'),ANAH='kizgin-kostebek-2';
// görünmeyen joystick: parmağın değdiği yer merkezdir, merkezden uzaklık ve açı hızı ve yönü verir. JP uzunluğundan sonra merkez parmağın arkasından sürüklenir.
// Havada her açı geçerlidir (acili). Yerde ve kazarken dört yön vardır ve daha kısa (IP) bir merkez kullanılır, yoksa yanlış kare kazılır (yon8). Merkeze dönünce havada asılı kalır, parmak kalkınca iner.
// pr: ekrandaki parmaklar, süren ilkidir (dok); bas: düğmenin ya da dükkânın üstüne konmuş, daha kaymamış parmak
const IP=18,ESIK=11,DON=17,JP=42,OLU=8,FISKE=220,HIZ=.04,SAVUR=.3,TAU=25,TASI=.7,tus=new Set(),TUS={ArrowUp:1,KeyW:1,ArrowRight:2,KeyD:2,ArrowDown:3,KeyS:3,ArrowLeft:4,KeyA:4},SIFIR={x:0,y:0};
let dok=null,pr=[],bas=null,iki=null,fis=null,tikYok=-9e9,yerT=-9e9;
const bos=()=>{tus.clear();pr=[];dok=bas=iki=fis=null};
const parmak=(e,q=e)=>({id:e.pointerId,x0:q.clientX,y0:q.clientY,ax:q.clientX,ay:q.clientY,jx:q.clientX,jy:q.clientY,x:q.clientX,y:q.clientY,t:performance.now(),v:null,vt:0,yol:0,hx:0,hy:0,st:e.timeStamp,ux:0,uy:0,dn:0});
// yavaş kayma (titreme, gevşeyen parmak) çapayı da yanında taşır, böylece yönü az etkiler; HIZ px/ms üstü bilerek yapılmış sayılır
function kay(d,x,y,t){const mx=x-d.x,my=y-d.y,dt=Math.max(1,t-d.st),k=1-Math.exp(-dt/TAU);d.hx+=(mx/dt-d.hx)*k;d.hy+=(my/dt-d.hy)*k;const f=d.v?TASI*Math.max(0,1-Math.hypot(d.hx,d.hy)/HIZ):0;d.ax+=mx*f;d.ay+=my*f;d.yol+=Math.hypot(mx,my);d.x=x;d.y=y;d.st=t;
 if(d.v){const w=d.hx*d.v.x+d.hy*d.v.y;if(w>=0){d.ux=x;d.uy=y;d.dn=0}else if(w<-HIZ&&!d.dn){d.dn=1;d.ax=d.ux;d.ay=d.uy}}
 const u=Math.hypot(x-d.ax,y-d.ay);if(u>IP){d.ax=x+(d.ax-x)*IP/u;d.ay=y+(d.ay-y)*IP/u}{const u=Math.hypot(x-d.jx,y-d.jy);if(d.g){const w=(d.hx*d.g.x+d.hy*d.g.y)/(Math.hypot(d.g.x,d.g.y)||1);if(w>=0){d.kx=x;d.ky=y;d.kn=0}else if(w<-SAVUR&&!d.kn&&d.kx!=null){d.kn=1;d.jx=d.kx;d.jy=d.ky}}if(u>JP){d.jx=x+(d.jx-x)*JP/u;d.jy=y+(d.jy-y)*JP/u}}yonBul(d)}
// d.v: sekiz yönden hangisi (yerde dört). Yeni yöne geçmek için sınırı belirgin biçimde aşmak gerekir
function yonBul(d){yon8(d);d.g=d.v?acili(d):null}
function yon8(d){const dx=d.x-d.ax,dy=d.y-d.ay,a=Math.abs(dx),b=Math.abs(dy);if(Math.hypot(dx,dy)<(d.v?DON:ESIK))return;const v=d.v,X=Math.sign(dx),Y=Math.sign(dy);let x,y;
 if(performance.now()-yerT<150||oy.kaz){const k=!v||v.x&&v.y||d.yol<IP*1.5?1:1.4,yat=v&&v.x&&!v.y?b<a*k:a>b*k;x=yat?X:0;y=yat?0:Y}
 else{const q=Math.atan2(a,-dy)*57.3,h=v?7:0,s=!v?-1:v.y<0?v.x?1:0:v.x?2:3,n=[34,62,130];let i=n.findIndex((t,i)=>q<t+(s<=i&&s>=0?h:-h));if(i<0)i=3;x=i==1||i==2?X:0;y=i<2?-1:i==3?1:0}
 if(v&&(x&&x==-v.x&&a<DON||y&&y==-v.y&&b<DON))return; // geri dönmek için o yönde de yeterince kaymalı
 if(!v||v.x!=x||v.y!=y){d.v={x,y};d.vt=performance.now();d.vk=oy.kaz;d.dn=0;d.ux=d.x;d.uy=d.y;d.is=0}}
// oyuna giden yön: yerde ve kazarken d.v, havada ve kalkışta merkezden açı ile uzaklık
function acili(d){const v=d.v,yerde=performance.now()-yerT<150||oy.kaz,dx=d.x-d.jx,dy=d.y-d.jy,u=Math.hypot(dx,dy);
 // yerdeyken çapraz yukarı iten parmak da kaldırır, yeter ki üstü açık olsun
 if(yerde&&(oy.kaz||oy.dolu(oy.cx,oy.cy-1)||v.y>=0&&!(u>OLU&&dy<-u*.4)))return{...v,a:1};
 if(u<OLU)return{x:0,y:0,a:1};const m=Math.max(.22,Math.min(1,(u-OLU)/(JP-OLU-6))**1.35),q=Math.atan2(Math.abs(dx),-dy)*57.3;return{x:q<8||q>172?0:dx/u*m,y:Math.abs(q-90)<7?0:dy/u*m,a:1}}
const basladi=d=>d.is||oy.kaz&&oy.kaz!=d.vk; // bu yöne dönünce yeni bir kare kazılmaya başlandı mı
const giris=()=>{if(oy.yer)yerT=performance.now();if(tus.size)return{x:(tus.has(2)?1:0)-(tus.has(4)?1:0),y:tus.has(1)?-1:tus.has(3)?1:0};if(dok){if(dok.v){yonBul(dok);if(basladi(dok))dok.is=1}return dok.g||SIFIR}
 // fiske: parmak hemen kalksa da bir hareket olur; o an kazıyorsa kare bitince sırası gelir
 if(fis){const t=performance.now();if(oy.kaz){if(oy.kaz!=fis.kaz)fis=null;else if(t<fis.t+1200)fis.son=t+FISKE}if(fis&&t>fis.son)fis=null;if(fis)return fis.v}return SIFIR};
const oynar=()=>oy.s.mod=='oyun'&&!dur&&!asT&&$('acilis').hidden,EK={KeyF:'yedek',KeyR:'tamir',KeyX:'dinamit',KeyC:'buyuk',KeyV:'yildiz',KeyQ:'isin',KeyM:'aktar'};
addEventListener('keydown',e=>{Ses.baslat();const y=TUS[e.code];if(y&&oynar()){e.preventDefault();tus.add(y);return}if(e.repeat||e.target.tagName=='BUTTON'&&(e.code=='Space'||e.code=='Enter'))return;
 if(e.code=='Escape'||e.code=='KeyP'){!$('perde').hidden&&$('dv')?$('dv').click():bin?kapaBina():$('mola').click()}else if(e.code=='KeyH'&&oynar())haritaAc();else if(EK[e.code]&&oynar())kullan(EK[e.code]);else if(e.code=='Space'||e.code=='KeyE'){e.preventDefault();if(!$('acilis').hidden)$('basla').click();else if(bin=='alim'&&oy.satDeger)$('ic').querySelector('[data-h]')?.click();else if(bin)kapaBina();else if(!bin&&oynar())istBas()}else if(e.code=='KeyJ'&&oynar())defterAc()});
addEventListener('keyup',e=>tus.delete(TUS[e.code]));addEventListener('blur',bos);
// kısa dokunuş: önünde durduğun istasyonun kendisine basmak da düğmesi gibi çalışır
const binaTik=d=>{if(performance.now()-d.t>380||d.v||d.yol>40||Math.hypot(d.x-d.x0,d.y-d.y0)>=ESIK||!REN.has(oy.bina)||bin||!oynar())return;const x=(bnX(oy.bina)-C.ox+.5)*C.B,y=(1-C.oy)*C.B;if(Math.abs(d.x-x)<C.B*1.9&&d.y<y+4&&d.y>y-C.B*4.2)istBas()};
// dükkânda dikey kayan alan varsa dikey kayış onu, öteki her kayış makineyi yürütür
const kayan=e=>{for(;e&&e.nodeType==1&&e.id!='dukkan';e=e.parentNode)if(e.scrollHeight>e.clientHeight+2&&/auto|scroll/.test(getComputedStyle(e).overflowY))return e;return null};
document.body.style.touchAction='none'; // düğmenin üstünden başlayan kayış da makineyi sürsün
addEventListener('pointerdown',e=>{const h=e.target;if(e.button>0||!oynar()||!h.closest||h.closest('#perde,#acilis,#kapi'))return;
 if(h==tv){Ses.baslat();try{tv.setPointerCapture(e.pointerId)}catch(_){}pr.push(parmak(e));if(!dok){dok=pr[0];fis=null}}
 else if(pr.length){const b=h.closest('button');if(b)iki={...parmak(e),b}} // öteki parmakla düğme: tarayıcı buna tıklama üretmez
 else if(!bas)bas={...parmak(e),el:kayan(h)}},true);
addEventListener('click',e=>{if(e.isTrusted&&e.detail&&performance.now()-tikYok<350){e.stopPropagation();e.preventDefault()}},true);
addEventListener('pointermove',e=>{const id=e.pointerId;if(bas&&id==bas.id&&e.pointerType=='mouse'&&!e.buttons)bas=null;
 if(bas&&id==bas.id){const dx=e.clientX-bas.x0,dy=e.clientY-bas.y0,t=performance.now();
  if(bas.kay){const y=bas.y-e.clientY;bas.el.scrollTop+=y;bas.hiz=(bas.hiz||0)*.6+y/Math.max(4,t-bas.t)*.4;bas.y=e.clientY;bas.t=t}
  else if(Math.hypot(dx,dy)>ESIK){if(bas.el&&Math.abs(dy)>Math.abs(dx)){bas.kay=1;bas.y=e.clientY;bas.t=t;bas.el.scrollTop-=dy}else{const d=bas;bas=null;d.sur=1;try{tv.setPointerCapture(id)}catch(_){}pr.push(d);if(!dok){dok=d;fis=null}}}}
 const d=pr.find(d=>d.id==id);if(d){const L=e.getCoalescedEvents?.()||[];for(const q of L.length?L:[e])kay(d,q.clientX,q.clientY,q.timeStamp)}});
for(const a of['pointerup','pointercancel'])addEventListener(a,e=>{const id=e.pointerId,t=performance.now(),ok=a=='pointerup';
 if(bas&&id==bas.id){if(bas.kay){tikYok=t;let el=bas.el,h=t-bas.t<60?(bas.hiz||0)*16:0;const q=()=>{if(Math.abs(h)<.4||bas||!el.isConnected)return;el.scrollTop+=h;h*=.94;requestAnimationFrame(q)};q()}bas=null}
 if(iki&&id==iki.id){const b=iki.b;if(ok&&b.isConnected&&t-iki.t<600&&Math.hypot(e.clientX-iki.x0,e.clientY-iki.y0)<ESIK){tikYok=t;b.click()}iki=null}
 const i=pr.findIndex(d=>d.id==id);if(i<0)return;const[d]=pr.splice(i,1);if(d.sur)tikYok=t;if(i)return;dok=pr[0]||null;if(!ok)return;if(!dok&&d.v&&t-d.vt<(oy.kaz?350:140)&&!basladi(d))fis={v:d.g,t,son:d.vt+FISKE,kaz:d.vk};binaTik(d)});
// parmağın önünde makinenin gittiği yönü gösteren silik bir ok döner; ilk açılışta el hareketi gösterilir
let elT=0;
const elGoster=()=>{elT=1;$('kol').className='el';$('kol').hidden=false};
function kolCiz(){const k=$('kol');if(elT&&(dok&&dok.v||tus.size)){elT=0;k.className='';k.hidden=!dok}
 if(elT)return;const G=dok&&dok.g,u=G?Math.hypot(G.x,G.y):0;k.hidden=!u;if(u){const o=k.firstElementChild;o.style.opacity=.16+.2*u;o.style.transform=`translate(${dok.x+G.x/u*52}px,${dok.y+G.y/u*52}px) rotate(${Math.atan2(G.x,-G.y)}rad)`}}
