// Arayüz: giriş, döngü, binalar, kayıt
const $=i=>document.getElementById(i),tv=$('tv'),g=tv.getContext('2d'),ANAH='kizgin-kostebek-2';
const tl=n=>Math.floor(n).toLocaleString('tr-TR'),P='<i class="para"></i>';
const paket=s=>JSON.stringify({...s,H:s.H.join(''),G:s.G.join('')}),ac_=t=>{const s=JSON.parse(t);if(!s||![2,3,4,5].includes(s.v))return null;if(s.v==2)return Object.assign(yeniKayit(),{para:Math.floor(s.para+Object.entries(s.yuk).reduce((t,[c,n])=>t+MADEN[c].d*n,0)),sv:s.sv,esya:s.esya,yakit:PARCA.depo.v[s.sv.depo],can:PARCA.govde.v[s.sv.govde],ders:s.ders}); // eski harita sığmaz, makine ve para taşınır
s.H=s.H.split('');s.G=Array.from(s.G,Number);if(s.v<5)return s.H.length==(s.v==3?32:48)*597?genislet(s):null;return s.H.length==EN*BOY?s:null};
const oku=k=>{try{return localStorage.getItem(ANAH+k)}catch(e){return null}},yaz=(k,v)=>{try{v==null?localStorage.removeItem(ANAH+k):localStorage.setItem(ANAH+k,v)}catch(e){}};
let sonKayit=null;const yukle=k=>{try{return ac_(k=='-kayit'?oku(k)||sonKayit:oku(k))}catch(e){return null}};
const kaydet=()=>yaz('',paket(oy.s));                  // sayfa kapanırsa kaldığın yer
const istasyon=()=>{sonKayit=paket(oy.s);yaz('-kayit',sonKayit)}; // patlayınca dönülen kayıt
let taze=false,oy=new Oyun(yukle('')||(taze=true,yeniKayit())),us={panel:false,kay:0,bx:0},dur=false,bin=null,sekme='matkap',sev=1;
if(taze||!oku('-kayit'))istasyon();Ses.kapali=oku('-ses')=='0';
// ---- giriş
// joystick: parmağın değdiği yerde çıkar, yeri kaymaz, bırakınca kaybolur
let dok=null,bas=null,tikYok=false;const KOL=40,tus=new Set(),TUS={ArrowUp:1,KeyW:1,ArrowRight:2,KeyD:2,ArrowDown:3,KeyS:3,ArrowLeft:4,KeyA:4},SIFIR={x:0,y:0};
const bos=()=>{tus.clear();dok=bas=null};
// yanlara çapraz uçulur; kazmak için parmak belirgin biçimde aşağıda olmalı
function vek(dx,dy){const u=Math.hypot(dx,dy)||1,a=dx/u,b=dy/u;return b>.72?{x:0,y:1}:{x:Math.abs(a)>.38?Math.sign(a):0,y:b<-.38?-1:0}}
function giris(){if(tus.size)return{x:(tus.has(2)?1:0)-(tus.has(4)?1:0),y:tus.has(1)?-1:tus.has(3)?1:0};if(!dok)return SIFIR;const dx=dok.x-dok.x0,dy=dok.y-dok.y0;return Math.hypot(dx,dy)<11?SIFIR:vek(dx,dy)}
const oynar=()=>oy.s.mod=='oyun'&&!dur&&$('acilis').hidden,EK={KeyF:'yedek',KeyR:'tamir',KeyX:'dinamit',KeyC:'buyuk',KeyV:'yildiz',KeyQ:'isin',KeyM:'aktar'};
addEventListener('keydown',e=>{Ses.baslat();const y=TUS[e.code];if(y&&oynar()){e.preventDefault();tus.add(y);return}if(e.repeat||e.target.tagName=='BUTTON'&&(e.code=='Space'||e.code=='Enter'))return;
 if(e.code=='Escape'||e.code=='KeyP'){!$('perde').hidden&&$('dv')?$('dv').click():bin?kapaBina():$('mola').click()}else if(e.code=='KeyH'&&oynar())haritaAc();else if(EK[e.code]&&oynar())kullan(EK[e.code]);else if(e.code=='Space'||e.code=='KeyE'){e.preventDefault();if(!$('acilis').hidden)$('basla').click();else if(bin)kapaBina();else if(!bin&&oynar())istBas()}else if(e.code=='KeyJ'&&oynar())defterAc()});
addEventListener('keyup',e=>tus.delete(TUS[e.code]));addEventListener('blur',bos);
tv.addEventListener('pointerdown',e=>{Ses.baslat();if(!oynar()||dok)return;try{tv.setPointerCapture(e.pointerId)}catch(_){}dok={id:e.pointerId,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,t:performance.now()}});
// kısa dokunuş: önünde durduğun istasyonun kendisine basmak da düğmesi gibi çalışır
const binaTik=d=>{if(!d.t||performance.now()-d.t>380||Math.hypot(d.x-d.x0,d.y-d.y0)>11||!oy.bina||bin||!oynar())return;const x=(bnX(oy.bina)-C.ox+.5)*C.B,y=(1-C.oy)*C.B;if(Math.abs(d.x-x)<C.B*1.9&&d.y<y+4&&d.y>y-C.B*4.2)istBas()};
// mahzenin üstünde dokunuş düğmeye basar, sürükleyiş makineyi yürütür
$('dukkan').addEventListener('pointerdown',e=>{tikYok=false;if(oynar()&&!dok&&!bas)bas={id:e.pointerId,x0:e.clientX,y0:e.clientY}});
$('dukkan').addEventListener('click',e=>{if(tikYok){e.stopPropagation();e.preventDefault();tikYok=false}},true);
addEventListener('pointermove',e=>{if(bas&&e.pointerId==bas.id&&Math.hypot(e.clientX-bas.x0,e.clientY-bas.y0)>14){dok={...bas};bas=null;tikYok=true}if(dok&&e.pointerId==dok.id){dok.x=e.clientX;dok.y=e.clientY}});
for(const a of['pointerup','pointercancel'])addEventListener(a,e=>{if(bas&&e.pointerId==bas.id)bas=null;if(dok&&e.pointerId==dok.id){const d=dok;dok=null;if(a=='pointerup')binaTik(d)}});
tv.addEventListener('contextmenu',e=>e.preventDefault());
// ---- düğmeler
const tikla=(i,f)=>$(i).addEventListener('click',e=>{Ses.baslat();f(e)});
tikla('yukB',()=>{if(oynar())yukAc()});tikla('harB',()=>{if(oynar())haritaAc()});tikla('defB',()=>{if(oynar())defterAc()});tikla('ist',()=>{if(oynar())istBas()});tikla('mola',()=>{if(oy.s.mod=='oyun')dur&&!$('perde').hidden?kapat():molaAc()});tikla('basla',()=>{$('acilis').hidden=true;Ses.al();ipucu('Parmağını ekrana koy, joystick çıkar. Aşağı itince kazar, yukarı itince uçar.',99)});
function kullan(k){if(!oy.kullan(k)&&oy.s.esya[k]){Ses.hayir();ipucu(k=='yedek'?'Depo zaten dolu.':k=='tamir'?'Gövde zaten sağlam.':'Bunu yerin altında kullan.',2)}}
$('esya').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&oynar())kullan(b.dataset.k)});
function sesDegis(){Ses.sustur(!Ses.kapali);yaz('-ses',Ses.kapali?'0':'1')}
// ---- perde
function perde(h,tip=''){$('kart').className=tip;$('kart').innerHTML=h;$('perde').hidden=false;$('perde').scrollTop=0;dur=true;bos();$('kart').querySelector(tip=='tvk'?'#dv':'button')?.focus({preventScroll:true})}
function kapat(){$('perde').hidden=true;dur=false}
function degis(s){oy=new Oyun(s);C.kx=s.px;C.ky=s.py;C.par=[];C.yaz=[];C.ma=0;C.mx=s.px;KS.ucan=[];KS.kayitli=0;paraG=s.para;paraBek=0;esAn='x';telT=0;$('ipucu').hidden=true;kapat();kapaBina();kaydet()}
function yeniOyun(){degis(yeniKayit());istasyon();$('acilis').hidden=false}
function molaAc(){perde(`<h2>Mola</h2><p>Puan ${tl(oy.s.puan)}. En derin ${tl(oy.s.derin*METRE)} m.</p><div class="sira"><button class="bas" id="dv">Devam</button><button id="sd">Ses: ${Ses.kapali?'kapalı':'açık'}</button><button id="ky">Son kayda dön</button><button id="bs">Yeni oyun</button></div><p style="margin:20px 0 0;font-size:15px">Parmağını ekrana koy, joystick çıkar: yukarı uçar, aşağı ve yana kazar. Yukarı doğru kazılmaz. Klavyede oklar ya da WASD, istasyonda E. Harita: H, defter: J. Eşyalar: F, R, X, C, V, Q, M.</p>`,'kagit');
 $('dv').onclick=kapat;$('sd').onclick=()=>{sesDegis();molaAc()};let n=0,m=0;$('ky').onclick=()=>{if(!m++){$('ky').textContent='Kayıttan sonrası silinir. Emin misin?';return}degis(yukle('-kayit')||yeniKayit())};$('bs').onclick=()=>{if(!n++){$('bs').textContent='Kaydın silinir. Emin misin?';return}yeniOyun()}}
