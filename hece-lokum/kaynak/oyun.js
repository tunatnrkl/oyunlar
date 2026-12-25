/* AUDIT LOG (yeni kanıt olmadan bu kararlar bozulmaz)
   Denetim 1, 2026-12-25. KALDI sayısı: Juice 1, Goal gradient 1, Stabilite 1. Diğerleri GEÇTİ.
   - Juice: 400 ms arayla 14 dokunuşun 8'i işleniyordu → 14'ü de hissediliyor, 12'si işleniyor.
     Neden: animasyon sürerken (260-650 ms) girdi atılıyordu. Son girdi artık saklanıyor (later, free).
   - Goal gradient: iyi botta hamlelerin %54'ünde çay göstergesi dolu ve donuktu → %0.
     Neden: 3 çayda birikim duruyordu. Sınır kalktı; el uzamasın diye TEA .11 → .05.
   - Stabilite: "Baştan başla" rekoru siliyordu → rekor yazılıyor; tepsi tam doluyken çay varsa da el
     bitiyordu → çay kurtarıyor; "Sıradaki" değişimi yenilemede kayboluyordu → kaydediliyor.
   - Test kancası (window.HL, ILK) oyundan çıkarıldı. */
{
const $=i=>document.getElementById(i),cl=(v,a,b)=>v<a?a:v>b?b:v,R=Math.random,TAU=Math.PI*2,pick=a=>a[R()*a.length|0];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,UP=s=>s.toLocaleUpperCase('tr-TR'),fmt=n=>Math.round(n).toLocaleString('tr-TR');
const CO=5,RO=7,TEA=.05,KEY='hecelokum1';
const S=Object.assign({best:0,games:0,got:{},mute:false,help:true,run:null},(()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}})());
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

/* ---------- kelimeler ---------- */
const W=new Map(),EMO={},PW=[],PAIR={},VOC=[];
for(const t of PICS.split(' ')){const[a,e]=t.split('|'),s=a.split('-'),w=s.join('');EMO[w]=e;W.set(w,s);PW.push(s);VOC.push(s)}
for(const t of PLAIN.split(' ')){const s=t.split('-');W.set(s.join(''),s);VOC.push(s)}
for(const s of VOC)if(s.length===2)for(const[a,b]of[[0,1],[1,0]])(PAIR[s[a]]??=[]).push([s[b],s.join('')]);

/* ---------- ses ---------- */
let AC,MG,nb;function audio(){if(AC){if(AC.state!=='running')AC.resume();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=new C();MG=AC.createGain();MG.gain.value=S.mute?0:.5;const c=AC.createDynamicsCompressor();MG.connect(c);c.connect(AC.destination);nb=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1}
function tone(f,g,d,v,ty='sine',w=0){if(!AC||S.mute)return;const t=AC.currentTime+w,o=AC.createOscillator(),a=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(g,t+d);a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(v,t+.006);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a);a.connect(MG);o.start(t);o.stop(t+d+.02)}
function puff(d,v,f){if(!AC||S.mute)return;const t=AC.currentTime,s=AC.createBufferSource(),q=AC.createBiquadFilter(),a=AC.createGain();s.buffer=nb;q.type='lowpass';q.frequency.setValueAtTime(f,t);q.frequency.exponentialRampToValueAtTime(120,t+d);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(q);q.connect(a);a.connect(MG);s.start(t,R()*.5);s.stop(t+d)}
const nf=i=>261.63*2**(([0,2,4,7,9][((i%5)+5)%5]+12*Math.floor(i/5))/12),bell=(i,v=.22,w=0)=>{tone(nf(i),nf(i),.55,v,'triangle',w);tone(nf(i)*2,nf(i)*2,.3,v*.3,'sine',w)};

