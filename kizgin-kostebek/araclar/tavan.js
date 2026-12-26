// Kullanım: kizgin-kostebek içinde http sunucusu (8765) açıkken node araclar/tavan.js
// kazılmış rastgele tünellerin her noktasından yukarı basılı tut: takılan var mı
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}});await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(600);
const r=await p.evaluate(()=>{const o=__o(),s=o.s,ad=Object.getPrototypeOf(o).adim;o.adim=()=>{};s.msj=99;let top=0,tak=[],es=[];
 const R=a=>()=>{a=a*16807%2147483647;return a/2147483647};
 for(let h=1;h<=60;h++){const r=R(h*991+7),K=new Set();let x=24,y=1;K.add(x+','+y);const Q=[[x,y]];for(let n=0;n<45;n++){const d=r();if(d<.45&&y<22)y++;else if(d<.72&&x<44)x++;else if(x>4)x--;K.add(x+','+y);Q.push([x,y])}
  const kur=()=>{for(let y=1;y<26;y++)for(let x=1;x<47;x++){s.G[y*48+x]=1;s.H[y*48+x]=K.has(x+','+y)?'.':'#'}};
  for(let k=0;k<14;k++){const[a,c]=Q[Math.floor(r()*Q.length)];kur();o.rota=o.kaz=null;o.asX=null;o.tutT=0;o.vx=(r()-.5)*12;o.vy=0;o.vs=0;o.yon=r()<.5?2:4;let px=a+(r()-.5);if(!K.has(Math.round(px+.38)+','+c)||!K.has(Math.round(px-.38)+','+c))px=a;s.px=px;s.py=c;s.yakit=1e3;s.can=1e3;s.mod='oyun';top++;let t=0;for(;t<25&&s.py>0;t+=1/60)ad.call(o,1/60,{x:0,y:-1});o.ol&&(o.ol.length=0);if(s.py>0)tak.push([h,k,a,c,+px.toFixed(2),s.px.toFixed(2),s.py.toFixed(2),!!o.rota,o.asX].join(' '))}}
 return{top,n:tak.length,tak:tak.slice(0,14)}});console.log(r);await b.close()})();
