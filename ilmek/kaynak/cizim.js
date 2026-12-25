// ===== ÇİZİM =====
const tuval=document.getElementById('t'),c=tuval.getContext('2d');let S=1,DPR=1,kumas=null,kumasNo=-1;
const YAZI="Rakkas, 'Alegreya Sans', Georgia, serif", GOVDE="'Alegreya Sans', 'Trebuchet MS', sans-serif";
function boyut(){const w=innerWidth,h=innerHeight;if(!w||!h)return;DPR=Math.min(2,devicePixelRatio||1);const eW=W,eH=H;DAR=w<h*.95||(w<820&&h>480);
  const al=kis(w*h*1.55,520000,800000);S=Math.sqrt(w*h/al);W=w/S;H=h/S;tuval.width=Math.round(w*DPR);tuval.height=Math.round(h*DPR);tuval.style.width=w+'px';tuval.style.height=h+'px';
  const ust=getComputedStyle(document.documentElement);GUV=(parseFloat(ust.getPropertyValue('--gu'))||0)/S;
  UST=(DAR?60/S+98:104)+GUV;ALT=58;kumasNo=-1;
  if(G){const kx=W/eW,ky=H/eH,f=o=>{o.x*=kx;o.y*=ky};G.yar.forEach(f);G.delik.forEach(f);G.yama.forEach(f);f(G.n);G.tx=G.n.x;G.ty=G.n.y;G.yol=[{x:G.n.x,y:G.n.y,s:0}];G.bon.forEach(serbest);G.bon=[];G.mak.forEach(m=>{f(m);m.Y.forEach(f)});diziDegisti()}}
let GUV=0;

// kanaviçe hücresi
function ilmekCiz(x,q,y,k,r,ko){x.fillStyle=ko||r;x.globalAlpha=1;x.fillRect(q*k,y*k,k+.5,k+.5);if(!ko)return;x.strokeStyle=r;x.lineWidth=k*.42;x.lineCap='round';x.beginPath();const m=k*.24;x.moveTo(q*k+m,y*k+m);x.lineTo(q*k+k-m,y*k+k-m);x.moveTo(q*k+k-m,y*k+m);x.lineTo(q*k+m,y*k+k-m);x.stroke()}
const koyult=(h,o)=>{const n=parseInt(h.slice(1),16);const f=v=>Math.max(0,Math.min(255,Math.round(v*o)));return'#'+((1<<24)+(f(n>>16)<<16)+(f(n>>8&255)<<8)+f(n&255)).toString(16).slice(1)};
const onb={};
function kanavice(sat,pal,k=8,gol=true){const n=sat[0].length,g=n*2-1,h=sat.length,t=document.createElement('canvas');t.width=(g+2)*k;t.height=(h+2)*k;const x=t.getContext('2d');x.translate(k,k);
  const her=f=>sat.forEach((r,y)=>{for(let q=0;q<g;q++){const ch=r[q<n?q:g-1-q];if(ch!=='.')f(q,y,pal[ch])}});
  if(gol){x.fillStyle='rgba(10,3,14,.55)';her((q,y)=>x.fillRect(q*k-k*.5,y*k-k*.2,k*2,k*2))}
  her((q,y,r)=>ilmekCiz(x,q,y,k,r,koyult(r,.72)));return t}
const palet=r=>({x:r.c,d:r.d,l:r.l,w:KREM,k:'#2b1230'});
const altPal={x:'#ffcf4a',d:'#c98a1c',l:'#fff6cf',w:'#ffffff',k:'#7a4a10'};
function resim(ad,ci){const id=ad+ci;if(onb[id])return onb[id];const p=ci===JOKER?altPal:ci===DUZ?{x:'#a58ba3',d:'#6d5570',l:'#e5d4e0',w:KREM,k:'#3a1f40'}:palet(RENK[ci]||RENK[0]);return onb[id]=kanavice(SP[ad],p)}
const bocekAd=['ugur','kelebek','ari','yaprak'];
function koy(im,x,y,o=1,a=0,sx=1,sy=1){const w=im.width*.44*o,h=im.height*.44*o;c.save();c.translate(x,y);if(a)c.rotate(a);c.scale(sx,sy);c.drawImage(im,-w/2,-h/2,w,h);c.restore()}
function desenResim(i,r,k=8){const id='D'+i+r+k;if(onb[id])return onb[id];return onb[id]=kanavice(DESEN[i].i.split('/'),{x:r||KREM,w:'#f8c537',k:'#2b1230'},k,false)}
function hediyeResim(h){return onb['H'+h.id]||(onb['H'+h.id]=kanavice(h.i.split('/'),palet(RENK[h.c]),8,true))}

