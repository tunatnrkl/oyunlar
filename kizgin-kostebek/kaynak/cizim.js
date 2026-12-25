// Çizim: oyunun durumunu okur, değiştirmez
const RENK=[ // toprak, koyu, açık, arka duvar, karanlık
 ['#a5613a','#8a4b2d','#c57f4c','#4b2a26','#1d1015'],['#9d5a5e','#82454d','#bd7a74','#432735','#1b0f19'],['#74798c','#5c6075','#959bab','#30303f','#13131c'],
 ['#6c57a6','#544289','#9480cc','#2d2350','#120d24'],['#c09a63','#a07c4b','#dcbc86','#54402f','#1f1613'],['#5d3341','#46242f','#80495a','#2a141c','#14080c'],['#8b2b30','#6b1c26','#b5423a','#3b0f1a','#19060b']];
const MRENK={a:['#b8553a','#f0a17c'],b:['#ee8a35','#ffd0a0'],c:['#dfe9fb','#ffffff'],d:['#ffc928','#fff3a6'],e:['#a9c6cf','#f4ffff'],f:['#7d86a8','#d5dcf5'],g:['#22c069','#b0ffcf'],h:['#ee2458','#ffa8bd'],i:['#79e6fb','#ffffff'],j:['#b35bff','#f2d2ff']};
const C={B:48,d:1,kx:16,ky:0,par:[],yaz:[],sars:0,az:matchMedia('(prefers-reduced-motion:reduce)').matches,on:new Map(),t:0,dal:0,dv:0,hv:0};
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
const HAMB={a:[[.34,.36,.19],[.66,.55,.19],[.34,.7,.12]],b:[[.35,.35,.18],[.66,.42,.15],[.45,.68,.17]],c:[[.4,.45,.24],[.66,.62,.18]],d:[[.36,.4,.2],[.66,.36,.14],[.6,.66,.18]],e:[[.33,.4,.18],[.66,.36,.16],[.55,.68,.17]],f:[[.36,.38,.21],[.64,.64,.2]],g:[[.38,.42,.22],[.68,.62,.17]],h:[[.42,.45,.26],[.7,.68,.14]],i:[[.5,.5,.32]],j:[[.5,.5,.36]]};
function tane(g,id,x,y,r,s){const[a,b]=MRENK[id],n={a:5,b:8,d:9,e:4,f:6,g:6,h:8}[id];g.lineJoin='round';g.lineWidth=.035;g.strokeStyle='#1b0d14cc';let p=[];
 if(id=='i')p=[[x-r*.62,y-r*.8],[x+r*.62,y-r*.8],[x+r,y-r*.2],[x,y+r],[x-r,y-r*.2]];
 else if(id=='c')p=[[x-r*.35,y-r*1.15],[x+r*.45,y-r*.5],[x+r*.35,y+r*.95],[x-r*.6,y+r*.6]];
 else if(id=='j')for(let i=0;i<10;i++){const u=i*.6283-1.571,q=i%2?r*.5:r;p.push([x+Math.cos(u)*q,y+Math.sin(u)*q])}
 else for(let i=0;i<n;i++){const u=i/n*6.283+s+(id=='e'?.6:0),q=r*('gh'.includes(id)?1:.88+cs(i,s*9|0,2)*.26);p.push([x+Math.cos(u)*q,y+Math.sin(u)*q])}
 g.fillStyle=a;yol(g,p);g.fill();g.save();g.clip();g.fillStyle='#00000030';daire(g,x+r*.5,y+r*.65,r*.95);g.fillStyle=b;if(id=='i'){yol(g,[[x-r*.62,y-r*.8],[x-r*.1,y-r*.8],[x-r*.3,y-r*.2],[x-r,y-r*.2]]);g.fill();g.globalAlpha=.55;yol(g,[[x-r*.3,y-r*.2],[x+r*.3,y-r*.2],[x,y+r]]);g.fill()}else if('gh'.includes(id)){yol(g,[[x-r*.5,y-r*.5],[x+r*.4,y-r*.6],[x,y]]);g.fill()}else daire(g,x-r*.32,y-r*.38,r*.38,r*.24,-.6);if(id=='b'){g.fillStyle='#4fb8a0';g.globalAlpha=.9;daire(g,x+r*.45,y+r*.3,r*.3,r*.2,.5)}g.restore();yol(g,p);g.stroke()}
