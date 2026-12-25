// Arayüz: giriş, döngü, binalar, kayıt
const $=i=>document.getElementById(i),tv=$('tv'),g=tv.getContext('2d'),ANAH='kizgin-kostebek-2';
const tl=n=>Math.floor(n).toLocaleString('tr-TR'),P='<i class="para"></i>';
const paket=s=>JSON.stringify({...s,H:s.H.join(''),G:s.G.join('')}),ac_=t=>{const s=JSON.parse(t);if(!s||s.v!=2&&s.v!=3)return null;if(s.v==2)return Object.assign(yeniKayit(),{para:Math.floor(s.para+Object.entries(s.yuk).reduce((t,[c,n])=>t+MADEN[c].d*n,0)),sv:s.sv,esya:s.esya,yakit:PARCA.depo.v[s.sv.depo],can:PARCA.govde.v[s.sv.govde],ders:s.ders}); // eski harita sığmaz, makine ve para taşınır
s.H=s.H.split('');s.G=Array.from(s.G,Number);return s.H.length==EN*BOY?s:null};
const oku=k=>{try{return localStorage.getItem(ANAH+k)}catch(e){return null}},yaz=(k,v)=>{try{v==null?localStorage.removeItem(ANAH+k):localStorage.setItem(ANAH+k,v)}catch(e){}};
let sonKayit=null;const yukle=k=>{try{return ac_(k=='-kayit'?oku(k)||sonKayit:oku(k))}catch(e){return null}};
const kaydet=()=>yaz('',paket(oy.s));                  // sayfa kapanırsa kaldığın yer
const istasyon=()=>{sonKayit=paket(oy.s);yaz('-kayit',sonKayit)}; // patlayınca dönülen kayıt
let taze=false,oy=new Oyun(yukle('')||(taze=true,yeniKayit())),us={panel:false,kay:0,genis:false},dur=false,bin=null,sekme='matkap';
if(taze||!oku('-kayit'))istasyon();Ses.kapali=oku('-ses')=='0';let tusMod=oku('-tus')=='1';
// ---- giriş
const BAS=210;let dok=null,tusV=null,tusP=-1;const tus=new Set(),TUS={ArrowUp:1,KeyW:1,ArrowRight:2,KeyD:2,ArrowDown:3,KeyS:3,ArrowLeft:4,KeyA:4},SIFIR={x:0,y:0};
const bos=()=>{tus.clear();dok=null;tusV=null;tusCiz()};
// yön: yanlara çapraz uçulur; kazmak için parmak belirgin biçimde aşağıda olmalı
function vek(dx,dy){const u=Math.hypot(dx,dy)||1,a=dx/u,b=dy/u;return b>.72?{x:0,y:1}:{x:Math.abs(a)>.38?Math.sign(a):0,y:b<-.38?-1:0}}
function giris(){if(tus.size)return{x:(tus.has(2)?1:0)-(tus.has(4)?1:0),y:tus.has(1)?-1:tus.has(3)?1:0};if(tusV)return tusV;if(!dok||!C.X)return SIFIR;if(dok.kol){const dx=dok.x-dok.x0,dy=dok.y-dok.y0;return Math.hypot(dx,dy)<11?SIFIR:vek(dx,dy)}
 if(performance.now()-dok.z<BAS)return SIFIR;const dx=dok.x-(C.X(oy.px)+C.B/2),dy=dok.y-(C.Y(oy.py)+C.B/2);return Math.hypot(dx,dy)<C.B*.5?SIFIR:vek(dx,dy)}
const oynar=()=>oy.s.mod=='oyun'&&!dur&&!bin&&$('acilis').hidden,EK={KeyF:'yedek',KeyR:'tamir',KeyX:'dinamit',KeyC:'buyuk',KeyQ:'isin',KeyM:'aktar'};
addEventListener('keydown',e=>{Ses.baslat();const y=TUS[e.code];if(y&&oynar()){e.preventDefault();tus.add(y);return}if(e.repeat||e.target.tagName=='BUTTON'&&(e.code=='Space'||e.code=='Enter'))return;
 if(e.code=='Escape'||e.code=='KeyP'){bin?kapaBina():$('mola').click()}else if(EK[e.code]&&oynar())kullan(EK[e.code]);else if(e.code=='Space'||e.code=='KeyE'){e.preventDefault();if(!$('acilis').hidden)$('basla').click();else if(bin)kapaBina()}});
