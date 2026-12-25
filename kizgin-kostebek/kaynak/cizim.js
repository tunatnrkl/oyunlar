// Çizim: oyunun durumunu okur, değiştirmez
const RENK=[ // toprak, koyu, açık, arka duvar, karanlık
 ['#a5613a','#8a4b2d','#c57f4c','#4b2a26','#1d1015'],['#9d5a5e','#82454d','#bd7a74','#432735','#1b0f19'],['#74798c','#5c6075','#959bab','#30303f','#13131c'],
 ['#6c57a6','#544289','#9480cc','#2d2350','#120d24'],['#c09a63','#a07c4b','#dcbc86','#54402f','#1f1613'],['#5d3341','#46242f','#80495a','#2a141c','#14080c'],['#8b2b30','#6b1c26','#b5423a','#3b0f1a','#19060b']];
const MRENK={a:['#2b2933','#5f5c70'],b:['#e97f3a','#ffc08a'],c:['#b9d0da','#ffffff'],d:['#c04a36','#f09a78'],e:['#dfe9fb','#ffffff'],f:['#ffc928','#fff3a6'],g:['#ee2458','#ff9db4'],h:['#79e6fb','#ffffff'],
 za:['#3f9d6b','#a6f0b8'],ga:['#ff9f1a','#fff0a0'],ks:['#3a3f6b','#a9b6ff'],gg:['#4527a0','#ff8af0']};
const C={B:48,d:1,kx:16,ky:0,par:[],yaz:[],sars:0,az:matchMedia('(prefers-reduced-motion:reduce)').matches,on:new Map(),t:0,dal:0};
const kar=(a,b,t)=>{const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),x=p(a),y=p(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const cs=(x,y,s=0)=>{let h=Math.imul(x*374761393+y*668265263+s*982451653,1274126177);h=Math.imul(h^h>>>13,1103515245);return((h^h>>>16)>>>0)/4294967296};
function spr(ad,w,h,f){const k=ad+'@'+C.B*C.d;let c=C.on.get(k);if(!c){c=document.createElement('canvas');const z=C.B*C.d;c.width=Math.ceil(w*z);c.height=Math.ceil(h*z);const g=c.getContext('2d');g.scale(z,z);f(g);C.on.set(k,c)}return c}
const yol=(g,p)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()};
const daire=(g,x,y,r,r2=r,a=0)=>{g.beginPath();g.ellipse(x,y,r,r2,a,0,7);g.fill()};
const kutu=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
function toprak(k,v){return spr('t'+k+v,1,1,g=>{const R=RENK[k];g.fillStyle=R[0];g.fillRect(0,0,1,1);const r=i=>cs(i,v*7+k*31,5);
 for(let i=0;i<4;i++){g.fillStyle=i%2?R[1]:R[2];g.globalAlpha=.42;daire(g,.14+r(i)*.72,.14+r(i+9)*.72,.045+r(i+20)*.075,.04+r(i+30)*.045,r(i+4)*3)}g.globalAlpha=.55;g.lineCap='round';g.lineWidth=.035;
 g.strokeStyle=R[1];if(k==1){g.beginPath();g.moveTo(0,.3+r(1)*.1);g.bezierCurveTo(.3,.15,.6,.55,1,.35);g.moveTo(0,.8);g.bezierCurveTo(.3,.65,.7,.95,1,.75);g.stroke()}
 if(k==2||k==5){g.beginPath();g.moveTo(r(2),0);g.lineTo(.4+r(3)*.2,.4);g.lineTo(r(5)*.4,.7);g.moveTo(.45,.42);g.lineTo(.9,.6+r(6)*.2);g.stroke()}
 if(k==3&&v<3){g.fillStyle=R[2];g.globalAlpha=.6;const x=.2+r(7)*.5;yol(g,[[x,.75],[x+.08,.4],[x+.17,.3],[x+.2,.72]]);g.fill();g.fillStyle='#c9b8ff';yol(g,[[x+.08,.4],[x+.17,.3],[x+.12,.74]]);g.fill()}
 if(k==4&&v==1){g.globalAlpha=.8;g.strokeStyle='#f3e2bd';g.lineWidth=.08;g.beginPath();g.moveTo(.25,.7);g.lineTo(.7,.35);g.stroke();g.fillStyle='#f3e2bd';for(const[a,b]of[[.2,.68],[.27,.77],[.68,.27],[.77,.36]])daire(g,a,b,.075)}
 if(k>=5&&v%2){g.globalAlpha=.75;g.strokeStyle=k==6?'#ff8a35':'#d8432b';g.lineWidth=.03;g.beginPath();g.moveTo(.1,.2+r(8)*.3);g.lineTo(.4,.5);g.lineTo(.6,.42);g.lineTo(.92,.8);g.stroke()}g.globalAlpha=1})}
const duvar=(k,v)=>spr('d'+k+v,1,1,g=>{const R=RENK[k];g.fillStyle=R[3];g.fillRect(0,0,1,1);g.fillStyle=R[1];g.globalAlpha=.16;for(let i=0;i<3;i++)daire(g,cs(i,v,k)*.8+.1,cs(v,i,k+3)*.8+.1,.1,.06,i)});
// köşe yumuşatma: katının dışa bakan köşesini duvar rengiyle örter
const kose=(k,q)=>spr('k'+k+q,.34,.34,g=>{const r=.34;g.fillStyle=RENK[k][3];g.beginPath();const X=q%2?0:r,Y=q>1?0:r,cx=q%2?r:0,cy=q>1?r:0;g.moveTo(cx,cy);g.lineTo(X,cy);g.arc(X,Y,r,cy>Y?Math.PI/2:-Math.PI/2,cx>X?0:Math.PI,(q==1||q==2)?(q==2):(q==0));g.closePath();
 g.clearRect(0,0,r,r);g.rect(0,0,r,r);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(X,Y,r,0,7);g.fill()});
