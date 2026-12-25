// Arayüz: giriş, döngü, paneller, kayıt
const $=i=>document.getElementById(i),tv=$('tv'),g=tv.getContext('2d'),ANAH='kizgin-kostebek-1';
const tl=n=>Math.round(n).toLocaleString('tr-TR'),P='<i class="para"></i>',esyaAd=(id,t)=>CEVHER[id].ad+['',' külçe',' heykel'][t];
function yukle(){try{const s=JSON.parse(localStorage.getItem(ANAH));if(!s||s.v!=1)return yeniKayit();s.H=s.H.split('');s.G=Array.from(s.G,Number);if(s.H.length!=EN*BOY)return yeniKayit();if(s.mod=='enkaz'){s.mod='ust';s.m={x:EN/2,y:0}}return s}catch(e){return yeniKayit()}}
let sil=false;function kaydet(){if(sil)return;try{const s=oy.s;s.kulBuz=oy.kulBuz;s.kulSonar=oy.kulSonar;localStorage.setItem(ANAH,JSON.stringify({...s,H:s.H.join(''),G:s.G.join('')}))}catch(e){}}
let oy=new Oyun(yukle()),us={yerX:0,yerY:0,kay:0},dur=false,hizK=1,fis=null,secD=-1,yavas=0;
try{Ses.kapali=localStorage.getItem(ANAH+'-ses')=='0'}catch(e){}
if(oy.s.mod=='kaz')oy.basladi=false,oy.indi=true;
// ---- giriş
const tus=[],TUS={ArrowUp:1,KeyW:1,ArrowRight:2,KeyD:2,ArrowDown:3,KeyS:3,ArrowLeft:4,KeyA:4};let dok=null,yonD=0;
let tusMod=false,tusY=0;try{tusMod=localStorage.getItem(ANAH+'-tus')=='1'}catch(e){}
const BAS=210; // ms: bundan kısa dokunuş 'oraya git' demektir
const yonBul=(x,y,e=0)=>Math.abs(x)>Math.abs(y)*(e==1||e==3?1.35:e?.74:1)?(x>0?2:4):(y>0?3:1);
addEventListener('keydown',e=>{Ses.baslat();const y=TUS[e.code];if(y&&oy.s.mod=='kaz'&&!dur){e.preventDefault();if(!tus.includes(y))tus.push(y);return}if(e.repeat||e.target.tagName=='BUTTON'&&(e.code=='Space'||e.code=='Enter'))return;
 if(e.code=='Space'||e.code=='KeyE'){e.preventDefault();if(oy.s.mod=='kaz'&&!dur)$('vinc').click();else if(!$('acilis').hidden)$('basla').click()}else if(e.code=='KeyQ')$('buz').click();else if(e.code=='KeyR')$('son').click();else if(e.code=='KeyF')$('din').click();else if(e.code=='Escape'||e.code=='KeyP')$('mola').click();else if(e.code=='KeyM')sesDegis();else if(/Digit[123]/.test(e.code)&&(oy.sec||oy.tuc))document.querySelectorAll('#kart .uc button')[e.code[5]-1]?.click()});
addEventListener('keyup',e=>{const i=tus.indexOf(TUS[e.code]);if(i>=0)tus.splice(i,1)});addEventListener('blur',()=>{tus.length=0;dok=null;tusY=0});
tv.addEventListener('pointerdown',e=>{Ses.baslat();if(oy.s.mod!='kaz'||dok)return;try{tv.setPointerCapture(e.pointerId)}catch(_){}dok={id:e.pointerId,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,fare:e.pointerType=='mouse',kol:false,z:performance.now()};yonD=0});
tv.addEventListener('pointermove',e=>{if(!dok||e.pointerId!=dok.id)return;dok.x=e.clientX;dok.y=e.clientY;if(!dok.fare&&!tusMod){const dx=dok.x-dok.x0,dy=dok.y-dok.y0,u=Math.hypot(dx,dy);if(u>12)dok.kol=true;if(u>40){dok.x0=dok.x-dx/u*40;dok.y0=dok.y-dy/u*40}}});
for(const a of['pointerup','pointercancel'])tv.addEventListener(a,e=>{if(!dok||e.pointerId!=dok.id)return;const d=dok;dok=null;if(a=='pointerup'&&!d.kol&&!dur&&performance.now()-d.z<(tusMod?600:BAS+60)&&C.X)dokun(d.x,d.y)});
// dokunulan hücre; parmak kalın olduğu için hemen yanındaki maden ya da özel yere yapışır
function dokun(px,py){const fx=px/C.B+C.ox-.5,fy=py/C.B+C.oy-.5;let x=Math.round(fx),y=Math.round(fy),en=.95;const deg=(a,b)=>oy.gor(a,b)&&(isMaden(oy.c(a,b))||OZEL.includes(oy.c(a,b))||'WK'.includes(oy.c(a,b)));
 if(!deg(x,y))for(let b=y-1;b<=y+1;b++)for(let a=x-1;a<=x+1;a++){const d=Math.hypot(a-fx,b-fy);if(d<en&&deg(a,b)&&!(a==oy.s.m.x&&b==oy.s.m.y)){en=d;x=a;y=b}}
 if(oy.git_(x,y)){Ses.tik();titre(8);rotaUyari=false}}
