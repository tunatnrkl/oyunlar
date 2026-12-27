// ===== OYUN AKIŞI VE ARAYÜZ =====
const $=i=>document.getElementById(i),hareketAz=matchMedia('(prefers-reduced-motion: reduce)').matches;
let D={rekor:0,enM:0,enZ:0,pat:0,cesit:[],tava:'bakir',acikT:['bakir'],ses:true,tip:{},oyun:0,film:0};try{Object.assign(D,JSON.parse(localStorage.getItem('patlak-1')||'{}'))}catch(e){}
if(!TAVA[D.tava])D.tava='bakir';D.acikT=D.acikT.filter(t=>TAVA[t]); // Dönen Plak artık bir müşteri özelliği
const kaydet=()=>{try{localStorage.setItem('patlak-1',JSON.stringify(D))}catch(e){}};
// toplam patlama ile açılan mısırlar
const ACIL={ayna:120,tohum:300,miknatis:600,altin:1000,dev:1600,anka:2500};
// soslar da patlamayla açılır: başta sekiz tane, gerisi uzun yol
const SACIL={surup:800,geri:2000,tuz:3200,kenar:4200,sis:5400,havai:6800,bulut:8400,karisik:10000,firin:12000,sans:14000,kulp:16500,midas:19000};
const YOL=[...Object.entries(ACIL).map(([t,n])=>({t,n})),...Object.entries(SACIL).map(([t,n])=>({t,n,s:1}))].sort((a,b)=>a.n-b.n);
const yolO=y=>y.s?SOS[y.t]:TUR[y.t],yolR=y=>y.s?sres(y.t):mres(y.t),acikS=()=>Object.keys(SOS).filter(s=>!SACIL[s]||D.pat>=SACIL[s]);
const acikMi=t=>!ACIL[t]||D.pat>=ACIL[t],acikT=()=>Object.keys(TUR).filter(t=>t!=='yanik'&&acikMi(t));
let demoMu=true,ekr='menu',kart=null,bek=0,bekF=null,hiz=1,birik=0,par0=null,doyduMu=false;
const EK=['menu','secim','son','dur','album'];
function ekran(e){ekr=e;EK.forEach(k=>$(k).hidden=k!==e);$('b-dur').hidden=!!e;$('ust').hidden=e==='menu';if(e){$(e).scrollTop=0;const f=$(e).querySelector('[data-ilk]');if(f&&!dok)f.focus({preventScroll:true})}}
let dok=matchMedia('(pointer:coarse)').matches;
const onb={};function res(k,f){if(onb[k])return onb[k];const t=document.createElement('canvas');t.width=t.height=160;const x=t.getContext('2d');x.translate(80,84);f(x);return onb[k]=t.toDataURL()}
const mres=t=>res('m'+t,x=>misirCiz(x,null,t,0,0,-Math.PI/2,TUR[t].b?2.1:2.7)),sres=s=>res('s'+s,x=>soscCiz(x,s,0,4,74));
const gres=t=>res('g'+t,x=>{x.globalCompositeOperation='source-over';misirCiz(x,null,t,0,0,-Math.PI/2,TUR[t].b?2.1:2.7);x.globalCompositeOperation='source-in';x.fillStyle='#0b5554';x.fillRect(-90,-90,180,180)});
const tres=t=>res('t'+t,x=>{x.fillStyle='#a0402a';if(t!=='kare'){x.save();x.rotate(.7);x.fillRect(40,-8,44,16);x.restore()}const y=(q,f)=>{x.fillStyle=f;x.beginPath();t==='kare'?x.roundRect(-q,-q,2*q,2*q,10):x.arc(-6,-6,q,0,TAU);x.fill()};y(56,t==='vok'?'#5b6478':'#e58a4e');y(47,'#2d2434');if(t==='vok'){x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=3;for(const r of[14,28]){x.beginPath();x.arc(-6,-6,r,0,TAU);x.stroke()}}});

