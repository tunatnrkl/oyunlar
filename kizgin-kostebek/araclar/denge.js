// Botla denge ölçümü: node araclar/denge.js [oyun sayısı] [dusunen|rasgele]
const K=require('../kaynak/kural.js');const N=+process.argv[2]||10,TIP=process.argv[3]||'dusunen';
const {EN,BOY,DX,DY,isMaden}=K;
function hedefle(o,cap){ // görülen madene en ucuz yol, yoksa aşağı
 const s=o.s,m=s.m,u=new Map([[m.y*EN+m.x,0]]),il=new Map(),q=[[0,m.x,m.y]];let en=null,ep=-1;const dolu=s.yuk.length>=o.goz,son=s.yuk[s.yuk.length-1];
 while(q.length){q.sort((a,b)=>a[0]-b[0]);const[d,x,y]=q.shift();if(d>u.get(y*EN+x)||d>cap)continue;const c=o.c(x,y);let p=0;
  if(o.gor(x,y)){if(isMaden(c)){const b=son&&o.birles(son,{id:c,t:0});p=dolu?(b&&s.isi>=b.e?K.CEVHER[c].d*2:0):K.CEVHER[c].d*(b?2.2:1)}else if(c=='C')p=400*2**K.katOf(y);else if(c=='W'&&s.isi>30)p=30*1.9**K.katOf(y);else if(c=='K')p=1e5;else if('MFEB'.includes(c))p=250*1.9**K.katOf(y)}
  if(y<m.y-7)p=0;p/=d+.5;if(p>ep&&p>0){ep=p;en=y*EN+x}
  for(let k=1;k<5;k++){const a=x+DX[k],b=y+DY[k],c2=o.c(a,b);if(b<1||c2=='X'||c2=='L'||c2=='Z'&&s.isi>60)continue;if(dolu&&isMaden(c2)&&!(son&&o.birles(son,{id:c2,t:0})))continue;const n=d+(c2=='.'?.12:o.gor(a,b)?o.sure(c2,b)+.1:o.sure('#',b)+.1),i=b*EN+a;if(n<(u.get(i)??1e9)){u.set(i,n);il.set(i,[y*EN+x,k]);q.push([n,a,b])}}}
 if(en==null||en==m.y*EN+m.x)return 0;let i=en,k=0;while(il.has(i)){const[p,d]=il.get(i);k=d;i=p}return k}
function oyna(){const o=new K.Oyun(K.yeniKayit());let t=0,iz=[],patla=0,al=0,ilk=null,yan=0;const kat={},sur=[],bos=[];let sonO=0,ilkA=0;const ILGINC=['kat','sandik','fareGor','fare','kuyruk','isirik','gaz','oda','kalpGor','durak'];
 while(t<2.5*3600&&!o.s.bitti){const s=o.s;
  // dükkân
  t+=9;for(;;){const u=Object.keys(K.GELISIM).filter(k=>o.acik(k)&&s.sv[k]<K.GELISIM[k].max).sort((a,b)=>o.fiyat(a)-o.fiyat(b))[0];if(!u||!o.al(u))break;al++;ilk??=t}
  {const g=s.durak.length-1,z=iz.length&&iz[iz.length-1]<iz.reduce((a,b)=>a+b,0)/s.inis*.4;o.inisBasla(z&&g>0?Math.max(0,g-1-Math.floor(Math.random()*3)):g)}const kb=K.katOf(s.m.y);let son=null,gt=0,dt=1/20,hz=2+Math.floor(Math.random()*3),tk=0;const b0=t;
  while(s.mod=='kaz'){let y=0;if(!o.vinc){const pay=100-o.donusIsi();const dolu=s.yuk.length>=o.goz;
    if(TIP=='rasgele'){if(Math.random()<.03)y=son=1+Math.floor(Math.random()*4);y=son||3;if(s.isi>90&&Math.random()<.02)o.vincle()}
    else{if(s.isi>pay-6||(dolu&&s.isi>o.kor+3)){if(s.sv.buz&&o.kulBuz<s.sv.buz&&!dolu)o.buzKullan();else o.vincle()}
     if(o.git)y=0;else if(o.kaz)y=son;else{y=hedefle(o,s.katE==6&&s.m.y>205?1:3.2);if(!y&&o.iz&&tk++%4){const a=Math.cos(o.iz.a),b=Math.sin(o.iz.a);y=Math.abs(a)>Math.abs(b)?(a>0?2:4):(b>0?3:1);if(y==1&&s.m.y<3||'XL'.includes(o.c(s.m.x+DX[y],s.m.y+DY[y]))||isMaden(o.c(s.m.x+DX[y],s.m.y+DY[y]))&&dolu)y=0}
      if(!y){y=(tk++%9<2)?(s.katE==6?(s.m.x<EN/2?2:s.m.x>EN/2?4:3):hz):3;const c=o.c(s.m.x+DX[y],s.m.y+DY[y]);if(c=='X'||c=='L'||(isMaden(c)&&dolu)){y=2+2*(Math.random()*2|0);if(o.c(s.m.x+DX[y],s.m.y)=='X')y=6-y}}son=y}}}
   if(o.sec)o.parcaSec(0);if(o.tuc)o.tuccarSec(s.yuk.length>2?0:s.isi>45?1:2);o.adim(dt,y);t+=dt*1.15;for(const e of o.ol){if(e.ad=='kat')kat[e.k]=t;if(ILGINC.includes(e.ad)||e.ad=='kaynadi'&&(e.yeni||e.n>2)){(bos[kb]??=[]).push(t-sonO);sonO=t;if(e.yeni)ilkA||=t}if(e.ad=='patladi')patla++;if(e.ad=='satis')iz.push(e.top)}o.ol=[];if(t-b0>400)break}
  for(;s.mod=='enkaz';)o.adim(.1);for(const e of o.ol)if(e.ad=='satis')iz.push(e.top);o.ol=[];
  (sur[kb]??=[]).push(t-b0);if(s.mod=='kaz'){s.mod='ust';yan++;s.yuk=[]}}
 const sf=iz.filter(v=>!v).length;return{sf,ilkA,bos:bos.map(a=>{a.sort((x,y)=>x-y);return Math.round(a[a.length>>1])+'/'+Math.round(a[a.length*.9|0])}).join(' '),dk:t/60,bitti:o.s.bitti,inis:o.s.inis,patla,al,ilk,kat:Object.values(kat).map(v=>+(v/60).toFixed(1)),iz,def:Object.keys(o.s.defter).length,parca:o.s.parca.length,sv:JSON.stringify(o.s.sv),yan,sur:sur.map(a=>a.length+'x'+Math.round(a.sort((x,y)=>x-y)[a.length>>1])+'sn').join(' ')}}
const R=[];for(let i=0;i<N;i++){const r=oyna();R.push(r);console.log(r.bitti?'BİTTİ':'kaldı',r.dk.toFixed(0)+'dk','iniş',r.inis,'patlama',r.patla,'ilk alış',Math.round(r.ilk)+'sn','kat dk',r.kat.join(' '),'defter',r.def,'parça',r.parca,'yarım',r.yan,'boş satış',r.sf,'\n  kata göre iniş×süre',r.sur,'\n  ilk alaşım',Math.round(r.ilkA)+'sn, olaysız süre orta/uzun, kata göre:',r.bos,'\n  satış',r.iz.slice(0,8).join(','),'…',r.iz.slice(-3).join(','),r.sv)}