let rotaUyari=false;
$('tuslar').addEventListener('contextmenu',e=>e.preventDefault());
for(const b of $('tuslar').children){b.addEventListener('pointerdown',e=>{Ses.baslat();e.preventDefault();try{b.releasePointerCapture(e.pointerId)}catch(_){}tusY=+b.dataset.y;tusP=e.pointerId;tusCiz()})}
let tusP=-1;const tusCiz=()=>{for(const b of $('tuslar').children)b.classList.toggle('b',+b.dataset.y==tusY)};
addEventListener('pointermove',e=>{if(!tusY||e.pointerId!=tusP)return;const r=$('tuslar').getBoundingClientRect(),dx=e.clientX-r.left-96,dy=e.clientY-r.top-96;if(Math.hypot(dx,dy)>18){tusY=yonBul(dx,dy,tusY);tusCiz()}});for(const a of['pointerup','pointercancel'])addEventListener(a,e=>{if(e.pointerId==tusP){tusY=0;tusP=-1;tusCiz()}});
tv.addEventListener('contextmenu',e=>e.preventDefault());
function yonOku(){if(tus.length)return tus[tus.length-1];if(tusY)return tusY;if(!dok||!C.X)return 0;if(!dok.kol&&(tusMod||performance.now()-dok.z<BAS))return 0;let dx,dy;if(dok.kol){dx=dok.x-dok.x0;dy=dok.y-dok.y0;if(Math.hypot(dx,dy)<9)return yonD}else{dx=dok.x-(C.X(oy.px)+C.B/2);dy=dok.y-(C.Y(oy.py)+C.B/2);if(Math.hypot(dx,dy)<C.B*.45)return 0}return yonD=yonBul(dx,dy,yonD)}
// ---- düğmeler
const tikla=(i,f)=>$(i).addEventListener('click',e=>{Ses.baslat();f(e)});
function sesDegis(){Ses.sustur(!Ses.kapali);try{localStorage.setItem(ANAH+'-ses',Ses.kapali?'0':'1')}catch(e){}}
tikla('vinc',()=>{if(!dur)oy.vincle()});tikla('buz',()=>{if(!dur)oy.buzKullan()});tikla('son',()=>{if(!dur)oy.sonarKullan()});tikla('din',()=>{if(!dur)oy.dinamitle()});
tikla('mola',()=>{if(!oy.sec&&!oy.tuc&&oy.s.mod!='son')dur&&!$('perde').hidden?kapat():molaAc()});tikla('defterB',defter);
function basla(d){Ses.baslat();$('acilis').hidden=$('dukkan').hidden=true;fis=null;oy.inisBasla(d);Ses.vinc();C.kx=Math.max(C.kx,0);kaydet()}
tikla('basla',()=>basla(-1));tikla('in',()=>basla(secD));
$('yuk').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.dataset.i!=null&&!oy.vinc&&!dur)oy.at(+b.dataset.i)});
// ---- paneller
function perde(h){$('kart').innerHTML=h;$('perde').hidden=false;$('perde').scrollTop=0;dur=true;tus.length=0;dok=null;tusY=0;tusCiz();$('kart').querySelector('button')?.focus({preventScroll:true})}
function kapat(){$('perde').hidden=true;dur=false}
function molaAc(){perde(`<h2>Mola</h2><p>${oy.s.mod=='kaz'?'Makine seni bekliyor.':OCAKLAR[oy.s.ocak].ad}</p><div class="sira"><button class="bas" id="dv">Devam</button><button id="df">Defter</button><button id="sd">Ses: ${Ses.kapali?'kapalı':'açık'}</button><button id="km">Yön tuşları: ${tusMod?'açık':'kapalı'}</button><button id="bs">Baştan başla</button></div><p style="margin:20px 0 0;font-size:15px;color:var(--s)">Dokun: oraya git. Sürükle: elle sür. Klavyede oklar, boşluk: yukarı çek, Q: buz, R: sonar, F: dinamit.</p>`);
 $('dv').onclick=kapat;$('df').onclick=defter;$('km').onclick=()=>{tusMod=!tusMod;try{localStorage.setItem(ANAH+'-tus',tusMod?'1':'0')}catch(e){}molaAc()};$('sd').onclick=()=>{sesDegis();molaAc()};let n=0;$('bs').onclick=()=>{if(!n++){$('bs').textContent='Her şey silinir. Emin misin?';return}sil=true;try{localStorage.removeItem(ANAH)}catch(e){}oy=new Oyun(yeniKayit());sil=false;C.fa=null;kapat();yuz()}}
