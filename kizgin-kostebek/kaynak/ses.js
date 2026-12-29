// Bütün sesler anında üretilir, dosya yoktur
const Ses={ac:null,kapali:false,k:1,p:1,yr:{},mY:0,mZ:0,yT:-9,
 // art arda çalan ses gittikçe hafifler, ara verince toparlar: sn unutma süresi, en taban
 yor(a,sn,en){const t=this.ac.currentTime,q=this.yr[a]||(this.yr[a]={n:0,t});q.n=q.n*Math.exp((q.t-t)/sn)+1;q.t=t;return Math.max(en,1/(1+.07*(q.n-1)))},
 baslat(){if(this.ac){if(this.ac.state=='suspended')this.ac.resume();return}try{const A=this.ac=new(window.AudioContext||webkitAudioContext)();
  const k=A.createDynamicsCompressor();k.connect(A.destination);this.ana=A.createGain();this.ana.gain.value=this.kapali?0:1.05;this.ana.connect(k);
  const n=this.gur=A.createBuffer(1,A.sampleRate*2,A.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  // matkap: süzülmüş gürültü + motor
  this.mg=A.createGain();this.mg.gain.value=0;this.mf=A.createBiquadFilter();this.mf.type='bandpass';this.mf.frequency.value=500;this.mf.Q.value=.8;const b=A.createBufferSource();b.buffer=n;b.loop=true;b.connect(this.mf);this.mf.connect(this.mg);b.start();
  this.mo=A.createOscillator();this.mo.type='sawtooth';this.mo.frequency.value=46;const lf=A.createBiquadFilter();lf.type='lowpass';lf.frequency.value=260;const g2=A.createGain();g2.gain.value=.55;this.mo.connect(lf);lf.connect(g2);g2.connect(this.mg);this.mo.start();this.mg.connect(this.ana);
  // derinlik uğultusu
  this.dg=A.createGain();this.dg.gain.value=0;this.d1=A.createOscillator();this.d2=A.createOscillator();this.d1.type=this.d2.type='triangle';const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=320;this.d1.connect(f);this.d2.connect(f);f.connect(this.dg);this.dg.connect(this.ana);this.d1.start();this.d2.start()}catch(e){this.ac=null}},
 sustur(v){this.kapali=v;if(this.ana)this.ana.gain.setTargetAtTime(v?0:1.05,this.ac.currentTime,.03)},
 nota(f,s=.2,v=.2,tip='triangle',bek=0,kay=0){const A=this.ac;if(!A||this.kapali)return;v*=this.k;f*=this.p;const t=A.currentTime+bek,o=A.createOscillator(),g=A.createGain();g.gain.value=0;o.type=tip;o.frequency.setValueAtTime(f,t);if(kay)o.frequency.exponentialRampToValueAtTime(Math.max(20,f*kay),t+s);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0006,t+s);o.connect(g);g.connect(this.ana);o.start(t);o.stop(t+s+.03)},
 hisir(s=.15,v=.2,f=900,bek=0,son=0,tip='lowpass'){const A=this.ac;if(!A||this.kapali)return;v*=this.k;f*=this.p;const t=A.currentTime+bek,b=A.createBufferSource(),q=A.createBiquadFilter(),g=A.createGain();g.gain.value=0;b.buffer=this.gur;q.type=tip;q.frequency.setValueAtTime(f,t);if(son)q.frequency.exponentialRampToValueAtTime(son,t+s);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.002);g.gain.exponentialRampToValueAtTime(.0006,t+s);b.connect(q);q.connect(g);g.connect(this.ana);b.start(t,Math.random());b.stop(t+s+.02)},
 // her katın toprağı: [süzgeç sıklığı, keskinlik, motor sesi, ses gücü]; guc: matkap seviyesi, motoru inceltir
 TOP:[[480,.8,58,.2],[260,1.6,48,.2],[1150,1.4,70,.16],[2300,3,82,.12],[820,2.2,64,.17],[380,.6,44,.22],[330,1.2,40,.22],[560,2.6,52,.17],[2900,1.8,76,.11],[300,.7,54,.17],[700,.5,88,.13],[240,1.5,36,.24]],
 motor(kazi,ucus,guc,kat){if(!this.ac)return;const t=this.ac.currentTime,k=this.TOP[kat]||this.TOP[0],dt=Math.max(0,Math.min(.1,t-this.mZ));this.mZ=t;this.mY=Math.max(0,Math.min(1,this.mY+(kazi?dt/25:-dt/10)));/* uzun kazıda geri çekilir, devri hafif gezinir */const gz=1+.025*Math.sin(t*.9)+.02*Math.sin(t*2.3);this.mg.gain.setTargetAtTime(kazi?k[3]*.55*(1-.3*this.mY):ucus?.06:0,t,.05);this.mf.Q.setTargetAtTime(kazi?k[1]:.8,t,.05);this.mf.frequency.setTargetAtTime(kazi?k[0]*(1+guc*.03):220,t,.06);this.mo.frequency.setTargetAtTime(kazi?k[2]*(1+guc*.075)*gz:ucus?96:44,t,.08)},
 // kazarken ucun altından çıkan kısa çıtırtı
 citir(kat,guc){const g=.8+guc*.03,r=Math.random();[()=>this.hisir(.03,.1,700+r*500),()=>this.nota(150+r*60,.05,.07,'sine',0,.6),()=>this.hisir(.02,.13,2600+r*1600,0,0,'bandpass'),()=>this.nota(1500+r*1500,.05,.025,'sine'),()=>this.nota(520+r*260,.025,.06,'triangle',0,.7),()=>this.hisir(.07,.07,4200,0,1500,'highpass'),()=>{this.nota(85+r*30,.05,.12,'sine',0,.7);this.nota(380+r*120,.035,.05,'triangle',0,.7)},()=>this.nota(240+r*200,.05,.06,'sine',0,1.9),()=>this.hisir(.02,.09,6000+r*2000,0,0,'highpass'),()=>this.hisir(.06,.12,900,0,300),()=>this.nota(300+r*120,.12,.035,'sine',0,.8),()=>{this.nota(60+r*12,.09,.16,'sine',0,.6);this.nota(300+r*60,.05,.05,'triangle',0,.6)}][kat]?.(g)},
 // müzik: her katın kendi gamı ve kalıbı var; ambar doldukça davul ve üst ses eklenir
 muzikYok:false,
 muzik(kat,acik,dolu){const A=this.ac;if(!A||this.kapali||this.muzikYok||!acik){this.mzT=0;return}const t=A.currentTime;if(!this.mzT||this.mzT<t-.3){this.mzT=t+.05;this.mzN=0}
  const G=[[0,2,4,7,9],[0,3,5,7,10],[0,2,5,7,9],[0,4,6,7,11],[0,2,3,7,8],[0,1,5,7,8],[0,3,5,6,10],[0,1,4,6,9],[0,2,3,7,11],[0,2,4,6,9],[0,4,7,9,11],[0,1,3,7,8]][kat]||[0,2,4,7,9],kok=[110,98,87.3,103.8,82.4,73.4,65.4,92.5,61.7,87.3,116.5,55][kat]||110,ad=60/(86+kat*2+dolu)/2;
  this.k=.62;while(this.mzT<t+.12){const n=this.mzN++,b=this.mzT-t,h=n%16,o=n>>4,bol=o>>3,/* sekiz ölçülük bölümler: her bölümde ezgi değişir, üç bölümde bir ezgi susar */sus=bol%3==2&&dolu<4,z=(a,k)=>{const q=Math.sin((kat+1)*12.9+a*78.2+k*37.7+bol*11.3)*43758.5;return q-Math.floor(q)},mola=bol%5==4&&o%8<4&&dolu<4/* dört ölçü tam sessizlik */,ses=(i,ok)=>kok*ok*2**((G[i%5]+12*(i/5|0))/12),kok_=[0,3,1,2][o%4];
   if(mola){this.mzT+=ad;continue}
   if(sus?h==0&&o%2==0:h%8==0||h==11)this.nota(ses(kok_,1),ad*2.6,.12,'triangle',b);
   if(!sus&&z(h,o%2)<(bol%3?.42:.5)&&(o%8)<7)this.nota(ses(Math.floor(z(h+20,o%2)*7)+kok_%2,4),ad*2.2,.045,'sine',b);
   if(dolu>3&&h%4==2)this.hisir(.03,.07,6500,b,0,'highpass');if(dolu>6&&h%8==0)this.nota(92,.12,.26,'sine',b,.45);if(dolu>8&&h%2==0)this.nota(ses(Math.floor(z(h+50,o%4)*8),8),ad*.9,.026,'triangle',b);
   this.mzT+=ad}this.k=1},
 ortam(kat,acik,isi){if(!this.ac)return;const k=[110,98,87.3,103.8,82.4,73.4,65.4,92.5,61.7,87.3,116.5,55][kat]||110,t=this.ac.currentTime;this.d1.frequency.setTargetAtTime(k,t,.8);this.d2.frequency.setTargetAtTime(k*1.498+isi*.03,t,.8);this.dg.gain.setTargetAtTime(acik?.05:0,t,.6);
  if(acik&&t>(this.sn||0)){this.sn=t+2+Math.random()*4.4;const s=[1,1.2,1.5,1.78,2,2.4,3][Math.random()*7|0];this.nota(k*2*s,1.8,.035,'sine');this.nota(k*4*s,1.1,.012,'sine',.25)}},
 // kırılma sesi her katta başka bir maddedir: toprak, kil, taş, kristal, kemik, kor, in, kükürt, cam, mantar, ay, kalp
 kir(kat){const N=(...a)=>this.nota(...a),H=(...a)=>this.hisir(...a),r=Math.random();[
  ()=>{H(.13,.28,900,0,140);N(105,.09,.16,'square',0,.5)},
  ()=>{H(.12,.2,500,0,120);N(190,.13,.22,'sine',0,.35);N(260,.07,.08,'sine',.06,1.6)},
  ()=>{H(.05,.34,3200,0,900,'bandpass');N(210,.05,.16,'square',0,.6);H(.09,.12,1500,.06,500,'bandpass')},
  ()=>{const f=[1319,1568,1760,2093][r*4|0];N(f,.4,.08,'sine');N(f*1.5,.3,.04,'sine',.05);H(.05,.12,5000,0,0,'highpass')},
  ()=>{N(720+r*120,.05,.2,'triangle',0,.75);N(520+r*90,.06,.17,'triangle',.06,.7);H(.03,.12,2400,0,0,'bandpass')},
  ()=>{H(.28,.13,5200,0,1400,'highpass');H(.1,.24,600,0,120);N(80,.12,.18,'sine',0,.5)},
  ()=>{N(92,.2,.3,'sine',0,.5);N(330,.1,.24,'triangle',0,.65);H(.09,.3,1400,0,300)},
  ()=>{H(.16,.14,1900,0,600,'bandpass');N(230,.09,.14,'sine',0,2.1);N(330,.08,.1,'sine',.07,1.9)},
  ()=>{H(.06,.2,7000,0,3000,'highpass');[2637,3136,3729].forEach((f,i)=>N(f*(.96+r*.08),.13,.04,'sine',i*.028))},
  ()=>{H(.16,.2,420,0,160);N(300,.09,.13,'sine',0,1.7)},
  ()=>{N(196,.5,.13,'sine',0,.72);H(.2,.07,900,0,300);N(392,.4,.03,'sine',.05)},
  ()=>{N(66,.13,.36,'sine',0,.6);N(58,.16,.3,'sine',.13,.6);N(330,.1,.4,'triangle',0,.65);N(290,.12,.3,'triangle',.13,.65);H(.09,.4,1300,0,260)}][kat]?.()},
 cam(n){for(let i=0;i<Math.min(14,n);i++){this.nota(1800+Math.random()*2400,.18,.045,'sine',i*.045);this.hisir(.05,.12,6500,i*.045,2500,'highpass')}},
 vagon(){this.hisir(1.6,.2,900,0,1800,'bandpass');for(let i=0;i<14;i++)this.nota(i%2?180:150,.05,.16,'square',.35+i*.085,.7)},
 hazirlik(ad){const f={kol:150,lazer:660,top:300,dalga:110,tas:220}[ad]||300;for(let i=0;i<3;i++)this.nota(f*(1+i*.12),.12,.13,'square',i*.16);if(ad=='lazer')this.nota(500,.8,.07,'sawtooth',0,3)},
 // ninni: altı dize, her bekçi birini bırakır; -1 hepsini baştan sona çalar
 NIN:[[7,4,7,4],[5,5,2,0],[4,7,12,9],[7,5,4,2],[9,7,5,4],[2,4,2,0]],
 ninni(b){const L=b<0?this.NIN.flat():this.NIN[b],h=b<0?.36:.42;L.forEach((n,i)=>{const f=392*2**(n/12);this.nota(f,1.1,.15,'sine',i*h);this.nota(f*2,.8,.045,'triangle',i*h+.02);if(i%4==0)this.nota(f/2,1.8,.09,'sine',i*h)})},
 kagit(){this.hisir(.12,.18,5200,0,2600,'highpass');this.hisir(.16,.14,4200,.13,6200,'highpass');[0,4,9].forEach((n,i)=>this.nota(523*2**(n/12),.5,.07,'triangle',.3+i*.11))},
 buldu(ye){(ye?[0,5,9,12]:[0,5]).forEach((n,i)=>this.nota(587*2**(n/12),.16,.08,'triangle',i*.07))},
 motorAc(){for(let i=0;i<4;i++)this.nota(70+i*18,.14,.2,'sawtooth',i*.17,1.3);this.nota(110,1,.16,'sawtooth',.7,2)},
 zipla(){this.nota(190,.3,.24,'sine',0,3.2);this.nota(380,.2,.08,'triangle',.05,2)},
 buhar(){this.hisir(1.2,.2,3500,0,6500,'highpass');this.nota(260,.6,.08,'sine',0,2)},
 isik(){[0,4,7,11,14,19].forEach((n,i)=>this.nota(880*2**(n/12),.9,.06,'sine',i*.05))},
 nabiz(){for(const[f,b,v]of[[56,0,1],[50,.24,.8]]){this.nota(f,.22,.4*v,'sine',b,.7);this.nota(f*4,.13,.13*v,'triangle',b,.6)}},
 // büyük buluntu: b 0..4, kutlama gittikçe zenginleşir
 kutla(b){const m=[0,4,7,12,16,19,24].slice(0,3+b);m.forEach((n,i)=>{this.nota(523*2**(n/12),.3,.12,'square',i*.06);this.nota(1047*2**(n/12),.35,.05,'sine',i*.06)});if(b>1)this.hisir(.6,.1,2500,.1,8000,'highpass');if(b>2)this.alkis();if(b>0)this.nota(98,.4,.3,'sine',0,.5)},
 maden(i,n){const f=392*2**([0,2,4,7,9,12,14,16,19,21,24,26,28,31,33][i]/12);const u=[2,2,1.5,3,2.5][Math.random()*5|0];this.nota(f,.2+Math.random()*.06,.18);this.nota(f*u,.35,.17/u,'sine',.04+Math.random()*.03)},
 kayna(n,guc){const m=[0,3,7,10,12,15,19,22,24],r=262*2**(m[Math.min(8,n-1)]/12);this.nota(r,.45,.22,'triangle');this.nota(r*1.5,.45,.14,'sine',.04);this.nota(r*2,.6,.1,'sine',.08);this.hisir(.3,.12,2600,0,600,'bandpass');if(guc)this.nota(r/2,.5,.2,'sawtooth',0,.98)},
 kesif(){[0,4,7,12,16,19].forEach((n,i)=>this.nota(392*2**(n/12),.6,.16,'triangle',i*.075))},
 kat(){[0,7,12,15].forEach((n,i)=>{this.nota(130.8*2**(n/12),1.7,.16,'triangle',i*.17);this.nota(65.4*2**(n/12),1.9,.12,'sine',i*.17)})},
 para(i,g=1){const f=660*2**(Math.min(i,16)/12);this.nota(f,.12,.13*g,'square');this.nota(f*1.5,.25,.1*g,'sine',.05)},
 patla(){this.hisir(1.3,.8,1400,0,50);this.nota(90,.9,.6,'sine',0,.3);this.hisir(.3,.4,5000,0,800,'highpass')},
 gaz(){this.hisir(.6,.55,1900,0,90);this.nota(130,.4,.4,'sine',0,.35)},
 telsiz(){this.hisir(.12,.12,2400,0,0,'bandpass');[520,430,560,480].forEach((f,i)=>this.nota(f,.07,.07,'square',.12+i*.09));this.hisir(.1,.1,2400,.5,0,'bandpass')},
 su(){for(let i=0;i<5;i++)this.nota(500+Math.random()*600,.12,.1,'sine',i*.05,1.7);this.hisir(.7,.14,5000,0,900,'highpass')},
 alarm(s){this.nota(s?880:620,.11,.11,'square');if(s)this.nota(660,.11,.11,'square',.13)},
 vinc(){this.nota(90,.7,.22,'sawtooth',0,3);this.hisir(.5,.15,500,0,2400,'bandpass')},
 tik(){this.nota(520,.05,.1,'square')},hayir(){this.nota(190,.12,.16,'square',0,.7)},
 al(){this.nota(330,.1,.16,'square');this.nota(494,.12,.16,'square',.08);this.nota(660,.3,.16,'triangle',.16)},
 deklansor(){this.hisir(.04,.5,5200,0,0,'highpass');this.nota(1500,.03,.12,'square');this.hisir(.06,.4,3800,.09,0,'highpass');this.hisir(.5,.09,900,.2,2600,'bandpass')},
 dok(o){this.hisir(.12,.13,700+o*1500,0,500+o*1500,'bandpass');this.nota(240+o*420,.09,.07,'sine',0,1.25)},
 vida(){for(let i=0;i<5;i++)this.hisir(.035,.3,2600+i*200,i*.05,0,'bandpass');this.nota(150,.18,.3,'square',.27,.6);[0,7,12].forEach((n,i)=>this.nota(523*2**(n/12),.35,.15,'triangle',.32+i*.07))},
 cekic(){this.nota(900+Math.random()*300,.05,.1,'square',0,.6);this.hisir(.04,.2,4200,0,0,'highpass')},
 dusur(){[700,560,640].forEach((f,i)=>this.nota(f,.05,.12,'square',i*.09,.8));this.nota(210,.16,.25,'sine',.3,.7);this.nota(660,.25,.13,'triangle',.4)},
 kapak(){this.hisir(.16,.2,500,0,1700,'bandpass');this.nota(120,.1,.14,'square',.02,1.4)},
 muhur(){this.nota(70,.22,.6,'sine',.16,.5);this.hisir(.09,.5,900,.16,200);this.nota(988,.3,.09,'triangle',.34);this.nota(1319,.4,.09,'triangle',.42)},
 ping(q){this.nota(900+q*700,.16,.05+q*.05,'sine')},
 yolla(){this.nota(110,1,.16,'sawtooth',0,2.4);for(let i=0;i<6;i++)this.hisir(.03,.14,2400,i*.12,0,'bandpass')},
 alkis(){for(let i=0;i<14;i++)this.hisir(.05,.12+Math.random()*.08,1800+Math.random()*1500,i*.055+Math.random()*.03,0,'bandpass')},
 pisti(){[988,1319].forEach((f,i)=>{this.nota(f,.7,.14,'sine',i*.16);this.nota(f*2.01,.4,.05,'sine',i*.16)})},
 tepsi(){this.hisir(.18,.25,1800,0,3200,'bandpass');this.nota(300,.12,.2,'square',.16,.6);this.hisir(.7,.12,700,.2,1900,'bandpass')},
 seviye(){[0,4,7,12].forEach((n,i)=>this.nota(523*2**(n/12),.28,.13,'square',i*.07));this.nota(1047,.7,.12,'triangle',.3)},
 sonar(){this.nota(1250,1.2,.2,'sine',0,.8);this.nota(1250,1,.07,'sine',.35,.8)},
 fare(){for(let i=0;i<4;i++)this.nota(1700+i*180,.06,.09,'square',i*.07,1.3)},
 // kaynak başladı: tutuşma, titrek cızırtı, trafo uğultusu
 kaynak(){this.hisir(.09,.3,1500,0,4200,'bandpass');for(let i=0,t=.06;i<20;i++){this.hisir(.03+Math.random()*.05,.1+Math.random()*.16,3000+Math.random()*3200,t,0,'bandpass');t+=.025+Math.random()*.05}this.nota(100,1.1,.07,'sawtooth',.05,.96);this.nota(202,1.1,.03,'square',.05,.96)},
 // kaynak bitti: örse bir hafif, bir tok vuruş
 ors(){[[0,.55,1.04],[.17,1,1]].forEach(([b,v,p])=>{this.hisir(.025,.3*v,4200,b,0,'bandpass');[[620,.9,.12],[1711,1.1,.07],[2480,.5,.04],[3348,.6,.025]].forEach(([f,s,g])=>this.nota(f*p,s*v,g*v,'sine',b));this.nota(180,.07,.2*v,'triangle',b,.6)})},
 // takas: iki tahta tokuşur, küçük bir ezgi; k verilirse gelen malzemenin düşme sesi
 takas(k){[0,.12].forEach((b,i)=>{this.nota(330+i*70,.07,.3,'triangle',b,.75);this.nota(820+i*160,.04,.1,'sine',b,.8);this.hisir(.03,.25,1100,b,0,'bandpass')});[7,4,9,12].forEach((n,i)=>{const f=392*2**(n/12),b=.27+i*.12+(i==3?.04:0);this.nota(f,.3+(i==3)*.3,.15,'triangle',b);this.nota(f*2,.2,.04,'sine',b)});if(k)this.mal(k,.72)},
 // malzemelerin düşme sesleri: [perde, süre, biçim, gürültü sıklığı, sekme sayısı]
 MSES:{kalas:[190,.08,'square',600,3],civi:[2500,.1,'sine',6000,4],vida:[1750,.09,'triangle',4500,3],disli:[740,.35,'triangle',2400,2],zincir:[1450,.06,'triangle',3600,7],somun:[1180,.28,'triangle',3300,3],bileme:[250,.1,'square',950,1],levha:[330,.7,'triangle',1800,2],piston:[165,.16,'square',800,2],boru:[430,.45,'sine',1000,2]},
 mal(k,b=0){const q=this.MSES[k];if(q){for(let i=0,t=b,v=1;i<q[4];i++){this.nota(q[0]*(1+i*.04),q[1],.17*v,q[2],t,.9);this.nota(q[0]*2.76,q[1]*.6,.05*v,'sine',t);this.hisir(.025,.18*v,q[3],t,0,'bandpass');t+=.13*v;v*=.72}}
  else if(k=='yay')for(let i=0;i<5;i++)this.nota(260+i*50,.09,.17-i*.025,'triangle',b+i*.075,i%2?.6:1.7);
  else if(k=='pervane')for(let i=0;i<8;i++)this.hisir(.045,.2-i*.018,700+i*90,b+i*i*.009+i*.035,0,'bandpass');
  else{this.nota(560,.22,.1,'sawtooth',b,1.5);this.nota(840,.16,.07,'triangle',b+.2,.7);this.hisir(.04,.24,1600,b+.38,0,'bandpass');this.nota(210,.08,.2,'square',b+.38,.7)}},
 // malzemeyle yükseltme: hızlanan vidalama, tok oturma, onay
 monte(){let t=0;for(let i=0;i<9;i++){this.hisir(.022,.26,2000+i*190,t,0,'bandpass');this.nota(300+i*28,.03,.08,'square',t);t+=.085-i*.005}t+=.05;this.nota(98,.24,.45,'sine',t,.5);this.nota(294,.11,.24,'triangle',t,.55);this.hisir(.07,.4,900,t,220);this.nota(1240,.3,.05,'sine',t+.01);[0,7,16].forEach((n,i)=>this.nota(392*2**(n/12),.4+i*.1,.13,'triangle',t+.2+i*.09))},
 // bina kuruldu: çekiçler 0, .22, .44, .55 ve .77 saniyede, açılış ezgisi 1.02'de başlar
 kur(){[0,.22,.44,.55,.77].forEach((b,i)=>{const v=i==4?1:.7;this.nota(i%2?420:360,.06,.26*v,'triangle',b,.65);this.nota(1500+i*60,.05,.06*v,'sine',b);this.hisir(.035,.36*v,1700,b,0,'bandpass');if(i==4)this.nota(110,.2,.3,'sine',b,.5)});[[0,0],[4,.11],[7,.22],[12,.36],[9,.5],[12,.61],[16,.74]].forEach(([n,b],i)=>{const f=392*2**(n/12);this.nota(f,i==6?.8:.24,.13,'triangle',1.02+b);this.nota(f*2,i==6?.6:.14,.035,'sine',1.02+b)});[0,7].forEach(n=>this.nota(196*2**(n/12),.9,.08,'triangle',1.76))},
 // yeni yer hazır: soru gibi yukarıda asılı kalan üç nota
 teklif(){[4,2,9].forEach((n,i)=>{const f=523*2**(n/12),b=i*.17;this.nota(f,i==2?.75:.2,.15,'triangle',b,i==2?1.02:0);this.nota(f*2,i==2?.5:.12,.03,'sine',b)})},
 // parmakla yön değişti: duyulur duyulmaz tık, saniyede en çok altı kez
 yon(){const t=this.ac?this.ac.currentTime:0;if(t-this.yT<.16)return;this.yT=t;this.hisir(.016,.1,2100,0,0,'bandpass');this.nota(640,.022,.02,'sine')},
 lav(){this.hisir(.7,.4,2600,0,240);this.nota(150,.35,.25,'sawtooth',0,.5)}};
