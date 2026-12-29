// Dükkânlar ve kurulma sahnesi. Orta nokta (0,0) binanın önündeki yer, yukarısı eksi; ışık sol üstten gelir
// sab: hiç kımıldamayan parça bir kez çizilir, sonra hazır resim olarak basılır
// so: o an çizilen bölümün küçültme oranı
// köy büyüyünce gök geceye döner; her dükkânın o zaman yanan kendi ışığı vardır
const gece=o=>o&&o.s.koy>=6,isil=(g,x,y,r,c,a)=>{g.save();g.globalAlpha=a;g.translate(x,y);g.scale(r,r);sab(g,'is'+c,-1,-1,2,2,g=>{const q=g.createRadialGradient(0,0,.02,0,0,1);q.addColorStop(0,c+'d0');q.addColorStop(.35,c+'60');q.addColorStop(1,c+'00');g.fillStyle=q;g.fillRect(-1,-1,2,2)});g.restore()};
let so=1;const sab=(g,ad,x,y,w,h,f)=>{const z=C.B*C.d*so,a=Math.ceil(-x*z),b=Math.ceil(-y*z),k='b_'+ad+'@'+z;let c=C.on.get(k);if(!c){c=document.createElement('canvas');c.width=Math.ceil(w*z)+2;c.height=Math.ceil(h*z)+2;const q=c.getContext('2d');q.translate(a,b);q.scale(z,z);q.lineJoin='round';q.lineWidth=.05;q.strokeStyle='#1b0d14';f(q);C.on.set(k,c)}
 const m=g.getTransform();if(m.b||m.c||Math.abs(m.a-z)>.01||Math.abs(m.d-z)>.01)g.drawImage(c,-a/z,-b/z,c.width/z,c.height/z);else{g.save();g.setTransform(1,0,0,1,Math.round(m.e)-a,Math.round(m.f)-b);g.drawImage(c,0,0);g.restore()}};