addEventListener('keyup',e=>tus.delete(TUS[e.code]));addEventListener('blur',bos);
tv.addEventListener('pointerdown',e=>{Ses.baslat();if(!oynar()||dok)return;try{tv.setPointerCapture(e.pointerId)}catch(_){}dok={id:e.pointerId,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,fare:e.pointerType=='mouse',kol:e.pointerType!='mouse',surt:false,z:performance.now()}});
tv.addEventListener('pointermove',e=>{if(!dok||e.pointerId!=dok.id)return;dok.x=e.clientX;dok.y=e.clientY;if(!dok.fare){const dx=dok.x-dok.x0,dy=dok.y-dok.y0,u=Math.hypot(dx,dy);if(u>12)dok.surt=true;if(u>40){dok.x0=dok.x-dx/u*40;dok.y0=dok.y-dy/u*40}}});
for(const a of['pointerup','pointercancel'])tv.addEventListener(a,e=>{if(!dok||e.pointerId!=dok.id)return;const d=dok;dok=null;if(a=='pointerup'&&!d.surt&&oynar()&&performance.now()-d.z<BAS+60&&C.X)dokun(d.x,d.y)});
tv.addEventListener('contextmenu',e=>e.preventDefault());
// dokunulan hücre; parmak kalın olduğu için hemen yanındaki madene ya da binaya yapışır
function dokun(px,py){const fx=px/C.B+C.ox-.5,fy=py/C.B+C.oy-.5;let x=Math.round(fx),y=Math.round(fy),en=.95;
 if(fy<1.1){const b=BINA.find(b=>Math.abs(b.x-fx)<1.7&&fy>-3.4);if(b){x=b.x;y=0;if(oy.bina==b.k)oy.bina=null}else if(fy>-1)y=0}
 else{const deg=(a,b)=>oy.gor(a,b)&&(isMaden(oy.c(a,b))||HAZINE[oy.c(a,b)]);if(!deg(x,y))for(let b=y-1;b<=y+1;b++)for(let a=x-1;a<=x+1;a++){const d=Math.hypot(a-fx,b-fy);if(d<en&&deg(a,b)){en=d;x=a;y=b}}}
 if(oy.git(x,y)){Ses.tik();titre(8)}}