const HAMB={a:[[.34,.38,.17],[.62,.32,.14],[.58,.64,.19],[.3,.68,.12]],b:[[.35,.35,.18],[.66,.42,.15],[.45,.68,.17]],c:[[.33,.4,.17],[.65,.35,.16],[.55,.68,.16]],d:[[.34,.36,.19],[.66,.55,.19],[.34,.7,.12]],e:[[.4,.45,.24],[.66,.62,.18]],f:[[.36,.4,.2],[.66,.36,.14],[.6,.66,.18]],g:[[.38,.42,.22],[.68,.62,.17]],h:[[.5,.5,.31]]};
function tane(g,id,x,y,r,s){const[a,b]=MRENK[id],n={a:7,b:8,c:4,d:5,e:4,f:9,g:6,h:0}[id];g.lineJoin='round';g.lineWidth=.035;g.strokeStyle='#1b0d14aa';let p=[];
 if(id=='h')p=[[x-r*.62,y-r*.8],[x+r*.62,y-r*.8],[x+r,y-r*.2],[x,y+r],[x-r,y-r*.2]];
 else if(id=='e')p=[[x-r*.35,y-r*1.15],[x+r*.45,y-r*.5],[x+r*.35,y+r*.95],[x-r*.6,y+r*.6]];
 else for(let i=0;i<n;i++){const u=i/n*6.283+s+(id=='c'?.6:0),q=r*(id=='g'?1:.88+cs(i,s*9|0,2)*.26);p.push([x+Math.cos(u)*q,y+Math.sin(u)*q])}
 g.fillStyle=a;yol(g,p);g.fill();g.save();g.clip();g.fillStyle='#00000030';daire(g,x+r*.5,y+r*.65,r*.95);g.fillStyle=b;if(id=='h'){yol(g,[[x-r*.62,y-r*.8],[x-r*.1,y-r*.8],[x-r*.3,y-r*.2],[x-r,y-r*.2]]);g.fill();g.globalAlpha=.55;yol(g,[[x-r*.3,y-r*.2],[x+r*.3,y-r*.2],[x,y+r]]);g.fill()}else if(id=='g'){yol(g,[[x-r*.5,y-r*.5],[x+r*.4,y-r*.6],[x,y]]);g.fill()}else daire(g,x-r*.32,y-r*.38,r*.38,r*.24,-.6);if(id=='b'){g.fillStyle='#4fb8a0';g.globalAlpha=.9;daire(g,x+r*.45,y+r*.3,r*.3,r*.2,.5)}g.restore();yol(g,p);g.stroke()}
const madenS=(id,v)=>spr('m'+id+v,1,1,g=>{HAMB[id].forEach(([x,y,r],i)=>tane(g,id,v?1-x:x,y,r,i+v))});
// yük simgesi: ham, alaşım, külçe, heykel
function esya(g,id,t){const al=CEVHER[id].n,u=CEVHER[id].u;const R=MRENK[id]||[MRENK[al[0]][0],MRENK[al[1]][0]],[a,b]=R;g.lineJoin='round';g.strokeStyle='#1b0d14';g.lineWidth=.05;
 if(!t&&!al)return HAMB[id].forEach(([x,y,r],i)=>tane(g,id,x,y,r*1.12,i));
 if(!t){ // alaşım: iki renkli külçe mührü
  const n=u?8:6,p=[];for(let i=0;i<n*(u?2:1);i++){const w=i/(n*(u?2:1))*6.283-.52,q=u&&i%2?.32:.4;p.push([.5+Math.cos(w)*q,.5+Math.sin(w)*q])}g.fillStyle=a;yol(g,p);g.fill();g.save();g.clip();g.fillStyle=b;g.beginPath();g.moveTo(1,0);g.bezierCurveTo(.2,.3,.8,.7,0,1);g.lineTo(1,1);g.fill();g.fillStyle='#ffffff66';daire(g,.36,.3,.13,.06,-.6);g.restore();yol(g,p);g.stroke();
  if(u){g.fillStyle='#fff';yild(g,.5,.5,.15)}return}
 const c=al&&!u?kar(a,b,.5):a,l=kar(c,'#ffffff',.5),k=kar(c,'#1b0d14',.35);
 if(t==1){g.fillStyle=c;yol(g,[[.08,.74],[.22,.36],[.78,.36],[.92,.74]]);g.fill();g.fillStyle=l;yol(g,[[.22,.36],[.3,.24],[.7,.24],[.78,.36]]);g.fill();g.fillStyle=k;yol(g,[[.08,.74],[.12,.64],[.88,.64],[.92,.74]]);g.fill();yol(g,[[.08,.74],[.22,.36],[.3,.24],[.7,.24],[.78,.36],[.92,.74]]);g.stroke();return}
 g.fillStyle=k;kutu(g,.2,.74,.6,.16,.04);g.fill();g.stroke();g.fillStyle=c;g.beginPath();g.moveTo(.27,.75);g.lineTo(.27,.4);g.arc(.5,.36,.23,Math.PI,0);g.lineTo(.73,.75);g.closePath();g.fill();g.stroke();g.fillStyle=l;daire(g,.4,.27,.07,.05,-.6);daire(g,.5,.5,.13,.09);g.fillStyle='#1b0d14';daire(g,.41,.38,.035);daire(g,.59,.38,.035);daire(g,.5,.46,.05,.035)}
const yild=(g,x,y,r)=>{const p=[];for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?r*.36:r;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}yol(g,p);g.fill()};
const simgeler={};
function simge(id,t){const k=id+t;if(!simgeler[k]){const c=document.createElement('canvas');c.width=c.height=88;const g=c.getContext('2d');g.scale(88,88);esya(g,id,t);simgeler[k]=c.toDataURL()}return simgeler[k]}

