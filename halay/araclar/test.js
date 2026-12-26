// Botla denge ölçümü: node halay/araclar/test.js [el sayısı]
const fs=require('fs'),path=require('path');
const h=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const kod=h.slice(h.indexOf('/*==CONFIG==*/'),h.indexOf('/*==SON==*/'));
const {CONFIG,yeniEl,oyna,kopya,kapasite}=new Function(kod+';return{CONFIG,yeniEl,oyna,kopya,kapasite}')();
const EL=+process.argv[2]||100,SINIR=3000;
let z=12345;const R=()=>{z=(Math.imul(z,1103515245)+12345)&0x7fffffff;return z/0x7fffffff};
const bosluk=s=>Math.max(1,s.r.length);
// Rastgele: hiç bakmadan basar
const rastgele=s=>Math.floor(R()*bosluk(s));
// Acemi: üçleyebiliyorsa üçler, yoksa aynısının yanına koyar; ileriyi görmez
function acemi(s){const c=s.q[0],n=s.r.length;let e=[],m=-1;
  for(let p=0;p<bosluk(s);p++){const t=kopya(s);const k=oyna(t,p).some(o=>o.t==='cos');
    const v=k?2:n&&(s.r[p%n].c===c||s.r[(p-1+n)%n].c===c)?1:0;if(v>m){m=v;e=[]}if(v===m)e.push(p)}
  return e[Math.floor(R()*e.length)]}
// Usta: görünen üç dansçıyı ve misafirleri hesaplar, iç içe dizilişe değer verir
function deger(s){if(s.bitti)return-1e7;const r=s.r,n=r.length;let v=s.puan-Math.pow(n/kapasite(s.hamle+1),4)*2500+s.seri*25;
  for(let i=0;i<n;i++){if(n>3&&r[i].c===r[(i+1)%n].c){v+=40;let a=i-1,b=i+2,k=1;
    while(k*2+2<=n&&r[(a+n)%n].c===r[b%n].c){k++;v+=30*k;a--;b++}}}
  return v}
function usta(s){let isin=[{s:kopya(s),i:-1}];const der=s.q.length;
  for(let d=0;d<der;d++){const y=[];
    for(const x of isin){if(x.s.bitti){y.push({...x,v:-1e7});continue}
      for(let p=0;p<bosluk(x.s);p++){const t=kopya(x.s);oyna(t,p);y.push({s:t,i:x.i<0?p:x.i,v:deger(t)})}}
    y.sort((a,b)=>b.v-a.v);isin=y.slice(0,8)}
  return isin[0].i}
const q=(a,p)=>a.slice().sort((x,y)=>x-y)[Math.min(a.length-1,Math.floor(a.length*p))];
const ILK=Math.floor(30/CONFIG.HAMLE_SANIYE),son={};
for(const[ad,bot]of Object.entries({rastgele,acemi,usta})){
  const P=[],H=[],Z=[],dag={};let erken=0,kil=0,mac=0;
  for(let e=0;e<EL;e++){const s=yeniEl(e*7919+17,false);let b=false;
    while(!s.bitti&&s.hamle<SINIR){let k=0;for(const o of oyna(s,bot(s))){if(o.t==='cos')k=o.k;if(o.t==='kil')kil++}
      if(k){dag[k]=(dag[k]||0)+1;mac++}if(k>=CONFIG.BUYUK_ZINCIR&&s.hamle<=ILK)b=true}
    if(b)erken++;P.push(s.puan);H.push(s.hamle);Z.push(s.enZincir)}
  son[ad]={p:q(P,.5),erken:erken/EL,P};
  console.log(ad.padEnd(9),'puan %10/50/90:',q(P,.1),q(P,.5),q(P,.9),'| hamle:',q(H,.1),q(H,.5),q(H,.9),'en çok',q(H,1),
   `| ilk 30 sn büyük zincir: %${Math.round(erken/EL*100)} | en uzun zincir ort: ${q(Z,.5)} | kıl payı/el: ${(kil/EL).toFixed(1)}`,
   '| zincir dağılımı %:',Object.entries(dag).map(([k,v])=>k+':'+Math.round(v/mac*100)).join(' '))}
const ust=(A,B)=>{let w=0;for(const a of A)for(const b of B)w+=a>b;return w/A.length/B.length};
const kat=son.usta.p/son.rastgele.p,yen=ust(son.usta.P,son.rastgele.P);
console.log(`usta/rastgele ortanca puan: ${kat.toFixed(1)} kat, ustanın rastgeleyi geçme oranı: %${Math.round(yen*100)}`);
const ok=son.usta.erken>=.95&&son.acemi.erken>=.8&&kat>=5&&yen>=.95;
console.log(ok?'GEÇTİ':'KALDI');process.exit(ok?0:1);