const T=$('tuslar'),tusCiz=()=>{for(const b of T.children){const y=+b.dataset.y,v=tusV;b.classList.toggle('b',!!v&&(y==1&&v.y<0||y==3&&v.y>0||y==2&&v.x>0||y==4&&v.x<0))}},tusOku=e=>{const r=T.getBoundingClientRect(),dx=e.clientX-r.left-96,dy=e.clientY-r.top-96;tusV=Math.hypot(dx,dy)<16?SIFIR:vek(dx,dy);tusCiz()};
T.addEventListener('pointerdown',e=>{Ses.baslat();e.preventDefault();if(!oynar())return;try{T.setPointerCapture(e.pointerId)}catch(_){}tusP=e.pointerId;tusOku(e)});T.addEventListener('pointermove',e=>{if(e.pointerId==tusP)tusOku(e)});for(const a of['pointerup','pointercancel'])T.addEventListener(a,e=>{if(e.pointerId==tusP){tusP=-1;tusV=null;tusCiz()}});T.addEventListener('contextmenu',e=>e.preventDefault());
// ---- düğmeler
const tikla=(i,f)=>$(i).addEventListener('click',e=>{Ses.baslat();f(e)});
tikla('yukB',()=>{if(oynar())yukAc()});tikla('mola',()=>{if(oy.s.mod=='oyun'&&!bin)dur&&!$('perde').hidden?kapat():molaAc()});tikla('cik',kapaBina);tikla('basla',()=>{$('acilis').hidden=true;Ses.al();ipucu('Bir madene ya da gitmek istediğin yere dokun. Makine kendisi gider.',99)});
function kullan(k){if(!oy.kullan(k)&&oy.s.esya[k]){Ses.hayir();ipucu(k=='yedek'?'Depo zaten dolu.':k=='tamir'?'Gövde zaten sağlam.':'Bunu yerin altında kullan.',2)}}
$('esya').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&oynar())kullan(b.dataset.k)});
function sesDegis(){Ses.sustur(!Ses.kapali);yaz('-ses',Ses.kapali?'0':'1')}
// ---- perde
function perde(h){$('kart').innerHTML=h;$('perde').hidden=false;$('perde').scrollTop=0;dur=true;bos();$('kart').querySelector('button')?.focus({preventScroll:true})}
function kapat(){$('perde').hidden=true;dur=false}
function degis(s){oy=new Oyun(s);C.kx=s.px;C.ky=s.py;C.par=[];C.yaz=[];paraG=s.para;esAn='x';telT=0;$('ipucu').hidden=true;kapat();kapaBina();kaydet()}
function yeniOyun(){degis(yeniKayit());istasyon();$('acilis').hidden=false}
function molaAc(){perde(`<h2>Mola</h2><p>Puan ${tl(oy.s.puan)}. En derin ${tl(oy.s.derin*METRE)} m.</p><div class="sira"><button class="bas" id="dv">Devam</button><button id="sd">Ses: ${Ses.kapali?'kapalı':'açık'}</button><button id="km">Yön tuşları: ${tusMod?'açık':'kapalı'}</button><button id="ky">Son kayda dön</button><button id="bs">Yeni oyun</button></div><p style="margin:20px 0 0;font-size:15px;color:var(--s)">Dokun: oraya git. Sürükle: elle sür, yukarı uçar, aşağı kazar. Yukarı doğru kazılmaz. Klavyede oklar ya da WASD. Eşyalar: F, R, X, C, Q, M.</p>`);
 $('dv').onclick=kapat;$('sd').onclick=()=>{sesDegis();molaAc()};$('km').onclick=()=>{tusMod=!tusMod;yaz('-tus',tusMod?'1':'0');molaAc()};let n=0,m=0;$('ky').onclick=()=>{if(!m++){$('ky').textContent='Kayıttan sonrası silinir. Emin misin?';return}degis(yukle('-kayit')||yeniKayit())};$('bs').onclick=()=>{if(!n++){$('bs').textContent='Kaydın silinir. Emin misin?';return}yeniOyun()}}