function makine(g,isi,t,yon,kazi,B){ // kahraman: köstebek suratlı kazıcı; ısındıkça kızarır ve kızar
 const h=isi/100,ren=h<.45?kar('#22b5a4','#f0a13a',h/.45):kar('#f0a13a','#f2331d',(h-.45)/.55),ko=kar(ren,'#1b0d14',.38),ac=kar(ren,'#ffffff',.4),z=kazi?t*30:t*3;
 g.save();if(yon==4)g.scale(-1,1);else if(yon==3)g.rotate(Math.PI/2);else if(yon==1)g.rotate(-Math.PI/2);
 const ti=kazi&&!C.az?Math.sin(t*70)*.018:0;g.translate(ti,ti);g.lineJoin='round';g.lineWidth=.045;g.strokeStyle='#1b0d14';
 // palet
 g.fillStyle='#33252f';kutu(g,-.42,.2,.66,.24,.12);g.fill();g.stroke();g.fillStyle='#8d7f88';for(let i=0;i<3;i++)daire(g,-.29+i*.2,.32,.065);
 // egzoz
 g.fillStyle='#6b5a63';kutu(g,-.44,-.4,.1,.26,.03);g.fill();g.stroke();
 // burun matkap
 g.fillStyle='#d9d3cc';yol(g,[[.2,-.24],[.27,-.24],[.56,.02],[.27,.27],[.2,.27]]);g.fill();g.save();g.clip();g.strokeStyle='#8b8088';g.lineWidth=.055;for(let i=0;i<5;i++){const x=.14+((i*.11+z*.05)%.55);g.beginPath();g.moveTo(x,-.3);g.lineTo(x+.1,.32);g.stroke()}g.fillStyle='#ffffff77';yol(g,[[.2,-.2],[.27,-.2],[.5,0],[.2,-.06]]);g.fill();if(h>.6){g.fillStyle='rgba(255,90,20,'+(h-.5)+')';g.fillRect(.1,-.4,.6,.9)}g.restore();yol(g,[[.2,-.24],[.27,-.24],[.56,.02],[.27,.27],[.2,.27]]);g.stroke();
 // gövde
 const gv=()=>{g.beginPath();g.moveTo(-.4,.26);g.lineTo(-.4,-.08);g.quadraticCurveTo(-.38,-.36,-.06,-.36);g.quadraticCurveTo(.25,-.36,.27,-.06);g.lineTo(.27,.26);g.closePath()};
 g.fillStyle=ren;gv();g.fill();g.save();g.clip();g.fillStyle=ko;g.fillRect(-.5,.13,.9,.2);g.fillStyle=ac;daire(g,-.17,-.29,.17,.06,-.12);g.fillStyle='#ffe9c6';daire(g,.24,.1,.17,.14);g.restore();gv();g.stroke();
 // pençe
 const p=kazi?Math.sin(t*24)*.09:Math.sin(t*4)*.015;g.save();g.translate(-.08,.13);g.rotate(p*4);g.fillStyle='#ffd9b8';g.beginPath();g.ellipse(.07,.06,.14,.085,.3,0,7);g.fill();g.stroke();g.fillStyle='#fff';for(let i=0;i<3;i++){yol(g,[[.15+i*.01,.02+i*.05],[.27,.05+i*.055],[.15,.07+i*.05]]);g.fill()}g.restore();
 // göz
 const kir=(t%3.7)<.11&&h<.7;g.fillStyle='#fff';if(!kir){daire(g,.06,-.13,.115);daire(g,.22,-.13,.075,.1);g.lineWidth=.025;g.beginPath();g.arc(.06,-.13,.115,0,7);g.stroke();g.fillStyle='#1b0d14';daire(g,.095,-.12,.05);daire(g,.235,-.12,.04)}else{g.beginPath();g.moveTo(-.04,-.12);g.lineTo(.16,-.12);g.stroke()}
 // kaş: ısındıkça çatılır
 const e=h*.14;g.lineWidth=.06;g.lineCap='round';g.beginPath();g.moveTo(-.06,-.27-e*.35);g.lineTo(.13,-.26+e);g.moveTo(.18,-.25+e);g.lineTo(.29,-.26-e*.2);g.stroke();
 g.restore()}

