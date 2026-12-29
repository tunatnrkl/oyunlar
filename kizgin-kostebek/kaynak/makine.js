// Kazı makinesi. Bütün parçalar seviyeye göre değişir; garajdaki büyük resim de aynı koddur.
// Birim kare: merkez (0,0), burun sağda, yer y=.47
const UC=[['#b06c40','#6b3a22','#dca377'],['#a9b8c6','#5f6c7a','#f2f8fd'],['#f5b827','#a4660b','#fff2a8'],['#1fc06a','#0a6a3c','#b4ffd6'],['#ee2a54','#8a0c2c','#ffb9c8'],['#5bd3f4','#1f7ba6','#f2feff'],['#a655ff','#571da6','#f1d6ff'],['#2f6bff','#12318f','#bdd3ff'],['#f59b1b','#8a4a05','#ffe9a8'],['#574a78','#211a36','#c8b6f5'],['#dfe4ff','#7e86bd','#ffffff'],['#ff5a1f','#8f1605','#ffe889']];
// eserlerle açılan boyalar; on üçüncüsü bütün eserlerin ödülü olan altın
const BOYA=[['#d9743f','#7d3718','#ffd2a8','#2f7f86'],['#7cc4e8','#2a6488','#e8f8ff','#ee8a35'],['#9aa86a','#4d5a2c','#e4edbe','#a8713f'],['#a07ae8','#4d2f8c','#e6d8ff','#ffcb3d'],['#f2e6cc','#97805a','#ffffff','#c9473a'],['#f0632a','#842508','#ffc98f','#2a1a24'],['#d23a4a','#741524','#ffb3b3','#ffcb3d'],['#b8cc34','#5d6a0f','#f4fbac','#33404a'],['#3d5688','#16233f','#a9c6f2','#e8eefc'],['#35c99e','#0f6650','#c6fbe8','#ff7ab0'],['#8f93d4','#3d3f7a','#e0e2ff','#ffe27a'],['#ff5a90','#8c1740','#ffd0e0','#ffcb3d'],['#f2bb2a','#94620c','#fff6bf','#d13a5a']];
const SAC=[['#33b3a1','#1c6d66','#8be6d4','#b86f3c'],['#4c8cc4','#28527b','#a3d1f5','#dcd6cf'],['#cf8637','#80491a','#f6c281','#5b3820'],['#b9c5d1','#717e8d','#f6fbff','#e2482f'],['#efe4cb','#a8987a','#ffffff','#e3a51f'],['#61668d','#33375a','#a5abd6','#ff7a2e'],['#333a6b','#171a38','#7f8ad4','#45e6ff'],['#2456c9','#10296b','#9dbdff','#ffd23d'],['#d98a1e','#7a4308','#ffd98a','#2c1520'],['#39304f','#171126','#9a88d6','#ff5ac0'],['#cfd3f2','#7a80b0','#ffffff','#8f6bff'],['#b3261c','#4d0a10','#ff9a5c','#ffe27a']];
const CZ='#1b0d14',MK={}; // MK: garaj etiketlerinin bağlandığı yerler
Object.assign(MK,{matkap:[.42,.02],govde:[.0,-.31],motor:[-.44,-.34],depo:[-.45,.08],sogutucu:[-.215,.03],ambar:[-.25,-.42]});
const kesir=x=>x-Math.floor(x);
const dik=(g,y0,y1,...r)=>{const q=g.createLinearGradient(0,y0,0,y1);r.forEach((c,i)=>q.addColorStop(i/(r.length-1),c));return q};
const kapsul=(g,x,y,w,h,r,dolgu,ciz=1)=>{g.fillStyle=dolgu;kutu(g,x,y,w,h,r);g.fill();if(ciz)g.stroke()};
function matkapCiz(g,l,faz,isi){ // vida gibi dönen koni: kenar dişleri ve oluklar aynı evreyle kayar
 const[a,b,c]=UC[l],x0=.262,L=.3+l*.009,H=.215+l*.005,n=3.6+l*.15,N=30,ust=[],alt=[];
 const r=(u,p)=>H*Math.pow(1-u,.82)*(1+.2*(kesir(u*n-p)-.35)*(1-u*.6));
 for(let i=0;i<=N;i++){const u=i/N;ust.push([x0+u*L,.02-r(u,faz)]);alt.push([x0+u*L,.02+r(u,faz+.5)])}
 const p=[...ust,...alt.reverse()];g.fillStyle=dik(g,-.2,.25,c,a,a,b);yol(g,p);g.fill();g.save();g.clip();
 for(let i=-1;i<n+1;i++){const u=(i+kesir(faz))/n,v=u+.5/n,xa=x0+u*L,xb=x0+v*L,ra=H*1.1*Math.pow(Math.max(0,1-u),.82),rb=H*1.1*Math.pow(Math.max(0,1-v),.82);if(u>1)break;
  g.lineCap='round';for(const[r2,w,d]of[[b,.03,0],[c,.018,.026]]){g.strokeStyle=r2;g.lineWidth=w;g.beginPath();g.moveTo(xa+d,.02-ra);g.bezierCurveTo(xa+.05+d,.02-ra*.3,xb+.03+d,.02+rb*.2,xb+d,.02+rb);g.stroke()}}
 g.fillStyle='#ffffff55';yol(g,[[x0,-.14],[x0+L*.75,-.02],[x0+L*.7,.005],[x0,-.09]]);g.fill();
 if(isi>.02){g.globalCompositeOperation='lighter';const q=g.createLinearGradient(x0,0,x0+L,0);q.addColorStop(0,'rgba(255,60,0,0)');q.addColorStop(1,`rgba(255,110,20,${Math.min(.95,isi)})`);g.fillStyle=q;g.fillRect(x0,-.3,L,.6)}
 g.restore();g.strokeStyle=CZ;g.lineWidth=.027;yol(g,p);g.stroke();
 if(l>4){const z=kesir(faz*.21);g.fillStyle='#fff';g.globalAlpha=Math.sin(z*3.14);yild(g,x0+L*(.25+z*.5),-.09+z*.07,.06);g.globalAlpha=1}}