const madenS=(id,v)=>spr('m'+id+v,1,1,g=>{HAMB[id].forEach(([x,y,r],i)=>tane(g,id,v?1-x:x,y,r,i+v))});
const simgeler={};
function simge(k,f){if(!simgeler[k]){const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.scale(96,96);g.lineJoin='round';g.lineWidth=.045;g.strokeStyle='#1b0d14';f?f(g):HAMB[k].forEach(([x,y,r],i)=>tane(g,k,x,y,r*1.12,i));simgeler[k]=c.toDataURL()}return simgeler[k]}
const yild=(g,x,y,r)=>{const p=[];for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?r*.36:r;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}yol(g,p);g.fill()};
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
// en dipte uyuyan dev
function dev(g,x,y,B,t,p){const n=1+Math.sin(t*2.2)*.03;g.save();g.translate(x+(p&&!C.az?Math.sin(t*60)*B*.05*p:0),y);g.scale(B*1.5*n,B*1.5/n);g.lineWidth=.05;g.strokeStyle='#1b0d14';g.fillStyle=kar('#c9402a','#ffb02e',p);g.beginPath();g.ellipse(0,.08,.97,.86,0,0,7);g.fill();g.stroke();g.strokeStyle='#ffb02e';g.globalAlpha=.6+Math.sin(t*2.2)*.4;g.lineWidth=.04;g.beginPath();g.moveTo(-.7,-.2);g.lineTo(-.5,-.05);g.lineTo(-.6,.25);g.moveTo(.75,.1);g.lineTo(.55,.2);g.lineTo(.62,.5);g.moveTo(-.1,-.72);g.lineTo(0,-.55);g.lineTo(.15,-.6);g.stroke();g.globalAlpha=1;
 g.fillStyle='#ffd9b8';daire(g,0,.36,.42,.3);g.strokeStyle='#1b0d14';g.lineWidth=.05;g.beginPath();g.ellipse(0,.36,.42,.3,0,0,7);g.stroke();g.fillStyle='#ff6d86';daire(g,0,.2,.15,.11);g.beginPath();g.ellipse(0,.2,.15,.11,0,0,7);g.stroke();
 if(p>.5){g.fillStyle='#fff';daire(g,-.3,-.12,.16);daire(g,.3,-.12,.16);g.fillStyle='#1b0d14';daire(g,-.26,-.1,.07);daire(g,.26,-.1,.07);g.lineWidth=.09;g.beginPath();g.moveTo(-.5,-.38);g.lineTo(-.14,-.24);g.moveTo(.5,-.38);g.lineTo(.14,-.24);g.stroke()}else{g.lineWidth=.06;g.beginPath();g.arc(-.3,-.14,.14,.3,2.84);g.moveTo(.434,-.1);g.arc(.3,-.14,.14,.3,2.84);g.stroke()}
 g.beginPath();g.lineWidth=.045;g.arc(0,.42,.12,.4,2.74);g.stroke();g.fillStyle='#ffd9b8';for(const e of[-1,1]){g.beginPath();g.ellipse(e*.62,.62,.24,.16,e*-.4,0,7);g.fill();g.stroke()}g.restore();
 if(p<.5){g.fillStyle='#ffe9c6';g.textAlign='center';for(let i=0;i<3;i++){const u=(t*.4+i/3)%1;g.globalAlpha=1-u;g.font=`${B*(.4+u*.5)}px 'Paytone One',sans-serif`;g.fillText('Z',x+B*(1+u*1.1),y-B*(1+u*1.6))}g.globalAlpha=1}}