const ozet=()=>{const s=oy.s,r=Math.max(+oku('-rekor')||0,s.puan);yaz('-rekor',r);return`<p>Puan ${tl(s.puan)}${r<=s.puan&&r>0?', en iyin bu':', en iyin '+tl(r)}. En derin ${tl(s.derin*METRE)} m.</p>`};
const NEDEN={yakit:'Yakıt bitti, motor sustu',dusme:'Çok hızlı düştün',lav:'Lav gövdeyi eritti',gaz:'Gaz cebi patladı',dev:'Rakibe fazla yaklaştın',ates:'Enerji topu çarptı',lazer:'Lazer deldi',kol:'Dev bir kol makineni ezdi',isi:'Sıcak gövdeyi eritti',dalga:'Yerden giden dalga çarptı'};
// kazanın sayıları ve neyin kurtaracağı
function ders_(s){const z=s.kaza;if(!z)return'';const v=k=>PARCA[k].v[s.sv[k]],n=Math.ceil(z.n),c=Math.ceil(z.can);
 if(z.ned=='yakit')return`Buradan yüzeye yaklaşık ${n} litre gerekiyordu. Yakıt çubuğundaki beyaz çizgi hep bunu gösterir; yakıtın çizgiye inince dön.`;
 if(z.ned=='gaz'||z.ned=='lav'){const ham=z.n/(1-v('sogutucu')/100),L=[];if(n<v('govde'))L.push('gövden tam onarılmış olsaydı');const g=PARCA.govde.v.findIndex(q=>q>z.n),r=PARCA.sogutucu.v.findIndex(q=>ham*(1-q/100)<z.can);if(g>s.sv.govde)L.push(PARCA.govde.l[g]+' gövde ('+PARCA.govde.v[g]+' can)');if(r>s.sv.sogutucu)L.push(PARCA.sogutucu.l[r]+' radyatör (%'+PARCA.sogutucu.v[r]+')');
  return`${z.ned=='gaz'?'Gaz':'Lav'} ${n} can götürdü, sende ${c} vardı.${L.length?' Seni kurtarırdı: '+L.join(' ya da ')+'.':''}${z.ned=='gaz'?' Gaz cebinden ince yeşil duman sızar.':''}`}
 if(z.ned=='isi')return`Radyatörün ${tl((ISI_Y[s.sv.sogutucu])*METRE)} m derinliğe kadar dayanıyordu. Daha iyi radyatör takmadan altına inme.`;
 return`${n} can gitti, sende ${c} vardı.${z.ned=='dusme'?' Yere yaklaşırken yukarı it, yavaşlarsın.':''}`}
function bittiAc(ned){const o=oy.s,s=enkazBirak(o,yukle('-kayit')||yeniKayit()),e=s.enkaz,n=e?Object.values(e.yuk).reduce((a,b)=>a+b,0):0;
 perde(`<h2>Kaza raporu</h2><dl><dt>Neden</dt><dd>${NEDEN[ned]||'Gövde dayanamadı'}</dd><dt>Yer</dt><dd>${tl(Math.max(0,o.py)*METRE)} m derinde</dd></dl><p class="el">${ders_(o)}</p>${n?`<p class="el">Yükünden ${n} parça enkazda kaldı. Yeri haritada işaretli, gidip alabilirsin.</p>`:''}<i class="damga">Hurda</i>${ozet()}<div class="sira"><button class="bas" id="ky">Son kayda dön</button><button id="bs">Yeni oyun</button></div>`,'kagit rapor');
 let m=0;$('ky').onclick=()=>{degis(s);istasyon()};$('bs').onclick=()=>{if(!m++){$('bs').textContent='Kaydın silinir. Emin misin?';return}yeniOyun()}}
// gaz bölgesinin kapısı: oyun durur, sayılar açıkça söylenir
function gazAc(e){const en=Math.max(e.n,e.can),c=Math.ceil(e.can);Ses.alarm(1);perde(`<h2>${e.ol?'Dur! Bir gaz cebi seni patlatır':'Burada gaz cepleri var'}</h2><div class="kiyas"><b>Gaz cebi götürür</b><i class="gz" style="width:${e.n/en*100}%">${e.n}</i><b>Sendeki can</b><i style="width:${Math.max(9,e.can/en*100)}%">${c}</i></div><p>Gaz cebi toprağa benzer, kazınca patlar. Üstünden ince yeşil duman sızar, oraya dokunma. ${e.ol?'Daha sağlam gövde ya da radyatörle gelirsen dayanırsın.':'Derine indikçe daha çok yakar.'}</p><div class="sira">${e.ol?'<button class="bas" id="dv">Geri dön</button><button id="in">Yine de in</button>':'<button class="bas" id="in">Anladım, in</button><button id="dv">Geri dön</button>'}</div>`,'kagit gaz');
 $('dv').onclick=()=>{kapat();ipucu('Kazmaya devam edersen yine sorarım.',3)};$('in').onclick=()=>{oy.gazIzin=e.ol?2:1;oy.s.ders.gaz=1;kapat()}}
