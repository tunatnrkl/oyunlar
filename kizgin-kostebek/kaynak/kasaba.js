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
 // kuzine: madeni külçeye ve takıya çevirir
 isle(g,t,o){const F=o.s.firin,L=F.y.filter(Boolean),pis=L.some(f=>f.kal>0),haz=L.some(f=>f.kal<=0),n=FIRIN.goz[F.l],tt=KS.tepsi;
  kapsul(g,.72,-3.75,.4,1.75,.04,dik(g,-3.7,-2,'#6d7480','#3e434d'));kapsul(g,.6,-3.86,.64,.2,.05,'#8d96a5');if(!C.az)for(let i=0;i<4;i++){const u=kesir(t*(pis?.5:.18)+i/4);g.globalAlpha=(pis?.6:.3)*(1-u);g.fillStyle=pis?'#ffe9cf':'#cdbfc6';daire(g,.92+Math.sin(u*5+i)*.12+u*.25,-3.95-u*1.1,.12+u*.2)}g.globalAlpha=1;
  for(const x of[-1.35,1.05])kapsul(g,x,-.3,.3,.3,.06,'#2a2d35');
  kapsul(g,-1.6,-2.08,3.2,1.84,.16,dik(g,-2.08,-.24,'#4d5563','#353b47','#23272f'));kapsul(g,-1.74,-2.22,3.48,.24,.07,'#7a8494');
  kapsul(g,-1.38,-2.62,.66,.42,.08,'#d8302f');g.beginPath();g.arc(-1.05,-2.66,.2,3.14,0);g.lineWidth=.07;g.stroke();g.lineWidth=.05;
  g.fillStyle='#ffffff20';kutu(g,-1.5,-2,3,.1,.05);g.fill();
  for(let i=0;i<n;i++){const w=2.7/n,x=-1.35+w*(i+.5),f=F.y[i],r=Math.min(.42,w*.42),k=f&&f.kal>0;g.fillStyle='#12141a';daire(g,x,-1.18,r+.07);const q=g.createRadialGradient(x,-1.1,.02,x,-1.18,r);if(k||tt>0){const u=.75+Math.sin(t*9+i)*.12;q.addColorStop(0,'#fff0a8');q.addColorStop(.5,`rgba(255,${Math.round(140*u)},30,1)`);q.addColorStop(1,'#8f2205')}else{q.addColorStop(0,f?'#ffe9a8':'#5a2a14');q.addColorStop(1,f?'#c98a2a':'#23120c')}g.fillStyle=q;daire(g,x,-1.18,r);g.beginPath();g.arc(x,-1.18,r,0,7);g.stroke();
   if(f){g.save();g.translate(x-r*.62,-1.18-r*.62);g.scale(r*1.24,r*1.24);urun(g,f.t,f.id);g.restore();g.strokeStyle='#1b0d14';g.lineWidth=.05;if(!k){g.fillStyle='#fff';const p=kesir(t*.7+i*.3);if(p<.4)yild(g,x+r*.4,-1.18-r*.4,Math.sin(p/.4*3.14)*.2)}}
   g.strokeStyle='#ffcb3d';g.lineWidth=.045;g.beginPath();g.moveTo(x-r*.6,-1.18+r+.13);g.lineTo(x+r*.6,-1.18+r+.13);g.stroke();g.strokeStyle='#1b0d14';g.lineWidth=.05}
  if(haz){const y=-3.05+(C.az?0:Math.abs(Math.sin(t*4))*-.12);g.fillStyle='#ffcb3d';daire(g,-1.05,y,.26);g.beginPath();g.arc(-1.05,y,.26,0,7);g.stroke();tabela(g,'!',-1.05,y+.02,.36,'#1b0d14',0,0)}
  tabela(g,'Fırın',-.1,-2.5,.42,'#ffd98a')},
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
function ucusCiz(g,o,dt,X,Y,B){for(const k of['agiz','satis','cevir','muhur','kivil','tepsi'])KS[k]=Math.max(0,KS[k]-dt*(k=='muhur'?1.9:1));
 for(const u of KS.ucan){u.t+=dt;if(u.t<0)continue;const q=Math.min(1,u.t/u.s),e=u.para?q*q:q,x0=X(u.x0),y0=Y(u.y0),x1=u.ekran?u.x1:X(u.x1),y1=u.ekran?u.y1:Y(u.y1),x=x0+(x1-x0)*e,y=y0+(y1-y0)*e-Math.sin(q*3.14)*B*(u.para?.6:1.5);
  if(u.para){g.fillStyle='#ffcb3d';daire(g,x,y,B*.15*Math.abs(Math.cos(u.t*11))+1,B*.15);g.strokeStyle='#a5700f';g.lineWidth=2;g.beginPath();g.ellipse(x,y,B*.15*Math.abs(Math.cos(u.t*11))+1,B*.15,0,0,7);g.stroke()}
  else{g.save();g.translate(x,y);g.rotate(u.t*9);g.scale(B*.62,B*.62);tane(g,u.c,0,0,.3,1);g.restore()}
  if(q>=1&&!u.b){u.b=1;u.son&&u.son()}}KS.ucan=KS.ucan.filter(u=>!u.b);
}
// fırından çıkanların resmi: külçe ya da takı. Birim kare içinde
function urun(g,t,id){g.lineJoin='round';g.lineCap='round';g.lineWidth=.045;g.strokeStyle='#1b0d14';if(t=='k'){const[a,b]=MRENK[id];g.fillStyle=a;yol(g,[[.06,.74],[.22,.36],[.78,.36],[.94,.74]]);g.fill();g.stroke();g.fillStyle=b;yol(g,[[.22,.36],[.32,.24],[.7,.24],[.78,.36]]);g.fill();g.stroke();g.fillStyle='#ffffff70';yol(g,[[.2,.66],[.3,.44],[.42,.44],[.33,.66]]);g.fill();return}
 const y=Object.keys(TARIF[id].y),A=MRENK[y[0]],Z=MRENK[y[1]],tas=(x,q,r)=>tane(g,y[1],x,q,r,1),ip=(w,c,f)=>{for(const[k,q]of[['#1b0d14',w+.05],[c,w]]){g.strokeStyle=k;g.lineWidth=q;g.beginPath();f();g.stroke()}g.strokeStyle='#1b0d14';g.lineWidth=.045};
 [()=>{ip(.05,Z[0],()=>g.arc(.5,.2,.09,0,7));g.fillStyle=A[0];g.beginPath();g.moveTo(.14,.74);g.quadraticCurveTo(.28,.66,.28,.46);g.quadraticCurveTo(.3,.24,.5,.24);g.quadraticCurveTo(.7,.24,.72,.46);g.quadraticCurveTo(.72,.66,.86,.74);g.closePath();g.fill();g.stroke();g.fillStyle=Z[0];daire(g,.5,.82,.09);g.beginPath();g.arc(.5,.82,.09,0,7);g.stroke();g.fillStyle='#ffffff70';daire(g,.4,.42,.04,.1,.2)},
 ()=>{ip(.09,A[0],()=>{g.moveTo(.5,.62);g.lineTo(.5,.92)});g.fillStyle=A[0];daire(g,.5,.38,.31,.33);g.beginPath();g.ellipse(.5,.38,.31,.33,0,0,7);g.stroke();g.fillStyle=Z[0];daire(g,.5,.38,.22,.24);g.fillStyle='#fff';yol(g,[[.36,.4],[.5,.2],[.58,.2],[.38,.5]]);g.fill()},
 ()=>{ip(.05,A[0],()=>g.arc(.5,.26,.32,.25,2.9));tas(.5,.7,.2)},
 ()=>{g.fillStyle=A[0];daire(g,.5,.54,.36);g.beginPath();g.arc(.5,.54,.36,0,7);g.stroke();kutu(g,.43,.08,.14,.12,.03);g.fill();g.stroke();g.fillStyle=Z[1];daire(g,.5,.54,.26);g.lineWidth=.05;g.beginPath();g.moveTo(.5,.36);g.lineTo(.5,.54);g.lineTo(.63,.6);g.stroke()},
 ()=>{ip(.09,A[0],()=>g.arc(.5,.64,.24,0,7));tas(.5,.27,.2)},
 ()=>{g.fillStyle=A[0];daire(g,.5,.5,.4);g.beginPath();g.arc(.5,.5,.4,0,7);g.stroke();g.fillStyle='#fff6df';daire(g,.5,.5,.29);g.fillStyle=Z[0];yol(g,[[.68,.3],[.56,.56],[.44,.44]]);g.fill();g.fillStyle='#3a4256';yol(g,[[.32,.7],[.56,.56],[.44,.44]]);g.fill()},
 ()=>{g.fillStyle='#ffc928';yol(g,[[.12,.78],[.08,.3],[.3,.5],[.5,.18],[.7,.5],[.92,.3],[.88,.78]]);g.fill();g.stroke();tas(.5,.6,.13);g.fillStyle=A[0];daire(g,.24,.64,.06);daire(g,.76,.64,.06)},
 ()=>{ip(.08,A[0],()=>{g.moveTo(.24,.92);g.lineTo(.56,.42)});tas(.62,.3,.25)},
 ()=>{for(const x of[.3,.7]){ip(.04,A[1],()=>g.arc(x,.2,.08,2.4,7));tane(g,y[1],x,.6,.2,1);tane(g,y[0],x,.35,.08,1)}},
 ()=>{g.fillStyle=Z[0];g.beginPath();g.moveTo(.36,.12);g.lineTo(.64,.12);g.quadraticCurveTo(.56,.3,.74,.44);g.quadraticCurveTo(.92,.66,.66,.9);g.lineTo(.34,.9);g.quadraticCurveTo(.08,.66,.26,.44);g.quadraticCurveTo(.44,.3,.36,.12);g.closePath();g.fill();g.stroke();g.fillStyle='#ffffff60';daire(g,.34,.6,.05,.13,.2);tane(g,y[0],.54,.62,.14,1)},
 ()=>{g.fillStyle=Z[0];g.beginPath();g.moveTo(.1,.26);g.quadraticCurveTo(.5,.1,.9,.26);g.quadraticCurveTo(.92,.76,.5,.92);g.quadraticCurveTo(.08,.76,.1,.26);g.closePath();g.fill();g.stroke();g.fillStyle=A[0];daire(g,.32,.44,.11,.07,.25);daire(g,.68,.44,.11,.07,-.25);g.strokeStyle=A[0];g.lineWidth=.05;g.beginPath();g.arc(.5,.62,.13,.3,2.84);g.stroke()},
 ()=>{ip(.045,'#8d96a5',()=>g.arc(.5,.2,.13,3.14,6.28));g.fillStyle=A[0];kutu(g,.28,.2,.44,.12,.03);g.fill();g.stroke();kutu(g,.24,.8,.52,.12,.03);g.fill();g.stroke();g.fillStyle='#38406e';kutu(g,.3,.32,.4,.48,.05);g.fill();g.stroke();tas(.5,.56,.16)},
 ()=>{g.fillStyle=Z[0];g.beginPath();g.moveTo(.5,.92);g.bezierCurveTo(-.12,.5,.14,.06,.5,.32);g.bezierCurveTo(.86,.06,1.12,.5,.5,.92);g.closePath();g.fill();g.stroke();g.fillStyle=Z[1];daire(g,.5,.54,.17);g.strokeStyle=A[0];g.lineWidth=.06;g.beginPath();g.moveTo(.2,.36);g.lineTo(.42,.5);g.lineTo(.3,.66);g.moveTo(.8,.34);g.lineTo(.6,.6);g.stroke()}][id]()}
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
// ---- kasaba yapıları: KOY sırasıyla kurulur. x: ortası, ön: binaların önünde mi durur
const YAPI_X=[0,24.4,4.6,18.9,1.4,41.2,28,45];
const yapiCiz=[
 (g,t)=>{},
 // çeşme
 (g,t)=>{kapsul(g,-1,-.34,2,.34,.08,'#8d98a5');kapsul(g,-.13,-1.25,.26,.95,.05,'#a9b4c0');g.fillStyle='#a9b4c0';g.beginPath();g.ellipse(0,-1.22,.5,.14,0,0,3.14);g.closePath();g.fill();g.stroke();g.fillStyle='#5cc8f0';g.fillRect(-.9,-.36,1.8,.1);if(!C.az)for(let i=0;i<8;i++){const u=kesir(t*.8+i/8),d=i%2?1:-1;g.globalAlpha=1-u*.5;daire(g,d*u*(.45+i*.04),-1.45-Math.sin(u*2.4)*.35+u*u*1.35,.055)}g.globalAlpha=1;g.fillStyle='#d8302f';daire(g,0,-1.42,.12)},
 // değirmen
 (g,t)=>{g.fillStyle=dik(g,-4.2,0,'#fff0d6','#d9b98a');g.beginPath();g.moveTo(-1.15,0);g.lineTo(-.7,-3.3);g.lineTo(.7,-3.3);g.lineTo(1.15,0);g.closePath();g.fill();g.stroke();g.fillStyle='#b5422e';g.beginPath();g.moveTo(-.88,-3.25);g.quadraticCurveTo(0,-4.9,.88,-3.25);g.closePath();g.fill();g.stroke();kapsul(g,-.3,-.95,.6,.95,.28,'#7a4526');g.fillStyle='#5cb8d8';daire(g,0,-2,.24);g.beginPath();g.arc(0,-2,.24,0,7);g.stroke();
  g.save();g.translate(0,-3.35);g.rotate(C.az?.4:t*.7);for(let i=0;i<4;i++){g.rotate(1.571);kapsul(g,-.05,-2.25,.1,2.25,.02,'#7a4526');g.fillStyle='#fff6df';kutu(g,.05,-2.2,.5,1.6,.04);g.fill();g.stroke();g.beginPath();for(let j=1;j<4;j++){g.moveTo(.05,-2.2+j*.4);g.lineTo(.55,-2.2+j*.4)}g.lineWidth=.03;g.stroke();g.lineWidth=.05}g.fillStyle='#ffcb3d';daire(g,0,0,.17);g.beginPath();g.arc(0,0,.17,0,7);g.stroke();g.restore()},
 // saat kulesi
 (g,t)=>{kapsul(g,-.72,-5.2,1.44,5.2,.05,dik(g,-5.2,0,'#e8896a','#a8493a'));g.fillStyle='#ffffff22';for(let i=0;i<9;i++)g.fillRect(-.6+(i%2)*.55,-.5-i*.5,.45,.14);kapsul(g,-.86,-5.35,1.72,.24,.05,'#fff0d6');g.fillStyle='#3b6a8f';yol(g,[[-.9,-5.35],[0,-6.9],[.9,-5.35]]);g.fill();g.stroke();g.fillStyle='#fff6df';daire(g,0,-4.45,.56);g.beginPath();g.arc(0,-4.45,.56,0,7);g.stroke();const u=t*.1;g.beginPath();g.moveTo(0,-4.45);g.lineTo(Math.cos(u*12)*.42,-4.45+Math.sin(u*12)*.42);g.moveTo(0,-4.45);g.lineTo(Math.cos(u)*.28,-4.45+Math.sin(u)*.28);g.stroke()},
 // tren garı
 (g,t)=>{kapsul(g,-1.7,-.18,5.2,.18,.02,'#6d7480');kapsul(g,-1.5,-1.7,2.4,1.55,.05,'#e0b860');g.fillStyle='#8a3a2a';yol(g,[[-1.8,-1.65],[-1.3,-2.4],[.7,-2.4],[1.2,-1.65]]);g.fill();g.stroke();for(const x of[-1.15,-.35]){g.fillStyle='#5cb8d8';kutu(g,x,-1.35,.5,.55,.04);g.fill();g.stroke()}
  const z=C.az?1.2:1.35+Math.sin(t*.5)*.25;kapsul(g,z,-.95,1,.65,.1,'#2fae72');kapsul(g,z+.62,-1.4,.5,1.05,.05,'#d8302f');kapsul(g,z+.1,-1.3,.2,.4,.03,'#3b2430');g.fillStyle='#3b2430';for(const x of[.2,.55,.9]){daire(g,z+x,-.26,.16)}if(!C.az)for(let i=0;i<3;i++){const u=kesir(t*.5+i/3);g.globalAlpha=.7*(1-u);g.fillStyle='#fff';daire(g,z+.2-u*.5,-1.45-u*1.1,.1+u*.17)}g.globalAlpha=1},
 // hastane
 (g,t)=>{kapsul(g,-1.25,-3.1,2.5,3.1,.06,dik(g,-3.1,0,'#ffffff','#cfdbe2'));kapsul(g,-1.4,-3.3,2.8,.26,.05,'#5cb8d8');for(const y of[-1.75,-.95])for(const x of[-1,.55]){g.fillStyle='#ffe9a0';kutu(g,x,y,.45,.5,.04);g.fill();g.stroke()}g.fillStyle='#d8302f';g.fillRect(-.14,-2.95,.28,.95);g.fillRect(-.47,-2.62,.94,.28);kapsul(g,-.32,-.95,.64,.95,.04,'#5cb8d8')},
 // sıcak hava balonu: havada asılı süzülür
 (g,t)=>{g.translate(C.az?0:Math.sin(t*.17)*3,-6.4+(C.az?0:Math.sin(t*.6)*.25));g.beginPath();g.moveTo(-.5,.75);g.lineTo(-.3,1.5);g.moveTo(.5,.75);g.lineTo(.3,1.5);g.stroke();g.fillStyle='#ff5a4a';g.beginPath();g.arc(0,-.2,1.15,2.5,.64);g.quadraticCurveTo(.5,.7,.4,.95);g.lineTo(-.4,.95);g.quadraticCurveTo(-.5,.7,-.92,.49);g.closePath();g.fill();g.stroke();g.fillStyle='#ffcb3d';g.beginPath();g.ellipse(0,-.2,.45,1.13,0,0,7);g.fill();g.stroke();kapsul(g,-.33,1.48,.66,.46,.08,'#a8713f')},
 // altın köstebek heykeli
 (g,t)=>{kapsul(g,-.95,-.42,1.9,.42,.05,'#8d98a5');kapsul(g,-.7,-.95,1.4,.55,.05,'#a9b4c0');g.save();g.translate(0,-2.05);g.scale(2.1,2.1);makine(g,{sv:{matkap:11,govde:4,motor:6,depo:6,sogutucu:6,ambar:8},can:1,yakit:1,yuk:[],boya:12,t:1,faz:.3,yanip:0});g.restore();if(!C.az){const u=kesir(t*.4);g.fillStyle='#fff';if(u<.4)yild(g,.5,-2.6,Math.sin(u/.4*3.14)*.25)}}];
