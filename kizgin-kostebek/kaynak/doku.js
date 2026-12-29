// Gerçekçi yüzeyler: kaya, tünel duvarı, pürüzlü kenar ve madenler piksel piksel ışıklandırılıp bir kez üretilir, sonra resim gibi basılır.
// Kaya dokusu 4x4 karelik, kenarları birbirine uyan bir parçadır; dünyadaki yerine göre kesilir, tekrar ettiği belli olmaz.
const DP=64,DN=4,DW=DP*DN,D3=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),sik=(x,a=0,b=1)=>x<a?a:x>b?b:x,yum=x=>x*x*(3-2*x),kat3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
// taban, koyu, açık renk; tab: yatay katman, tas: gömülü çakıl, cat: çatlak, kaba: yükseklik, isi: çatlaktan sızan ışık
const DM=[
 {r:['#7d5437','#3f2719','#b18458'],tab:.25,tas:.55,cat:.1,kaba:1},{r:['#8c5a4e','#4c2c2a','#bd8672'],tab:1,tas:.15,cat:.12,kaba:.8},{r:['#6d7078','#34363d','#a3a7ae'],tab:.1,tas:.1,cat:.75,kaba:1.1},
 {r:['#5d5274','#2b2440','#9385b4'],tab:.15,tas:.1,cat:.6,kaba:1.3,pul:'#cbb8ff'},{r:['#a5855c','#5d452c','#d6ba8c'],tab:.85,tas:.3,cat:.1,kaba:.7},{r:['#48393a','#1d1517','#7c6462'],tab:.05,tas:.2,cat:.6,kaba:1.4},
 {r:['#5a302b','#240f10','#96574a'],tab:.05,tas:.1,cat:.9,kaba:1.4,isi:[255,92,20]},{r:['#8d8042','#4a4120','#c9bd74'],tab:.1,tas:-.8,cat:.1,kaba:1},{r:['#434b5c','#1c212c','#8592a8'],tab:.1,tas:0,cat:1,kaba:1.5},
 {r:['#3a625b','#152d2a','#6f9d8f'],tab:.2,tas:.35,cat:.2,kaba:1.1,pul:'#7dffd0'},{r:['#8c8a98','#4c4a58','#c6c4d0'],tab:0,tas:-.9,cat:.05,kaba:.8},{r:['#6e2a45','#2f0e1e','#a8536f'],tab:.1,tas:.1,cat:.7,kaba:1.2,isi:[255,70,130]}];