function defter(){const s=oy.s,n=Object.keys(s.defter).length;perde(`<h2>Alaşım defteri</h2><p>${n} / ${ALASIM.length} bulundu. Her biri satışa kalıcı %2 ekler.</p><div class="def">${ALASIM.map(k=>{const c=CEVHER[k],v=s.defter[k],a=c.n[0],b=c.n[1],bil=x=>CEVHER[x].n?s.defter[x]:HAM.indexOf(x)<=s.katE+1;return`<div class="${v?'':'yok'}"><img src="${simge(k,0)}" alt=""><span><h3>${v?c.ad:'Bilinmiyor'}</h3><small>${v?`${CEVHER[a].ad} + ${CEVHER[b].ad}`:(bil(a)?CEVHER[a].ad:'?')+' + ?'}${c.u?', kor ısıda':''}</small></span></div>`}).join('')}</div><h2 style="margin:22px 0 8px">Buluntular</h2><div class="parca" style="justify-content:center">${BULUNTU.map((b,k)=>`<span ${s.bulun[k]?'style="background:var(--y);color:var(--z)"':''}>${s.bulun[k]?b:KATLAR[k].ad+': ?'}</span>`).join('')}</div><div class="sira"><button class="bas" id="kp">Kapat</button></div>`);$('kp').onclick=kapat}
function sandikAc(u){perde(`<h2>Eski bir sandık</h2><p>Birini makineye tak.</p><div class="uc">${u.map((p,i)=>`<button data-i="${i}"><h3>${PARCA[p].ad}</h3>${PARCA[p].ne}</button>`).join('')}</div>`);const z=performance.now();$('kart').querySelectorAll('.uc button').forEach(b=>b.onclick=()=>{if(performance.now()-z<350)return;oy.parcaSec(+b.dataset.i);kapat()})}
function secimAc(b,a,l,f){perde(`<h2>${b}</h2><p>${a}</p><div class="uc">${l.map((p,i)=>`<button data-i="${i}" ${p[2]?'disabled':''}><h3>${p[0]}</h3>${p[1]}</button>`).join('')}</div>`);const z=performance.now();$('kart').querySelectorAll('.uc button').forEach(b=>b.onclick=()=>{if(performance.now()-z<350)return;kapat();f(+b.dataset.i)})}
function tuccarAc(){const s=oy.s,p=oy.yukDeger(),v=ALASIM.length-Object.keys(s.defter).length;secimAc('Yeraltı tüccarı','Çadırı toplamadan bir iyilik yapar.',[['Yükü sat',p?`Hemen ${tl(p)} öder, normalden %50 fazla`:'Ambarın boş',!p],['Soğuk ayran','Isını tamamen sıfırlar'],['Bir sır ver',v?'Bilmediğin bir alaşımı öğretir':'Her sırrı biliyorsun',!v]],i=>oy.tuccarSec(i))}
function yuz(){const s=oy.s;$('acilis').hidden=!(s.inis==0);$('dukkan').hidden=s.inis==0;if(s.inis)dukkan()}
function dukkan(yeni){const s=oy.s;if(secD>=s.durak.length||yeni)secD=s.durak.length-1;const kay=$('ic').scrollTop,q=s.sip,c=CEVHER[q.id],bilin=q.t?`İki ${c.n?c.ad.toLocaleLowerCase('tr'):CEVHER[q.id].ad.toLocaleLowerCase('tr')}${q.t>1?' külçe':''} yan yana kaynasın`:s.defter[q.id]?`${CEVHER[c.n[0]].ad} + ${CEVHER[c.n[1]].ad}`:`İpucu: ${CEVHER[c.n[q.id.charCodeAt(0)%2]].ad} + ?`;
 const ks=Object.keys(GELISIM).filter(k=>oy.acik(k));
 $('ic').innerHTML=`<div id="fis" ${fis?'':'hidden'}></div>
 <div id="sip"><img src="${simge(q.id,q.t)}" alt=""><div><small>Sipariş</small><h3>${esyaAd(q.id,q.t)}</h3><small>${bilin}. <span>Ek ${P} ${tl(q.odul)}</span></small></div><button id="sd2" ${s.sipSay==s.inis+1?'disabled':''}>Değiştir</button></div>
 <div><div class="bas2"><h2>Atölye</h2><span class="f" style="font-size:21px;display:flex;gap:7px;align-items:center">${P}<span id="kasa">${tl(s.para)}</span></span></div><div id="gel">${ks.map(k=>{const G=GELISIM[k],l=s.sv[k],f=oy.fiyat(k),dolu=l>=G.max;return`<button data-k="${k}" class="${!dolu&&s.para>=f?'olur':''}"><h3>${G.ad} ${l+1}</h3><small>${G.ne}</small><span class="f">${dolu?'En üst':P+tl(f)}</span><span class="bar"><i style="width:${dolu?100:Math.min(100,s.para/f*100)}%"></i></span></button>`}).join('')}${s.katE>0||s.no>1?`<button data-k="dinamit" class="${s.dinamit<5&&s.para>=oy.dinFiyat()?'olur':''}"><h3>Dinamit ${s.dinamit}/5</h3><small>Çevreni patlatır, madeni toplar</small><span class="f">${s.dinamit>=5?'Dolu':P+tl(oy.dinFiyat())}</span><span class="bar"><i style="width:${s.dinamit>=5?100:Math.min(100,s.para/oy.dinFiyat()*100)}%"></i></span></button>`:''}</div></div>
 ${s.durak.length?`<div><h2 style="margin-bottom:9px">Nereden insin?</h2><div class="cip">${[...s.durak.keys()].reverse().map(i=>`<button data-d="${i}" class="${i==secD?'sec':''}">${KATLAR[s.durak[i].k].ad}<br>${s.durak[i].y*METRE} m</button>`).join('')}<button data-d="-1" class="${secD<0?'sec':''}">Yeryüzü<br>0 m</button></div></div>`:''}
 ${s.parca.length?`<div><h2 style="margin-bottom:9px">Takılı parçalar</h2><div class="parca">${s.parca.map(p=>`<span>${PARCA[p].ad}: ${PARCA[p].ne.toLocaleLowerCase('tr')}</span>`).join('')}</div></div>`:''}
 <p style="color:var(--s);font-size:15px;padding-bottom:6px">${OCAKLAR[s.ocak].ad}. En derin ${s.derin*METRE} m, en iyi satış ${tl(s.rekor)}, yakalanan altın fare ${s.fareSay}.</p>`;
 $('ic').scrollTop=yeni?0:kay;if(fis)fisYaz();
 $('sd2').onclick=()=>{if(oy.siparisDegis()){Ses.tik();dukkan();kaydet()}};
 $('gel').onclick=e=>{const b=e.target.closest('button');if(!b)return;Ses.baslat();const k=b.dataset.k;if(k=='dinamit'?oy.dinAl():oy.al(k)){fis&&(fis.bitti=true);dukkan();$('gel').querySelector(`[data-k=${k}]`).classList.add('oldu');kaydet()}else Ses.hayir()};
 $('ic').querySelector('.cip')?.addEventListener('click',e=>{const b=e.target.closest('button');if(b){secD=+b.dataset.d;Ses.tik();const x=e.currentTarget.scrollLeft;dukkan();$('ic').querySelector('.cip').scrollLeft=x}})}
