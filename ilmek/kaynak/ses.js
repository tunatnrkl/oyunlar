// ===== SES: tel tınısı (Karplus-Strong), hicaz dizisi, 9/8 aksak ritim =====
const Ses=(()=>{
 let ac=null,ana,muz,tel,gur,acik=true,sonraki=0,adim=0,mel=3,yog=0,cal=false;
 const HIC=[0,1,4,5,7,8,10];
 const st=n=>{const o=Math.floor(n/7),k=((n%7)+7)%7;return HIC[k]+12*o};
 function kur(){
  if(ac){if(ac.state==='suspended')ac.resume();return}
  try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  ana=ac.createGain();ana.gain.value=acik?.8:0;
  const k=ac.createDynamicsCompressor();ana.connect(k);k.connect(ac.destination);
  muz=ac.createGain();muz.gain.value=.34;muz.connect(ana);
  const sr=ac.sampleRate,N=Math.round(sr/146.8),len=Math.floor(sr*1.5);
  tel=ac.createBuffer(1,len,sr);const d=tel.getChannelData(0),b=new Float32Array(N);
  for(let i=0;i<N;i++)b[i]=Math.random()*2-1;
  for(let i=1;i<N;i++)b[i]=b[i]*.6+b[i-1]*.4;
  for(let i=0,p=0;i<len;i++){const n=(p+1)%N;d[i]=b[p];b[p]=(b[p]+b[n])*.4975;p=n}
  for(let i=0;i<2000;i++)d[len-1-i]*=i/2000;
  gur=ac.createBuffer(1,sr*.5,sr);const g=gur.getChannelData(0);for(let i=0;i<g.length;i++)g[i]=Math.random()*2-1;
  setInterval(plan,60);
 }
 function not(n,v=.3,t=0,hed){if(!ac)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=tel;s.playbackRate.value=Math.pow(2,st(n)/12);
  g.gain.value=v;s.connect(g);g.connect(hed||ana);s.start(Math.max(ac.currentTime,t||0))}
 function vur(f,v,sure,t,hed){if(!ac)return;t=t||ac.currentTime;const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.4,t+sure);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+sure);o.connect(g);g.connect(hed||ana);o.start(t);o.stop(t+sure)}
 function his(f,v,sure,t,hed,q=1){if(!ac)return;t=t||ac.currentTime;const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=gur;s.loop=true;b.type='bandpass';b.frequency.value=f;b.Q.value=q;
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+sure);s.connect(b);b.connect(g);g.connect(hed||ana);s.start(t);s.stop(t+sure)}
 // 2+2+2+3: düm . tek . düm . tek . .
 function plan(){
  if(!cal||!acik||ac.state!=='running')return;
  const d=.235-.007*Math.min(yog,8);
  if(sonraki<ac.currentTime)sonraki=ac.currentTime+.05;
  while(sonraki<ac.currentTime+.2){
   const s=adim%9,olc=Math.floor(adim/9),t=sonraki;
   if(s===0||s===4)vur(120,.55,.22,t,muz);
   if((s===2||s===6)&&yog>0)his(1900,.35,.07,t,muz,2);
   if(s===8&&yog>1)his(2600,.22,.05,t,muz,2);
   if(yog>3&&s%2)his(5200,.07,.03,t,muz,1);
   if(s===0)not([-7,-7,-4,-6][olc%4],.55,t,muz);
   if(s===6)not([-3,-3,-7,-3][olc%4],.3,t,muz);
   const sus=olc%4===3&&s>4;
   if(!sus&&Math.random()<[.8,.12,.45,.2,.6,.1,.55,.25,.3][s]*(yog>0?1:.6)){
    mel+=[-2,-1,-1,0,1,1,2][Math.floor(Math.random()*7)];mel=Math.max(0,Math.min(10,mel));if(olc%4===3&&s===4)mel=0;
    not(mel,.3,t,muz)}
   sonraki+=d;adim++}
 }
 return{kur,not,vur,his,
  muzik(b,y){cal=b;yog=y||0},
  ac(b){acik=b;if(ana)ana.gain.value=b?.8:0},
  diz(i){not(4+i,.34);his(3000,.1,.04)},
  topla(i){not(2+i,.3)},
  desen(i){[0,2,4].forEach((k,j)=>not(7+i+k,.24,ac&&ac.currentTime+j*.035))},
  cek(){his(900,.3,.22,0,0,.7);vur(320,.25,.18)},
  buyuk(g){vur(95,.6*g,.4);[0,4,7,11].forEach((k,j)=>not(k,.4*g,ac&&ac.currentTime+j*.03))},
  halka(){[4,7,9].forEach((k,j)=>not(k,.26,ac&&ac.currentTime+j*.05));his(1500,.2,.15)},
  kop(){his(2200,.5,.12);vur(210,.45,.3);not(1,.4)},
  delik(){his(500,.8,.45,0,0,.6);vur(75,.7,.5);not(-6,.5)},
  kemir(){his(1300+Math.random()*500,.12,.05,0,0,3)},
  yama(){[4,7,11,14].forEach((k,j)=>not(k,.28,ac&&ac.currentTime+j*.07))},
  bant(){[0,4,7,9,11,14].forEach((k,j)=>not(k,.4,ac&&ac.currentTime+j*.085))},
  bitis(){[7,5,4,3,1,0].forEach((k,j)=>not(k,.4,ac&&ac.currentTime+j*.17))},
  altin(){[11,14,18].forEach((k,j)=>not(k,.2,ac&&ac.currentTime+j*.06))},
  tik(){not(7,.2)}};
})();