function menu(){demoMu=true;K=yeniKosu('bakir');musteriBasla(K);uc=[];yz=[];duy=[];fx=[];kart=ip=null;K.kiv=99;Ses.muzik(false);boyut();
 $('rekor').textContent=D.rekor?`En iyi gecen: ${sayi(D.rekor)} puan. En uzun zincirin: ${D.enZ}.`:'Tek kıvılcım çak, gerisini izle.';
 $('baslat').textContent=D.oyun?'Tavayı ısıt':'Ocağı yak';
 $('tavalar').innerHTML=Object.entries(TAVA).map(([k,t])=>{const a=D.acikT.includes(k);let s=t.a;if(!a){const[x,y]=t.f(D);s=`${t.k} (${Math.min(x,y)}/${y})`}return`<button class="tava" data-tava="${k}" id="tava-${k}" aria-pressed="${D.tava===k}" ${a?'':'disabled'}><img alt="" src="${tres(k)}"><span><b>${t.ad}</b>${s}</span></button>`}).join('');
 if(D.oyun)gorevYenile();$('gorevler').innerHTML=D.oyun?gorevHtml():'';$('b-album').textContent=`Albüm (${acikT().length+acikS().length}/${Object.keys(TUR).length-1+Object.keys(SOS).length})`;{const g=gunKur(),r=gunEn(g.t);$('gun').hidden=!D.oyun;$('gun-a').textContent=`${TAVA[g.tava].ad}, ${g.sos.map(s=>SOS[s].ad).join(', ')}.${r?' En iyin: '+sayi(r)+'.':''}`}ekran('menu')}
const gunEn=t=>D.gun&&D.gun.t===t?D.gun.r:0;
let sonGun=false;
function basla(gun){Ses.kur();demoMu=false;sonGun=!!gun;K=gun?gunKosu(gunKur()):yeniKosu(D.tava);K.r0=K.gun?gunEn(K.gun):D.rekor;K.p0=D.pat;yz=[];uc=[];fx=[];gos=0;eskiZ=D.enZ;K.par={};boyut();gorevYenile();sonraki()}
let yanT=0,eskiZ=0;
const titre=v=>{if(dok&&!hareketAz&&navigator.vibrate)try{navigator.vibrate(v)}catch(e){}};
function konfeti(n){for(let i=0;i<n;i++)tn((Math.random()-.5)*300,(Math.random()-.5)*300,['#ffc629','#e23a2e','#fff3d6','#19b8b0','#d94fff'][i%5],1,480)}
function sonraki(){musteriBasla(K);K.par={};gos=0;doyduMu=false;sec=null;uc=[];duy=[];yz=[];ruh=0;kart={t:0,o:musteri(K.n).q?2.6:1.9};Ses.muzik(true);ekran(null);
 if(K.sos.length||K.n>1)return}