// satış fişi: tek tek sayar
function hedef(){const s=oy.s,y=s.katE<KATS-1?1+(s.katE+1)*KAT:BOY-5,m=Math.max(0,y-s.derin)*METRE;return s.katE<KATS-1?`Sıradaki kat: ${m} m aşağıda.`:`Dipteki horultu: ${m} m aşağıda.`}
let fisT=0;function fisYaz(){const f=fis,F=$('fis');F.hidden=false;clearTimeout(fisT);const L=f.L,s=l=>`<li class="${l.sip?'sip':''}"><img src="${simge(l.it.id,l.it.t)}" alt="">${esyaAd(l.it.id,l.it.t)} ${tl(l.p)}${l.sip?` + sipariş ${tl(l.sip)}`:''}</li>`;
 const bas=f.patladi?`Makine patladı. ${f.kayip?`${f.kayip} yük yandı.`:'Ambar zaten boştu.'}`:L.length?'Satıldı':'Bu sefer eli boş döndün.';
 F.innerHTML=`<p>${bas}</p><div class="f top">${P}<span>0</span></div><p id="ek"></p><ul></ul><p style="margin-top:9px">${hedef()}</p>`;const sy=F.querySelector('.top span'),ul=F.querySelector('ul'),ek=()=>{$('ek').textContent=[f.ek?`Dumanı üstünde: +${tl(f.ek)}`:'',f.rek?'Yeni rekor!':''].filter(Boolean).join(' ')};
 if(f.bitti||!L.length){ul.className='dur';ul.innerHTML=L.map(s).join('');sy.textContent=tl(f.top);ek();f.bitti=true;return}
 let i=0,t=0;const adim=()=>{if(fis!=f||f.bitti||!F.isConnected)return;if(i<L.length){const l=L[i];t+=l.p+(l.sip||0);ul.insertAdjacentHTML('beforeend',s(l));sy.textContent=tl(t);Ses.para(i,l.sip?1.6:1);i++;fisT=setTimeout(adim,l.sip?420:Math.max(70,190-i*8))}else{f.bitti=true;sy.textContent=tl(f.top);ek();if(f.ek||f.rek)Ses.kesif();else Ses.para(16)}};fisT=setTimeout(adim,350)}