const DTAB=(()=>{const t=new Float32Array(65536);for(let i=0;i<65536;i++)t[i]=cs(i&255,i>>8,77);return t})();
// p: bir turdaki düğüm sayısı; doku bu yüzden kenarından kesintisiz devam eder
const gur=(x,y,p,s)=>{const a=Math.floor(x),b=Math.floor(y),u=yum(x-a),v=yum(y-b),q=(i,j)=>DTAB[((i%p+p)%p+s*37&255)+(((j%p+p)%p+s*91&255)<<8)],m=q(a,b),n=q(a,b+1);const c=m+(q(a+1,b)-m)*u;return c+(n+(q(a+1,b+1)-n)*u-c)*v};
const fbm=(x,y,p,s,n)=>{let t=0,g=.5,k=0;for(let i=0;i<n;i++){t+=g*gur(x*p,y*p,p,s+i);k+=g;g*=.5;p*=2}return t/k};
const hucre=(x,y,p,s)=>{x*=p;y*=p;const a=Math.floor(x),b=Math.floor(y);let e=9,f=9,id=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const m=((a+i)%p+p)%p,n=((b+j)%p+p)%p,o=(m+s*37&255)+((n+s*53&255)<<8),dx=a+i+.15+DTAB[o]*.7-x,dy=b+j+.15+DTAB[o+7&65535]*.7-y,d=dx*dx+dy*dy;if(d<e){f=e;e=d;id=DTAB[o+19&65535]}else if(d<f)f=d}return[Math.sqrt(e),Math.sqrt(f),id]};
const DOKU={},DIS={};
function* dokuYap(k,arka){const M=DM[k],W=DW,H_=new Float32Array(W*W),I_=new Float32Array(W*W),R=M.r.map(D3),s=k*11+(arka?5:0);
 for(let y=0;y<W;y++){for(let x=0;x<W;x++){const u=x/W,v=y/W,w1=fbm(u,v,4,s+60,2)-.5,w2=fbm(u,v,4,s+64,2)-.5,U=u+w1*.09,V=v+w2*.09;let h=fbm(U,V,5,s,5);
   if(M.tab)h+=M.tab*.3*(gur(U*2,V*22,2,s+20)-.5)+M.tab*.16*(gur(U*4,V*56,4,s+21)-.5);
   if(M.cat){const c=hucre(U,V,M.cat>.7?9:7,s+30),e=c[1]-c[0];h+=(c[2]-.5)*.3*M.cat;if(e<.16){const q=1-e/.16;h-=q*q*.42*M.cat;if(M.isi)I_[y*W+x]=q*q*sik((fbm(u,v,4,s+80,2)-.44)*6)}}
   if(M.tas){const c=hucre(u,v,13,s+40);if(c[2]>(M.tas<0?.45:.62)){const q=.42*(.5+c[2]*.5),d=c[0]/q;if(d<1)h+=M.tas*.34*Math.sqrt(1-d*d)*(M.tas<0?1:.9)}}
   H_[y*W+x]=h*M.kaba*(arka?.55:1)}if(!(y%10))yield}
 const c=document.createElement('canvas');c.width=c.height=W;const g=c.getContext('2d'),im=g.createImageData(W,W),D=im.data;
 for(let y=0;y<W;y++){for(let x=0;x<W;x++){const i=y*W+x,h=H_[i]/M.kaba,l=H_[y*W+(x+W-1)%W],r=H_[y*W+(x+1)%W],o=H_[(y+W-1)%W*W+x],a=H_[(y+1)%W*W+x];let nx=(l-r)*9,ny=(o-a)*9;const n=1/Math.sqrt(nx*nx+ny*ny+1);nx*=n;ny*=n;
   let is=.34+.86*Math.max(0,nx*-.42+ny*-.66+n*.62);const t=sik((h-.3)*1.7);let q=t<.5?kat3(R[1],R[0],t*2):kat3(R[0],R[2],t*2-1);const b=.93+DTAB[i*7&65535]*.14,sp=Math.pow(Math.max(0,nx*-.35+ny*-.55+n*.76),24)*26*(M.cat>.5?1.4:.6);is*=b;
   if(M.pul&&DTAB[i*13&65535]>.9975){q=D3(M.pul);is=1.5}
   const e=arka?.36:1,z=I_[i]*(arka?.35:1),j=i*4;D[j]=q[0]*is*e+sp*e+(z?M.isi[0]*z:0);D[j+1]=q[1]*is*e+sp*e+(z?M.isi[1]*z*z:0);D[j+2]=q[2]*is*e+sp*e+(z?M.isi[2]*z*z:0);D[j+3]=255}if(!(y%20))yield}
 g.putImageData(im,0,0);const b=document.createElement('canvas');b.width=b.height=W+4;const q=b.getContext('2d');for(const X of[0,W])for(const Y of[0,W])q.drawImage(c,X,Y);return b}
