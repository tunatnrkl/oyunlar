/* AUDIT LOG (yeni kanıt olmadan buradaki ayarı değiştirme ya da geri alma)
2026-12-25 Juice: boş yere, kömüre, müşteri geçişinde ve kart kilidinde dokunuş karşılıksız → aynı karede halka ve tık sesi, kartta basılma; neden: ölçümde bu dört girdi 350 ms içinde hiçbir tepki vermiyordu
2026-12-25 Stabilite: kazanç yalnızca müşteri bitince yazılıyordu → sayfa gizlenirken ve kapanırken de yazılıyor; neden: müşteri ortasında kapatınca 9 patlama, 46 puan ve 9'luk zincir kayda 0 geçiyordu
2026-12-25 Tam denetim. Gerçek sayfa 390x844, iyi (önizlemeye bakan) ve rastgele bot 100'er el, hamle 1 sn + oyunun kendi süresi. Eşiğe %10'dan yakın = KALDI
2026-12-25 Hook: 30 sn içinde büyük ödül %94,5 (rastgele %89, ilk kez oynayan %79) → %99,5 (%99, %100); neden: ilk tava seyrekti. İlk tava 30 mısır, ilk hedef 70 → 40
2026-12-25 Flow, boşluk: en uzun ödülsüz süre 13,2 → 8,5 sn; neden: yakacak şey kalmasa da tava 1,3 sn bekliyordu (artık 0,3), seçim ekranı 1,7 → 1 sn, 12. müşteride ilk 6 patlama 0 → yarım puan
2026-12-25 Flow, kaçınılmaz kayıp: iyi botun 350 kaybında ilk 12 müşteride 12 → 2; neden: 9. müşterinin hedefi eksik kıvılcımı saymıyordu. Hedef 9-12: 8000, 15000, 25000, 42000 → 5300, 12000, 20000, 34000. HÂLÂ KALDI (1): kalan 2 el 11. müşteride, gece seansında da 3
2026-12-25 Restart: 2 dokunuş → 1 dokunuş, 0,64 sn; neden: açılış sosu ekranı araya giriyordu, sos 2. müşteriden sonraya alındı
2026-12-25 HÂLÂ KALDI (1) Ödül aralığı: el içi en uzun/ortalama, iyi botta p90 2,80 → 2,73 (eşik 3, pay için 2,70), ellerin %4'ü 3'ü aşıyor; neden: uzun zincirin sonu ile seçim ekranları üst üste biniyor
2026-12-25 HÂLÂ KALDI (1) Gerilim: iki bot birlikte medyan 5 → 6, ama yalnız rastgele botta 2; neden: rastgele oyuncu 2-3. müşteride eleniyor
2026-12-25 Denendi, işe yaramadı: çuvalı yeniden doldurma (iyi oyuncuya çok kolay), sosu sıraya koyma, yağmur aralığını sabitleme ya da 10'da başlatma, son kıvılcım eşiği 0,5
2026-12-25 ÖLÇÜLEMEDİ: gerçek telefonda akıcılık, seslerin kulağa nasıl geldiği
2026-12-26 Game feel turu. Zayıftan güçlüye: combo escalation, tension-release, goal gradient, clutch, ödül aralığı, flow, juice, agency, hook, restart. A/B aynı tohum, 100'er el; kurallar değişmedi, skor ve eleme dağılımı aynı kaldı
2026-12-26 Combo: 24. patlamadan sonraki sesin %100'ü aynı tepe notaydı (7050 Hz) → %3, tepe 3525 Hz; 40+ patlamada ses gücü 0,51 → 0,92; 10/20/35/55/80'de tını katmanı, akor, halka, büyüyen ×N; neden: perde z=24'te tavana vuruyordu
2026-12-26 Gerilim: hedefe %70+ ya da son kıvılcımda yükselen ses 0,5 → 6,1/an (davul hızlanır, kenar kararır, kova titrer, dolunca patlama ve beyaz parlama); neden: yaklaşırken hiçbir sinyal yoktu
2026-12-26 Hedef: kovada "X kaldı", dolan kısım canlı, boş kısım soluk (değişen piksel 0→%35: 13 → 17); hedefe varmayan zincirde kalan puan yazar, son kıvılcımda "Müthiş" yerine "Yetmedi!"; neden: kova %0 ile %33'te neredeyse aynıydı
2026-12-26 Denendi, işe yaramadı: kenar karartmasını her karede tuvale boyamak (4x yavaş işlemcide çizim +%25; ayrı CSS katmanı yapıldı), kırmızı kenar (turuncu ateş zemininde görünmüyor), ×N'i %92 opak yapmak (mısırları bastırıyor), boş kısmı soldurmadan yalnız dolguyu koyulaştırmak (fark az)
2026-12-26 ÖLÇÜLEMEDİ: oyuncunun gerçekten daha çok oynayıp oynamayacağı; bot hissi ölçmez, telefonda dinlenmedi
2026-12-27 Tek seçim ekranı: müşteri başına ekran 2,20 → 1,25 (sos ve mısır sırayla, fazla sos yerine +1 kıvılcım), mısır kartı 2 kat, HEDEF 3. müşteriden sonra yumuşadı; iyi bot medyan 8 → 7-8, ilk kez oynayan iyi bot 8 → 9, rastgele 3 → 3; ödül aralığı p90 (dar) 2,78 → 2,68. Bedeli: iyi/rastgele puan oranı 12 → 5-7 (ilk kez oynayanda 10,6 → 9,3)
2026-12-27 Denendi, işe yaramadı: ekranı azaltıp hedefi değiştirmemek (iyi bot 8 → 4), yalnız mısır kartını 2 kat yapmak (5), iki ekranı koruyup yalnız fazla sosu kaldırmak (6), sosları 200 patlamadan başlayarak açmak (ilk elde 5 yenilik, çok hızlı)
2026-12-27 HÂLÂ KALDI Kaçınılmaz kayıp: 120 kayıpta 5, ilk 12 müşteride 2; 12. müşterinin hedefini 8500 → 7200 yapmak düzeltmedi (2 → 2)
2026-12-27 Ateş dokunuşu: ateş modu bir bedava kıvılcım verir, zincir sönmeden kullanılmazsa yanar; neden: 30+ zincirde oyuncunun yapacak işi yoktu
2026-12-27 Soslar 800-19000 patlamada açılır (başta 8), günün tavası, el içinde rekor anı eklendi. Seri, kaçırma cezası, geri sayım bilerek YOK
*/
// ===== KURALLAR: ekrandan bağımsız simülasyon =====
const TAU=Math.PI*2,R=300,KR=17;
const kis=(v,a,b)=>v<a?a:v>b?b:v,uz=(a,b,c,d)=>Math.hypot(a-c,b-d);
// at: patlayınca fırlayan tanelerin açıları (tur cinsinden), n: karttan kaç tane gelir, r: 0 sık 1 seyrek 2 nadir
const TUR={
 sari:{ad:'Sarı Mısır',a:'Üç yöne fırlatır.',p:1,at:[0,1/3,2/3],c:'#ffc629',n:8,r:0},
 cin:{ad:'Cin Mısırı',a:'İki yöne, çok uzağa.',p:2,at:[0,.5],c:'#ff8a1f',men:2.1,n:6,r:0},
 aci:{ad:'Acı Mısır',a:'Yakınındakileri patlatır.',p:1,at:[],c:'#e5352b',n:4,r:0},
 yassi:{ad:'Yelpaze Mısır',a:'Beş taneyi tek yöne saçar.',p:2,at:[-.1,-.05,0,.05,.1],c:'#ffa6b8',n:6,r:0},
 inci:{ad:'Sedef Mısır',a:'İki darbe ister, 9 değer.',p:9,hp:2,at:[0,.25,.5,.75],c:'#e9f1ff',n:4,r:0},
 seker:{ad:'Şekerli Mısır',a:'Zincire +3.',p:1,at:[0,.5],c:'#ff5fa2',n:4,r:0},
 ikiz:{ad:'Çift Mısır',a:'Yerine iki sarı bırakır.',p:1,at:[.25,.75],c:'#a7d129',n:4,r:1},
 topac:{ad:'Topaç Mısır',a:'Dönerek sekiz tane saçar.',p:2,at:[],c:'#7a5cff',n:4,r:1},
 ayna:{ad:'Boynuz Mısır',a:'Dört tane delip geçer.',p:3,at:[],c:'#19b8b0',n:4,r:1},
 yildirim:{ad:'Şimşek Mısır',a:'Uzaktaki üç mısırı çarpar.',p:2,at:[],c:'#38a8ff',n:2,r:1},
 tohum:{ad:'Tohumluk',a:'Her patlayışta +2 değerlenir.',p:2,at:[0,1/3,2/3],c:'#b07a3a',n:2,r:1},
 miknatis:{ad:'Mıknatıs Mısır',a:'Önce çeker, sonra patlar.',p:3,at:[0,.2,.4,.6,.8],c:'#5b6478',n:2,r:1},
 dev:{ad:'Dev Koçan',a:'On yöne fırlatır, 6 değer.',p:6,at:[0,.1,.2,.3,.4,.5,.6,.7,.8,.9],c:'#ffb000',b:1.55,n:2,r:2},
 altin:{ad:'Altın Mısır',a:'Zincirle iki kez çarpılır.',p:1,at:[0,.5],c:'#ffe36b',n:2,r:2},
 yanik:{ad:'Yanık Mısır',a:'Yolu tıkar, puan vermez.',p:0,hp:2,at:[],c:'#3d3437',n:0,r:9},
 gizem:{ad:'Gizemli Mısır',a:'Hep iyi bir sürpriz.',p:3,at:[0,.25,.5,.75],c:'#d94fff',n:0,r:9},
 anka:{ad:'Anka Mısır',a:'Doğar, bir daha patlar.',p:4,at:[0,.25,.5,.75],c:'#ff5a1f',n:2,r:2}};