// büyük duyurular tek tek gösterilir, üst üste binmez
let duy=[];function duyur(s,c,b){if(duy.length>1)duy.splice(1,1);duy.push({s,c,b,t:0})}
function yaz(x,y,s,c,b,o=1){yz.push({x,y,s,c,b,t:0,o})}
function tn(x,y,c,n,v){if(fx.length>260)return;for(let i=0;i<n;i++){const a=Math.random()*TAU,h=(.3+Math.random())*v;fx.push({k:'t',x,y,vx:Math.cos(a)*h,vy:Math.sin(a)*h,c,r:3+Math.random()*4,t:0,o:.35+Math.random()*.3})}}
function ipucu(id,s,o=5){if(demoMu||D.tip[id]||(ip&&ip.id!==id))return;D.tip[id]=1;ip={id,s,t:0,o}}
function olaylar(){for(const o of K.ol){
  if(o.e==='pat'){Ses.pat(demoMu?3:o.z);if(!demoMu){const k=Ses.kademe(K.zn);if(k>kad){kad=k;vurus=1;Ses.atla(k);titre(20+k*8);fx.push({k:'hal',x:0,y:0,t:0,o:.45,b:5+k});for(let i=0;i<12+k*6;i++){const a=i*TAU/(12+k*6);fx.push({k:'t',x:0,y:0,vx:Math.cos(a)*(380+k*50),vy:Math.sin(a)*(380+k*50),c:KADR[k],r:7,t:0,o:.5})}}}flas=1;fx.push({k:'hal',x:o.x,y:o.y,t:0,o:.3});tn(o.x,o.y,TUR[o.k.t].c,5,170);if(!demoMu){sar=Math.min(7+kad*3,sar+1+kad*.8);if(K.zn%4===1)titre(8);gorevBak();uc.push({x:ex(o.x),y:ey(o.y),t:0,b:.3+Math.random()*.15,a:Math.random()*6,s:(Math.random()-.5)*KB*.5,p:o.p});if(uc.length>90)uc.shift();
     if(K.zn<12||K.zn%4===0)yaz(ex(o.x),ey(o.y)-16,o.p?'+'+sayi(o.p):'0',o.p>60?'#ffd23c':KRM,Math.min(40,15+Math.sqrt(o.p)*1.5),.6);
     if(!duy.length&&[30,60,100,150].includes(K.zn))duyur({30:'Fırtına!',60:'Durdurulamaz!',100:'YÜZ!',150:'Neler oluyor?!'}[K.zn],SAR,44);
     if(!doyduMu&&K.mp>=K.hedef){doyduMu=true;hiz=.3;Ses.doydu();Ses.bosal();beyaz=K.kiv<=0?1:.7;kovaV=1;sar=18;titre([40,30,90]);duy=[];duyur(K.kiv<=0?'Son kıvılcımda doldu!':'Kova doldu!',KRM,52);for(let i=0;i<40;i++)tn(0,0,['#ffc629','#e23a2e','#fff3d6','#19b8b0'][i%4],1,520)}
     else if(K.mp>=K.hedef*2&&!K.tas){K.tas=1;Ses.yildiz(1);duyur('2 yıldız! Seri büyüyor',SAR,38)}else if(K.mp>=K.hedef*YIL3&&K.tas===1){K.tas=2;Ses.yildiz(2);K.yilS=(K.yilS||0)+1;duyur('3 yıldız! Sonra +1 kıvılcım',SAR,44);konfeti(60)}}}
  else if(o.e==='alev')fx.push({k:'alev',x:o.x,y:o.y,r:o.r,t:0,o:.38});else if(o.e==='cak'){fx.push({k:'cak',x:o.x,y:o.y,x2:o.x2,y2:o.y2,t:0,o:.3});Ses.cak()}
  else if(o.e==='kiv'){Ses.kiv();if(!demoMu&&K.zn===0){kad=0;vurus=0}}else if(o.e==='cin'){Ses.cin();if(!demoMu&&var_(K,'kenar'))K.par.kenar=.2}else if(o.e==='catla'){Ses.catla();tn(o.k.x,o.k.y,'#cfe0ff',6,130)}
  else if(o.e==='salla'){Ses.salla();sar=14;if(K.canli&&var_(K,'kulp'))yaz(TX,TY,'Zincir +5',SAR,30)}
  else if(o.e==='kor')duyur('Kor Ateş!','#ffb080',40);else if(o.e==='geri')duyur('Kıvılcım geri geldi!',SAR,38);
  else if(o.e==='sondu'&&!demoMu){Ses.sondu();if(o.p){const eks=Math.max(0,K.hedef-K.mp),r=eks&&K.kiv<=0?'Yetmedi!':[[70,'Efsanevi'],[45,'Gişe rekoru'],[28,'Müthiş'],[16,'Cayır cayır'],[ESIK,'Fena değil'],[0,'Zayıf ateş']].find(a=>K.zn>=a[0])[1];if(eks){kovaV=.6;yaz(TX,TY+56,`${sayi(eks)} puan kaldı`,'#ffb08a',Math.min(30,W/15),2)}yaz(TX,TY-34,r,eks&&K.kiv<=0?'#ff9a80':K.zn>=16?SAR:KRM,Math.min(54,W/9),1.7);yaz(TX,TY+14,`${o.z} zincir, ${sayi(o.p)} puan`,KRM,Math.min(28,W/16),1.7);if(o.z>=eskiZ&&o.z>10){if(eskiZ)yaz(TX,TY+96,'Yeni rekor zincir!','#7fd8ff',Math.min(28,W/16),1.7);eskiZ=o.z+1}if(K.zn>=28)konfeti(40)}}
  else if(o.e==='doydu'&&!demoMu){ruh=2;if(o.sb){Ses.yildiz(2);konfeti(50);yaz(TX,TY+(YAN?128:116),`${SIP[K.sip].ad} tuttu: +${sayi(o.sb)}`,SAR,Math.min(30,W/14),1.8)}if(o.b)yaz(TX,TY+(YAN?92:84),`Artan kıvılcım: +${sayi(o.b)}`,'#b8ff8a',Math.min(26,W/16),1.8);if(o.eski&&!K.seri){Ses.yandi();duyur('Seri söndü! 2 yıldız lazımdı','#ff9a80',38)}else if(K.seri)duyur(`Seri ${K.seri}! Puanlar +%${Math.round((seriKat(K)-1)*100)}`,SAR,42);kaydetKosu();sonra(1,()=>secimAc())}
  else if(o.e==='yag'){if(!demoMu){Ses.yag();if(K.yagA<=21&&!duy.length)duyur('Mısır yağmuru!','#7fd8ff',42);sar=14}}
  else if(o.e==='ates'){if(!demoMu){Ses.ates();hiz=.45;duyur('Ateş modu! Bedava dokunuş','#fff27a',48);ipucu('bed','Zincir sönmeden bir mısıra dokun: bu kıvılcım bedava.',5);sar=18;titre([30,30,60])}}
  else if(o.e==='giz'){if(!demoMu){Ses.yildiz(1);if(!duy.length)duyur({yag:'Sürpriz: yağmur!',zin:'Sürpriz: zincir +8!',cak:'Sürpriz: şimşek!',kiv:'Sürpriz: +1 kıvılcım!',para:'Sürpriz: hazine!'}[o.g],'#f3b5ff',38)}}
  else if(o.e==='yandi'){tn(o.k.x,o.k.y,'#6b5f63',9,110);if(!demoMu){if(!(yanT>T)){yanT=T+1;Ses.yandi();duyur(`Zayıf zincir! ${yakSay(K)} mısır yandı`,'#ff9a80',38);titre(80)}ipucu('yanik','Kısa zincir mısır yakar. Ateş modu kömürleri temizler.',7)}}
  else if(o.e==='kul'){tn(o.x,o.y,'#8a7d82',12,190);Ses.catla()}
  else if(o.e==='sans'){ruh=.3;Ses.yildiz(1);yaz(TX,TY+60,'Az kaldı! Son bir kıvılcım',SAR,Math.min(34,W/13),2.2)}
  else if(o.e==='gitti'&&!demoMu){ruh=-1;Ses.gitti();sonra(1.6,()=>bitti(false))}}
 K.ol.length=0}