const ozet=()=>{const s=oy.s,r=Math.max(+oku('-rekor')||0,s.puan);yaz('-rekor',r);return`<p>Puan ${tl(s.puan)}${r<=s.puan&&r>0?', en iyin bu':', en iyin '+tl(r)}. En derin ${tl(s.derin*METRE)} m.</p>`};
const NEDEN={yakit:'Yakıtın bitti, motor sustu.',dusme:'Çok hızlı düştün.',lav:'Lav gövdeyi eritti.',gaz:'Gaz cebi patladı.',dev:'Fazla yaklaştın.',ates:'Enerji topu gövdeyi deldi.',lazer:'Lazer gövdeyi deldi.',kol:'Dayı makineni ezdi.'};
function bittiAc(ned){perde(`<h2>Makine patladı</h2><p>${NEDEN[ned]||'Gövde dayanamadı.'}</p>${ozet()}<div class="sira"><button class="bas" id="ky">Son kayda dön</button><button id="bs">Yeni oyun</button></div>`);let n=0;$('ky').onclick=()=>degis(yukle('-kayit')||yeniKayit());$('bs').onclick=()=>{if(!n++){$('bs').textContent='Kaydın silinir. Emin misin?';return}yeniOyun()}}
function sonAc(){const n=oy.s.tur+1;perde(`<h2>Kazandın!</h2><p>Dayı yıllarca madencileri aşağı yollamış, dipteki deve dönüşüp hepsini korkutmuş. Artık bitti. Ödülün ${tl(ODUL)} para!</p>${ozet()}<p>${n}. turda sıfırdan başlarsın ama puanın kalır. Madenler ucuzlar, puanlar katlanır, Dayı güçlenir.</p><div class="sira"><button class="bas" id="dv">${n}. tura başla</button><button id="bs">Yeni oyun</button></div>`);$('dv').onclick=()=>{degis(yeniTur(oy.s));istasyon()};let m=0;$('bs').onclick=()=>{if(!m++){$('bs').textContent='Kaydın silinir. Emin misin?';return}yeniOyun()}}
function yukAc(){const L=Object.entries(oy.s.yuk).filter(q=>q[1]).sort();perde(`<h2>Ambar</h2><p>${oy.adet} / ${oy.v('ambar')} parça, ${oy.kg} kg. Yük arttıkça makine ağırlaşır.</p><div style="display:grid;gap:7px">${L.map(([c,n])=>`<div class="sat"><img src="${simge(c)}" alt=""><div><h3>${MADEN[c].ad}</h3><small>${n} parça</small></div><span class="f">${P}${tl(oy.deger(c)*n)}</span></div>`).join('')||'<p>Bomboş.</p>'}</div><div class="sira"><button class="bas" id="dv">Kapat</button></div>`);$('dv').onclick=kapat}
// ---- binalar
let fis=null;
function binaAc(k){bin=k;bos();fis=null;if(k=='alim'){const q=oy.sat();fis=q.L.length?q:null}if(k=='kayit'&&!oy.caresiz)istasyon();$('dukkan').hidden=false;binaCiz();if(k!='kayit')kaydet()}
function kapaBina(){if(bin&&bin!='kayit')oy.dukkandanCik();bin=null;$('dukkan').hidden=true}
function binaCiz(yeni){const s=oy.s,I=$('ic'),kay=I.scrollTop;$('ust').firstElementChild.textContent={yakit:'Yakıt istasyonu',alim:'Maden alımı',garaj:'Garaj',market:'Market',kayit:'Kayıt istasyonu'}[bin];$('kasa').textContent=tl(s.para);
 if(bin=='yakit'){const b=oy.yakitF();I.innerHTML=`<div class="bar" style="height:40px;border-radius:20px;background:var(--z2);flex:none"><b style="width:${s.yakit/oy.v('depo')*100}%;border-radius:16px"></b><span style="line-height:40px;font-size:17px">${s.yakit.toFixed(1).replace('.',',')} / ${oy.v('depo')} litre</span></div>`+(b<=0?'<p style="text-align:center;padding:12px">Depo ağzına kadar dolu.</p>':[[b,'Depoyu doldur'],...[5,10,25,50].filter(l=>l<b).map(l=>[l,l+' litre'])].map(([l,a],i)=>`<button class="sat ${s.para>=l||!i&&s.para>0?'olur':''}" data-l="${l}"><img src="${simge('depo',PSIM.depo)}" alt=""><div><h3>${a}</h3>${!i&&s.para<b&&s.para>0?'<small>Paran yettiği kadar</small>':''}</div><span class="f">${P}${tl(Math.min(l,!i&&s.para>0?s.para:l))}</span></button>`).join(''))}
 if(bin=='alim'){I.innerHTML=fis?`<div id="fis">Satıldı<div class="f">${P}<span>0</span></div></div>`:'<p style="padding:14px 4px">Satacak madenin yok. Doldur gel!</p>';if(fis&&!fis.b)say(fis);else if(fis){$('fis').querySelector('span').textContent=tl(fis.top);I.insertAdjacentHTML('beforeend',fis.L.map(satir).join(''))}}
 if(bin=='garaj'){const G=PARCA[sekme],l=s.sv[sekme];I.innerHTML=`<div class="tur">${Object.keys(PARCA).map(k=>`<button data-t="${k}" class="${k==sekme?'sec':''}"><img src="${simge(k,PSIM[k])}" alt="">${k=='depo'?'Depo':k=='sogutucu'?'Soğutma':PARCA[k].ad}</button>`).join('')}</div><p style="padding:2px 4px;color:var(--s)">${G.ne}.</p>`+G.l.map((ad,i)=>i<l?'':`<button class="sat ${i==l?'var':s.para>=oy.fiyat(sekme,i)?'olur':''}" data-s="${i}" ${i==l?'disabled':''}><img src="${simge(sekme,PSIM[sekme])}" alt=""><div><h3>${ad}</h3><small>${G.v[i]} ${G.b}</small></div><span class="f">${i==l?'Takılı':P+tl(oy.fiyat(sekme,i))}</span></button>`).join('')}
 if(bin=='market'){const t=oy.tamirF();I.innerHTML=(t?[[t,'Tamamen onar'],...[50,100,200,500].filter(l=>l<t).map(l=>[l,tl(l)+' paralık onar'])]:[[0,'Gövdeyi onar']]).map(([l,a],i)=>`<button class="sat ${t&&(s.para>=l||!i&&s.para>0)?'olur':''}" data-r="${l}" ${t?'':'disabled'}><img src="${simge('tamir',PSIM.tamir)}" alt=""><div><h3>${a}</h3>${i?'':`<small>${Math.ceil(s.can)} / ${oy.v('govde')} can${t&&s.para<t&&s.para>0?', paran yettiği kadar':''}</small>`}</div><span class="f">${t?P+tl(!i&&s.para>0?Math.min(l,s.para):l):'Sağlam'}</span></button>`).join('')+Object.entries(ESYA).map(([k,e])=>`<button class="sat ${s.para>=e.f&&s.esya[k]<99?'olur':''}" data-e="${k}"><img src="${simge(k,PSIM[k])}" alt=""><div><h3>${e.ad}</h3><small>${e.ne}. Sende ${s.esya[k]}</small></div><span class="f">${P}${tl(e.f)}</span></button>`).join('')}
 if(bin=='kayit')I.innerHTML=`<div id="fis">${oy.caresiz?'<div class="f">Kaydedilmedi</div>Paran ve yakıtın yok. Mola ekranından önceki kayda dönebilirsin.':'<div class="f">Kaydedildi</div>Makinen patlarsa buraya dönersin.'}</div><div class="sat"><div><h3>Puan</h3></div><span class="f">${tl(s.puan)}</span></div><div class="sat"><div><h3>En derin</h3></div><span class="f">${tl(s.derin*METRE)} m</span></div>${s.tur>1?`<div class="sat"><div><h3>Yendiğin Dayı</h3></div><span class="f">${s.tur-1}</span></div>`:''}`;
 I.scrollTop=yeni?0:kay}