// harita: yalnızca gördüğün yerler; dokununca bayrak dikilir
function haritaAc(){const s=oy.s,z=Math.max(6,Math.floor(Math.min(innerWidth-84,528)/EN)),w=EN*z,sol=46,ust=5,bo=(BOY+ust)*z;perde(`<h2>Harita</h2><p>Bir yere dokun, bayrak dik. Bayrağa dokun, sök.</p><div id="hk"><canvas id="hr" width="${w+sol}" height="${bo}"></canvas></div><div class="sira"><button class="bas" id="dv">Kapat</button>${s.isaret.length?'<button id="bt">Bayrakları sök</button>':''}</div>`,'kagit');
 const q=$('hr').getContext('2d'),ciz_=()=>{q.fillStyle='#efd7a8';q.fillRect(0,0,w+sol,bo);q.fillStyle='#e2c48d';for(let k=0;k<KATS;k+=2)q.fillRect(sol,(KSIN[k]+ust)*z,w,((KSIN[k+1]||BOY)-KSIN[k])*z);
  for(let y=1;y<BOY;y++)for(let x=0;x<EN;x++){const i=y*EN+x;if(!s.G[i])continue;const c=s.H[i],R=RENK[katOf(y)];q.fillStyle=c=='.'?R[3]:c=='L'?'#f2541b':c=='G'||c=='X'?'#4a4450':R[0];q.fillRect(sol+x*z,(y+ust)*z,z,z);if(isMaden(c)||HAZINE[c]){q.fillStyle='#1b0d14';q.fillRect(sol+x*z,(y+ust)*z,z,z);q.fillStyle=isMaden(c)?MRENK[c][0]:'#ffcb3d';q.fillRect(sol+x*z+1,(y+ust)*z+1,z-2,z-2)}}
  q.fillStyle='#6f9b3c';q.fillRect(sol,(1+ust)*z-3,w,3);for(const b of BINA){q.fillStyle={kayit:'#1f4f8a',yakit:'#2fae72',alim:'#e8a92c',garaj:'#d8432b',market:'#8f5bc9',isle:'#353b47',reklam:'#e2602e'}[b.k];q.fillRect(sol+(b.x-1)*z,(ust-1)*z,3*z,2*z-3)}
  q.fillStyle='#2c1520';q.font="800 13px Nunito,sans-serif";q.textAlign='right';for(let m=100;m<BOY*METRE;m+=100){const y=(m/METRE+1+ust)*z;q.fillText(tl(m),sol-9,y+4);q.fillRect(sol-6,y,6,2)}
  q.textAlign='left';KSIN.forEach((y,k)=>{if(k&&s.derin<y)return;q.font="16px 'Paytone One',sans-serif";q.lineWidth=5;q.strokeStyle='#efd7a8';q.strokeText(KATAD[k],sol+8,(y+ust)*z+18);q.fillStyle='#2c1520';q.fillText(KATAD[k],sol+8,(y+ust)*z+18)});if(s.enkaz)enkazCiz(q,sol+(s.enkaz.x+.5)*z-11,(s.enkaz.y+.5+ust)*z-11,22,.3);for(const[x,y]of s.isaret)bayrak(q,sol+(x+.5)*z,(y+1+ust)*z,18);
  q.save();q.translate(sol+(s.px+.5)*z,(s.py+.5+ust)*z);q.strokeStyle='#ff6233';q.lineWidth=3;q.beginPath();q.arc(0,0,17,0,7);q.fillStyle='#fff6';q.fill();q.stroke();q.scale(24,24);makine(q,{...makineHal(oy),t:1,faz:.3});q.restore()};ciz_();
 $('hk').scrollTop=(s.py+ust)*z-$('hk').clientHeight/2;$('dv').onclick=kapat;if($('bt'))$('bt').onclick=()=>{s.isaret=[];ciz_();$('bt').remove()};
 $('hr').onclick=e=>{const x=Math.floor((e.offsetX-sol)/z),y=Math.floor(e.offsetY/z)-ust;if(x<0||x>=EN||y<1||y>=BOY)return;const i=s.isaret.findIndex(b=>Math.hypot(b[0]-x,b[1]-y)<3.2);if(i>=0)s.isaret.splice(i,1);else if(s.isaret.length<20)s.isaret.push([x,y]);Ses.tik();ciz_()}}
function sonAc(){const n=oy.s.tur+1;perde(`<h2>Yerin kalbi yatıştı!</h2><p>Artık kızgın değil, sakin sakin atıyor. Buraya kadar inen ilk sensin. Ödülün ${tl(ODUL)} para!</p>${ozet()}<p>Süren ${sureYaz(oy.s.sure)}. İstersen bu ocakta kazmaya devam et, istersen ${n}. tura başla: her şey sıfırlanır, puanın kalır, madenler ucuzlar, rakipler güçlenir.</p><div class="sira"><button class="bas" id="dv">Kazmaya devam et</button><button id="yt">${n}. tura başla</button><button id="bs">Yeni oyun</button></div>`);$('dv').onclick=()=>{oy.s.mod='oyun';kapat();kaydet();istasyon()};let k=0,m=0;$('yt').onclick=()=>{if(!k++){$('yt').textContent='Makinen sıfırlanır. Emin misin?';return}degis(yeniTur(oy.s));istasyon()};$('bs').onclick=()=>{if(!m++){$('bs').textContent='Kaydın silinir. Emin misin?';return}yeniOyun()}}
const sureYaz=t=>{const d=Math.floor(t/60);return d<60?d+' dakika':Math.floor(d/60)+' saat '+d%60+' dakika'};
// madenci defteri: seviye, sıradaki ustalık ve kat hedefleri
let defK=0;function defterAc(k=katOf(Math.max(1,oy.s.derin))){defK=k;const s=oy.s,g=sevXp(s.sev),us_=Object.keys(USTALIK).map(Number).find(n=>n>s.sev),son=katOf(Math.max(1,s.derin));
 perde(`<h2>Madenci defteri</h2><div class="sevs"><b>${s.sev}</b><div><span>${s.sev<50?'Madenci seviyen':'En yüksek seviyedesin'}</span><i><u style="width:${s.sev<50?s.xp/g*100:100}%"></u></i>${us_?`<small>${us_}. seviyede: ${USTALIK[us_]}</small>`:''}</div></div>
 <div class="rozs">${KSIN.map((_,i)=>{const n=[0,1,2].filter(q=>s.hed[i*3+q]).length;return i>son?`<span class="kpl">?</span>`:`<button data-k="${i}" class="${i==k?'sec':''}" style="--r:${RENK[i][0]};--p:${n*120}deg" aria-label="${i+1}. kat"><b>${n==3?'★':i+1}</b></button>`}).join('')}</div>
 <h3>${KATAD[k]}</h3><ul class="hed">${[0,1,2].map(q=>{const i=k*3+q,h=HEDEF[i],v=Math.min(h.n,s.say[h.s]||0),t=s.hed[i],m=h.s=='derin'?METRE:1;return`<li class="${t?'ta':''}"><span>${h.ad}</span><em>${t?'Tamam':P+tl(HODUL[k])}</em><i><u style="width:${t?100:v/h.n*100}%"></u></i>${t?'':`<small>${tl(v*m)} / ${tl(h.n*m)}${m>1?' m':''}</small>`}</li>`}).join('')}</ul><p>Üçü de bitince satışların kalıcı %1 artar.</p><div class="sira"><button class="bas" id="dv">Kapat</button></div>`,'kagit defter');
 $('dv').onclick=kapat;$('kart').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{Ses.tik();defterAc(+b.dataset.k)})}
// televizyon: reklam yalnızca oyuncu isterse izlenir, kendiliğinden hiç açılmaz.
// Mobil sürümde gerçek reklam için window.KizginReklam={goster(){return Promise<boolean>}} tanımlanır; izlendiyse true döner.
const ARM=[['depo','Dolu depo, sağlam gövde',PSIM.depo],['satis','Sonraki satış %25 fazla',HSIM[2]],['firin','Fırındakiler hemen pişsin',g=>urun(g,'k','d')]];
function reklamAc(){if(!oy.yayin){ipucu(`Yayın bitti. ${Math.max(1,Math.ceil((oy.s.rek.t-oy.s.sure)/60))} dakika sonra yeniden başlar.`,3);Ses.hayir();return}
 perde(`<h2>Reklam izler misin?</h2><p>İzlersen birini seçersin. İzlemezsen hiçbir şey kaybetmezsin.</p><div class="arm">${ARM.map(([k,m,f])=>`<button data-a="${k}" ${oy.armaganVar(k)?'':'disabled'}><img src="${simge('arm'+k,f)}" alt=""><span>${m}</span></button>`).join('')}</div><div class="sira"><button class="bas" id="dv">Vazgeç</button></div>`,'tvk');
 $('dv').onclick=kapat;$('kart').querySelectorAll('[data-a]').forEach(b=>b.onclick=async()=>{const k=b.dataset.a,R=window.KizginReklam;let ok=false;try{ok=await(R?R.goster():deneme())}catch(e){}kapat();if(ok===true&&oy.armagan(k)){Ses.al();ipucu(ARM.find(a=>a[0]==k)[1]+'!',3);kaydet()}else ipucu('Reklam bitmedi, armağan verilmedi.',2.5)})}