function sonra(t,f){bek=t;bekF=f}
let kosuPat=0;
function kaydetKosu(){D.pat+=K.pat-(K.sayP||0);K.sayP=K.pat;D.enZ=Math.max(D.enZ,K.enZ);if(K.gun){if(gunEn(K.gun)<=K.puan)D.gun={t:K.gun,r:K.puan}}else D.rekor=Math.max(D.rekor,K.puan);D.cesit=[...new Set([...D.cesit,...Object.keys(K.ces)])];kaydet()}
// ---- görevler: hep üç küçük hedef; biten 100 patlama değerinde ilerleme verir ----
const GOR=[['z',n=>`${n} zincir yap`,20,K=>K.enZ],['p',n=>`Bir gecede ${n} mısır patlat`,120,K=>K.pat],['m',n=>`Bir gecede ${n} müşteri doyur`,4,K=>K.n-1+(K.mp>=K.hedef?1:0),2],['f',n=>`Bir gecede ${n} kez ateş modu`,2,K=>K.atesS||0],['g',n=>`Bir gecede ${n} gizemli mısır`,2,K=>K.gizS||0],['y',n=>`Bir gecede ${n} mısır yağmuru`,4,K=>K.yagS||0],['s',n=>`Bir gecede ${n} kez 3 yıldız`,1,K=>K.yilS||0],['b',n=>`Tek zincirde ${sayi(n)} puan`,300,K=>K.enP],['a',n=>`Bir gecede ${n} Acı Mısır`,8,K=>K.ces.aci||0],['c',n=>`Bir gecede ${n} çeşit mısır`,6,K=>Object.keys(K.ces).length,2]];
const gorN=g=>{const o=GOR[g.i];return Math.min(o[0]==='c'?14:1e9,o[4]?o[2]+o[4]*g.l:Math.round(o[2]*(1+.5*g.l)))};
function gorevYenile(){D.gor=(D.gor||[]).filter(g=>!g.ok);D.gorL=D.gorL||{};while(D.gor.length<3){const b=GOR.map((_,i)=>i).filter(i=>!D.gor.some(g=>g.i===i)&&i!==D.gorS);const i=b[Math.floor(Math.random()*b.length)];D.gor.push({i,l:D.gorL[i]||0,en:0})}}
function gorevBak(){for(const g of D.gor||[]){if(g.ok)continue;const v=GOR[g.i][3](K);g.en=Math.max(g.en||0,v);if(v>=gorN(g)){g.ok=1;D.gorL[g.i]=g.l+1;D.gorS=g.i;D.pat+=100;Ses.yildiz(2);duyur('Görev tamam! +100 patlama','#b8ff8a',36);kaydet()}}}
function gorevHtml(){return'<ul class="gor">'+(D.gor||[]).map(g=>{const n=gorN(g),v=g.ok?n:Math.min(n,g.en||0);return`<li class="${g.ok?'ok':''}"><span>${GOR[g.i][1](n)}</span><b>${g.ok?'Tamam':sayi(v)+' / '+sayi(n)}</b><i style="width:${v/n*100}%"></i></li>`}).join('')+'</ul>'}
// ---- müşteri arası seçim ----
let sekilS=0,opt=[],kilit=0,acikOnce=[];
function secimAc(){gorevBak();D.enM=Math.max(D.enM,K.n);if(K.n===12&&!K.film){K.film=1;D.film++;kaydet();return bitti(true)}K.ek=(K.tas===2?1:0)+(K.sip&&SIP[K.sip].ek||0);K.tas=0;K.sip=null;if(K.n%2){opt=secenekS(K,acikS());if(opt.length===3)return sosAc()}opt=secenekM(K,3,acikT());sekilS=0;const g=musteri(K.n+1);
 $('sec-bas').textContent='Bir mısır seç';$('sec-alt').textContent=`Sırada ${g.ad}: ${sayi(hedef(K.n+1))} puan.${g.q?' '+g.q:''}`;
 $('kartlar').innerHTML=opt.map((t,i)=>`<button class="kart n${TUR[t].r}" data-o="${i}" ${i?'':'data-ilk'}><img alt="" src="${mres(t)}"><b>${TUR[t].ad}${TUR[t].n>1?' ×'+TUR[t].n:''}</b><span>${TUR[t].a}</span></button>`).join('');kilit=performance.now()+400;ekran('secim')}