// Güve Ana: yordamsal nakış
function anaResim(acik){const id='ana'+acik;if(onb[id])return onb[id];const n=17,sat=[];for(let y=0;y<25;y++){let r='';for(let q=0;q<n;q++){const x=n-1-q;let h='.';
    const u=Math.hypot((x-9)/8.2,(y-8)/6.4),a=Math.hypot((x-6)/6,(y-17)/5.6),g=Math.hypot((x-10),(y-8));
    if(a<1)h=a>.8?'d':((x+y)%4===0?'l':'x');if(u<1)h=u>.84?'d':u>.68?'w':'x';if(g<3.3)h=g<1.3?'k':g<2.3?'l':'k';
    if(x<=2&&y>3&&y<21)h=(y%3===0)?'l':'k';if(x<=3&&y>=2&&y<=6)h='k';if(x===2&&y===4)h='l';if(y<3&&Math.abs(x-(5-y*1.3))<.8)h='k';r+=h}sat.push(r)}
  return onb[id]=kanavice(sat,{x:acik?'#d9cbe0':'#a23a5c',d:'#5c1b3f',l:'#f8c537',w:KREM,k:'#1d0a22'},8)}

const ZEMIN=[['#321638','#1e0c26'],['#2c1a45','#170d2c'],['#1f2350','#10122e'],['#3b1230','#1d0819'],['#173247','#0b1a29'],['#2a2558','#141130'],['#4a1d4d','#241030'],['#5a1f3d','#2a0d22']];
function kumasYap(no,ac=0){const t=document.createElement('canvas');t.width=tuval.width;t.height=tuval.height;const x=t.getContext('2d'),k=S*DPR,z=ZEMIN[(no+7)%8];x.scale(k,k);
  const g=x.createRadialGradient(W/2,H*.45,60,W/2,H*.5,Math.max(W,H)*.75);g.addColorStop(0,z[0]);g.addColorStop(1,z[1]);x.fillStyle=g;x.fillRect(0,0,W,H);
  const d=document.createElement('canvas');d.width=d.height=8;const y=d.getContext('2d');y.fillStyle='rgba(255,235,220,.05)';y.fillRect(0,0,4,2);y.fillRect(4,4,4,2);y.fillStyle='rgba(0,0,0,.16)';y.fillRect(0,2,4,2);y.fillRect(4,6,4,2);y.fillRect(4,0,1,4);y.fillRect(0,4,1,4);x.fillStyle=x.createPattern(d,'repeat');x.fillRect(0,0,W,H);
  const r=tohum(no*99+7),i=Math.floor(r()*16),im=desenResim(i,KREM,8),im2=desenResim((i+5)%16,KREM,8);const q=150;x.globalAlpha=.055;for(let a=0,s=0;a<H+q;a+=q*.75,s++)for(let b=(s%2)*q/2;b<W+q;b+=q)x.drawImage(s%3?im:im2,b-34,a-34,68,68);
  // alt kenar suyu
  x.globalAlpha=.85;const hc=7,sat=5,ko=[AL,'#1d5c97','#b0700f'];for(let a=0;a<W/hc;a++)for(let b=0;b<sat;b++){const f=Math.abs((a%12)-6)<=b+1;const w=Math.abs((a%12)-6)<=b-2;ilmekCizK(x,a,(H-sat*hc)/hc+b,hc,w?KREM:f?AL:'#3d1330')}x.globalAlpha=1;return t}
function ilmekCizK(x,a,b,k,r){x.fillStyle=koyult(r,.7);x.fillRect(a*k,b*k,k+.4,k+.4);x.strokeStyle=r;x.lineWidth=k*.36;x.beginPath();x.moveTo(a*k+k*.25,b*k+k*.25);x.lineTo(a*k+k*.75,b*k+k*.75);x.moveTo(a*k+k*.75,b*k+k*.25);x.lineTo(a*k+k*.25,b*k+k*.75);x.stroke()}

// ---- kilim ----
const mod=(a,b)=>((a%b)+b)%b;
function kilimHuc(j,y,s){const a=mod(j,12)-6,b=mod(j,8)-4,u=Math.abs(y);switch(s%8){
  case 0:{const q=Math.abs(b)+u;return q<=1?2:q===3||q===2?1:0}
  case 1:{const m=Math.abs(a)-3;return y===m?1:y===m+1?1:y===m-1?2:0}
  case 2:return Math.abs(b)===u?1:(b===0||u===0)&&Math.abs(b)+u<3?2:0;
  case 3:return Math.abs(b)<=(y+3)/2?(Math.abs(b)<=(y-1)/2?2:1):0;
  case 4:{const q=mod(j+u,6);return q<2?1:q===3?2:0}
  case 5:return Math.abs(a)<=u?1:Math.abs(a)===u+2?2:0;
  case 6:{const q=Math.max(Math.abs(a),u);return q===3?1:q<=1?2:Math.abs(a)===6?1:0}
  default:return mod((j>>1)+((y+3)>>1),2)?1:u===0?2:0}}