// parça ve eşya simgeleri
const PSIM={
 matkap:g=>{g.fillStyle='#d9d3cc';yol(g,[[.12,.2],[.3,.2],[.92,.5],[.3,.8],[.12,.8]]);g.fill();g.stroke();g.strokeStyle='#8b8088';g.lineWidth=.06;for(let i=0;i<4;i++){g.beginPath();g.moveTo(.24+i*.13,.22+i*.065);g.lineTo(.32+i*.13,.78-i*.065);g.stroke()}},
 govde:g=>{g.fillStyle='#22b5a4';g.beginPath();g.moveTo(.5,.08);g.lineTo(.88,.2);g.quadraticCurveTo(.88,.72,.5,.94);g.quadraticCurveTo(.12,.72,.12,.2);g.closePath();g.fill();g.stroke();g.fillStyle='#ffffff55';yol(g,[[.5,.14],[.2,.24],[.24,.55],[.5,.82]]);g.fill()},
 motor:g=>{g.fillStyle='#e94f2e';kutu(g,.16,.34,.62,.46,.08);g.fill();g.stroke();g.fillStyle='#6b5a63';for(let i=0;i<3;i++){kutu(g,.2+i*.19,.14,.14,.22,.03);g.fill();g.stroke()}kutu(g,.78,.46,.14,.2,.03);g.fill();g.stroke();g.fillStyle='#ffd9a0';daire(g,.47,.57,.13);g.beginPath();g.arc(.47,.57,.13,0,7);g.stroke()},
 depo:g=>{g.fillStyle='#ffcb3d';kutu(g,.2,.26,.6,.66,.1);g.fill();g.stroke();g.fillStyle='#6b5a63';kutu(g,.52,.1,.2,.17,.03);g.fill();g.stroke();g.strokeStyle='#a5700f';g.lineWidth=.07;g.beginPath();g.moveTo(.32,.42);g.lineTo(.68,.78);g.moveTo(.68,.42);g.lineTo(.32,.78);g.stroke()},
 sogutucu:g=>{g.fillStyle='#4fb3e8';kutu(g,.1,.12,.8,.76,.1);g.fill();g.stroke();g.fillStyle='#1c4a66';daire(g,.5,.5,.31);g.fillStyle='#dff6ff';for(let i=0;i<4;i++){g.save();g.translate(.5,.5);g.rotate(i*1.571);g.beginPath();g.ellipse(.14,-.05,.14,.075,-.4,0,7);g.fill();g.restore()}daire(g,.5,.5,.06)},
 ambar:g=>{g.fillStyle='#b5652f';kutu(g,.1,.3,.8,.6,.05);g.fill();g.stroke();g.strokeStyle='#6b3517';g.beginPath();g.moveTo(.1,.5);g.lineTo(.9,.5);g.moveTo(.1,.7);g.lineTo(.9,.7);g.stroke();for(const[x,c]of[[.28,'d'],[.52,'c'],[.74,'h']]){g.fillStyle=MRENK[c][0];daire(g,x,.27,.13)}},
 yedek:g=>{g.fillStyle='#e94f2e';kutu(g,.24,.22,.52,.7,.09);g.fill();g.stroke();g.fillStyle='#fff0d6';kutu(g,.32,.44,.36,.24,.04);g.fill();g.fillStyle='#6b5a63';kutu(g,.34,.08,.2,.16,.03);g.fill();g.stroke()},
 tamir:g=>{g.save();g.translate(.5,.5);g.rotate(.78);g.fillStyle='#d9d3cc';kutu(g,-.09,-.2,.18,.62,.06);g.fill();g.stroke();g.beginPath();g.arc(0,-.26,.2,-.9,4.04);g.lineTo(0,-.22);g.closePath();g.fill();g.stroke();g.restore()},
 dinamit:g=>{g.fillStyle='#e23a2e';kutu(g,.34,.3,.32,.64,.05);g.fill();g.stroke();g.fillStyle='#fff0d6';g.fillRect(.36,.52,.28,.16);g.beginPath();g.moveTo(.5,.3);g.quadraticCurveTo(.5,.12,.68,.14);g.stroke();g.fillStyle='#ffcb3d';yild(g,.72,.14,.13)},
 buyuk:g=>{g.fillStyle='#e23a2e';for(const x of[.12,.38,.64]){kutu(g,x,.32,.24,.6,.05);g.fill();g.stroke()}g.fillStyle='#2c1520';kutu(g,.1,.5,.8,.2,.03);g.fill();g.fillStyle='#8dffb0';g.fillRect(.36,.55,.28,.1);g.beginPath();g.moveTo(.5,.32);g.quadraticCurveTo(.5,.12,.7,.14);g.stroke();g.fillStyle='#ffcb3d';yild(g,.74,.14,.14)},
 isin:g=>{g.fillStyle='#8f6bff';daire(g,.5,.5,.4);g.beginPath();g.arc(.5,.5,.4,0,7);g.stroke();g.strokeStyle='#fff';g.lineWidth=.07;g.beginPath();for(let a=0;a<11;a+=.3){const r=.03+a*.026;g.lineTo(.5+Math.cos(a)*r,.5+Math.sin(a)*r)}g.stroke()},
 aktar:g=>{g.fillStyle='#22b5a4';daire(g,.5,.5,.4);g.beginPath();g.arc(.5,.5,.4,0,7);g.stroke();g.fillStyle='#fff';yol(g,[[.5,.2],[.76,.46],[.66,.46],[.66,.72],[.34,.72],[.34,.46],[.24,.46]]);g.fill()}};