const s_=()=>oy.s.para;
const satir=l=>`<div class="sat gel"><img src="${simge(l.c)}" alt=""><div><h3>${MADEN[l.c].ad}</h3><small>${l.n} parça</small></div><span class="f">${P}${tl(l.p)}</span></div>`;
function say(f){let i=0,t=0;const a=()=>{if(fis!=f||bin!='alim')return;const l=f.L[i];if(!l){f.b=1;if(f.L.length>2)Ses.kesif();return}t+=l.p;$('fis').querySelector('span').textContent=tl(t);$('ic').insertAdjacentHTML('beforeend',satir(l));Ses.para(i*2,1.2);i++;setTimeout(a,230)};setTimeout(a,280)}
$('ic').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;Ses.baslat();const d=b.dataset;if(d.t){sekme=d.t;Ses.tik();binaCiz(1);return}const ok=d.l?oy.yakitAl(+d.l):d.s?oy.al(sekme,+d.s):d.r?(+d.r<=s_()||+d.r==oy.tamirF())&&oy.tamirAl(+d.r):d.e?oy.esyaAl(d.e):false;if(ok){binaCiz();kaydet();const q=d.s?'[data-s="'+d.s+'"]':d.e?`[data-e=${d.e}]`:null;q&&$('ic').querySelector(q)?.classList.add('oldu')}else Ses.hayir()});
// ---- yazılar
let ipT=0,telT=0;function ipucu(m,sn=4){$('ipucu').textContent=m;$('ipucu').hidden=false;ipT=sn}function ders(k,m,sn){const d=oy.s.ders;if(d[k])return;d[k]=1;ipucu(m,sn)}
const titre=p=>{try{navigator.vibrate?.(p)}catch(e){}};
function telsiz(e){const K=$('telsiz'),q=K.firstElementChild.getContext('2d');q.setTransform(108,0,0,108,0,0);q.clearRect(0,0,1,1);(e.kim=='d'?dayi:madenci)(q);K.lastElementChild.textContent=e.s;if(e.p){const b=document.createElement('b');b.textContent='+'+tl(e.p)+' para';K.lastElementChild.append(b)}K.hidden=false;telT=6.5;Ses.telsiz()}
function olaylar(){const L=oy.ol;oy.ol=[];for(const e of L){const s=oy.s,k=katOf(Math.max(1,oy.py)),R=RENK[k];
 if(e.ad=='kir'){sac(e.x+.5,e.y+.5,isMaden(e.c)?6:9,[R[0],R[1],R[2]],4.5,.1);Ses.kir(k);C.sars=Math.max(C.sars,.2)}
 else if(e.ad=='maden'){sac(e.x+.5,e.y+.5,7,MRENK[e.c],3.5,.07,2,1);yazi(e.x,e.y,MADEN[e.c].ad,MRENK[e.c][1]);Ses.maden(HAM.indexOf(e.c));titre(12);if(oy.adet>=oy.v('ambar'))ipucu('Ambar doldu. Yüzeye uçup sat.',2.6)}
 else if(e.ad=='dolu'){Ses.hayir();yazi(e.x,e.y,'Yer yok!','#ff9a8a')}
 else if(e.ad=='hazine'){Ses.kesif();Ses.para(12,1.5);sac(e.x+.5,e.y+.5,30,['#ffcb3d','#fff'],6,.1,4,1);yazi(e.x,e.y,'+'+tl(HAZINE[e.c].d),'#ffcb3d',1.6);ipucu(HAZINE[e.c].ad+' buldun!',3)}
 else if(e.ad=='sert'){Ses.hayir();ders('kaya','Bu kaya kazılmaz. Etrafından dolan ya da patlat.',3.5)}
 else if(e.ad=='lav'){Ses.lav();sac(e.x+.5,e.y+.5,22,['#ff6233','#ffb02e'],5,.1)}
 else if(e.ad=='gaz'){Ses.gaz();C.sars=1;sac(e.x+.5,e.y+.5,40,['#cdf25a','#ffcb3d','#fff'],8,.13,3);sac(e.x+.5,e.y+.5,10,'#b9d86a',3,.3,-1,2);yazi(e.x,e.y,'Gaz!','#cdf25a',1.4)}
 else if(e.ad=='hasar'){if(e.ned=='dev'){C.hv=.15;C.sars=Math.max(C.sars,.25)}else{C.hv=.35;C.sars=Math.max(C.sars,Math.min(1.1,.4+e.n/25));titre(50);yazi(e.x,e.y-.7,'-'+Math.max(1,Math.round(e.n)),'#ff8a7a',1.2);if(e.ned=='dusme'){Ses.nota(80,.25,.4,'sine',0,.5);ders('dusme','Hızlı düşmek gövdeyi ezer. Yukarı uçarak yavaşla.',4)}if(e.ned=='ates')Ses.lav()}}
 else if(e.ad=='kon')Ses.nota(95,.1,.12,'sine',0,.6);
 else if(e.ad=='deprem'){Ses.gaz();Ses.hisir(1.6,.5,300,0,60);C.sars=1.7;titre([80,40,80,40,80]);C.fa=null;ipucu('Deprem! Yeraltı baştan karıştı.',3.5)}
 else if(e.ad=='telsiz')telsiz(e);
 else if(e.ad=='yolYok'){Ses.hayir();ipucu('Yukarı kazılmaz. Yandan ya da üstten yaklaş.',2.4)}
 else if(e.ad=='bina')binaAc(e.k);
 else if(e.ad=='aldi')Ses.al();
 else if(e.ad=='kullandi'){if(e.k=='dinamit'||e.k=='buyuk'){const b=e.k=='buyuk';Ses.patla();C.sars=b?1.6:1.1;titre([60,30,60]);sac(e.x+.5,e.y+.5,b?90:50,['#ff6233','#ffcb3d','#fff',R[0],R[2]],b?14:9,.15,6);sac(e.x+.5,e.y+.5,12,'#cfc6cc',4,.35,-1,2)}else if(e.k=='isin'||e.k=='aktar'){Ses.sonar();Ses.kesif();C.kx=e.x;C.ky=e.y;sac(e.x+.5,e.y+.5,40,['#b99bff','#fff'],6,.1,0,1)}else{Ses.al();yazi(e.x,e.y-.6,e.k=='yedek'?'+25 litre':'+30 can','#8dffb0',1.3)}}
 else if(e.ad=='devGeldi'){Ses.patla();Ses.kat();C.sars=1.6;C.fa=null;telsiz({kim:'d',s:e.faz==1?'Hoş geldin evlat. Kimse geri dönmedi, sen de dönmeyeceksin!':'Demek öyle! Şimdi gerçek halimi gör!',p:0});ders('dev','Yanına sokul, patlayıcı kullan ve kaç!',4)}
 else if(e.ad=='devVuruldu'){C.dv=.12;if(e.n>5){sac(e.x+.5,e.y+.5,20,['#ffcb3d','#ff6233'],7);yazi(e.x,e.y-1.4,'-'+Math.round(e.n),'#ffe27a',1.3)}else if(Math.random()<.3)sac(e.x+.5,e.y+.5,2,'#ffcb3d',6,.07)}
 else if(e.ad=='ates')Ses.hisir(.35,.3,1800,0,300);
 else if(e.ad=='yendi'){Ses.patla();setTimeout(()=>Ses.kesif(),600);C.sars=2;sac(e.x+.5,e.y+.5,150,['#ff6233','#ffcb3d','#fff'],14,.2,5);kaydet();setTimeout(sonAc,2200)}
 else if(e.ad=='patladi'){Ses.patla();C.sars=1.6;titre([90,40,160]);sac(e.x+.5,e.y+.5,80,['#ff6233','#ffcb3d','#fff','#5a4a52'],11,.16,8);sac(e.x+.5,e.y+.5,18,'#8a7a80',4,.4,-1,2);s.ned=e.ned;kaydet();telT=0;setTimeout(()=>{if(oy.s==s)bittiAc(e.ned)},1500)}}}