function gecici(h,ms){const e=document.createElement('div');e.innerHTML=h;const c=e.firstElementChild;$('gecici').replaceChildren(c);setTimeout(()=>c.remove(),ms)}
let telT=0;function telsiz(e){const T=$('telsiz'),q=T.firstElementChild.getContext('2d');q.setTransform(108,0,0,108,0,0);q.clearRect(0,0,1,1);q.lineWidth=.035;q.strokeStyle='#1b0d14';
 q.fillStyle='#8a5f4a';daire(q,.5,.62,.36,.44);q.stroke();q.fillStyle='#ffd9b8';daire(q,.5,.68,.22,.17);q.fillStyle='#ff6d86';daire(q,.5,.57,.08,.06);q.fillStyle='#fff';daire(q,.36,.44,.085);daire(q,.64,.44,.085);q.fillStyle='#1b0d14';daire(q,.38,.45,.04);daire(q,.62,.45,.04);q.fillStyle='#e8e0da';daire(q,.38,.69,.13,.055,.3);daire(q,.62,.69,.13,.055,-.3);q.fillStyle='#e94f2e';kutu(q,.18,.1,.64,.2,.1);q.fill();q.stroke();q.fillStyle='#ffcb3d';daire(q,.5,.2,.07);
 T.lastElementChild.textContent=e.s;const b=document.createElement('b');b.textContent='+'+tl(e.p)+' para';T.lastElementChild.append(b);T.hidden=false;$('ipucu').hidden=true;telT=5.5}