const HSIM={1:g=>{g.strokeStyle='#1b0d14';g.fillStyle='#f3e6c8';g.beginPath();g.moveTo(.1,.5);g.quadraticCurveTo(.14,.18,.5,.2);g.lineTo(.92,.38);g.lineTo(.9,.56);g.lineTo(.6,.6);g.lineTo(.88,.7);g.lineTo(.84,.8);g.lineTo(.42,.8);g.quadraticCurveTo(.12,.78,.1,.5);g.fill();g.stroke();g.fillStyle='#4a2f2a';daire(g,.4,.4,.09);daire(g,.76,.42,.035);g.fillStyle='#fff';for(let i=0;i<4;i++){yol(g,[[.62+i*.07,.58],[.66+i*.07,.67],[.69+i*.07,.57]]);g.fill()}},
 2:g=>{g.fillStyle='#8a4a24';kutu(g,.12,.42,.76,.46,.06);g.fill();g.stroke();g.fillStyle='#b5652f';g.beginPath();g.moveTo(.12,.5);g.quadraticCurveTo(.12,.18,.5,.18);g.quadraticCurveTo(.88,.18,.88,.5);g.closePath();g.fill();g.stroke();g.fillStyle='#ffc93a';g.fillRect(.22,.24,.09,.63);g.fillRect(.69,.24,.09,.63);kutu(g,.42,.42,.16,.2,.04);g.fill();g.stroke()},
 3:g=>{g.fillStyle='#e9e2d0';g.beginPath();g.ellipse(.5,.34,.3,.25,0,0,7);g.fill();g.stroke();kutu(g,.38,.52,.24,.13,.04);g.fill();g.stroke();g.fillStyle='#3b1c2a';daire(g,.38,.36,.09,.11,.3);daire(g,.62,.36,.09,.11,-.3);g.strokeStyle='#e9e2d0';g.lineWidth=.07;g.beginPath();g.moveTo(.5,.66);g.lineTo(.5,.94);for(const y of[.74,.86]){g.moveTo(.28,y);g.lineTo(.72,y)}g.stroke()},
 4:g=>{g.fillStyle='#ffc93a';yol(g,[[.5,.06],[.86,.5],[.5,.94],[.14,.5]]);g.fill();g.stroke();g.fillStyle='#b35bff';daire(g,.5,.5,.17,.22);g.beginPath();g.ellipse(.5,.5,.17,.22,0,0,7);g.stroke();g.fillStyle='#fff';daire(g,.45,.41,.045)}};
