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
 const G=tip=='garaj',A=tip=='alim',D=A?['#a86a35','#8f5729','#bb7a42']:G?['#2e6a66','#255652','#3d807a']:tip=='isle'?['#7a3526','#5f281d','#964632']:['#6b4391','#553276','#8257ab'];
 g.fillStyle='#1b0d14';yolu(1,3);g.fill();g.fillStyle='#7a4429';yolu(4,3);g.fill();g.save();yolu(11,7);g.clip();g.fillStyle=D[0];g.fillRect(0,0,w,h);
 if(G){g.fillStyle=D[1];for(let y=22;y<h;y+=18)for(let x=20+(y/18&1)*0;x<w;x+=18)daire(g,x,y,2)}
 else for(let j=0,y=8;y<h;y+=24,j++)for(let x=-(j%2)*28;x<w;x+=56){g.fillStyle=cs(x,j)>.7?D[2]:cs(x,j)<.2?D[1]:D[0];g.fillRect(x+1.5,y+1.5,53,21)}
 if(A){g.fillStyle='#1b0d14';g.fillRect(0,0,w,31);const n=Math.round(w/34),e=w/n;for(let i=0;i<n;i++){g.fillStyle=i%2?'#fff0d6':'#7a3f8f';g.beginPath();g.moveTo(i*e,0);g.lineTo(i*e+e,0);g.lineTo(i*e+e,20);g.arc(i*e+e/2,20,e/2-.5,0,3.14);g.closePath();g.fill()}}
 const q=g.createRadialGradient(w/2,30,8,w/2,60,Math.max(w,h)*.72);q.addColorStop(0,'#ffe9a8aa');q.addColorStop(.35,'#ffd98a33');q.addColorStop(1,'#12081490');g.fillStyle=q;g.fillRect(0,0,w,h);
 if(!A){g.strokeStyle='#1b0d14';g.lineWidth=3;g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,18);g.stroke();g.fillStyle='#5a5566';kutu(g,w/2-6,14,12,9,2);g.fill();g.fillStyle='#fff6cf';daire(g,w/2,30,9)}g.restore();
 g.strokeStyle='#1b0d14';g.lineWidth=3;yolu(11,7);g.stroke()}