const dokuAl=(k,a=0)=>{const i=k*2+a;if(DOKU[i])return DOKU[i];let q=DIS[i]||dokuYap(k,a),r;do r=q.next();while(!r.done);delete DIS[i];return DOKU[i]=r.value};
// bir sonraki katın dokusu inmeden önce azar azar hazırlanır, kat değişince takılma olmaz
function dokuIsit(k){const t=performance.now();for(const q of[k+1,k-1])if(q>=0&&q<12)for(const a of[0,1]){const i=q*2+a;if(DOKU[i])continue;DIS[i]??=dokuYap(q,a);while(performance.now()-t<2.5){const r=DIS[i].next();if(r.done){DOKU[i]=r.value;delete DIS[i];break}}return}}
// ekrandaki kare boyunda kopya: ölçeklemeden basılır, hızlıdır. a: 0 kaya, 1 duvar, 2 bilinmeyen yer (çok koyu)
const dokuOl=(k,a)=>{const an='do'+k+'_'+a;let c=C.on.get(an);if(c)return c;const n=Math.round(C.B*C.d),e=Math.ceil(C.d)+1;c=document.createElement('canvas');c.width=c.height=n*DN+e;const g=c.getContext('2d');g.imageSmoothingQuality='high';const T=dokuAl(k,a?1:0),z=n*DN/DW;g.drawImage(T,0,0,DW+4,DW+4,0,0,(DW+4)*z,(DW+4)*z);if(a==2){g.globalAlpha=.8;g.fillStyle=RENK[k][4];g.fillRect(0,0,c.width,c.height)}C.on.set(an,c);return c};
const dokuBas=(g,k,a,x,y,sx,sy,z)=>{const n=Math.round(C.B*C.d),e=Math.round(z*C.d);g.drawImage(dokuOl(k,a),((x%DN)+DN)%DN*n,((y%DN)+DN)%DN*n,e,e,sx,sy,z,z)};
// tünel karesinin kenarları: maske 1 üst, 2 sağ, 4 alt, 8 sol dolu. Kaya içeri doğru pürüzlü taşar, dibine gölge düşer
const kenarS=(k,m,v)=>spr('kn'+k+'_'+m+'_'+v,1,1,g=>{const T=dokuAl(k),Z=1/DP,yuv=[[1,0,0],[2,1,0],[4,2,0],[8,3,0]];
 for(const[b,d]of yuv)if(m&b){g.save();g.translate(.5,.5);g.rotate(d*Math.PI/2);g.translate(-.5,-.5);const q=g.createLinearGradient(0,0,0,d?d==2?.3:.38:.62),a=d==0?.78:d==2?.5:.6;q.addColorStop(0,`rgba(0,0,0,${a})`);q.addColorStop(.35,`rgba(0,0,0,${a*.45})`);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,1,.7);g.restore()}
 for(const[b,d]of yuv)if(m&b){const n=14,sag=m&(d==0?2:d==1?4:d==2?8:1),sol=m&(d==0?8:d==1?1:d==2?2:4),L=[];for(let i=0;i<=n;i++){const u=i/n,uc=Math.min(sol?1:sik(u*5),sag?1:sik((1-u)*5));L.push([u,(.035+.1*gur(u*5,v*3+d*7+.5,64,k+3)+.045*cs(i,v*4+d,k))*(.35+.65*uc)*(d==2?.75:1)])}
  g.save();g.translate(.5,.5);g.rotate(d*Math.PI/2);g.translate(-.5,-.5);g.beginPath();g.moveTo(-.02,-.02);for(const[a,b]of L)g.lineTo(a,b);g.lineTo(1.02,-.02);g.closePath();g.save();g.shadowColor='#000c';g.shadowBlur=C.B*C.d*.09;g.fillStyle='#000';g.fill();g.restore();g.clip();g.translate(.5,.5);g.rotate(-d*Math.PI/2);g.translate(-.5,-.5);g.drawImage(T,(v%4)*DP,(d%4)*DP,DP,DP,0,0,1,1);g.fillStyle=d==2?'rgba(255,240,215,.16)':d==0?'rgba(0,0,0,.42)':'rgba(0,0,0,.2)';g.fillRect(0,0,1,1);g.translate(.5,.5);g.rotate(d*Math.PI/2);g.translate(-.5,-.5);
  g.strokeStyle=d==2?'rgba(255,236,205,.6)':d==0?'rgba(0,0,0,.6)':'rgba(255,236,205,.2)';g.lineWidth=d==2?.04:.03;g.lineJoin='round';g.beginPath();L.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.stroke();g.restore()}});