const LAMBA=[6.2,13.9,19.1,24.95,27.9,33,38.1,43.7];
function lambaCiz(g){kapsul(g,-.06,-1.75,.12,1.75,.03,'#3b4452');kapsul(g,-.16,-.12,.32,.12,.03,'#3b4452');g.fillStyle='#fff3b8';g.beginPath();g.moveTo(-.16,-2.1);g.lineTo(.16,-2.1);g.lineTo(.11,-1.75);g.lineTo(-.11,-1.75);g.closePath();g.fill();g.stroke();kapsul(g,-.2,-2.2,.4,.12,.04,'#3b4452')}
// kurulmayı bekleyen yapının iskelesi
function iskeleCiz(g){for(const x of[-.95,.8])kapsul(g,x,-1.7,.15,1.7,.03,'#a8713f');for(const y of[-1.6,-.85])kapsul(g,-1.1,y,2.2,.14,.03,'#c08a50');g.beginPath();g.moveTo(-.85,-.1);g.lineTo(.85,-.75);g.stroke();for(const[x,y]of[[-.5,0],[.05,0],[-.22,-.28]])kapsul(g,x,y-.28,.52,.27,.04,'#b5422e');tabela(g,'Meydan',0,-2.05,.4,'#ffe59a')}
// madencilerin işi, evi ve sözleri. Söz ilerlemene göre değişir: [başlangıç, orta, Dayı'dan sonra, kalpten sonra]
const IS_X=[35.9,30.9,32.2,16.9,40.6,25.3,21.9,11.7],SOZ=[
 ['Aynı yöne kaz, uç ısınınca hızlanır.','Kemikleri geçtin ha! Ben orada titredim.','Dayı’yı mı yendin? Anlat, anlat!','Artık matkaplar bile usul usul dönüyor.'],
 ['İki madeni birlikte pişir, takı olur.','Fırın harıl harıl, börek de attım içine.','Dayı aç gelmiş, ona çorba götürdüm.','Ninniyi söyledik, köy mışıl mışıl uyudu.'],
 ['O çizikleri ben hallederim, merak etme.','Vagonu buldum! Freni hâlâ tutmuyor.','Dayı’nın kapısını söküp tamir ettim.','Kalbin sesi iyi bir motor gibi: düzgün.'],
 ['Yakıtın beyaz çizgiye inince geri dön.','Yeraltı deposunu varille doldur, boş kalmasın.','O derinlikte iki varil bile az gelir.','Pompam kalple aynı ritimde çalışıyor.'],
 ['Yeşil duman görürsen uzak dur.','Yeraltı gölünü gördün mü? Şifalıdır.','Dayı’nın burnunu sardım, iyi sayılır.','Nabzı dinledim: altmış. Çok sağlıklı.'],
 ['Aç karnına kazılmaz, gel bir şey ye.','Korda pişen börek üç dakikada hazır.','Bataklıkta yumurta haşladım, kokusu yerinde.','Kalbe de bir tabak ayırdım.'],
 ['Elmas görürsen önce bana göster.','Safir derinde, sabret, değer.','Dayı’nın kasası sahteymiş, kapağı teneke.','Sana kor taşından bir yüzük yapıyorum.'],
 ['Halkalar sıklaşınca eser yakındır.','Notlarımı bulursan sırayla oku.','Haritanın altına kâğıt ekledim!','Haritada artık bir kalp var.']],
 DAYI_S=['Kapıyı sizi korumak için tutuyordum evlat.','Terliğimin tekini gören var mı?','Aşağıda ona şarkı söylerdim. Sözlerini unuttum.','Uyudu ha? Aferin sana, evlat.'];