let F=null,FD,FI;
const RKS=RENK.map(r=>[1,3,5].map(i=>parseInt(r[4].slice(i,i+2),16)));
function ciz(g,o,dt,us){const s=o.s,B=C.B,t=C.t+=dt,w=C.w,h=C.h,ust=s.py<.5,pn=us.panel;
 const hx=o.px+(us.genis&&pn?230/B:0),hy=o.py+(ust?(pn?us.kay:h/B*.1):0)+Math.max(-1.5,Math.min(2.5,o.vy*.12)),k=1-Math.exp(-dt*(Math.hypot(hx-C.kx,hy-C.ky)>9?14:8));C.kx+=(hx-C.kx)*k;C.ky+=(hy-C.ky)*k;
 const yw=w/B/2,yh=h/B/2,mx=EN+3>w/B?Math.max(yw-1.5,Math.min(EN-yw+1.5,C.kx+.5)):EN/2+(us.genis&&pn?230/B:0);C.sars=Math.max(0,C.sars-dt*2.4);const ss=C.az?0:C.sars*C.sars*.35;
 const ox=mx-yw+(Math.random()-.5)*ss,oy=C.ky+.5-yh+(Math.random()-.5)*ss;C.ox=ox;C.oy=oy;
 g.setTransform(C.d,0,0,C.d,0,0);const X=x=>Math.floor((x-ox)*B*C.d)/C.d,Y=y=>Math.floor((y-oy)*B*C.d)/C.d;C.X=X;C.Y=Y;
 const x0=Math.floor(ox)-1,x1=Math.ceil(ox+w/B)+1,y0=Math.floor(oy)-1,y1=Math.ceil(oy+h/B)+1;
 g.fillStyle=RENK[katOf(Math.max(1,C.ky))][4];g.fillRect(0,0,w,h);if(oy<1)gok(g,o,X,Y,w,t);
 const kt=(x,y)=>katOf(Math.min(BOY-2,Math.max(1,y+Math.floor((cs(x,Math.floor(y/2),1)-.5)*5)))),G=s.G,H=s.H,z=B+1/C.d,isik=[];
 const ac=(x,y)=>{if(y<1)return y==0;if(x<0||x>=EN||y>=BOY)return false;const i=y*EN+x;return G[i]&&(H[i]=='.'||H[i]=='L')};
 for(let y=Math.max(1,y0);y<=y1;y++)for(let x=x0;x<=x1;x++){const ic=x>=0&&x<EN&&y<BOY,i=y*EN+x,c=ic?H[i]:'X',go=ic&&G[i],k=kt(x,y),sx=X(x),sy=Y(y),v=cs(x,y)*4|0;
  if(!go&&ic&&y>2&&!(G[i-1]||G[i+1]||G[i-EN]||G[i+EN]||G[i-EN-1]||G[i-EN+1]||G[i+EN-1]||G[i+EN+1]))continue;
  if(go&&(c=='.'||c=='L')){g.drawImage(duvar(k,v),sx,sy,z,z);if(c=='L'){const d=H[i-EN]=='.'?.1+Math.sin(t*3+x)*.03:0;g.fillStyle='#f2541b';g.fillRect(sx,sy+d*B,z,z-d*B);g.fillStyle='#ffb02e';for(let j=0;j<2;j++){const u=(t*.35+cs(x,y,j))%1;daire(g,sx+(.2+cs(x,y,j+4)*.6)*B,sy+(.95-u*.7)*B,B*.1*(1-u)+1)}if(d){g.fillStyle='#ffd45e';g.fillRect(sx,sy+d*B,z,B*.09)}isik.push([x,y,1.7,'255,110,30'])}continue}
  g.drawImage(toprak(k,v),sx,sy,z,z);
  if(!ic||c=='X'){if(y==1&&ic&&x>0&&x<EN-1){g.fillStyle='#8c8794';g.fillRect(sx,sy,z,z);g.fillStyle='#b5b0bc';g.fillRect(sx,sy,z,B*.16);g.strokeStyle='#5f5a68';g.lineWidth=2;g.strokeRect(sx+1,sy+1,z-2,z-2)}else{g.fillStyle='#140a10b8';g.fillRect(sx,sy,z,z)}continue}
  if(!go)continue; // keşfedilmeyen hücrede hiçbir şey belli olmaz
  if(isMaden(c)){g.drawImage(madenS(c,v&1),sx,sy,B,B);if(cs(x,y,8)>.4){const p=(t*.45+cs(x,y,3)*5)%2.2;if(p<.3){g.fillStyle='#fff';yild(g,sx+(.3+cs(x,y,4)*.4)*B,sy+(.3+cs(x,y,6)*.4)*B,Math.sin(p/.3*3.14)*B*.17)}}}
  else if(c=='G')g.drawImage(spr('G'+v,1,1,q=>{q.fillStyle='#3d3843';kutu(q,.03,.03,.94,.94,.24);q.fill();q.fillStyle='#625b6c';yol(q,[[.14,.2],[.6,.08],[.86,.3],[.5,.42],[.16,.36]]);q.fill();q.fillStyle='#2a2630';yol(q,[[.2,.92],[.5,.6],[.95,.55],[.85,.9]]);q.fill();q.fillStyle='#8a8397';for(let j=0;j<5;j++)daire(q,.2+cs(j,v)*.6,.2+cs(v,j)*.6,.025)}),sx,sy,B,B);
  else if(HAZINE[c]){g.drawImage(spr('H'+c,1,1,q=>{q.lineJoin='round';q.lineWidth=.045;q.strokeStyle='#1b0d14';HSIM[c](q)}),sx,sy,B,B);isik.push([x,y,1.5,'255,225,140'])}
  const U=ac(x,y-1),D=ac(x,y+1),L=ac(x-1,y),Rr=ac(x+1,y),R=RENK[k],e=Math.max(2,B*.075);
  if(U){g.fillStyle=y==1?'#6f9b3c':R[2];g.fillRect(sx,sy,z,y==1?B*.17:e)}if(D){g.fillStyle=R[1];g.fillRect(sx,sy+B-e,z,e)}if(L){g.fillStyle=R[2];g.globalAlpha=.6;g.fillRect(sx,sy,e*.7,z);g.globalAlpha=1}if(Rr){g.fillStyle=R[1];g.fillRect(sx+B-e*.7,sy,e*.7,z)}
  if(y>1){const q=B*.34;if(U&&L)g.drawImage(kose(k,0),sx,sy,q,q);if(U&&Rr)g.drawImage(kose(k,1),sx+B-q,sy,q,q);if(D&&L)g.drawImage(kose(k,2),sx,sy+B-q,q,q);if(D&&Rr)g.drawImage(kose(k,3),sx+B-q,sy+B-q,q,q)}}
 for(let y=Math.max(2,y0);y<=y1;y++)for(let x=Math.max(0,x0);x<=Math.min(EN-1,x1);x++)if(ac(x,y)&&!ac(x,y-1)&&H[y*EN+x]=='.'){const sx=X(x),sy=Y(y),q=g.createLinearGradient(0,sy,0,sy+B*.4);q.addColorStop(0,'#0007');q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(sx,sy,z,B*.4)}
 // dipteki kapışma
 const d=s.dev;if(d&&o.py>ODA_Y-6){const cx=X(d.x)+B/2,cy=Y(d.y)+B/2,vur=C.dv>0;C.dv-=dt;if(d.faz==1){g.save();g.translate(cx,cy);g.scale(B*2,B*2);if(vur)g.translate(Math.sin(t*90)*.04,0);g.translate(-.5,-.5);dayi(g);g.restore()}else dev(g,cx,cy,B*1.12,t,vur?1:.75);const bw=B*3;g.fillStyle='#1b0d14';kutu(g,cx-bw/2,cy-B*(d.faz==1?1.7:2.5),bw,B*.32,B*.16);g.fill();g.fillStyle='#ff4a22';kutu(g,cx-bw/2+3,cy-B*(d.faz==1?1.7:2.5)+3,Math.max(1,(bw-6)*Math.max(0,d.can/d.top)),B*.32-6,B*.1);g.fill();isik.push([d.x,d.y,4,'255,110,40']);
  if(d.lz&&d.faz==1){const l=d.lz,a=l.t<.3,ux=Math.cos(l.a)*B*30,uy=Math.sin(l.a)*B*30,ey=cy-B*.15;g.lineCap='round';for(const[c,q]of a?[['#ff2a2a',.5],['#ffd0c0',.2]]:[['#ff5a4a66',.08+(1.1-l.t)*.12]]){g.strokeStyle=c;g.lineWidth=B*q;g.beginPath();g.moveTo(cx,ey);g.lineTo(cx+ux,ey+uy);g.stroke()}g.lineCap='butt'}
  if(d.kol){const R=(d.faz==1?2.3:3)*B,q=d.kol>.2?-1.9:-1.9+(.2-d.kol)/.2*2.6,vx=Math.cos(q)*R*(d.yon||1),vy=Math.sin(q)*R;g.lineCap='round';for(const[c,l]of[['#1b0d14',.42],[d.faz==1?'#b5652f':'#8d8894',.26]]){g.strokeStyle=c;g.lineWidth=B*l;g.beginPath();g.moveTo(cx+(d.yon||1)*B*.5,cy);g.lineTo(cx+vx,cy+vy);g.stroke()}g.lineCap='butt'}}
 for(const f of o.ates){const cx=X(f.x)+B/2,cy=Y(f.y)+B/2;g.fillStyle='#f2541b';daire(g,cx,cy,B*.3+Math.sin(t*30)*2);g.fillStyle='#ffd45e';daire(g,cx,cy,B*.17);isik.push([f.x,f.y,1.5,'255,120,30']);if(Math.random()<.5)parca(f.x+.5,f.y+.5,0,0,.4,.12,'#ff9a3a',0,2)}
 for(const p of C.par){p.o-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const a=Math.max(0,p.o/p.o0),r=p.r*B*(p.tip==2?2-a:a*.6+.4);g.globalAlpha=p.tip==2?a*.4:Math.min(1,a*2);g.fillStyle=p.renk;const cx=X(p.x),cy=Y(p.y);if(p.tip==1)yild(g,cx,cy,r*2);else if(p.tip==2)daire(g,cx,cy,r);else g.fillRect(cx-r,cy-r,r*2,r*2)}g.globalAlpha=1;C.par=C.par.filter(p=>p.o>0);
 sis(g,o,dt,x0,x1,y0,y1,X,Y,B);
 g.globalCompositeOperation='lighter';const is=(x,y,r,c,a)=>{const cx=X(x)+B/2,cy=Y(y)+B/2,q=g.createRadialGradient(cx,cy,0,cx,cy,r*B);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(cx-r*B,cy-r*B,2*r*B,2*r*B)};
 if(o.py>1)is(o.px,o.py,o.far+.6,'255,205,140',.18);let ni=0;for(const[x,y,r,c]of isik)if(x>x0&&x<x1&&ni++<26)is(x,y,r,c,.26+Math.sin(t*4+x*3+y)*.04);g.globalCompositeOperation='source-over';
 if(s.mod=='oyun'||s.mod=='son'){const hr=0,as=o.kaz&&o.yon==3;g.save();g.translate(X(o.px)+B/2,Y(o.py)+B/2+B*.03);g.scale(B,B);
  if(o.ucus&&!as){const y=o.yon==4?1:-1;g.fillStyle='#ff8a2a';const l=.24+Math.random()*.18;yol(g,[[-.24,.4],[.06,.4],[-.09,.42+l]]);g.fill();g.fillStyle='#fff0a0';yol(g,[[-.17,.4],[-.01,.4],[-.09,.4+l*.6]]);g.fill();g.save();g.translate(0,-.44);g.fillStyle='#6b5a63';g.fillRect(-.03,0,.06,.1);g.fillStyle='#e9d2a4';const pw=.42*Math.abs(Math.cos(t*38))+.06;g.beginPath();g.ellipse(0,0,pw,.045,0,0,7);g.fill();g.restore()}
  if(C.hv>0){C.hv-=dt;if(!C.az)g.translate(Math.sin(t*80)*.05,0)}makine(g,hr,t,as?3:o.yon==4?4:2,!!o.kaz,B);g.restore();
  if(s.mod=='oyun'&&Math.random()<(o.kaz?.3:.08))parca(o.px+.5-(o.yon==4?-.35:.35),o.py+.2,(Math.random()-.5),-1-Math.random(),.8,.09,'#d9d0cc',-1,2)}
 if(o.rota&&s.mod=='oyun'){const q=o.rota,cx=X(q.x)+B/2,cy=Y(q.y)+B/2;g.fillStyle='#fff0d6';g.globalAlpha=.75;for(let i=q.i||0;i<(q.yol?.length||0);i++){const[a,b]=q.yol[i];if(!(a==q.x&&b==q.y))daire(g,X(a)+B/2,Y(b)+B/2,B*.07)}g.globalAlpha=1;const r=B*(.4+(C.az?0:Math.sin(t*7)*.05));for(const[c,l]of[['#2c1520',.16],['#fff0d6',.08]]){g.strokeStyle=c;g.lineWidth=B*l;g.beginPath();g.arc(cx,cy,r,0,7);g.stroke()}}
 g.textAlign='center';g.lineJoin='round';for(const p of C.yaz){p.o-=dt;p.y-=dt*.9;g.globalAlpha=Math.min(1,Math.max(0,p.o*2));g.font=`${Math.round(B*.4*p.b)}px 'Paytone One','Arial Black',sans-serif`;const gw=g.measureText(p.s).width/2+8,cx=Math.max(gw,Math.min(w-gw,X(p.x)+B/2));g.strokeStyle='#1b0d14';g.lineWidth=B*.12;g.strokeText(p.s,cx,Y(p.y));g.fillStyle=p.renk;g.fillText(p.s,cx,Y(p.y))}g.globalAlpha=1;C.yaz=C.yaz.filter(p=>p.o>0)}