// ---- madenler: her tanenin yüksekliği ve eğimi hesaplanır, metal ya da taş gibi yansıtır
const TT={a:'k',b:'k',c:'m',d:'m',e:'m',f:'m',g:'t',h:'t',i:'t',j:'y',k:'t',l:'r',m:'t',n:'y',o:'z'},TKN={g:6,h:8,i:8,k:6,m:5};
const TREN={a:['#3a2320','#8d5340','#d9a58a'],b:['#4a1f0e','#c4703a','#ffc79a'],c:['#3c4048','#a9b0ba','#ffffff'],d:['#5a3405','#dca021','#fff2ac'],e:['#3b4446','#a8b6ba','#f8ffff'],f:['#23262f','#6e7688','#dfe6f6'],g:['#04331d','#12a45a','#aaffd2'],h:['#3f0415','#cf1b45','#ffb0c2'],i:['#3d6f86','#b9ecf8','#ffffff'],j:['#250a45','#8a3fd0','#f0d2ff'],k:['#06143f','#1f55d8','#b4d0ff'],l:['#5b2503','#d97a10','#ffe08c'],m:['#0b0812','#2d2541','#b9a8ea'],n:['#5c6184','#c9cde8','#ffffff'],o:['#180a08','#4a2018','#ffb060']};
const taneR=(id,s)=>{const an='tn'+id+s;let c=C.on2?.get(an);if(c)return c;(C.on2??=new Map());c=document.createElement('canvas');const W=96;c.width=c.height=W;const g=c.getContext('2d'),im=g.createImageData(W,W),D=im.data,[A,O,Y]=TREN[id].map(D3),tp=TT[id],hs=id.charCodeAt(0)*3+s,n=TKN[id],don=s*1.3+.4;
 const yuk=(x,y)=>{const d=Math.hypot(x,y),a=Math.atan2(y,x),r=.8+.17*(gur(Math.cos(a)*1.5+8,Math.sin(a)*1.5+8,64,hs)-.3);return Math.sqrt(Math.max(0,1-(d/r)**2))*.75+(fbm((x+1)/2,(y+1)/2,tp=='k'?6:4,hs,4)-.5)*(tp=='k'?.85:.5)};
 for(let j=0;j<W;j++)for(let i=0;i<W;i++){const x=(i+.5)/W*2.2-1.1,y=(j+.5)/W*2.2-1.1,d=Math.hypot(x,y),a=Math.atan2(y,x),k=(j*W+i)*4;let ren,al;
  if(tp=='t'){// kesilmiş taş: ortada düz tabla, çevrede eğik yüzler
   const ad=6.2832/n,q=Math.floor((a+don)/ad),am=(q+.5)*ad-don,kn=Math.cos(ad/2)*.93*(id=='m'?.8+cs(q,s,3)*.25:1),p=x*Math.cos(am)+y*Math.sin(am),u=p/kn;al=sik((1-u)*22);if(al<=0)continue;let nx,ny,z,fz;if(u<.52){nx=ny=0;z=1;fz=99}else{const e=u<.78?.55:.95;nx=Math.cos(am)*e;ny=Math.sin(am)*e;z=.75;fz=q+(u<.78?0:20)}
   const is=sik(.42+(nx*-.45+ny*-.75)*.62+(cs(fz,s,hs)-.5)*.4),ic=fz==99?Math.max(0,gur(x*3+9,y*3+9+x*2,64,hs)-.35)*1.1:0;let t=sik(is+ic*.6-.1);ren=t<.5?kat3(A,O,t*2):kat3(O,Y,(t-.5)*2);const kir=Math.min(Math.abs(u-.52),Math.abs(u-.78))<.022||Math.abs(a+don-(q+(a+don-q*ad>ad/2?1:0))*ad)*d<.014&&u>.52?38:0;const pr=fz==99&&x+y*1.4>-.62&&x+y*1.4<-.38?70:0;ren=ren.map(v=>v+kir+pr)}
  else{const r=.8+.17*(gur(Math.cos(a)*1.5+8,Math.sin(a)*1.5+8,64,hs)-.3),rr=tp=='y'||tp=='r'?.9-.05*Math.cos(a*2+s):r;al=sik((rr-d)*34);if(al<=0)continue;
   if(tp=='y'){const z=Math.sqrt(Math.max(0,1-(d/rr)**2)),nx=x/rr,ny=y/rr,is=sik(.25+(-.45*nx-.7*ny+.55*z)*.75);ren=is<.55?kat3(A,O,is/.55):kat3(O,Y,(is-.55)/.6);const sp=Math.pow(Math.max(0,-.35*nx-.55*ny+.76*z),40)*150;let y_=0;if(id=='j')for(let q=0;q<3;q++){const w=q*1.047+s*.3,m=Math.abs((x+.08)*Math.sin(w)-(y+.1)*Math.cos(w));y_=Math.max(y_,sik(1-m*13)*(1-d*.95))}else y_=sik(.8-Math.hypot(x+.12,y-.18)*1.5)*.55;const G_=id=='j'?[255,240,255]:[150,185,255];ren=kat3(ren,G_,y_*.85).map(v=>v+sp)}
   else if(tp=='r'){const z=Math.sqrt(Math.max(0,1-(d/rr)**2)),nx=x/rr,ny=y/rr,alt=sik(.5+ny*.55+nx*.2);ren=kat3(kat3(A,O,z*.7+.3),Y,alt*alt*z*.95);const sp=Math.pow(Math.max(0,-.35*nx-.55*ny+.76*z),46)*170,kb=gur(x*6+9,y*6+9,64,hs)>.8?18:0;ren=ren.map(v=>v+sp+kb);const bx=(x-.12)/.17,by=(y-.1)/.08;if(bx*bx+by*by<1||Math.abs(y-.1-Math.abs(x-.12)*.6)<.015&&Math.abs(x-.12)<.28)ren=kat3(ren,[58,24,4],.75)}
   else{const e=.03,h=yuk(x,y);let nx=(yuk(x-e,y)-yuk(x+e,y))/(2*e)*.75,ny=(yuk(x,y-e)-yuk(x,y+e))/(2*e)*.75;const z=1/Math.hypot(nx,ny,1);nx*=z;ny*=z;const L=nx*-.42+ny*-.68+z*.6;
    if(tp=='m'){const yn=sik(.5-ny*.62+nx*-.15),pr=Math.pow(Math.max(0,L),14);let t=sik(yn*.75+.18*Math.sin(yn*9+x*2)+.04);ren=t<.5?kat3(A,O,t*2):kat3(O,Y,(t-.5)*1.5);ren=ren.map(v=>v+pr*95)}
    else if(tp=='k'){let t=sik(.12+L*.72);ren=t<.55?kat3(A,O,t/.55):kat3(O,Y,(t-.55)*1.3);const le=gur(x*4+9,y*4+9,64,hs+5);if(id=='b'&&le>.6)ren=kat3(ren,[64,150,122],sik((le-.6)*5)*.75*sik(.4+L));if(id=='a'&&le>.55)ren=kat3(ren,[175,88,42],sik((le-.55)*4)*.6*sik(.4+L));ren=ren.map(v=>v+Math.pow(Math.max(0,L),20)*(id=='b'?110:60))}
    else{let t=sik(.1+L*.6);ren=kat3(A,O,t);const c=hucre((x+1.1)/2.2,(y+1.1)/2.2,5,hs),w=sik(1-(c[1]-c[0])/.22);ren=kat3(ren,[255,120+100*w,30+90*w*w],w*w*.95+sik(h-.2)*.12)}}
   const kk=sik((rr-d)*7);ren=ren.map(v=>v*(.45+.55*kk))}
  D[k]=ren[0];D[k+1]=ren[1];D[k+2]=ren[2];D[k+3]=al*255}
 g.putImageData(im,0,0);C.on2.set(an,c);return c};
