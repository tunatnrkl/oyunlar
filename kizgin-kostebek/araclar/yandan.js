// kuyuda düşerken/uçarken yana itince bir kare yüksekliğindeki tünele giriyor mu
// Kullanım: http sunucusu (8765) açıkken node araclar/yandan.js
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}});await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(600);
console.log(await p.evaluate(()=>{const o=__o(),s=o.s,ad=Object.getPrototypeOf(o).adim;o.adim=()=>{};s.msj=99;s.sv.govde=8;const R={};
 for(const mot of[0,2,5,9])for(const[ad_,y0,g]of[['düşerken yana',5,{x:1,y:0}],['düşerken yana aşağı',5,{x:.8,y:.4}],['uçarken yana yukarı',16,{x:.75,y:-.6}],['uçarken çapraz',16,{x:.6,y:-.8}]]){let n=0,top=0;for(let k=0;k<30;k++){for(let y=1;y<30;y++)for(let x=1;x<47;x++){s.G[y*48+x]=1;s.H[y*48+x]=x==24&&y<20||y==10&&x>=24&&x<32?'.':'G'}
  s.sv.motor=mot;o.rota=o.kaz=null;o.dik=o.dkT=0;o.vx=o.vs=0;o.vy=0;s.px=24+(k%5-2)*.05;s.py=y0+k/30;s.yakit=1e3;s.can=1e3;s.mod='oyun';top++;for(let t=0;t<2.5&&s.px<26;t+=1/60)ad.call(o,1/60,g);o.ol.length=0;if(s.px>=26)n++}R[mot+' '+ad_]=n+'/'+top}
 return R}));await b.close()})();
