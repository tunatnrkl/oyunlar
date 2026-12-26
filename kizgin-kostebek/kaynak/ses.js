// Bütün sesler anında üretilir, dosya yoktur
const Ses={ac:null,kapali:false,
 baslat(){if(this.ac){if(this.ac.state=='suspended')this.ac.resume();return}try{const A=this.ac=new(window.AudioContext||webkitAudioContext)();
  const k=A.createDynamicsCompressor();k.connect(A.destination);this.ana=A.createGain();this.ana.gain.value=this.kapali?0:.55;this.ana.connect(k);
  const n=this.gur=A.createBuffer(1,A.sampleRate*2,A.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  // matkap: süzülmüş gürültü + motor
  this.mg=A.createGain();this.mg.gain.value=0;this.mf=A.createBiquadFilter();this.mf.type='bandpass';this.mf.frequency.value=500;this.mf.Q.value=.8;const b=A.createBufferSource();b.buffer=n;b.loop=true;b.connect(this.mf);this.mf.connect(this.mg);b.start();
  this.mo=A.createOscillator();this.mo.type='sawtooth';this.mo.frequency.value=46;const lf=A.createBiquadFilter();lf.type='lowpass';lf.frequency.value=260;const g2=A.createGain();g2.gain.value=.55;this.mo.connect(lf);lf.connect(g2);g2.connect(this.mg);this.mo.start();this.mg.connect(this.ana);
  // derinlik uğultusu
  this.dg=A.createGain();this.dg.gain.value=0;this.d1=A.createOscillator();this.d2=A.createOscillator();this.d1.type=this.d2.type='triangle';const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=320;this.d1.connect(f);this.d2.connect(f);f.connect(this.dg);this.dg.connect(this.ana);this.d1.start();this.d2.start()}catch(e){this.ac=null}},
 sustur(v){this.kapali=v;if(this.ana)this.ana.gain.setTargetAtTime(v?0:.55,this.ac.currentTime,.03)},
 nota(f,s=.2,v=.2,tip='triangle',bek=0,kay=0){const A=this.ac;if(!A||this.kapali)return;const t=A.currentTime+bek,o=A.createOscillator(),g=A.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);if(kay)o.frequency.exponentialRampToValueAtTime(Math.max(20,f*kay),t+s);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0006,t+s);o.connect(g);g.connect(this.ana);o.start(t);o.stop(t+s+.03)},
 hisir(s=.15,v=.2,f=900,bek=0,son=0,tip='lowpass'){const A=this.ac;if(!A||this.kapali)return;const t=A.currentTime+bek,b=A.createBufferSource(),q=A.createBiquadFilter(),g=A.createGain();b.buffer=this.gur;q.type=tip;q.frequency.setValueAtTime(f,t);if(son)q.frequency.exponentialRampToValueAtTime(son,t+s);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0006,t+s);b.connect(q);q.connect(g);g.connect(this.ana);b.start(t,Math.random());b.stop(t+s+.02)},
 motor(kazi,ucus,isi,kat){if(!this.ac)return;const t=this.ac.currentTime;this.mg.gain.setTargetAtTime(kazi?.2:ucus?.1:.0,t,.05);this.mf.frequency.setTargetAtTime(kazi?420+kat*110+isi*4:220,t,.08);this.mo.frequency.setTargetAtTime((kazi?58:ucus?96:44)+isi*.3,t,.08)},
 ortam(kat,acik,isi){if(!this.ac)return;const k=[110,98,87.3,103.8,82.4,73.4,65.4,92.5,61.7,87.3,116.5,55][kat]||110,t=this.ac.currentTime;this.d1.frequency.setTargetAtTime(k,t,.8);this.d2.frequency.setTargetAtTime(k*1.498+isi*.03,t,.8);this.dg.gain.setTargetAtTime(acik?.05:0,t,.6);
  if(acik&&t>(this.sn||0)){this.sn=t+1.3+Math.random()*2.6;const s=[1,1.2,1.5,1.78,2,2.4,3][Math.random()*7|0];this.nota(k*2*s,1.8,.035,'sine');this.nota(k*4*s,1.1,.012,'sine',.25)}},
 kir(kat){this.hisir(.12,.26,900-kat*50,0,140);this.nota(110-kat*6,.09,.16,'square',0,.5)},
 maden(i,n){const f=392*2**([0,2,4,7,9,12,14,16,19,21,24,26,28,31,33][i]/12);this.nota(f,.22,.2);this.nota(f*2,.35,.09,'sine',.05)},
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
 pisti(){[988,1319].forEach((f,i)=>{this.nota(f,.7,.14,'sine',i*.16);this.nota(f*2.01,.4,.05,'sine',i*.16)})},
 tepsi(){this.hisir(.18,.25,1800,0,3200,'bandpass');this.nota(300,.12,.2,'square',.16,.6);this.hisir(.7,.12,700,.2,1900,'bandpass')},
 seviye(){[0,4,7,12].forEach((n,i)=>this.nota(523*2**(n/12),.28,.13,'square',i*.07));this.nota(1047,.7,.12,'triangle',.3)},
 sonar(){this.nota(1250,1.2,.2,'sine',0,.8);this.nota(1250,1,.07,'sine',.35,.8)},
 fare(){for(let i=0;i<4;i++)this.nota(1700+i*180,.06,.09,'square',i*.07,1.3)},
 lav(){this.hisir(.7,.4,2600,0,240);this.nota(150,.35,.25,'sawtooth',0,.5)}};