const SOS={
 tereyag:{ad:'Tereyağı',a:'Taneler %30 uzağa gider.'},
 lastik:{ad:'Lastik Kenar',a:'Taneler bir kez daha seker.'},
 tuz:{ad:'Kaya Tuzu',a:'Her 10. patlama 5 kat.'},
 surup:{ad:'Şurup',a:'Zincir 4 ile başlar.'},
 biber:{ad:'Pul Biber',a:'Her 5. patlama çevreyi patlatır.'},
 kibrit:{ad:'Uzun Kibrit',a:'Her müşteride +1 kıvılcım.'},
 bilek:{ad:'Aşçı Bileği',a:'+3 sallama.'},
 kepce:{ad:'Koca Kepçe',a:'Tavaya +6 mısır.'},
 kenar:{ad:'Çınlayan Kenar',a:'Her sekiş zincire +1.'},
 geri:{ad:'Kurnaz Çakmak',a:'20 zincirde kıvılcım geri gelir.'},
 sis:{ad:'Sivri Taneler',a:'Kıvılcımın taneleri delip geçer.'},
 sade:{ad:'Sade Sever',a:'Sarı mısırlar +2 değer.'},
 karisik:{ad:'Karışık Çerez',a:'Her yeni çeşit zincire +2.'},
 kulp:{ad:'Bakır Kulp',a:'Zincirde sallamak +5 zincir.'},
 sabir:{ad:'Kalın Taban',a:'Tava iki kat geç soğur.'},
 sans:{ad:'Uğurlu Kaşık',a:'Gizemli mısır iki kat sık.'},
 bulut:{ad:'Kara Bulut',a:'Yağmurda +4 mısır.'},
 havai:{ad:'Havai Fişek',a:'Her 7. patlama sekiz yöne.'},
 midas:{ad:'Altın Dokunuş',a:'Yağan mısırların dörtte biri altın.'},
 firin:{ad:'Kor Ateş',a:'15 zincirden sonra +1 atış.'}};