// reklam ağı bağlı değilken gösterilen kısa deneme yayını
const deneme=()=>new Promise(son=>{perde(`<h2>Deneme yayını</h2><p>Gerçek reklam değil. Mobil sürümde burada reklam çıkacak.</p><canvas id="yay" width="640" height="400"></canvas><div class="sure"><u></u></div><div class="sira"><button id="dv">Kapat, armağansız</button></div>`,'tvk');let bit=false,t0=performance.now();const q=$('yay').getContext('2d'),dur_=v=>{if(!bit){bit=true;son(v)}},M=['Dayı Marka Kürek','Sapı sağlam,','ucu meraklı!','Kazdıkça kazasın gelir.'];$('dv').onclick=()=>dur_(false);
 const f=()=>{if(bit||!$('yay'))return dur_(false);const t=(performance.now()-t0)/1000;if(document.hidden)t0=performance.now()-t*1000;q.fillStyle='#2bbdab';q.fillRect(0,0,640,400);q.fillStyle='#ffcb3d';for(let i=0;i<10;i++){const a=i*.628+t*.35;yol(q,[[200,230],[200+Math.cos(a)*700,230+Math.sin(a)*700],[200+Math.cos(a+.28)*700,230+Math.sin(a+.28)*700]]);q.globalAlpha=.45;q.fill()}q.globalAlpha=1;q.save();q.translate(40,70+Math.abs(Math.sin(t*4))*-16);q.scale(310,310);dayi(q);q.restore();q.save();q.translate(420,330);q.rotate(Math.sin(t*2.4)*.16);q.lineWidth=7;q.strokeStyle='#1b0d14';kapsul(q,-9,-190,18,170,5,'#c08a50');q.fillStyle='#cfd8e0';q.beginPath();q.moveTo(-44,-40);q.lineTo(44,-40);q.quadraticCurveTo(40,44,0,64);q.quadraticCurveTo(-40,44,-44,-40);q.closePath();q.fill();q.stroke();q.restore();const m=M[Math.min(3,t/2.5|0)];q.font="44px 'Paytone One',sans-serif";q.textAlign='center';q.lineJoin='round';q.lineWidth=14;q.strokeStyle='#1b0d14';q.strokeText(m,320,62);q.fillStyle='#fff6df';q.fillText(m,320,62);
  $('kart').querySelector('.sure u').style.width=Math.min(100,t*10)+'%';t>=10?dur_(true):requestAnimationFrame(f)};f()});
function yukAc(){const L=Object.entries(oy.s.yuk).filter(q=>q[1]).sort().reverse();perde(`<h2>Ambar</h2><p>${oy.adet} / ${oy.v('ambar')} parça, ${oy.kg} kg. Yük arttıkça makine ağırlaşır.</p>${L.length?`<div class="sandik">${L.map(([c,n])=>`<div><img src="${simge(c)}" alt=""><b>${n}</b><span>${MADEN[c].ad}</span><em>${P}${tl(oy.deger(c)*n)}</em></div>`).join('')}</div><p class="topla">Hepsi ${P}${tl(oy.yukDeger)}</p>`:'<div class="sandik bos">Bomboş. Parlayan yerleri kaz.</div>'}<div class="sira"><button class="bas" id="dv">Kapat</button></div>`,'kagit');$('dv').onclick=kapat}
// ---- binalar
const PAD={matkap:'Matkap',govde:'Gövde',motor:'Motor',depo:'Depo',sogutucu:'Radyatör',ambar:'Ambar'},BIR={matkap:'hız',govde:'can',motor:'beygir',depo:'litre',sogutucu:'% koruma',ambar:'parça'};
const CIV=[...UC.map(u=>u)],civata=(l,var_)=>simge('civ'+l+var_,g=>{const[a,b,c]=CIV[l];g.globalAlpha=1;const p=[];for(let i=0;i<6;i++)p.push([.5+Math.cos(i*1.047+.52)*.42,.5+Math.sin(i*1.047+.52)*.42]);g.fillStyle=var_?dik(g,.1,.9,c,a,b):'#0000004d';yol(g,p);g.fill();g.lineWidth=.06;g.stroke();g.fillStyle=var_?b:a;daire(g,.5,.5,.2);if(var_){g.strokeStyle=c;g.lineWidth=.05;g.beginPath();g.arc(.5,.5,.2,3.3,4.9);g.stroke()}});
// ---- istasyon düğmesi: kayıt, yakıt, alım ve televizyon yalnızca basınca çalışır
let istM='';function istCiz(){const b=$('ist'),k=oy.bina,s=oy.s,g_=k&&['kayit','yakit','alim','reklam'].includes(k)&&oynar()&&!oy.rota;b.hidden=!g_;if(!g_)return;let m='',f='',c='';
 if(k=='kayit')KS.kayitli?(m='Kaydedildi',c='tam'):m='Kaydet';
 else if(k=='yakit'){const n=oy.yakitF();if(oy.akan)m='Dur';else if(s.yakit>=oy.v('depo')-.01){m='Depo dolu';c='tam'}else if(s.para<1){m='Paran yok';c='yok'}else{m='Doldur';f=Math.min(n,s.para)}}
 else if(k=='alim'){if(oy.adet){m=s.rek.x?'Sat, %25 fazla':'Sat';f=Math.floor(oy.yukDeger*(s.rek.x?1.25:1))}else if(KS.satis>0||KS.ucan.length){m='Satıldı';c='tam'}else{m='Ambarın boş';c='yok'}}
 else if(oy.yayin)m='Reklam izle';else{m='Yayın yok';c='yok'}
 const h=m+(f?`<span>${P}${tl(f)}</span>`:'');if(istM!=k+c+h){istM=k+c+h;b.className=k+' '+c;b.innerHTML=h}
 const w=b.offsetWidth,x=(bnX(k)-C.ox+.5)*C.B;b.style.transform=`translate(${Math.max(8,Math.min(C.w-w-8,x-w/2))}px,${(1-C.oy)*C.B+14}px)`}
function istBas(){if(!oy.bina||bin)return;if(oy.bina=='kayit'&&KS.kayitli)return;if(!oy.bas()){Ses.hayir();salla($('ist'))}else{Ses.tik();titre(15)}}
let mzE=[0,0],serZ=0,ipler=[];
const son_=k=>PARCA[k].v.length-1;
function binaAc(k){bin=k;tikYok=false;if(k=='garaj'){const u=Object.keys(PARCA).filter(p=>oy.s.sv[p]<son_(p));if(u.length&&!(oy.s.sv[sekme]<son_(sekme)&&oy.s.para>=oy.fiyat(sekme)))sekme=u.sort((a,b)=>oy.fiyat(a)-oy.fiyat(b))[0];sev=Math.min(son_(sekme),oy.s.sv[sekme]+1);serZ=0}
 const D=$('dukkan');D.hidden=false;D.className='';if(k=='isle'){KS.tepsi=.3;ders('d_i','Madeni pişir, çok daha pahalıya satılır. Sen kazarken de pişer.',4)}mzE=[0,0];mahzenYer();binaCiz();Ses.kapak()}
function kapaBina(){if(!bin)return;bin=null;if(oy.onar)oy.onar=false;$('dukkan').className='kapan';setTimeout(()=>{if(!bin)$('dukkan').hidden=true},190);kaydet()}
// mahzen dünyaya bağlıdır: binanın döşemesinin hemen altında durur, kamerayla birlikte kayar
function mahzenYer(){const B=C.B,kisa=C.h<560,w=Math.min(C.w-12,kisa?bin=='market'?830:680:430),yan=C.h*(kisa?.3:.37);us.bx=BINA.find(b=>b.k==bin)?.x??us.bx;us.kay=(C.h/2-yan)/B+.5;const h=Math.min(C.h-yan-B-6,kisa?bin=='market'?178:999:560);
 if(mzE[0]!=w||mzE[1]!=h){mzE=[w,h];const D=$('dukkan');D.style.width=w+'px';D.style.height=h+'px';mahzenCiz($('mz'),w,h,bin);$('ic').classList.toggle('yatik',kisa)}
 const x=Math.max(6,Math.min(C.w-w-6,(us.bx-(C.ox||0)+.5)*B-w/2)),y=(2-(C.oy||0))*B;$('dukkan').style.transform=`translate(${bin?x:(us.bx-(C.ox||0)+.5)*B-w/2}px,${y}px)`}