function bantCiz(x,bn,X,Y,k,ince){for(const[a,b,s,sk]of bn.seg)for(let j=a;j<b;j++){const n=s.length,q=Math.min(n-1,Math.floor((j-a)/(b-a)*n)),r=RENK[+s[q]],r2=RENK[+s[(q+1)%n]];for(let y=-3;y<=3;y++){const h=bn.b?(Math.abs(y)===3?(j%4<2?1:2):kilimHuc(j,y,6)):kilimHuc(j,y,sk);const co=h===1?r.c:h===2?(r2===r?KREM:r2.l):r.d;
    if(ince){x.fillStyle=co;x.fillRect(X+j*k,Y+(y+3)*k,k+.4,k+.4)}else{x.save();x.translate(X,Y);ilmekCizK(x,j,y+3,k,co);x.restore()}}}}
function kilimResmi(bs,k,ince){const h=bs.length,B=8*k,sac=k*5,t=document.createElement('canvas');t.width=KOLON*k+k*4;t.height=h*B+k*3+sac*2;const x=t.getContext('2d');
  for(let i=0;i<KOLON+4;i+=2){x.strokeStyle=i%4?KREM:'#d8c39c';x.lineWidth=k*.7;for(const[y0,y1]of[[sac,0],[t.height-sac,t.height]]){x.beginPath();x.moveTo(i*k+k/2,y0);x.quadraticCurveTo(i*k+k*Math.sin(i),(y0+y1)/2,i*k+k/2+Math.sin(i*3)*k,y1);x.stroke()}}
  x.fillStyle='#4a1230';x.fillRect(0,sac,t.width,t.height-sac*2);for(let i=0;i<KOLON+4;i++){x.fillStyle=i%4<2?AL:KREM;x.fillRect(i*k,sac,k,k);x.fillRect(i*k,t.height-sac-k,k,k)}
  bs.forEach((b,i)=>{bantCiz(x,b,k*2,sac+k*2+i*B,k,ince)});return t}

// ---- ip ----
function ipYolu(Y,s0,s1){c.beginPath();let b=0;for(let i=0;i<Y.length;i++){const p=Y[i];if(p.s<s0)continue;if(s1!==undefined&&p.s>s1)break;if(!b){const q=konum(Y,s0);c.moveTo(q.x,q.y);b=1}else if(i<Y.length-1){const n=Y[i+1];c.quadraticCurveTo(p.x,p.y,(p.x+n.x)/2,(p.y+n.y)/2);continue}c.lineTo(p.x,p.y)}}
function ipCiz(Y,s0,r,kal=1){if(Y.length<2)return;c.lineJoin='round';c.lineCap='round';
  ipYolu(Y,s0);c.save();c.translate(2,4);c.strokeStyle='rgba(8,2,12,.5)';c.lineWidth=5*kal;c.stroke();c.restore();
  c.strokeStyle=koyult(r,.55);c.lineWidth=2.4*kal;c.stroke();c.setLineDash([13,7]);c.lineDashOffset=s0-Y[0].s;c.strokeStyle=r;c.lineWidth=4.6*kal;c.stroke();c.setLineDash([])}
function boncukCiz(x,y,ci,o=1,k){const im=k==='makas'?null:ci===DUZ?resim(k==='orumcek'?'orumcek':'diken',DUZ):ci===JOKER?resim('kelebek',JOKER):resim(bocekAd[ci],ci);if(im)koy(im,x,y,o*.64);else{makasCiz(x,y,.4,0,.62*o)}}
function makasCiz(x,y,ac,a,o=1){c.save();c.translate(x,y);c.rotate(a);c.scale(o,o);for(const y0 of[0,1]){for(const s of[1,-1]){c.save();if(!y0)c.translate(3,5);c.rotate(s*ac*.5);c.fillStyle=y0?(s>0?'#e6e0ea':'#c3b8cc'):'rgba(8,2,12,.45)';c.beginPath();c.moveTo(-6,-4*s);c.lineTo(38,-1*s);c.lineTo(34,5*s*-1);c.lineTo(-4,-7*s);c.closePath();c.fill();c.strokeStyle=y0?'#d8344a':'rgba(8,2,12,.45)';c.lineWidth=5.5;c.beginPath();c.moveTo(-4,0);c.lineTo(-14,6*s);c.stroke();c.beginPath();c.ellipse(-23,10*s,10,7.5,-.3*s,0,TAU);c.stroke();c.restore()}}c.fillStyle='#5b4762';c.beginPath();c.arc(0,0,3,0,TAU);c.fill();c.restore()}