const TAVA={
 bakir:{ad:'Bakır Tava',a:'Yuvarlak, dengeli.'},
 kare:{ad:'Kare Tepsi',a:'Köşeli, +1 sekme.',k:'4 müşteri doyur',f:s=>[s.enM,4]},
 vok:{ad:'Vok',a:'Ortaya kayar, −1 sallama.',k:'25 zincir yap',f:s=>[s.enZ,25]}};
const MUS=[
 {ad:'Öğrenci Ece',s:'Param az, karnım aç.'},{ad:'Postacı Rıfat',s:'Beş dakikam var.'},
 {ad:'Müfettiş Nermin',s:'Tavaya dokunma bakayım.',z:'salla',q:'Bu müşteride sallamak yok.'},
 {ad:'Kaptan Salih',s:'Denizde bunu özledim.'},{ad:'Haylaz Kardeşler',s:'Bir kova, iki kişilik!'},
 {ad:'Dişçi Haluk',s:'Sarılar dişe yapışıyor.',z:'sari',q:'Sarı mısırlar yarım puan.'},
 {ad:'Şair Leyla',s:'Başım dönüyor, ne güzel!',z:'don',q:'Bu müşteride tava dönüyor.'},{ad:'Şoför Bülent',s:'Yol uzun, kova büyük olsun.'},
 {ad:'Acelesi Olan Bey',s:'Film başladı bile!',z:'acele',q:'Bir kıvılcım eksik.'},
 {ad:'Opera Sanatçısı',s:'Kreşendo duymak isterim!'},{ad:'Profesör Vural',s:'Harika bir zincir tepkimesi.'},
 {ad:'Film Yıldızı',s:'Beni şaşırt.',z:'yildiz',q:'Zincirin ilk 6 patlaması yarım puan.'}];