function binaCiz(){const s=oy.s,I=$('ic'),od=I.contains(document.activeElement)&&document.activeElement.dataset,sc=od&&(od.t?`[data-t=${od.t}]`:od.c?`[data-c="${od.c}"]`:od.e?`[data-e=${od.e}]`:od.s?'.tak':'');
 if(bin=='garaj'){const G=PARCA[sekme],l=s.sv[sekme],f=sev>l?oy.fiyat(sekme,sev):0,ek=f-s.para,b=BIR[sekme],yz=v=>sekme=='sogutucu'?'%'+v:tl(v);
  I.className='garaj'+(I.classList.contains('yatik')?' yatik':'');I.innerHTML=`<div id="lift"><canvas id="ser"></canvas>${['ambar','motor','sogutucu','depo','govde','matkap'].map(k=>{const son=s.sv[k]==son_(k),p=son?0:oy.fiyat(k);return`<button class="etk ${k} ${son?'son':s.para>=p?'olur':''} ${k==sekme?'sec':''}" data-t="${k}"><b>${PAD[k]}</b><span>${son?'En iyisi':P+tl(p)}</span></button>`}).join('')}</div>
  <div id="tezgah"><div class="olcu"><h3>${G.l[sev]}${sekme=='matkap'?'':sekme=='govde'?' gövde':''}</h3><p>${sev>l?`<s>${yz(G.v[l])}</s> <b>${yz(G.v[sev])}</b> ${sekme=='sogutucu'?'koruma':b}`:`<b>${yz(G.v[sev])}</b> ${sekme=='sogutucu'?'koruma':b}`}<small>${G.ne}</small></p></div>
  <div class="civ">${G.v.map((_,i)=>`<button data-c="${i}" class="${i==sev?'sec':''}" aria-label="${G.l[i]}"><img src="${civata(i,i<=l?1:0)}" alt=""></button>`).join('')}</div>
  <button class="tak" data-s="${sev}" ${sev<=l?'disabled':''}>${sev==l?'Makinende takılı':sev<l?'Daha iyisi takılı':ek>0?`<span>${P}${tl(ek)} eksik</span>`:`Tak<span>${P}${tl(f)}</span>`}</button></div>`;I.querySelector('.tak').classList.toggle('yok',sev>l&&ek>0);ipYer()}
 if(bin=='market'){I.className='market'+(I.classList.contains('yatik')?' yatik':'');const N={yedek:'Depoya yakıt',tamir:'Gövdeyi onarır',dinamit:'Yakını patlatır',buyuk:'Geniş patlatır',yildiz:'Çok geniş patlatır',isin:'Rastgele atar',aktar:'Yüzeye indirir'};
  I.innerHTML=`<button class="onar" id="onr"><img src="${simge('tamir',PSIM.tamir)}" alt=""><span class="ort"><b></b><i><u></u></i></span><span class="fy"></span></button>`+[['yedek','tamir','isin','aktar'],['dinamit','buyuk','yildiz']].map(r=>`<div class="raf" style="--n:${r.length}">${r.map(k=>`<button data-e="${k}" class="${s.para<oy.esyaF(k)||s.esya[k]>98?'yok':''}"><em>${s.esya[k]?'Sende '+s.esya[k]:''}</em><img src="${simge(k,PSIM[k])}" alt=""><span class="fy">${P}${tl(oy.esyaF(k))}</span><b>${ESYA[k].ad}</b><small>${N[k]}</small></button>`).join('')}</div>`).join('');onarCiz()}
 if(bin=='isle'){const Y=I.classList.contains('yatik'),F=s.firin,L=oy.secenek(),nf=FIRIN.f[F.l+1],dolu=F.y.slice(0,oy.firGoz).filter(Boolean).length>=oy.firGoz;I.className='isle'+(Y?' yatik':'');
  I.innerHTML=`<div class="gozler">${Array.from({length:oy.firGoz},(_,i)=>{const f=F.y[i];return f?`<button data-g="${i}" class="${f.kal>0?'pis':'haz'}"><i style="--p:0"><img src="${simge('u'+f.t+f.id,q=>urun(q,f.t,f.id))}" alt=""></i><b>${f.t=='k'?MADEN[f.id].ad+' külçe':TARIF[f.id].ad}</b><span></span></button>`:`<div class="bosg"><i></i><b>Boş göz</b></div>`}).join('')}</div>
  <div class="tepsi">${L.length?L.slice(0,Y?2:Math.max(1,Math.min(5,Math.floor((mzE[1]-(nf?262:204))/70)))).map(q=>`<button data-f="${q.t}:${q.id}" class="${dolu?'yok':''}"><img src="${simge('u'+q.t+q.id,w=>urun(w,q.t,q.id))}" alt=""><span><b>${q.n} ${q.t=='k'?MADEN[q.id].ad.toLocaleLowerCase('tr')+' külçe':q.ad.toLocaleLowerCase('tr')}</b><small>${q.t=='k'?q.ham&&q.parca+' maden':Object.entries(TARIF[q.id].y).map(([c,a])=>a*q.n+' '+MADEN[c].ad.toLocaleLowerCase('tr')).join(', ')} · ${saat(q.sure)}</small></span><em><s>${tl(q.ham)}</s><b>${P}${tl(q.deger)}</b></em></button>`).join(''):'<p>Ambarında maden yok. Tek maden külçe olur, iki çeşidi birleşince takı.</p>'}</div>
  ${nf?`<button class="tak ${s.para<nf?'yok':''}" data-b="1">Büyüt: ${FIRIN.l[F.l+1].toLocaleLowerCase('tr')}<span>${P}${s.para<nf?tl(nf-s.para)+' eksik':tl(nf)}</span></button>`:''}`;firSaat()}
 if(sc)I.querySelector(sc)?.focus({preventScroll:true})}
const saat=t=>{t=Math.ceil(t);return(t/60|0)+':'+String(t%60).padStart(2,'0')};
function firSaat(){$('ic').querySelectorAll('[data-g]').forEach(b=>{const f=oy.s.firin.y[b.dataset.g];if(!f)return;const m=f.kal>0?saat(f.kal):P+tl(f.deger),e=b.querySelector('span');if(e._m!=m)e.innerHTML=e._m=m;b.querySelector('i').style.setProperty('--p',(1-f.kal/f.top)*360+'deg')})}
function onarCiz(){const b=$('onr');if(!b)return;const s=oy.s,t=oy.tamirF(),m=oy.v('govde');b.querySelector('b').textContent=!t?'Gövden sapasağlam':oy.onar?'Onarılıyor, dokun dursun':'Gövdeyi onar';b.querySelector('u').style.width=s.can/m*100+'%';b.querySelector('.fy').innerHTML=t?P+tl(t):`${Math.ceil(s.can)} can`;b.classList.toggle('yok',!!t&&s.para<1);b.classList.toggle('tam',!t)}
function ipYer(){const L=$('lift'),c=$('ser');if(!L||!L.clientWidth)return;const w=L.clientWidth,h=L.clientHeight;c.width=w*C.d;c.height=h*C.d;c.style.width=w+'px';c.style.height=h+'px';ipler=[...L.querySelectorAll('.etk')].map(e=>{const sag=e.offsetLeft>w/2;return{k:e.dataset.t,x:sag?e.offsetLeft+7:e.offsetLeft+e.offsetWidth-7,y:e.offsetTop+e.offsetHeight/2,sec:e.classList.contains('sec')}})}
// garajdaki büyük makine: seçtiğin parça üstünde denenir
function serCiz(dt){const c=$('ser');if(!c)return;const q=c.getContext('2d'),w=c.width/C.d,h=c.height/C.d,z=Math.min((w-186)/1.12,(h-30)/1.05,250),t=C.t;q.setTransform(C.d,0,0,C.d,0,0);q.clearRect(0,0,w,h);serZ=Math.max(0,serZ-dt*2.2);
 const cx=w/2+12,cy=h-20-z*.47;q.strokeStyle='#1b0d14';q.lineWidth=3;kapsul(q,cx-z*.62,h-20,z*1.24,9,3,'#ffcb3d');for(const d of[-.4,.4])kapsul(q,cx+d*z-6,h-12,12,14,2,'#8d98a5');
 q.save();q.translate(cx,cy-Math.sin(serZ*3.14)*z*.09);q.scale(z,z);makine(q,{...makineHal(oy),sv:{...oy.s.sv,[sekme]:sev},t,faz:t*(sekme=='matkap'?1.6:.1),yakit:oy.s.yakit/oy.v('depo'),can:oy.s.can/oy.v('govde'),ez:serZ>0?Math.sin(serZ*9)*.6:0,bak:1});q.restore();
 q.lineCap='round';for(const p of ipler){const[mx,my]=MK[p.k],x=cx+mx*z,y=cy+my*z,s=p.sec;q.strokeStyle='#1b0d14';q.lineWidth=s?5:3.5;const e=()=>{q.beginPath();q.moveTo(p.x,p.y);q.quadraticCurveTo((p.x+x)/2,Math.max(p.y,y)+(C.az?6:6+Math.sin(t*1.6+p.y)*2),x,y);q.stroke()};e();q.strokeStyle=s?'#ffcb3d':'#d9b98a';q.lineWidth=s?2.4:1.4;e();q.fillStyle=s?'#ffcb3d':'#d9b98a';q.strokeStyle='#1b0d14';q.lineWidth=2;daire(q,x,y,s?5:3.5);q.beginPath();q.arc(x,y,s?5:3.5,0,7);q.stroke();if(s&&sev>oy.s.sv[p.k]&&!C.az){q.strokeStyle='#ffcb3d';q.globalAlpha=1-kesir(t);q.beginPath();q.arc(x,y,6+kesir(t)*20,0,7);q.stroke();q.globalAlpha=1}}q.lineCap='butt'}