function delikCiz(d){const o=.3+.7*d.d;c.save();c.translate(d.x,d.y);c.scale(o,o);const n=d.kn.length;const yol=(e)=>{c.beginPath();for(let i=0;i<=n;i++){const a=i/n*TAU,r=(d.r+e)*d.kn[i%n];c[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}c.closePath()};
  c.strokeStyle='rgba(246,230,198,.5)';c.lineWidth=1.6;for(let i=0;i<n;i++){const a=i/n*TAU,r=d.r*d.kn[i];c.beginPath();c.moveTo(Math.cos(a)*(r+6),Math.sin(a)*(r+6));c.lineTo(Math.cos(a+.12)*(r-9),Math.sin(a+.12)*(r-9));c.stroke()}
  yol(0);c.fillStyle='#05030f';c.fill();c.strokeStyle='#8a4a6e';c.lineWidth=2.5;c.stroke();
  c.fillStyle='#fff6df';[[-10,-8,1.6],[9,-13,1],[13,7,1.8],[-4,12,1.1],[-17,6,.9]].forEach(([x,y,r],i)=>{c.globalAlpha=.5+.5*Math.sin(G.t*3+i*2+d.x);c.fillRect(x-r,y-r,r*2,r*2)});c.globalAlpha=1;
  if(d.dk>0){c.strokeStyle=KREM;c.lineWidth=3.5;c.lineCap='round';for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(-26+Math.abs(i)*5,i*11);c.lineTo(26-Math.abs(i)*5,i*11+7);c.stroke()}}c.restore()}
function yamaCiz(y){c.save();c.translate(y.x,y.y);c.rotate(y.a);c.fillStyle='rgba(8,2,12,.35)';c.fillRect(-30,-28,64,64);c.fillStyle=RENK[y.c].d;c.globalAlpha=.85;c.fillRect(-32,-32,64,64);c.globalAlpha=1;c.setLineDash([7,5]);c.strokeStyle=KREM;c.lineWidth=2.4;c.strokeRect(-27,-27,54,54);c.setLineDash([]);c.globalAlpha=.4;c.drawImage(desenResim((y.c*3+Math.floor(y.x))%16,KREM),-18,-18,36,36);c.restore()}

function yaratikCiz(y){
  const b=.25+.75*Math.min(1,y.d||1);const T=y.t;
  if(y.k==='ana'){const f=y.hal==='atil'?.75:1+Math.sin(T*(y.hal==='nisan'?26:5))*.09;
    if(y.hal==='nisan'){c.strokeStyle='rgba(255,120,100,.55)';c.lineWidth=5;c.setLineDash([16,12]);c.lineDashOffset=-T*120;c.beginPath();c.moveTo(y.x,y.y);c.lineTo(y.x+Math.cos(y.a)*380,y.y+Math.sin(y.a)*380);c.stroke();c.setLineDash([])}
    koy(anaResim(y.sersem>0&&Math.floor(T*18)%2?1:0),y.x,y.y,1.12,Math.sin(T*1.4)*.08,f,1);
    c.strokeStyle=KREM;c.lineWidth=4;y.sar.forEach(([a,k])=>{c.save();c.translate(y.x,y.y+k);c.rotate(a);c.beginPath();c.ellipse(0,0,56,13,0,0,Math.PI);c.stroke();c.restore()});
    for(let i=0;i<y.mhp;i++){c.fillStyle=i<y.hp?'#ff6d55':'rgba(255,255,255,.18)';c.save();c.translate(y.x+(i-(y.mhp-1)/2)*18,y.y-84);c.rotate(Math.PI/4);c.fillRect(-5,-5,10,10);c.restore()}
    if(y.hal==='kemir')sayac(y.x,y.y,78,y.kt/y.ks);return}
  if(y.k==='makas'){if(y.hal==='bekle'){const x=kis(y.x,26,W-26),q=kis(y.y,UST+6,H-26);c.save();c.globalAlpha=.55+.45*Math.sin(T*16);c.strokeStyle='#ff7a66';c.lineWidth=3;c.setLineDash([12,14]);c.lineDashOffset=-T*90;c.beginPath();c.moveTo(x,q);c.lineTo(x+Math.cos(y.a)*230,q+Math.sin(y.a)*230);c.stroke();c.setLineDash([]);makasCiz(x,q,.8,y.a,.85);c.restore();return}
    makasCiz(y.x,y.y,.25+.55*Math.abs(Math.sin(T*9)),y.a,1.1);return}
  if(y.k==='koza'){const a=Math.sin(T*(y.om<4?22:4))*.1+(y.cd>0?ara(-.25,.25):0);koy(resim('koza',mod(Math.floor(T*2.5),4)),y.x,y.y,b*1.15,a);return}
  if(y.k==='diken'){koy(resim('diken',DUZ),y.x,y.y,b*(y.om<2?y.om/2:1),T*.5);return}
  if(y.k==='orumcek'){c.strokeStyle='rgba(246,230,198,.25)';koy(resim('orumcek',0),y.x,y.y,b*.95,y.a+Math.PI/2+Math.sin(T*14)*.08);return}
  const ke=y.hal==='kemir',yk=!ke&&y.om<2.5;let sx=1,sy=1,a=0,dy=0;
  if(y.k==='tirtil'){for(let i=2;i>=0;i--){const z=y.iz[Math.min(y.iz.length-1,i*9)]||y;koy(resim('halka',y.seg[i]),z.x,z.y+Math.sin(T*9-i)*2,.8*b)}const z=y;c.fillStyle='#2b1230';const q=y.a;for(const s of[-.6,.6]){c.beginPath();c.arc(z.x+Math.cos(q+s)*9,z.y+Math.sin(q+s)*9+Math.sin(T*9)*2,2.8,0,TAU);c.fill()}if(ke)sayac(y.x,y.y,30,y.kt/y.ks);return}
  let im;if(y.k==='altin'){im=resim('kelebek',JOKER);sx=.55+.45*Math.abs(Math.sin(T*13));c.fillStyle='rgba(255,220,120,.16)';c.beginPath();c.arc(y.x,y.y,34+Math.sin(T*8)*4,0,TAU);c.fill();a=Math.sin(T*3)*.2}
  else if(y.k==='buka'){im=resim('bocek',y.c);sy=1+Math.sin(T*8)*.04;if(y.rt<.35)sx=.9+.1*Math.sin(T*50)}
  else{im=resim(bocekAd[y.c],y.c);
    if(y.c===0)a=(ke?0:y.a+Math.PI/2)+Math.sin(T*9)*.07;else if(y.c===1){sx=ke?.5+.08*Math.sin(T*9):.62+.38*Math.abs(Math.sin(T*8));a=Math.sin(T*2.3)*.25}else if(y.c===2){dy=Math.sin(T*22)*1.6;a=kis(y.vx/700,-.4,.4)}else a=Math.sin(T*1.9)*.5}
  if(G.don>0){c.globalAlpha=.75}
  if(yk)a+=Math.sin(T*30)*.07;koy(im,y.x,y.y+dy,b*(ke?1.05+Math.sin(T*24)*.05:1),a,sx,sy);c.globalAlpha=1;
  if(ke)sayac(y.x,y.y,33,y.kt/y.ks)}