/* ---------- oyun ---------- */
const COL=[['#ff7fa6','#d94c79','#ffb3c9'],['#8fd694','#55a55e','#bdeabf'],['#ffc857','#d99a22','#ffe09a'],['#ffa36b','#d8713a','#ffc9a4'],['#b79cf0','#8568c9','#d7c6fb'],['#7ecbe8','#4797b8','#b4e4f5']];
let G=null,busy=false,hov=-1,fx=[],pops=[],shake=0,shown=0,idle=0,tip=null,teaOn=false;
const hue=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))%997;return h%6};
const T=(s,o={})=>({s,h:hue(s),x:0,y:0,sq:0,id:R(),...o});
const at=(c,r)=>c>=0&&c<CO&&r>=0&&r<RO?G.g[c][r]:null;/* g[sütun][satır], satır 0 dipte */
/* her elde az sayıda, birbirine bağlanan hece döner; oyuncu onları tanımaya başlar */
const links=x=>(PAIR[x]||[]).reduce((a,[s])=>a+(G.pool.includes(s)?1:0),0);
function grow(n){let g=0;while(G.pool.length<n&&g++<400){const w=Array.from({length:7},()=>pick(PW)).filter(q=>q.length<4).map(q=>[q,q.reduce((a,x)=>a+(G.pool.includes(x)?0:links(x)),0)/q.length+R()*1.5]).sort((a,b)=>b[1]-a[1])[0]?.[0];if(!w)continue;const k=w.filter(x=>G.pool.includes(x)).length;if(!G.pool.length||k&&k<w.length||g>200)for(const x of w)if(!G.pool.includes(x))G.pool.push(x)}}
function fits(s,c){/* bu hece bu sütuna düşerse kelime çıkar mı? */const r=G.g[c].length;if(r>=RO)return null;G.g[c].push(T(s));const f=find([[c,r]]);G.g[c].pop();return f}
function find(src){const out=new Map();const go=(p,t)=>{if(p.length>1&&W.has(t)){if(src.some(([c,r])=>p.some(a=>a[0]===c&&a[1]===r))&&!out.has(t))out.set(t,p.slice())}if(p.length>=4)return;const[c,r]=p[p.length-1];for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=at(c+a,r+b);if(n&&!p.some(q=>q[0]===c+a&&q[1]===r+b))go([...p,[c+a,r+b]],t+n.s)}};
 const seen=new Set();for(const[c,r]of src)for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)if(Math.abs(a)+Math.abs(b)<=3&&at(c+a,r+b)&&!seen.has((c+a)*9+r+b)){seen.add((c+a)*9+r+b);go([[c+a,r+b]],at(c+a,r+b).s)}
 return[...out].map(([w,p])=>({w,p})).sort((a,b)=>b.p.length-a.p.length||(EMO[b.w]?1:0)-(EMO[a.w]?1:0)).slice(0,3)}
const easy=()=>cl(.92-G.n*.0014,.6,.92);
function gen(avoid,help){let o=[];if(help||R()<easy()){for(let c=0;c<CO;c++){const r=G.g[c].length;if(r>=RO)continue;for(const[a,b]of[[0,-1],[1,0],[-1,0]]){const n=at(c+a,r+b);if(n)for(const[s,w]of PAIR[n.s]||[])if(s!==avoid){const v=(EMO[w]?S.got[w]?5:9:1)*(G.pool.includes(s)?3:.6)*(G.used[w]?.35:1);o.push([s,v])}}}
  if(o.length){let x=R()*o.reduce((a,b)=>a+b[1],0);for(const[s,v]of o)if((x-=v)<=0)return s}}
 return pick(G.pool)}
function start(){audio();G={g:[[],[],[],[],[]],score:0,n:0,pool:[],used:{},words:[],tea:0,teas:1,left:6,every:6,big:0,fresh:[],bestCh:0};fx=[];pops=[];shown=0;busy=false;teaOn=false;want=null;wc=-1;
 if(S.games===0){/* ilk hamle: KALEM patlar, MA düşer, MASA zincirlenir */
  G.g[1]=[T('sa')];G.g[2]=[T('lem'),T('ma')];G.cur='ka';G.nxt='ka';G.pool=['ka','lem','ma','sa','pı'];grow(14);tip='KA hecesini LEM’in sağına bırak'}
 else{grow(14);for(let i=0;i<3;i++)for(let c=0;c<CO;c++)putQuiet(c);G.cur=gen();G.nxt=gen(G.cur);tip=null}
 lay();S.run=null;scr('');ui()}