$('ic').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||!bin)return;Ses.baslat();const d=b.dataset;
 if(d.t){sekme=d.t;sev=Math.min(son_(sekme),oy.s.sv[sekme]+1);Ses.tik();binaCiz()}
 else if(d.c){sev=+d.c;Ses.tik();binaCiz()}
 else if(d.s){if(oy.al(sekme,+d.s)){Ses.vida();KS.kivil=.7;serZ=1;titre(30);sev=Math.min(son_(sekme),oy.s.sv[sekme]+1);binaCiz();$('ser').classList.add('parla');kaydet()}else salla(b)}
 else if(b.id=='onr'){if(oy.onar)oy.onar=false;else if(oy.tamirF()&&oy.s.para>0)oy.onar=true;else salla(b);onarCiz()}
 else if(d.g){const n=oy.firinAl(+d.g);if(n){Ses.kesif();Ses.para(9);KS.tepsi=.4;const a=b.getBoundingClientRect();yazi(bnX('isle'),-3.3,'+'+tl(n),'#ffe27a',1.7);paraBek=.3;binaCiz();kaydet()}else{ipucu('Pişmesini bekleme, sen kazarken de pişer.',2.5);salla(b)}}
 else if(d.f){const[t,id]=d.f.split(':');if(oy.firinKoy(t,t=='k'?id:+id)){Ses.tepsi();KS.tepsi=.9;titre(20);binaCiz();kaydet()}else{ipucu('Fırının gözleri dolu.',2);salla(b)}}
 else if(d.b){if(oy.firinBuyut()){Ses.vida();KS.tepsi=.9;titre(30);binaCiz();kaydet()}else salla(b)}
 else if(d.e){if(oy.esyaAl(d.e)){KS.cevir=1.2;ucur(b.querySelector('img'));Ses.dusur();binaCiz();kaydet()}else salla(b)}});