const ileri=()=>D.oyun&&sipVar(K.n+1)?sipAc():sonraki();
const ores=n=>res('o'+n,x=>{for(let i=0;i<3;i++)kibritCiz(x,(i-1)*38,20,62,i<n?1:0,1)});
function sipAc(){opt=Object.keys(SIP);sekilS=2;const g=musteri(K.n+1);$('sec-bas').textContent='Sipariş seç';$('sec-alt').textContent=`${g.ad}: ${sayi(hedef(K.n+1))} puan.${g.q?' '+g.q:''}`;$('kartlar').innerHTML=opt.map((s,i)=>`<button class="kart n${i}" data-o="${i}" ${i?'':'data-ilk'}><img alt="" src="${ores(3-i)}"><b>${SIP[s].ad}</b><span>${SIP[s].a}</span></button>`).join('');kilit=performance.now()+400;ekran('secim')}
function sosAc(){sekilS=1;$('sec-bas').textContent='Bir sos seç';$('sec-alt').textContent='Gece boyu seninle kalır.';$('kartlar').innerHTML=opt.map((s,i)=>`<button class="kart sos" data-o="${i}" ${i?'':'data-ilk'}><img alt="" src="${sres(s)}"><b>${SOS[s].ad}</b><span>${SOS[s].a}</span></button>`).join('');kilit=performance.now()+400;ekran('secim')}
function secti(i){if(!opt[i])return;Ses.tik();if(performance.now()<kilit)return;if(sekilS===2){K.sip=opt[i];return sonraki()}if(sekilS)K.sos.push(opt[i]);else ekle(K,opt[i]);ileri()}