function boyut(tv){const w=innerWidth,h=innerHeight;C.d=Math.min(2,devicePixelRatio||1);tv.width=w*C.d;tv.height=h*C.d;C.w=w;C.h=h;const B=Math.round(Math.max(34,Math.min(62,Math.min(w/8.6,h/13))));if(B!=C.B){C.B=B;C.on.clear()}}
const parca=(x,y,vx,vy,o,r,renk,g=9,tip=0)=>{if(C.par.length<420)C.par.push({x,y,vx,vy,o,o0:o,r,renk,g,tip})};
const sac=(x,y,n,renk,h=4,r=.09,g=9,tip=0)=>{for(let i=0;i<n;i++){const a=Math.random()*6.28,v=h*(.3+Math.random()*.7);parca(x,y,Math.cos(a)*v,Math.sin(a)*v-h*.3,.35+Math.random()*.5,r*(.5+Math.random()*.8),Array.isArray(renk)?renk[Math.random()*renk.length|0]:renk,g,tip)}};
const yazi=(x,y,s,renk='#fff3d9',b=1)=>C.yaz.push({x,y,s,renk,b,o:1.25});
let F=null,FD,FI,FA;
function ciz(g,o,dt,us){const s=o.s,B=C.B,t=C.t+=dt,w=C.w,h=C.h,yer=s.mod=='ust';
 // kamera
 const hx=o.px+(yer?0:DX[o.yon]*.9),hy=yer?us.yerY:o.py+(o.vinc?-2:DY[o.yon]*1.1)+us.kay,kx=yer?us.yerX+EN/2:hx,k=1-Math.exp(-dt*(o.vinc?14:yer?5:6));C.kx+=(kx-C.kx)*k;C.ky+=(hy-C.ky)*k;
 const yw=w/B/2,yh=h/B/2,mx=yer?C.kx:(EN>w/B?Math.max(yw-1,Math.min(EN-yw+1,C.kx+.5)):EN/2);C.sars=Math.max(0,C.sars-dt*2.6);const ss=C.az?0:C.sars*C.sars*.35;
 const ox=(yer?C.kx+.5:mx)-yw+(Math.random()-.5)*ss,oy=C.ky+.5-yh+(Math.random()-.5)*ss;C.ox=ox;C.oy=oy;
 g.setTransform(C.d,0,0,C.d,0,0);const X=x=>Math.floor((x-ox)*B*C.d)/C.d,Y=y=>Math.floor((y-oy)*B*C.d)/C.d;C.X=X;C.Y=Y;
 const x0=Math.floor(ox)-1,x1=Math.ceil(ox+w/B)+1,y0=Math.floor(oy)-1,y1=Math.ceil(oy+h/B)+1;
 const kk=katOf(Math.max(1,C.ky));g.fillStyle=RENK[kk][4];g.fillRect(0,0,w,h);
 if(oy<1)gok(g,s,X,Y,w,t,o);
 // zemin
 const kt=(x,y)=>{const u=Math.min(BOY-2,Math.max(1,y+Math.floor((cs(x,Math.floor(y/2),1)-.5)*4)));return katOf(u)},G=s.G,H=s.H,z=B+1/C.d;
 const ac=(x,y)=>{if(y<1)return y==0;if(x<0||x>=EN||y>=BOY)return false;const i=y*EN+x;return G[i]&&'.CKMFEBA'.includes(H[i])};
 const isik=[];
 for(let y=Math.max(1,y0);y<=y1;y++)for(let x=x0;x<=x1;x++){const ic=x>=0&&x<EN&&y<BOY,i=y*EN+x,c=ic?H[i]:'X',go=ic&&G[i];const k=kt(x,y),sx=X(x),sy=Y(y),v=cs(x,y)*4|0;
  if(!go&&ic&&y>2&&!(G[i-1]||G[i+1]||G[i-EN]||G[i+EN]||G[i-EN-1]||G[i-EN+1]||G[i+EN-1]||G[i+EN+1]))continue;
  if(go&&'.CKLMFEBA'.includes(c)){g.drawImage(duvar(k,v),sx,sy,z,z);if(c=='L'){const d=ac(x,y-1)||H[i-EN]=='.'?.12+Math.sin(t*3+x)*.04:0;g.fillStyle='#f2541b';g.fillRect(sx,sy+d*B,z,z-d*B);g.fillStyle='#ffb02e';for(let j=0;j<2;j++){const u=(t*.35+cs(x,y,j))%1;daire(g,sx+(.2+cs(x,y,j+4)*.6)*B,sy+(.95-u*.7)*B,B*.1*(1-u)+1)}if(d){g.fillStyle='#ffd45e';g.fillRect(sx,sy+d*B,z,B*.09)}isik.push([x,y,1.7,'255,110,30'])}
   continue}
  g.drawImage(toprak(k,v),sx,sy,z,z);if(!ic||c=='X'){g.fillStyle='#140a10b8';g.fillRect(sx,sy,z,z);continue}
  if(!go)continue; // keşfedilmeyen hücrede hiçbir şey belli olmaz
  if(isMaden(c)){g.drawImage(madenS(c,v&1),sx,sy,B,B);if(cs(x,y,8)>.4&&c!='a'){const p=(t*.45+cs(x,y,3)*5)%2.2;if(p<.3){g.fillStyle='#fff';yild(g,sx+(.3+cs(x,y,4)*.4)*B,sy+(.3+cs(x,y,6)*.4)*B,Math.sin(p/.3*3.14)*B*.17)}}
   const son=s.yuk[s.yuk.length-1];if(s.mod=='kaz'&&son&&Math.abs(x-o.px)+Math.abs(y-o.py)<4.5){const b=o.birles(son,{id:c,t:0});if(b&&!b.yeni){g.strokeStyle='rgba(255,226,120,'+(.55+Math.sin(t*6)*.35)+')';g.lineWidth=Math.max(2,B*.055);kutu(g,sx+B*.07,sy+B*.07,B*.86,B*.86,B*.24);g.stroke()}}}
  else if(c=='G')g.drawImage(spr('G'+v,1,1,q=>{q.fillStyle='#3d3843';kutu(q,.03,.03,.94,.94,.16);q.fill();q.fillStyle='#565060';yol(q,[[.1,.14],[.6,.08],[.86,.3],[.5,.42],[.16,.36]]);q.fill();q.fillStyle='#2a2630';yol(q,[[.2,.92],[.5,.6],[.95,.55],[.9,.9]]);q.fill();q.fillStyle='#8a8397';for(let j=0;j<5;j++)daire(q,.15+cs(j,v)*.7,.15+cs(v,j)*.7,.025)}),sx,sy,B,B);
  else if(c=='W'){g.fillStyle='#2f9fe0';kutu(g,sx+B*.04,sy+B*.04,B*.92,B*.92,B*.3);g.fill();g.fillStyle='#8fe0ff';kutu(g,sx+B*.12,sy+B*(.13+Math.sin(t*2.4+x*2)*.03),B*.76,B*.16,B*.08);g.fill();g.fillStyle='#ffffffaa';const u=(t*.4+cs(x,y))%1;daire(g,sx+(.3+cs(x,y,2)*.4)*B,sy+(.85-u*.5)*B,B*.05)}
  else if(c=='Z'){const p=.5+Math.sin(t*3+x)*.5;g.fillStyle='#7fae2c';kutu(g,sx+B*.05,sy+B*.05,B*.9,B*.9,B*.3);g.fill();g.fillStyle='#cdf25a';daire(g,sx+B*(.35+p*.08),sy+B*.4,B*.17);daire(g,sx+B*.66,sy+B*(.6-p*.08),B*.13);daire(g,sx+B*.4,sy+B*.74,B*.08);isik.push([x,y,.9,'170,240,60'])}
  // kazılmış kenarlar
  const U=ac(x,y-1),D=ac(x,y+1),L=ac(x-1,y),Rr=ac(x+1,y),R=RENK[k],e=Math.max(2,B*.075);
  if(U){g.fillStyle=y==1?'#6f9b3c':R[2];g.fillRect(sx,sy,z,y==1?B*.17:e)}if(D){g.fillStyle=R[1];g.fillRect(sx,sy+B-e,z,e)}if(L){g.fillStyle=R[2];g.globalAlpha=.6;g.fillRect(sx,sy,e*.7,z);g.globalAlpha=1}if(Rr){g.fillStyle=R[1];g.fillRect(sx+B-e*.7,sy,e*.7,z)}
  if(y>1){const q=B*.34;if(U&&L)g.drawImage(kose(k,0),sx,sy,q,q);if(U&&Rr)g.drawImage(kose(k,1),sx+B-q,sy,q,q);if(D&&L)g.drawImage(kose(k,2),sx,sy+B-q,q,q);if(D&&Rr)g.drawImage(kose(k,3),sx+B-q,sy+B-q,q,q)}
 }
 // tünel gölgeleri, sandık, kalp
 for(let y=Math.max(1,y0);y<=y1;y++)for(let x=Math.max(0,x0);x<=Math.min(EN-1,x1);x++){if(!ac(x,y))continue;const i=y*EN+x,sx=X(x),sy=Y(y);if(!ac(x,y-1)&&y>1&&H[i-EN]!='L'){const q=g.createLinearGradient(0,sy,0,sy+B*.4);q.addColorStop(0,'#0007');q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(sx,sy,z,B*.4)}
  if(H[i]=='C'){sandik(g,sx,sy,B,t);isik.push([x,y,1.6,'255,205,90'])}
  else if(ODA[H[i]]){oda(g,H[i],sx,sy,B,t);isik.push([x,y,2.2,{M:'255,220,140',F:'255,110,40',E:'120,230,210',B:'190,150,255',A:'255,235,170'}[H[i]]])}}
 for(const d of s.durak)if(d.y>=y0&&d.y<=y1)durak(g,X(d.x),Y(d.y),B),isik.push([d.x,d.y,1.8,'255,220,150']);
 const ky=BOY-4,kx2=EN/2;if(ky-3<y1&&H[ky*EN+kx2]=='K'&&G[(ky-1)*EN+kx2])dev(g,X(kx2)+B/2,Y(ky)+B/2,B,t,o.kaz&&o.kaz.c=='K'?o.kaz.p:0),isik.push([kx2,ky,5,'255,120,40']);
 // solucan
 for(const q of s.sol)if(q.y>y0-3&&q.y<y1+3)for(let n=6;n>=0;n--){const[a,b]=o.solParca(q,n);if(!o.gor(Math.round(a),Math.round(b)))continue;if(n==6&&!q.kuy)continue;const r=(n==0?.5:.44-n*.035)*B,cx=X(a)+B/2,cy=Y(b)+B/2;g.fillStyle='#1b0d14';daire(g,cx,cy,r+2);g.fillStyle=n>=5&&q.kuy?'#ffd13b':n%2?'#d96a8b':'#ef8aa4';daire(g,cx,cy,r);g.fillStyle='#ffffff44';daire(g,cx-r*.25,cy-r*.4,r*.4,r*.2);if(!n){g.fillStyle='#1b0d14';daire(g,cx+q.d*r*.35,cy+r*.1,r*.42);g.fillStyle='#fff';for(let j=0;j<5;j++){const u=j*1.257+t*3;yol(g,[[cx+q.d*r*.35+Math.cos(u)*r*.42,cy+r*.1+Math.sin(u)*r*.42],[cx+q.d*r*.35+Math.cos(u+.5)*r*.42,cy+r*.1+Math.sin(u+.5)*r*.42],[cx+q.d*r*.35+Math.cos(u+.25)*r*.18,cy+r*.1+Math.sin(u+.25)*r*.18]]);g.fill()}}}
 for(const f of o.fareC)if(o.gor(Math.round(f.px),Math.round(f.py))){const cx=X(f.px)+B/2,cy=Y(f.py)+B*.62,d=f.git&&f.git.x<f.x?-1:1;g.save();g.translate(cx,cy+Math.sin(t*22)*B*.03);g.scale(d*B,B);g.fillStyle='#ffd02e';g.strokeStyle='#7a4a08';g.lineWidth=.04;g.beginPath();g.moveTo(-.22,.06);g.quadraticCurveTo(-.45,.1,-.46,-.14);g.stroke();daire(g,0,0,.26,.19);g.beginPath();g.ellipse(0,0,.26,.19,0,0,7);g.stroke();g.fillStyle='#ffe88a';daire(g,.06,-.18,.09);g.beginPath();g.arc(.06,-.18,.09,0,7);g.stroke();g.fillStyle='#1b0d14';daire(g,.15,-.04,.03);daire(g,.27,.02,.03);g.restore();isik.push([f.px,f.py,1.5,'255,210,70']);if(Math.random()<.3)parca(f.px+.5,f.py+.6,0,-.4,.6,.06,'#ffe27a',0,1)}
 // halat ve makine
 if(o.vinc){g.strokeStyle='#e9d2a4';g.lineWidth=Math.max(2,B*.06);g.beginPath();g.moveTo(X(o.px)+B/2,Y(o.py)+B/2);const v=o.vinc;for(let i=Math.ceil(Math.min(1,v.t/v.sure)*(v.yol.length-1));i<v.yol.length;i++)g.lineTo(X(v.yol[i][0])+B/2,Y(v.yol[i][1])+B/2);g.stroke()}
 // parçacıklar
 for(const p of C.par){p.o-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const a=Math.max(0,p.o/p.o0),r=p.r*B*(p.tip==2?2-a:a*.6+.4);g.globalAlpha=p.tip==2?a*.4:Math.min(1,a*2);g.fillStyle=p.renk;const cx=X(p.x),cy=Y(p.y);if(p.tip==1)yild(g,cx,cy,r*2);else if(p.tip==2)daire(g,cx,cy,r);else g.fillRect(cx-r,cy-r,r*2,r*2)}g.globalAlpha=1;C.par=C.par.filter(p=>p.o>0);
 sis(g,o,dt,x0,x1,y0,y1,X,Y,B,yer);
 // ışıklar
 g.globalCompositeOperation='lighter';const is=(x,y,r,c,a)=>{const cx=X(x)+B/2,cy=Y(y)+B/2,q=g.createRadialGradient(cx,cy,0,cx,cy,r*B);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(cx-r*B,cy-r*B,2*r*B,2*r*B)};
 if(o.py>0&&s.mod=='kaz'){const u=s.isi/100;is(o.px,o.py,o.far+.6,`255,${215-u*110|0},${150-u*110|0}`,.2+u*.14)}
 let ni=0;for(const[x,y,r,c]of isik)if(x>x0&&x<x1&&ni++<26)is(x,y,r,c,.26+Math.sin(t*4+x*3+y)*.04);g.globalCompositeOperation='source-over';
 if(s.mod!='enkaz'&&s.mod!='son'){g.save();g.translate(X(o.px)+B/2,Y(o.py)+B/2+(yer?B*.06:0));g.scale(B*1.06,B*1.06);makine(g,s.isi,t,o.vinc?1:yer?2:o.yon,o.kazi&&s.mod=='kaz',B);g.restore();if(s.mod=='kaz'&&Math.random()<s.isi/130)parca(o.px+.5-DX[o.yon]*.4,o.py+.5-DY[o.yon]*.4,(Math.random()-.5),-1-Math.random(),.8,.1+s.isi/700,s.isi>o.kor?'#ff9a5a':'#d9d0cc',-1,2)}
 // dokunulan yer ve yol
 if(o.rota&&s.mod=='kaz'&&!o.vinc){const q=o.rota,cx=X(q.x)+B/2,cy=Y(q.y)+B/2;g.fillStyle='#fff0d6';g.globalAlpha=.75;const m=o.s.m;let on=!q.yol;for(const[a,b]of q.yol||[]){if(on&&!(a==q.x&&b==q.y))daire(g,X(a)+B/2,Y(b)+B/2,B*.07);if(o.git?a==o.git.x&&b==o.git.y:1)on=true}g.globalAlpha=1;g.strokeStyle='#2c1520';g.lineWidth=B*.16;const r=B*(.4+(C.az?0:Math.sin(t*7)*.05));g.beginPath();g.arc(cx,cy,r,0,7);g.stroke();g.strokeStyle='#fff0d6';g.lineWidth=B*.08;g.stroke()}
 // sezgi: gizli bir yerin yönü (ne olduğu belli değil)
 if(o.iz&&s.mod=='kaz'&&!o.vinc){const q=o.iz,ya=1-q.d/11,cx=X(o.px)+B/2+Math.cos(q.a)*B*1.55,cy=Y(o.py)+B/2+Math.sin(q.a)*B*1.55,r=B*(.2+ya*.12)*(1+(C.az?0:Math.sin(t*(4+ya*9))*.12));g.globalAlpha=.55+ya*.45;g.fillStyle='#fff0d6';g.save();g.translate(cx,cy);g.rotate(q.a);yol(g,[[r*.7,-r*.7],[r*1.7,0],[r*.7,r*.7]]);g.fill();g.restore();daire(g,cx,cy,r);g.fillStyle='#2c1520';g.textAlign='center';g.textBaseline='middle';g.font=`${r*1.5}px 'Paytone One',sans-serif`;g.fillText('?',cx,cy+r*.08);g.textBaseline='alphabetic';g.globalAlpha=1}
 // sonar ve burun: karanlıkta parıltı
 const par=(x,y,a)=>{const c=H[y*EN+x];if(G[y*EN+x]||!(isMaden(c)||OZEL.includes(c)))return;g.globalAlpha=a;g.fillStyle=OZEL.includes(c)?'#ffd34d':MRENK[c][c=='a'?1:0];daire(g,X(x)+B/2,Y(y)+B/2,B*.2);g.fillStyle='#fff';yild(g,X(x)+B/2,Y(y)+B/2,B*.12);g.globalAlpha=1};
 if(o.sonar&&s.mod=='kaz'){const q=o.sonar,r=Math.min(q.r,(7-q.t)*9),a=Math.min(1,q.t);for(let y=Math.max(1,q.y-r|0);y<=Math.min(BOY-1,q.y+r);y++)for(let x=Math.max(1,q.x-r|0);x<=Math.min(EN-2,q.x+r);x++)if(Math.hypot(x-q.x,y-q.y)<=r)par(x,y,a*.9);g.strokeStyle=`rgba(140,255,230,${Math.max(0,q.t-6)})`;g.lineWidth=3;g.beginPath();g.arc(X(q.x)+B/2,Y(q.y)+B/2,r*B,0,7);g.stroke()}
 if(o.var('burun')&&s.mod=='kaz'){const m=s.m;for(let b=-5;b<=5;b++)for(let a=-5;a<=5;a++)if(Math.hypot(a,b)<=o.far+1.7&&m.y+b>0&&m.y+b<BOY&&m.x+a>0&&m.x+a<EN)par(m.x+a,m.y+b,.5+Math.sin(t*4+a)*.2)}
 // yüzen yazılar
 g.textAlign='center';g.lineJoin='round';for(const p of C.yaz){p.o-=dt;p.y-=dt*.9;g.globalAlpha=Math.min(1,Math.max(0,p.o*2));g.font=`${Math.round(B*.4*p.b)}px 'Paytone One','Arial Black',sans-serif`;const gw=g.measureText(p.s).width/2+8,cx=Math.max(gw,Math.min(w-gw,X(p.x)+B/2));g.strokeStyle='#1b0d14';g.lineWidth=B*.12;g.strokeText(p.s,cx,Y(p.y));g.fillStyle=p.renk;g.fillText(p.s,cx,Y(p.y))}g.globalAlpha=1;C.yaz=C.yaz.filter(p=>p.o>0)}