const kasabaE=s=>s.kalp||s.mod=='son'?3:s.yendi?2:s.derin>300?1:0;
// şu an nerede: işe yürür, çalışır, eve döner. d: yürüyüş yönü, is: çalışıyor
function nerede(n,t){const e=EVX[n]+.34,i=IS_X[n],u=kesir(t/46+n*.37),yol=Math.min(.16,Math.abs(i-e)/46);if(C.az)return{x:i,is:1,d:0};if(u<.42)return{x:i,is:1,d:0};if(u<.42+yol)return{x:i+(e-i)*(u-.42)/yol,d:Math.sign(e-i)};if(u<1-yol)return{x:e,d:0};return{x:e+(i-e)*(u-1+yol)/yol,d:Math.sign(i-e)}}
// söz balonu: en çok iki satır
function balon(g,m,x,y,B,w){const b=Math.max(13,B*.3);g.save();g.font=`800 ${b}px 'Nunito',sans-serif`;g.textAlign='center';const k=m.split(' '),L=[''];const en=Math.min(w*.62,b*13);for(const q of k){const t=L[L.length-1]+(L[L.length-1]?' ':'')+q;if(g.measureText(t).width>en&&L[L.length-1])L.push(q);else L[L.length-1]=t}
 const gw=Math.max(...L.map(l=>g.measureText(l).width))+b*1.4,gh=L.length*b*1.22+b*.8,X_=Math.max(gw/2+8,Math.min(w-gw/2-8,x));g.fillStyle='#fff6df';g.strokeStyle='#1b0d14';g.lineWidth=2.5;g.lineJoin='round';kutu(g,X_-gw/2,y-gh,gw,gh,b*.7);g.fill();g.stroke();yol(g,[[x-b*.4,y-2],[x+b*.4,y-2],[x,y+b*.6]]);g.fill();g.beginPath();g.moveTo(x-b*.45,y);g.lineTo(x,y+b*.6);g.lineTo(x+b*.45,y);g.stroke();g.fillStyle='#2c1520';L.forEach((l,i)=>g.fillText(l,X_,y-gh+b*1.35+i*b*1.22));g.restore()}
