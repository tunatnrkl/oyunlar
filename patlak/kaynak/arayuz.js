// ===== OYUN AKIŞI VE ARAYÜZ =====
const $=i=>document.getElementById(i),hareketAz=matchMedia('(prefers-reduced-motion: reduce)').matches;
let D={rekor:0,enM:0,enZ:0,pat:0,cesit:[],tava:'bakir',acikT:['bakir'],ses:true,tip:{},oyun:0,film:0};try{Object.assign(D,JSON.parse(localStorage.getItem('patlak-1')||'{}'))}catch(e){}
const kaydet=()=>{try{localStorage.setItem('patlak-1',JSON.stringify(D))}catch(e){}};
// toplam patlama ile açılan mısırlar
const ACIL={ayna:120,tohum:300,miknatis:600,altin:1000,dev:1600,anka:2500};
const acikMi=t=>!ACIL[t]||D.pat>=ACIL[t],acikT=()=>Object.keys(TUR).filter(acikMi);
let demoMu=true,ekr='menu',kart=null,bek=0,bekF=null,hiz=1,birik=0,par0=null,doyduMu=false;
const EK=['menu','secim','son','dur','album'];
function ekran(e){ekr=e;EK.forEach(k=>$(k).hidden=k!==e);$('b-dur').hidden=!!e;$('ust').hidden=e==='menu';if(e){$(e).scrollTop=0;const f=$(e).querySelector('[data-ilk]');if(f&&!dok)f.focus({preventScroll:true})}}
let dok=matchMedia('(pointer:coarse)').matches;
const onb={};function res(k,f){if(onb[k])return onb[k];const t=document.createElement('canvas');t.width=t.height=160;const x=t.getContext('2d');x.translate(80,84);f(x);return onb[k]=t.toDataURL()}
const mres=t=>res('m'+t,x=>misirCiz(x,null,t,0,0,-Math.PI/2,TUR[t].b?2.1:2.7)),sres=s=>res('s'+s,x=>soscCiz(x,s,0,4,74));
const gres=t=>res('g'+t,x=>{x.globalCompositeOperation='source-over';misirCiz(x,null,t,0,0,-Math.PI/2,TUR[t].b?2.1:2.7);x.globalCompositeOperation='source-in';x.fillStyle='#0b5554';x.fillRect(-90,-90,180,180)});
const tres=t=>res('t'+t,x=>{x.fillStyle='#a0402a';if(t!=='kare'){x.save();x.rotate(.7);x.fillRect(40,-8,44,16);x.restore()}const y=(q,f)=>{x.fillStyle=f;x.beginPath();t==='kare'?x.roundRect(-q,-q,2*q,2*q,10):x.arc(-6,-6,q,0,TAU);x.fill()};y(56,t==='vok'?'#5b6478':t==='plak'?'#7a5cff':'#e58a4e');y(47,'#2d2434');if(t==='plak'||t==='vok'){x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=3;for(const r of[14,28]){x.beginPath();x.arc(-6,-6,r,t==='plak'?.4:0,t==='plak'?5:TAU);x.stroke()}}});

function menu(){demoMu=true;K=yeniKosu('bakir');musteriBasla(K);uc=[];yz=[];fx=[];kart=ip=null;K.kiv=99;Ses.muzik(false);boyut();
 $('rekor').textContent=D.rekor?`En iyi gecen: ${sayi(D.rekor)} puan, ${D.enM} müşteri. En uzun zincirin ${D.enZ}.`:'Bir kıvılcım çak, mısırlar birbirini patlatsın, kovayı doldur.';
 $('baslat').textContent=D.oyun?'Tavayı ısıt':'Ocağı yak';
 $('tavalar').innerHTML=Object.entries(TAVA).map(([k,t])=>{const a=D.acikT.includes(k);let s=t.a;if(!a){const[x,y]=t.f(D);s=`${t.k} (${Math.min(x,y)}/${y})`}return`<button class="tava" data-tava="${k}" id="tava-${k}" aria-pressed="${D.tava===k}" ${a?'':'disabled'}><img alt="" src="${tres(k)}"><span><b>${t.ad}</b>${s}</span></button>`}).join('');
 $('b-album').textContent=`Mısır albümü (${acikT().length}/${Object.keys(TUR).length})`;ekran('menu')}
function basla(){Ses.kur();demoMu=false;K=yeniKosu(D.tava);yz=[];uc=[];fx=[];gos=0;boyut();sonraki()}
function sonraki(){musteriBasla(K);K.par={};gos=0;doyduMu=false;sec=null;uc=[];ruh=0;kart={t:0,o:musteri(K.n).q?2.6:1.9};Ses.muzik(true);ekran(null);
 if(K.sos.length||K.n>1)return}
