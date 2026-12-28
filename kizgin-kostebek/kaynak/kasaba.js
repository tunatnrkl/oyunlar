// Kasaba: her dükkân dev bir eşyadır. Orta nokta (0,0) binanın önündeki yerdir, yukarısı eksi
const KS={satis:0,agiz:0,cevir:0,muhur:0,kayitli:0,ucan:[],kivil:0,tepsi:0,kefe:0,kol:0};
const bnX=k=>BINA.find(b=>b.k==k).x; // binaların anlık hareketleri
const tabela=(g,s,x,y,b,renk,aci=0,dis='#1b0d14')=>{g.save();g.translate(x,y);g.rotate(aci);g.font=`${b}px 'Paytone One','Arial Black',sans-serif`;g.textAlign='center';g.textBaseline='middle';if(dis){g.strokeStyle=dis;g.lineWidth=b*.26;g.lineJoin='round';g.strokeText(s,0,0)}g.fillStyle=renk;g.fillText(s,0,0);g.restore();g.textBaseline='alphabetic'};
const BCIZ={
 // defter ve mühür: basınca mühür iner, sayfana damga vurur
 kayit(g,t,o){if(o&&o.emek&&!KS.kayitli){const u=C.az?0:Math.abs(Math.sin(t*2.6));g.save();g.translate(1.5,-3.0-u*.12);g.fillStyle='#ffcb3d';g.strokeStyle='#1b0d14';g.lineWidth=.07;g.beginPath();g.arc(0,0,.36+u*.03,0,7);g.fill();g.stroke();g.fillStyle='#1b0d14';g.fillRect(-.055,-.22,.11,.25);g.beginPath();g.arc(0,.16,.07,0,7);g.fill();g.restore()}const m=KS.muhur,vur=m>.62?(1-m)/.38:m>.4?1:m/.4,y0=-3.62+(C.az?0:Math.sin(t*1.8)*.04),yM=y0+(-2.02-y0)*(m>0?Math.min(1,vur*vur):0);
  kapsul(g,-1.3,-1.02,.24,1.02,.05,'#8a5a34');kapsul(g,1.06,-1.02,.24,1.02,.05,'#8a5a34');kapsul(g,-1.55,-1.22,3.1,.26,.07,dik(g,-1.22,-.96,'#d39a5c','#a8713f'));
  g.fillStyle='#1f4f8a';yol(g,[[-1.42,-2.78],[1.42,-2.78],[1.55,-1.2],[-1.55,-1.2]]);g.fill();g.stroke();
  for(const d of[-1,1]){g.fillStyle=d<0?'#fff6df':'#fffaf0';g.beginPath();g.moveTo(0,-2.66);g.quadraticCurveTo(d*.6,-2.92,d*1.3,-2.72);g.lineTo(d*1.42,-1.32);g.quadraticCurveTo(d*.6,-1.5,0,-1.26);g.closePath();g.fill();g.stroke()}
  g.fillStyle='#0000001c';yol(g,[[0,-2.66],[.18,-2.74],[.18,-1.34],[0,-1.26]]);g.fill();
  g.save();g.translate(-.68,-2.06);g.scale(.88,.88);makine(g,{...makineHal(o),t:1.5,faz:.3});g.restore();
  g.strokeStyle='#8fb0cf';g.lineWidth=.03;g.beginPath();for(let i=0;i<5;i++){g.moveTo(.26,-2.5+i*.23);g.lineTo(1.2,-2.55+i*.24)}g.stroke();g.strokeStyle='#1b0d14';g.lineWidth=.05;
  if(KS.kayitli||m>0&&m<.6){g.save();g.translate(.74,-2.02);g.rotate(-.2);g.strokeStyle='#d8302f';g.lineWidth=.07;g.beginPath();g.arc(0,0,.4,0,7);g.stroke();g.lineWidth=.1;g.lineCap='round';g.beginPath();g.moveTo(-.18,.02);g.lineTo(-.04,.17);g.lineTo(.2,-.15);g.stroke();g.restore();g.strokeStyle='#1b0d14';g.lineWidth=.05;g.lineCap='butt'}
  g.fillStyle='#d8302f';yol(g,[[-.08,-2.68],[.08,-2.68],[.08,-1.02],[0,-1.14],[-.08,-1.02]]);g.fill();g.stroke();
  g.save();g.translate(.74,yM);kapsul(g,-.46,-.2,.92,.2,.05,'#d8302f');kapsul(g,-.4,-.42,.8,.26,.08,dik(g,-.42,-.16,'#ffd98a','#d08a35'));g.fillStyle=dik(g,-1.05,-.4,'#ffd98a','#d08a35','#8f5418');g.beginPath();g.moveTo(-.15,-.4);g.quadraticCurveTo(-.06,-.62,-.2,-.76);g.bezierCurveTo(-.42,-1.12,.42,-1.12,.2,-.76);g.quadraticCurveTo(.06,-.62,.15,-.4);g.closePath();g.fill();g.stroke();g.fillStyle='#ffffff90';daire(g,-.1,-.88,.06,.04,-.6);g.restore();
  tabela(g,'Kayıt',-.72,-3.02,.42,'#fff')},
 // köy tulumbası: basınca kolu iner kalkar, altın yakıt akar
 yakit(g,t,o,mx){const ak=o.akis,a=ak?Math.sin(t*9)*.34+.05:-.12,dol=1;
  kapsul(g,-1.72,-2.05,1.5,2.05,.16,dik(g,-2.05,0,'#ffb347','#ee7f1f','#b9540e'));g.fillStyle='#8f3f0c';for(const y of[-1.72,-.42]){g.fillRect(-1.72,y,1.5,.09)}g.strokeRect(-1.72,-1.72,1.5,.09);g.strokeRect(-1.72,-.42,1.5,.09);g.fillStyle='#ffffff40';kutu(g,-1.58,-1.5,.14,.95,.07);g.fill();
  kapsul(g,-.35,-.3,1.75,.3,.08,'#8d8794');kapsul(g,-.2,-.42,.8,.16,.05,'#6d6775');
  g.save();g.translate(.2,-2.72);g.rotate(a);g.lineCap='round';for(const[c,w]of[['#1b0d14',.26],['#2fae72',.16]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(.1,-.08);g.quadraticCurveTo(-.75,-.55,-1.4,.12);g.stroke()}g.strokeStyle='#1b0d14';g.lineWidth=.05;g.lineCap='butt';g.fillStyle='#d8302f';daire(g,-1.42,.14,.17);g.beginPath();g.arc(-1.42,.14,.17,0,7);g.stroke();g.restore();
  g.fillStyle='#2fae72';g.beginPath();g.moveTo(.3,-2.1);g.lineTo(1.08,-2.1);g.quadraticCurveTo(1.36,-2.08,1.34,-1.7);g.lineTo(1.08,-1.7);g.quadraticCurveTo(1.08,-1.82,.9,-1.82);g.lineTo(.3,-1.82);g.closePath();g.fill();g.stroke();
  kapsul(g,-.06,-2.45,.52,2.08,.08,dik(g,-2.45,-.4,'#6fe0a0','#2fae72','#1c7a4e'));kapsul(g,-.16,-2.52,.72,.16,.05,'#ffcb3d');kapsul(g,-.16,-1.02,.72,.14,.05,'#ffcb3d');g.fillStyle='#ffffff60';kutu(g,.02,-2.24,.08,1.1,.04);g.fill();
  g.fillStyle='#2fae72';g.beginPath();g.moveTo(-.12,-2.52);g.bezierCurveTo(-.12,-3.1,.52,-3.1,.52,-2.52);g.closePath();g.fill();g.stroke();g.fillStyle='#ffcb3d';daire(g,.2,-3,.12);g.beginPath();g.arc(.2,-3,.12,0,7);g.stroke();
  tabela(g,'Yakıt',-.98,-1.26,.42,'#fff6df');
  if(ak){const x=mx,y=-.72;g.lineCap='round';for(const[c,w]of[['#b9740e',.17],['#ffcb3d',.11],['#fff3b0',.035]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(1.21,-1.72);g.bezierCurveTo(1.24+Math.sin(t*20)*.02,-1.3,x+(1.3-x)*.4,-1.35,x,y);g.stroke()}g.lineCap='butt';if(Math.random()<.5)parca(o.px+.5+(x-(o.px-bnX('yakit'))),o.py+.2,(Math.random()-.5)*3,-2,.4,.05,'#ffcb3d',12)}
  else if(!C.az){const u=(t*.55)%1;g.globalAlpha=1-u;g.fillStyle='#ffcb3d';daire(g,1.21,-1.66+u*u*1.3,.05,.07);g.globalAlpha=1}},
 // dev terazi: madenin bir kefeye, paran öbür kefeye
 alim(g,t){const h=Math.min(1,KS.agiz*4),he=KS.satis>0?-.2:h?.2:Math.sin(t*1.1)*.025;KS.kefe+=(he-KS.kefe)*.12;const a=KS.kefe;
  kapsul(g,-.85,-.22,1.7,.22,.07,'#7a3f8f');kapsul(g,-.55,-.4,1.1,.2,.06,'#9c56b5');
  g.fillStyle=dik(g,-3,-.4,'#ffe59a','#e8a92c','#a5690f');g.beginPath();g.moveTo(-.12,-2.8);g.quadraticCurveTo(-.05,-1.6,-.3,-.4);g.lineTo(.3,-.4);g.quadraticCurveTo(.05,-1.6,.12,-2.8);g.closePath();g.fill();g.stroke();
  const X=1.12*Math.cos(a),Y=1.12*Math.sin(a);
  for(const d of[-1,1]){const x=d*X,y=-2.86+d*-Y,k=y+1.02;g.strokeStyle='#1b0d14';g.lineWidth=.035;g.beginPath();g.moveTo(x-.5,k);g.lineTo(x,y);g.lineTo(x+.5,k);g.stroke();g.lineWidth=.05;
   if(d<0){for(const[c,q,z,b]of[['d',-.24,-.1,.16],['g',.12,-.12,.17],['b',-.03,-.3,.15]])tane(g,c,x+q,k+z,b,1);g.strokeStyle='#1b0d14';g.lineWidth=.05}
   else for(let i=0;i<7;i++){const u=x-.3+(i%4)*.2,w=k-.04-(i>3?.14:0);g.fillStyle='#ffcb3d';daire(g,u+(i>3?.1:0),w,.15,.08);g.lineWidth=.03;g.beginPath();g.ellipse(u+(i>3?.1:0),w,.15,.08,0,0,7);g.stroke()}
   g.lineWidth=.05;g.fillStyle=dik(g,k-.02,k+.3,'#ffe59a','#d8932a');g.beginPath();g.moveTo(x-.62,k);g.quadraticCurveTo(x-.45,k+.32,x,k+.32);g.quadraticCurveTo(x+.45,k+.32,x+.62,k);g.closePath();g.fill();g.stroke()}
  g.save();g.translate(0,-2.86);g.rotate(-a);kapsul(g,-1.24,-.08,2.48,.16,.07,dik(g,-.08,.08,'#ffe59a','#e8a92c'));g.restore();g.fillStyle='#d8302f';daire(g,0,-2.86,.17);g.beginPath();g.arc(0,-2.86,.17,0,7);g.stroke();
  kapsul(g,-.62,-3.66,1.24,.52,.1,'#7a3f8f');tabela(g,'Alım',0,-3.4,.38,'#ffe59a')},
 // alet çantası: garaj
 garaj(g,t,o){const ac=o.bina=='garaj';
  const alet=(x,a,f)=>{g.save();g.translate(x,-1.7);g.rotate(a);f();g.restore()};
  alet(-1.05,-.2,()=>{kapsul(g,-.09,-1.15,.18,1.2,.04,'#cfd8e0');g.fillStyle='#cfd8e0';g.beginPath();g.arc(0,-1.3,.27,-1.05,4.19);g.lineTo(-.02,-1.24);g.closePath();g.fill();g.stroke()});
  alet(-.35,.04,()=>{kapsul(g,-.045,-1.35,.09,.8,.02,'#cfd8e0');kapsul(g,-.15,-.68,.3,.7,.1,'#ffb52e');g.strokeStyle='#a5650f';g.lineWidth=.03;g.beginPath();g.moveTo(-.05,-.6);g.lineTo(-.05,0);g.moveTo(.05,-.6);g.lineTo(.05,0);g.stroke();g.strokeStyle='#1b0d14';g.lineWidth=.05});
  alet(.35,.13,()=>{kapsul(g,-.07,-1.2,.14,1.2,.03,'#c08a50');kapsul(g,-.38,-1.45,.6,.3,.05,'#6b7684');yol(g,[[.22,-1.42],[.46,-1.3],[.22,-1.18]]);g.fillStyle='#6b7684';g.fill();g.stroke()});
  // açık kapak
  g.save();g.translate(1.5,-1.62);g.rotate(ac?.5+Math.sin(t*2)*.01:.36);kapsul(g,-.12,-1.7,.32,1.75,.09,dik(g,-1.7,0,'#ff7a5c','#d8432b'));kapsul(g,.18,-1.15,.12,.55,.05,'#3b2430');g.restore();
  kapsul(g,-1.62,-1.75,3.24,1.75,.12,dik(g,-1.75,0,'#f2603f','#d8432b','#a52d1e'));kapsul(g,-1.7,-1.86,3.4,.26,.06,'#ff8a6a');
  g.fillStyle='#1d1218';kutu(g,-.78,-1.12,1.56,1.12,[.16,.16,0,0]);g.fill();g.stroke();const q=g.createRadialGradient(0,-.95,.05,0,-.7,.95);q.addColorStop(0,'#ffe2a0');q.addColorStop(1,'#ffb84a00');g.fillStyle=q;g.fillRect(-.76,-1.1,1.52,1.1);
  g.save();g.beginPath();g.rect(-.76,-1.1,1.52,1.1);g.clip();const pr=ac?.93:.0;for(let i=0;i<5;i++){g.fillStyle=i%2?'#8d98a5':'#a9b4c0';g.fillRect(-.76,-1.1+i*.225-pr,1.52,.225)}g.restore();
  for(const x of[-1.25,1.25]){kapsul(g,x-.17,-1.66,.34,.32,.05,'#ffcb3d');g.fillStyle='#1b0d14';g.fillRect(x-.06,-1.55,.12,.12)}
  for(let i=0;i<4;i++){g.fillStyle='#00000030';daire(g,-1.42,-1.1+i*.3,.045);daire(g,1.42,-1.1+i*.3,.045)}
  tabela(g,'Garaj',0,-1.37,.4,'#fff');
  if(KS.kivil>0&&!C.az)for(let i=0;i<2;i++)parca(o.px+.5+(Math.random()-.5)*.8,o.py+.4,(Math.random()-.5)*7,-3-Math.random()*4,.5,.06,Math.random()<.5?'#ffe27a':'#fff',14)},
 // şeker makinesi: market
 market(g,t){const d=KS.cevir>0?(1.2-KS.cevir)*7:0;
  kapsul(g,-1.05,-.2,2.1,.2,.05,'#4a2a63');g.fillStyle=dik(g,-1.45,0,'#b47ae8','#8f5bc9','#5f3592');yol(g,[[-.82,-1.42],[.82,-1.42],[1,-.18],[-1,-.18]]);g.fill();g.stroke();
  const sallan=KS.cevir>0&&!C.az?Math.sin(t*50)*.015:0;g.save();g.translate(sallan,0);
  g.fillStyle='#cfe9f5';daire(g,0,-2.35,1.12);g.save();g.beginPath();g.arc(0,-2.35,1.1,0,7);g.clip();const K=['yedek','dinamit','tamir','isin','aktar','buyuk'],R=['#ff8a6a','#ffd23d','#7fe0cd','#c9a6ff','#8dd0ff','#ff9ab4'];
  [[-.72,-1.72],[-.24,-1.55],[.26,-1.54],[.74,-1.74],[-.5,-2.1],[.02,-1.98],[.52,-2.12],[-.86,-2.26],[-.2,-2.42],[.88,-2.3]].forEach(([x,y],i)=>{const h=KS.cevir>0?Math.abs(Math.sin(t*14+i*1.7))*.12:0;g.fillStyle=R[i%6];daire(g,x,y-h,.265);g.lineWidth=.03;g.beginPath();g.arc(x,y-h,.265,0,7);g.stroke();g.fillStyle='#ffffff66';daire(g,x,y-h,.225);g.save();g.translate(x-.17,y-h-.17);g.scale(.34,.34);g.lineWidth=.05;PSIM[K[i%6]](g);g.restore();g.strokeStyle='#1b0d14'});g.restore();
  g.lineWidth=.05;g.beginPath();g.arc(0,-2.35,1.12,0,7);g.stroke();g.strokeStyle='#ffffffb0';g.lineWidth=.09;g.lineCap='round';g.beginPath();g.arc(0,-2.35,.95,3.35,4.25);g.stroke();g.lineCap='butt';g.strokeStyle='#1b0d14';g.lineWidth=.05;
  kapsul(g,-.62,-3.52,1.24,.2,.06,'#8f5bc9');g.fillStyle='#b47ae8';g.beginPath();g.ellipse(0,-3.5,.44,.26,0,3.14,0);g.closePath();g.fill();g.stroke();g.restore();
  kapsul(g,-.92,-1.5,1.84,.2,.06,'#e6d3fb');tabela(g,'Market',0,-1.1,.36,'#fff');
  g.save();g.translate(.62,-.62);g.rotate(d);g.fillStyle='#dfe7ee';daire(g,0,0,.17);g.beginPath();g.arc(0,0,.17,0,7);g.stroke();kapsul(g,-.15,-.04,.3,.08,.02,'#8d98a5');g.restore();kapsul(g,-.3,-.72,.6,.5,.1,'#2a1430')}};
function binaCizim(g,b,o,sx,yb,B,t){const ar=ACILIS.find(a=>a.bina==b.k);if(!binaAcik(o.s,b.k)&&!(ar&&o.s.acik[ar.k]==1))return;g.save();g.translate(sx,yb);g.scale(B,B);g.lineJoin='round';g.lineWidth=.05;g.strokeStyle='#1b0d14';g.fillStyle='#00000026';daire(g,0,0,1.7,.1);if(binaAcik(o.s,b.k))BCIZ[b.k](g,t,o,o.px-b.x+(C.myon==4?.42:-.42));else arsaCiz(g,ar,t);g.restore()}
// kurulmayı bekleyen arsa
function arsaCiz(g,a){iskeleCiz(g);tabela(g,a.ad,0,-2.4,.4,'#ffd98a')}
// uçuşan madenler ve paralar: dünya konumundan dünya ya da ekran konumuna
function ucusCiz(g,o,dt,X,Y,B){for(const k of['agiz','satis','cevir','muhur','kivil','tepsi'])KS[k]=Math.max(0,KS[k]-dt*(k=='muhur'?1.9:1));
 for(const u of KS.ucan){u.t+=dt;if(u.t<0)continue;const q=Math.min(1,u.t/u.s),e=u.para?q*q:q,x0=X(u.x0),y0=Y(u.y0),x1=u.ekran?u.x1:X(u.x1),y1=u.ekran?u.y1:Y(u.y1),x=x0+(x1-x0)*e,y=y0+(y1-y0)*e-Math.sin(q*3.14)*B*(u.para?.6:1.5);
  if(u.para){g.fillStyle='#ffcb3d';daire(g,x,y,B*.15*Math.abs(Math.cos(u.t*11))+1,B*.15);g.strokeStyle='#a5700f';g.lineWidth=2;g.beginPath();g.ellipse(x,y,B*.15*Math.abs(Math.cos(u.t*11))+1,B*.15,0,0,7);g.stroke()}
  else{g.save();g.translate(x,y);g.rotate(u.t*9);g.scale(B*.62,B*.62);tane(g,u.c,0,0,.3,1);g.restore()}
  if(q>=1&&!u.b){u.b=1;u.son&&u.son()}}KS.ucan=KS.ucan.filter(u=>!u.b);
}
// ---- mahzen: garajın ve marketin yer altındaki odası, toprağın içinde kesit olarak görünür
function mahzenCiz(cv,w,h,tip){const d=C.d;cv.width=w*d;cv.height=h*d;cv.style.width=w+'px';cv.style.height=h+'px';const g=cv.getContext('2d');g.scale(d,d);
 const yolu=(p,s)=>{const n=26,L=[];for(let i=0;i<=n;i++)L.push([p+(w-2*p)*i/n,p*.5+cs(i,s)*5]);for(let i=1;i<=n;i++)L.push([w-p-cs(i,s+1)*6,p+(h-p)*i/n]);for(let i=1;i<=n;i++)L.push([w-p-(w-2*p)*i/n,h+4]);for(let i=1;i<n;i++)L.push([p+cs(i,s+2)*6,h-(h-p)*i/n]);yol(g,L)};
 const G=tip=='garaj',A=tip=='alim',D=A?['#a86a35','#8f5729','#bb7a42']:G?['#2e6a66','#255652','#3d807a']:tip=='isle'?['#7a3526','#5f281d','#964632']:['#6b4391','#553276','#8257ab'];
 g.fillStyle='#1b0d14';yolu(1,3);g.fill();g.fillStyle='#7a4429';yolu(4,3);g.fill();g.save();yolu(11,7);g.clip();g.fillStyle=D[0];g.fillRect(0,0,w,h);
 if(G){g.fillStyle=D[1];for(let y=22;y<h;y+=18)for(let x=20+(y/18&1)*0;x<w;x+=18)daire(g,x,y,2)}
 else for(let j=0,y=8;y<h;y+=24,j++)for(let x=-(j%2)*28;x<w;x+=56){g.fillStyle=cs(x,j)>.7?D[2]:cs(x,j)<.2?D[1]:D[0];g.fillRect(x+1.5,y+1.5,53,21)}
 if(A){g.fillStyle='#1b0d14';g.fillRect(0,0,w,31);const n=Math.round(w/34),e=w/n;for(let i=0;i<n;i++){g.fillStyle=i%2?'#fff0d6':'#7a3f8f';g.beginPath();g.moveTo(i*e,0);g.lineTo(i*e+e,0);g.lineTo(i*e+e,20);g.arc(i*e+e/2,20,e/2-.5,0,3.14);g.closePath();g.fill()}}
 const q=g.createRadialGradient(w/2,30,8,w/2,60,Math.max(w,h)*.72);q.addColorStop(0,'#ffe9a8aa');q.addColorStop(.35,'#ffd98a33');q.addColorStop(1,'#12081490');g.fillStyle=q;g.fillRect(0,0,w,h);
 if(!A){g.strokeStyle='#1b0d14';g.lineWidth=3;g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,18);g.stroke();g.fillStyle='#5a5566';kutu(g,w/2-6,14,12,9,2);g.fill();g.fillStyle='#fff6cf';daire(g,w/2,30,9)}g.restore();
 g.strokeStyle='#1b0d14';g.lineWidth=3;yolu(11,7);g.stroke()}
// kurulmayı bekleyen yapının iskelesi
function iskeleCiz(g){for(const x of[-.95,.8])kapsul(g,x,-1.7,.15,1.7,.03,'#a8713f');for(const y of[-1.6,-.85])kapsul(g,-1.1,y,2.2,.14,.03,'#c08a50');g.beginPath();g.moveTo(-.85,-.1);g.lineTo(.85,-.75);g.stroke();for(const[x,y]of[[-.5,0],[.05,0],[-.22,-.28]])kapsul(g,x,y-.28,.52,.27,.04,'#b5422e');tabela(g,'Meydan',0,-2.05,.4,'#ffe59a')}