let ipT=0;function ipucu(m,sn=4){$('ipucu').textContent=m;$('ipucu').hidden=false;ipT=sn}
function ders(k,m,sn){const d=oy.s.ders;if(d[k])return;d[k]=1;ipucu(m,sn)}
const titre=p=>{try{navigator.vibrate?.(p)}catch(e){}};
// ---- olaylar
let yukAn='',gelI=-1,patI=-1;
function olaylar(){const L=oy.ol;oy.ol=[];for(const e of L){const s=oy.s,k=katOf(Math.max(1,oy.py)),R=RENK[k];
 if(e.ad=='kir'){sac(e.x+.5,e.y+.5,isMaden(e.c)?6:9,[R[0],R[1],R[2]],4.5,.1);Ses.kir(k);C.sars=Math.max(C.sars,.22)}
 else if(e.ad=='maden'){sac(e.x+.5,e.y+.5,7,MRENK[e.id],3.5,.07,2,1);yazi(e.x,e.y,CEVHER[e.id].ad,e.id=='a'?'#cfc6d8':MRENK[e.id][1]);Ses.maden(HAM.indexOf(e.id));titre(12);gelI=s.yuk.length-1;if(s.yuk.length==2)ders('yan','Yan yana duran madenler ısınınca birbirine kaynar.',5)}
 else if(e.ad=='cift')yazi(e.x,e.y-.6,'Çift çıktı!','#ffe27a');
 else if(e.ad=='kaynadi'){patI=e.i;Ses.kayna(e.n,e.it.t);titre(18);yazi(oy.px,oy.py-.9,(e.n>1?`${e.n}'li zincir! `:'')+esyaAd(e.it.id,e.it.t),'#ffd34d',1+Math.min(.5,e.n*.1));sac(oy.px+.5,oy.py+.5,10+e.n*4,['#ffcb3d','#ff6233','#fff'],5,.08,1,1);C.sars=Math.max(C.sars,.3);
   if(e.yeni){Ses.kesif();yavas=.55;gecici(`<div id="bul"><img src="${simge(e.it.id,0)}" alt=""><div><h3>${CEVHER[e.it.id].ad}</h3>Yeni alaşım: ${CEVHER[CEVHER[e.it.id].n[0]].ad} + ${CEVHER[CEVHER[e.it.id].n[1]].ad}</div></div>`,2600)}}
 else if(e.ad=='ilik')ders('ilik','Kaynama başladı! Isı değer katar, ama bar dolarsa makine patlar.',5.5);
 else if(e.ad=='kor'){ipucu(s.ders.kor?'Kor ısı!':'Kor ısı! Şimdi yukarı çekersen dumanı üstünde satarsın: %25 fazla.',s.ders.kor?1.4:5.5);s.ders.kor=1}
 else if(e.ad=='dolu'){Ses.hayir();ipucu('Ambar dolu. Atmak için bir göze dokun ya da yukarı çık.',2.4)}
 else if(e.ad=='atti'){Ses.hisir(.15,.2,700);yazi(oy.px,oy.py-.6,'Atıldı','#dbb9a4')}
 else if(e.ad=='su'){Ses.su();sac(e.x+.5,e.y+.5,22,['#8fe0ff','#2f9fe0','#fff'],5,.09);sac(oy.px+.5,oy.py+.5,8,'#ffffff',2,.2,-2,2);yazi(e.x,e.y,'Serinledi','#8fe0ff')}
 else if(e.ad=='lav'){Ses.lav();C.sars=.7;titre(60);sac(oy.px+.5,oy.py+.5,20,['#ff6233','#ffb02e'],5,.1);yazi(e.x,e.y,'Lav!','#ff9a5a',1.2)}
 else if(e.ad=='kati')sac(e.x+.5,e.y+.5,8,'#cfc6cc',2,.16,-2,2);
 else if(e.ad=='gaz'){Ses.gaz();C.sars=.9;titre(70);sac(e.x+.5,e.y+.5,34,['#cdf25a','#ffcb3d','#fff'],8,.13,3);sac(e.x+.5,e.y+.5,10,'#b9d86a',3,.3,-1,2);yazi(e.x,e.y,'Güm!','#cdf25a',1.3)}
 else if(e.ad=='sandikGor'){Ses.nota(880,.4,.12);Ses.nota(1175,.5,.12,'triangle',.12);ders('sandik','Bir sandık! İçinde makine parçası var.',4)}
 else if(e.ad=='sandik'){Ses.kesif();sac(e.x+.5,e.y+.5,24,['#ffcb3d','#fff'],5,.09,4,1);sandikAc(e.u)}
 else if(e.ad=='parca'){Ses.al();yazi(oy.px,oy.py-.8,PARCA[e.p].ad,'#ffe27a',1.2);kaydet()}
 else if(e.ad=='para')yazi(e.x,e.y,'+'+tl(e.p),'#ffcb3d',1.3),Ses.para(10,1.5);
 else if(e.ad=='fareGor'){Ses.fare();ipucu('Altın fare! Kaçmadan yakala.',2.5)}
 else if(e.ad=='fare'||e.ad=='kuyruk'){Ses.para(12,1.6);Ses.kesif();C.sars=.4;sac(e.x+.5,e.y+.5,30,['#ffcb3d','#fff0a0'],6,.1,6,1);yazi(e.x,e.y,'+'+tl(e.p),'#ffcb3d',1.6)}
 else if(e.ad=='fareKac')yazi(e.x,e.y,'Kaçtı','#dbb9a4');
 else if(e.ad=='isirik'){Ses.lav();C.sars=.9;titre(80);yazi(e.x,e.y,'Isırdı!','#ff9db4',1.3);ders('sol','Solucanın altın kuyruğuna dokun, kafasından kaç.',4)}
 else if(e.ad=='kat'){const K=KATLAR[e.k];Ses.kat();C.sars=.4;gecici(`<div id="kat"><h2>${K.ad}</h2><p>${K.soz}</p><p>Yeni maden: <b>${K.yeni}</b>. Asansör durağı kuruldu.</p></div>`,3300);kaydet()}
 else if(e.ad=='durak'){Ses.al();ipucu(e.k==6?'Durak kuruldu. Horultu ocağın dibinden, tam ortadan geliyor!':'Asansör durağı kuruldu. Sonra buradan inebilirsin.',3.5)}
 else if(e.ad=='sezdi'){Ses.nota(740,.5,.07,'sine');Ses.nota(1110,.6,.05,'sine',.14);ders('sezdi','Burnu bir şey sezdi. Oka doğru kaz!',4)}
 else if(e.ad=='odaGor'){Ses.nota(587,.5,.12);Ses.nota(880,.6,.12,'triangle',.12);yazi(e.x,e.y-.7,ODA[e.c].ad,'#ffe27a',1.1)}
 else if(e.ad=='oda'){C.sars=.4;sac(e.x+.5,e.y+.5,22,['#ffcb3d','#fff'],5,.09,3,1);titre(30);if(e.c=='M'){Ses.kesif();tuccarAc()}if(e.c=='F'){Ses.lav();ipucu('Ocak yandı! 5 saniye her şey kaynar, sen ısınmazsın.',4)}if(e.c=='B'){Ses.sonar();Ses.kesif();ipucu('Çan çaldı, karanlık açıldı.',3)}}
 else if(e.ad=='telsiz'){Ses.telsiz();telsiz(e)}
 else if(e.ad=='dinamit'){Ses.patla();C.sars=1.1;titre([60,30,60]);sac(e.x+.5,e.y+.5,60,['#ff6233','#ffcb3d','#fff',R[0],R[2]],11,.15,6);sac(e.x+.5,e.y+.5,12,'#cfc6cc',4,.35,-1,2)}
 else if(e.ad=='buluntu'){Ses.kesif();Ses.para(12,1.5);yazi(e.x,e.y,'+'+tl(e.p),'#ffcb3d',1.5);ipucu(`Buluntu: ${BULUNTU[e.k]}! Dayı hemen satın aldı.`,3.5)}
 else if(e.ad=='bedava'){Ses.al();ipucu(`Enkazdan bedava parça: ${GELISIM[e.k].ad} ${s.sv[e.k]+1}!`,3.5)}
 else if(e.ad=='takas'){Ses.kesif();Ses.para(12,1.5);yazi(oy.px,oy.py-.7,'+'+tl(e.p),'#ffcb3d',1.6)}
 else if(e.ad=='ayran'){Ses.su();yazi(oy.px,oy.py-.7,'Oh, serin!','#8fe0ff',1.3)}
 else if(e.ad=='sir'){Ses.kesif();gecici(`<div id="bul"><img src="${simge(e.k,0)}" alt=""><div><h3>${CEVHER[e.k].ad}</h3>Artık biliyorsun: ${CEVHER[CEVHER[e.k].n[0]].ad} + ${CEVHER[CEVHER[e.k].n[1]].ad}</div></div>`,2600)}
 else if(e.ad=='kalpGor'){Ses.kat();ipucu('Aşağıda dev bir köstebek uyuyor. Uyandır onu!',5)}
 else if(e.ad=='vinc'){Ses.vinc();$('ipucu').hidden=true}
 else if(e.ad=='buz'){Ses.su();sac(oy.px+.5,oy.py+.5,26,['#dff8ff','#8fe0ff'],5,.1,2,1)}
 else if(e.ad=='sonar')Ses.sonar();
 else if(e.ad=='aldi')Ses.al();
 else if(e.ad=='sarsinti'){Ses.gaz();C.sars=1;ipucu('Yer sarsıldı! Eski katlarda yeni damarlar açıldı.',4)}
 else if(e.ad=='inis'){C.par=[];yukAn='';if(s.inis==1)ipucu('Bir madene ya da gitmek istediğin yere dokun. Makine kendisi kazar.',99);if(s.inis==2)ipucu('Hangi madeni yan yana koyacağın sana kalmış.',4)}
 else if(e.ad=='patladi'){Ses.patla();C.sars=1.5;titre([90,40,160]);oy.kayip=e.kayip;oy.patladi=1;sac(e.x+.5,e.y+.5,70,['#ff6233','#ffcb3d','#fff','#5a4a52'],11,.16,8);sac(e.x+.5,e.y+.5,18,'#8a7a80',4,.4,-1,2);yazi(e.x,e.y,'Patladı!','#ff6233',2)}
 else if(e.ad=='satis'){fis={...e,patladi:oy.patladi,kayip:oy.kayip};oy.patladi=0;$('ipucu').hidden=true;secD=99;setTimeout(()=>{$('dukkan').hidden=false;dukkan(true)},fis.patladi?250:450);kaydet()}
 else if(e.ad=='kalp')bitis()}}