function bitti(film,biz){const e=acikT(),onceP=D.pat;const r0=D.rekor;kaydetKosu();if(!film)D.oyun++;if(!film)D.enM=Math.max(D.enM,K.n-1);const yT=Object.keys(TAVA).filter(t=>TAVA[t].f&&!D.acikT.includes(t)&&(([a,b])=>a>=b)(TAVA[t].f(D)));D.acikT.push(...yT);
 const yM=YOL.filter(y=>y.n>K.p0&&y.n<=D.pat);K.p0=D.pat;kaydet();Ses.muzik(false);
 $('son-bas').textContent=film?'Film başladı, salon doydu!':biz?'Dükkân kapandı':K.kalan===undefined&&K.mp/K.hedef>.8?'Kıl payı kaçtı':'Müşteri kapıdan döndü';
 $('son-alt').textContent=film?'On iki müşteriyi de doyurdun. Gece seansında kovalar büyümeye devam eder.':biz?'Geceyi sen bitirdin, topladıkların duruyor.':`${musteri(Math.max(1,K.n)).ad} ${sayi(K.hedef)} puan istedi, kovada ${sayi(K.mp)} vardı.`;
 $('son-puan').textContent=sayi(K.puan);$('son-st').innerHTML=[['Doyan müşteri',film?K.n:K.n-1],['En uzun zincir',K.enZ],['Patlayan mısır',K.pat]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
 let h=yM.map(y=>`<p class="yeni"><img alt="" src="${yolR(y)}"><span><b>Yeni ${y.s?'sos':'mısır'}: ${yolO(y).ad}.</b> ${yolO(y).a}</span></p>`).join('')+yT.map(t=>`<p class="yeni"><img alt="" src="${tres(t)}"><span><b>Yeni tava: ${TAVA[t].ad}.</b> ${TAVA[t].a}</span></p>`).join('');
 const si=YOL.findIndex(y=>D.pat<y.n),sr=YOL[si];if(sr&&!film){const b=si?YOL[si-1].n:0;h+=`<p>Yeni ${sr.s?'sosa':'mısıra'} <b>${sayi(sr.n-D.pat)}</b> patlama kaldı.</p><div class="cub"><i style="width:${(D.pat-b)/(sr.n-b)*100}%"></i></div>`}$('son-ek').innerHTML=(film?'':gorevHtml())+h;
 $('tekrar').hidden=film;$('son-devam').hidden=!film;$('son-bitir').textContent=film?'Dükkânı kapat':'Ana ekran';sonF=film;ekran('son')}
let sonF=false,geri='menu';
function album(){geri=ekr;$('album-l').innerHTML=Object.entries(TUR).filter(([t])=>t!=='yanik').map(([t,o])=>{const a=acikMi(t);return`<li class="${a?'':'kap'}"><img alt="" src="${a?mres(t):gres(t)}"><p><b>${a?o.ad:'???'}</b>${a?o.a:`${sayi(ACIL[t])} patlamada açılır (${sayi(D.pat)}).`}</p></li>`}).join('')+Object.entries(SOS).map(([s,o])=>{const a=!SACIL[s]||D.pat>=SACIL[s];return`<li class="${a?'':'kap'}"><img alt="" src="${sres(s)}" ${a?'':'style="filter:brightness(0);opacity:.35"'}><p><b>${a?o.ad:'???'}</b>${a?o.a:`${sayi(SACIL[s])} patlamada açılır (${sayi(D.pat)}).`}</p></li>`}).join('');ekran('album')}
function dur(b){if(demoMu)return;if(b&&ekr===null&&!bekF){const s=K.cuval.reduce((a,o)=>(a[o.t]=(a[o.t]||0)+1,a),{});$('dur-g').innerHTML=gorevHtml();$('dur-l').innerHTML=K.sos.map(x=>`<li><img alt="" src="${sres(x)}"><p><b>${SOS[x].ad}</b>${SOS[x].a}</p></li>`).join('')+Object.entries(s).map(([t,n])=>`<li><img alt="" src="${mres(t)}"><p><b>${TUR[t].ad} ×${n}</b>${TUR[t].a}</p></li>`).join('');Ses.muzik(false);ekran('dur')}else if(!b&&ekr==='dur'){Ses.muzik(true);ekran(null)}}
function sesA(b){D.ses=b;Ses.ac(b);kaydet();$('b-ses').setAttribute('aria-label',b?'Sesi kapat':'Sesi aç');$('ses-y').setAttribute('d',b?'M15 8.5a5 5 0 0 1 0 7M17.8 5.8a9 9 0 0 1 0 12.4':'M16 9l5 6M21 9l-5 6')}

// ---- girdi ----
const oyn=()=>ekr===null&&!demoMu&&!bekF&&K;
const dn=e=>[(e.clientX-TX)/TS,(e.clientY-TY)/TS];
function enY(x,y,m){let b=null,d=m;for(const k of K.k)if(!k.st&&k.y0<=0&&k.t!=='yanik'){const u=uz(k.x,k.y,x,y)-k.r;if(u<d){d=u;b=k}}return b}
const esik=()=>(dok?26:12)/TS*.7;
// karşılığı olmayan dokunuş da duyulsun ve görünsün
const bosDok=e=>{const[x,y]=dn(e);fx.push({k:'hal',x,y,t:0,o:.3});Ses.tik()};
tv.addEventListener('pointerdown',e=>{if(!oyn()){if(ekr===null&&!demoMu)bosDok(e);return}Ses.kur();dok=e.pointerType!=='mouse';if(kart&&kart.t>.4)kart.t=Math.max(kart.t,kart.o-.25);const[x,y]=dn(e),k=enY(x,y,esik());if(!k)bosDok(e);par0={id:e.pointerId,x,y,k,t:performance.now()};sec=k;try{tv.setPointerCapture(e.pointerId)}catch(_){}});
addEventListener('pointermove',e=>{if(!oyn())return;const[x,y]=dn(e);bak=[kis(x/R,-1,1),kis(y/R,-1,1)];if(!par0){if(e.pointerType==='mouse')sec=enY(x,y,esik());return}if(par0.id!==e.pointerId)return;if(par0.k!==null)sec=enY(x,y,esik());else if(!par0.bit&&uz(x,y,par0.x,par0.y)>75&&performance.now()-par0.t<900){par0.bit=1;sallaY(x-par0.x,y-par0.y)}});
function sallaY(dx,dy){if(K.z==='salla')yaz(TX,TY,'Bu müşteride sallamak yok','#ff9a80',Math.min(26,W/16));else if(!salla(K,dx,dy))yaz(TX,TY,'Sallama hakkın bitti','#ff9a80',Math.min(28,W/15));else{D.tip.salla=1;if(ip&&ip.id==='salla')ip=null}}
function cak(k){if(kivilcim(K,k)){D.tip.kiv=1;if(ip&&ip.id==='kiv')ip=null;sec=null}else if(hak(K)<=0)yaz(TX,TY,'Kıvılcım bitti','#ff9a80',28)}
addEventListener('pointerup',e=>{if(!par0||par0.id!==e.pointerId)return;const p=par0;par0=null;if(!oyn()){sec=null;return}if(p.k&&sec&&!sec.st)cak(sec);if(dok)sec=null});addEventListener('pointercancel',()=>{par0=null;sec=null});
addEventListener('keydown',e=>{const k=e.key;if(oyn()){const Y={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];if(Y){e.preventDefault();if(e.shiftKey)return sallaY(...Y);if(!sec||sec.st)sec=enY(0,0,1e3);else{let b=null,d=1e9;for(const q of K.k){if(q.st||q===sec||q.y0>0||q.t==='yanik')continue;const dx=q.x-sec.x,dy=q.y-sec.y,i=dx*Y[0]+dy*Y[1],w=Math.abs(dx*Y[1])+Math.abs(dy*Y[0]);if(i>0&&i+w*2<d){d=i+w*2;b=q}}if(b)sec=b}}else if((k===' '||k==='Enter')&&sec&&!sec.st){e.preventDefault();cak(sec)}else if(k==='Escape'||k==='p')dur(true);return}
 if(ekr==='secim'&&/^[1-3]$/.test(k))secti(+k-1);else if(k==='Escape'){if(ekr==='dur')dur(false);else if(ekr==='album')geriD()}});
const geriD=()=>geri==='menu'?menu():ekran(geri);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;Ses.kur();if(b.dataset.o!==undefined)return secti(+b.dataset.o);Ses.tik();if(b.dataset.tava){D.tava=b.dataset.tava;kaydet();document.querySelectorAll('.tava').forEach(t=>t.setAttribute('aria-pressed',t===b));return}
 ({baslat:()=>basla(),gun:()=>basla(true),tekrar:()=>basla(sonGun),'b-album':album,'dur-album':album,'album-geri':geriD,'b-dur':()=>dur(true),'dur-devam':()=>dur(false),'dur-bitir':()=>bitti(false,true),'son-bitir':()=>{if(sonF){D.oyun++;kaydet()}menu()},'son-devam':()=>secimAc(),'b-ses':()=>sesA(!D.ses)}[b.id]||(()=>{}))()});