function sayac(x,y,r,o){c.lineWidth=5;c.strokeStyle='rgba(8,2,12,.55)';c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();c.strokeStyle=o>.6&&Math.floor(G.t*10)%2?'#fff':'#ff6d55';c.beginPath();c.arc(x,y,r,-Math.PI/2,-Math.PI/2+TAU*o);c.stroke()}
function igneCiz(N){const g=IGNE.find(i=>i.id===G.igne),b=G.igne==='cuvaldiz'?1.45:1;c.save();c.translate(N.x,N.y);c.rotate(N.a+(N.sers>0?Math.sin(N.sers*50)*.5:0));c.scale(b,b);
  const p=()=>{c.beginPath();c.moveTo(14,0);c.quadraticCurveTo(-6,-3.6,-34,-4.6);c.quadraticCurveTo(-41,0,-34,4.6);c.quadraticCurveTo(-6,3.6,14,0)};
  c.save();c.translate(2,6);p();c.fillStyle='rgba(8,2,12,.5)';c.fill();c.restore();p();c.fillStyle=g.c;c.fill();c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.moveTo(13,0);c.quadraticCurveTo(-6,-3,-30,-3.2);c.lineTo(-30,-1.2);c.closePath();c.fill();c.fillStyle='#2b1230';c.beginPath();c.ellipse(-31,0,5,1.7,0,0,TAU);c.fill();
  if(G.igne==='tig'){c.strokeStyle=g.c;c.lineWidth=3;c.beginPath();c.arc(9,-3,5,.8,4.2);c.stroke()}c.restore()}

function metin(s,x,y,b,r=KREM,hz='center',f=YAZI,go=true){c.font=(f===GOVDE?'800 ':'')+b+'px '+f;c.textAlign=hz;c.textBaseline='middle';if(go){c.lineWidth=Math.max(3,b*.2);c.lineJoin='round';c.strokeStyle='rgba(20,8,26,.85)';c.strokeText(s,x,y)}c.fillStyle=r;c.fillText(s,x,y)}
const sayi=n=>Math.round(n).toLocaleString('tr-TR');