function putQuiet(c){const t=T('');G.g[c].push(t);t.s=seed(c,G.g[c].length-1);t.h=hue(t.s)}
const wait=ms=>new Promise(f=>setTimeout(f,ms));
let tok=0,want=null,wc=-1,t0=0;
/* animasyon sürerken gelen son girdi saklanır, bitince uygulanır; 200 ms içindeki ikinci dokunuş çift dokunuş sayılır */
function later(f,c=-1){const n=performance.now(),d=n-t0;t0=n;if(G.over||d<200)return;want=f;wc=c;tone(420,520,.06,.12,'triangle')}
function free(){busy=false;keep();ui();const f=want;want=null;wc=-1;if(f){f();t0=0}}
async function drop(c){if(!G||G.over||c<0||c>=CO)return;if(busy)return later(()=>drop(c),c);audio();if(teaOn)return pour(c);if(G.g[c].length>=RO){shake=6;tone(160,120,.15,.2,'square');say('Bu sütun dolu',c+.5,RO-.4,.3,'#fff');return}
 const my=++tok;busy=true;t0=performance.now();idle=0;tip=null;const t=T(G.cur),r=G.g[c].length;t.x=c;t.y=RO+.35;t.vy=0;t.tx=c;t.ty=r;G.g[c].push(t);G.cur=null;await wait(190+(RO-r)*14);if(my!==tok)return;tone(190,110,.1,.3);puff(.08,.12,900);t.sq=1;
 const ch=await react([[c,r]],0,my);if(my!==tok)return;G.n++;G.left--;if(!ch)G.cold=(G.cold||0)+1;else G.cold=0;
 if(S.games===0&&G.n===1){for(let i=0;i<3;i++)if(!await rise(my))return}
 while(G.left<=0||G.g.every(q=>q.length>=RO)){if(!await rise(my))return}
 if(my!==tok)return;
 G.cur=G.nxt;/* sıradaki tahtaya uymuyorsa ara sıra yardım eder */const help=(G.cold||0)>=2;G.nxt=gen(G.cur,help);if(help)G.cold=0;free();
 if(S.games===0&&G.n===1)tip='Düşenler de patlar. Şimdi sen dene'}
const hits=s=>{const o=[];for(let c=0;c<CO;c++){const f=fits(s,c);if(f&&f.length)o.push([c,f])}return o};
/* patlat, düşür, yeni komşulara bak: zincir */
async function react(src,ch,my){for(;;){const f=find(src);if(!f.length)return ch;ch++;const del=new Map();let pts=0;
  for(const{w,p}of f){const n=p.length,v=10*(n===2?1:n===3?3:8)*(EMO[w]?2:1);pts+=v;for(const[c,r]of p)del.set(c*9+r,[c,r]);G.words.push(w);G.used[w]=(G.used[w]||0)+1;if(EMO[w]&&!S.got[w]){S.got[w]=1;G.fresh.push(w)}else if(EMO[w])S.got[w]++}
  const mul=ch*f.length;pts*=mul;for(const[c,r]of del.values())G.g[c][r].hot=1;f[0].p.forEach((_,i)=>bell(i*2+ch*2,.22,i*.07));await wait(230);if(my!==tok)return ch;
  G.score+=pts;G.bestCh=Math.max(G.bestCh,ch);let mx=0,my_=0;for(const[c,r]of del.values()){mx+=c+.5;my_+=r+.5;for(let i=0;i<(calm?2:13);i++)sugar(c+.5,r+.5,G.g[c][r].h)}mx/=del.size;my_/=del.size;
  f.forEach((q,i)=>say(UP(q.w),mx,my_+.55-i*.75,.52-.05*i,'#fff',1.5,EMO[q.w],i*.08));say('+'+fmt(pts),mx,my_-.35-(f.length-1)*.4,.4,'#ffe27a',1.3,'',.1);
  if(ch>1){say(['','','ZİNCİR ×2','ZİNCİR ×3','MUHTEŞEM ×4','EFSANE ×5'][Math.min(5,ch)],CO/2,RO-1.1,.62,'#ffe27a',1.6);[4,6,8,10].forEach((k,i)=>bell(k+ch*2,.2,.1+i*.06))}else if(f.length>1)say('İKİSİ BİRDEN ×'+f.length,CO/2,RO-1.1,.52,'#ffe27a',1.5);
  if(f.some(q=>q.p.length>2)){say('UZUN KELİME',CO/2,RO-1.9,.5,'#c9ffd0',1.5);bell(12,.25,.3)}
  puff(.3,.45+ch*.05,1400);tone(140,50,.22,.4);if(!calm)shake=Math.min(14,3+del.size*1.4+ch*2);
  {G.tea+=f.length*TEA+(ch-1)*TEA*.7;if(G.tea>=1){G.tea-=1;G.teas++;say('Çay hazır!',CO/2,1.2,.5,'#ffe27a',1.6,'',.4);bell(9,.2,.4);bell(14,.2,.5)}}
  if(!G.rec&&S.best>150&&G.score>S.best){G.rec=1;say('YENİ REKOR!',CO/2,RO/2,.7,'#ffe27a',2,'',.3);[7,9,11,14].forEach((k,i)=>bell(k,.24,.3+i*.08))}
  ui();const mv=[];for(let c=0;c<CO;c++){const o=G.g[c];G.g[c]=o.filter((t,r)=>{if(del.has(c*9+r))return false;return true});G.g[c].forEach((t,r)=>{if(t.ty!==r){t.ty=r;t.vy=0;mv.push([c,r])}})}
  await wait(mv.length?330:150);if(my!==tok||!mv.length)return ch;for(const[c,r]of mv)G.g[c][r].sq=.8;tone(170,110,.08,.22);src=mv}}