const HEDEF=[40,260,400,520,700,950,1300,1800,2200,3600,5400,7200];
const hedef=n=>n<=12?HEDEF[n-1]:Math.round(7200*Math.pow(1.55,n-12)/50)*50;
const musteri=n=>MUS[(n-1)%12];

function yeniKosu(tava='bakir',rng=Math.random){return{tava,rng,n:0,cuval:Array.from({length:26},()=>({t:'sari',e:0})).concat([{t:'cin',e:0},{t:'cin',e:0},{t:'aci',e:0},{t:'aci',e:0}]),sos:[],puan:0,enZ:0,enP:0,pat:0,ces:{}}}
const var_=(K,s)=>K.sos.includes(s);
// sipariş: bazı müşterilerden önce oyuncu riski kendi seçer. kiv: eksilen kıvılcım, kat: kova puanı çarpanı
const SIP={rahat:{ad:'Rahat sipariş',a:'Her zamanki gibi.',kiv:0,kat:1},cesur:{ad:'Cesur sipariş',a:'Bir kıvılcım eksik, puan 1,5 kat.',kiv:1,kat:1.5},risk:{ad:'Riskli sipariş',a:'Tek kıvılcım: 2 kat puan, sonra +1 kıvılcım.',kiv:99,kat:2,ek:1}};
const sipVar=n=>n%4===3;
function musteriBasla(K){K.n++;const m=musteri(K.n);K.z=m.z;K.hedef=hedef(K.n);K.mp=0;K.kiv=3+(var_(K,'kibrit')?1:0)+(0)-(K.z==='acele'?1:0);if(K.sip)K.kiv=Math.max(1,K.kiv-SIP[K.sip].kiv);K.kiv+=K.ek||0;K.ek=0;K.bed=0;
 K.sal=K.z==='salla'?0:3+(var_(K,'bilek')?3:0)-(K.tava==='vok'?1:0);K.kap=(K.n===1?30:20)+(var_(K,'kepce')?6:0);K.geri=0;K.t=0;
 K.des=[...K.cuval];for(let i=K.des.length-1;i>0;i--){const j=Math.floor(K.rng()*(i+1));[K.des[i],K.des[j]]=[K.des[j],K.des[i]]}
 K.k=[];K.s=[];K.ol=[];K.zin=0;K.canli=false;K.sonuk=0;doldur(K)}
function mk(K,o,x,y){const T=TUR[o.t];return{t:o.t,o,x,y,vx:0,vy:0,a:K.rng()*TAU,hp:T.hp||1,r:KR*(T.b||1),st:0,tm:0,y0:0}}
const icte=(K,x,y,p)=>K.tava==='kare'?Math.abs(x)<=262-p&&Math.abs(y)<=262-p:Math.hypot(x,y)<=R-p;
function doldur(K){let n=0;while(K.k.length<K.kap&&K.des.length){const o=K.des.pop();let en=null,ed=-1;for(let i=0;i<9;i++){let x,y;do{x=(K.rng()*2-1)*R;y=(K.rng()*2-1)*R}while(!icte(K,x,y,34));let d=1e9;for(const k of K.k)d=Math.min(d,uz(k.x,k.y,x,y));if(d>ed){ed=d;en=[x,y]}if(d>70)break}const k=mk(K,o,en[0],en[1]);k.y0=n*.02;K.k.push(k);n++}
 if(n&&K.k.length>4&&K.rng()<(var_(K,'sans')?.75:.38)&&!K.k.some(k=>k.t==='gizem'))yagdir(K,1,'gizem');return n}