const ALET=[(g)=>{kapsul(g,-.02,-.3,.07,.34,.02,'#8a5a34');kapsul(g,-.1,-.4,.23,.13,.03,'#9aa4b0')},g=>{kapsul(g,-.02,-.34,.05,.4,.02,'#8a5a34');g.fillStyle='#e8c07a';g.beginPath();g.ellipse(0,-.4,.12,.07,0,0,7);g.fill();g.stroke()},g=>{kapsul(g,-.03,-.34,.07,.36,.02,'#b9c5d1');g.beginPath();g.arc(0,-.37,.08,2.4,7);g.stroke()},g=>{kapsul(g,-.1,-.3,.22,.28,.04,'#e2562f')},g=>{kapsul(g,-.12,-.28,.26,.2,.04,'#fff');g.fillStyle='#e8412f';g.fillRect(-.02,-.25,.06,.14);g.fillRect(-.06,-.21,.14,.06)},g=>{g.fillStyle='#d9a06a';g.beginPath();g.arc(0,-.16,.15,0,3.14);g.closePath();g.fill();g.stroke()},g=>{g.fillStyle='#7fe0ff';yol(g,[[-.12,-.3],[.12,-.3],[.17,-.2],[0,-.02],[-.17,-.2]]);g.fill();g.stroke()},g=>{kapsul(g,-.15,-.34,.32,.26,.02,'#fff3cf');g.strokeStyle='#e8412f';g.beginPath();g.moveTo(-.1,-.14);g.lineTo(0,-.24);g.lineTo(.1,-.18);g.stroke();g.strokeStyle='#1b0d14'}];
// madencileri çizer; makine yanındayken el sallar ve konuşur
function halkCiz(g,o,X,yb,B,w,t){const s=o.s,e=kasabaE(s),yuz=o.py>-1&&o.py<.5&&!bin_();let en=null,ed=1.35;const L=s.kurt.map(n=>({n,...nerede(n,t)}));if(s.yendi)L.push({n:-1,x:2.6,d:0,is:0});KS.sevin=Math.max(0,(KS.sevin||0)-.016);
 for(const q of L){const u=Math.abs(q.x-o.px);if(yuz&&u<ed){ed=u;en=q}}
 if(en)KS.durN=en.n;for(const q of L){const sx=X(q.x)+B/2;if(sx<-B*2||sx>w+B*2)continue;const zp=KS.sevin>0&&!C.az?-Math.abs(Math.sin(t*9+q.n))*.28:q.d&&!C.az?-Math.abs(Math.sin(t*10+q.n))*.05:0;g.save();g.translate(sx,yb);g.scale(B*.8,B*.8);g.translate(0,zp);g.lineJoin='round';g.lineWidth=.05;g.strokeStyle='#1b0d14';
  if(q.n<0){g.scale(1.25,1.25);g.translate(-.5,-1.02);dayi(g)}else{if(q.d<0)g.scale(-1,1);if(q.d)g.rotate(.06);koylu(g,q.n,t,en==q||KS.sevin>0);if(q.is&&en!=q){g.save();g.translate(.3,-.2);g.rotate(C.az?.3:Math.sin(t*7+q.n)*.5+.3);g.lineWidth=.035;ALET[q.n](g);g.restore();if(!C.az&&Math.random()<.02&&[0,1,2].includes(q.n))sac(q.x+.8,.4,3,['#ffcb3d','#fff'],2.5,.05,8)}}
  g.restore()}
 if(en){if(C.sozK!=en.n){C.sozK=en.n;C.sozT=t;C.sozI=((C.sozI||0)+1)}const D=en.n<0?DAYI_S:SOZ[en.n],m=en.n<0?(e>2?D[3]:D[C.sozI%3]):D[C.sozI%3==2&&e>0?e-1:e];const sx=X(en.x)+B/2;if(t-C.sozT<5)balon(g,m,sx,yb-B*(en.n<0?1.75:1.25),B,w);else tabela(g,en.n<0?'Dayı':KURT[en.n].ad,sx,yb-B*1.3,B*.27,'#fff')}else C.sozK=null}