function sis(g,o,dt,x0,x1,y0,y1,X,Y,B,yer){const G=o.s.G;if(!C.fa||C.fs!=o.s.tohum){C.fa=Float32Array.from(G,v=>v?.4:0);C.fs=o.s.tohum}
 const w=x1-x0+1,h=y1-y0+1;if(!F){F=document.createElement('canvas');FD=F.getContext('2d')}if(F.width!=w||F.height!=h){F.width=w;F.height=h;FI=FD.createImageData(w,h)}const D=FI.data,R=o.far+.3,hz=Math.min(1,dt*7);
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const j=((y-y0)*w+x-x0)*4;let a=0;if(y<1)a=1;else if(y<BOY&&x>=0&&x<EN){const i=y*EN+x,d=Math.hypot(x-o.px,y-o.py),he=G[i]?(y<3||yer?1:d<R?1:d<R+2.5?1-(d-R)*.2:.5):0;a=C.fa[i]+=(he-C.fa[i])*hz}else if(y<3)a=1;const r=RKS[katOf(Math.max(1,y))];D[j]=r[0];D[j+1]=r[1];D[j+2]=r[2];D[j+3]=255*(1-a)}
 FD.putImageData(FI,0,0);g.imageSmoothingEnabled=true;const m=y0<1?1:0;g.save();g.beginPath();g.rect(0,Math.max(0,Y(1)),C.w,C.h);g.clip();g.drawImage(F,X(x0),Y(y0),w*B,h*B);g.restore()}