// canlı zincire yukarıdan mısır düşür (çuvaldan kopya, kalıcı değil)
function yagdir(K,n,t){for(let i=0;i<n;i++){let en=null,ed=-1;for(let q=0;q<6;q++){let x,y;do{x=(K.rng()*2-1)*R;y=(K.rng()*2-1)*R}while(!icte(K,x,y,34));let d=1e9;for(const k of K.k)if(k.st<2)d=Math.min(d,uz(k.x,k.y,x,y));if(d>ed){ed=d;en=[x,y]}}
 const tt=t||(var_(K,'midas')&&K.rng()<.25?'altin':K.cuval[Math.floor(K.rng()*K.cuval.length)].t);const k=mk(K,{t:tt,e:0},en[0],en[1]);k.y0=.05+i*.05;K.k.push(k)}}
const yagSay=K=>7+(var_(K,'bulut')?4:0);
const ATES=20; // bu kadar patlamada ateş modu: puanlar iki kat
const seriKat=K=>1+.1*Math.min(5,K.seri||0);
const deger=(K,k)=>TUR[k.t].p+k.o.e+(k.t==='sari'&&var_(K,'sade')?2:0);
const menzil=(K,k)=>165*(TUR[k.t].men||1)*(var_(K,'tereyag')?1.3:1);
const sekme=K=>1+(var_(K,'lastik')?1:0)+(K.tava==='kare'?1:0);
function atis(K,k){const v=TUR[k.t].at.map(u=>k.a+u*TAU);if(k.t==='ayna'){const y=k.yon===undefined?k.a:k.yon;return[-.12,-.04,.04,.12].map(d=>y+d)}if(k.t==='topac')return[0,1,2,3,4,5,6,7].map(i=>k.a+i*TAU/8);if(K.kor)v.push(k.a+.41*TAU);return v}
function firlat(K,k,a,del){K.s.push({x:k.x,y:k.y,vx:Math.cos(a)*640,vy:Math.sin(a)*640,m:menzil(K,k),sek:sekme(K),del,src:k,c:TUR[k.t].c,g:[]})}

