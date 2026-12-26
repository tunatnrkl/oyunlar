// Fizik ve yol bulma sınaması: rastgele sürüş ve dokunuşlarla duvara girme, takılma, yolun kapanması aranır
const K=require('../kaynak/kural.js'),{EN,BOY}=K;let kusur=0,takil=0,vardi=0,evde=0,evsiz=0,enUz=0,derin=0;const r=Math.random;
for(let n=0;n<(+process.argv[2]||30);n++){const o=new K.Oyun(K.yeniKayit(n*991+(+process.argv[3]||3))),s=o.s;o.sorma=1;s.sv={matkap:n%7,govde:6,motor:n%7,depo:6,sogutucu:5,ambar:n%6};if(n%3){s.px=K.BAS_X;s.py=20+(n*37)%360;for(let y=1;y<=s.py;y++){s.H[y*EN+K.BAS_X]='.';s.G[y*EN+K.BAS_X]=1}o.sonAc=-1}
 let g={x:0,y:0};for(let i=0;i<60*60;i++){s.can=180;s.yakit=150;if(s.dev)break;if(i%25==0){const q=r();if(q<.45)g={x:Math.floor(r()*3)-1,y:Math.floor(r()*3)-1};else{g={x:0,y:0};if(q<.8)o.git(o.cx+Math.floor(r()*9)-4,o.cy+Math.floor(r()*9)-4);else if(q<.82){s.esya.dinamit=1;o.kullan('dinamit')}}}
  const a=performance.now();o.adim(1/60,g);enUz=Math.max(enUz,performance.now()-a);o.ol=[];if(i%1800==1799&&s.py<=0){s.puan=1e6;o.r=()=>.01;o.dukkandanCik();o.r=Math.random}
  if(!o.kaz&&o.dolu(o.cx,o.cy)||!isFinite(s.px+s.py)){kusur++;console.log('duvarda',n,i,s.px,s.py,o.c(o.cx,o.cy));break}}
 derin=Math.max(derin,s.derin);if(s.dev)continue;o.git(20,0);let i=0;for(;i<60*150&&(s.py>0||o.rota);i++){s.can=180;s.yakit=150;o.adim(1/60);if(!o.rota&&s.py>0){if(!(i%60))o.git(20,0)}}s.py<=0?evde++:(evsiz++,console.log('eve dönemedi',n,s.px,s.py))}
console.log({kusur,evde,evsiz,enUz:+enUz.toFixed(1),derin})