function yaz(x,y,s,c,b,o=1){yz.push({x,y,s,c,b,t:0,o})}
function tn(x,y,c,n,v){if(fx.length>260)return;for(let i=0;i<n;i++){const a=Math.random()*TAU,h=(.3+Math.random())*v;fx.push({k:'t',x,y,vx:Math.cos(a)*h,vy:Math.sin(a)*h,c,r:3+Math.random()*4,t:0,o:.35+Math.random()*.3})}}
function ipucu(id,s,o=5){if(demoMu||D.tip[id]||(ip&&ip.id!==id))return;D.tip[id]=1;ip={id,s,t:0,o}}
function olaylar(){for(const o of K.ol){
  if(o.e==='pat'){Ses.pat(demoMu?3:o.z);flas=1;fx.push({k:'hal',x:o.x,y:o.y,t:0,o:.3});tn(o.x,o.y,TUR[o.k.t].c,5,170);if(!demoMu){sar=Math.min(16,sar+1.3+o.z*.05);uc.push({x:ex(o.x),y:ey(o.y),t:0,b:.3+Math.random()*.15,a:Math.random()*6,s:(Math.random()-.5)*KB*.5,p:o.p});if(uc.length>90)uc.shift();
     yaz(ex(o.x),ey(o.y)-16,o.p?'+'+sayi(o.p):'0',o.p>60?'#ffd23c':KRM,Math.min(40,15+Math.sqrt(o.p)*1.5),.6);
     if([10,20,30,40,60,80,100].includes(K.zn))yaz(TX,TY-R*TS*.55,{10:'Çıtır!',20:'Çatır çatır!',30:'Fırtına!',40:'Kıyamet!',60:'Durdurulamaz!',80:'Efsane!',100:'YÜZ!'}[K.zn],SAR,44,1.3);
     if(!doyduMu&&K.mp>=K.hedef){doyduMu=true;hiz=.3;Ses.doydu();yaz(TX,TY-20,'Kova doldu!',KRM,52,1.6);for(let i=0;i<40;i++)tn(0,0,['#ffc629','#e23a2e','#fff3d6','#19b8b0'][i%4],1,520)}
     else if(K.mp>=K.hedef*2&&!K.tas){K.tas=1;yaz(TX,TY+40,'Kova taştı! Fazladan seçenek',SAR,30,1.8)}}}
  else if(o.e==='alev')fx.push({k:'alev',x:o.x,y:o.y,r:o.r,t:0,o:.38});else if(o.e==='cak'){fx.push({k:'cak',x:o.x,y:o.y,x2:o.x2,y2:o.y2,t:0,o:.3});Ses.cak()}
  else if(o.e==='kiv')Ses.kiv();else if(o.e==='cin'){Ses.cin();if(!demoMu&&var_(K,'kenar'))K.par.kenar=.2}else if(o.e==='catla'){Ses.catla();tn(o.k.x,o.k.y,'#cfe0ff',6,130)}
  else if(o.e==='salla'){Ses.salla();sar=14;if(K.canli&&var_(K,'kulp'))yaz(TX,TY,'Zincir +5',SAR,30)}
  else if(o.e==='kor')yaz(TX,TY+R*TS*.5,'Kor Ateş!','#ff8a4a',34);else if(o.e==='geri')yaz(TX,TY+R*TS*.5,'Kıvılcım geri geldi',SAR,30);
  else if(o.e==='sondu'&&!demoMu){Ses.sondu();if(o.p)yaz(TX,TY,`${o.z} zincir, ${sayi(o.p)} puan`,KRM,Math.min(34,W/14),1.5)}
  else if(o.e==='doydu'&&!demoMu){ruh=2;kaydetKosu();sonra(1.3,()=>secimAc())}
  else if(o.e==='gitti'&&!demoMu){ruh=-1;Ses.gitti();sonra(1.6,()=>bitti(false))}}
 K.ol.length=0}