function vur(K,k,yon,guc){if(k.st)return;k.hp--;if(yon!==undefined)k.yon=yon;if(k.hp>0){if(yon!==undefined){k.vx+=Math.cos(yon)*90;k.vy+=Math.sin(yon)*90}K.ol.push({e:'catla',k});return}k.st=1;k.tm=k.t==='miknatis'?.34:.055;k.ilk=guc}
// ateş dokunuşu: ateş modu bir bedava kıvılcım verir; zincir sönmeden kullanılmazsa yanar
const hak=K=>K.kiv+(K.canli&&K.bed?1:0);
function kivilcim(K,k){if(hak(K)<=0||k.st||k.t==='yanik'||k.y0>0)return false;if(K.canli&&K.bed)K.bed=0;else K.kiv--;if(!K.canli){K.zin=var_(K,'surup')?3:0;K.zp=0;K.zn=0;K.zc={};K.kor=false;K.ates=false;K.yagN=12;K.yagA=16;K.canli=true}K.sonuk=0;k.hp=1;vur(K,k,undefined,1);K.ol.push({e:'kiv',k});return true}
function salla(K,dx,dy){if(K.sal<=0)return false;K.sal--;const u=Math.hypot(dx,dy)||1;for(const k of K.k)if(!k.st){const g=520*(.75+.5*K.rng());k.vx+=dx/u*g+(K.rng()-.5)*160;k.vy+=dy/u*g+(K.rng()-.5)*160}if(K.canli){K.sonuk=0;if(var_(K,'kulp'))K.zin+=5}K.ol.push({e:'salla'});return true}
function yakin(K,k,r){for(const q of K.k)if(q!==k&&!q.st&&uz(q.x,q.y,k.x,k.y)<r+q.r)vur(K,q,Math.atan2(q.y-k.y,q.x-k.x))}
// ceza: zayıf biten zincir, tavada kalan 2 mısırı (ileride 3) kömüre çevirir. ödül: ateş modu kömürleri temizler
const ESIK=10,yakSay=K=>K.n>=7?3:2;
const YIL3=4; // üçüncü yıldız için kova kaç kat dolmalı
function yak(K){const A=K.k.filter(k=>!k.st&&k.y0<=0&&k.t!=='yanik');let n=0;while(n<yakSay(K)&&A.length>3){const k=A.splice(Math.floor(K.rng()*A.length),1)[0];k.t='yanik';k.o={t:'yanik',e:0};k.hp=2;k.r=KR;n++;K.ol.push({e:'yandi',k})}return n}
const canliMi=K=>K.k.some(k=>k.t!=='yanik');
function patla(K,k){k.st=2;if(k.t==='yanik'){K.ol.push({e:'kul',x:k.x,y:k.y});return}K.zn++;K.zin++;const T=TUR[k.t];if(k.t==='seker')K.zin+=2;if(!K.zc[k.t]){K.zc[k.t]=1;if(var_(K,'karisik'))K.zin+=2}
 let p=deger(K,k)*K.zin;if(k.t==='altin')p*=K.zin;if(var_(K,'tuz')&&K.zn%10===0)p*=5;if(K.z==='sari'&&k.t==='sari')p=Math.ceil(p/2);if(K.zn>=ATES&&!K.ates){K.ates=true;K.bed=1;K.atesS=(K.atesS||0)+1;const y=K.k.filter(q=>q.t==='yanik'&&!q.st);y.forEach(q=>{q.st=2;K.ol.push({e:'kul',x:q.x,y:q.y})});K.ol.push({e:'ates',n:y.length})}if(K.ates)p*=2;
 let giz=null;if(k.t==='gizem'){K.gizS=(K.gizS||0)+1;giz=['yag','zin','cak','kiv','para'][Math.floor(K.rng()*5)];if(giz==='zin')K.zin+=8;if(giz==='para')p+=20*K.zin;if(giz==='kiv')K.kiv++;if(giz==='yag')yagdir(K,yagSay(K));K.ol.push({e:'giz',g:giz,x:k.x,y:k.y})}
 p=Math.round(p*seriKat(K));if(K.z==='yildiz'&&K.zn<=6)p=Math.ceil(p/2);
 K.mp+=p;K.puan+=p;K.zp+=p;K.pat++;K.ces[k.t]=(K.ces[k.t]||0)+1;K.enZ=Math.max(K.enZ,K.zin);K.enP=Math.max(K.enP,K.zp);
 K.ol.push({e:'pat',k,p,z:K.zin,x:k.x,y:k.y});
 const del=k.t==='ayna'?9:k.ilk&&var_(K,'sis')?9:0;
 if(k.t==='topac')k.don=0;else for(const a of atis(K,k))firlat(K,k,a,del);
 if(k.t==='aci'){yakin(K,k,112);K.ol.push({e:'alev',x:k.x,y:k.y,r:112})}
 if(var_(K,'biber')&&K.zn%5===0){yakin(K,k,85);K.ol.push({e:'alev',x:k.x,y:k.y,r:85})}
 if(K.zn>=K.yagN){K.yagN+=K.yagA;K.yagA+=5;K.yagS=(K.yagS||0)+1;yagdir(K,yagSay(K));K.ol.push({e:'yag'})}
 if(var_(K,'havai')&&K.zn%7===0)for(let i=0;i<8;i++)firlat(K,k,k.a+i*TAU/8,0);
 if(k.t==='yildirim'||giz==='cak'){const v=K.k.filter(q=>!q.st&&q!==k).sort((a,b)=>uz(b.x,b.y,k.x,k.y)-uz(a.x,a.y,k.x,k.y)).slice(0,3);v.forEach(q=>{K.ol.push({e:'cak',x:k.x,y:k.y,x2:q.x,y2:q.y});q.hp=1;vur(K,q)})}
 if(k.t==='tohum')k.o.e+=2;
 if(k.t==='ikiz')for(const s of[-1,1]){const q=mk(K,{t:'sari',e:0},k.x+s*9,k.y);q.vx=s*210;q.vy=-60*s;q.y0=.22;K.k.push(q)}
 if(k.t==='anka'&&!k.o.don){const q=mk(K,{t:'anka',e:k.o.e,don:1},k.x,k.y);q.y0=.7;K.k.push(q)}
 if(var_(K,'firin')&&K.zin>=15&&!K.kor){K.kor=true;K.ol.push({e:'kor'})}
 if(var_(K,'geri')&&K.zin>=20&&!K.geri){K.geri=1;K.kiv++;K.ol.push({e:'geri'})}}
