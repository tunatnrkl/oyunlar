// ===== ARAYÜZ =====
const $=i=>document.getElementById(i);
const EK=['menu','hediye','son','dur','defter','sandik'];
let acikEk='menu',geri='menu';
function ekran(e){acikEk=e;EK.forEach(k=>$(k).hidden=k!==e);$('dugmeler').hidden=e==='menu'&&true;$('b-dur').hidden=!!e;tuval.style.cursor=e?'default':'none';if(e){const f=$(e).querySelector('[data-ilk]');$(e).scrollTop=0;if(f&&!dokunmatik)f.focus({preventScroll:true})}}
let dokunmatik=matchMedia('(pointer:coarse)').matches;
const im=(cv,cls='')=>`<img class="${cls}" alt="" src="${cv.toDataURL()}">`;
const urlOn={};const src=(k,f)=>urlOn[k]||(urlOn[k]=f().toDataURL());
const gun=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const gunTohum=g=>g.split('-').reduce((a,b)=>a*37+ +b*7919,17);
const kacis=()=>{const r=IGNE.filter(i=>i.f&&!D.acik.includes(i.id));return r};

function demo(){G=null;zar=Math.random;const eskiTip=D.tip;yeniOyun({});G.mod='demo';G.afis=null;G.olay=null;G.yar=[];Ses.muzik(false);for(let i=0;i<(DAR?9:16);i++){const y=bocekYap(i%4);y.x=ara(40,W-40);y.y=ara(UST,H-90);y.om=1e9;y.d=1;G.yar.push(y)}D.tip=eskiTip}
function menu(){demo();const g=gun(),gs=D.gunluk[g];
  $('baslat').textContent=D.oyun?'Bir gece doku':'Dokumaya başla';$('rekor').textContent=D.rekor?`En iyi kilimin ${sayi(D.rekor)} puan. ${D.desen.length}/16 desen keşfettin.`:'Güveler kumaşı yemeden böcekleri ipe diz, çek, kilimini doku.';
  $('gunluk').innerHTML='Günün kilimi'+(gs?`<small>bugün ${sayi(gs)}</small>`:'<small>herkese aynı gece</small>');
  $('igneler').innerHTML=IGNE.map(i=>{const a=D.acik.includes(i.id);let d='';if(!a){const[x,y]=i.f(D);d=`${i.k} (${Math.min(x,y)}/${y})`}return`<button class="igne" id="igne-${i.id}" data-igne="${i.id}" aria-pressed="${D.igne===i.id}" ${a?'':'disabled'}><i style="--r:${a?i.c:'#5d4260'}"></i><b>${i.ad}</b><span>${a?i.a:d}</span></button>`}).join('');
  $('gece-sec').hidden=D.enGece<2;$('gece-ad').textContent=`${D.gece}. gece`;$('gece-a').textContent=GECE[Math.min(D.gece,5)]+(D.gece>5?' Hedefler büyüdü.':'');$('gece-eksi').disabled=D.gece<=1;$('gece-arti').disabled=D.gece>=D.enGece;
  $('b-sandik').innerHTML=`Sandık<small>${D.sandik.length} kilim</small>`;$('b-defter').innerHTML=`Desen defteri<small>${D.desen.length}/16</small>`;ekran('menu')}
function basla(o){D.tip=D.tip||{};Ses.kur();sonAyar=o;yeniOyun(Object.assign({gece:D.gece,igne:D.igne},o));G.dokun=dokunmatik;G.n.x=W/2;ekran(null)}
let sonAyar={};

function olayBant(){ // bant bitti
  kaydet();if(G.bant===8&&!G.zafer){G.zafer=1;D.enGece=Math.max(D.enGece,G.gece+1);return olayBitis(true)}
  hediyeGoster()}
let teklif=[];
function hediyeGoster(){teklif=hediyeSec();const b=G.bant+1;$('hed-alt').textContent=bossMu(b)?'Sırada Güve Ana var. İyi seç.':YENI[b]&&D.enBant<b?'Sırada: '+YENI[b]:`${b}. bant ${sayi(hedefPuan(b,G.gece))} puan ister.`;
  $('kartlar').innerHTML=teklif.map((h,i)=>`<button class="kart n${h.r}" id="kart-${i}" data-h="${i}" ${i?'':'data-ilk'}><img alt="" src="${src('H'+h.id,()=>hediyeResim(h))}"><b>${h.ad}</b><span>${h.a}</span><em>${['Sık','Seyrek','Nadir'][h.r]}${G.hed[h.id]?`, sende ${G.hed[h.id]} tane`:''}</em></button>`).join('');
  $('kilim-ara').src=kilimResmi(G.kilim,5,true).toDataURL();hedKilit=performance.now()+500;ekran('hediye')}