function sonra(t,f){bek=t;bekF=f}
let kosuPat=0;
function kaydetKosu(){D.pat+=K.pat-(K.sayP||0);K.sayP=K.pat;D.enZ=Math.max(D.enZ,K.enZ);D.rekor=Math.max(D.rekor,K.puan);D.cesit=[...new Set([...D.cesit,...Object.keys(K.ces)])];kaydet()}
// ---- müşteri arası seçim ----
let sekilS=0,opt=[],kilit=0,acikOnce=[];
function secimAc(){D.enM=Math.max(D.enM,K.n);if(K.n===12&&!K.film){K.film=1;D.film++;kaydet();return bitti(true)}const n=3+Math.min(2,K.kiv+(K.tas?1:0));K.tas=0;opt=secenekM(K,n,acikT());sekilS=0;const g=musteri(K.n+1);
 $('sec-bas').textContent='Çuvala ne katalım?';$('sec-alt').textContent=(K.kiv?`Artan ${K.kiv} kıvılcım sana fazladan seçenek getirdi. `:'')+`Sırada ${g.ad}, ${sayi(hedef(K.n+1))} puan ister.${g.q?' '+g.q:''}`;
 $('kartlar').innerHTML=opt.map((t,i)=>`<button class="kart n${TUR[t].r}" data-o="${i}" ${i?'':'data-ilk'}><img alt="" src="${mres(t)}"><b>${TUR[t].ad}</b><span>${TUR[t].a}</span><em>${TUR[t].n} tane${TUR[t].r===2?', nadir':''}</em></button>`).join('');const sr=K.cuval.filter(o=>o.t==='sari').length;$('sec-cikar').hidden=sr<10;$('sec-cikar').textContent=`Bunun yerine 5 sarı mısır ayıkla (${sr} var)`;kilit=performance.now()+400;ekran('secim')}
function sosAc(){opt=secenekS(K);if(!opt.length)return sonraki();sekilS=1;$('sec-bas').textContent='Bir de sos seç';$('sec-alt').textContent='Soslar gecenin sonuna kadar seninle kalır.';$('kartlar').innerHTML=opt.map((s,i)=>`<button class="kart sos" data-o="${i}" ${i?'':'data-ilk'}><img alt="" src="${sres(s)}"><b>${SOS[s].ad}</b><span>${SOS[s].a}</span></button>`).join('');$('sec-cikar').hidden=true;kilit=performance.now()+400;ekran('secim')}
function secti(i){if(performance.now()<kilit||(i!==-1&&!opt[i]))return;Ses.tik();if(sekilS){K.sos.push(opt[i]);return sonraki()}if(i<0)cikar(K);else ekle(K,opt[i]);K.n%2===1?sosAc():sonraki()}