// ölçülen yüksekliklere göre denge: kırılma sesi matkabın üstünde duyulsun, uyarılar kaybolmasın, kutlamalar kulak tırmalamasın
{const G={kir:k=>[4.2,2.6,3.4,1.1,1.7,1.6,2.1,2.1,1.9,4.4,1.4,.85][k]||1,alarm:s=>s?2:4.2,tik:3,hayir:3,kapak:2.4,cekic:2.6,alkis:1.6,buldu:1.4,maden:1.25,para:1.2,kesif:.7,kutla:.72,sonar:.6,buhar:.7,isik:.75,seviye:.8,pisti:.8,vida:.85,kat:.85,ors:.72,kaynak:1.35,yon:4,mal:k=>({pervane:3,bileme:2.8,yay:1.5,kalas:1.5,piston:1.4,somun:.8,civi:.8}[k]||1)};
// sık çalanlar: [perde oynaması (sent), hafifleme süresi, en düşük güç]
const SK={kir:[45,5,.62],citir:[60,6,.55],maden:[9,8,.62],cekic:[30,5,.55],dok:[15,4,.65],para:[8,3,.75],tik:[25,3,.7],hayir:[20,5,.6],ping:[12,12,.5],alarm:[0,14,.7],kesif:[0,30,.75],vida:[20,10,.7],dusur:[25,10,.7],mal:[25,10,.8],yon:[80,4,.5]};
for(const a of new Set([...Object.keys(G),...Object.keys(SK)])){const f=Ses[a],m=G[a]||1,q=SK[a];Ses[a]=function(...x){if(!this.ac||this.kapali)return;const e=this.k,p=this.p;this.k=e*(typeof m=='function'?m(x[0]):m)*(q?this.yor(a,q[1],q[2]):1);if(q)this.p=p*2**((Math.random()*2-1)*q[0]/1200);f.apply(this,x);this.k=e;this.p=p}}}