// ---- göstergeler
let paraG=oy.s.para,alT=0,esAn='x';
function hud(dt){const s=oy.s,gz=!$('acilis').hidden||bin;$('hud').hidden=$('alt').hidden=!!gz;$('tuslar').hidden=!tusMod||!!gz||s.mod!='oyun';paraG+=(s.para-paraG)*Math.min(1,dt*8);if(Math.abs(s.para-paraG)<1)paraG=s.para;
 const cy=s.can/oy.v('govde'),yy=s.yakit/oy.v('depo'),gerek=s.py>0?(s.py/oy.hiz*1.3+3)*.13*1.5:0,yaz_=s.yakit<Math.max(gerek,oy.v('depo')*.12)&&s.py>0;$('sicak').style.opacity=gz?0:Math.max(cy<.35?.55*(1-cy/.35):0,yaz_?.35:0)*(.8+(C.az?0:Math.sin(C.t*7)*.2));if(gz)return;
 $('para').textContent=tl(paraG);const y=Math.round(s.py*METRE),bz=s.py>=464&&s.py<470||s.py>=ODA_Y-1,m=`${bz?10000+Math.floor(C.t*9)*7919%89999+' m':y>0?tl(y)+' m':y<0?'Havada':'Yüzey'} <span>${oy.derece()}°</span>`;if($('yer')._m!=m)$('yer').innerHTML=$('yer')._m=m;
 $('yak').firstElementChild.style.width=yy*100+'%';$('yak').lastElementChild.textContent=`Yakıt ${s.yakit<10?s.yakit.toFixed(1).replace('.',','):Math.round(s.yakit)}`;$('can').firstElementChild.style.width=cy*100+'%';$('can').lastElementChild.textContent=`Can ${Math.ceil(s.can)}`;$('yak').classList.toggle('az',yaz_);$('can').classList.toggle('az',cy<.3);
 if((yaz_||cy<.2&&s.py>0)&&!dur&&s.mod=='oyun'){alT-=dt;if(alT<=0){Ses.alarm(yy<.08||cy<.1);alT=yy<.08?.5:1.1;if(yaz_)ders('yakit','Yakıt azaldı. Yüzeye uç, yoksa patlarsın!',4)}}
 const n=oy.adet,d=oy.v('ambar'),q=`Ambar ${n}/${d}`;if($('yukB').textContent!=q)$('yukB').textContent=q;$('yukB').classList.toggle('dolu',n>=d);
 const a=Object.values(s.esya).join();if(a!=esAn){esAn=a;$('esya').innerHTML=Object.keys(ESYA).filter(k=>s.esya[k]).map(k=>`<button data-k="${k}" aria-label="${ESYA[k].ad}"><img src="${simge(k,PSIM[k])}" alt="">${k=='aktar'?'Eve':ESYA[k].k}<i>${s.esya[k]}</i></button>`).join('')}}