function bitti(film){const e=acikT(),onceP=D.pat;const r0=D.rekor;kaydetKosu();if(!film)D.oyun++;if(!film)D.enM=Math.max(D.enM,K.n-1);const yT=Object.keys(TAVA).filter(t=>TAVA[t].f&&!D.acikT.includes(t)&&(([a,b])=>a>=b)(TAVA[t].f(D)));D.acikT.push(...yT);
 const kosuBas=D.pat-K.pat,yM=Object.keys(ACIL).filter(t=>ACIL[t]>kosuBas&&ACIL[t]<=D.pat&&!(K.gos||[]).includes(t));K.gos=[...(K.gos||[]),...yM];kaydet();Ses.muzik(false);
 $('son-bas').textContent=film?'Film başladı, salon doydu!':K.kalan===undefined&&K.mp/K.hedef>.8?'Ucu ucuna kaçtı':'Müşteri kapıdan döndü';
 $('son-alt').textContent=film?'On iki müşteriyi de doyurdun. Gece seansına kalırsan hedefler büyümeye devam eder.':`${musteri(K.n).ad} ${sayi(K.hedef)} puan istedi, kovada ${sayi(K.mp)} vardı.`;
 $('son-puan').textContent=sayi(K.puan);$('son-st').innerHTML=[['Doyan müşteri',film?K.n:K.n-1],['En uzun zincir',K.enZ],['En büyük zincir puanı',sayi(K.enP)],['Patlayan mısır',K.pat]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
 let h=yM.map(t=>`<p class="yeni"><img alt="" src="${mres(t)}"><span><b>Yeni mısır: ${TUR[t].ad}.</b> ${TUR[t].a}</span></p>`).join('')+yT.map(t=>`<p class="yeni"><img alt="" src="${tres(t)}"><span><b>Yeni tava: ${TAVA[t].ad}.</b> ${TAVA[t].a}</span></p>`).join('');
 const sr=Object.keys(ACIL).find(t=>D.pat<ACIL[t]);if(sr&&!film)h+=`<p>Sıradaki yeni mısıra <b>${sayi(ACIL[sr]-D.pat)}</b> patlama kaldı.</p><div class="cub"><i style="width:${D.pat/ACIL[sr]*100}%"></i></div>`;$('son-ek').innerHTML=h;
 $('tekrar').hidden=film;$('son-devam').hidden=!film;$('son-bitir').textContent=film?'Dükkânı kapat':'Ana ekran';sonF=film;ekran('son')}
let sonF=false,geri='menu';
function album(){geri=ekr;$('album-l').innerHTML=Object.entries(TUR).map(([t,o])=>{const a=acikMi(t);return`<li class="${a?'':'kap'}"><img alt="" src="${a?mres(t):gres(t)}"><p><b>${a?o.ad:'???'}</b>${a?o.a+(o.p>1&&!/değeri/i.test(o.a)?` Değeri ${o.p}.`:''):`Toplam ${sayi(ACIL[t])} mısır patlatınca gelir. Şu an ${sayi(D.pat)}.`}</p></li>`}).join('');ekran('album')}
function dur(b){if(demoMu)return;if(b&&ekr===null&&!bekF){const s=K.cuval.reduce((a,o)=>(a[o.t]=(a[o.t]||0)+1,a),{});$('dur-l').innerHTML=K.sos.map(x=>`<li><img alt="" src="${sres(x)}"><p><b>${SOS[x].ad}</b>${SOS[x].a}</p></li>`).join('')+Object.entries(s).map(([t,n])=>`<li><img alt="" src="${mres(t)}"><p><b>${TUR[t].ad} ×${n}</b>${TUR[t].a}</p></li>`).join('');Ses.muzik(false);ekran('dur')}else if(!b&&ekr==='dur'){Ses.muzik(true);ekran(null)}}
function sesA(b){D.ses=b;Ses.ac(b);kaydet();$('b-ses').setAttribute('aria-label',b?'Sesi kapat':'Sesi aç');$('ses-y').setAttribute('d',b?'M15 8.5a5 5 0 0 1 0 7M17.8 5.8a9 9 0 0 1 0 12.4':'M16 9l5 6M21 9l-5 6')}

// ---- girdi ----
const oyn=()=>ekr===null&&!demoMu&&!bekF&&K;
const dn=e=>[(e.clientX-TX)/TS,(e.clientY-TY)/TS];
function enY(x,y,m){let b=null,d=m;for(const k of K.k)if(!k.st&&k.y0<=0){const u=uz(k.x,k.y,x,y)-k.r;if(u<d){d=u;b=k}}return b}
const esik=()=>(dok?26:12)/TS*.7;
tv.addEventListener('pointerdown',e=>{if(!oyn())return;Ses.kur();dok=e.pointerType!=='mouse';if(kart&&kart.t>.4)kart.t=Math.max(kart.t,kart.o-.25);const[x,y]=dn(e),k=enY(x,y,esik());par0={id:e.pointerId,x,y,k,t:performance.now()};sec=k;try{tv.setPointerCapture(e.pointerId)}catch(_){}});
addEventListener('pointermove',e=>{if(!oyn())return;const[x,y]=dn(e);bak=[kis(x/R,-1,1),kis(y/R,-1,1)];if(!par0){if(e.pointerType==='mouse')sec=enY(x,y,esik());return}if(par0.id!==e.pointerId)return;if(par0.k!==null)sec=enY(x,y,esik());else if(!par0.bit&&uz(x,y,par0.x,par0.y)>75&&performance.now()-par0.t<900){par0.bit=1;sallaY(x-par0.x,y-par0.y)}});
function sallaY(dx,dy){if(K.z==='salla')yaz(TX,TY,'Bu müşteride sallamak yok','#ff9a80',Math.min(26,W/16));else if(!salla(K,dx,dy))yaz(TX,TY,'Sallama hakkın bitti','#ff9a80',Math.min(28,W/15));else{D.tip.salla=1;if(ip&&ip.id==='salla')ip=null}}
function cak(k){if(kivilcim(K,k)){D.tip.kiv=1;if(ip&&ip.id==='kiv')ip=null;sec=null}else if(K.kiv<=0)yaz(TX,TY,'Kıvılcım bitti','#ff9a80',28)}
addEventListener('pointerup',e=>{if(!par0||par0.id!==e.pointerId)return;const p=par0;par0=null;if(!oyn()){sec=null;return}if(p.k&&sec&&!sec.st)cak(sec);if(dok)sec=null});addEventListener('pointercancel',()=>{par0=null;sec=null});
addEventListener('keydown',e=>{const k=e.key;if(oyn()){const Y={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];if(Y){e.preventDefault();if(e.shiftKey)return sallaY(...Y);if(!sec||sec.st)sec=enY(0,0,1e3);else{let b=null,d=1e9;for(const q of K.k){if(q.st||q===sec||q.y0>0)continue;const dx=q.x-sec.x,dy=q.y-sec.y,i=dx*Y[0]+dy*Y[1],w=Math.abs(dx*Y[1])+Math.abs(dy*Y[0]);if(i>0&&i+w*2<d){d=i+w*2;b=q}}if(b)sec=b}}else if((k===' '||k==='Enter')&&sec&&!sec.st){e.preventDefault();cak(sec)}else if(k==='Escape'||k==='p')dur(true);return}
 if(ekr==='secim'&&/^[1-5]$/.test(k))secti(+k-1);else if(k==='Escape'){if(ekr==='dur')dur(false);else if(ekr==='album')geriD()}});
const geriD=()=>geri==='menu'?menu():ekran(geri);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;Ses.kur();if(b.dataset.o!==undefined)return secti(+b.dataset.o);Ses.tik();if(b.dataset.tava){D.tava=b.dataset.tava;kaydet();document.querySelectorAll('.tava').forEach(t=>t.setAttribute('aria-pressed',t===b));return}
 ({baslat:basla,tekrar:basla,'b-album':album,'dur-album':album,'album-geri':geriD,'sec-cikar':()=>secti(-1),'b-dur':()=>dur(true),'dur-devam':()=>dur(false),'dur-bitir':()=>bitti(false),'son-bitir':()=>{if(sonF){D.oyun++;kaydet()}menu()},'son-devam':()=>secimAc(),'b-ses':()=>sesA(!D.ses)}[b.id]||(()=>{}))()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(ekr===null)dur(true);Ses.muzik(false)}else if(ekr===null&&!demoMu)Ses.muzik(true)});