function bitis(){Ses.patla();setTimeout(()=>Ses.kat(),500);C.sars=2;sac(oy.px+.5,oy.py+.5,150,['#ff6233','#ffcb3d','#fff'],14,.2,5);kaydet();setTimeout(sonEkran,1500)}
function sonEkran(){const s=oy.s,d=OCAKLAR.map((o,i)=>i).filter(i=>i&&i!=s.ocak),u=[];while(u.length<3)u.push(d.splice(Math.random()*d.length|0,1)[0]);let tut=s.parca[0];
 const y=()=>{perde(`<h2>Uyandırdın!</h2><p>Dev köstebek çok kızdı, gerindi ve seni yeryüzüne fırlattı. ${s.inis} inişte ${tl(s.toplam)} para kazandın, ${Object.keys(s.defter).length} alaşım buldun.</p>${s.parca.length?`<p style="margin-bottom:8px">Bir parça seninle gelsin:</p><div class="parca" style="justify-content:center;margin-bottom:20px">${[...new Set(s.parca)].map(p=>`<button data-p="${p}" style="border-radius:12px;padding:10px 14px;min-height:44px;background:${p==tut?'var(--y);color:var(--z)':'var(--z2)'}">${PARCA[p].ad}</button>`).join('')}</div>`:''}<p style="margin-bottom:10px">Yeni ocak daha sıcak, ama her şey daha pahalı satılır. Defterin seninle kalır.</p><div class="uc">${u.map(i=>`<button data-o="${i}"><h3>${OCAKLAR[i].ad}</h3>${OCAKLAR[i].ne}</button>`).join('')}</div>`);
  $('kart').querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{tut=b.dataset.p;Ses.tik();y()});$('kart').querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{oy.yeniOcak(+b.dataset.o,tut);oy=new Oyun(oy.s);C.fa=null;fis=null;secD=-1;Ses.kat();kapat();yuz();kaydet()})};y()}