// ---- döngü
let son=0,kayS=0;function dongu(z){const dt=Math.min(.05,(z-son)/1000||0);son=z;const s=oy.s,oyn=oynar();
 if(oyn){const v=giris();const n=dt>.02?2:1;for(let i=0;i<n&&oy.s.mod=='oyun';i++)oy.adim(dt/n,v);if((v.x||v.y||oy.rota)&&ipT>50)ipT=.8;if((kayS+=dt)>6){kayS=0;if(s.mod=='oyun')kaydet()}}
 olaylar();Ses.motor(oyn&&oy.kaz,oyn&&oy.ucus,0,katOf(Math.max(1,oy.py)));Ses.ortam(katOf(Math.max(1,oy.py)),oyn&&oy.py>1,s.py/4);
 if(oyn&&oy.kaz&&Math.random()<.5){const R=RENK[katOf(oy.kaz.y)];sac(oy.px+.5+DX[oy.yon]*.5,oy.py+.5+DY[oy.yon]*.5,1,[R[0],R[2]],4,.07)}
 if(!dur){if(!bin&&telT>0)telT-=dt;$('telsiz').hidden=telT<=0||!!bin;if(ipT>0&&(ipT-=dt)<=0)$('ipucu').hidden=true}
 const kl=dok&&dok.kol;$('kol').hidden=!kl;if(kl){$('kol').style.left=dok.x0+'px';$('kol').style.top=dok.y0+'px';$('kol').firstElementChild.style.transform=`translate(${dok.x-dok.x0}px,${dok.y-dok.y0}px)`}
 us.panel=!!bin;us.genis=C.w>=880;us.kay=us.genis?-1:C.h/C.B*.22;ciz(g,oy,dur?0:dt,us);hud(dt);requestAnimationFrame(dongu)}
addEventListener('resize',()=>boyut(tv));document.addEventListener('visibilitychange',()=>{if(document.hidden){kaydet();if(oynar())molaAc();Ses.ac?.suspend()}else Ses.ac?.resume()});addEventListener('pagehide',kaydet);
boyut(tv);C.ky=oy.py;C.kx=oy.px;if(oy.s.mod=='bitti')bittiAc(oy.s.ned);else if(oy.s.mod=='son')sonAc();else if(!oy.s.derin)$('acilis').hidden=false;else if(oy.py>.5)molaAc();
window.__o=()=>oy;window.__k=()=>[C.ox,C.oy];requestAnimationFrame(dongu);document.fonts?.ready.then(()=>C.on.clear());