function makineHam(g,m){
 const{t,sv,isi=0,can=1,kazi=0,ucus=0,palet=0,yakit=1,yuk=[],bak=0,ez=0,korku=0,yanip=1}=m,A=m.boya!=null?BOYA[m.boya]:SAC[sv.govde],k=x=>isi>.02?kar(x,'#ff3a12',isi*.42):x,[ana,ko,ac,sus]=[k(A[0]),k(A[1]),A[2],A[3]],nef=C.az?0:Math.sin(t*(ucus?21:9))*.006;
 g.save();g.translate(0,.47);g.scale(1+ez*.16,1-ez*.22);g.translate(0,-.47);if(kazi&&!C.az)g.translate(Math.sin(t*71)*.012,Math.cos(t*63)*.012);
 g.lineJoin='round';g.lineCap='round';g.strokeStyle=CZ;
 // --- itici alevleri: motor büyüdükçe uzar, sonda maviye döner
 if(ucus){const mv=sv.motor>4,s=.2+sv.motor*.016,AL=sv.motor>9?['#ff4ad0','#ffe0ff']:sv.motor>7?['#8a5bff','#e6dcff']:mv?['#3d8bff','#d5f6ff']:['#ff7a24','#fff0a0'];for(const x of[-.3,.1]){const l=s*(.75+Math.random()*.5);g.fillStyle=AL[0];yol(g,[[x-.075,.44],[x+.075,.44],[x+.03,.44+l*.6],[x,.44+l],[x-.03,.44+l*.6]]);g.fill();g.fillStyle=AL[1];yol(g,[[x-.04,.44],[x+.04,.44],[x,.44+l*.55]]);g.fill()}}
 g.save();g.translate(0,nef);
 // --- ambar: sırttaki kasa, topladığın madenler görünür
 const as=sv.ambar,kw=.25+as*.0135,kh=.095+as*.0125,kr=UC[as];
 g.save();g.translate(-.225,-.285);g.rotate(-.2);
 const say=Math.min(10,yuk.length);for(let i=0;i<say;i++){const sr=i<4?0:i<7?1:i<9?2:3,q=i-[0,4,7,9][sr],n=[4,3,2,1][sr];tane(g,yuk[i],(q-(n-1)/2)*.075,-kh-.005-sr*.048,.05+(i%3)*.006,i)}
 g.strokeStyle=CZ;g.lineWidth=.024;g.fillStyle=dik(g,-kh,.06,kr[0],kr[1]);yol(g,[[-kw/2-.025,-kh],[kw/2+.025,-kh],[kw/2-.02,.1],[-kw/2+.02,.1]]);g.fill();g.save();g.clip();g.strokeStyle='#0000003a';g.lineWidth=.014;g.beginPath();if(as<3)for(const y of[-kh*.45,.0]){g.moveTo(-.3,y);g.lineTo(.3,y)}else for(let i=-2;i<3;i++){g.moveTo(i*.065,-kh);g.lineTo(i*.058,.1)}g.stroke();g.restore();yol(g,[[-kw/2-.025,-kh],[kw/2+.025,-kh],[kw/2-.02,.1],[-kw/2+.02,.1]]);g.stroke();
 kapsul(g,-kw/2-.04,-kh-.012,kw+.08,.034,.012,kr[2]);
 // 4. seviyede yan elek, 8.de mıknatıs, 12.de iki mıknatıs
 if(as>2){g.fillStyle=kr[2];for(const x of[-.3,.3])daire(g,kw*x*1.1,.03,.016);kapsul(g,-kw/2+.03,-kh*.62,kw-.06,.03,.008,kr[1])}
 if(as>6)for(const x of as>10?[-.52,.5]:[-.52]){g.save();g.translate(kw*x,-kh*.2);g.rotate(x<0?-.5:.5);for(const[c,w]of[[CZ,.075],['#e8322f',.044]]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='butt';g.beginPath();g.moveTo(-.045,-.085);g.lineTo(-.045,-.02);g.arc(0,-.02,.045,Math.PI,0,true);g.lineTo(.045,-.085);g.stroke()}g.fillStyle='#f2f6fa';g.fillRect(-.067,-.1,.044,.03);g.fillRect(.023,-.1,.044,.03);g.strokeStyle=CZ;g.lineWidth=.024;g.restore()}
 g.lineCap='round';g.restore();
 // --- motor: egzoz boruları çoğalır
 const ml=sv.motor,mc=UC[ml],pn=ml<1?1:ml<3?2:ml<6?3:ml<9?4:5,pk=.027+ml*.0012;if(ml>2){g.lineWidth=.024;g.strokeStyle=CZ;g.fillStyle=mc[1];yol(g,[[-.3,-.3],[-.47-ml*.004,-.43-ml*.004],[-.43,-.16]]);g.fill();g.stroke()}
 if(ml>6)for(const y of ml>10?[.0,.17]:[.1]){g.lineWidth=.024;g.fillStyle=mc[0];yol(g,[[-.34,y-.055],[-.52,y-.085],[-.52,y+.085],[-.34,y+.055]]);g.fill();g.stroke();g.fillStyle=ucus?'#fff0a0':'#2a1a22';daire(g,-.52,y,.022,.07);g.fillStyle=ucus?'#ff7a24':mc[2];daire(g,-.522,y,.01,.035)}
 for(let i=pn-1;i>=0;i--){const x=-.405-i*.028,y=-.36+i*.055-ml*.004;g.lineWidth=pk*2+.024;g.strokeStyle=CZ;g.beginPath();g.moveTo(-.3,-.02+i*.03);g.quadraticCurveTo(x,0+i*.03,x,y);g.stroke();g.lineWidth=pk*2-.026;g.strokeStyle=ml?i%2?mc[2]:mc[0]:'#8a7780';g.stroke();g.lineWidth=.02;g.strokeStyle=CZ;g.fillStyle=ml?mc[1]:'#2a1a22';g.beginPath();g.ellipse(x,y-.004,pk+.012,.02,0,0,7);g.fill();g.stroke()}
 g.lineWidth=.027;
 // --- paletler
 const kapal=()=>kutu(g,-.42,.215,.665,.25,.125);g.fillStyle='#2b2028';kapal();g.fill();g.save();g.clip();g.strokeStyle='#5b4b57';g.lineWidth=.024;const ad=.083,kay=kesir(palet/ad)*ad;for(let i=-1;i<10;i++){const x=-.44+i*ad;g.beginPath();g.moveTo(x-kay,.225);g.lineTo(x-kay,.25);g.moveTo(x+kay,.43);g.lineTo(x+kay,.46);g.stroke()}g.restore();g.strokeStyle=CZ;g.lineWidth=.027;kapal();g.stroke();
 for(const[x,r]of[[-.3,.077],[-.09,.063],[.12,.077]]){g.fillStyle='#6f6270';daire(g,x,.34,r);g.fillStyle='#a99aa6';daire(g,x-.008,.332,r*.7);g.strokeStyle='#4a3d48';g.lineWidth=.018;g.beginPath();for(let i=0;i<3;i++){const a=palet*7+i*1.047;g.moveTo(x+Math.cos(a)*r*.62,.336+Math.sin(a)*r*.62);g.lineTo(x-Math.cos(a)*r*.62,.336-Math.sin(a)*r*.62)}g.stroke();g.fillStyle=sus;daire(g,x,.336,r*.27)}g.strokeStyle=CZ;g.lineWidth=.027;
 g.strokeStyle='#ffffff2e';g.lineWidth=.014;g.beginPath();g.moveTo(-.33,.445);g.lineTo(.15,.445);g.stroke();g.strokeStyle=CZ;g.lineWidth=.027;
 // --- matkap ve bileziği
 matkapCiz(g,sv.matkap,m.faz??0,isi*1.1);g.strokeStyle=CZ;g.lineWidth=.027;kapsul(g,.2,-.17,.05,.38,.01,'#4a3d48');kapsul(g,.23,-.235,.052,.51,.022,dik(g,-.23,.27,'#fff6e8','#b3a6ad','#64555f'));g.fillStyle='#4a3d48';for(const y of[-.18,-.02,.22])daire(g,.256,y,.012);
 // --- gövde: köstebek kamburu
 const gv=()=>{g.beginPath();g.moveTo(-.385,.27);g.lineTo(-.395,.02);g.bezierCurveTo(-.4,-.27,-.23,-.365,-.05,-.365);g.bezierCurveTo(.12,-.365,.215,-.27,.225,-.1);g.lineTo(.225,.27);g.closePath()};
 g.fillStyle=dik(g,-.36,.28,ac,ana,ana,ko);gv();g.fill();g.save();g.clip();
 g.fillStyle=ko;g.fillRect(-.5,.185,.8,.12);g.fillStyle=sus;g.fillRect(-.5,.165,.8,.024);
 g.strokeStyle='#ffffff80';g.lineWidth=.028;g.beginPath();g.moveTo(-.345,-.09);g.bezierCurveTo(-.33,-.24,-.2,-.318,-.07,-.322);g.stroke();
 g.strokeStyle='#00000038';g.lineWidth=.016;g.beginPath();g.moveTo(-.1,-.37);g.bezierCurveTo(-.13,-.2,-.13,0,-.1,.17);g.stroke();
 const gl=sv.govde;
 if(gl==0){g.fillStyle='#b86f3c';g.globalAlpha=.85;daire(g,-.34,.12,.05,.035,.4);daire(g,.16,.11,.045,.03);daire(g,-.08,-.33,.05,.022);g.globalAlpha=1;g.save();g.translate(-.05,.09);g.rotate(-.14);kapsul(g,-.055,-.035,.11,.075,.008,'#d9a873',0);g.strokeStyle='#5b3820';g.lineWidth=.012;g.strokeRect(-.055,-.035,.11,.075);g.restore()}
 if(gl==2||gl==4){g.strokeStyle=sus;g.lineWidth=.022;g.beginPath();g.moveTo(-.39,-.12);g.bezierCurveTo(-.3,-.16,-.2,-.15,-.12,-.16);g.stroke()}
 if(gl==3){g.fillStyle=sus;yol(g,[[-.4,-.2],[-.31,-.3],[-.13,.17],[-.24,.17]]);g.globalAlpha=.9;g.fill();g.globalAlpha=1}
 if(gl==5){g.fillStyle=sus;for(let i=0;i<9;i++){const x=-.46+i*.085;yol(g,[[x,.3],[x+.04,.3],[x+.1,.19],[x+.06,.19]]);g.fill()}}
 if(gl==7){g.fillStyle=sus;for(let i=0;i<5;i++)daire(g,-.33+i*.12,.1-Math.sin(i*1.1)*.03,.022);g.strokeStyle=sus;g.lineWidth=.016;g.beginPath();g.moveTo(-.39,.1);g.bezierCurveTo(-.2,-.02,0,.16,.23,.06);g.stroke()}
 if(gl==8){g.strokeStyle='#7a4308';g.lineWidth=.013;g.globalAlpha=.75;for(const[x,y]of[[-.31,-.02],[-.31,.1],[-.21,.13],[-.1,.1],[0,.13],[.1,.1],[-.13,-.27],[-.23,-.2]]){g.beginPath();for(let i=0;i<7;i++)g.lineTo(x+Math.cos(i*1.047)*.055,y+Math.sin(i*1.047)*.055);g.stroke()}g.globalAlpha=1}
 if(gl==9){g.fillStyle='#ffffff30';yol(g,[[-.4,.17],[-.28,-.32],[-.2,-.34],[-.27,.17]]);g.fill();yol(g,[[-.12,.17],[-.05,-.37],[.02,-.37],[0,.17]]);g.fill();g.strokeStyle=sus;g.lineWidth=.02;g.beginPath();g.moveTo(-.39,.09);g.lineTo(.23,.09);g.stroke()}
 if(gl==10){g.fillStyle='#8f96c8';for(const[x,y,q]of[[-.33,-.05,.045],[-.12,-.28,.035],[.13,.08,.04],[-.06,.1,.03],[-.33,.1,.025]])daire(g,x,y,q);g.fillStyle=sus;yild(g,-.2,-.24,.05)}
 if(gl==11){g.strokeStyle=sus;g.lineWidth=.02;g.globalAlpha=.75+Math.sin(t*5)*.25;g.beginPath();g.moveTo(-.4,-.1);g.lineTo(-.32,-.04);g.lineTo(-.34,.08);g.lineTo(-.24,.14);g.moveTo(-.2,-.36);g.lineTo(-.16,-.26);g.lineTo(-.22,-.18);g.moveTo(.23,.0);g.lineTo(.14,.06);g.lineTo(.17,.15);g.moveTo(-.1,.17);g.lineTo(-.04,.1);g.lineTo(.05,.13);g.stroke();g.globalAlpha=1}
 if(gl==6){g.strokeStyle=sus;g.lineWidth=.02;g.globalAlpha=.7+Math.sin(t*4)*.3;g.beginPath();g.moveTo(-.38,.1);g.lineTo(-.3,.1);g.lineTo(-.25,.15);g.lineTo(.03,.15);g.lineTo(.08,.1);g.lineTo(.23,.1);g.moveTo(-.33,-.18);g.lineTo(-.24,-.18);g.lineTo(-.17,-.26);g.stroke();g.globalAlpha=1}
 if(can<.6){g.strokeStyle='#00000099';g.lineWidth=.018;g.beginPath();g.moveTo(-.37,-.02);g.lineTo(-.31,.03);g.lineTo(-.33,.08);g.lineTo(-.27,.13);if(can<.3){g.moveTo(-.02,-.36);g.lineTo(-.05,-.3);g.lineTo(0,-.27);g.moveTo(.2,.05);g.lineTo(.15,.08);g.lineTo(.17,.14)}g.stroke();g.fillStyle='#00000030';daire(g,-.3,.06,.1,.07,.5)}
 g.restore();g.strokeStyle=CZ;g.lineWidth=.027;gv();g.stroke();
 g.fillStyle='#00000040';g.fillRect(-.37,.283,.58,.03);g.fillStyle='#00000066';for(const[x,y]of[[-.355,.225],[-.2,.228],[-.05,.228],[.1,.228],[.195,.225]])daire(g,x,y,.012);
 // --- radyatör: pervane sayısı ve rengi
 const so=sv.sogutucu,fx=-.215,fy=.03,fr=.084+so*.0022,sc=UC[so];
 if(so>6){g.lineWidth=.018;g.fillStyle='#d8f6ff';for(let i=0;i<(so>10?8:5);i++){const a=(so>10?i*.785:-2.9+i*.62),u=fr+.055;yol(g,[[fx+Math.cos(a-.22)*fr,fy+Math.sin(a-.22)*fr],[fx+Math.cos(a)*u,fy+Math.sin(a)*u],[fx+Math.cos(a+.22)*fr,fy+Math.sin(a+.22)*fr]]);g.fill();g.stroke()}}
 if(so){g.lineWidth=.07;g.strokeStyle=CZ;g.beginPath();g.arc(fx,fy,fr,0,7);g.stroke();g.lineWidth=.036;g.strokeStyle=sc[0];g.stroke();g.strokeStyle=CZ}
 if(so>2){g.fillStyle=sc[2];for(let i=0;i<4;i++)daire(g,fx+Math.cos(i*1.571+.785)*fr,fy+Math.sin(i*1.571+.785)*fr,.011)}g.lineWidth=.026;g.fillStyle=so>3?'#0f4a63':'#2a1f28';daire(g,fx,fy,fr);g.beginPath();g.arc(fx,fy,fr,0,7);g.stroke();
 if(!so){g.strokeStyle='#8a7780';g.lineWidth=.016;g.beginPath();for(const d of[-.045,-.015,.015,.045]){const q=Math.sqrt(fr*fr-d*d)*.78;g.moveTo(fx-q,fy+d);g.lineTo(fx+q,fy+d)}g.stroke()}
 else{const kn=Math.min(8,so+1),ds=t*(3+Math.min(so,6)*2.4);g.fillStyle=['','#cfd6dd','#f0f4f8','#ffd45e','#a9efff','#ffffff','#7fe0ff','#8db4ff','#ffd98a','#c8b6f5','#ffffff','#ff9ad0'][so];for(let i=0;i<kn;i++){g.save();g.translate(fx,fy);g.rotate(ds+i/kn*6.283);g.beginPath();g.ellipse(.04,.008,.036,.019,.45,0,7);g.fill();g.restore()}g.fillStyle=sus;daire(g,fx,fy,.017);if(so>3){g.strokeStyle='#a9efff';g.globalAlpha=.8;g.lineWidth=.014;g.beginPath();g.arc(fx,fy,fr+.022,-2.6,-.5);g.stroke();g.globalAlpha=1}}
 // --- yakıt deposu: camından kalan yakıt görünür
 const dl=sv.depo,dc=UC[dl],dh=.19+dl*.019,dw=.105+dl*.0065,dx=-.415-dw/2,dy=.17-dh;g.strokeStyle=CZ;g.lineWidth=.026;if(dl>6){kapsul(g,dx-dw*.42,dy+dh*.28,dw*.7,dh*.72,.04,dc[1]);if(dl>10){g.fillStyle=dc[2];yild(g,dx-dw*.12,dy+dh*.6,.045)}}kapsul(g,dx+dw*.32,dy-.03,dw*.36,.05,.01,'#8a7780');kapsul(g,dx,dy,dw,dh,.045,dl?dc[0]:'#e2562f');if(dl>2){g.fillStyle=dc[2];for(const u of[.08,.86])g.fillRect(dx+.013,dy+dh*u,dw-.026,.022);g.strokeStyle=CZ}
 const ph=dh-.075,yh=ph*Math.max(0,Math.min(1,yakit));g.fillStyle='#2a1118';kutu(g,dx+dw*.3,dy+.04,dw*.4,ph,.014);g.fill();g.fillStyle=yakit<.2?'#ff4a3a':'#ffd23d';g.fillRect(dx+dw*.3,dy+.04+ph-yh,dw*.4,yh);g.fillStyle='#ffffff70';g.fillRect(dx+dw*.13,dy+.05,.014,dh*.5);
 // --- pençe
 const pa=kazi?Math.sin(t*26)*.4-.1:ucus?.7:korku?Math.sin(t*22)*.12-.5:Math.sin(t*2.2)*.05;g.save();g.translate(.0,.105);g.rotate(pa);g.lineWidth=.098;g.strokeStyle=CZ;g.beginPath();g.moveTo(0,0);g.lineTo(.09,.035);g.stroke();g.lineWidth=.05;g.strokeStyle=ko;g.stroke();g.strokeStyle=CZ;g.lineWidth=.02;
 for(const[a,l]of[[-.42,.115],[.06,.135],[.55,.115]]){g.save();g.translate(.135,.05);g.rotate(a);g.fillStyle='#fffaf0';g.beginPath();g.moveTo(.03,-.03);g.quadraticCurveTo(l,-.03,.05+l,.012);g.quadraticCurveTo(l*.8,.03,.03,.03);g.closePath();g.fill();g.stroke();g.restore()}
 g.lineWidth=.024;g.fillStyle=dik(g,-.02,.12,'#ffdcbd','#f0a77c');g.beginPath();g.ellipse(.125,.048,.066,.07,.2,0,7);g.fill();g.stroke();g.fillStyle='#ffffff90';daire(g,.11,.018,.022,.012,-.4);g.restore();
 // --- gözlük pencereler
 const kirp=!korku&&kesir(t/3.9)<.032,bx=Math.max(-1,Math.min(1,.55+bak*.25))*.03,by=(m.baky||0)*.03;
 g.lineWidth=.024;g.strokeStyle=CZ;g.fillStyle='#5b3820';kutu(g,-.36,-.16,.32,.05,.02);g.save();gv();g.clip();g.fillStyle='#4a2c26';g.fillRect(-.42,-.155,.36,.05);g.restore();
 for(const[x,y,r]of[[.128,-.118,.098],[-.03,-.128,.133]]){g.fillStyle=dik(g,y-r,y+r,'#fff0b0','#e8a92c','#9a5c12');g.lineWidth=.019;daire(g,x,y,r);g.beginPath();g.arc(x,y,r,0,7);g.stroke();const i=r*(r<.1?.68:.75);g.fillStyle=korku?'#fff':'#fffaf0';daire(g,x,y,i);g.save();g.beginPath();g.arc(x,y,i,0,7);g.clip();
  if(kirp){g.fillStyle='#c98d6b';g.fillRect(x-i,y-i,2*i,2*i);g.strokeStyle=CZ;g.lineWidth=.024;g.beginPath();g.moveTo(x-i,y+.01);g.lineTo(x+i,y+.01);g.stroke()}
  else{g.fillStyle=CZ;daire(g,x+bx,y+.01+by,i*(korku?.32:.52));g.fillStyle='#fff';daire(g,x+bx+.02,y-.02+by,i*.17)}
  g.fillStyle='#ffffff59';yol(g,[[x-i,y-i*.1],[x+i*.1,y-i],[x+i*.45,y-i],[x-i,y+i*.45]]);g.fill();
  const of=korku?-.28:.2+isi*.25;g.fillStyle=ko;g.strokeStyle=CZ;g.lineWidth=.026;g.save();g.translate(x,y-i*(korku?.98:.62));g.rotate(of);g.fillRect(-i*1.5,-i,i*3,i);g.beginPath();g.moveTo(-i*1.4,0);g.lineTo(i*1.4,0);g.stroke();g.restore();g.restore();g.strokeStyle=CZ;g.lineWidth=.015;g.beginPath();g.arc(x,y,i,0,7);g.stroke()}
 // --- tepe lambası
 g.save();g.translate(.07,-.345);g.rotate(.18);g.lineWidth=.024;kapsul(g,-.02,-.01,.045,.05,.008,'#6f6270');g.fillStyle=dik(g,-.09,.02,'#f2ebe6','#8a7780');g.beginPath();g.moveTo(-.055,-.035);g.quadraticCurveTo(-.05,-.085,.05,-.088);g.lineTo(.05,.018);g.quadraticCurveTo(-.05,.015,-.055,-.035);g.closePath();g.fill();g.stroke();g.fillStyle=yanip?'#fff3b8':'#5e505a';g.beginPath();g.ellipse(.052,-.035,.024,.055,0,0,7);g.fill();g.stroke();g.restore();
 if(can<.3&&kesir(t*2)<.5){g.fillStyle='#ff3a2a';daire(g,-.03,-.385,.026);g.beginPath();g.arc(-.03,-.385,.026,0,7);g.stroke()}
 if(isi>.45){g.fillStyle='#9fe8ff';for(let i=0;i<2;i++){const u=kesir(t*.9+i*.5);g.globalAlpha=1-u;daire(g,.03-i*.2-u*.06,-.3+u*u*.3,.016,.026)}g.globalAlpha=1}
 if(m.tac){g.fillStyle='#ffcb3d';g.strokeStyle='#1b0d14';g.lineWidth=.022;yol(g,[[-.2,-.4],[-.23,-.56],[-.14,-.49],[-.07,-.6],[0,-.49],[.09,-.56],[.06,-.4]]);g.fill();g.stroke();(m.tacK||[]).slice(0,6).forEach((k,i)=>{g.fillStyle=['#ffe27a','#ffffff','#bfe4ff','#8a6bff','#ff6a4a','#7dffd0'][k];daire(g,-.17+i*.042,-.435,.02)})}
 g.restore();
 if(sv.govde>5){const hl=sus.length==7?sus:'#45e6ff',q=g.createRadialGradient(-.02,.02,.34,-.02,.02,.6);q.addColorStop(0,hl+'00');q.addColorStop(.75,hl+(C.az?'22':Math.round(34+Math.sin(t*3)*14).toString(16)));q.addColorStop(1,hl+'00');g.fillStyle=q;g.fillRect(-.65,-.6,1.3,1.2)}
 g.restore()}
