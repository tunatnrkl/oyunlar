// altı boş bir karenin kenarına yarım basan makine aşağı itince iniyor mu
// Kullanım: http sunucusu (8765) açıkken node araclar/asagi.js
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}});await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(600);
console.log(await p.evaluate(()=>{const o=__o(),s=o.s,ad=Object.getPrototypeOf(o).adim;o.adim=()=>{};s.msj=99;s.sv.govde=8;let top=0,tak=[];
 for(const zem of['#','X','G'])for(const gx of[0,.3,-.3])for(let k=-49;k<50;k+=4){const px=24+k/100;for(let y=1;y<40;y++)for(let x=1;x<47;x++){s.G[y*48+x]=1;s.H[y*48+x]=y==10||x==24&&y>9&&y<16?'.':y==11?zem:'#'}
  o.rota=o.kaz=null;o.agT=0;o.agX=null;o.vx=o.vy=o.vs=0;s.px=px;s.py=10;s.yakit=1e3;s.can=1e3;s.mod='oyun';top++;for(let t=0;t<3&&s.py<14.5;t+=1/60)ad.call(o,1/60,{x:gx,y:1});o.ol.length=0;if(s.py<14.5)tak.push([zem,gx,px.toFixed(2),s.px.toFixed(2),s.py.toFixed(2)].join(' '))}
 return{top,n:tak.length,tak:tak.slice(0,8)}}));await b.close()})();