const word=(a,b)=>a&&b&&(W.has(a+b)||W.has(b+a));
function seed(c,r){/* c sütununda r satırına sessiz ama zincire hazır hece */let best=null,bv=-1;for(let k=0;k<26;k++){const s=pick(G.pool);let v=R()*.8,ok=true;for(const[a,b]of[[0,1],[0,-1],[-1,0],[1,0]]){const n=at(c+a,r+b);if(n&&word(n.s,s))ok=false}if(!ok)continue;for(const[a,b]of[[-1,1],[1,1],[-1,-1],[1,-1],[0,2],[0,-2]]){const n=at(c+a,r+b);if(n&&word(n.s,s))v++}if(v>bv){bv=v;best=s}}return best||pick(G.pool)}
async function rise(my){if(G.g.some(c=>c.length>=RO)){/* taşma */G.g.forEach((c,i)=>{if(c.length>=RO)c[RO-1].hot=1});if(G.teas>0){G.teas--;say('Çay seni kurtardı!',CO/2,RO/2,.55,'#ffe27a',1.8);tone(500,900,.4,.2);await wait(500);if(my!==tok)return false;for(let c=0;c<CO;c++)while(G.g[c].length>RO-3){const t=G.g[c].pop();for(let i=0;i<8;i++)sugar(c+.5,G.g[c].length+.5,t.h)}}else{await wait(700);if(my===tok)finish();return false}}
 G.rows=(G.rows||0)+1;if(G.rows%3===0)grow(Math.min(30,G.pool.length+2));if(G.rows%10===0&&G.every>4)G.every--;G.left=G.every;
 for(let c=0;c<CO;c++)G.g[c].unshift(T('',{x:c,y:-1}));for(let c=0;c<CO;c++){const t=G.g[c][0];t.s=seed(c,0);t.h=hue(t.s)}
 lay(true);tone(120,170,.25,.25,'triangle');puff(.2,.2,600);await wait(260);return my===tok}
async function pour(c){const n=G.g[c].length;teaOn=false;if(!n){ui();return}const my=++tok;busy=true;G.teas--;for(let i=0;i<30;i++)fx.push({x:c+.5+(R()-.5)*.7,y:RO+.3,vx:(R()-.5),vy:-7-R()*8,c:'#c43d17',a:0,d:.6+R()*.3,z:.09});tone(700,250,.5,.18);puff(.6,.3,2600);await wait(380);if(my!==tok)return;
 for(let a=-1;a<2;a++){const k=c+a;if(k<0||k>=CO)continue;for(let i=0;i<(a?1:3);i++){const t=G.g[k].pop();if(t)for(let j=0;j<10;j++)sugar(k+.5,G.g[k].length+.5,t.h)}}
 say('Eridi',c+.5,2.4,.45,'#fff');await wait(200);if(my!==tok)return;free()}