// yarım kalan müşterinin kazancı da sayfa kapanırken yazılsın
const sakla=()=>{if(!demoMu)kaydetKosu()};addEventListener('pagehide',sakla);
document.addEventListener('visibilitychange',()=>{if(document.hidden){sakla();if(ekr===null)dur(true);Ses.muzik(false)}else if(ekr===null&&!demoMu)Ses.muzik(true)});
addEventListener('resize',boyut);

// ---- döngü ----
let demoT=1;
// son tane bir mısıra yaklaşırken ağır çekim
let agirT=0;function gerilim(dt){agirT-=dt;let z=0;if(!demoMu&&K.canli&&K.zn>=7&&K.s.length&&K.s.length<=2&&!K.k.some(k=>k.st===1)){for(const s of K.s){const q={...s};for(let i=0;i<34;i++){if(!tasi(K,q,ADIM))break;if(K.k.some(k=>!k.st&&k.y0<=0&&k!==q.src&&uz(q.x,q.y,k.x,k.y)<k.r+16)){z=1;yakX=ex(s.x);yakY=ey(s.y);break}}if(z)break}}
 if(z&&agirT<=0){hiz=Math.min(hiz,.32);if(!agirS){agirS=1;Ses.kalp()}}else{if(agirS)agirT=.5;agirS=0}yakinZ+=((z&&!hareketAz?.13:0)-yakinZ)*Math.min(1,dt*7);if(demoMu)yakinZ=0;
 const h=K.canli&&!demoMu?kis(K.zn/ATES,0,1):0;isi+=(h*.9-isi)*Math.min(1,dt*4);atesli+=((K.ates&&K.canli&&!demoMu?1:0)-atesli)*Math.min(1,dt*6);Ses.isi(K.canli&&!demoMu?K.zn:0)}
