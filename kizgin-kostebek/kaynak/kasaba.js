// Kasaba: her dükkân dev bir eşyadır. Orta nokta (0,0) binanın önündeki yerdir, yukarısı eksi
const KS={satis:0,agiz:0,cevir:0,flas:0,foto:null,ucan:[],kivil:0}; // binaların anlık hareketleri
const tabela=(g,s,x,y,b,renk,aci=0,dis='#1b0d14')=>{g.save();g.translate(x,y);g.rotate(aci);g.font=`${b}px 'Paytone One','Arial Black',sans-serif`;g.textAlign='center';g.textBaseline='middle';if(dis){g.strokeStyle=dis;g.lineWidth=b*.26;g.lineJoin='round';g.strokeText(s,0,0)}g.fillStyle=renk;g.fillText(s,0,0);g.restore();g.textBaseline='alphabetic'};
const BCIZ={
 // fotoğraf makinesi: önünden geçince resmini çeker, bu senin kaydındır
 kayit(g,t){const f=KS.flas;
  g.fillStyle='#7fb7c9';g.fillRect(-1.12,-1.5,2.24,1.5);g.fillStyle='#5c96ab';g.beginPath();g.moveTo(-1.12,-.25);g.lineTo(-.6,-.8);g.lineTo(-.25,-.45);g.lineTo(.3,-1);g.lineTo(1.12,-.3);g.lineTo(1.12,0);g.lineTo(-1.12,0);g.fill();g.fillStyle='#fff3c4';daire(g,-.7,-1.1,.15);
  g.fillStyle='#c33b4a';for(const y of[-1,1]){g.beginPath();g.moveTo(y*1.2,-1.5);g.quadraticCurveTo(y*.62,-1.1,y*1.02,0);g.lineTo(y*1.2,0);g.closePath();g.fill();g.stroke()}
  for(const x of[-1.32,1.32]){kapsul(g,x-.09,-1.35,.18,1.35,.04,'#a8713f');kapsul(g,x-.17,-.13,.34,.13,.04,'#6d4526')}
  kapsul(g,-.95,-3.12,.52,.3,.06,'#5a5566');kapsul(g,.32,-3.3,.86,.5,.08,f>.3?'#fff':'#dfe8ef');g.fillStyle=f>.3?'#fffbe0':'#a9bccb';kutu(g,.42,-3.22,.66,.34,.05);g.fill();
  kapsul(g,-1.55,-2.85,3.1,1.55,.22,dik(g,-2.85,-1.3,'#4a6fc4','#3a59a6','#2a4384'));g.fillStyle='#ffffff26';kutu(g,-1.45,-2.77,2.9,.14,.07);g.fill();kapsul(g,-1.55,-2.2,3.1,.52,0,'#26304f');
  g.fillStyle='#e8edf2';daire(g,.28,-2.08,.66);g.beginPath();g.arc(.28,-2.08,.66,0,7);g.stroke();g.fillStyle='#26304f';daire(g,.28,-2.08,.53);const q=g.createRadialGradient(.18,-2.2,.04,.28,-2.08,.44);q.addColorStop(0,'#b9e4ff');q.addColorStop(.4,'#4a7fd0');q.addColorStop(1,'#111a3a');g.fillStyle=q;daire(g,.28,-2.08,.42);g.fillStyle='#fff';daire(g,.13,-2.25,.09,.06,-.6);
  tabela(g,'Kayıt',-.86,-2.5,.36,'#fff');g.fillStyle=t%1.6<.8?'#ff5a4a':'#7a2a30';daire(g,-1.3,-1.52,.07);
  if(f>0){g.globalAlpha=Math.min(1,f);g.fillStyle='#fffbe0';yild(g,.75,-3.05,.4+f*1.5);g.globalAlpha=1}},
 // çaydanlık: altına park et, demli yakıt dolar
 yakit(g,t,o,mx){const ak=o.akis,s=ak&&!C.az?Math.sin(t*22)*.012:0;
  kapsul(g,-1.3,-.34,2.2,.34,.06,'#4a3d48');g.fillStyle='#ff8a2a';for(let i=0;i<5;i++){const x=-.95+i*.38,h=.16+Math.sin(t*11+i*2)*.05;yol(g,[[x-.09,-.34],[x+.09,-.34],[x,-.34-h]]);g.fill()}
  g.save();g.translate(s,0);g.lineWidth=.17;g.strokeStyle='#1b0d14';g.beginPath();g.moveTo(-1.1,-1.55);g.bezierCurveTo(-1.95,-1.5,-1.85,-.55,-1.15,-.72);g.stroke();g.lineWidth=.09;g.strokeStyle='#3b2430';g.stroke();g.strokeStyle='#1b0d14';g.lineWidth=.05;
  const govde=(x,y,w,h,r)=>{g.fillStyle=dik(g,y-h,y+h,'#ff8a6a','#e8452e','#a82a20');daire(g,x,y,w,h);g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.stroke();g.fillStyle='#ffffff5c';daire(g,x-w*.5,y-h*.42,w*.2,h*.13,-.7)};
  g.fillStyle='#e8452e';g.beginPath();g.moveTo(.4,-1);g.quadraticCurveTo(.95,-1.05,.98,-1.62);g.lineTo(1.16,-1.62);g.quadraticCurveTo(1.2,-.72,.4,-.6);g.closePath();g.fill();g.stroke();
  govde(-.3,-1.06,1.02,.68);for(let i=0;i<6;i++){g.fillStyle='#fff0d6';daire(g,-1+i*.28,-.62+Math.abs(i-2.5)*-.05,.055)}
  kapsul(g,-.82,-1.86,1.04,.2,.06,'#c9d2da');
  g.fillStyle='#e8452e';g.beginPath();g.moveTo(.1,-2.36);g.quadraticCurveTo(.72,-2.4,.86,-2.86);g.lineTo(1.08,-2.76);g.quadraticCurveTo(.95,-2,.1,-2);g.closePath();g.fill();g.stroke();
  g.lineWidth=.14;g.beginPath();g.moveTo(-.8,-2.5);g.bezierCurveTo(-1.45,-2.55,-1.35,-1.85,-.82,-2);g.stroke();g.lineWidth=.07;g.strokeStyle='#3b2430';g.stroke();g.strokeStyle='#1b0d14';g.lineWidth=.05;
  govde(-.3,-2.24,.62,.46);g.fillStyle='#c93526';g.beginPath();g.ellipse(-.3,-2.62,.4,.13,0,3.14,0);g.closePath();g.fill();g.stroke();g.fillStyle='#3b2430';daire(g,-.3,-2.82,.09);
  tabela(g,'Yakıt',-.3,-1.24,.4,'#fff0d6');g.restore();
  if(!ak&&!C.az){g.fillStyle='#fff';for(let i=0;i<3;i++){const u=(t*.3+i/3)%1;g.globalAlpha=.42*(1-u);daire(g,1.02+Math.sin(u*5+i)*.1,-2.95-u*.9,.07+u*.13)}g.globalAlpha=1}
  if(ak){const x=mx,y=-.72;g.lineCap='round';for(const[c,w]of[['#b9740e',.15],['#ffcb3d',.095],['#fff3b0',.03]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(1,-2.8);g.bezierCurveTo(1.35+Math.sin(t*20)*.02,-2.7,x+(1.4-x)*.4,-1.5,x,y);g.stroke()}g.lineCap='butt';if(Math.random()<.5)parca(o.px+.5+(x-(o.px-BINA[1].x)),o.py+.2,(Math.random()-.5)*3,-2,.4,.05,'#ffcb3d',12)}},
 // kumbara: madeni yer, parayı verir
 alim(g,t){const a=KS.agiz,c=a>0?Math.abs(Math.sin(a*13)):0,y=-1.52-c*.05,kp=kesir(t/4.3)<.035;
  for(const x of[-.8,.8])kapsul(g,x-.27,-.42,.54,.42,.1,'#e0708a');
  for(const d of[-1,1]){g.fillStyle='#f28aa2';g.beginPath();g.moveTo(d*.72,y-.98);g.quadraticCurveTo(d*1.2,y-1.75,d*1.42,y-1.2);g.quadraticCurveTo(d*1.42,y-.75,d*1.16,y-.5);g.closePath();g.fill();g.stroke();g.fillStyle='#c94f70';g.beginPath();g.moveTo(d*.95,y-.98);g.quadraticCurveTo(d*1.18,y-1.4,d*1.28,y-1.1);g.quadraticCurveTo(d*1.24,y-.85,d*1.1,y-.72);g.closePath();g.fill()}
  g.fillStyle=dik(g,y-1.2,y+1.2,'#ffc0cc','#f793aa','#d9627f');daire(g,0,y,1.42,1.22);g.beginPath();g.ellipse(0,y,1.42,1.22,0,0,7);g.stroke();g.fillStyle='#ffffff70';daire(g,-.78,y-.72,.22,.1,-.6);
  kapsul(g,-.36,y-1.17,.72,.14,.07,'#5b2436');const zp=(t*.5)%2;if(KS.satis>0||zp<.7){const u=KS.satis>0?kesir(t*2.2):zp/.7,cy=y-1.95+u*.75;if(u<.94){g.save();g.beginPath();g.rect(-1,y-3,2,1.9);g.clip();g.fillStyle='#ffcb3d';daire(g,0,cy,.2);g.lineWidth=.04;g.beginPath();g.arc(0,cy,.2,0,7);g.stroke();g.fillStyle='#e09a16';daire(g,0,cy,.09);g.restore();g.lineWidth=.05}}
  g.fillStyle='#1b0d14';for(const d of[-1,1])if(kp||c>.7){g.lineWidth=.07;g.beginPath();g.arc(d*.62,y-.4,.13,3.5,5.9);g.stroke();g.lineWidth=.05}else{daire(g,d*.62,y-.38,.115,.14);g.fillStyle='#fff';daire(g,d*.62+.04,y-.43,.04);g.fillStyle='#1b0d14'}
  g.fillStyle='#ef7d98';daire(g,0,y-.12,.5,.34);g.beginPath();g.ellipse(0,y-.12,.5,.34,0,0,7);g.stroke();g.fillStyle='#8f2f4c';daire(g,-.17,y-.12,.075,.13);daire(g,.17,y-.12,.075,.13);
  const m=.05+c*.26;g.fillStyle='#5b1c30';g.beginPath();g.ellipse(0,y+.5,.46,m,0,0,7);g.fill();g.stroke();if(m>.15){g.fillStyle='#ff8aa0';daire(g,0,y+.5+m*.5,.24,m*.4)}
  g.fillStyle='#ff6d86';g.globalAlpha=.5;daire(g,-.95,y+.05,.2,.13);daire(g,.95,y+.05,.2,.13);g.globalAlpha=1;
  tabela(g,'Alım',0,y-.78,.4,'#fff')},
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
function binaCizim(g,b,o,sx,yb,B,t){g.save();g.translate(sx,yb);g.scale(B,B);g.lineJoin='round';g.lineWidth=.05;g.strokeStyle='#1b0d14';g.fillStyle='#00000026';daire(g,0,0,1.7,.1);BCIZ[b.k](g,t,o,o.px-b.x+(C.myon==4?.42:-.42));g.restore()}
// uçuşan madenler ve paralar: dünya konumundan dünya ya da ekran konumuna
function ucusCiz(g,o,dt,X,Y,B){for(const k of['agiz','satis','cevir','flas','kivil'])KS[k]=Math.max(0,KS[k]-dt*(k=='flas'?2.4:1));
 for(const u of KS.ucan){u.t+=dt;if(u.t<0)continue;const q=Math.min(1,u.t/u.s),e=u.para?q*q:q,x0=X(u.x0),y0=Y(u.y0),x1=u.ekran?u.x1:X(u.x1),y1=u.ekran?u.y1:Y(u.y1),x=x0+(x1-x0)*e,y=y0+(y1-y0)*e-Math.sin(q*3.14)*B*(u.para?.6:1.5);
  if(u.para){g.fillStyle='#ffcb3d';daire(g,x,y,B*.15*Math.abs(Math.cos(u.t*11))+1,B*.15);g.strokeStyle='#a5700f';g.lineWidth=2;g.beginPath();g.ellipse(x,y,B*.15*Math.abs(Math.cos(u.t*11))+1,B*.15,0,0,7);g.stroke()}
  else{g.save();g.translate(x,y);g.rotate(u.t*9);g.scale(B*.62,B*.62);tane(g,u.c,0,0,.3,1);g.restore()}
  if(q>=1&&!u.b){u.b=1;u.son&&u.son()}}KS.ucan=KS.ucan.filter(u=>!u.b);
 const f=KS.foto;if(f){f.t+=dt;const e=Math.min(1,f.t/.45),c=f.t>3?Math.max(0,1-(f.t-3)/.4):1;if(!c)KS.foto=null;else{const w=B*2.1,h=B*2.25;g.save();g.globalAlpha=c;g.translate(X(BINA[0].x+.5)+B*(.2+1.95*e),Y(1)-B*(2.6+e*.55)+(1-c)*-20);g.rotate(-.5+.6*e);g.scale(.35+.65*e,.35+.65*e);
  g.fillStyle='#0004';g.fillRect(-w/2+4,-h/2+5,w,h);g.fillStyle='#fffdf6';g.fillRect(-w/2,-h/2,w,h);const r=w*.44;g.save();g.beginPath();g.rect(-r,-h/2+w*.06,2*r,2*r*.82);g.clip();g.fillStyle='#ffc48a';g.fillRect(-r,-h/2,2*r,h);g.fillStyle='#c56a5a';daire(g,-r*.5,h*.16,r*.9,r*.5);g.fillStyle='#a5613a';g.fillRect(-r,h*.16,2*r,h);g.translate(-B*.06,-h*.045);g.scale(B*1.22,B*1.22);makine(g,{...f.m,t:1.5,faz:.3});g.restore();
  g.fillStyle='#2c1520';g.textAlign='center';g.font=`${B*.28}px 'Paytone One',sans-serif`;g.fillText('Kaydedildi',0,h/2-B*.13);g.restore()}}}
// ---- mahzen: garajın ve marketin yer altındaki odası, toprağın içinde kesit olarak görünür
function mahzenCiz(cv,w,h,tip){const d=C.d;cv.width=w*d;cv.height=h*d;cv.style.width=w+'px';cv.style.height=h+'px';const g=cv.getContext('2d');g.scale(d,d);
 const yolu=(p,s)=>{const n=26,L=[];for(let i=0;i<=n;i++)L.push([p+(w-2*p)*i/n,p*.5+cs(i,s)*5]);for(let i=1;i<=n;i++)L.push([w-p-cs(i,s+1)*6,p+(h-p)*i/n]);for(let i=1;i<=n;i++)L.push([w-p-(w-2*p)*i/n,h+4]);for(let i=1;i<n;i++)L.push([p+cs(i,s+2)*6,h-(h-p)*i/n]);yol(g,L)};
 const G=tip=='garaj',D=G?['#2e6a66','#255652','#3d807a']:['#6b4391','#553276','#8257ab'];
 g.fillStyle='#1b0d14';yolu(1,3);g.fill();g.fillStyle='#7a4429';yolu(4,3);g.fill();g.save();yolu(11,7);g.clip();g.fillStyle=D[0];g.fillRect(0,0,w,h);
 if(G){g.fillStyle=D[1];for(let y=22;y<h;y+=18)for(let x=20+(y/18&1)*0;x<w;x+=18)daire(g,x,y,2)}
 else for(let j=0,y=8;y<h;y+=24,j++)for(let x=-(j%2)*28;x<w;x+=56){g.fillStyle=cs(x,j)>.7?D[2]:cs(x,j)<.2?D[1]:D[0];g.fillRect(x+1.5,y+1.5,53,21)}
 const q=g.createRadialGradient(w/2,30,8,w/2,60,Math.max(w,h)*.72);q.addColorStop(0,'#ffe9a8aa');q.addColorStop(.35,'#ffd98a33');q.addColorStop(1,'#12081490');g.fillStyle=q;g.fillRect(0,0,w,h);
 g.strokeStyle='#1b0d14';g.lineWidth=3;g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,18);g.stroke();g.fillStyle='#5a5566';kutu(g,w/2-6,14,12,9,2);g.fill();g.fillStyle='#fff6cf';daire(g,w/2,30,9);g.restore();
 g.strokeStyle='#1b0d14';g.lineWidth=3;yolu(11,7);g.stroke()}