addEventListener('resize',boyut);

// ---- döngü ----
let demoT=1;
function kare(dt){T+=dt;if(ekr!==null&&ekr!=='menu')return;
 hiz+=(1-hiz)*Math.min(1,dt*1.8);if(kart){kart.t+=dt;if(kart.t>kart.o)kart=null}if(ip){ip.t+=dt;if(ip.t>ip.o)ip=null}
 birik+=dt*hiz*.92;let n=0;while(birik>ADIM&&n++<12){birik-=ADIM;adimla(K)}if(n>=12)birik=0;olaylar();
 if(demoMu){demoT-=dt;if(demoT<0&&!K.canli){demoT=2.6;K.kiv=9;K.hedef=1e9;K.des=[...K.cuval,...K.cuval];doldur(K);const k=K.k[Math.floor(Math.random()*K.k.length)];if(k){k.y0=0;kivilcim(K,k)}}}
 else{for(const k in K.par)K.par[k]-=dt;if(bekF){bek-=dt;if(bek<=0){const f=bekF;bekF=null;f()}}else{if(ruh<2&&ruh>=0)ruh=K.canli?kis(K.zin/18,.2,1):kis(K.mp/K.hedef*.5,0,.5);
   if(!kart){if(!D.tip.kiv)ip={id:'kiv',s:'Bir mısıra dokun: patlar, okların yönündekileri de patlatır.',t:0,o:9};else if(K.canli&&K.sonuk>.15&&K.kiv>0&&K.mp<K.hedef&&!D.tip.sicak)ipucu('sicak','Tava hâlâ sıcak! Halka sönmeden bir daha çakarsan zincir kaldığı yerden büyür.',6);else if(K.n>=1&&!K.canli&&D.tip.sicak&&!D.tip.salla&&K.sal>0&&K.kiv<3)ipucu('salla','Tavanın boş yerinden tutup kaydır: mısırlar o yana toplanır.',7)}}}
 gos+=(K.mp-gos)*Math.min(1,dt*7);if(K.mp-gos<.5)gos=K.mp;sar*=Math.max(0,1-dt*9);flas=Math.max(0,flas-dt*7);
 for(const f of fx){f.t+=dt;if(f.vx){f.x+=f.vx*dt;f.y+=f.vy*dt}}fx=fx.filter(f=>f.t<f.o);for(const u of uc)u.t+=dt;uc=uc.filter(u=>u.t<u.b+.55);for(const y of yz){y.t+=dt;y.y-=dt*24}yz=yz.filter(y=>y.t<y.o)}
let sonT=0;function dongu(t){const dt=Math.min(.05,(t-sonT)/1000||0);sonT=t;kare(dt);ciz();requestAnimationFrame(dongu)}
{const ac=()=>{menu();sesA(D.ses);requestAnimationFrame(dongu)};Promise.race([Promise.all([document.fonts.load("40px 'Titan One'",'Ağşİ'),document.fonts.load("800 20px 'Baloo 2'",'ağış')]),new Promise(r=>setTimeout(r,1500))]).then(ac,ac)}