function sis(g,o,dt,x0,x1,y0,y1,X,Y,B){const G=o.s.G;if(!C.fa||C.fs!=o.s){C.fa=Float32Array.from(G,v=>v?.4:0);C.fs=o.s}
 const w=x1-x0+1,h=y1-y0+1;if(!F){F=document.createElement('canvas');FD=F.getContext('2d')}if(F.width!=w||F.height!=h||!FI){F.width=w;F.height=h;FI=FD.createImageData(w,h)}const D=FI.data,R=o.far+.3,hz=Math.min(1,dt*9),oda=o.s.dev&&o.py>ODA_Y-6;
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const j=((y-y0)*w+x-x0)*4;let a=0;if(y<1)a=1;else if(y<BOY&&x>=0&&x<EN){const i=y*EN+x,d=Math.hypot(x-o.px,y-o.py),he=G[i]?(y<3||oda?1:d<R?1:d<R+2.5?1-(d-R)*.18:.55):0;a=C.fa[i]+=(he-C.fa[i])*hz}else if(y<3)a=1;const r=RKS[katOf(Math.max(1,y))];D[j]=r[0];D[j+1]=r[1];D[j+2]=r[2];D[j+3]=255*(1-a)}
 FD.putImageData(FI,0,0);g.imageSmoothingEnabled=true;g.save();g.beginPath();g.rect(0,Math.max(0,Y(1)),C.w,C.h);g.clip();g.drawImage(F,X(x0),Y(y0),w*B,h*B);g.restore()}