const salla=b=>{Ses.hayir();b.animate?.([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:90,iterations:3})};
// alınan eşya raftan makineye uçar
function ucur(im){const a=im.getBoundingClientRect(),k=im.cloneNode(),x=(oy.px-C.ox+.5)*C.B,y=(oy.py-C.oy+.3)*C.B;Object.assign(k.style,{position:'fixed',left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',zIndex:9,pointerEvents:'none'});document.body.append(k);const an=k.animate?.([{transform:'none'},{transform:`translate(${(x-a.left-a.width/2)*.5}px,${y-a.top-a.height/2-70}px) scale(1.2) rotate(140deg)`,offset:.6},{transform:`translate(${x-a.left-a.width/2}px,${y-a.top-a.height/2}px) scale(.3) rotate(300deg)`}],{duration:520,easing:'ease-in'});if(an)an.onfinish=()=>k.remove();else k.remove()}
// kumbara: madenler makineden ağzına uçar, sonra paralar kasana gelir
function satisGoster(e){const N=e.L.reduce((t,l)=>t+l.n,0),L=[],m=Math.min(20,N);for(const l of e.L)for(let i=Math.max(1,Math.round(l.n/N*m));i--;)L.push(l.c);const b=BINA.find(q=>q.k=='alim'),ar=Math.min(.09,1.2/L.length),pr=$('para').getBoundingClientRect();
 L.forEach((c,i)=>KS.ucan.push({c,x0:oy.px+.4,y0:oy.py,x1:b.x-.6,y1:-.95,s:.42,t:-i*ar,son:()=>{KS.agiz=Math.max(KS.agiz,.22);Ses.para(i,.7);if(i==L.length-1){KS.satis=.9;Ses.kesif();yazi(b.x,-3.4,'+'+tl(e.top),'#ffe27a',1.9)}}}));
 paraBek=L.length*ar+.85;for(let i=0;i<8;i++)KS.ucan.push({para:1,ekran:1,x0:b.x+1.6,y0:-.95,x1:pr.left-14,y1:pr.top+12,s:.5,t:-(L.length*ar+.42+i*.055)})}
// ne işe yaradığı, ilk uğrayışta tek cümleyle söylenir
let akT=0,firT=0;
function dukkanBak(dt){const s=oy.s;if(bin=='isle'&&(firT-=dt)<=0){firT=.25;firSaat()}
 if(oy.akis){akT-=dt;if(akT<=0){akT=.085;Ses.dok(s.yakit/oy.v('depo'))}}
 if(bin=='market'&&oy.onar){onarCiz();if(Math.random()<.5)sac(oy.px+.5+(Math.random()-.5)*.7,oy.py+.4,1,['#ffe27a','#fff','#7fe0cd'],4,.06,12);akT-=dt;if(akT<=0){akT=.13;Ses.cekic()}}}
// ---- yazılar
let ipT=0,telT=0;function ipucu(m,sn=4){$('ipucu').textContent=m;$('ipucu').hidden=false;ipT=sn}function ders(k,m,sn){const d=oy.s.ders;if(d[k])return;d[k]=1;ipucu(m,sn)}
const titre=p=>{try{navigator.vibrate?.(p)}catch(e){}};
function telsiz(e){const K=$('telsiz'),q=K.firstElementChild.getContext('2d');q.setTransform(108,0,0,108,0,0);q.clearRect(0,0,1,1);(e.kim=='d'?dayi:madenci)(q);K.lastElementChild.textContent=e.s;if(e.p){const b=document.createElement('b');b.textContent='+'+tl(e.p)+' para';K.lastElementChild.append(b)}K.hidden=false;telT=6.5;Ses.telsiz()}
function olaylar(){const L=oy.ol;oy.ol=[];for(const e of L){const s=oy.s,k=katOf(Math.max(1,oy.py)),R=RENK[k];
 if(e.ad=='kir'){sac(e.x+.5,e.y+.5,isMaden(e.c)?6:9,[R[0],R[1],R[2]],4.5,.1);Ses.kir(k);C.sars=Math.max(C.sars,.2)}
 else if(e.ad=='maden'){sac(e.x+.5,e.y+.5,7,MRENK[e.c],3.5,.07,2,1);yazi(e.x,e.y,MADEN[e.c].ad,MRENK[e.c][1]);Ses.maden(HAM.indexOf(e.c));titre(12);if(oy.adet>=oy.v('ambar'))ipucu('Ambar doldu. Yüzeye uçup sat ya da fırına ver.',2.6)}
 else if(e.ad=='dolu'){Ses.hayir();yazi(e.x,e.y,'Yer yok!','#ff9a8a')}
 else if(e.ad=='hazine'){Ses.kesif();Ses.para(12,1.5);sac(e.x+.5,e.y+.5,30,['#ffcb3d','#fff'],6,.1,4,1);yazi(e.x,e.y,'+'+tl(HAZINE[e.c].d),'#ffcb3d',1.6);ipucu(HAZINE[e.c].ad+' buldun!',3)}
 else if(e.ad=='sert'){if(e.c!='G')continue;Ses.hayir();ders('kaya','Bu kaya kazılmaz. Etrafından dolan ya da patlat.',3.5)}
 else if(e.ad=='lav'){Ses.lav();sac(e.x+.5,e.y+.5,22,['#ff6233','#ffb02e'],5,.1)}
 else if(e.ad=='gaz'){Ses.gaz();C.sars=1;sac(e.x+.5,e.y+.5,40,['#cdf25a','#ffcb3d','#fff'],8,.13,3);sac(e.x+.5,e.y+.5,10,'#b9d86a',3,.3,-1,2);yazi(e.x,e.y,'Gaz!','#cdf25a',1.4)}
 else if(e.ad=='hasar'){if(e.ned=='dev'){C.hv=.15;C.sars=Math.max(C.sars,.25)}else{C.hv=.35;C.sars=Math.max(C.sars,Math.min(1.1,.4+e.n/25));titre(50);yazi(e.x,e.y-.7,'-'+Math.max(1,Math.round(e.n)),'#ff8a7a',1.2);if(e.ned=='dusme'){C.ezv=17;Ses.nota(80,.25,.4,'sine',0,.5);ders('dusme','Hızlı düşmek gövdeyi ezer. Yukarı uçarak yavaşla.',4)}if(e.ned=='ates')Ses.lav()}}
 else if(e.ad=='kon'){C.ezv=9;Ses.nota(95,.1,.12,'sine',0,.6)}
 else if(e.ad=='deprem'){Ses.gaz();Ses.hisir(1.6,.5,300,0,60);C.sars=1.7;titre([80,40,80,40,80]);C.fa=null;ipucu('Deprem! Tünellerin duruyor, aralarına yeni madenler geldi.',4)}
 else if(e.ad=='telsiz')telsiz(e);
 else if(e.ad=='bina')binaAc(e.k);
 else if(e.ad=='binaCik'){KS.kayitli=0;if(bin)kapaBina()}
 else if(e.ad=='televizyon')reklamAc();
 else if(e.ad=='firinHazir'){Ses.pisti();if(bin=='isle')binaCiz();else ipucu('Fırındaki hazır!',2.5)}
 else if(e.ad=='hedef'){const h=HEDEF[e.i];Ses.seviye();ipucu(e.kat>=0?`${KATAD[e.kat]} tamam! Satışların kalıcı %1 arttı.`:`Hedef tamam: ${h.ad}. +${tl(e.p)} para`,4)}
 else if(e.ad=='seviye'){Ses.seviye();sac(s.px+.5,s.py+.4,18,['#ffcb3d','#fff','#7fe0cd'],5,.08,3,1);yazi(s.px,s.py-1.1,'Seviye '+e.n,'#ffe27a',1.5);if(e.u)ipucu(e.u+'.',4)}
 else if(e.ad=='satis'){satisGoster(e);kaydet()}
 else if(e.ad=='kayit'){if(e.ok){KS.muhur=1;KS.kayitli=1;istasyon();Ses.muhur()}else ipucu('Kaydedilmedi: ne paran ne yakıtın var. Mola ekranından son kayda dön.',5)}
 else if(e.ad=='pompaBitti'){if(e.dolu){Ses.al();yazi(e.x??oy.px,oy.py-.8,'Dolu!','#ffe27a',1.2)}kaydet()}
 else if(e.ad=='onarBitti'){onarCiz();binaCiz();Ses.al();kaydet()}
 else if(e.ad=='gazUyari')gazAc(e);
 else if(e.ad=='enkaz'){Ses.kesif();sac(e.x+.5,e.y+.5,24,['#ffcb3d','#fff'],5,.09,4,1);ipucu(e.n?`Enkazından ${e.n} parça aldın.${e.kaldi?' Kalanı için yer aç.':''}`:'Enkaz burada ama ambarında yer yok.',3.5)}
 else if(e.ad=='kullandi'){if(['dinamit','buyuk','yildiz'].includes(e.k)){const b=e.k!='dinamit';Ses.patla();C.sars=b?1.6:1.1;titre([60,30,60]);sac(e.x+.5,e.y+.5,b?90:50,['#ff6233','#ffcb3d','#fff',R[0],R[2]],b?14:9,.15,6);sac(e.x+.5,e.y+.5,12,'#cfc6cc',4,.35,-1,2)}else if(e.k=='isin'||e.k=='aktar'){Ses.sonar();Ses.kesif();C.kx=e.x;C.ky=e.y;sac(e.x+.5,e.y+.5,40,['#b99bff','#fff'],6,.1,0,1)}else{Ses.al();yazi(e.x,e.y-.6,'+'+Math.round(Math.max(e.k=='yedek'?25:30,oy.v(e.k=='yedek'?'depo':'govde')*.25))+(e.k=='yedek'?' litre':' can'),'#8dffb0',1.3)}}
 else if(e.ad=='devGeldi'){Ses.patla();Ses.kat();C.sars=1.6;C.fa=null;if(e.tip==2)ipucu(['','Yerin kalbi uyandı!','Kabuğu çatladı, şimdi lazer de atıyor.','Yerden dalgalar yolluyor. Uçarak kaç!'][e.faz],4);else telsiz({kim:'d',s:e.faz==1?'Hoş geldin evlat. Kimse geri dönmedi, sen de dönmeyeceksin!':'Demek öyle! Şimdi gerçek halimi gör!',p:0});ders('dev','Yanına sokul, patlayıcı kullan ve kaç!',4)}
 else if(e.ad=='devVuruldu'){C.dv=.12;if(e.n>5){sac(e.x+.5,e.y+.5,20,['#ffcb3d','#ff6233'],7);yazi(e.x,e.y-1.4,'-'+Math.round(e.n),'#ffe27a',1.3)}else if(Math.random()<.3)sac(e.x+.5,e.y+.5,2,'#ffcb3d',6,.07)}
 else if(e.ad=='ates')Ses.hisir(.35,.3,1800,0,300);
 else if(e.ad=='dalga'){Ses.gaz();C.sars=Math.max(C.sars,.7)}
 else if(e.ad=='kapi'){Ses.patla();setTimeout(()=>Ses.kesif(),600);C.sars=2;C.fa=null;sac(e.x+.5,e.y+.5,150,['#ff6233','#ffcb3d','#fff'],14,.2,5);telsiz({kim:'d',s:'Tamam, yeter! Aşağıdaki uyanmasın diye kapıyı tutuyordum. Artık sen düşün.',p:1000000});telT=9;kaydet()}
 else if(e.ad=='yendi'){Ses.patla();setTimeout(()=>Ses.kesif(),600);C.sars=2;sac(e.x+.5,e.y+.5,150,['#ff4a9a','#ffcb3d','#fff'],14,.2,5);kaydet();setTimeout(sonAc,2200)}
 else if(e.ad=='patladi'){Ses.patla();C.sars=1.6;titre([90,40,160]);sac(e.x+.5,e.y+.5,80,['#ff6233','#ffcb3d','#fff','#5a4a52'],11,.16,8);sac(e.x+.5,e.y+.5,18,'#8a7a80',4,.4,-1,2);s.ned=e.ned;kaydet();telT=0;setTimeout(()=>{if(oy.s==s)bittiAc(e.ned)},1500)}}}
// ---- göstergeler
let paraG=oy.s.para,paraBek=0,alT=0,esAn='x';
function hud(dt){const s=oy.s,gz=!$('acilis').hidden;$('hud').hidden=!!gz;$('alt').hidden=!!(gz||bin);if((paraBek-=dt)<=0)paraG+=(s.para-paraG)*Math.min(1,dt*8);if(Math.abs(s.para-paraG)<1)paraG=s.para;
 const cy=s.can/oy.v('govde'),yy=s.yakit/oy.v('depo'),gerek=oy.donus,yaz_=s.yakit<Math.max(gerek*1.08,oy.v('depo')*.1)&&s.py>0;$('sicak').style.opacity=gz?0:Math.max(cy<.35?.55*(1-cy/.35):0,yaz_?.35:0)*(.8+(C.az?0:Math.sin(C.t*7)*.2));if(gz)return;
 $('para').textContent=tl(paraG);const y=Math.round(s.py*METRE),bz=s.py>=464&&s.py<470||s.py>=ODA_Y-1&&s.py<ODA_A&&!s.yendi||s.py>=KALP_Y-1&&!s.kalp,m=`${bz?10000+Math.floor(C.t*9)*7919%89999+' m':y>0?tl(y)+' m':y<0?'Havada':'Yüzey'} <span>${oy.derece()}°</span>`;if($('yer')._m!=m)$('yer').innerHTML=$('yer')._m=m;
 $('yak').firstElementChild.style.width=yy*100+'%';$('yak').lastElementChild.textContent=`Yakıt ${s.yakit<10?s.yakit.toFixed(1).replace('.',','):Math.round(s.yakit)}`;$('can').firstElementChild.style.width=cy*100+'%';$('can').lastElementChild.textContent=`Can ${Math.ceil(s.can)}`;$('yak').classList.toggle('az',yaz_);$('yak').classList.toggle('orta',!yaz_&&s.py>0&&s.yakit<gerek*1.45);const cz=$('yak').children[1];cz.style.display=s.py>1?'block':'none';cz.style.left=Math.min(97,gerek/oy.v('depo')*100)+'%';const T=$('teh'),isY=ISI_Y[s.sv.sogutucu],sck=s.py>isY-14&&s.py>1,tg=s.py>=GAZ_Y-26&&!s.dev;T.hidden=!tg&&!sck;if(sck){const m=oy.sicak?'Çok sıcak, gövden eriyor! Yukarı çık':`Radyatörün ${tl(isY*METRE)} m’ye kadar dayanır`;if(T.textContent!=m)T.textContent=m;T.classList.toggle('ol',!!oy.sicak)}else if(tg){const q=oy.gazTehlike(),m=q.ol?`Gaz ${q.n} götürür, dayanamazsın`:`Gaz cebi ${q.n} can götürür`;if(T.textContent!=m)T.textContent=m;T.classList.toggle('ol',q.ol)}$('can').classList.toggle('az',cy<.3);
 if((yaz_||cy<.2&&s.py>0)&&!dur&&s.mod=='oyun'){alT-=dt;if(alT<=0){Ses.alarm(yy<.08||cy<.1);alT=yy<.08?.5:1.1;if(yaz_)ders('yakit','Yakıt azaldı. Yüzeye uç, yoksa patlarsın!',4)}}
 const n=oy.adet,d=oy.v('ambar'),q=`Ambar ${n}/${d}`;if($('yukB').textContent!=q)$('yukB').textContent=q;$('yukB').classList.toggle('dolu',n>=d);const df='Defter '+s.sev;if($('defB').textContent!=df)$('defB').textContent=df;
 const kt=katOf(Math.max(1,s.py));if(kt&&!s.ders['kat'+kt]&&s.mod=='oyun'){s.ders['kat'+kt]=1;Ses.kat();ipucu(`${kt+1}. kat: ${KATAD[kt]}`,3.2)}
 const a=Object.values(s.esya).join();if(a!=esAn){esAn=a;$('esya').innerHTML=Object.keys(ESYA).filter(k=>s.esya[k]).map(k=>`<button data-k="${k}" aria-label="${ESYA[k].ad}"><img src="${simge(k,PSIM[k])}" alt="">${k=='aktar'?'Eve':ESYA[k].k}<i>${s.esya[k]}</i></button>`).join('')}}
// enkaz ekran dışındaysa kenarda yönünü ve uzaklığını gösteren ok
function okCiz(g){const e=oy.s.enkaz;if(!e||oy.s.mod!='oyun'||bin||!$('acilis').hidden)return;const x=(e.x-C.ox+.5)*C.B,y=(e.y-C.oy+.5)*C.B;if(x>0&&x<C.w&&y>0&&y<C.h)return;const a=Math.atan2(y-C.h/2,x-C.w/2),px=Math.max(34,Math.min(C.w-34,x)),py=Math.max(170,Math.min(C.h-120,y));g.save();g.translate(px,py);g.fillStyle='#2c1520';g.strokeStyle='#ffcb3d';g.lineWidth=2.5;daire(g,0,0,20);g.beginPath();g.arc(0,0,20,0,7);g.stroke();enkazCiz(g,-13,-13,26,.99);g.fillStyle='#ffcb3d';g.save();g.rotate(a);yol(g,[[24,-7],[33,0],[24,7]]);g.fill();g.restore();g.font="800 13px Nunito,sans-serif";g.textAlign='center';g.lineWidth=4;g.strokeStyle='#1b0d14';const m=tl(Math.hypot(e.x-oy.px,e.y-oy.py)*METRE)+' m';g.strokeText(m,0,38);g.fillStyle='#fff';g.fillText(m,0,38);g.restore()}
// ---- döngü
let son=0,kayS=0;function dongu(z){const dt=Math.min(.05,(z-son)/1000||0);son=z;const s=oy.s,oyn=oynar();
 if(oyn){const v=giris();const n=dt>.02?2:1;for(let i=0;i<n&&oy.s.mod=='oyun';i++)oy.adim(dt/n,v);if((v.x||v.y)&&ipT>50)ipT=.8;if((kayS+=dt)>6){kayS=0;if(s.mod=='oyun')kaydet()}}
 olaylar();dukkanBak(dur?0:dt);Ses.motor(oyn&&oy.kaz,oyn&&oy.ucus,0,katOf(Math.max(1,oy.py)));Ses.ortam(katOf(Math.max(1,oy.py)),oyn&&oy.py>1,s.py/4);
 if(oyn&&oy.kaz&&Math.random()<.5){const R=RENK[katOf(oy.kaz.y)];sac(oy.px+.5+DX[oy.yon]*.5,oy.py+.5+DY[oy.yon]*.5,1,[R[0],R[2]],4,.07)}
 if(!dur){if(telT>0)telT-=dt;$('telsiz').hidden=telT<=0;if(ipT>0&&(ipT-=dt)<=0)$('ipucu').hidden=true}
 const kl=!!dok;$('kol').hidden=!kl;if(kl){const dx=dok.x-dok.x0,dy=dok.y-dok.y0,q=Math.min(1,KOL/(Math.hypot(dx,dy)||1));$('kol').style.left=dok.x0+'px';$('kol').style.top=dok.y0+'px';$('kol').firstElementChild.style.transform=`translate(${dx*q}px,${dy*q}px)`}
 us.panel=!!bin;us.dev=!$('acilis').hidden;ciz(g,oy,dur?0:dt,us);if(!$('dukkan').hidden){mahzenYer();if(bin=='garaj')serCiz(dt)}okCiz(g);hud(dt);istCiz();requestAnimationFrame(dongu)}
addEventListener('resize',()=>{boyut(tv);if(bin){mzE=[0,0];mahzenYer();binaCiz()}});document.addEventListener('visibilitychange',()=>{if(document.hidden){kaydet();if(oynar())molaAc();Ses.ac?.suspend()}else Ses.ac?.resume()});addEventListener('pagehide',kaydet);
boyut(tv);C.ky=oy.py;C.kx=C.mx=oy.px;if(oy.s.mod=='bitti')bittiAc(oy.s.ned);else if(oy.s.mod=='son')sonAc();else if(!oy.s.derin)$('acilis').hidden=false;else if(oy.py>.5)molaAc();
window.__o=()=>oy;window.__k=()=>[C.ox,C.oy,C.B];requestAnimationFrame(dongu);document.fonts?.ready.then(()=>C.on.clear());