let agirS=0,davulT=0;
function gergi(dt){let g=0;if(!demoMu&&K.canli&&K.mp<K.hedef){const y=kis((K.mp/K.hedef-.5)/.5,0,1);g=K.kiv<=0?Math.max(.45,y):y}gergin+=(g-gergin)*Math.min(1,dt*(g?5:9));davulT-=dt;if(g>.05&&davulT<=0){davulT=.62-.4*g;Ses.davul(g);nabiz=1}nabiz*=Math.max(0,1-dt*6);vurus*=Math.max(0,1-dt*4);beyaz*=Math.max(0,1-dt*4.5);kovaV*=Math.max(0,1-dt*3.5)}
function kare(dt){T+=dt;if(ekr!==null&&ekr!=='menu')return;gerilim(dt);
 hiz+=(1-hiz)*Math.min(1,dt*2.4);gergi(dt);if(kart){kart.t+=dt;if(kart.t>kart.o)kart=null}if(ip){ip.t+=dt;if(ip.t>ip.o)ip=null}
 birik+=dt*hiz*.92;let n=0;while(birik>ADIM&&n++<12){birik-=ADIM;adimla(K)}if(n>=12)birik=0;olaylar();
 if(demoMu){demoT-=dt;if(demoT<0&&!K.canli){demoT=2.6;K.kiv=9;K.hedef=1e9;K.des=[...K.cuval,...K.cuval];doldur(K);const k=K.k[Math.floor(Math.random()*K.k.length)];if(k){k.y0=0;kivilcim(K,k)}}}
 else{for(const k in K.par)K.par[k]-=dt;if(bekF){bek-=dt;if(bek<=0){const f=bekF;bekF=null;f()}}else{if(ruh<2&&ruh>=0)ruh=K.canli?kis(K.zin/18,.2,1):kis(K.mp/K.hedef*.5,0,.5);
   if(!kart){if(!D.tip.kiv)ip={id:'kiv',s:dok||matchMedia('(pointer:coarse)').matches?'Mısıra basılı tut: çizgiler yolu gösterir. Bırakınca patlar.':'Mısırın üstüne gel: çizgiler yolu gösterir. Tıklayınca patlar.',t:0,o:9};else if(K.canli&&K.sonuk>.15&&K.kiv>0&&K.mp<K.hedef&&!D.tip.sicak)ipucu('sicak','Tava sıcak! Halka bitmeden yine çak, zincir sürsün.',6);else if(K.n>=1&&!K.canli&&D.tip.sicak&&!D.tip.salla&&K.sal>0&&K.kiv<3)ipucu('salla','Boş yerden tutup kaydır: tava sallanır, mısırlar toplanır.',7)}}}
 if(!demoMu&&K.r0&&!K.rk&&K.puan>K.r0){K.rk=1;Ses.yildiz(2);konfeti(70);titre([30,30,30,30,90]);duyur('Yeni rekor!','#7fd8ff',56)}
 gos+=(K.mp-gos)*Math.min(1,dt*7);if(K.mp-gos<.5)gos=K.mp;sar*=Math.max(0,1-dt*9);flas=Math.max(0,flas-dt*7);
 for(const f of fx){f.t+=dt;if(f.vx){f.x+=f.vx*dt;f.y+=f.vy*dt}}fx=fx.filter(f=>f.t<f.o);for(const u of uc)u.t+=dt;uc=uc.filter(u=>u.t<u.b+.55);if(duy.length){duy[0].t+=dt*(duy.length>1?1.5:1);if(duy[0].t>1.15)duy.shift()}for(const y of yz){y.t+=dt;y.y-=dt*24}yz=yz.filter(y=>y.t<y.o)}
let sonT=0;function dongu(t){const dt=Math.min(.05,(t-sonT)/1000||0);sonT=t;kare(dt);ciz();requestAnimationFrame(dongu)}
{const ac=()=>{menu();sesA(D.ses);requestAnimationFrame(dongu)};Promise.race([Promise.all([document.fonts.load("40px 'Titan One'",'Ağşİ'),document.fonts.load("800 20px 'Baloo 2'",'ağış')]),new Promise(r=>setTimeout(r,1500))]).then(ac,ac)}