// Dayı: telsizdeki yüz ve dipteki rakip
function dayi(q){q.lineWidth=.035;q.strokeStyle='#1b0d14';q.fillStyle='#8a5f4a';daire(q,.5,.62,.36,.44);q.beginPath();q.ellipse(.5,.62,.36,.44,0,0,7);q.stroke();q.fillStyle='#ffd9b8';daire(q,.5,.68,.22,.17);q.fillStyle='#ff6d86';daire(q,.5,.57,.08,.06);q.fillStyle='#fff';daire(q,.36,.44,.085);daire(q,.64,.44,.085);q.fillStyle='#1b0d14';daire(q,.38,.45,.04);daire(q,.62,.45,.04);q.fillStyle='#e8e0da';daire(q,.38,.69,.13,.055,.3);daire(q,.62,.69,.13,.055,-.3);q.fillStyle='#e94f2e';kutu(q,.18,.1,.64,.2,.1);q.fill();q.stroke();q.fillStyle='#ffcb3d';daire(q,.5,.2,.07)}
function madenci(q){q.lineWidth=.035;q.strokeStyle='#1b0d14';q.fillStyle='#b9a08c';daire(q,.5,.62,.34,.4);q.beginPath();q.ellipse(.5,.62,.34,.4,0,0,7);q.stroke();q.fillStyle='#1b0d14';daire(q,.37,.52,.06,.09);daire(q,.63,.52,.06,.09);daire(q,.5,.8,.1,.07);q.fillStyle='#ff6d86';daire(q,.5,.64,.07,.05);q.fillStyle='#ffcb3d';q.beginPath();q.moveTo(.14,.36);q.arc(.5,.36,.36,Math.PI,0);q.closePath();q.fill();q.stroke();q.fillStyle='#fff';daire(q,.5,.17,.08)}
function gok(g,o,X,Y,w,t){const B=C.B,yb=Y(1),ha=[['#ff9d6b','#ffd9a0','#fff1c9','#c56a5a','#9b4a50']][0];const q=g.createLinearGradient(0,yb-B*9,0,yb);q.addColorStop(0,ha[0]);q.addColorStop(1,ha[1]);g.fillStyle=q;g.fillRect(0,0,w,yb);
 g.fillStyle=ha[2];daire(g,w*.74-(C.kx-EN/2)*B*.12,yb-B*5.2,B*1.1);
 for(let k=0;k<2;k++){g.fillStyle=ha[3+k];g.beginPath();g.moveTo(-9,yb);for(let i=-1;i<=w/40+1;i++){const x=i*40,u=x/B+C.kx*(.25+k*.25);g.lineTo(x,yb-B*(3-k*1.2+Math.sin(u*.5+k*2)*.7+Math.sin(u*1.3)*.22))}g.lineTo(w+9,yb);g.fill()}
 for(const b of BINA){const sx=X(b.x)+B/2;if(sx<-B*3||sx>w+B*3)continue;g.save();g.translate(sx,yb);g.scale(B,B);g.lineJoin='round';g.lineWidth=.05;g.strokeStyle='#1b0d14';
  const R={kayit:['#6f8fd9','#e8eeff'],yakit:['#e94f2e','#ffe3b0'],alim:['#ffb52e','#ffe9c6'],garaj:['#22978b','#d8efe4'],market:['#8f5bc9','#f1e2ff']}[b.k];
  g.fillStyle=R[1];g.fillRect(-1.35,-1.9,2.7,1.9);g.strokeRect(-1.35,-1.9,2.7,1.9);g.fillStyle='#3b2430';kutu(g,-.62,-1.15,1.24,1.15,[.3,.3,0,0]);g.fill();g.stroke();g.fillStyle='#ffd98a';kutu(g,-.5,-1.03,1,.42,[.22,.22,0,0]);g.fill();g.fillStyle=R[0];kutu(g,-1.55,-2.5,3.1,.75,.12);g.fill();g.stroke();
  if(b.k=='kayit'){g.fillStyle='#e8eeff';g.fillRect(-.05,-3.5,.1,1);daire(g,0,-3.5,.13);g.strokeStyle='#e8eeff';for(let i=1;i<3;i++){g.globalAlpha=.4+.4*Math.sin(t*4-i);g.beginPath();g.arc(0,-3.5,.2+i*.16,-.8,.8);g.moveTo(-(.2+i*.16)*.7,-3.5-(.2+i*.16)*.7);g.arc(0,-3.5,.2+i*.16,3.94,2.34,true);g.stroke()}g.globalAlpha=1}
  if(b.k=='yakit'){g.fillStyle='#e94f2e';kutu(g,.85,-1.2,.42,1.2,.06);g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(.93,-1.08,.26,.26);g.beginPath();g.moveTo(1.27,-.7);g.quadraticCurveTo(1.6,-.6,1.45,-.15);g.stroke()}
  if(b.k=='alim'){for(let i=0;i<5;i++){g.fillStyle=MRENK['bdchi'[i]][0];daire(g,-1.12+(i%3)*.2,-.14-(i>2?.2:0),.13)}g.fillStyle='#6b5a63';g.fillRect(.75,-3.2,.34,.72);g.strokeRect(.75,-3.2,.34,.72);g.fillStyle='#fff';for(let i=0;i<3;i++){const u=(t*.22+i/3)%1;g.globalAlpha=.5*(1-u);daire(g,.92+u*.7,-3.3-u*1.3,.14+u*.25)}g.globalAlpha=1}
  if(b.k=='garaj'){g.save();g.translate(1,-.62);g.rotate(t*.8);g.fillStyle='#8d7f88';for(let i=0;i<8;i++){g.rotate(.785);g.fillRect(-.07,-.36,.14,.2)}daire(g,0,0,.25);g.fillStyle='#d8efe4';daire(g,0,0,.1);g.restore()}
  if(b.k=='market'){for(let i=0;i<6;i++){g.fillStyle=i%2?'#fff':'#8f5bc9';g.beginPath();g.roundRect(-1.5+i*.5,-1.78,.5,.3,[0,0,.16,.16]);g.fill()}g.fillStyle='#e23a2e';for(let i=0;i<3;i++)g.fillRect(-1.2+i*.16,-.5,.12,.5)}
  g.restore();g.fillStyle='#1b0d14';g.textAlign='center';g.textBaseline='middle';g.font=`${B*.52}px 'Paytone One','Arial Black',sans-serif`;g.fillText(b.ad,sx,yb-B*2.11);g.textBaseline='alphabetic'}
 g.fillStyle='#5b8433';for(let x=Math.floor(C.ox);x<C.ox+w/B+1;x++){const u=cs(x,3);if(o.c(x,1)=='.'||BINA.some(b=>Math.abs(b.x-x)<2))continue;const sx=X(x)+u*B*.6;yol(g,[[sx,yb],[sx+B*.05,yb-B*(.12+u*.15)],[sx+B*.1,yb],[sx+B*.17,yb-B*.12],[sx+B*.2,yb]]);g.fill()}}