const RKS=RENK.map(r=>[1,3,5].map(i=>parseInt(r[4].slice(i,i+2),16)));
function sandik(g,x,y,B,t){g.save();g.translate(x,y);g.scale(B,B);g.lineWidth=.045;g.strokeStyle='#1b0d14';g.fillStyle='#8a4a24';kutu(g,.12,.42,.76,.46,.06);g.fill();g.stroke();g.fillStyle='#b5652f';g.beginPath();g.moveTo(.12,.5);g.quadraticCurveTo(.12,.18,.5,.18);g.quadraticCurveTo(.88,.18,.88,.5);g.closePath();g.fill();g.stroke();g.fillStyle='#ffc93a';g.fillRect(.22,.24,.09,.63);g.fillRect(.69,.24,.09,.63);kutu(g,.42,.42,.16,.2,.04);g.fill();g.stroke();g.fillStyle='#fff';const p=(t*.7)%2;if(p<.5)yild(g,.74,.26,Math.sin(p*6.28)*.16);g.restore()}
function oda(g,c,x,y,B,t){g.save();g.translate(x,y);g.scale(B,B);g.lineWidth=.045;g.lineJoin='round';g.strokeStyle='#1b0d14';
 if(c=='A'){g.fillStyle='#6b5a63';kutu(g,.08,.74,.84,.24,.05);g.fill();g.stroke();g.fillStyle='#d9a066';g.beginPath();g.moveTo(.36,.16);g.lineTo(.64,.16);g.lineTo(.6,.3);g.bezierCurveTo(.92,.42,.8,.74,.6,.76);g.lineTo(.4,.76);g.bezierCurveTo(.2,.74,.08,.42,.4,.3);g.closePath();g.fill();g.stroke();g.strokeStyle='#8a3f2a';g.lineWidth=.06;g.beginPath();g.moveTo(.23,.5);g.lineTo(.36,.42);g.lineTo(.5,.5);g.lineTo(.64,.42);g.lineTo(.77,.5);g.stroke();g.fillStyle='#fff';const q=(t*.8)%2;if(q<.6)yild(g,.7,.24,Math.sin(q/.6*3.14)*.17);g.strokeStyle='#1b0d14'}
 if(c=='M'){g.fillStyle='#22978b';yol(g,[[-.35,.98],[-.25,-.05],[.5,-.5],[1.25,-.05],[1.35,.98]]);g.fill();g.stroke();g.fillStyle='#4a2430';yol(g,[[.05,.98],[.18,.1],[.82,.1],[.95,.98]]);g.fill();g.fillStyle='#8a5f4a';daire(g,.5,.62,.26,.34);g.fillStyle='#ffd9b8';daire(g,.5,.6,.15,.12);g.fillStyle='#ff6d86';daire(g,.5,.53,.055,.04);g.fillStyle='#fff';daire(g,.4,.42,.06);daire(g,.6,.42,.06);g.fillStyle='#1b0d14';daire(g,.41,.43,.03);daire(g,.61,.43,.03);g.fillStyle='#e94f2e';kutu(g,.27,.2,.46,.13,.06);g.fill();g.stroke();g.fillStyle='#ffc93a';const q=Math.sin(t*3)*.03;daire(g,1.05,.3+q,.1);g.stroke()}
 if(c=='F'){g.fillStyle='#6b5a63';kutu(g,-.08,-.1,1.16,1.08,.3);g.fill();g.stroke();g.fillStyle='#8d7f88';for(const[a,b]of[[.08,.1],[.6,.02],[.86,.3],[.02,.55]]){kutu(g,a,b,.2,.12,.03);g.fill()}g.fillStyle='#2a1410';g.beginPath();g.moveTo(.18,.9);g.lineTo(.18,.55);g.arc(.5,.55,.32,Math.PI,0);g.lineTo(.82,.9);g.closePath();g.fill();for(let i=0;i<3;i++){const h=.32+Math.sin(t*7+i*2)*.08;g.fillStyle=['#ff6233','#ffcb3d','#ff9d2e'][i];g.beginPath();g.moveTo(.24+i*.17,.9);g.quadraticCurveTo(.22+i*.17,.9-h*.7,.33+i*.17,.9-h);g.quadraticCurveTo(.46+i*.17,.9-h*.5,.42+i*.17,.9);g.fill()}}
 if(c=='E'){g.rotate(-.16);g.fillStyle='#4b6b68';kutu(g,.02,.2,.76,.68,.24);g.fill();g.stroke();g.fillStyle='#33252f';kutu(g,.02,.78,.7,.2,.1);g.fill();g.stroke();g.fillStyle='#a08f86';yol(g,[[.78,.35],[1.12,.6],[.78,.82]]);g.fill();g.stroke();g.lineWidth=.06;g.beginPath();g.moveTo(.42,.36);g.lineTo(.58,.52);g.moveTo(.58,.36);g.lineTo(.42,.52);g.stroke();g.fillStyle='#7be3d2';yild(g,.2,.16,.1+Math.abs(Math.sin(t*2))*.12)}
 if(c=='B'){for(const[a,b,h,r]of[[.2,.98,.7,'#8f6bff'],[.8,.98,.62,'#6f9bff'],[.5,1,1.15,'#c9a8ff']]){g.fillStyle=r;yol(g,[[a-.16,b],[a-.2,b-h*.6],[a,b-h],[a+.2,b-h*.6],[a+.16,b]]);g.fill();g.stroke();g.fillStyle='#ffffff77';yol(g,[[a-.14,b],[a-.16,b-h*.6],[a,b-h],[a-.03,b]]);g.fill()}g.strokeStyle=`rgba(220,200,255,${.6-(t%1.6)/1.6*.6})`;g.beginPath();g.arc(.5,.4,.3+(t%1.6)*.7,0,7);g.stroke()}
 g.restore()}