function lay(an){for(let c=0;c<CO;c++)G.g[c].forEach((t,r)=>{t.tx=c;t.ty=r;t.vy=0;if(!an){t.x=c;t.y=r}})}
function keep(){if(!G||G.over)return;S.run={...G,g:G.g.map(c=>c.map(t=>t.s))};save()}
function finish(){G.over=1;busy=false;const pb=S.best;S.games++;S.best=Math.max(pb,G.score);S.run=null;save();[7,4,2,0].forEach((n,i)=>bell(n,.22,i*.13));
 $('em').textContent=!pb?'İlk tepsin hazır.':G.score>pb?`Yeni rekor! Eskisi ${fmt(pb)} idi.`:`Rekorun ${fmt(pb)}. ${G.words.length} kelime patlattın.`;$('fin').textContent=fmt(G.score);
 const u=[...new Set(G.fresh.length?G.fresh:G.words.filter(w=>EMO[w]))].slice(0,8);$('fw').innerHTML=(G.fresh.length?'<p style="width:100%">Kutuya yeni girenler</p>':'')+u.map(w=>`<span>${EMO[w]} ${w}</span>`).join('');setTimeout(()=>{if(G&&G.over)scr('end')},700)}
$('swap').onclick=()=>{if(!G||G.over)return;if(busy)return later($('swap').onclick);audio();[G.cur,G.nxt]=[G.nxt,G.cur];idle=0;tone(500,700,.08,.15,'triangle');keep();ui()};
$('tea').onclick=()=>{if(!G||G.over||!G.teas)return;if(busy)return later($('tea').onclick);audio();teaOn=!teaOn;tone(600,800,.1,.15);ui()};

/* ---------- çizim ---------- */
const cv=$('cv'),X=cv.getContext('2d'),F='"Paytone One",Figtree,sans-serif';let C=60,BX=0,BY=0,VW=0,VH=0,D=1;
function resize(){const b=$('mid').getBoundingClientRect();if(!b.width)return;D=Math.min(2,devicePixelRatio||1);VW=b.width;VH=b.height;cv.width=VW*D;cv.height=VH*D;C=Math.min((VW-20)/CO,(VH-42)/(RO+1.15));BX=(VW-C*CO)/2;BY=(VH-42-C*(RO+1.15))/2+C*1.15+4}
function rr(x,a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r)}
function lokum(x,s,px,py,k,h,o={}){const[a,b,l]=COL[h],g=k*.045,sq=(o.sq||0)*.12,w=k-g*2,ht=w*(1-sq);px+=g-w*sq/3;py+=g+w*sq;const W2=w*(1+sq*.66);
 x.fillStyle=b;rr(x,px,py,W2,ht,k*.2);x.fill();x.fillStyle=o.hot?'#fff':a;rr(x,px,py,W2,ht-k*.1,k*.2);x.fill();x.fillStyle=l;rr(x,px+k*.1,py+k*.07,W2-k*.2,k*.09,k*.05);x.fill();
 x.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<7;i++){const q=(i*37+h*13)%100/100,z=(i*61+h*29)%100/100;x.fillRect(px+k*.08+q*(W2-k*.18),py+(i%2?.76:.2)*ht+z*k*.05,k*.035,k*.035)}
 const t=UP(s);let f=k*(t.length>3?.34:t.length>2?.4:.48);x.font=`${f}px ${F}`;x.textAlign='center';x.textBaseline='middle';x.fillStyle=o.hot?'#e0356f':'#4a1431';x.fillText(t,px+W2/2,py+ht/2-k*.03)}