function tasi(K,s,dt){ // taneyi ilerlet; kenarda sektir. false: bitti
 s.x+=s.vx*dt;s.y+=s.vy*dt;s.m-=640*dt;let c=false;
 if(K.tava==='kare'){if(Math.abs(s.x)>258){s.vx*=-1;s.x=kis(s.x,-258,258);c=true}if(Math.abs(s.y)>258){s.vy*=-1;s.y=kis(s.y,-258,258);c=true}}
 else{const u=Math.hypot(s.x,s.y);if(u>R-5){const nx=s.x/u,ny=s.y/u,d=s.vx*nx+s.vy*ny;if(d>0){s.vx-=2*d*nx;s.vy-=2*d*ny;s.x=nx*(R-5);s.y=ny*(R-5);c=true}}}
 if(c){if(s.sek--<=0)return false;s.m=Math.max(s.m,120);s.src=null;s.cin=1}return s.m>0}
const ADIM=1/120;
function adimla(K){const dt=ADIM;K.t+=dt;
 for(const k of K.k){if(k.y0>0){k.y0-=dt;continue}
  if(k.st===1){k.tm-=dt;if(k.t==='miknatis')for(const q of K.k)if(!q.st&&q!==k){const u=uz(q.x,q.y,k.x,k.y)||1;q.vx+=(k.x-q.x)/u*1500*dt;q.vy+=(k.y-q.y)/u*1500*dt}if(k.tm<=0)patla(K,k)}
  else if(k.st===2&&k.don!==undefined&&k.don<8){k.tm-=dt;if(k.tm<=0){firlat(K,k,k.a+k.don*TAU/8,0);k.don++;k.tm=.07}}
  else if(!k.st){if(K.tava==='vok'){const u=Math.hypot(k.x,k.y);if(u>70){k.vx-=k.x/u*70*dt;k.vy-=k.y/u*70*dt}}
   if(K.z==='don'){const w=.16*dt,x=k.x,y=k.y;k.x=x*Math.cos(w)-y*Math.sin(w);k.y=x*Math.sin(w)+y*Math.cos(w);k.a+=w}
   k.x+=k.vx*dt;k.y+=k.vy*dt;const h=Math.hypot(k.vx,k.vy);k.a+=h*dt*.012;const f=Math.max(0,1-3.1*dt);k.vx*=f;k.vy*=f;if(h<4&&K.tava!=='vok')k.vx=k.vy=0;
   if(K.tava==='kare'){const m=258-k.r;if(Math.abs(k.x)>m){k.x=kis(k.x,-m,m);k.vx*=-.6}if(Math.abs(k.y)>m){k.y=kis(k.y,-m,m);k.vy*=-.6}}
   else{const u=Math.hypot(k.x,k.y),m=R-6-k.r;if(u>m){const nx=k.x/u,ny=k.y/u,d=k.vx*nx+k.vy*ny;k.x=nx*m;k.y=ny*m;if(d>0){k.vx-=1.6*d*nx;k.vy-=1.6*d*ny}}}}}
 const C=K.k;for(let i=0;i<C.length;i++){const a=C[i];if(a.st||a.y0>0)continue;for(let j=i+1;j<C.length;j++){const b=C[j];if(b.st||b.y0>0)continue;const m=a.r+b.r,dx=b.x-a.x,dy=b.y-a.y;if(Math.abs(dx)>m||Math.abs(dy)>m)continue;const u=Math.hypot(dx,dy)||.01;if(u<m){const nx=dx/u,ny=dy/u,o=(m-u)/2;a.x-=nx*o;a.y-=ny*o;b.x+=nx*o;b.y+=ny*o;const d=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(d>0){a.vx-=d*nx*.85;a.vy-=d*ny*.85;b.vx+=d*nx*.85;b.vy+=d*ny*.85}}}}
 K.s=K.s.filter(s=>{if(!tasi(K,s,dt))return false;if(s.cin){s.cin=0;K.ol.push({e:'cin',x:s.x,y:s.y});if(var_(K,'kenar'))K.zin++}
  for(const k of C)if(!k.st&&k.y0<=0&&k!==s.src&&!s.g.includes(k)&&uz(s.x,s.y,k.x,k.y)<k.r+5){vur(K,k,Math.atan2(s.vy,s.vx));s.g.push(k);if(s.del--<=0)return false}return true});
 K.k=K.k.filter(k=>k.st<2||(k.don!==undefined&&k.don<8));
 if(K.canli){const mesgul=K.s.length||K.k.some(k=>k.st||k.y0>0);if(mesgul)K.sonuk=0;else{K.sonuk+=dt;if(K.sonuk>=(hak(K)<=0||!canliMi(K)?.3:var_(K,'sabir')?2.6:1.3)){K.canli=false;K.bed=0;K.ol.push({e:'sondu',z:K.zin,p:K.zp});if(K.mp>=K.hedef){const e=K.seri||0;K.seri=K.mp>=K.hedef*2?e+1:0;const b=K.kiv*Math.round(K.hedef*.15);const sb=K.sip?Math.round(K.mp*(SIP[K.sip].kat-1)):0;K.puan+=b+sb;K.ol.push({e:'doydu',b,sb,eski:e})}else if(K.kiv<=0){if(!K.sans&&K.mp>=K.hedef*.65){K.sans=1;K.kiv=1;if(!K.des.length)K.des=[...K.cuval].slice(0,14);doldur(K);K.ol.push({e:'sans'})}else K.ol.push({e:'gitti'})}else{if(K.zn<ESIK&&K.n>1)yak(K);doldur(K);if(!canliMi(K))K.ol.push({e:'gitti'})}}}}}