let hedKilit=0;
function hedefeGec(i){if(performance.now()<hedKilit||!teklif[i])return;hediyeAl(teklif[i].id);Ses.yama();teklif=[];G.dur=0;bantBasla();ekran(null)}

function kilitBak(){const y=[];for(const i of IGNE)if(i.f&&!D.acik.includes(i.id)){const[a,b]=i.f(D);if(a>=b){D.acik.push(i.id);y.push(i)}}return y}
function olayBitis(zafer){
  if(!zafer){D.oyun++}D.enBant=Math.max(D.enBant,G.bant);const eski=D.rekor;const yeniR=G.puan>eski;D.rekor=Math.max(eski,G.puan);if(G.gunluk)D.gunluk={[G.gunluk]:Math.max(D.gunluk[G.gunluk]||0,G.puan)};
  const ac=kilitBak();
  const kl=G.kilim.filter(b=>b.seg.length);if(!zafer&&kl.length){D.sandik.push({p:G.puan,g:G.gece,t:gun(),k:kl});D.sandik.sort((a,b)=>b.p-a.p);D.sandik.length=Math.min(12,D.sandik.length)}kaydet();
  $('son-bas').textContent=zafer?'Şafak söktü':yeniR&&eski?'En güzel kilimin!':G.zafer?'Kilim tamam':G.bitti===2?'Kumaş dayanmadı':'Gece erken bitti';
  $('son-nine').textContent=sec(zafer?NINE.zafer:G.bant<3?NINE.son0:G.bant<6?NINE.son1:NINE.son2);
  $('son-puan').textContent=sayi(G.puan);$('son-kilim').src=kl.length?kilimResmi(kl,6).toDataURL():'';$('son-kilim').hidden=!kl.length;
  const en=Object.entries(G.st.desenSay).sort((a,b)=>b[1]-a[1])[0];
  $('son-st').innerHTML=[['En büyük çekiş',sayi(G.st.enPuan)],['En yüksek çarpan','×'+Math.max(1,G.st.enCarpan)],['En uzun dizi',G.st.enDizi+' ilmek'],['En sevdiğin desen',en?DESEN[en[0]].ad:'Henüz yok']].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  let h='';ac.forEach(i=>h+=`<p class="yeni"><b>Yeni iğne: ${i.ad}.</b> ${i.a}</p>`);if(zafer)h+=`<p class="yeni"><b>${G.gece+1}. gece açıldı.</b> ${GECE[Math.min(5,G.gece+1)]}</p>`;
  if(G.st.yeni.length)h+=`<p><b>Deftere giren desenler:</b> ${G.st.yeni.map(i=>DESEN[i].ad).join(', ')}.</p>`;
  if(!zafer){if(!yeniR)h+=`<p>Rekoruna ${sayi(D.rekor-G.puan)} puan kaldı.</p>`;const k=kacis().map(i=>{const[a,b]=i.f(D);return{i,a,b,o:a/b}}).sort((a,b)=>b.o-a.o)[0];if(k&&!ac.length)h+=`<p><b>Sıradaki iğne: ${k.i.ad}.</b> ${k.i.k} (${k.a}/${k.b}).</p>`}
  $('son-ek').innerHTML=h;$('son-devam').hidden=!zafer;$('tekrar').hidden=zafer;$('son-bitir').textContent=zafer?'Kilimi bitir':'Ana ekran';if(zafer){Ses.bant();Ses.muzik(true,0)}sonZ=zafer;ekran('son');if(zafer)$('son-devam').focus()}
let sonZ=false;