function durak(g,x,y,B){g.save();g.translate(x,y);g.scale(B,B);g.fillStyle='#8a5a34';g.fillRect(.02,0,.1,1);g.fillRect(.88,0,.1,1);g.fillRect(0,0,1,.13);g.fillStyle='#c98a4e';g.fillRect(.02,0,.04,1);g.fillRect(.88,0,.04,1);g.fillRect(0,0,1,.05);g.fillStyle='#ffe9a8';daire(g,.5,.22,.1);g.fillStyle='#5b4a42';g.fillRect(.42,.1,.16,.07);g.restore()}
// en dipte uyuyan dev
function dev(g,x,y,B,t,p){const n=1+Math.sin(t*2.2)*.03;g.save();g.translate(x+(p&&!C.az?Math.sin(t*60)*B*.05*p:0),y);g.scale(B*1.5*n,B*1.5/n);g.lineWidth=.05;g.strokeStyle='#1b0d14';g.fillStyle=kar('#c9402a','#ffb02e',p);g.beginPath();g.ellipse(0,.08,.97,.86,0,0,7);g.fill();g.stroke();g.strokeStyle='#ffb02e';g.globalAlpha=.6+Math.sin(t*2.2)*.4;g.lineWidth=.04;g.beginPath();g.moveTo(-.7,-.2);g.lineTo(-.5,-.05);g.lineTo(-.6,.25);g.moveTo(.75,.1);g.lineTo(.55,.2);g.lineTo(.62,.5);g.moveTo(-.1,-.72);g.lineTo(0,-.55);g.lineTo(.15,-.6);g.stroke();g.globalAlpha=1;
 g.fillStyle='#ffd9b8';daire(g,0,.36,.42,.3);g.strokeStyle='#1b0d14';g.lineWidth=.05;g.beginPath();g.ellipse(0,.36,.42,.3,0,0,7);g.stroke();g.fillStyle='#ff6d86';daire(g,0,.2,.15,.11);g.beginPath();g.ellipse(0,.2,.15,.11,0,0,7);g.stroke();
 if(p>.5){g.fillStyle='#fff';daire(g,-.3,-.12,.16);daire(g,.3,-.12,.16);g.fillStyle='#1b0d14';daire(g,-.26,-.1,.07);daire(g,.26,-.1,.07);g.lineWidth=.09;g.beginPath();g.moveTo(-.5,-.38);g.lineTo(-.14,-.24);g.moveTo(.5,-.38);g.lineTo(.14,-.24);g.stroke()}else{g.lineWidth=.06;g.beginPath();g.arc(-.3,-.14,.14,.3,2.84);g.moveTo(.434,-.1);g.arc(.3,-.14,.14,.3,2.84);g.stroke()}
 g.beginPath();g.lineWidth=.045;g.arc(0,.42,.12,.4,2.74);g.stroke();g.fillStyle='#ffd9b8';for(const e of[-1,1]){g.beginPath();g.ellipse(e*.62,.62,.24,.16,e*-.4,0,7);g.fill();g.stroke()}g.restore();
 if(p<.5){g.fillStyle='#ffe9c6';g.textAlign='center';for(let i=0;i<3;i++){const u=(t*.4+i/3)%1;g.globalAlpha=1-u;g.font=`${B*(.4+u*.5)}px 'Paytone One',sans-serif`;g.fillText('Z',x+B*(1+u*1.1),y-B*(1+u*1.6))}g.globalAlpha=1}}