function sugar(x,y,h){const a=R()*TAU,s=1.5+R()*5;fx.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s+2,c:R()<.45?'#fff':COL[h][R()<.5?0:2],a:0,d:.4+R()*.5,z:.05+R()*.12})}
function say(s,x,y,z,c,d=1.1,e='',w=0){y=Math.max(y,.7);for(let k=0;k<6;k++){const o=pops.find(p=>Math.abs(p.y-y)<(p.z+z)*.55&&p.a<p.d*.6);if(!o)break;y=o.y-(o.z+z)*.58}pops.push({s,x,y,z,c,d,e,a:-w})}
const PX=x=>x*C,PY=y=>(RO-y)*C;
function step(dt){if(!G)return;idle+=dt;for(const c of G.g)for(const t of c){t.x+=(t.tx-t.x)*Math.min(1,dt*20);if(t.y>t.ty){t.vy=(t.vy||0)+dt*95;t.y=Math.max(t.ty,t.y-t.vy*dt)}else t.y+=(t.ty-t.y)*Math.min(1,dt*14);if(t.sq)t.sq=Math.max(0,t.sq-dt*6)}
 for(const f of fx){f.a+=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy-=13*dt}fx=fx.filter(f=>f.a<f.d);for(const p of pops)p.a+=dt;pops=pops.filter(p=>p.a<p.d);shake*=.87;
 shown+=(G.score-shown)*Math.min(1,dt*9);if(Math.abs(G.score-shown)<1)shown=G.score}