const bin_=()=>typeof bin!='undefined'&&bin;
// son dört yapı uzakta, dağların önünde durur
const UZAK=[[22,(g,t)=>{const a=C.az?.3:t*.25;g.fillStyle='#8a5a34';for(const e of[-1,1]){yol(g,[[0,-3.1],[e*1.25,0],[e*.95,0]]);g.fill();g.stroke()}g.lineWidth=.14;g.beginPath();g.arc(0,-3.1,2.1,0,7);g.stroke();g.strokeStyle='#ffcb3d';g.lineWidth=.07;g.stroke();for(let i=0;i<8;i++){const q=a+i*.785,x=Math.cos(q)*2.1,y=-3.1+Math.sin(q)*2.1;g.strokeStyle='#ffe9b0';g.lineWidth=.05;g.beginPath();g.moveTo(0,-3.1);g.lineTo(x,y);g.stroke();g.strokeStyle='#1b0d14';g.fillStyle=['#e94f2e','#2fae72','#4fb3e8','#ffcb3d'][i%4];g.beginPath();g.arc(x,y+.12,.34,0,3.14);g.closePath();g.fill();g.stroke();g.fillStyle='#fff6df';kutu(g,x-.34,y-.3,.68,.12,.05);g.fill();g.stroke()}g.fillStyle='#ffcb3d';yild(g,0,-3.1,.5);g.stroke()}],
 [33,(g,t)=>{g.fillStyle='#d9cdb8';kutu(g,-1.1,-2,2.2,2,.08);g.fill();g.stroke();g.fillStyle='#5b6fa8';g.beginPath();g.arc(0,-2,1.25,3.14,6.28);g.closePath();g.fill();g.stroke();g.save();g.translate(.2,-2.6);g.rotate(-.7+(C.az?0:Math.sin(t*.3)*.18));g.fillStyle='#2c2438';kutu(g,-.2,-.24,2,.48,.1);g.fill();g.stroke();g.fillStyle='#bfe6ff';kutu(g,1.7,-.3,.22,.6,.08);g.fill();g.stroke();g.restore();g.fillStyle='#ffe9a0';for(const x of[-.7,0,.7]){g.beginPath();g.arc(x,-1.1,.2,3.14,6.28);g.lineTo(x+.2,-.6);g.lineTo(x-.2,-.6);g.closePath();g.fill();g.stroke()}}],
 [12,(g,t)=>{const u=C.az?.4:Math.sin(t*.7);g.save();g.globalAlpha=.28;g.fillStyle='#fff3b0';for(const e of[-1,1])yol(g,[[0,-4.55],[e*(3.6+u*1.6),-5.5-u*.4],[e*(3.6+u*1.6),-4-u*.4]]),g.fill();g.restore();for(let i=0;i<4;i++){g.fillStyle=i%2?'#fff6df':'#e2432c';yol(g,[[-.85+i*.12,-i],[.85-i*.12,-i],[.73-i*.12,-i-1],[-.73+i*.12,-i-1]]);g.fill();g.stroke()}g.fillStyle='#ffe27a';kutu(g,-.35,-4.85,.7,.85,.08);g.fill();g.stroke();g.fillStyle='#2c2438';yol(g,[[-.55,-4.85],[0,-5.4],[.55,-4.85]]);g.fill();g.stroke()}],
 [38.5,(g,t)=>{const y=C.az?0:Math.sin(t*.8)*.12;g.translate(0,y-3.4);g.scale(1.15,1.15);g.fillStyle='#ffe9f2';for(const[x,h,c]of[[-1,1.1,'#b99bff'],[0,1.75,'#ff8ab4'],[1,1.1,'#7fe0cd']]){kutu(g,x-.36,-h,.72,h+.2,.05);g.fillStyle='#fff3e2';g.fill();g.stroke();g.fillStyle=c;yol(g,[[x-.52,-h],[x,-h-.95],[x+.52,-h]]);g.fill();g.stroke();g.fillStyle='#ffcb3d';yild(g,x,-h-1.02,.17);g.fillStyle='#ffe27a';g.beginPath();g.arc(x,-h+.42,.13,3.14,6.28);g.lineTo(x+.13,-h+.68);g.lineTo(x-.13,-h+.68);g.closePath();g.fill();g.stroke()}g.fillStyle='#fff';g.beginPath();for(const[x,q,r]of[[-1.35,.3,.45],[-.7,.42,.55],[0,.46,.62],[.75,.42,.55],[1.4,.3,.45]]){g.moveTo(x+r,q);g.arc(x,q,r,0,7)}g.stroke();g.fill()}]];