function desenSekil(p){return[...p].map(h=>`<i class="s${h}"></i>`).join('')}
function defter(){geri=acikEk;$('defter-say').textContent=`${D.desen.length} / 16 desen. Hangi renkler olduğu önemsiz, sıraları önemli. Dizinin içinde geçmesi yeter, birden çok desen üst üste sayılır.`;
  $('desenler').innerHTML=DESEN.map((d,i)=>{const v=D.desen.includes(d.id);return`<li class="${v?'':'gizli'}"><img alt="" src="${v?src('A'+i,()=>desenResim(i,AL,10)):src('G'+i,()=>desenResim(i,'#8d7a86',10))}"><div><b>${v?d.ad:'Keşfedilmedi'}</b> <em>+${d.m}</em><p class="sira">${v?(d.p?desenSekil(d.p):d.t):(d.p?`${d.p.length} ilmek, ${new Set(d.p).size} renk`:'Çok uzun bir dizi ister')}</p><p>${d.s}</p></div></li>`}).join('');ekran('defter')}
function sandik(){geri=acikEk;$('kilimler').innerHTML=D.sandik.length?D.sandik.map(k=>`<li><img alt="${k.k.length} bantlı kilim" src="${kilimResmi(k.k,4,true).toDataURL()}"><p><b>${sayi(k.p)}</b> ${k.k.length} bant, ${k.g}. gece, ${k.t.split('-').reverse().join('.')}</p></li>`).join(''):'<li class="bos"><p>Sandık boş. Dokuduğun her kilim buraya katlanır, en iyi on ikisi saklanır.</p></li>';ekran('sandik')}
function dur(b){if(!G||G.mod!=='oyun'||(acikEk&&acikEk!=='dur')||G.bitti===2)return;G.dur=b?1:0;Ses.muzik(!b,G.boss?8:G.bant);
  if(b){const l=Object.entries(G.hed);$('dur-hed').innerHTML=l.length?l.map(([k,n])=>`<li><img alt="" src="${src('H'+k,()=>hediyeResim(HI[k]))}"><span><b>${HI[k].ad}${n>1?' ×'+n:''}</b> ${HI[k].a}</span></li>`).join(''):'<li><span>Henüz hediyen yok. Her bandın sonunda bir tane seçersin.</span></li>'}
  if(b)ekran('dur');else{ekran(null)}}
function sesAyar(b){D.ses=b;Ses.ac(b);kaydet();$('b-ses').setAttribute('aria-pressed',b);$('b-ses').setAttribute('aria-label',b?'Sesi kapat':'Sesi aç');$('ses-yol').setAttribute('d',b?'M15 8.5a5 5 0 0 1 0 7M17.8 5.8a9 9 0 0 1 0 12.4':'M16 9l5 6M21 9l-5 6')}

// ---- başlık: harfleri kanaviçeye çevir ----
function baslik(){const t=document.createElement('canvas');t.width=190;t.height=80;const x=t.getContext('2d',{willReadFrequently:true});x.font='50px '+YAZI;x.textAlign='center';x.textBaseline='alphabetic';x.fillText('İLMEK',95,62);const d=x.getImageData(0,0,190,80).data;let x0=190,x1=0,y0=80,y1=0;const v=(a,b)=>d[(b*190+a)*4+3]>120;for(let b=0;b<80;b++)for(let a=0;a<190;a++)if(v(a,b)){x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}
  const k=8,o=$('logo'),w=x1-x0+5,h=y1-y0+5;o.width=w*k;o.height=h*k;const g=o.getContext('2d');for(let b=y0;b<=y1;b++)for(let a=x0;a<=x1;a++)if(v(a,b)){g.fillStyle='#8f1230';g.fillRect((a-x0+2.6)*k,(b-y0+2.8)*k,k*1.1,k*1.1)}
  for(let b=y0;b<=y1;b++)for(let a=x0;a<=x1;a++)if(v(a,b)){const y=(b-y0)/(y1-y0),q=Math.abs(((a-x0)%14)-7)+Math.abs(((b-y0)%14)-7);ilmekCizK(g,a-x0+1.5,b-y0+1.5,k,y>.5&&q<3?'#f0503f':KREM)}}

// ---- girdi ----
const dunya=e=>({x:e.clientX/S,y:e.clientY/S});let par=null;
const oynaniyor=()=>G&&G.mod==='oyun'&&!G.dur&&!acikEk;
tuval.addEventListener('pointerdown',e=>{if(!oynaniyor())return;Ses.kur();e.preventDefault();
  if(e.pointerType==='mouse'){dokunmatik=G.dokun=false;const p=dunya(e);G.tx=p.x;G.ty=Math.max(UST-10,p.y);cek()}
  else{dokunmatik=G.dokun=true;if(par===null){par={id:e.pointerId,x:e.clientX,y:e.clientY};G.tx=G.n.x;G.ty=G.n.y;try{tuval.setPointerCapture(e.pointerId)}catch(_){}}}});