// kıvılcım önizlemesi: tanelerin yolları ve ilk vuracakları
// iki kuşak: y/h kıvılcımın kendisi, y2/h2 onun patlatacaklarının etkisi
function onizle(K,k){const A=izle(K,k,true),y2=[],h2=[];for(const q of new Set(A.h)){if(q.hp>1||q.t==='yanik')continue;const B=izle(K,q,false);y2.push(...B.y);for(const z of B.h)if(z!==k&&!A.h.includes(z)&&!h2.includes(z))h2.push(z)}const f=z=>z.t!=='yanik';return{y:A.y,h:A.h.filter(f),y2,h2:h2.filter(f)}}
function izle(K,k,ilk){const y=[],h=[];for(const a of atis(K,k)){const s={x:k.x,y:k.y,vx:Math.cos(a)*640,vy:Math.sin(a)*640,m:menzil(K,k),sek:sekme(K),src:k},P=[[s.x,s.y]];let d=(k.t==='ayna'||(ilk&&var_(K,'sis')))?9:0,q=0,g=[];while(q++<300){const x=s.x,yy=s.y;const dv=tasi(K,s,ADIM);if(s.cin){s.cin=0;P.push([s.x,s.y])}if(!dv)break;const z=K.k.find(z=>!z.st&&z.y0<=0&&z!==s.src&&!g.includes(z)&&uz(s.x,s.y,z.x,z.y)<z.r+5);if(z){g.push(z);h.push(z);if(d--<=0)break}}P.push([s.x,s.y]);y.push(P)}
 if(k.t==='aci')for(const q of K.k)if(q!==k&&!q.st&&uz(q.x,q.y,k.x,k.y)<112+q.r)h.push(q);return{y,h}}
const OZEL=['sari','gizem','yanik'];
function secenekM(K,n,acik){const r=[],A=acik||Object.keys(TUR);while(r.length<n){const z=K.rng(),s=z<.08+.01*K.n?2:z<.42?1:0;let a=A.filter(t=>TUR[t].r===s&&!r.includes(t)&&!OZEL.includes(t));if(!a.length)a=A.filter(t=>!r.includes(t)&&!OZEL.includes(t));r.push(a[Math.floor(K.rng()*a.length)])}return r}
function secenekS(K,acik){const a=(acik||Object.keys(SOS)).filter(s=>!K.sos.includes(s)),r=[];while(r.length<3&&a.length)r.push(a.splice(Math.floor(K.rng()*a.length),1)[0]);return r}
// günün tavası: tarihten üretilir, internetsiz. Kaçırılan gün için ceza, seri ya da hatırlatma bilerek yok
const bugun=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function tohumla(s){let a=2166136261;for(const c of s)a=Math.imul(a^c.charCodeAt(0),16777619);return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function gunKur(t=bugun()){const g=tohumla(t),al=a=>a.splice(Math.floor(g()*a.length),1)[0],S=Object.keys(SOS);return{t,tava:al(Object.keys(TAVA)),sos:[al(S),al(S)],m:al(Object.keys(TUR).filter(x=>!OZEL.includes(x))),rng:tohumla(t+' oyun')}}
function gunKosu(g){const K=yeniKosu(g.tava,g.rng);K.gun=g.t;K.sos=[...g.sos];ekle(K,g.m);return K}
function ekle(K,t){for(let i=0;i<TUR[t].n;i++)K.cuval.push({t,e:0})}