// titre_: bir olaydan a saniye sonra sönen sallantı
const sonum=(a,f=16,s=5)=>C.az||a>2?0:Math.exp(-a*s)*Math.sin(a*f);
const hat=(g,c,w)=>{g.strokeStyle=c;g.lineWidth=w},siyah=g=>hat(g,'#1b0d14',.05);
// binanın anlık hali: g 0-1 makine önünde, a geldiğinden beri geçen süre, dt kare süresi
const hal_=(k,on,t)=>{const q=KS.on[k]||(KS.on[k]={g:0,a:99,t,v:0});q.dt=Math.min(.05,Math.max(0,t-q.t));q.t=t;if(on&&!q.v)q.a=0;q.v=on;q.a+=q.dt;q.g=C.az?+on:q.g+(on-q.g)*Math.min(1,q.dt*8);return q};
Object.assign(BCIZ,{
 // dev defter: makinenin resmi sol sayfada durur, tüy kalem yazar, mühür sağ sayfaya basar
 kayit(g,t,o,mx,q){const m=KS.muhur,vur=m>.62?(1-m)/.38:m>.4?1:m/.4,in_=m>0?Math.min(1,vur*vur):0,ez=m>.4&&m<.62?1:0,az=C.az,em=o&&o.emek&&!KS.kayitli;
  // damgalar pasaport gibi birikir: son beşi durur, altıncı en eskinin yerine basılır. Açılan kayıtta eskiler takılan parça sayısından gelir
  if(q.s!=o.s){q.s=o.s;q.n=o.s.derin>0?Math.min(5,Object.values(o.s.sv).reduce((a,b)=>a+b,0)):0;q.m=0}if(m>q.m)q.n++;q.m=m;const sr_=(m>0?q.n+4:q.n)%5,[dx,dy]=DMG[sr_];
  sab(g,'kyB',-1.2,-1.3,2.4,1.4,g=>{
   g.fillStyle=dik(g,-1.2,0,'#b9763f','#8a5226');g.beginPath();g.moveTo(-.34,-1.2);g.quadraticCurveTo(-.3,-.5,-1,-.16);g.lineTo(1,-.16);g.quadraticCurveTo(.3,-.5,.34,-1.2);g.closePath();g.fill();g.stroke();g.fillStyle='#ffffff30';g.beginPath();g.moveTo(-.26,-1.1);g.quadraticCurveTo(-.22,-.5,-.7,-.2);g.lineTo(-.5,-.2);g.quadraticCurveTo(-.12,-.5,-.14,-1.1);g.fill();kapsul(g,-1.12,-.2,2.24,.2,.07,'#7a4526');kapsul(g,-.72,-.34,1.44,.16,.06,'#ffcb3d')});
  g.save();g.translate(0,-1.02);g.scale(.88,.88);g.translate(0,1.02);so=.88;const sr=sonum((.62-m)/1.9+(m>0&&m<.62?0:9),26,9);g.save();g.translate(0,sr*.07);
  sab(g,'kyA',-1.8,-3.7,3.6,2.6,g=>{
   // hokka ve kapak
   kapsul(g,-1.33,-3.42,.56,.5,.12,'#4b3a8c');g.fillStyle='#ffffff40';kutu(g,-1.25,-3.34,.09,.2,.04);g.fill();kapsul(g,-1.25,-3.52,.4,.14,.05,'#ffcb3d');
   g.fillStyle='#1f4f8a';g.beginPath();g.moveTo(0,-2.86);g.quadraticCurveTo(-.8,-3.38,-1.66,-3.06);g.lineTo(-1.74,-1.5);g.quadraticCurveTo(-.8,-1.72,0,-1.3);g.quadraticCurveTo(.8,-1.72,1.74,-1.5);g.lineTo(1.66,-3.06);g.quadraticCurveTo(.8,-3.38,0,-2.86);g.closePath();g.fill();g.stroke();
   g.fillStyle='#ffcb3d';for(const d of[-1,1]){yol(g,[[d*1.68,-3.08],[d*1.36,-3.17],[d*1.69,-2.72]]);g.fill();g.stroke();yol(g,[[d*1.74,-1.5],[d*1.36,-1.56],[d*1.71,-1.86]]);g.fill();g.stroke()}
   // sayfa kalınlığı, sonra üst sayfa
   for(const d of[-1,1])for(let i=2;i>=0;i--){g.fillStyle=i?'#e3cfa4':d<0?'#fff8e6':'#fff2d6';sayfa(g,d,i*.05);g.fill();if(!i||i==2)g.stroke()}
   g.fillStyle='#b08a5a2e';for(const d of[-1,1]){g.beginPath();g.moveTo(0,-2.76);g.quadraticCurveTo(d*.12,-2.86,d*.26,-2.94);g.lineTo(d*.24,-1.66);g.quadraticCurveTo(d*.1,-1.58,0,-1.5);g.closePath();g.fill()}
   hat(g,'#c9d3d6',.03);g.beginPath();for(let i=0;i<5;i++){g.moveTo(.36,-2.78+i*.23);g.quadraticCurveTo(.8,-2.93+i*.23,1.36,-2.84+i*.24)}g.stroke()});
  // gece defterin ortasında mum yanar, mühür vurunca alevi savrulur
  if(gece(o)){const f=az?0:Math.sin(t*9)*.03+Math.sin(t*23)*.02+sr*.5;isil(g,0,-3.4,1.9,'#ffc860',az?.75:.72+f);kapsul(g,-.11,-3.24,.22,.5,.05,'#fff3d6');g.fillStyle='#ffcb3d';g.beginPath();g.moveTo(-.1,-3.3);g.quadraticCurveTo(-.13,-3.5,f,-3.72);g.quadraticCurveTo(.13,-3.5,.1,-3.3);g.quadraticCurveTo(0,-3.22,-.1,-3.3);g.fill();g.stroke();g.fillStyle='#fffbe0';daire(g,f*.3,-3.38,.045,.08)}
  // sol sayfada makinenin son hali
  const yz=q.v?Math.min(1,Math.max(0,q.a-.25)/.9):1;const H=makineHal(o),kt=o.s.derin>1?katOf(o.s.derin):-1,sol=()=>{sab(g,'kyM'+[Object.values(H.sv),H.boya,H.tac,H.tacK,kt],-1.6,-3.1,1.5,1.3,g=>{g.translate(-.86,-2.36);g.rotate(-.04);siyah(g);kapsul(g,-.6,-.5,1.2,.94,.04,'#fff');const R=RENK[kt];g.fillStyle=R?R[2]:dik(g,-.42,.3,'#f6b98a','#f7d3a6');g.fillRect(-.52,-.42,1.04,.72);if(R){g.fillStyle='#ffffff38';daire(g,.02,-.06,.4);g.fillStyle=R[1]}else g.fillStyle='#b9763f';g.fillRect(-.52,.27,1.04,.09);g.fillStyle='#ffcb3dd0';g.fillRect(-.2,-.58,.4,.16);g.translate(-.03,-.05);g.scale(.8,.8);makine(g,{...H,yuk:[],can:1,yakit:1,t:1.5,faz:.3})});
  // kalem yazarken imza uzar
  hat(g,'#1f4f8a',.045);g.lineCap='round';g.beginPath();for(let i=0;i<=24*yz;i++){const x=-1.36+i*.043,y=-1.79-Math.sin((i/24)*3.14)*.03+Math.sin(i*1.5)*.055*(i%7/7);i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()};sol();if(m>.72&&!az){g.save();g.translate(-.86,-2.36);g.rotate(-.04);g.globalAlpha=(m-.72)/.28;g.fillStyle='#fff';g.fillRect(-.56,-.46,1.12,.86);g.restore()}
  // boştayken arada bir sayfa döner
  const s=kesir(t/7);if(!az&&!q.v&&!KS.kayitli&&s<.13){const u=s/.13,k=Math.cos(u*3.14);siyah(g);g.fillStyle=k>0?'#fff2d6':'#fff8e6';g.save();g.translate(0,-Math.sin(u*3.14)*.12);g.scale(Math.sign(k||1)*Math.max(.07,Math.abs(k)),1);sayfa(g,1,0);g.restore();g.fill();g.stroke();if(k<-.07){g.save();g.translate(0,-Math.sin(u*3.14)*.12);g.scale(-k,1);sol();g.restore()}siyah(g)}
  // basılacak yer ve basılmış mühür
  const son=q.n-1-(m>=.6?1:0);for(let i=Math.max(0,q.n-(m>=.6?6:5));i<=son;i++){const y=q.n-1-i,b=y?1:m>0&&!az?1+(m/.6)*.2:1;g.save();g.translate(...DMG[i%5]);g.rotate([-.22,.16,-.06,.2,-.14][i%5]);g.scale(b*.83,b*.83);g.globalAlpha=y>4||y==4&&q.v&&!KS.kayitli?.22:1-y*.13;sab(g,'kyD'+i%5,-.4,-.4,.8,.8,g=>damga(g,i%5));g.restore()}
  if(!KS.kayitli&&(em||q.v)){hat(g,'#d8302f',.045);g.globalAlpha=az?.75:.5+Math.sin(t*5)*.25;g.setLineDash([.11,.08]);g.beginPath();g.arc(dx,dy,.27,0,7);g.stroke();g.setLineDash([]);g.globalAlpha=1}
  g.lineCap='butt';siyah(g);
  // sayfa arasından sarkan ip, rüzgârda sallanır
  {const e=az?0:Math.sin(t*1.7)*.09+Math.sin(t*2.9)*.03+sr*.4;g.fillStyle='#2fae72';g.beginPath();g.moveTo(1.02,-1.56);g.quadraticCurveTo(1.02+e*.3,-1.25,1.02+e,-1);g.lineTo(1.11+e,-1.08);g.lineTo(1.2+e,-1);g.quadraticCurveTo(1.2+e*.3,-1.25,1.2,-1.54);g.closePath();g.fill();g.stroke()}
  // kurdele ve ad levhası
  g.fillStyle='#d8302f';yol(g,[[-.09,-2.78],[.09,-2.78],[.09,-1.5],[-.09,-1.5]]);g.fill();g.stroke();
  sab(g,'kyL',-1,-1.65,2,.7,g=>{kapsul(g,-.86,-1.57,1.72,.55,.13,dik(g,-1.52,-1.02,'#ffd98a','#d9932f'));g.fillStyle='#ffffff70';kutu(g,-.74,-1.52,1.48,.07,.03);g.fill();tabela(g,'Kayıt',0,-1.27,.46,'#fff')});g.restore();
  // tüy kalem: boşta defterin üstünde durur, makine gelince imza atar
  const w=q.v&&!az?Math.min(1,q.a*4)*(yz<1?1:Math.max(0,1-(q.a-1.15)*3)):0,kx=-1.05+(-1.36+yz*1.03+1.05)*w,ky=-3.42+(1.6+Math.sin(t*34)*.035)*w;
  g.save();g.beginPath();if(w<.05){g.rect(-3,-6,6,2.5);g.clip()}g.translate(kx,ky-Math.sin(w*3.14)*.25);g.rotate(-.3+(az?0:Math.sin(t*1.5)*.045)+w*1.2+sonum(q.a-1.4>0?q.a-1.4:9)*.2);g.scale(.82,.82);tuy(g);g.restore();
  // mühür: defterin üst kenarında bekler, sayfaya iner
  const zp=az?0:em?Math.abs(Math.sin(t*4.2))*.16:q.v&&!KS.kayitli?Math.max(0,sonum(q.a,9,3))*.3:0,y0=-3.13-zp,x=.92+(dx-.92)*in_,y=y0+(dy+.16-y0)*in_-(m>.75?Math.sin((1-m)/.25*3.14)*.3:0);
  g.save();g.translate(x,y);g.rotate((1-in_)*(.1+(az?0:Math.sin(t*1.9)*.02)));const bu=1+(m>.62&&!az?Math.sin((1-m)/.38*3.14)*.22:0);g.scale(bu*(1+ez*.1),bu*(1-ez*.12));sab(g,'kyS',-.5,-1.1,1,1.15,muhurCiz);g.restore();
  if(ez&&!q.sic&&!az){q.sic=1;C.sars=Math.max(C.sars,.35);for(let i=0;i<12;i++){const a=3.3+i*.24;parca(bnX('kayit')+.5+dx*.88+Math.cos(a)*.3,.88+dy*.88+Math.sin(a)*.2,Math.cos(a)*3.4,Math.sin(a)*3,.5,.06,i%3?'#d8302f':'#fff2d6',11,i%3?6:0)}}if(!ez)q.sic=0;
  if(ez&&!az){hat(g,'#1b0d14',.05);g.beginPath();for(const a of[-2.8,-2.3,-.85,-.35]){g.moveTo(dx+Math.cos(a)*.62,dy+.1+Math.sin(a)*.5);g.lineTo(dx+Math.cos(a)*.84,dy+.1+Math.sin(a)*.7)}g.stroke()}
  if(em){g.save();g.translate(1.52,-3.62-zp);g.fillStyle='#ffcb3d';daire(g,0,0,.25);g.beginPath();g.arc(0,0,.25,0,7);g.stroke();tabela(g,'!',0,.02,.36,'#1b0d14',0,0);g.restore()}so=1;g.restore()},
 // tulumba: cam gövdesinde altın yakıt fokurdar; kol pompalar, musluk makineye akıtır
 yakit(g,t,o,mx,q){const az=C.az,ak=o.akis&&!az?1:0;q.p=(q.p||0)+(o.akis?q.dt*9.5:0);q.k=(q.k||0)+((o.akis?1:0)-(q.k||0))*Math.min(1,q.dt*9);const dol=o.s.yakit/o.v('depo');if(q.ak&&!o.akis){q.bit=0;if(dol>.99){q.tik=0;if(!az){sac(bnX('yakit')+.5+mx,.35,9,['#ffcb3d','#fff3b0','#ffb52e'],3.6,.07,12,6)}}}q.bit=(q.bit??9)+q.dt;q.tik=(q.tik??9)+q.dt;q.ak=o.akis;const tk=az?0:Math.max(0,sonum(q.tik,20,6));
  // camdaki düzey: makine öndeyken onun deposunu, yalnızken tulumbanınkini gösterir
  {const h=q.v?dol:.84;q.sv=az||q.sv==null?h:q.sv+(h-q.sv)*Math.min(1,q.dt*(q.v?7:2.5))}
  const kol=az?(o.akis?.12:-.1):-.1+Math.sin(t*1.3)*.02*(1-q.k)+q.g*(.2+Math.max(0,sonum(q.a-.15,12,2.6))*.22)*(1-q.k)+Math.sin(q.p)*.36*q.k+sonum(q.bit,13,4)*.18,ez=Math.max(0,Math.sin(q.p-.6))*.035*q.k;
  // taş yalak
  sab(g,'ykA',-1.7,-.55,3.4,.65,g=>{kapsul(g,-1.5,-.3,3,.3,.09,dik(g,-.3,0,'#e8cb98','#b98f58'));g.fillStyle='#ffffff50';kutu(g,-1.4,-.26,2.8,.06,.03);g.fill();hat(g,'#8a6236',.035);g.beginPath();for(const x of[-1.05,.86,1.2]){g.moveTo(x,-.18);g.lineTo(x+.05,-.03)}g.stroke();siyah(g);kapsul(g,-.72,-.46,1.44,.2,.07,'#1c7a4e')});
  g.save();g.scale(1+ez,1-ez);
  // kol: arkadan geçer, ucu kırmızı topuz
  g.save();g.translate(0,-2.5);g.rotate(kol);g.lineCap='round';for(const[c,w]of[['#1b0d14',.3],['#2fae72',.2],['#7fe8ad',.05]]){hat(g,c,w);g.beginPath();g.moveTo(.1,-.02-(w<.1?.05:0));g.bezierCurveTo(-.5,-.62-(w<.1?.05:0),-1.15,-.5,-1.42,.22);g.stroke()}g.lineCap='butt';siyah(g);g.fillStyle='#d8302f';daire(g,-1.44,.28,.2);g.beginPath();g.arc(-1.44,.28,.2,0,7);g.stroke();g.fillStyle='#ffffff90';daire(g,-1.51,.2,.06,.045,-.6);g.restore();
  sab(g,'ykB',-1,-3.05,2.4,2.75,g=>{
   // musluk
   g.fillStyle=dik(g,-2.16,-1.5,'#6fe0a0','#2fae72','#1c7a4e');g.beginPath();g.moveTo(.4,-2.12);g.lineTo(.9,-2.12);g.quadraticCurveTo(1.3,-2.1,1.3,-1.66);g.lineTo(.98,-1.66);g.quadraticCurveTo(.98,-1.8,.84,-1.8);g.lineTo(.4,-1.8);g.closePath();g.fill();g.stroke();kapsul(g,.92,-1.72,.44,.14,.05,'#ffcb3d');
   // gövde
   g.fillStyle=dik(g,-2.4,-.4,'#5fd694','#2fae72','#1c7a4e');const gv=new Path2D('M-.5-2.36Q-.62-1.3-.56-.42L.56-.42Q.62-1.3 .5-2.36Z');g.fill(gv);g.save();g.clip(gv);g.fillStyle='#0d4a3066';g.beginPath();g.moveTo(.42,-2.4);g.quadraticCurveTo(.52,-1.3,.46,-.4);g.lineTo(.8,-.4);g.lineTo(.8,-2.4);g.fill();g.fillStyle='#ffffff45';g.beginPath();g.moveTo(-.46,-2.4);g.quadraticCurveTo(-.56,-1.3,-.51,-.4);g.lineTo(-.43,-.4);g.quadraticCurveTo(-.47,-1.3,-.39,-2.4);g.fill();g.restore();g.stroke(gv);
   g.fillStyle='#ffcb3d';g.beginPath();g.moveTo(0,-.8);g.bezierCurveTo(.05,-.7,.1,-.66,.1,-.59);g.arc(0,-.59,.1,0,3.14);g.bezierCurveTo(-.1,-.66,-.05,-.7,0,-.8);g.fill();g.lineWidth=.035;g.stroke();siyah(g);
   // kubbe
   g.fillStyle=dik(g,-2.95,-2.4,'#7fe8ad','#2fae72');g.beginPath();g.moveTo(-.52,-2.4);g.bezierCurveTo(-.5,-3.02,.5,-3.02,.52,-2.4);g.closePath();g.fill();g.stroke();kapsul(g,-.64,-2.48,1.28,.17,.06,'#ffcb3d');kapsul(g,-.68,-.98,1.36,.16,.06,'#ffcb3d');g.fillStyle='#fff3b0';kutu(g,-.58,-2.455,1.16,.035,.02);g.fill();kutu(g,-.62,-.955,1.24,.035,.02);g.fill();g.fillStyle='#8a5a12';for(const y of[-2.385,-.89])for(const x of[-.54,.54])daire(g,x,y,.028);g.fillStyle='#ffffff80';daire(g,-.24,-2.66,.1,.05,-.6)});
  // cam: yakıtın düzeyi pompalarken iner kalkar
  const acil=q.v&&dol<.3&&!o.akis;
  const y0=-2.22,y1=-1.1,sv=y0+.09+(1-Math.min(1,q.sv))*.95+(az?0:Math.sin(t*1.4)*.012+q.k*Math.sin(q.p)*.035);g.fillStyle='#1b4a35';kutu(g,-.34,y0,.68,y1-y0,.17);g.fill();g.save();g.clip();if(acil){g.globalAlpha=az?.7:.6+Math.sin(t*7)*.4;g.fillStyle='#8f1d2c';g.fillRect(-.36,y0,.72,2);g.globalAlpha=1}g.fillStyle=acil?'#ff7a2e':'#ffb52e';g.fillRect(-.36,sv,.72,2);g.fillStyle=acil?'#ffb072':'#ffd75e';g.beginPath();g.moveTo(-.36,sv+.1);for(let i=0;i<=6;i++)g.lineTo(-.36+i*.12,sv+(az?0:Math.sin(t*3+i*1.1)*(.018+q.k*.03)));g.lineTo(.36,sv+.1);g.closePath();g.fill();
  if(q.k>.05){const e=.11*q.k,b=az?0:Math.sin(t*23)*.02;g.fillStyle='#ffcb3d';g.beginPath();g.moveTo(-e,y0);g.lineTo(e,y0);g.quadraticCurveTo(e*.7+b,(y0+sv)/2,e+.02,sv+.08);g.lineTo(-e-.02,sv+.08);g.quadraticCurveTo(-e*.7+b,(y0+sv)/2,-e,y0);g.fill();g.fillStyle='#fff3b0';g.fillRect(-e*.4,y0,.045,sv-y0+.05);for(let i=0;i<5;i++)daire(g,(i-2)*.12,sv+.05+(az?0:Math.sin(t*17+i*2)*.03),.06*q.k)}
  g.fillStyle='#fff3b0';for(let i=0;i<4;i++){const u=az?.2+i*.2:kesir(t*(.22+q.k*.9)+i*.27),x=-.2+((i*37)%5)*.1+Math.sin(u*9+i)*.03;if(y1-u*1.1>sv+.03)daire(g,x,y1-u*1.1,.035+(i%2)*.02)}g.restore();
  g.fillStyle='#ffffff70';kutu(g,-.25,y0+.12,.09,.7,.045);g.fill();hat(g,'#fff6dfb0',.035);g.beginPath();for(let i=0;i<4;i++){g.moveTo(.33,y0+.22+i*.22);g.lineTo(i%2?.2:.14,y0+.22+i*.22)}g.stroke();siyah(g);if(tk>0){g.fillStyle='#fff';g.globalAlpha=Math.min(.8,tk*1.6);kutu(g,-.34,y0,.68,y1-y0,.17);g.fill();g.globalAlpha=1}kutu(g,-.34,y0,.68,y1-y0,.17);g.stroke();g.restore();
  // gece sıvı kendi ışığıyla parlar, seviye düştükçe ışık da alçalır; levhanın iki yanında lamba yanar
  const ge=gece(o);if(ge){const l=Math.min(1,q.sv);isil(g,0,y1-.1-l*.45,.75+l*.55,acil?'#ff5a3d':'#ffb52e',(az?.7:.65+Math.sin(t*3)*.08)+q.k*.25);isil(g,0,-3.4,1.7,'#ff9a4d',.6)}
  // ad: kubbenin üstündeki emaye levha
  g.save();g.translate(0,-2.95+ez*2.9-tk*.05);g.rotate(az?0:Math.sin(t*1.1)*.012+sonum(q.a,15,4)*.07);sab(g,'ykL',-.95,-.85,1.9,1,g=>{kapsul(g,-.07,-.2,.14,.28,.03,'#ffcb3d');kapsul(g,-.86,-.74,1.72,.58,.27,dik(g,-.74,-.16,'#ff8a3d','#e2562f'));g.fillStyle='#ffffff50';kutu(g,-.66,-.68,1.32,.08,.04);g.fill();tabela(g,'Yakıt',0,-.44,.42,'#fff6df')});if(ge){g.fillStyle='#fffbe0';for(const x of[-.76,.76])daire(g,x,-.45,.045)}g.restore();
  // hortum: boşta sarkıp damlatır, makine gelince uzanır, dolarken yakıt boğum boğum geçer
  const u_=q.g*.4+q.k*.6,e=az?0:Math.sin(t*1.5)*.05*(1-u_)+sonum(q.bit,17,4)*.12,x0=1.14,y0_=-1.6,x3=x0+(mx-x0)*u_+e,y3=-.88+u_*.14-tk*.45-q.g*(1-q.k)*(.22+(az?0:Math.abs(Math.sin(t*4))*.06)),x1=x0+e*.5,y1_=-1.05+u_*.35,x2=x3+(q.g-q.k)*.3*Math.sign(x0-mx),y2=y3-.42-u_*.18,
   nk=u=>{const v=1-u;return[v*v*v*x0+3*v*v*u*x1+3*v*u*u*x2+u*u*u*x3,v*v*v*y0_+3*v*v*u*y1_+3*v*u*u*y2+u*u*u*y3]};
  g.lineCap='round';for(const[c,w]of[['#1b0d14',.23],['#4a3142',.135],['#8a6a80',.035]]){hat(g,c,w);g.beginPath();g.moveTo(x0,y0_);g.bezierCurveTo(x1,y1_,x2,y2,x3,y3);g.stroke()}g.lineCap='butt';siyah(g);
  if(o.akis)for(let i=0;i<3;i++){const u=az?i/3+.16:kesir(t*1.35+i/3),[x,y]=nk(u*.94),[a,b]=nk(Math.min(1,u*.94+.04)),r=Math.min(1,u*7,(1-u)*7+.3);g.save();g.translate(x,y);g.rotate(Math.atan2(b-y,a-x));g.fillStyle='#4a3142';g.beginPath();g.ellipse(0,0,.23*r,.165*r,0,0,7);g.fill();g.stroke();g.fillStyle='#ffcb3d';daire(g,0,0,.165*r,.1*r);g.fillStyle='#fff3b0';daire(g,-.04,-.035*r,.05*r,.025*r);g.restore()}
  g.save();g.translate(x3,y3);g.rotate(Math.atan2(y3-y2,x3-x2)-1.571);sab(g,'ykU',-.2,-.2,.4,.55,g=>{kapsul(g,-.055,.1,.11,.2,.03,'#ffcb3d');kapsul(g,-.13,-.12,.26,.26,.07,'#d8302f')});g.restore();
  if(!az&&!q.v){const u=kesir(t*.4),v=(u-.2)/.25;g.fillStyle='#ffcb3d';if(u<.2)daire(g,x3,y3+.33,.03+u*.1,.03+u*.2);else if(v<1)daire(g,x0,y3+.35+v*v*-(y3+.65),.05,.075);else if(u<.62){const v=(u-.45)/.17;hat(g,'#ffcb3d',.04*(1-v)+.01);g.beginPath();g.ellipse(x0,-.3,.06+v*.22,.02+v*.06,0,3.14,6.28);g.stroke();siyah(g)}}
  if(ak){g.fillStyle='#ffcb3d';for(let i=0;i<8;i++){const u=kesir(t*2.6+i*.37),a=((i*5)%8-3.5)*.13;daire(g,mx+a*u*1.9,-.62-Math.sin(u*2.8)*(.3+(i%3)*.1)+u*.1,.07*(1-u*.6))}}},
 // dev terazi: madenler sol kefeye yağar, karşılığı sağ kefede altın olur
 alim(g,t,o,mx,q){const az=C.az,uc=KS.ucan.filter(u=>u.c).length;q.yig=q.yig||[];q.al=q.al||0;
  // kefeye düşen her maden yığına eklenir
  if(KS.agiz>(q.ag||0)+.001&&q.sira){if(!q.don)q.yig=[];q.don=1.6;q.yig.push(q.sira);if(q.yig.length>8)q.yig.shift();q.al++;q.v_=(q.v_||0)-2.2}q.ag=KS.agiz;q.sira=KS.ucan.find(u=>u.c)?.c;
  if(q.don>0&&!uc&&KS.satis<=0&&(q.don-=q.dt)<=0){q.don=0;q.yig=[];q.al=0}
  // büyük satış: tutar sıradaki parçanın en az yarısıysa para kefesi yere çakılır, sonra çan gibi sallanır
  const kz=o.s.para-(q.pr??o.s.para);q.pr=o.s.para;if(kz>0&&q.v){const f=o.sirada?.f||o.s.para*.3;q.byk=kz>=f*.5}if(KS.satis>(q.st||0)&&q.byk){q.byk=0;q.vb=0;q.vu=0}q.st=KS.satis;q.vb=(q.vb??9)+q.dt;const vb=az?9:q.vb,in_=vb<.17?(vb/.17)**2:vb<1.05?1:vb<1.5?1-(1-(1.5-vb)/.45)**2*(3-2*(1-(1.5-vb)/.45)):0,cn=vb>.17&&vb<4?Math.sin((vb-.17)*13)*Math.exp(-(vb-.17)*1.25):0;
  if(vb>=.17&&vb<1&&!q.vu){q.vu=1;const x=bnX('alim')+1.6;C.sars=Math.max(C.sars,.7);Ses.dusur();[523,784,1047].forEach((f,i)=>Ses.nota(f*1.5,1.1-i*.2,.09,'sine',i*.02));toz(x,.95,14,1.2);sac(x,.4,26,['#ffcb3d','#fff0a8','#eeb034'],7,.11,13,6);hale(x-.5,.2,2.4,'#ffe27a')}
  // kol yaylıdır: karşılarken sola eğilir, satış bitince altın ağır basar
  const he=in_>.5?.29:KS.satis>0?.2:q.don&&uc?-.13:q.don?.05:q.g*-.09+(az?0:Math.sin(t*1.1)*.03);if(az){KS.kefe=he;q.v_=0}else{q.v_=(q.v_||0)+((he-KS.kefe)*95-(q.v_||0)*7)*q.dt;KS.kefe+=q.v_*q.dt}const a=KS.kefe=Math.max(-.29,Math.min(.29,KS.kefe)),py=-2.72,X=1.1*Math.cos(a),Y=1.1*Math.sin(a);
  // uçan maden eğilen kefeyi izler, altın da kefenin o anki yerinden kalkar
  {const n=q.yig.length;for(const u of KS.ucan)if(u.c){u.x1=bnX('alim')+.5-X;u.y1=py-Y+1.78-Math.floor(Math.min(n,7)/3)*.2}else if(u.t<0){u.x0=bnX('alim')+.5+X;u.y0=py+Y+1.7+in_*.9}}
  sab(g,'alA',-1.3,-3,2.6,3.1,g=>{kapsul(g,-1.12,-.22,2.24,.22,.08,'#5b2d6e');kapsul(g,-.86,-.42,1.72,.24,.08,'#8f4bab');kapsul(g,-.62,-.55,1.24,.16,.06,'#ffcb3d');g.fillStyle='#ffffff40';kutu(g,-.76,-.37,1.5,.05,.02);g.fill();for(const[x,y,z]of[[-.74,-.42,.8],[.7,-.42,1],[.98,-.22,.72]]){g.save();g.translate(x,y);g.scale(z,z);g.fillStyle='#e8a92c';daire(g,0,-.4,.09);g.beginPath();g.arc(0,-.4,.09,0,7);g.stroke();g.fillStyle=dik(g,-.33,0,'#ffe08a','#d18e1e');g.beginPath();g.moveTo(-.12,-.33);g.lineTo(.12,-.33);g.lineTo(.19,0);g.lineTo(-.19,0);g.closePath();g.fill();g.stroke();g.fillStyle='#ffffff90';kutu(g,-.09,-.27,.05,.2,.02);g.fill();g.restore()}
   g.fillStyle=dik(g,-2.7,-.5,'#ffe59a','#eeb034','#a9690f');g.beginPath();g.moveTo(-.12,-2.7);g.bezierCurveTo(-.1,-2.2,-.12,-2.05,-.2,-1.95);g.bezierCurveTo(-.4,-1.6,-.36,-1.2,-.17,-.98);g.quadraticCurveTo(-.2,-.68,-.4,-.55);g.lineTo(.4,-.55);g.quadraticCurveTo(.2,-.68,.17,-.98);g.bezierCurveTo(.36,-1.2,.4,-1.6,.2,-1.95);g.bezierCurveTo(.12,-2.05,.1,-2.2,.12,-2.7);g.closePath();g.fill();g.stroke();g.fillStyle='#ffffff80';g.beginPath();g.ellipse(-.23,-1.55,.045,.22,.12,0,7);g.fill();kapsul(g,-.24,-1.06,.48,.13,.05,'#d8302f');kapsul(g,-.24,-2.08,.48,.13,.05,'#d8302f');g.fillStyle='#8f4bab';g.beginPath();g.arc(0,-1.44,.16,0,7);g.fill();g.lineWidth=.04;g.stroke();g.fillStyle='#ffe59a';yild(g,0,-1.44,.11);siyah(g);g.fillStyle='#5b2d6e';for(const x of[-.7,.7])daire(g,x,-.3,.035)});
  // ad: uçları kıvrık şerit, gece altında lambalar yanar
  const ge=gece(o);if(ge)isil(g,0,-3.4,1.9,'#ffd27a',.55);
  g.save();g.translate(0,-3.44+(az?0:Math.sin(t*1.3)*.012-Math.max(0,sonum(q.a,13,4))*.14));g.rotate((KS.satis>0&&!az?Math.sin(t*22)*.03:0)+cn*.13);sab(g,'alL',-1.3,-.4,2.6,.95,g=>{kapsul(g,-.08,.2,.16,.45,.02,'#ffcb3d');for(const d of[-1,1]){g.fillStyle='#5b2d6e';yol(g,[[d*.6,-.16],[d*1.1,-.16],[d*.95,.05],[d*1.1,.27],[d*.6,.27]]);g.fill();g.stroke()}kapsul(g,-.84,-.29,1.68,.54,.09,dik(g,-.29,.25,'#a45cc4','#7a3f8f'));g.fillStyle='#ffffff45';kutu(g,-.76,-.24,1.52,.07,.03);g.fill();tabela(g,'Alım',0,0,.42,'#ffe59a')});if(ge){g.fillStyle='#fffbe0';for(let i=0;i<4;i++){g.globalAlpha=az?1:.6+.4*Math.sin(t*3+i*1.6);daire(g,i%2?.73:-.73,i<2?-.17:.15,.045)}g.globalAlpha=1}g.restore();
  // kefeler
  for(const d of[-1,1]){const x=d*X,y=py+d*Y+.02,sl=az?0:Math.sin(t*1.6+d)*.02-(q.v_||0)*.04+(d>0?cn*.34*(1-in_*.75):-cn*.1),k=y+.94+(d>0?in_*(-.43-y-.94):-(vb>.17&&vb<.6?Math.sin((vb-.17)/.43*3.14)*.12:0));g.save();g.translate(x,y);g.rotate(sl);g.translate(-x,-y);if(ge)isil(g,x,k-.2,1.05,d<0?MRENK[(q.yig.length?q.yig:enIyi(o.s))[0]]?.[0]||'#ffb52e':'#ffcb3d',az?.95:.88+Math.sin(t*2.2+d)*.12);hat(g,'#1b0d14',.045);g.beginPath();g.moveTo(x-.48,k);g.lineTo(x,y);g.lineTo(x+.48,k);g.lineWidth=.04;g.stroke();g.lineCap='round';g.setLineDash([.001,.118]);g.lineWidth=.125;g.stroke();hat(g,'#ffd75e',.062);g.stroke();g.setLineDash([]);g.lineCap='butt';siyah(g);
   if(d<0){const L=q.yig.length?q.yig:enIyi(o.s),hp=q.v&&!q.don&&!az?Math.max(0,Math.sin(t*6))*.05:0;L.forEach((c,i)=>{const n=i<3?0:i<6?1:2,m=i%3;tane(g,c,x+(q.yig.length?[-.28,.06,.3][m]*(1-n*.3)+n*.04:[-.25,.13,-.05][i]),k-(q.yig.length?.06+n*.2+(m==1?.05:0):[.08,.1,.3][i])-(i%2?hp:0),.17,1)});siyah(g)}
   else{if(!q.don)sab2(g,x,k-.04+(az?0:-Math.max(0,sonum(q.a,14,4))*.12),Math.min(1.06,.74+Math.log10(1+o.s.para)*.055));const n=q.don?Math.min(14,(vb<3?12:1)+Math.round(q.al*.7)):3,zj=vb>.17&&vb<.55?Math.sin((vb-.17)/.38*3.14):0;for(let i=0;i<n;i++){const s=i<4?0:i<7?1:i<11?2:3,j=[0,4,7,11][s],m=[4,3,4,3][s],u=x+(i-j-(m-1)/2)*.21+(s>1?.03:0),w=k-.05-s*.12-zj*(.12+(i*7%5)*.09);g.fillStyle='#ffcb3d';hat(g,'#1b0d14',.03);g.beginPath();g.ellipse(u,w,.15,.085,0,0,7);g.fill();g.stroke();g.fillStyle='#fff0a8';daire(g,u-.02,w-.02,.08,.03)}siyah(g)}
   g.save();g.translate(x,k);sab(g,'alK',-.75,-.1,1.5,.6,g=>{g.fillStyle=dik(g,0,.4,'#ffe59a','#eeb034','#b8741a');g.beginPath();g.moveTo(-.55,0);g.bezierCurveTo(-.45,.5,.45,.5,.55,0);g.closePath();g.fill();g.stroke();kapsul(g,-.61,-.05,1.22,.12,.06,'#ffd75e');g.fillStyle='#ffffff90';g.beginPath();g.ellipse(-.32,.17,.13,.035,.5,0,7);g.fill()});g.restore();g.fillStyle='#d8302f';daire(g,x,y,.08);g.beginPath();g.arc(x,y,.08,0,7);g.stroke();g.restore()}
  // kol ve göbek
  g.save();g.translate(0,py);g.rotate(a);sab(g,'alB',-1.4,-.5,2.8,.9,g=>{g.fillStyle=dik(g,-.3,.12,'#ffe59a','#e8a92c');g.beginPath();g.moveTo(-1.19,-.09);g.bezierCurveTo(-.8,-.1,-.5,-.3,0,-.3);g.bezierCurveTo(.5,-.3,.8,-.1,1.19,-.09);g.quadraticCurveTo(1.27,0,1.19,.08);g.bezierCurveTo(.8,.08,.4,.02,0,.02);g.bezierCurveTo(-.4,.02,-.8,.08,-1.19,.08);g.quadraticCurveTo(-1.27,0,-1.19,-.09);g.closePath();g.fill();g.stroke()});g.restore();
  g.fillStyle='#d8302f';daire(g,0,py-.1,.21);g.beginPath();g.arc(0,py-.1,.21,0,7);g.stroke();g.fillStyle='#ffffffb0';daire(g,-.07,py-.18,.06,.04,-.6);
  // ışıltı ve satış sevinci
  if(!az){const u=kesir(t*.33);if(u<.12&&!q.don){g.fillStyle='#fff';yild(g,-X-.18+(Math.floor(t*.33)%3)*.18,py-Y+.8,Math.sin(u/.12*3.14)*.2)}
   if(KS.satis>0){const v=1-KS.satis/.9;g.fillStyle='#ffe27a';g.globalAlpha=1-v;for(let i=0;i<8;i++){const w=i*.785+.3;yild(g,X+Math.cos(w)*(.5+v*.6),py+Y+.75+Math.sin(w)*(.4+v*.5),.15*(1-v*.4))}g.globalAlpha=1}}},
 // dev alet çantası: makine gelince kanatları açılır, aletler fırlar, kepenk kalkar
 garaj(g,t,o,mx,q){
  // iş bitince aletler hoplar, kapıdan ışıltı saçılır
  if(q.kv>0&&KS.kivil<=0&&q.v){q.kb=0;if(!C.az){const x=bnX('garaj')+.5;sac(x,.3,18,['#ffe27a','#fff','#7dffa8'],5,.07,11,6);hale(x-.5,.3,1.7,'#ffe27a')}}q.kv=KS.kivil;q.kb=(q.kb??9)+q.dt;
 const az=C.az,kv=KS.kivil,is=kv>0&&!az?1:0,ac=q.g,fr=q.v?sonum(q.a,13,3.6)+(q.kb<2?sonum(q.kb,15,4)*1.1:0):0,tk=kesir(t/5),vz=!az&&!q.v&&tk<.12?Math.abs(Math.sin(tk/.12*6.28)):0;
  g.save();if(is)g.translate(Math.sin(t*70)*.018,0);
  const alet=(ad,x,a,dip,f,ek=0)=>{g.save();g.translate(x,-1.55+dip*(1-ac)-fr*.28+ek);g.rotate(a);sab(g,ad,-.6,-1.95,1.2,2,f);g.restore()};
  // aletler
  alet('gaA',-.68,-.15+(az?0:Math.sin(t*1.3)*.02)+is*Math.sin(t*24)*.13,.3,g=>{g.fillStyle=dik(g,-1.9,0,'#eef4f8','#b4c0cb');g.beginPath();g.moveTo(-.13,0);g.lineTo(-.11,-1.13);g.bezierCurveTo(-.42,-1.28,-.42,-1.72,-.16,-1.86);g.lineTo(-.13,-1.5);g.lineTo(0,-1.42);g.lineTo(.13,-1.5);g.lineTo(.16,-1.86);g.bezierCurveTo(.42,-1.72,.42,-1.28,.11,-1.13);g.lineTo(.13,0);g.closePath();g.fill();g.stroke();g.fillStyle='#8d9aa8';kutu(g,-.045,-1,.09,.85,.045);g.fill()});
  alet('gaB',-.06,.02,.28,g=>{kapsul(g,-.06,-1.75,.12,.85,.02,'#cfd8e0');g.fillStyle='#cfd8e0';yol(g,[[-.1,-1.88],[.1,-1.88],[.06,-1.7],[-.06,-1.7]]);g.fill();g.stroke();kapsul(g,-.1,-1.02,.2,.14,.03,'#8d9aa8');kapsul(g,-.19,-.92,.38,.95,.13,dik(g,-.92,0,'#ffcf4d','#ef9a1c'));hat(g,'#a5650f',.04);g.beginPath();for(const x of[-.07,.07]){g.moveTo(x,-.78);g.lineTo(x,0)}g.stroke();siyah(g)},is*Math.sin(t*15)**2*.62);
  alet('gaC',.56,.13+vz*.2+(is?.12-Math.abs(Math.sin(t*15))*.55:0),.3,g=>{kapsul(g,-.09,-1.45,.18,1.5,.05,dik(g,-1.4,0,'#d9a465','#a8713f'));g.fillStyle=dik(g,-1.78,-1.36,'#8b97a6','#566270');g.beginPath();g.moveTo(-.46,-1.78);g.lineTo(.2,-1.78);g.quadraticCurveTo(.5,-1.74,.56,-1.42);g.quadraticCurveTo(.36,-1.52,.2,-1.38);g.lineTo(-.46,-1.38);g.closePath();g.fill();g.stroke();kapsul(g,-.54,-1.84,.18,.52,.05,'#a9b4c0');g.fillStyle='#ffffff60';kutu(g,-.3,-1.72,.42,.06,.03);g.fill()});
  // kanatlar: üst kapağın iki yarısı
  for(const d of[-1,1]){g.save();g.translate(d*1.3,-1.68);g.scale(d,1);g.rotate(-(1.02-ac*.5)+fr*.22+(az?0:Math.sin(t*1.2+d)*.012));sab(g,'gaK',-.15,-.35,1.1,.5,g=>{kapsul(g,-.06,-.24,.8,.3,.09,dik(g,-.24,.06,'#ff8a6a','#d8432b'));kapsul(g,.6,-.3,.2,.4,.06,'#ffcb3d');g.fillStyle='#ffffff55';kutu(g,.04,-.19,.56,.05,.02);g.fill()});g.restore()}
  // gövde
  sab(g,'gaG',-1.6,-1.95,3.2,2.05,g=>{g.fillStyle=dik(g,-1.75,0,'#f2603f','#d8432b','#a52d1e');g.beginPath();g.roundRect(-1.34,-1.72,2.68,1.72,.12);g.fill();g.stroke();g.fillStyle='#00000024';g.beginPath();g.roundRect(1.08,-1.6,.24,1.58,[0,0,.1,0]);g.fill();g.fillStyle='#ffffff2c';kutu(g,-1.28,-1.5,.09,1.36,.045);g.fill();
   g.fillStyle='#7a1f14';for(let i=0;i<3;i++)for(const x of[-1.06,1.0])daire(g,x,-1.02+i*.36,.045);
   kapsul(g,-1.45,-1.84,2.9,.27,.08,dik(g,-1.84,-1.57,'#ff9a7c','#ec5d41'));g.fillStyle='#ffffff50';kutu(g,-1.36,-1.8,2.7,.06,.03);g.fill();
   for(const x of[-1.1,1.1]){kapsul(g,x-.17,-1.66,.34,.36,.06,dik(g,-1.66,-1.3,'#ffe08a','#f0ac22'));g.fillStyle='#1b0d14';kutu(g,x-.07,-1.52,.14,.13,.03);g.fill()}});
  // gece ad neon gibi yanar, kapının çevresine ışık taşar
  const ge=gece(o);if(ge){isil(g,0,-1.37,1,'#ffd0a0',az?.65:.6+Math.sin(t*2.1)*.08);isil(g,0,-.4,1.35,'#ffc860',.3+ac*.6)}
  // kapı: içeride lamba ve raf
  g.fillStyle='#2a1620';kutu(g,-.74,-1.1,1.48,1.1,[.14,.14,0,0]);g.fill();g.save();g.clip();
  sab(g,'gaI',-.75,-1.1,1.5,1.1,g=>{const q=g.createRadialGradient(0,-.85,.04,0,-.6,1);q.addColorStop(0,'#fff0b8');q.addColorStop(.45,'#ffb84a');q.addColorStop(1,'#7a3a1e');g.fillStyle=q;g.fillRect(-.75,-1.1,1.5,1.1);g.fillStyle='#5a2c1c';g.fillRect(-.75,-.62,.36,.05);g.fillRect(.4,-.62,.36,.05);for(const[x,w,h,c]of[[-.7,.12,.19,'#2fae9d'],[-.55,.13,.12,'#e2562f'],[.45,.12,.2,'#ffcb3d'],[.6,.11,.14,'#4c8cc4']]){g.fillStyle=c;hat(g,'#5a2c1c',.025);kutu(g,x,-.62-h,w,h,.02);g.fill();g.stroke()}g.fillStyle='#4a2418';daire(g,.58,-.14,.14);g.fillStyle='#b8692e';daire(g,.58,-.14,.06);g.fillStyle='#fffbe0';daire(g,0,-.94,.09);g.fillRect(-.012,-1.1,.024,.12)});
  // çalışırken içeride kaynak ışığı çakar
  if(is){g.fillStyle='#eafcff';g.globalAlpha=.22+.2*Math.sin(t*17);g.fillRect(-.76,-1.1,1.52,1.1);g.globalAlpha=1}
  const kp=(1-ac)*1.02+ac*.1-Math.max(0,fr)*.06;g.translate(0,-1.1);for(let i=0,n=5;i<n;i++){const h=.215,y=kp-(i+1)*h;if(y<-h)break;g.fillStyle=i?'#9aa6b3':'#ffcb3d';g.fillRect(-.76,y,1.52,h);g.fillStyle=i?'#c9d3dc':'#ffe9a0';g.fillRect(-.76,y,1.52,.05);g.fillStyle=ac>.03?'#ffd36a':'#1b0d14';g.fillRect(-.76,y+h-.022,1.52,.03);if(!i)g.fillStyle='#1b0d14';if(!i)for(let j=0;j<6;j++){yol(g,[[-.7+j*.27,y+.05],[-.58+j*.27,y+.05],[-.66+j*.27,y+h-.02],[-.78+j*.27,y+h-.02]]);g.fill()}}g.restore();siyah(g);kutu(g,-.74,-1.1,1.48,1.1,[.14,.14,0,0]);g.stroke();
  sab(g,'gaL'+ge,-.8,-1.7,1.6,.65,g=>tabela(g,'Garaj',0,-1.37,.4,ge?'#ffe9a0':'#fff'));
  // açık kapıdan yere vuran ışık
  if(ac>.02){g.globalAlpha=ac*(az?.6:.6+Math.sin(t*2.3)*.06);g.fillStyle=is?dik(g,.03,.36,'#dff6ff','#dff6ff00'):dik(g,.03,.36,'#ffd98a','#ffd98a00');yol(g,[[-.72,.03],[.72,.03],[1.15,.34],[-1.15,.34]]);g.fill();g.globalAlpha=1}
  // sıradaki parça alınabiliyorsa kilitler yeşil yanar
  q.ye=(q.ye||0)+((q.yt?1:0)-(q.ye||0))*Math.min(1,q.dt*6);if(q.ye>.02){for(const x of[-1.1,1.1]){g.save();g.translate(x,-1.455);g.globalAlpha=q.ye*(az?.8:.7+Math.sin(t*4.5)*.3);sab(g,'gaY',-.6,-.6,1.2,1.2,g=>{const r=g.createRadialGradient(0,0,.05,0,0,.55);r.addColorStop(0,'#8dffb4');r.addColorStop(.4,'#4dff8c70');r.addColorStop(1,'#4dff8c00');g.fillStyle=r;g.fillRect(-.6,-.6,1.2,1.2)});g.globalAlpha=q.ye;g.fillStyle='#21d468';hat(g,'#1b0d14',.03);kutu(g,-.09,-.085,.18,.17,.04);g.fill();g.stroke();g.fillStyle='#eafff0';kutu(g,-.055,-.055,.06,.05,.02);g.fill();siyah(g);g.restore()}g.globalAlpha=1}
  // malzeme askısı: yalnız parça malzeme isterken görünür; eksik olanın yeri gölge, gelen yerine asılır
  if((q.mb=(q.mb||0)-q.dt)<=0){q.mb=.3;const m=o.sirada?.m;q.yt=o.sirada&&o.s.para>=(o.sirada.f||0)&&(!m||m.every(([k,n,v])=>v>=n));q.ml=m?m.flatMap(([k,n,v])=>Array.from({length:n},(_,i)=>[k,i<v])):null}
  if(q.ml){const L=q.ml,n=L.length,a=Math.min(.5,2.6/n),w=n*a+.16,tam=L.every(e=>e[1]);g.save();g.translate(0,-2.12-Math.max(0,fr)*.12);
   sab(g,'gaM'+n+tam,-1.6,-.5,3.2,1,g=>{for(const e of[-1,1])kapsul(g,e*w*.36-.05,.1,.1,.34,.02,'#8d9aa8');kapsul(g,-w/2,-.31,w,.6,.09,dik(g,-.31,.29,tam?'#fff3c4':'#e2b478',tam?'#ffd257':'#bd8348'));g.fillStyle='#00000026';for(let i=0;i<n;i++)daire(g,(i-(n-1)/2)*a,-.24,.022)});
   L.forEach(([k,v],i)=>{const x=(i-(n-1)/2)*a,z=a*.92,h=v&&!az?(tam?Math.max(0,Math.sin(t*5-i*.7))*.07:0)+Math.max(0,sonum(q.a-.1-i*.05,14,5))*.12:0;g.save();g.translate(x,.02-h);g.rotate(v&&!az?Math.sin(t*1.6+i)*.04:0);sab(g,'gm'+k+v+n,-.3,-.3,.6,.6,g=>{g.translate(-z/2,-z/2);g.scale(z,z);malCiz(g,k);if(!v){g.globalCompositeOperation='source-atop';g.fillStyle='#8a5a34';g.fillRect(-1,-1,3,3)}});g.restore()});
   if(tam&&!az){const u=kesir(t*.7);g.fillStyle='#fff';yild(g,(Math.floor(t*.7)*37%7/6-.5)*w*.9,-.2,Math.sin(u*3.14)*.16)}g.restore();siyah(g)}
  g.restore();
  if(is)for(let i=0;i<2;i++)parca(o.px+.5+(Math.random()-.5)*.8,o.py+.4,(Math.random()-.5)*7,-3-Math.random()*4,.5,.06,Math.random()<.5?'#ffe27a':'#fff',14)},
 // sakız makinesi: topların içinde raftaki eşyalar durur, kol dönünce biri aşağı düşer
 market(g,t,o,mx,q){const az=C.az,cv=KS.cevir;
  // alışın saati: kol üç kez tıklar, top hazneden fırlar, seker ve makineye yuvarlanır
  if(cv>(q.cv||0)){q.tp=0;q.tk=0;q.yon=o.px-bnX('market')>.05?-1:1}q.cv=cv;q.tp=(q.tp??9)+q.dt;const tp=az?9:q.tp,w=Math.min(1,tp/.95),don=tp<.95,V=Object.keys(RAF).filter(k=>o.esyaVar(k));
  // hangi eşyanın alındığı adetten anlaşılır
  const S=Object.keys(ESYA).map(k=>o.s.esya[k]||0);if(q.es)S.forEach((n,i)=>{if(n>q.es[i])q.top=Object.keys(ESYA)[i]});q.es=S;
  const sl=don?Math.sin(t*46)*.02*(1-w):0,fr=q.v?sonum(q.a,13,3.4):0;
  sab(g,'maA',-1.35,-1.4,2.7,1.5,g=>{kapsul(g,-1.18,-.2,2.36,.2,.07,'#7c1f55');g.fillStyle=dik(g,-1.2,-.15,'#ff86bd','#e2508f','#b03370');g.beginPath();g.moveTo(-.9,-1.2);g.lineTo(.9,-1.2);g.quadraticCurveTo(.94,-.6,1.08,-.18);g.lineTo(-1.08,-.18);g.quadraticCurveTo(-.94,-.6,-.9,-1.2);g.closePath();g.fill();g.stroke();g.fillStyle='#ffffff45';g.beginPath();g.moveTo(-.8,-.95);g.quadraticCurveTo(-.82,-.55,-.95,-.26);g.lineTo(-.82,-.26);g.quadraticCurveTo(-.7,-.55,-.69,-.95);g.fill();g.fillStyle='#00000020';g.beginPath();g.moveTo(.72,-1);g.quadraticCurveTo(.76,-.5,.88,-.2);g.lineTo(1.05,-.2);g.quadraticCurveTo(.92,-.6,.88,-1);g.fill();
   kapsul(g,-.42,-.72,.62,.56,.13,'#fff0d6');kapsul(g,-.33,-.62,.44,.42,.1,'#2a1430');kapsul(g,-.72,-.74,.2,.4,.06,dik(g,-.74,-.34,'#ffe08a','#e0a02c'));g.fillStyle='#1b0d14';kutu(g,-.645,-.67,.05,.22,.025);g.fill();daire(g,-.62,-.4,.022)});
  // karşılarken haznenin içi aydınlanır, sonra düşen top
  if(q.g>.02){g.globalAlpha=q.g*(az?.8:.75+Math.sin(t*4)*.15);sab(g,'maH',-.5,-.8,.8,.8,g=>{g.fillStyle=dik(g,-.6,-.2,'#a8501c','#ffb02e','#ffe58a');kutu(g,-.305,-.595,.39,.37,.08);g.fill()});g.globalAlpha=1}
  if(tp>.55&&tp<.74){const u=(tp-.55)/.19;maTop(g,q.top||'yedek',-.11,-.66+u*u*.27,.19,u*3)}
  {const s_=tp>=.7&&tp<2.2?Math.min(1,(tp-.7)/.06)*Math.exp(-Math.max(0,tp-.8)*3.2)*Math.abs(Math.cos((tp-.76)*11)):Math.max(0,fr)*.35,h=.4*(1-s_*.8);g.save();g.translate(-.11,-.6);g.fillStyle='#bfe9f7'+(q.g>.5?'2e':'70');kutu(g,-.2,0,.4,h,.07);g.fill();hat(g,'#1b0d14',.035);g.stroke();g.fillStyle='#ffffffb0';kutu(g,-.15,.05,.05,h*.55,.02);g.fill();g.restore();siyah(g)}
  // jeton: makineden deliğe uçar
  if(tp<.26){const u=tp/.26,a_=o.px-bnX('market'),x=a_+(-.62-a_)*u*u,y=-.7+.14*u-Math.sin(u*3.14)*.85;g.save();g.translate(x,y);g.scale(u>.85?.35:Math.max(.45,Math.abs(Math.cos(u*7))),1);g.fillStyle='#ffcb3d';daire(g,0,0,.16);g.beginPath();g.arc(0,0,.16,0,7);g.stroke();g.fillStyle='#fff0a8';daire(g,-.02,-.02,.08);g.restore()}else if(tp<.4){g.fillStyle='#fff';yild(g,-.62,-.56,.34*(1-(tp-.26)/.14))}
  // çevrilen kol
  g.save();g.translate(.6,-.6);sab(g,'maK',-.35,-.35,.7,.7,g=>{g.fillStyle='#fff0d6';daire(g,0,0,.27);g.beginPath();g.arc(0,0,.27,0,7);g.stroke();g.fillStyle='#c98a5a';for(let i=0;i<9;i++)daire(g,Math.cos(i*.698)*.205,Math.sin(i*.698)*.205,.02)});const tz=tp<.24?9:(tp-.24)*1.55,kn=Math.min(3,Math.floor(tz/.2)),ku=tz<.6?tz/.2-kn:1,kd=tz<.8?2.094*(kn+(tz<.6?1-(1-Math.min(1,ku*1.7))**3:0))+(tz>=.6?sonum(tz-.6,30,9)*.3:0):fr*.7,kb=tz<.6?1+Math.max(0,1-ku*2)*.16:1;if(tz<.7&&q.tk<=kn&&q.tk<3){q.tk=kn+1;Ses.nota(300+kn*90,.06,.1,'square',0,.7);Ses.hisir(.05,.3,1500+kn*400,0,0,'bandpass')}g.scale(kb,kb);g.rotate(kd-.5);kapsul(g,-.27,-.075,.54,.15,.07,'#ffcb3d');g.fillStyle='#d8302f';daire(g,0,0,.07);g.beginPath();g.arc(0,0,.07,0,7);g.stroke();g.restore();
  // cam küre ve toplar
  g.save();g.translate(sl,0);sab(g,'maC',-1.2,-3.7,2.4,2.4,g=>{g.fillStyle=dik(g,-3.5,-1.4,'#e9f8ff','#a9d8ec');daire(g,0,-2.45,1.08)});
  g.save();g.beginPath();g.arc(0,-2.45,1.06,0,7);g.clip();const hop=q.g*(1-Math.min(1,q.a/1.6));TOPLAR.forEach(([x,y],i)=>{let X_=x,Y_=y;if(don){const s=Math.sin(Math.min(1,w*1.15)*3.14),a=i*2.4+t*9,r=.35+(i%4)*.17;X_=x+(Math.cos(a)*r-x)*s;Y_=y+(-2.45+Math.sin(a)*r-y)*s}else if(!az){const u=kesir(t*.23+i*.37);if(u<.07)Y_-=Math.sin(u/.07*3.14)*.1;Y_-=hop*Math.abs(Math.sin(t*9+i*1.9))*.34}const k=V.length?V[i%(V.length+1)]:0;maTop(g,k,X_,Y_,.27,don?t*6+i:(i%5-2)*.14,i)});g.restore();
  sab(g,'maP',-1.25,-3.75,2.5,2.5,g=>{g.beginPath();g.arc(0,-2.45,1.08,0,7);g.stroke();g.lineCap='round';hat(g,'#ffffffc8',.1);g.beginPath();g.arc(0,-2.45,.9,3.4,4.3);g.stroke();g.beginPath();g.arc(0,-2.45,.9,4.52,4.62);g.stroke();hat(g,'#ffffff60',.06);g.beginPath();g.arc(0,-2.45,.92,.2,.8);g.stroke()});g.restore();
  // kapak: karşılarken açılıp selam verir
  g.save();g.translate(-.5+sl,-3.42-Math.max(0,fr)*.1);g.rotate(-Math.max(0,q.g*(1-Math.min(1,q.a/.9)))*.5-(don?Math.abs(Math.sin(t*20))*.12:0));g.translate(.5,0);sab(g,'maT',-.8,-.55,1.6,.8,g=>{g.fillStyle=dik(g,-.34,.05,'#ff9ccb','#d9468a');g.beginPath();g.moveTo(-.5,0);g.bezierCurveTo(-.45,-.42,.45,-.42,.5,0);g.closePath();g.fill();g.stroke();kapsul(g,-.62,-.06,1.24,.2,.08,'#fff0d6');g.fillStyle='#ffcb3d';daire(g,0,-.36,.12);g.beginPath();g.arc(0,-.36,.12,0,7);g.stroke();g.fillStyle='#ffffff90';daire(g,-.22,-.2,.08,.04,-.5)});g.restore();
  // çizgili tente ve ad
  sab(g,'maL',-1.35,-1.75,2.7,1.1,g=>{for(let i=0;i<7;i++){const x=-1.12+i*.32;g.fillStyle=i%2?'#fff0d6':'#e2508f';g.beginPath();g.moveTo(x,-1.24);g.lineTo(x+.32,-1.24);g.lineTo(x+.32,-1.02);g.arc(x+.16,-1.02,.16,0,3.14);g.closePath();g.fill();g.stroke()}kapsul(g,-1.2,-1.62,2.4,.5,.13,dik(g,-1.62,-1.12,'#fff6e2','#f3d3a4'));tabela(g,'Market',0,-1.355,.43,'#ff86bd')});
  // top dışarıda: fırlar, iki kez seker, geri yuvarlanıp makineye girer
  if(tp>=.74&&tp<1.95){const d=q.yon,hx=o.px-bnX('market')+d*.25,x1=-.11+d*1.05,x2=x1+d*.3;let x,y=-.2,e=0;if(tp<1.06){const u=(tp-.74)/.32;x=-.11+(x1+.11)*u;y=-.39+.19*u-Math.sin(u*3.14)*.55}else if(tp<1.3){const u=(tp-1.06)/.24;x=x1+(x2-x1)*u;y-=Math.sin(u*3.14)*.24;e=Math.max(0,1-u*5)}else{const u=Math.min(1,(tp-1.3)/.6);x=x2+(hx-x2)*u*u;e=Math.max(0,.5-u*4)}
   const c=tp<1.06?1:tp<1.3?2:3;if(q.sk!=c){q.sk=c;Ses.nota([660,520,390][c-1],.09,.16,'triangle',0,1.4);if(c>1)toz(bnX('market')+.5+(c>2?x2:x1),.95,3,.5)}
   g.fillStyle='#00000030';daire(g,x,-.01,.2+(y+.2)*.15,.04);g.save();g.translate(x,y+e*.05);g.scale(1+e*.22,1-e*.22);maTop(g,q.top||'yedek',0,0,.21,(x+.11)/.21);g.restore();q.pat=0}
  else if(tp>=1.95&&tp<2.4&&!q.pat){q.pat=1;q.sk=0;const X=o.px+.5;sac(X,.55,14,['#ffcb3d','#ff86bd','#7fe0cd','#fff'],4,.07,10,6);hale(X-.5,.1,1.1,'#ffe27a');Ses.nota(784,.12,.14,'triangle');Ses.nota(1175,.25,.12,'triangle',.07)}
  if(!az&&!q.v){const u=kesir(t*.21);if(u<.08){g.fillStyle='#fff';yild(g,.62,-3.02,Math.sin(u/.08*3.14)*.22)}}}});
const TOPLAR=[[-.62,-1.72],[-.2,-1.56],[.24,-1.57],[.66,-1.75],[-.86,-2.12],[-.42,-2.02],[.03,-1.98],[.47,-2.06],[.88,-2.16],[-.62,-2.5],[-.18,-2.42],[.27,-2.45],[.7,-2.56]],TR=['#ff8a6a','#ffd23d','#7fe0cd','#b99bff','#8dd0ff'];
const maTop=(g,k,x,y,r,a,i=1)=>{g.save();g.translate(x,y);g.rotate(a);sab(g,'mt'+(k||'')+(k?0:i%5)+Math.round(r*100),-.35,-.35,.7,.7,g=>{g.fillStyle=TR[(k?Object.keys(RAF).indexOf(k)+1:i)%5];daire(g,0,0,r);hat(g,'#1b0d14',.04);g.beginPath();g.arc(0,0,r,0,7);g.stroke();if(k){g.fillStyle='#ffffff90';daire(g,0,0,r*.8);const z=r*1.36;g.translate(-z/2,-z/2);g.scale(z,z);g.lineWidth=.06;PSIM[k](g)}else{g.fillStyle='#ffffff90';daire(g,-r*.35,-r*.4,r*.24,r*.15,-.6)}});g.restore()};
// oyuncunun bulduğu en değerli üç maden
const enIyi=s=>[...HAM].filter(c=>s.say['m_'+c]).reverse().concat(['b','a','a']).slice(0,3);
const sab2=(g,x,y,b)=>{g.save();g.translate(x,y);g.scale(b,b);sab(g,'alP',-.5,-.75,1,.85,g=>{g.fillStyle=dik(g,-.45,0,'#a45cc4','#6b3480');g.beginPath();g.moveTo(-.09,-.44);g.bezierCurveTo(-.46,-.3,-.4,0,-.2,0);g.lineTo(.2,0);g.bezierCurveTo(.4,0,.46,-.3,.09,-.44);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(-.07,-.46);g.lineTo(-.17,-.62);g.lineTo(0,-.56);g.lineTo(.17,-.62);g.lineTo(.07,-.46);g.closePath();g.fill();g.stroke();kapsul(g,-.12,-.49,.24,.09,.04,'#ffcb3d');g.fillStyle='#ffcb3d';daire(g,0,-.2,.1);hat(g,'#1b0d14',.03);g.beginPath();g.arc(0,-.2,.1,0,7);g.stroke();g.fillStyle='#ffffff50';daire(g,-.2,-.26,.05,.09,.4)});g.restore()};
const DMG=[[.5,-2.55],[1.21,-2.6],[.86,-2.22],[.48,-1.89],[1.24,-1.91]];
const damga=(g,i)=>{const c=['#d8302f','#1f6fb0','#1f8f5a','#8a3fae','#d9731a'][i];hat(g,c,.065);if(i%2)kutu(g,-.27,-.23,.54,.46,.1);else{g.beginPath();g.arc(0,0,.27,0,7)}g.stroke();g.fillStyle=c;if(!i){hat(g,c,.1);g.lineCap='round';g.beginPath();g.moveTo(-.13,.01);g.lineTo(-.03,.12);g.lineTo(.15,-.11);g.stroke()}else if(i==1)yild(g,0,0,.2);else if(i==2){yol(g,[[0,-.18],[.17,-.04],[.1,.15],[-.1,.15],[-.17,-.04]]);g.fill()}else if(i==3){g.beginPath();g.moveTo(0,.16);g.bezierCurveTo(-.32,-.06,-.14,-.24,0,-.09);g.bezierCurveTo(.14,-.24,.32,-.06,0,.16);g.fill()}else{yol(g,[[-.16,-.13],[.16,-.13],[0,.19]]);g.fill();hat(g,'#fff2d6',.035);g.beginPath();g.moveTo(-.14,-.02);g.lineTo(.14,-.06);g.moveTo(-.09,.08);g.lineTo(.09,.04);g.stroke()}};
const sayfa=(g,d,k)=>{g.beginPath();g.moveTo(0,-2.76+k);g.quadraticCurveTo(d*.8,-3.24+k,d*1.54,-2.94+k*.4);g.lineTo(d*(1.6+k*.4),-1.62+k);g.quadraticCurveTo(d*.8,-1.86+k,0,-1.5+k*.8);g.closePath()};
const tuy=g=>{g.fillStyle='#fff6df';g.beginPath();g.moveTo(0,-.24);g.lineTo(-.2,-.38);g.lineTo(-.14,-.46);g.lineTo(-.29,-.6);g.lineTo(-.2,-.68);g.bezierCurveTo(-.36,-.95,-.24,-1.25,-.36,-1.42);g.bezierCurveTo(.1,-1.3,.34,-.75,.17,-.42);g.lineTo(.1,-.46);g.closePath();g.fill();g.stroke();
 g.fillStyle='#ff8a6a';g.beginPath();g.moveTo(-.27,-1.06);g.quadraticCurveTo(-.27,-1.25,-.36,-1.42);g.bezierCurveTo(-.1,-1.34,.08,-1.16,.17,-.94);g.quadraticCurveTo(-.04,-1.14,-.27,-1.06);g.fill();g.stroke();g.beginPath();g.moveTo(0,.02);g.quadraticCurveTo(.06,-.6,-.16,-1.12);g.stroke()};
const muhurCiz=g=>{kapsul(g,-.44,-.18,.88,.18,.05,'#d8302f');kapsul(g,-.38,-.38,.76,.24,.08,dik(g,-.38,-.14,'#ffd98a','#d08a35'));g.fillStyle=dik(g,-.98,-.36,'#ffd98a','#d08a35','#a0601c');g.beginPath();g.moveTo(-.15,-.36);g.quadraticCurveTo(-.06,-.54,-.19,-.68);g.bezierCurveTo(-.4,-1.08,.4,-1.08,.19,-.68);g.quadraticCurveTo(.06,-.54,.15,-.36);g.closePath();g.fill();g.stroke();g.fillStyle='#ffffffa0';daire(g,-.1,-.82,.06,.04,-.6)};
// ---- kurulmayı bekleyen arsa: örtünün altından ne çıkacağı belli belirsiz seçilir
const ORTU={market:[[-1.2,-1.2],[-1.0,-1.55],[-1.28,-2.4],[-.85,-3.25],[0,-3.5],[.85,-3.25],[1.28,-2.4],[1.0,-1.55],[1.2,-1.2]],kaynak:[[-1.46,-1.5],[-1.5,-2.5],[-.5,-2.45],[.42,-2.45],[.56,-2.5],[.56,-3.5],[.62,-3.62],[1.14,-3.62],[1.2,-3.5],[1.2,-2.5],[1.42,-2.3],[1.46,-1.5]],koy:[[-1.4,-1.6],[-1.5,-3.1],[-1.05,-3.1],[-.6,-2.5],[0,-3.3],[.6,-2.5],[1.05,-3.1],[1.5,-3.1],[1.4,-1.6]]};
function ortuCiz(g,k,t,ac){const P=ORTU[k],az=C.az,sl=(i,h)=>az?0:Math.sin(t*1.7+i*1.3)*.035*h;
 // örtünün aralığından sızan ışık
 if(ac>.02){const e=1.6-ac*.35;g.globalAlpha=Math.min(1,ac*3);g.fillStyle=dik(g,-.8,-.05,'#ffb02e','#ffdf7a','#fff6d4');g.beginPath();g.moveTo(-.1,-.02);g.lineTo(e+.06,-.02);g.quadraticCurveTo(e+.02,-.5,e-.06,-.86*ac-.1);g.lineTo(.4,-.3);g.closePath();g.fill();g.stroke();g.globalAlpha=1}
 const yo=()=>{g.beginPath();g.moveTo(-1.6+sl(0,1),-.12);g.quadraticCurveTo(-1.42,-.7,P[0][0],P[0][1]);for(let i=1;i<P.length-1;i++){const[x,y]=P[i],[u,v]=P[i+1],e=i==P.length-2?1:.5;g.quadraticCurveTo(x+sl(i,.5),y,x+(u-x)*e,y+(v-y)*e)}
  const n=8,e=1.6-ac*.35,h=ac*.75;g.quadraticCurveTo(1.44,-.7,e+sl(9,1),-.12-h);for(let i=n-1;i>=0;i--){const x=-1.6+(e+1.6)*i/n,q=Math.max(0,(i/n-.55)/.45)**1.6*h;g.quadraticCurveTo(x+(e+1.6)/n/2,-.02-q-ac*.02,x+sl(i,.6),-.13-q)}g.closePath()};
 yo();g.fillStyle='#d8b98a';g.fill();g.save();g.clip();g.fillStyle='#00000018';yol(g,[[.75,-4],[1.7,-4],[1.7,.1],[1.05,.1]]);g.fill();g.fillStyle='#ffffff38';yol(g,[[-1.3,-4],[-.62,-4],[-1.12,.1],[-1.7,.1]]);g.fill();
  hat(g,'#a07c4c',.05);g.lineCap='round';g.beginPath();for(const[x,y,u,v]of[[-.62,-2.3,-.95,-.5],[.7,-2.2,1.05,-.6],[.2,-2.7,.35,-1.9],[-.2,-.75,-.3,-.25],[.45,-.8,.6,-.35]]){g.moveTo(x,y);g.quadraticCurveTo((x+u)/2+.1,(y+v)/2,u,v)}g.stroke();g.lineCap='butt';
  // yama
  g.save();g.translate(-.92,-.62);g.rotate(-.12);g.fillStyle='#c98a5a';g.fillRect(-.2,-.17,.4,.34);hat(g,'#fff0d6',.03);g.setLineDash([.07,.05]);g.strokeRect(-.17,-.14,.34,.28);g.setLineDash([]);g.restore();g.restore();siyah(g);yo();g.stroke()}
const kazik=(g,x)=>{kapsul(g,x-.07,-.72,.14,.76,.03,'#a8713f');g.fillStyle='#e94f2e';g.fillRect(x-.045,-.66,.09,.12)};
function arsaCiz(g,a,t=0,o,q={g:0,a:99}){const az=C.az,k=a.k;
 g.fillStyle='#8a5a34';g.beginPath();g.ellipse(0,.02,1.75,.16,0,3.14,6.28);g.fill();
 ortuCiz(g,k,t,q.g);
 if(q.g>.05&&!az){g.fillStyle='#fff6cf';for(let i=0;i<4;i++){const u=kesir(t*.6+i/4);g.globalAlpha=q.g*Math.sin(u*3.14);yild(g,1.05+Math.sin(i*2.1)*.25,-.25-u*.85,.1)}g.globalAlpha=1}
 // kazıklar ve bayraklı ip
 kazik(g,-1.72);kazik(g,1.72);const ip=az?0:Math.sin(t*1.9)*.03;hat(g,'#1b0d14',.035);g.beginPath();g.moveTo(-1.72,-.6);g.quadraticCurveTo(0,-.12+ip,1.72,-.6);g.stroke();for(let i=1;i<10;i++){const u=i/10,x=-1.72+3.44*u,y=-.6*(1-u)*(1-u)+2*u*(1-u)*(-.12+ip)-.6*u*u,w=az?0:Math.sin(t*3+i)*.03;g.fillStyle=['#e94f2e','#ffcb3d','#2fae72'][i%3];yol(g,[[x-.1,y],[x+.1,y],[x+w,y+.2]]);g.fill();hat(g,'#1b0d14',.025);g.stroke()}siyah(g);
 // ad ve fiyat levhası
 const yt=o&&o.s.para>=a.f;g.save();g.translate(0,-2.12);g.rotate(az?0:Math.sin(t*1.3)*.02+sonum(q.a,13,3)*.08);sab(g,'ar'+k,-1.2,-.4,2.4,1.5,g=>{const e=k=='kaynak'?.97:.86;hat(g,'#1b0d14',.04);g.beginPath();g.moveTo(-.5,.2);g.lineTo(-.5,.45);g.moveTo(.5,.2);g.lineTo(.5,.45);g.stroke();siyah(g);kapsul(g,-e,-.3,2*e,.58,.08,dik(g,-.3,.28,'#d9a465','#b27a42'));hat(g,'#8a5a34',.03);g.beginPath();g.moveTo(-e+.1,-.1);g.lineTo(-e+.35,-.1);g.moveTo(e-.32,.12);g.lineTo(e-.1,.12);g.stroke();siyah(g);g.fillStyle='#5a3a22';daire(g,-e+.1,-.2,.035);daire(g,e-.1,-.2,.035);tabela(g,a.ad,0,0,k=='market'?.42:.37,'#fff6df')});
 g.translate(0,.66);const zp=yt&&!az?Math.max(0,Math.sin(t*3.2))*.05:0;g.translate(0,-zp);sab(g,'af'+k+(yt?1:0),-1,-.35,2,.7,g=>{const m=tl(a.f);g.font="800 .34px 'Nunito',sans-serif";const w=g.measureText(m).width,e=(w+.62)/2;kapsul(g,-e,-.22,2*e,.46,.23,yt?'#2fae72':'#fff0d6');g.fillStyle='#ffcb3d';daire(g,-e+.25,.01,.14);hat(g,'#8a4f0c',.035);g.beginPath();g.arc(-e+.25,.01,.14,0,7);g.stroke();g.fillStyle=yt?'#fff':'#2c1520';g.textAlign='left';g.textBaseline='middle';g.fillText(m,-e+.45,.025)});g.restore()}
// yeni köy yapısının küçük resmi
function iskeleCiz(g){for(const x of[-.95,.8])kapsul(g,x,-1.7,.15,1.7,.03,'#a8713f');for(const y of[-1.6,-.85])kapsul(g,-1.1,y,2.2,.14,.03,'#c08a50');g.beginPath();g.moveTo(-.85,-.1);g.lineTo(.85,-.75);g.stroke();for(const[x,y]of[[-.5,0],[.05,0],[-.22,-.28]])kapsul(g,x,y-.28,.52,.27,.04,'#b5422e');tabela(g,'Meydan',0,-2.05,.4,'#ffe59a')}
// ---- kurulma sahnesi: binanın hazır resmi parçalara bölünür, parçalar sırayla düşüp yerine oturur
// vuruşlar Ses.kur'un çekiç ritmine, sevinç ezgisine bağlıdır; örtü uçarken ses beklenir
const KUR_S=2.9,VUR=[.62,.84,1.06,1.17,1.39],EZGI=[0,.11,.22,.36,.5,.61,.74].map(b=>b+1.64),KUR_B={market:'market',kaynak:'isle',koy:'koy'};
// parça: [x0,y0,x1,y1, nereden dx,dy, ne zaman]. Market kendi biçiminden, ötekiler boydan bölünür
const KESIK={market:[[-1.4,-.86,1.4,.1,0,2.2],[-1.4,-1.64,1.4,-.86,-5,0],[-1.4,-3.36,1.4,-1.64,0,-5],[-1.4,-4.6,1.4,-3.36,0,-5]]};
function kurHazir(K,k){const z=C.B*C.d;if(K.res&&K.z==z)return;K.z=z;const c=document.createElement('canvas'),w=4.6,h=5;c.width=Math.ceil(w*z);c.height=Math.ceil(h*z);const g=c.getContext('2d',{willReadFrequently:true});g.translate(Math.round(w/2*z),Math.round(4.75*z));g.scale(z,z);g.lineJoin='round';siyah(g);BCIZ[k](g,10,oy,-.42,{g:0,a:99,dt:0,v:0,t:10});
 K.res=c;K.par=K.par||KESIK[k]||kurBol(g,c,z);
 // her parçanın kesik kenarına koyu çizgi çekilir ki havada da bitmiş dursun
 K.pc=K.par.map(([x0,y0,x1,y1])=>{const a=Math.max(0,Math.round((x0+2.3)*z)),b=Math.max(0,Math.round((y0+4.75)*z)),e=Math.min(c.width,Math.round((x1+2.3)*z)),f=Math.min(c.height,Math.round((y1+4.75)*z)),n=document.createElement('canvas'),q=.05*z;n.width=e-a;n.height=f-b;const h=n.getContext('2d');h.drawImage(c,-a,-b);h.globalCompositeOperation='source-atop';h.fillStyle='#1b0d14';if(y0>-4)h.fillRect(0,0,n.width,q);if(y1<0)h.fillRect(0,n.height-q,n.width,q);if(!x0)h.fillRect(0,0,q,n.height);if(!x1)h.fillRect(n.width-q,0,q,n.height);return{c:n,x:a/z-2.3,y:b/z-4.75}})}
function kurBol(g,c,z){const D=g.getImageData(0,0,c.width,c.height).data;let y0=0;for(;y0<c.height;y0++){let v=0;for(let x=0;x<c.width;x+=2)if(D[(y0*c.width+x)*4+3]>90)v++;if(v>3)break}const T=y0/z-4.75,a=T*.36,b=T*.7;return[[-2.3,a,2.3,.2,0,2.2],[-2.3,b,0,a,-5,0],[0,b,2.3,a,5,0],[-2.3,-4.75,2.3,b,0,-5]]}
const toz=(x,y,n,e=1)=>{if(!C.az)for(let i=0;i<n;i++){const s=i%2?1:-1;parca(x+s*Math.random()*.6*e,y,s*(1+Math.random()*2.4)*e,-.5-Math.random()*.9,.45+Math.random()*.35,.16,i%3?'#e8cfa8':'#fff3dc',-1,2)}};
function kurulusCiz(g,k,o,t,q,b){const K=KS.kurulus,YEN=YENI[k],az=C.az,T=az?.45:KUR_S,u=K.t+=q.dt,X=b.x+.5;K.ol=K.ol||{};const bir=(ad,z,f)=>{if(u>=z&&!K.ol[ad]){K.ol[ad]=1;if(!az)f()}};
 if(u>=T){KS.kurulus=null;KS.yeni=k;K.son?.();BCIZ[k](g,t,o,0,q);return}
 if(!K.ses){K.ses=1;if(az)Ses.kur()}
 if(az){g.globalAlpha=1-u/T;ortuCiz(g,K.k,t,0);g.globalAlpha=u/T;BCIZ[k](g,t,o,0,q);g.globalAlpha=1;return}
 kurHazir(K,k);const z=K.z,W=K.res.width,P=K.par,sonP=VUR[3];
 bir('ac',.02,()=>{Ses.hisir(.28,.22,1200,0,4200,'bandpass');toz(X,.95,8)});bir('kur',VUR[0]-.02,()=>Ses.kur());
 // son vuruşta bina ezilir, ezginin her notasında zıplar
 const c2=VUR[4],no=EZGI.filter(b=>b<=u),vr=u-c2,nz=no.length?u-no[no.length-1]:9,ez=vr>0?Math.max(0,1-vr*5)*.1*Math.cos(vr*22)+(nz<.16?Math.sin(nz/.16*3.14)*-(no.length==7?.07:.035):0):0;
 g.save();g.scale(1+ez*.7,1-ez);
 if(u>sonP+.12)g.drawImage(K.res,-2.3,-4.75,W/z,K.res.height/z);else P.forEach(([x0,y0,x1,y1,dx,dy],i)=>{const b0=VUR[i]-.2,v=(u-b0)/.2;if(v<0)return;const w=Math.min(1,v),p=dx?1-(1-(1-w))*(1-(1-w)):0,uz=dy>0?(1-w)*(1-w):1-w*w,a=u-VUR[i],e=a>0?Math.exp(-a*9)*Math.cos(a*24)*.16:0;
  bir('p'+i,VUR[i],()=>{C.sars=Math.max(C.sars,.3);toz(X+(x0+x1)/2,1+Math.max(y0,y1),i?6:12,i?.7:1.3)});
  g.save();g.translate((x0+x1)/2+(dx?dx*(1-w)*(1-w):0),Math.min(.1,y1)+(dy?dy*uz:0));if(v<1&&!(dy>0))g.rotate((dx?-Math.sign(dx)*.3:.16*(i%2?1:-1))*(1-w));g.scale(1+e*.6,1-e);g.beginPath();if(dy>0)g.rect(-9,-9,18,9.02);else g.rect(-9,-9,18,18);if(dy>0&&v<1){g.restore();g.save();g.beginPath();g.rect(-9,-9,18,9);g.clip();g.translate((x0+x1)/2,Math.min(.1,y1)+dy*uz)}
  const N=K.pc[i];g.drawImage(N.c,N.x-(x0+x1)/2,N.y-Math.min(.1,y1),N.c.width/z,N.c.height/z);g.restore()});
 // çakılan müjde levhası
 if(u>sonP-.02){const v=Math.min(1,(u-sonP+.02)/.2);yeniLev(g,YEN,-6*(1-v*v),v<1?.5*(1-v):u<c2?.22:sonum(u-c2,20,5)*.12,t)}
 g.restore();
 // çekiç son vuruşta levhayı çakar
 if(u>c2-.42&&u<c2+.3){const h=(c2-u)/.42,f=u<c2?h>.35?(1-h)/.65*-.25+1.1:h/.35*.85:0,cik=Math.max(0,(u-c2-.06)/.24);g.save();g.translate(YEN[0]+1.53+cik*2,YEN[1]+.55-cik*1.2);g.rotate(-1.35+f*1.15);g.scale(1.15,1.15);cekicCiz(g);g.restore()}
 bir('c2',c2,()=>{C.sars=Math.max(C.sars,.6);sac(X+YEN[0],1+YEN[1],14,['#ffe27a','#fff'],6,.06,12);toz(X,.95,12,1.4)});
 EZGI.forEach((z,i)=>bir('e'+i,z,()=>{const son=i==6;sac(X+(son?0:(i%2?1:-1)*1.1),son?-1.6:-1.2-i*.25,son?36:6,['#ffcb3d','#ff86bd','#7fe0cd','#fff'],son?7:4,.1,7,6);if(son)hale(b.x,-1.6,3,'#ffe27a')}));
 // örtü bir çırpıda göğe uçar
 if(u<.62){const v=u/.62;g.save();g.translate(-v*v*2.4,-v*v*5.2);g.rotate(-v*.7);g.scale(1+v*.15,1-Math.sin(v*3.14)*.3);g.globalAlpha=Math.min(1,(1-v)*3);ortuCiz(g,K.k,t*3,0);g.restore();g.globalAlpha=1}}
const YENI={market:[1.02,-3.3],isle:[1.5,-2.45],koy:[1.5,-2.2]};
// yeni binada, oyuncu ilk kez ayrılana dek asılı duran levha
const yeniLev=(g,YEN,dy,a,t)=>{g.save();g.translate(YEN[0],YEN[1]+dy);g.rotate(.12+a+(C.az?0:Math.sin(t*2)*.03));sab(g,'yeni',-.75,-.35,1.5,1,g=>{const P=[];for(let i=0;i<20;i++){const u=i*.314,r=i%2?.5:.64;P.push([Math.cos(u)*r*1.05,.18+Math.sin(u)*r*.78])}yol(g,P);g.fillStyle='#ffcb3d';g.fill();g.stroke();tabela(g,'Yeni!',0,.2,.34,'#fff');g.fillStyle='#8d9aa8';daire(g,0,-.2,.06);hat(g,'#1b0d14',.03);g.beginPath();g.arc(0,-.2,.06,0,7);g.stroke()});g.restore()};
const cekicCiz=g=>{sab(g,'cek',-.5,-2,1.1,2.1,g=>{kapsul(g,-.09,-1.5,.18,1.55,.05,'#c08a50');kapsul(g,-.42,-1.86,.84,.46,.07,dik(g,-1.86,-1.4,'#8b97a6','#566270'));kapsul(g,-.5,-1.92,.18,.58,.05,'#cfd8e0')})};
// ---- garaja gelen yeni parçanın kutusu: iner, açılır, parça çantaya uçar
const KUTU={garaj2:['govde','motor'],sogutucu:['sogutucu']};
function kutuCiz(g,o,t,q,b){const K=KS.kurulus,L=KUTU[K.k],az=C.az,T=az?.9:2.6,u=K.t+=q.dt,x=1.5,X=b.x+.5;K.ol=K.ol||{};const bir=(ad,z,f)=>{if(u>=z&&!K.ol[ad]){K.ol[ad]=1;if(!az)f()}};
 if(u>=T){KS.kurulus=null;return}
 const ac=az?1:Math.min(1,Math.max(0,(u-1.02)/.18)),dus=az?1:Math.min(1,u/.22),a=u-.22,e=a>0&&!az?Math.exp(-a*8)*Math.cos(a*24)*.2:0,sil=az?0:[.44,.55,.77].reduce((t,b,i)=>t+(u>b&&u<b+.18?Math.sin((u-b)*70)*(.05+i*.03)*(1-(u-b)/.18):0),0),git=Math.max(0,(u-2.25)/.35);
 bir('in',.22,()=>{toz(X+x,.95,12);C.sars=Math.max(C.sars,.35)});bir('ac',1.02,()=>{Ses.kapak();sac(X+x,.3,16,['#ffcb3d','#fff','#d9a465'],5,.08,10);hale(b.x+x,-.6,1.6,'#ffe27a')});
 g.save();g.globalAlpha=1-git;g.translate(x,-5.5*(1-dus*dus));g.rotate(sil+(1-dus)*.3);g.scale(1+e*.6,1-e);sab(g,'kuA',-.6,-.95,1.2,1.05,g=>{kapsul(g,-.48,-.82,.96,.82,.05,dik(g,-.82,0,'#d9a465','#a8713f'));hat(g,'#7a4c26',.035);g.beginPath();for(const y of[-.55,-.28]){g.moveTo(-.46,y);g.lineTo(.46,y)}g.stroke();siyah(g);for(const e of[-.48,.32])kapsul(g,e,-.82,.16,.82,.03,'#8a5a34')});
 g.save();g.translate(.5,-.82);g.rotate(ac*2.1);kapsul(g,-1.06,-.14,1.12,.17,.04,'#c08a50');g.restore();g.restore();g.globalAlpha=1;siyah(g);
 if(u>(az?0:1.02))L.forEach((p,i)=>{const v=az?1:Math.min(1,(u-1.02)/.3),d=az?0:Math.max(0,Math.min(1,(u-1.72-i*.16)/.4)),n=L.length,hx=x+(i-(n-1)/2)*.95,hy=-1.75+(az?0:Math.sin(t*5+i)*.05),bx=hx+(0-hx)*d,by=-.6+(hy+.6)*(1-(1-v)**3)+(-2-hy)*d-Math.sin(d*3.14)*1.1,z=(.35+.6*v)*(1-d*.55);bir('g'+i,2.12+i*.16,()=>{KS.kivil=.35;Ses.vida()});if(d>=1)return;
  if(!d&&!az){g.save();g.translate(bx,by);g.rotate(t*.8);g.fillStyle='#ffe27a66';for(let j=0;j<8;j++){g.rotate(.785);yol(g,[[0,0],[.75*v,-.13],[.75*v,.13]]);g.fill()}g.restore()}
  g.save();g.translate(bx,by);g.rotate(d*4);g.scale(z,z);g.translate(-.5,-.5);g.lineWidth=.06;PSIM[p](g);g.restore()});siyah(g)}
const KUR_YOK=new Set(['harita','evler','defter','bekci']);
function binaCizim(g,b,o,sx,yb,B,t){const ar=ACILIS.find(a=>a.bina==b.k),ac=binaAcik(o.s,b.k),K=KS.kurulus;if(K&&KUR_YOK.has(K.k))KS.kurulus=null;if(!ac&&!(ar&&o.s.acik[ar.k]==1))return;g.save();g.translate(sx,yb);g.scale(B,B);g.lineJoin='round';g.lineWidth=.05;g.strokeStyle='#1b0d14';g.fillStyle='#00000026';daire(g,0,0,1.7,.1);
 const q=hal_(b.k,o.bina==b.k||!!ar&&!!o.arsa&&o.arsa.k==ar.k,t);
 if(!ac)arsaCiz(g,ar,t,o,q);else if(K&&KUR_B[K.k]==b.k)kurulusCiz(g,b.k,o,t,q,b);
 else{BCIZ[b.k](g,t,o,o.px-b.x+(C.myon==4?.42:-.42),q);if(b.k=='garaj'&&K&&KUTU[K.k]&&sx>0&&sx<C.w)kutuCiz(g,o,t,q,b);if(KS.yeni==b.k){if(q.v)KS.yenG=1;else if(KS.yenG){KS.yeni=null;KS.yenG=0}siyah(g);if(KS.yeni)yeniLev(g,YENI[b.k],0,0,t)}}
 g.restore()}
