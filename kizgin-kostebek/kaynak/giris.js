// Kontrol: parmak, klavye ve dokunuş. giris() her karede yönü verir: {x:-1..1,y:-1..1}
const $=i=>document.getElementById(i),tv=$('tv'),g=tv.getContext('2d'),ANAH='kizgin-kostebek-2';
// joystick: parmağın değdiği yerde çıkar, yeri kaymaz, bırakınca kaybolur
let dok=null,bas=null,tikYok=false;const KOL=40,tus=new Set(),TUS={ArrowUp:1,KeyW:1,ArrowRight:2,KeyD:2,ArrowDown:3,KeyS:3,ArrowLeft:4,KeyA:4},SIFIR={x:0,y:0};
const bos=()=>{tus.clear();dok=bas=null};
// yanlara çapraz uçulur; kazmak için parmak belirgin biçimde aşağıda olmalı
function vek(dx,dy){const u=Math.hypot(dx,dy)||1,a=dx/u,b=dy/u;return b>.72?{x:0,y:1}:{x:Math.abs(a)>.38?Math.sign(a):0,y:b<-.38?-1:0}}
function giris(){if(tus.size)return{x:(tus.has(2)?1:0)-(tus.has(4)?1:0),y:tus.has(1)?-1:tus.has(3)?1:0};if(!dok)return SIFIR;const dx=dok.x-dok.x0,dy=dok.y-dok.y0;return Math.hypot(dx,dy)<11?SIFIR:vek(dx,dy)}
const oynar=()=>oy.s.mod=='oyun'&&!dur&&!asT&&$('acilis').hidden,EK={KeyF:'yedek',KeyR:'tamir',KeyX:'dinamit',KeyC:'buyuk',KeyV:'yildiz',KeyQ:'isin',KeyM:'aktar'};
addEventListener('keydown',e=>{Ses.baslat();const y=TUS[e.code];if(y&&oynar()){e.preventDefault();tus.add(y);return}if(e.repeat||e.target.tagName=='BUTTON'&&(e.code=='Space'||e.code=='Enter'))return;
 if(e.code=='Escape'||e.code=='KeyP'){!$('perde').hidden&&$('dv')?$('dv').click():bin?kapaBina():$('mola').click()}else if(e.code=='KeyH'&&oynar())haritaAc();else if(EK[e.code]&&oynar())kullan(EK[e.code]);else if(e.code=='Space'||e.code=='KeyE'){e.preventDefault();if(!$('acilis').hidden)$('basla').click();else if(bin=='alim'&&oy.satDeger)$('ic').querySelector('[data-h]')?.click();else if(bin)kapaBina();else if(!bin&&oynar())istBas()}else if(e.code=='KeyJ'&&oynar())defterAc()});
addEventListener('keyup',e=>tus.delete(TUS[e.code]));addEventListener('blur',bos);
tv.addEventListener('pointerdown',e=>{Ses.baslat();if(!oynar()||dok)return;try{tv.setPointerCapture(e.pointerId)}catch(_){}dok={id:e.pointerId,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,t:performance.now()}});
// kısa dokunuş: önünde durduğun istasyonun kendisine basmak da düğmesi gibi çalışır
const binaTik=d=>{if(!d.t||performance.now()-d.t>380||Math.hypot(d.x-d.x0,d.y-d.y0)>11||!REN.has(oy.bina)||bin||!oynar())return;const x=(bnX(oy.bina)-C.ox+.5)*C.B,y=(1-C.oy)*C.B;if(Math.abs(d.x-x)<C.B*1.9&&d.y<y+4&&d.y>y-C.B*4.2)istBas()};
// mahzenin üstünde dokunuş düğmeye basar, sürükleyiş makineyi yürütür
$('dukkan').addEventListener('pointerdown',e=>{tikYok=false;if(oynar()&&!dok&&!bas)bas={id:e.pointerId,x0:e.clientX,y0:e.clientY}});
$('dukkan').addEventListener('click',e=>{if(tikYok){e.stopPropagation();e.preventDefault();tikYok=false}},true);
addEventListener('pointermove',e=>{if(bas&&e.pointerId==bas.id&&Math.hypot(e.clientX-bas.x0,e.clientY-bas.y0)>14){dok={...bas};bas=null;tikYok=true}if(dok&&e.pointerId==dok.id){dok.x=e.clientX;dok.y=e.clientY}});
for(const a of['pointerup','pointercancel'])addEventListener(a,e=>{if(bas&&e.pointerId==bas.id)bas=null;if(dok&&e.pointerId==dok.id){const d=dok;dok=null;if(a=='pointerup')binaTik(d)}});