let cache={k:'',v:[]};const curHits=()=>{const k=G.cur+G.n+G.score+G.teas;if(cache.k!==k)cache={k,v:hits(G.cur)};return cache.v};
function draw(now){X.setTransform(D,0,0,D,0,0);X.clearRect(0,0,VW,VH);if(!G)return;const s=shake>.4?shake:0,w=C*CO,h=C*RO;X.translate(BX+(R()-.5)*s,BY+(R()-.5)*s);
 X.fillStyle='#96204a';rr(X,-9,-4,w+18,h+20,20);X.fill();X.fillStyle='#e0356f';rr(X,-9,-9,w+18,h+20,20);X.fill();X.fillStyle='#6d1b45';rr(X,0,0,w,h,12);X.fill();X.fillStyle='rgba(255,255,255,.05)';for(let c=0;c<CO;c+=2)X.fillRect(c*C,0,C,h);
 const high=G.g.some(c=>c.length>=RO-1);if(high&&!G.over){X.fillStyle=`rgba(255,226,122,${.12+.08*Math.sin(now*5)})`;X.fillRect(0,0,w,C)}
 const can=!busy&&!G.over&&G.cur,H=can&&!teaOn?curHits():[],hc=can?hov:wc,hv=H.find(q=>q[0]===hc);
 if(hc>=0){X.fillStyle=teaOn?'rgba(255,170,90,.28)':'rgba(255,255,255,.12)';X.fillRect(hc*C,0,C,h)}
 X.save();X.beginPath();X.rect(-9,-C*1.3,w+18,h+C*1.3);X.clip();
 const glow=new Set();if(hv)for(const f of hv[1])for(const[c,r]of f.p)glow.add(c*9+r);
 if(S.help&&idle>(S.games?1.6:.6)&&!hv&&hc<0)for(const[,f]of H)for(const[c,r]of f[0].p)glow.add(c*9+r);
 for(let c=0;c<CO;c++)G.g[c].forEach((t,r)=>{const gl=glow.has(c*9+r)&&can,k=gl?Math.sin(now*7)*C*.02:0;lokum(X,t.s,PX(t.x)-k,PY(t.y+1)-k,C+k*2,t.h,t);if(gl){X.strokeStyle='#fff';X.lineWidth=C*.07;rr(X,PX(t.x)+C*.05,PY(t.y+1)+C*.05,C*.9,C*.9,C*.2);X.stroke()}});
 X.restore();
 if(can){const x=hc>=0?hc:2,y=-C*1.1+Math.sin(now*3)*C*.02;if(teaOn){X.font=`${C*.34}px ${F}`;X.textAlign='center';X.textBaseline='middle';X.fillStyle='#4a1431';X.fillText('Nereyi eritelim?',w/2,-C*.55)}else lokum(X,G.cur,x*C,y,C,hue(G.cur));
  if(hc>=0&&!teaOn&&G.g[hc].length<RO){const r=G.g[hc].length;X.setLineDash([C*.12,C*.1]);X.strokeStyle='rgba(255,255,255,.75)';X.lineWidth=2.5;rr(X,hc*C+C*.08,PY(r+1)+C*.08,C*.84,C*.84,C*.18);X.stroke();X.setLineDash([]);if(hv){const f=hv[1][0];lab(UP(f.w)+(EMO[f.w]?' '+EMO[f.w]:''),(hc+.5)*C,PY(r+1)+C*.5,C*.32,'#fff')}}}
 for(const f of fx){X.globalAlpha=1-(f.a/f.d)**2;X.fillStyle=f.c;const z=f.z*C;X.beginPath();X.arc(PX(f.x),PY(f.y),z/2,0,TAU);X.fill()}X.globalAlpha=1;
 /* yeni sıraya kalan hamleler */
 const n=G.every,dw=Math.min(C*.42,w/n);for(let i=0;i<n;i++){X.fillStyle=i<G.left?(G.left<3?'#c4123f':'#4a1431'):'rgba(74,20,49,.22)';X.beginPath();X.arc(w/2+(i-(n-1)/2)*dw,h+26,C*.085+2,0,TAU);X.fill()}
 for(const p of pops){if(p.a<0)continue;const q=p.a/p.d,k=p.a<.13?.5+p.a/.13*.65:1.15-Math.min(.15,(p.a-.13)*1.4);X.globalAlpha=q>.75?(1-q)*4:1;if(p.e){X.font=`${C*.8*k}px Figtree,sans-serif`;X.textAlign='center';X.textBaseline='middle';X.fillStyle='#000';X.fillText(p.e,cl(PX(p.x),C*.5,w-C*.5),PY(p.y+q*.6)-C*.62)}lab(p.s,PX(p.x),PY(p.y+q*.6),p.z*C*k,p.c);X.globalAlpha=1}
 if(tip&&!busy&&!G.over&&!pops.length){let z=C*.29;X.font=`${z}px ${F}`;const m=X.measureText(tip).width;if(m>w-20){z*=(w-20)/m}X.font=`${z}px ${F}`;const m2=X.measureText(tip).width;X.fillStyle='#fff4e6';rr(X,w/2-m2/2-12,C*1.05,m2+24,C*.62,C*.2);X.fill();X.fillStyle='#4a1431';X.textAlign='center';X.textBaseline='middle';X.fillText(tip,w/2,C*1.37);if(S.games===0&&G.n===0){const y=PY(1.4)+Math.sin(now*6)*C*.1;X.fillStyle='#ffe27a';X.beginPath();X.moveTo(3.5*C,y);X.lineTo(3.25*C,y-C*.35);X.lineTo(3.75*C,y-C*.35);X.fill()}}
}
function lab(s,x,y,z,c){X.font=`${z}px ${F}`;let m=X.measureText(s).width;const w=C*CO;if(m>w-12){z*=(w-12)/m;X.font=`${z}px ${F}`;m=w-12}x=cl(x,m/2+6,w-m/2-6);X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.lineWidth=z*.28;X.strokeStyle='#4a1431';X.strokeText(s,x,y);X.fillStyle=c;X.fillText(s,x,y)}