function ciz(){
  c.setTransform(1,0,0,1,0,0);const no=G?G.bant:1;if(kumasNo!==no){kumasNo=no;kumas=kumasYap(no)}c.drawImage(kumas,0,0);if(!G)return;
  const k=S*DPR,q=G.sarsinti||0;c.setTransform(k,0,0,k,ara(-q,q)*k,ara(-q,q)*k);
  G.yama.forEach(yamaCiz);G.delik.forEach(delikCiz);
  for(const f of G.fx){const o=f.t/.5;if(f.k==='halka'){c.globalAlpha=(1-o)*.5;c.fillStyle=f.c;c.beginPath();f.P.forEach((p,i)=>c[i?'lineTo':'moveTo'](p.x,p.y));c.closePath();c.fill();c.globalAlpha=1-o;c.strokeStyle=KREM;c.lineWidth=3+6*(1-o);c.stroke();c.globalAlpha=1}
    else if(f.k==='gevsek'){c.globalAlpha=(1-o)*.7;ipCiz(f.P,f.P[0].s,'#c9b2c0',.8);c.globalAlpha=1}
    else if(f.k==='dalga'){c.globalAlpha=1-o;c.strokeStyle=KREM;c.lineWidth=10*(1-o);c.beginPath();c.arc(f.x,f.y,f.r*(1-(1-o)*(1-o)),0,TAU);c.stroke();c.globalAlpha=1}}
  for(const m of G.mak)if(m.hal===0){ipCiz(m.Y,m.kuy,KREM,1.15);let n=0;for(const b of m.bon)if(b.al)n++;const p=konum(m.Y,m.kuy);for(const b of m.bon)if(!b.al)boncukCiz(b.x,b.y,b.c,1.1,b.k);let j=0;for(const b of m.bon)if(b.al){const z=konum(m.Y,Math.min(m.son,m.kuy+(n-1-j)*13));boncukCiz(z.x,z.y,b.c,1.15,b.k);j++}}
  // ip
  if(G.mod==='oyun'&&G.bitti!==2){const u=kullan()/G.L,ger=G.bon.length&&u>.82;
    if(G.yol.length){const N=G.n,uc={x:N.x-Math.cos(N.a)*30,y:N.y-Math.sin(N.a)*30};c.globalAlpha=G.bon.length?1:.55;ipCiz(G.yol,G.yol[0].s,ger?(Math.floor(G.t*14)%2?'#ffffff':'#ffb09a'):KREM,G.bon.length?1:.75);c.globalAlpha=1}
    G.bon.forEach((b,i)=>{const z=1+.35*Math.max(0,1-b.t);if(b.olgun){c.fillStyle='rgba(255,233,166,.3)';c.beginPath();c.arc(b.x,b.y,19,0,TAU);c.fill()}boncukCiz(b.x,b.y,b.c,z*1.12,b.k)})}
  for(const y of G.yar)if(y.k!=='ana')yaratikCiz(y);for(const y of G.yar)if(y.k==='ana')yaratikCiz(y);
  if(G.mod==='oyun'&&G.bitti!==2){const N=G.n;igneCiz(N);
    if(G.bon.length){const u=kis(kullan()/G.L,0,1);c.lineWidth=4;c.strokeStyle='rgba(8,2,12,.5)';c.beginPath();c.arc(N.x,N.y,30,0,TAU);c.stroke();c.strokeStyle=u>.82?'#ff8d74':KREM;c.beginPath();c.arc(N.x,N.y,30,-Math.PI/2,-Math.PI/2+TAU*(1-u));c.stroke();
      if(G.son&&G.son.m>1)metin('×'+G.son.m,N.x+(N.x>W-90?-46:46),N.y+26,20+Math.min(16,G.son.m),ALTIN)}}
  for(const f of G.fx)if(f.k==='t'){const o=1-f.t/f.o;c.globalAlpha=o;c.strokeStyle=f.c;c.lineWidth=2.4;const r=f.r*o+1;c.beginPath();c.moveTo(f.x-r,f.y-r);c.lineTo(f.x+r,f.y+r);c.moveTo(f.x+r,f.y-r);c.lineTo(f.x-r,f.y+r);c.stroke()}c.globalAlpha=1;
  if(G.olay&&G.olay.id==='sis'&&!G.bitti){const g=c.createRadialGradient(G.n.x,G.n.y,130,G.n.x,G.n.y,340);g.addColorStop(0,'rgba(190,175,205,0)');g.addColorStop(1,'rgba(150,135,170,.93)');c.fillStyle=g;c.fillRect(-20,-20,W+40,H+40)}
  if(G.don>0){c.fillStyle='rgba(200,230,255,.13)';c.fillRect(-20,-20,W+40,H+40)}
  // çekiş sonucu
  for(const m of G.mak)if(m.hal>0){const x=kis(m.x,120,W-120),y=kis(m.y,UST+150,H-ALT-50),h=m.h;let car=1+h.ek+(h.gergin?2+4*(G.hed.gergin||0):0)+(h.ds.length&&G.hed.zincir?h.m-1-h.ek-(h.gergin?2+4*(G.hed.gergin||0):0)-h.ds.reduce((a,i)=>a+desenM(i),0):0);
    const son=m.hal===2;for(let i=0;i<m.i;i++)car+=desenM(h.ds[i]);
    if(!son){metin(sayi(h.t),x-6,y,34,KREM,'right');if(h.m>1)metin('×'+car,x+6,y,38+Math.min(14,car),ALTIN,'left');const son4=h.ds.slice(Math.max(0,m.i-4),m.i);son4.forEach((d,i)=>{metin(DESEN[d].ad,x,y-44-(son4.length-1-i)*28,i===son4.length-1?30:22,KREM)})}
    else{const e=m.t/.9,b=34+Math.min(46,Math.log10(Math.max(10,h.p))*11);c.globalAlpha=1-Math.max(0,e-.6)/.4;metin('+'+sayi(h.p),x,y-(e*30),b*(1+.35*Math.max(0,1-e*7)),h.m>=6?ALTIN:KREM);c.globalAlpha=1}}
  for(const y of G.yazi){const o=y.t/y.o;c.globalAlpha=1-Math.max(0,o-.6)/.4;const b=y.b*(1+.4*Math.max(0,1-y.t*8));c.font=b+'px '+YAZI;const g=c.measureText(y.s).width/2+12;metin(y.s,g*2>W?W/2:kis(y.x,g,W-g),y.y,b,y.c)}c.globalAlpha=1;
  if(G.mod==='oyun')gosterge();
  if(G.bitti===2){const o=kis(G.bitT/1.9,0,1);c.fillStyle='#05030f';const n=26;for(const s of[-1,1]){c.beginPath();for(let i=0;i<=n;i++){const y=i/n*H,w=(W/2+30)*o*o*(.75+.25*Math.abs(Math.sin(i*2.7)));c.lineTo(W/2+s*w,y)}c.lineTo(W/2,H);c.lineTo(W/2,0);c.fill()}}
}
function istekCiz(x,y,b){const d=G.istek,p=d.p,n=p.length,ar=b*1.25;const par=G.istekPar;
  const im=desenResim(DI[d.id],KREM);c.font=b*.95+'px '+YAZI;const yz='İstek: '+d.ad,yw=c.measureText(yz).width,top=b*1.7+yw+14+n*ar;let X=x-top/2;
  c.fillStyle=G.istekHazir?'rgba(181,39,58,.95)':'rgba(20,8,26,.72)';kutu(X-12,y-b*.95,top+24,b*1.9,8);c.fill();if(par>0){c.strokeStyle=ALTIN;c.lineWidth=4*par;c.stroke()}
  c.drawImage(im,X,y-b*.62,b*1.25,b*1.25);X+=b*1.7;metin(yz,X,y+1,b*.95,KREM,'left',YAZI,false);X+=yw+14+ar/2;
  for(let i=0;i<n;i++){const h=p[i],r=G.istekB&&G.istekB[h]!==undefined&&G.istekN>0?renk(G.istekB[h]):null,ol=i<G.istekN;sekil(X+i*ar,y,b*.42,'ABCD'.indexOf(h),r,ol);if(!ol&&i===G.istekN){c.strokeStyle=ALTIN;c.lineWidth=2;c.beginPath();c.arc(X+i*ar,y,b*(.56+.05*Math.sin(G.t*7)),0,TAU);c.stroke()}}}