addEventListener('pointermove',e=>{if(!oynaniyor())return;if(e.pointerType==='mouse'){const p=dunya(e);G.tx=kis(p.x,4,W-4);G.ty=kis(p.y,UST-10,H-6);return}
  if(!par||par.id!==e.pointerId)return;const kz=1.55;let x=G.tx+(e.clientX-par.x)/S*kz,y=G.ty+(e.clientY-par.y)/S*kz;par.x=e.clientX;par.y=e.clientY;G.tx=kis(x,8,W-8);G.ty=kis(y,UST-6,H-12)});
const birak=e=>{if(par&&par.id===e.pointerId){par=null;if(oynaniyor()){G.tx=G.n.x;G.ty=G.n.y;cek()}}};
addEventListener('pointerup',birak);addEventListener('pointercancel',birak);
const YON={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],a:[-1,0],d:[1,0],w:[0,-1],s:[0,1]},basili={};
function tusla(){let x=0,y=0;for(const k in basili)if(basili[k]&&YON[k]){x+=YON[k][0];y+=YON[k][1]}const u=Math.hypot(x,y);if(G)G.tus=u?{x:x/u,y:y/u}:null}
addEventListener('keydown',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;
  if(oynaniyor()){if(k===' '||k==='Enter'){e.preventDefault();if(!e.repeat)cek()}else if(YON[k]){e.preventDefault();basili[k]=1;tusla()}else if(k==='Escape'||k==='p')dur(true);return}
  if(acikEk==='hediye'&&/^[123]$/.test(k))hedefeGec(+k-1);else if(k==='Escape'){if(acikEk==='dur')dur(false);else if(acikEk==='defter'||acikEk==='sandik')geriDon()}else if(acikEk==='son'&&k==='r'&&!sonZ)basla(sonAyar)});
addEventListener('keyup',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;basili[k]=0;tusla()});
addEventListener('blur',()=>{for(const k in basili)basili[k]=0;if(G)tusla()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(oynaniyor())dur(true);else Ses.muzik(false)}});
document.addEventListener('contextmenu',e=>e.target===tuval&&e.preventDefault());
function geriDon(){if(geri==='menu')menu();else ekran(geri)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;Ses.kur();const i=b.id;
  if(b.dataset.h!==undefined)return hedefeGec(+b.dataset.h);Ses.tik();
  if(b.dataset.igne){D.igne=b.dataset.igne;kaydet();document.querySelectorAll('.igne').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
  ({baslat:()=>basla({}),gunluk:()=>{const g=gun();basla({tohum:gunTohum(g),gun:g,igne:'celik',gece:1})},'b-defter':defter,'dur-defter':defter,'b-sandik':sandik,'gece-eksi':()=>{D.gece--;kaydet();menu()},'gece-arti':()=>{D.gece++;kaydet();menu()},
   'b-dur':()=>dur(true),'dur-devam':()=>dur(false),'dur-bitir':()=>{G.dur=0;for(const m of G.mak)if(m.hal<2)G.puan+=m.h.p;G.dur=1;olayBitis(false)},'b-ses':()=>sesAyar(!D.ses),
   tekrar:()=>basla(sonAyar),'son-bitir':()=>{if(sonZ)olayBitis(false);else menu()},'son-devam':()=>{hediyeGoster()},'defter-geri':geriDon,'sandik-geri':geriDon}[i]||(()=>{}))()});

// ---- döngü ----
let sonT=0;function dongu(t){const dt=Math.min(.05,(t-sonT)/1000||0);sonT=t;if(!acikEk||acikEk==='menu')adim(dt);ciz();requestAnimationFrame(dongu)}
addEventListener('resize',()=>{boyut()});
{azHar=matchMedia('(prefers-reduced-motion: reduce)').matches;boyut();
 const ac=()=>{baslik();menu();sesAyar(D.ses);requestAnimationFrame(dongu)};
 Promise.race([Promise.all([document.fonts.load('40px Rakkas','İLMEKğş'),document.fonts.load("800 20px 'Alegreya Sans'",'ağış')]),new Promise(r=>setTimeout(r,1500))]).then(ac,ac)}
