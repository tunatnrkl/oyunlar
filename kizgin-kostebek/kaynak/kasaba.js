// Kasaba: her dükkân dev bir eşyadır. Orta nokta (0,0) binanın önündeki yerdir, yukarısı eksi
const KS={satis:0,agiz:0,cevir:0,muhur:0,kayitli:0,ucan:[],kivil:0,tepsi:0,kefe:0,kol:0,on:{},kurulus:null};
const bnX=k=>BINA.find(b=>b.k==k).x; // binaların anlık hareketleri
const tabela=(g,s,x,y,b,renk,aci=0,dis='#1b0d14')=>{g.save();g.translate(x,y);g.rotate(aci);g.font=`${b}px 'Paytone One','Arial Black',sans-serif`;g.textAlign='center';g.textBaseline='middle';if(dis){g.strokeStyle=dis;g.lineWidth=b*.26;g.lineJoin='round';g.strokeText(s,0,0)}g.fillStyle=renk;g.fillText(s,0,0);g.restore();g.textBaseline='alphabetic'};
const BCIZ={}; // kurulus.js ve koy.js doldurur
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
 const G=tip=='garaj',A=tip=='alim',D=A?['#a86a35','#8f5729','#bb7a42']:G?['#2e6a66','#255652','#3d807a']:tip=='isle'?['#7a3526','#5f281d','#964632']:tip=='koy'?['#d3b27c','#c09c66','#e0c492']:['#6b4391','#553276','#8257ab'];
 g.fillStyle='#1b0d14';yolu(1,3);g.fill();g.fillStyle='#7a4429';yolu(4,3);g.fill();g.save();yolu(11,7);g.clip();g.fillStyle=D[0];g.fillRect(0,0,w,h);
 if(G){g.fillStyle=D[1];for(let y=22;y<h;y+=18)for(let x=20+(y/18&1)*0;x<w;x+=18)daire(g,x,y,2)}
 else if(tip=='market'){// şeker makinesinin camı ve dibinde biriken kapsüller
  const y1=h<300?h-16:h-84,R=['#ff6a4a','#ffcb3d','#7fd6c0','#ff8ab4','#b99bff','#5cb8f0'];g.fillStyle=dik(g,0,h,'#4c2c74','#3a2060');g.fillRect(0,0,w,h);g.save();kutu(g,17,-30,w-34,y1+30,34);g.fillStyle=dik(g,0,y1,'#7ea6dc','#5a63b4','#3f3a86');g.fill();g.clip();const az_=h<300||Object.keys(RAF).filter(k=>oy.esyaVar(k)).length>4;for(let k=0;k<(az_?1:2);k++)for(let i=0;i<w/30+1;i++){const x=i*31+k*15-6,y=y1+(az_?-1:7)-k*17-cs(i,k,5)*7-Math.abs(x-w/2)/w*(az_?8:30);g.globalAlpha=.45;g.fillStyle='#fff';daire(g,x,y,16);g.fillStyle=R[(i*5+k*2)%6];g.beginPath();g.arc(x,y,16,.1,3.04);g.fill();g.globalAlpha=.55;g.strokeStyle='#1b0d14';g.lineWidth=2;g.beginPath();g.arc(x,y,16,0,7);g.stroke()}g.globalAlpha=.16;g.fillStyle='#fff';yol(g,[[w*.1,0],[w*.26,0],[w*.08,y1],[-w*.08,y1]]);g.fill();yol(g,[[w*.32,0],[w*.37,0],[w*.19,y1],[w*.14,y1]]);g.fill();g.restore();g.strokeStyle='#1b0d14';g.lineWidth=4;kutu(g,17,-30,w-34,y1+30,34);g.stroke()}
 else if(tip=='koy'){g.fillStyle=D[1];for(let i=0;i<60;i++)daire(g,cs(i,3)*w,cs(i,9)*h,5+cs(i,5)*16,2+cs(i,6)*3);g.fillStyle='#6b4226';g.strokeStyle='#1b0d14';g.lineWidth=2.5;for(const x of[9,w-23]){kutu(g,x,-4,14,h+8,2);g.fill();g.stroke()}kutu(g,-4,4,w+8,15,2);g.fill();g.stroke()}
 else for(let j=0,y=8;y<h;y+=24,j++)for(let x=-(j%2)*28;x<w;x+=56){g.fillStyle=cs(x,j)>.7?D[2]:cs(x,j)<.2?D[1]:D[0];g.fillRect(x+1.5,y+1.5,53,21)}
 if(A){g.fillStyle='#1b0d14';g.fillRect(0,0,w,31);const n=Math.round(w/34),e=w/n;for(let i=0;i<n;i++){g.fillStyle=i%2?'#fff0d6':'#7a3f8f';g.beginPath();g.moveTo(i*e,0);g.lineTo(i*e+e,0);g.lineTo(i*e+e,20);g.arc(i*e+e/2,20,e/2-.5,0,3.14);g.closePath();g.fill()}}
 const q=g.createRadialGradient(w/2,30,8,w/2,60,Math.max(w,h)*.72);q.addColorStop(0,'#ffe9a8aa');q.addColorStop(.35,'#ffd98a33');q.addColorStop(1,'#12081490');if(tip!='market'){g.fillStyle=q;g.fillRect(0,0,w,h)}
 if(tip=='isle'){// tavandaki gaz borusu: kaynak uçları buna asılıdır
  g.strokeStyle='#1b0d14';g.lineWidth=2.5;g.fillStyle=dik(g,8,22,'#c8d2dc','#6d7884','#39414b');kutu(g,-6,9,w+12,12,3);g.fill();g.stroke();for(const x of[w*.09,w*.5,w*.91]){kapsul(g,x-6,5,12,20,3,'#8d98a5');g.fillStyle='#d8432b';daire(g,x,15,2.6)}const z=g.createLinearGradient(0,h*.5,0,h);z.addColorStop(0,'#1b0d1400');z.addColorStop(1,'#1b0d14a0');g.fillStyle=z;g.fillRect(0,h*.5,w,h*.5)}
 if(!A&&tip!='isle'&&tip!='koy'&&tip!='market'){g.strokeStyle='#1b0d14';g.lineWidth=3;g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,18);g.stroke();g.fillStyle='#5a5566';kutu(g,w/2-6,14,12,9,2);g.fill();g.fillStyle='#fff6cf';daire(g,w/2,30,9)}g.restore();
 g.strokeStyle='#1b0d14';g.lineWidth=3;yolu(11,7);g.stroke()}