// ---- çizilmiş resimleri maddeye çevirir: kenarı yuvarlar, üstten ışık verir, altını gölgeler, yüzeye aşınma ve kir işler
const bulanik=(A,w,h,r,T)=>{const n=2*r+1;for(let y=0;y<h;y++){let t=0;const o=y*w;for(let x=-r;x<=r;x++)t+=x>=0&&x<w?A[o+x]:0;for(let x=0;x<w;x++){T[o+x]=t/n;t+=(x+r+1<w?A[o+x+r+1]:0)-(x-r>=0?A[o+x-r]:0)}}for(let x=0;x<w;x++){let t=0;for(let y=0;y<=r&&y<h;y++)t+=T[y*w+x];for(let y=0;y<h;y++){A[y*w+x]=t/n;t+=(y+r+1<h?T[(y+r+1)*w+x]:0)-(y-r>=0?T[(y-r)*w+x]:0)}}};
let KA=null,KB=null,KL=null;
function kabart(g,w,h,z,guc=1){const im=g.getImageData(0,0,w,h),D=im.data,N=w*h;if(!KA||KA.length<N){KA=new Float32Array(N);KB=new Float32Array(N);KL=new Float32Array(N)}const r=Math.max(1,Math.round(z*.035)),r2=Math.max(1,Math.round(z*.011));
 for(let i=0,j=0;i<N;i++,j+=4){const a=D[j+3]/255;KA[i]=a;KL[i]=a*(D[j]*.3+D[j+1]*.55+D[j+2]*.15)/255}
 bulanik(KA,w,h,r,KB);bulanik(KL,w,h,r2,KB);const e=2.6*guc,l=1.5*guc,f=7/z;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,j=i*4,a=D[j+3];if(a<3)continue;const xa=x?i-1:i,xb=x<w-1?i+1:i,ya=y?i-w:i,yb=y<h-1?i+w:i,k=r*.8;
  const dx=(KA[xa]-KA[xb])*k*e+(KL[xa]-KL[xb])*r2*l,dy=(KA[ya]-KA[yb])*k*e+(KL[ya]-KL[yb])*r2*l,n=1/Math.sqrt(dx*dx+dy*dy+1);
  // kir ve çizik: iki boyda gürültü
  const kir=DTAB[((x*f*4|0)&255)+(((y*f*4|0)&255)<<8)],k2=gur(x*f*.35,y*f*.35,64,3),t=(.36+.76*Math.max(0,(-.4*dx-.66*dy+.64)*n))*(.8+.28*k2+.1*kir),sp=Math.pow(Math.max(0,(-.36*dx-.56*dy+.75)*n),22)*46*guc,L=D[j]*.3+D[j+1]*.55+D[j+2]*.15,q=.2;
  D[j]=(D[j]+(L-D[j])*q)*t*1.08+sp;D[j+1]=(D[j+1]+(L-D[j+1])*q)*t*1.06+sp;D[j+2]=(D[j+2]+(L-D[j+2])*q)*t*1.02+sp*.92}
 g.putImageData(im,0,0)}