function koyUzak(g,o,X,yb,B,t,w){for(let i=0;i<4;i++)if(o.s.koy>8+i){const sx=X(UZAK[i][0])+B/2;if(sx<-B*6||sx>w+B*6)continue;g.save();g.translate(sx,yb);g.scale(B*1.12,B*1.12);g.lineJoin='round';g.lineWidth=.06;g.strokeStyle='#1b0d14';UZAK[i][1](g,t);g.restore()}}
function koyArka(g,o,X,yb,B,t,w){koyUzak(g,o,X,yb,B,t,w);const n=Math.min(8,o.s.koy),koyd=(x,f,z=1)=>{const sx=X(x)+B/2;if(sx<-B*5||sx>w+B*5)return;g.save();g.translate(sx,yb);g.scale(B*z,B*z);g.lineJoin='round';g.lineWidth=.05;g.strokeStyle='#1b0d14';f(g,t);g.restore()};
 for(let i=1;i<n;i++)if(i!=7&&i!=1)koyd(YAPI_X[i],yapiCiz[i]);if(o.s.kem.length>7)koyd(36.6,iskeletCiz,1.25);if(n>1)koyd(YAPI_X[1],yapiCiz[1]);if(n>0)for(const x of LAMBA)koyd(x,lambaCiz);koyd(KOY_X,n>7?yapiCiz[7]:iskeleCiz)}