/* ---------- arayüz ---------- */
function ui(){if(!G)return;$('nx').textContent=UP(G.nxt||'');$('tb').style.width=G.tea*100+'%';$('tl').firstChild.textContent=G.teas?`Çay ×${G.teas}`:'Çay';$('tea').disabled=!G.teas;$('tea').classList.toggle('on',teaOn)}
const scr=id=>document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id===id));
function menuUi(){const n=Object.keys(S.got).length;$('play').textContent=S.run?`Devam et (${fmt(S.run.score)})`:'Oyna';$('best').textContent=S.best?`Rekor ${fmt(S.best)}. Kutuda ${n}/${PW.length} kelime`:'';$('hl').textContent='Parlama: '+(S.help?'açık':'kapalı')}
$('play').onclick=()=>{if(S.run){audio();const r=S.run;G={...r,g:r.g.map(c=>c.map(s=>T(s)))};lay();shown=G.score;busy=false;scr('');ui()}else start()};
$('again').onclick=start;$('new').onclick=()=>{tok++;if(G&&!G.over){S.best=Math.max(S.best,G.score);save()}start()};$('men').onclick=()=>{menuUi();scr('menu')};$('res').onclick=()=>scr('');$('hl').onclick=()=>{S.help=!S.help;save();menuUi()};
let back='home';for(const[b,f]of[['ab','home'],['ab2','menu'],['ab3','end']])$(b).onclick=()=>{back=f;const n=Object.keys(S.got).length;$('ac').textContent=`${PW.length} resimli kelimeden ${n} tanesini buldun.`;$('ag').innerHTML=Object.keys(EMO).map(w=>S.got[w]?`<div><b>${EMO[w]}</b>${w}</div>`:`<div class="no"><b>${UP(W.get(w)[0])}</b>${'· '.repeat(W.get(w).length-1)}?</div>`).join('');scr('alb')};$('ax').onclick=()=>{menuUi();scr(back)};
const sn=()=>$('snd').innerHTML='<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/>'+(S.mute?'<path d="M17 9l5 6M22 9l-5 6"/>':'<path d="M17 9c1.500 2 1.500 4 0 6M20 6c3 4 3 8 0 12"/>')+'</svg>';$('snd').onclick=()=>{S.mute=!S.mute;if(MG)MG.gain.value=S.mute?0:.5;sn();save()};

/* ---------- girdi: dokun ya da kaydırıp bırak ---------- */
const col=e=>{const b=cv.getBoundingClientRect(),x=(e.clientX-b.left-BX)/C;return x>-.4&&x<CO+.4?cl(Math.floor(x),0,CO-1):-1};let dn=false;
cv.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;dn=true;hov=col(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(e.isPrimary&&(dn||e.pointerType==='mouse'))hov=col(e)});
cv.addEventListener('pointerup',e=>{if(!e.isPrimary||!dn)return;dn=false;const c=col(e);if(e.pointerType!=='mouse')hov=-1;drop(c)});
cv.addEventListener('pointercancel',()=>{dn=false;hov=-1});cv.addEventListener('pointerleave',()=>{if(!dn)hov=-1});
addEventListener('keydown',e=>{if(!G||document.querySelector('.scr.on'))return;const k=e.key;if(/^[1-5]$/.test(k))drop(+k-1);else if(k==='ArrowLeft')hov=cl((hov<0?2:hov)-1,0,CO-1);else if(k==='ArrowRight')hov=cl((hov<0?2:hov)+1,0,CO-1);else if((k===' '||k==='Enter'||k==='ArrowDown')&&e.target.tagName!=='BUTTON')drop(hov<0?2:hov);else if(k==='ArrowUp')$('swap').click();else return;e.preventDefault()});

let last=0;function frame(t){requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1000||0);last=t;step(dt);draw(t/1000);if(G){const s=fmt(shown);if($('sc').dataset.s!==s){$('sc').dataset.s=s;$('sc').textContent=s}}}
function pics(){const c=$('pic'),x=c.getContext('2d'),k=132;x.setTransform(1,0,0,1,0,-78);x.clearRect(0,0,660,520);x.fillStyle='#6d1b45';rr(x,0,150,660,270,34);x.fill();lokum(x,'sa',0,284,k,2);lokum(x,'lem',k*2,284,k,1,{hot:0});lokum(x,'ma',k,284,k,3);lokum(x,'ka',k*3,90,k,0);lokum(x,'pı',k*4,284,k,4);x.fillStyle='#ffe27a';x.beginPath();x.moveTo(k*3.5,272);x.lineTo(k*3.22,234);x.lineTo(k*3.78,234);x.fill();x.font='78px Figtree,sans-serif';x.textAlign='center';x.fillText('✏️',k*2.45,238);x.save();x.setLineDash([12,10]);x.strokeStyle='#fff';x.lineWidth=5;rr(x,k*3+10,294,k-20,k-24,24);x.stroke();x.restore()}
new ResizeObserver(resize).observe($('mid'));resize();sn();menuUi();pics();document.fonts?.load('20px "Paytone One"','aığşİ').then(pics);requestAnimationFrame(frame);
}