// siyah kontur inceltilir ve yumuşar; yalnızca oyunun kontur rengi etkilenir
{const P=CanvasRenderingContext2D.prototype,s=P.stroke;P.stroke=function(...a){if(this.strokeStyle!='#1b0d14')return s.apply(this,a);const w=this.lineWidth,q=this.globalAlpha;this.lineWidth=w*.42;this.globalAlpha=q*.8;s.apply(this,a);this.lineWidth=w;this.globalAlpha=q}}
// sert kaya: kırık yüzleri belli, üstü ışık alan blok
const kayaS=v=>{const an='ky'+v;C.on2??=new Map();let c=C.on2.get(an);if(c)return c;c=document.createElement('canvas');const W=112;c.width=c.height=W;const g=c.getContext('2d'),im=g.createImageData(W,W),D=im.data,H=new Float32Array(W*W),K_=new Float32Array(W*W);
 for(let j=0;j<W;j++)for(let i=0;i<W;i++){const x=i/W*2-1,y=j/W*2-1,a=Math.atan2(y,x),b=.9+.13*(gur(Math.cos(a)*2+9,Math.sin(a)*2+9,64,v+50)-.5),d=Math.pow(Math.pow(Math.abs(x),3.4)+Math.pow(Math.abs(y),3.4),1/3.4)/b;K_[j*W+i]=sik((1-d)*26);const q=hucre(i/W,j/W,3,v+60);H[j*W+i]=sik((1-d)*3.2)*.55+(q[2]-.5)*.28+((x*(cs(q[2]*99|0,1)-.5)+y*(cs(q[2]*99|0,2)-.5))*.5)+(fbm(i/W,j/W,6,v+70,4)-.5)*.34-sik(1-(q[1]-q[0])/.12)*.1}
 for(let j=0;j<W;j++)for(let i=0;i<W;i++){const o=j*W+i,k=o*4;if(K_[o]<=0)continue;const nx=(H[i?o-1:o]-H[i<W-1?o+1:o])*13,ny=(H[j?o-W:o]-H[j<W-1?o+W:o])*13,n=1/Math.sqrt(nx*nx+ny*ny+1),t=.2+.85*Math.max(0,(-.42*nx-.68*ny+.6)*n),b=.9+DTAB[o*7&65535]*.2,p=DTAB[o*11&65535]>.985?40:0;D[k]=84*t*b+p*t;D[k+1]=82*t*b+p*t;D[k+2]=92*t*b+p*t;D[k+3]=K_[o]*255}
 const u=document.createElement('canvas');u.width=u.height=W;u.getContext('2d').putImageData(im,0,0);g.shadowColor='#000';g.shadowBlur=9;g.shadowOffsetY=2;g.drawImage(u,0,0);C.on2.set(an,c);return c};