// ---- göstergeler
let hudT=0,alT=0,paraG=oy.s.para;
function hud(dt){const s=oy.s,kaz=s.mod=='kaz'||s.mod=='enkaz';$('hud').hidden=!kaz;$('alt').hidden=!kaz;paraG+=(s.para-paraG)*Math.min(1,dt*8);if(Math.abs(s.para-paraG)<1)paraG=s.para;$('sicak').style.opacity=kaz?Math.max(0,(s.isi-55)/45)*(.75+(C.az?0:Math.sin(C.t*7)*.2)):0;if(!kaz)return;
 const y=Math.max(0,Math.round(oy.py)),I=$('isi').firstElementChild;$('para').textContent=tl(paraG);const m=`${y*METRE} m <span>${oy.derece(y)}°</span>`;if($('yer')._m!=m)$('yer').innerHTML=$('yer')._m=m;
 I.style.width=s.isi+'%';I.style.background=s.isi>=oy.kor?'#ff4a22':s.isi>=oy.ilik?'#ff9d2e':'#2bbdab';$('e1').style.left=$('y1').style.left=oy.ilik+'%';$('e2').style.left=$('y2').style.left=oy.kor+'%';
 const sin=Math.max(0,100-oy.donusIsi()),acil=!oy.vinc&&s.m.y>0&&s.isi>sin-9;$('donus').style.left=sin+'%';$('donus').hidden=s.m.y<1||!!oy.vinc;$('vinc').disabled=!!oy.vinc||s.m.y<1;$('vinc').classList.toggle('acil',acil);
 if(acil&&!dur){alT-=dt;if(alT<=0){const g=s.isi>sin;Ses.alarm(g);alT=g?.34:.6;if(oy.rota&&!rotaUyari){rotaUyari=true;oy.rota=null;ipucu('Durdum, çok ısındık! Yukarı mı, devam mı?',2.6)}ders('donus','Beyaz çizgi son güvenli an. Yukarı çek!',4)}}
 const b=$('buz'),q=$('son'),dn=$('din');dn.hidden=!(s.dinamit||s.katE>0&&oy._din);if(s.dinamit)oy._din=1;dn.disabled=!s.dinamit;dn.lastElementChild.textContent=s.dinamit;b.hidden=!s.sv.buz;q.hidden=!s.sv.sonar;b.lastElementChild.textContent=s.sv.buz-oy.kulBuz;q.lastElementChild.textContent=1+s.sv.sonar-oy.kulSonar;b.disabled=oy.kulBuz>=s.sv.buz;q.disabled=oy.kulSonar>=1+s.sv.sonar;
 const an=s.yuk.map(i=>i.id+i.t).join()+oy.goz+(s.isi>=oy.kor);if(an!=yukAn||patI>=0||gelI>=0){yukAn=an;let h='';for(let i=0;i<oy.goz;i++){const e=s.yuk[i],n=s.yuk[i+1],b=e&&n&&oy.birles(e,n);h+=`<button ${e?`data-i="${i}" aria-label="${esyaAd(e.id,e.t)}, at"`:'tabindex="-1" aria-label="Boş göz"'} class="${b?(b.yeni?'gizli':'bag'):''} ${i==patI?'pat':i==gelI?'gel':''}">${e?`<img src="${simge(e.id,e.t)}" alt="">`:''}</button>`}$('yuk').innerHTML=h;$('yuk').style.maxWidth=Math.ceil(oy.goz/(oy.goz>8?2:1))*48+14+'px';patI=gelI=-1}}
// ---- döngü
let son=0,kayS=0;function dongu(z){const dt=Math.min(.05,(z-son)/1000||0);son=z;const s=oy.s;
 if(!dur){const yon=s.mod=='kaz'?yonOku():0;yavas=Math.max(0,yavas-dt);oy.adim(dt*(yavas?.35:1),yon);if((yon||oy.rota)&&ipT>50)ipT=.8;if(s.mod=='kaz'&&(kayS+=dt)>6){kayS=0;kaydet()}}
 olaylar();const kz=s.mod=='kaz'&&!dur&&!oy.vinc;Ses.motor(kz&&oy.kazi,kz&&oy.git||s.mod=='kaz'&&oy.vinc,s.isi,katOf(Math.max(1,oy.py)));Ses.ortam(katOf(Math.max(1,oy.py)),s.mod=='kaz'&&!dur&&oy.py>0,s.isi);
 if(kz&&oy.kaz&&Math.random()<.5){const k=oy.kaz,R=RENK[katOf(k.y)];sac(oy.px+.5+DX[oy.yon]*.5,oy.py+.5+DY[oy.yon]*.5,1,k.c=='G'?['#ffcb3d','#8a8397']:[R[0],R[2]],4,.07)}
 if(telT>0&&(telT-=dt)<=0||s.mod=='ust')$('telsiz').hidden=true;$('tuslar').hidden=!tusMod||s.mod!='kaz';const kl=dok&&dok.kol;$('kol').hidden=!kl;if(kl){$('kol').style.left=dok.x0+'px';$('kol').style.top=dok.y0+'px';$('kol').firstElementChild.style.transform=`translate(${dok.x-dok.x0}px,${dok.y-dok.y0}px)`}
 if(ipT>0&&(ipT-=dt)<=0)$('ipucu').hidden=true;
 const gen=C.w>=880,yh=C.h/C.B;if(s.mod=='ust'){const ac=s.inis==0;us.yerX=gen&&!ac?230/C.B-.5:-.6;us.yerY=ac?-1.3:gen?-1:yh*.5-yh*.28+1.1}us.kay=0;
 ciz(g,oy,dur?0:dt,us);hud(dt);requestAnimationFrame(dongu)}
addEventListener('resize',()=>boyut(tv));document.addEventListener('visibilitychange',()=>{if(document.hidden){kaydet();if(oy.s.mod=='kaz'&&!dur)molaAc();Ses.ac?.suspend()}else Ses.ac?.resume()});addEventListener('pagehide',kaydet);
boyut(tv);C.ky=oy.py;C.kx=EN/2;if(oy.s.mod=='ust')yuz();else if(oy.s.mod=='son')sonEkran();else molaAc();
window.__o=()=>oy;requestAnimationFrame(dongu);document.fonts?.ready.then(()=>C.on.clear());