// A dolu yuvarlak, B halka, C dolu baklava, D boş baklava
function sekil(x,y,r,t,renk,dolu){c.save();c.translate(x,y);if(t>1)c.rotate(Math.PI/4),r*=.86;c.beginPath();t>1?c.rect(-r,-r,r*2,r*2):c.arc(0,0,r,0,TAU);c.globalAlpha=dolu?1:renk?.55:.85;const f=renk||KREM;if(t%2===0){c.fillStyle=f;c.fill()}else{c.strokeStyle=f;c.lineWidth=r*.55;c.beginPath();t>1?c.rect(-r*.75,-r*.75,r*1.5,r*1.5):c.arc(0,0,r*.75,0,TAU);c.stroke()}c.restore()}
function kutu(x,y,w,h,r){c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)}
function gosterge(){
  const ks=DAR?(W-24)/KOLON:Math.min(6.2,(W-640)/KOLON),kw=ks*KOLON,kx=(W-kw)/2,ky=(DAR?60/S:14)+GUV,yk=(DAR?31/S:36)+GUV;
  c.fillStyle='rgba(12,4,18,.8)';kutu(kx-5,ky-5,kw+10,ks*7+10,4);c.fill();c.fillStyle='rgba(246,230,198,.09)';for(let i=0;i<KOLON;i+=2)for(let y=0;y<7;y++)if((i/2+y)%2)c.fillRect(kx+i*ks,ky+y*ks,ks,ks);
  bantCiz(c,G.kilim[G.kilim.length-1],kx,ky,ks,true);if(G.kilimPar>0){c.globalAlpha=G.kilimPar*.7;c.fillStyle='#fff';c.fillRect(kx,ky,kw*G.ilerleme,ks*7);c.globalAlpha=1}
  if(!G.boss&&G.ilerleme<1){const q=Math.max(0,Math.round((1-G.ilerleme)*G.hedef));metin(sayi(q)+' kaldı',kx+kw-6,ky+ks*3.5,DAR?17:18,KREM,'right',GOVDE)}
  G.gos=(G.gos||0)+(G.puan-(G.gos||0))*.18;if(G.puan-G.gos<1)G.gos=G.puan;metin(sayi(G.gos),16,yk,DAR?32:36,KREM,'left');if(!DAR)metin(G.bant+'. bant'+(G.gece>1?', '+G.gece+'. gece':''),16,yk+32,18,'#d9bfcf','left',GOVDE);
  // kumaş canı
  const n=G.maks,b=DAR?17:20,dug=(DAR?118:128)/S*(DAR?.98:.95),x0=W-dug-n*(b+5);const kal=n-G.delik.length;
  for(let i=0;i<n;i++){const x=x0+i*(b+5),y=yk-b/2,v=i<kal;const t=kal<=2&&v?Math.sin(G.t*9)*1.6:0;c.fillStyle=v?(kal<=2?'#ff6d55':AL):'#05030f';c.fillRect(x,y+t,b,b);c.setLineDash([3.5,2.5]);c.strokeStyle=v?KREM:'#8a4a6e';c.lineWidth=1.6;c.strokeRect(x+3,y+3+t,b-6,b-6);c.setLineDash([])}
  if(!G.boss||G.bon.length)istekCiz(W/2,(DAR?ky+ks*7+28:ky+ks*7+26),DAR?21:21);
  // alt şerit: eldeki dizi
  if(G.bon.length&&G.son){const m=G.bon.length,a=Math.min(27,(W-230)/m),y=H-19,X=W/2-(m-1)*a/2-50;c.fillStyle='rgba(20,8,26,.9)';kutu(X-26,y-19,(m-1)*a+190,38,8);c.fill();G.bon.forEach((q,i)=>boncukCiz(X+i*a,y,q.c,.95,q.k));metin(sayi(G.son.t)+(G.son.m>1?' × '+G.son.m:''),X+(m-1)*a+26,y+1,24,G.son.m>1?ALTIN:KREM,'left',YAZI,false)}
  const orta=H*(DAR?.36:.4);
  if(G.afis){const t=G.afis.t,o=Math.min(1,t*4,(3-t)*2.5);c.globalAlpha=Math.max(0,o);c.fillStyle='rgba(140,26,48,.93)';c.fillRect(-20,orta-56,W+40,112);c.setLineDash([12,8]);c.strokeStyle=KREM;c.lineWidth=2.5;c.strokeRect(-30,orta-48,W+60,96);c.setLineDash([]);const yy=(1-Math.min(1,t*3))**2*60;metin(G.afis.ad,W/2-yy,orta-14,44,KREM,'center',YAZI,false);satir(G.afis.alt,W/2+yy,orta+24,DAR?19:21,W-30);c.globalAlpha=1}
  if(G.kesif&&!G.afis){const t=G.kesif.t,o=Math.min(1,t*5,(3-t)*3),x=DAR?W/2:W-150,y=DAR?H-ALT-64:H-ALT-74;c.globalAlpha=Math.max(0,o);c.fillStyle='rgba(246,230,198,.96)';kutu(x-135,y-38,270,76,6);c.fill();c.drawImage(desenResim(G.kesif.i,AL),x-125,y-28,56,56);metin('Yeni desen',x-58,y-15,17,'#8f1d3a','left',GOVDE,false);metin(DESEN[G.kesif.i].ad,x-58,y+12,28,'#2b1230','left',YAZI,false);c.globalAlpha=1}
  if(G.ip&&!G.afis){const y=H-ALT-(DAR?34:30)-(G.kesif&&DAR?90:0),o=Math.min(1,G.ip.t*4);c.globalAlpha=o;c.font='800 '+(DAR?20:22)+'px '+GOVDE;const st=bol(G.ip.s,W-60),bb=DAR?25:27,w=Math.max(...st.map(s=>c.measureText(s).width))+36,h=st.length*bb+16;c.fillStyle='rgba(246,230,198,.96)';kutu(W/2-w/2,y-h+18,w,h,6);c.fill();st.forEach((s,i)=>metin(s,W/2,y-h+18+8+bb*(i+.5),DAR?20:22,'#2b1230','center',GOVDE,false));c.globalAlpha=1}
  if(kal<=1&&!G.bitti){const g=c.createRadialGradient(W/2,H/2,Math.min(W,H)*.4,W/2,H/2,Math.max(W,H)*.65);g.addColorStop(0,'rgba(200,20,50,0)');g.addColorStop(1,`rgba(200,20,50,${.28+.12*Math.sin(G.t*6)})`);c.fillStyle=g;c.fillRect(0,0,W,H)}
}
function bol(s,w){const r=[];let t='';for(const k of s.split(' ')){if(t&&c.measureText(t+' '+k).width>w){r.push(t);t=k}else t=t?t+' '+k:k}r.push(t);return r}
function satir(s,x,y,b,w){c.font='800 '+b+'px '+GOVDE;let k=b;const g=c.measureText(s).width;if(g>w)k=b*w/g;metin(s,x,y,k,KREM,'center',GOVDE,false)}