function gok(g,s,X,Y,w,t,o){const B=C.B,yb=Y(1),ha=[['#ff9d6b','#ffd9a0','#fff1c9','#c56a5a','#9b4a50'],['#5fb8d9','#a9e0e6','#fff3cf','#5f9a8a','#3f7a70'],['#4a3a78','#c55a7a','#ffc27a','#6a3f6e','#4a2c56']][s.inis%3];const q=g.createLinearGradient(0,yb-B*9,0,yb);q.addColorStop(0,ha[0]);q.addColorStop(1,ha[1]);g.fillStyle=q;g.fillRect(0,0,w,yb);
 g.fillStyle=ha[2];daire(g,X(EN/2)+B*(3.2)-(C.kx-EN/2)*B*.2,yb-B*4.6,B*1.15);
 for(let k=0;k<2;k++){g.fillStyle=ha[3+k];g.beginPath();g.moveTo(-9,yb);for(let i=-1;i<=w/40+1;i++){const x=i*40,u=x/B+C.kx*(.25+k*.25);g.lineTo(x,yb-B*(2.6-k*1.1+Math.sin(u*.5+k*2)*.7+Math.sin(u*1.3)*.22))}g.lineTo(w+9,yb);g.fill()}
 g.save();g.translate(X(EN/2),yb);g.scale(B,B);g.lineJoin='round';g.lineWidth=.05;g.strokeStyle='#1b0d14';
 // vinç kulesi
 g.strokeStyle='#5a3140';g.lineWidth=.14;g.beginPath();g.moveTo(-.55,0);g.lineTo(.2,-3.3);g.lineTo(.8,-3.3);g.lineTo(1.55,0);g.moveTo(-.32,-1);g.lineTo(1.15,-1.9);g.moveTo(1.32,-1);g.lineTo(-.12,-1.9);g.moveTo(-.2,-1.95);g.lineTo(1.2,-1.95);g.stroke();g.fillStyle='#e94f2e';daire(g,.5,-3.35,.42);g.lineWidth=.05;g.strokeStyle='#1b0d14';g.beginPath();g.arc(.5,-3.35,.42,0,7);g.stroke();g.fillStyle='#ffd9a0';const a=o.vinc?t*14:0;for(let i=0;i<4;i++)daire(g,.5+Math.cos(a+i*1.57)*.23,-3.35+Math.sin(a+i*1.57)*.23,.07);g.strokeStyle='#e9d2a4';g.beginPath();g.moveTo(.5,-2.95);g.lineTo(.5,-.55);g.stroke();
 // alım satım kulübesi
 g.strokeStyle='#1b0d14';g.translate(-4.6,0);g.fillStyle='#ffe3b0';g.fillRect(0,-1.7,3,1.7);g.strokeRect(0,-1.7,3,1.7);g.fillStyle='#22978b';yol(g,[[-.3,-1.65],[.3,-2.6],[2.7,-2.6],[3.3,-1.65]]);g.fill();g.stroke();g.fillStyle='#6b2e3a';g.fillRect(.25,-1.25,1.5,.75);g.strokeRect(.25,-1.25,1.5,.75);g.fillStyle='#ffd34d';g.fillRect(.32,-1.18,1.36,.6);g.fillStyle='#4a2430';daire(g,1,-.78,.22,.26);daire(g,1,-1.02,.16);g.fillStyle='#e94f2e';kutu(g,.72,-1.2,.56,.13,.05);g.fill();g.fillStyle='#8a4a24';g.fillRect(2.1,-1.15,.62,1.15);g.strokeRect(2.1,-1.15,.62,1.15);g.fillStyle='#b5652f';g.fillRect(.1,-.5,1.8,.16);for(let i=0;i<6;i++){g.fillStyle=i%2?'#fff3d9':'#e94f2e';g.beginPath();g.roundRect(.1+i*.31,-1.5,.31,.26,[0,0,.12,.12]);g.fill()}
 g.fillStyle='#6b5a63';g.fillRect(2.2,-3.15,.32,.6);g.strokeRect(2.2,-3.15,.32,.6);g.fillStyle='#fff';for(let i=0;i<3;i++){const u=(t*.22+i/3)%1;g.globalAlpha=.5*(1-u);daire(g,2.36+u*.7,-3.2-u*1.4,.14+u*.25)}g.globalAlpha=1;
 g.translate(8,0);g.fillStyle='#7a4a2c';kutu(g,0,-.75,1.5,.55,.08);g.fill();g.stroke();for(let i=0;i<5;i++){const id='bfeca'[i];g.fillStyle=MRENK[id][0];daire(g,.2+i*.27,-.8,.19);g.stroke}g.fillStyle='#33252f';daire(g,.35,-.15,.17);daire(g,1.15,-.15,.17);g.restore();
 g.fillStyle='#5b8433';for(let x=Math.floor(C.ox);x<C.ox+w/B+1;x++){const u=cs(x,3);if(Math.abs(x-EN/2)<1)continue;const sx=X(x)+u*B*.6;yol(g,[[sx,yb],[sx+B*.05,yb-B*(.12+u*.15)],[sx+B*.1,yb],[sx+B*.17,yb-B*.12],[sx+B*.2,yb]]);g.fill()}}