// lav: koyu kabuk plakaları arasından akan kor; üç karelik kesintisiz doku kaydırılarak akar
let LAV=null;const lavAl=()=>{if(LAV)return LAV;const W=192,c=document.createElement('canvas');c.width=c.height=W+64;const g=c.getContext('2d'),u=document.createElement('canvas');u.width=u.height=W;const q=u.getContext('2d'),im=q.createImageData(W,W),D=im.data;
 for(let j=0;j<W;j++)for(let i=0;i<W;i++){const x=i/W,y=j/W,wx=x+(fbm(x,y,3,90,3)-.5)*.16,wy=y+(fbm(x,y,3,94,3)-.5)*.16,h=hucre(wx,wy,7,91),e=h[1]-h[0],n=fbm(x,y,6,96,4),k=sik((e-.1)*3.4)*sik(n*1.9-.35),s=1-k,o=(j*W+i)*4,R=s*s;D[o]=60+195*s;D[o+1]=16+60*s+150*R*R*n*1.3;D[o+2]=8+14*s+70*R*R*R*n;D[o+3]=255}
 q.putImageData(im,0,0);for(const a of[0,W])for(const b of[0,W])g.drawImage(u,a,b);return LAV=c};
const lavBas=(g,x,y,sx,sy,z,ust,t)=>{const c=lavAl(),W=192,u=(((x*64+t*7+Math.sin(t*.5+y)*5)%W)+W)%W,v=(((y*64-t*4)%W)+W)%W;g.drawImage(c,u,v+64*ust,64,64*(1-ust),sx,sy+z*ust,z,z*(1-ust));const n=.13+.07*Math.sin(t*1.7+x*1.3+y);g.globalCompositeOperation='lighter';g.fillStyle=`rgba(255,110,20,${n})`;g.fillRect(sx,sy+z*ust,z,z*(1-ust));if(ust){const q=g.createLinearGradient(0,sy+z*ust,0,sy+z*(ust+.2));q.addColorStop(0,'rgba(255,226,130,.85)');q.addColorStop(1,'rgba(255,150,40,0)');g.fillStyle=q;g.fillRect(sx,sy+z*ust,z,z*.2)}g.globalCompositeOperation='source-over'};
// makine her karede yeniden çizilir, aynı ışıktan geçer; garajdaki büyük resim dört karede bir yenilenir
const MKC={};function makine(g,m){const T=g.getTransform(),zz=Math.hypot(T.a,T.b),by=zz>170,z=Math.min(230,zz),w=Math.ceil(z*1.64),c0=MKC[by]??={n:0,g:document.createElement('canvas').getContext('2d',{willReadFrequently:true})},q=c0.g,c=q.canvas,A=m.sv,im=by?[A.matkap,A.govde,A.motor,A.depo,A.sogutucu,A.ambar,m.boya,z,(m.yuk||[]).length].join():0;
 if(!by||c0.im!==im||c0.n++%4==0){c0.im=im;if(c.width!=w)c.width=c.height=w;else{q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,w,w)}q.setTransform(z,0,0,z,w/2,w/2);makineHam(q,m);q.setTransform(1,0,0,1,0,0);kabart(q,w,w,z*.9,1)}
 g.drawImage(c,-w/z/2,-w/z/2,w/z,w/z)}
