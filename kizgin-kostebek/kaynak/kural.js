// Kurallar: çizimden ve sesten bağımsız. Bot (araclar/denge.js) da aynı dosyayı kullanır.
// Konum hücre cinsindendir; tam sayı = hücrenin ortası. y=0 yüzey, zemin y=1'den başlar.
// 1 hücre = 12,5 ft; m, f gibi derinlikler hücre sayısıdır (Motherload'daki ft / 12,5). p: puan, m: ilk göründüğü derinlik
// EN: ilk sürümler 32 kareydi; KEN kadar iki yana eklendi (genislet)
const EN=48,KEN=8,KSIN=[1,86,171,256,341,426,511,597,741,885,1029,1173],KATS=12,BOY=1316,FT=12.5,METRE=3.81,TAVAN=-6;
// ODA_Y: Dayı'nın odası, altındaki döşeme (ODA_A-2, ODA_A-1) o yenilince açılır. KALP_Y: en dipteki oda
const ODA_Y=584,ODA_A=597,KALP_Y=BOY-15;
const KATAD=['Kızıl toprak','Kil yatağı','Taş ocağı','Kristal mağaralar','Kemik çölü','Kor damarları','Dayı’nın ini','Kükürt bataklığı','Kara cam','Mantar derini','Ay boşluğu','Yerin kalbi'];
const MADEN={
 a:{ad:'Demir',d:25,kg:10,p:150,m:-130},b:{ad:'Bakır',d:45,kg:10,p:300,m:-80},c:{ad:'Gümüş',d:75,kg:10,p:500,m:-30},d:{ad:'Altın',d:180,kg:20,p:1250,m:0},e:{ad:'Platin',d:340,kg:30,p:3000,m:70},
 f:{ad:'Titan',d:600,kg:40,p:6500,m:140},g:{ad:'Zümrüt',d:1050,kg:50,p:13000,m:215},h:{ad:'Yakut',d:1800,kg:60,p:25000,m:300},i:{ad:'Elmas',d:3000,kg:70,p:45000,m:395},j:{ad:'Yıldıztaşı',d:4500,kg:80,p:75000,m:495},
 k:{ad:'Safir',d:7200,kg:90,p:120000,m:600},l:{ad:'Kehribar',d:10500,kg:100,p:190000,m:735},m:{ad:'Obsidyen',d:15000,kg:115,p:290000,m:880},n:{ad:'Ay taşı',d:21000,kg:130,p:440000,m:1025},o:{ad:'Kor taşı',d:30000,kg:150,p:650000,m:1165}};
// ambarda kapladığı yer: derin maden büyüktür, neyin bırakılacağı seçilir
const MYER={a:1,b:1,c:1,d:1,e:1,f:2,g:2,h:2,i:2,j:2,k:3,l:3,m:3,n:3,o:3};
const HAM='abcdefghijklmno',isMaden=c=>c>='a'&&c<='o',HAZ_P=100000,ODUL=28500000,KAYA_Y=66,LAV_Y=240,GAZ_Y=380;
// Kaynakçı: madenler parçaya dönüşür. y: bir parça için gerekenler (son yazılan en derin maden)
const TAK=1.6;
const URUN={kulce:{ad:'Altın külçesi',y:{d:3}},kolye:{ad:'Kolye',y:{c:2,g:1}},yuzuk:{ad:'Yüzük',y:{d:2,h:1}},pirlanta:{ad:'Pırlanta',y:{i:2}},pusula:{ad:'Pusula',y:{f:3,j:1}},kupe:{ad:'Safir küpe',y:{e:1,k:3}},vazo:{ad:'Kehribar vazo',y:{d:1,l:3}},maske:{ad:'Kara maske',y:{e:1,m:3}},fener:{ad:'Ay feneri',y:{l:1,n:3}},kalp:{ad:'Kor kalp',y:{m:1,o:3}}};
const URK=Object.keys(URUN),urDerin=u=>Object.keys(URUN[u].y).sort().pop();
// Yükseltme malzemeleri: yalnızca köydeki takastan gelir. v: karşılığında verilenler, sv: tabloda görünmesi için gereken parça seviyesi (dizi sırası), p: yalnız bu parça için
const MAL={kalas:{ad:'Kalas',v:{kolye:1,yuzuk:1}},civi:{ad:'Çivi',v:{pirlanta:2,kulce:3}},vida:{ad:'Vida',v:{pusula:1,kupe:1},sv:7},disli:{ad:'Dişli',v:{vazo:1,pusula:1},sv:8},yay:{ad:'Yay',v:{maske:1,kupe:2},sv:9},zincir:{ad:'Zincir',v:{fener:1,maske:1},sv:10},somun:{ad:'Altın somun',v:{kalp:1,kulce:3},sv:10},
 bileme:{ad:'Bileme taşı',v:{pirlanta:2,pusula:1},sv:7,p:'matkap'},levha:{ad:'Çelik levha',v:{pusula:2,kolye:1},sv:7,p:'govde'},piston:{ad:'Piston',v:{kupe:1,yuzuk:2},sv:7,p:'motor'},boru:{ad:'Boru',v:{vazo:1,kulce:2},sv:7,p:'depo'},pervane:{ad:'Pervane',v:{kupe:1,pirlanta:1},sv:7,p:'sogutucu'},mentese:{ad:'Menteşe',v:{kolye:3,kulce:1},sv:7,p:'ambar'}};
const MALK=Object.keys(MAL),OZ={};for(const k of MALK)if(MAL[k].p)OZ[MAL[k].p]=k;
// 7. seviyeden (dizi sırası 6) sonra yükseltme para değil malzeme ister. oz: parçanın kendi malzemesi
const ISTEK={6:{kalas:5},7:{kalas:3,civi:3},8:{civi:2,vida:2,oz:2},9:{vida:2,disli:3,oz:2},10:{disli:3,yay:2,oz:2},11:{yay:3,zincir:2,oz:2,somun:1}},PARA_SON=5;
const FIRIN={goz:[1,2,2,3,3,4],kap:[12,20,35,55,85,130],f:[0,60000,300000,1200000,4000000,9000000],l:['Tek uçlu kaynak','Çift uçlu kaynak','Büyük örs','Üç uçlu kaynak','Harlı ocak','Dev atölye']};
// Açılış sırası. Oyun dört binayla başlar; koşul sağlanınca yüzeyde teklif edilir (1), parası ödenince ya da bedavaysa açılır (2). ara: bir öncekinden sonra geçmesi gereken en az süre (sn)
const ACILIS=[
 {k:'garaj2',ara:0,kos:o=>['matkap','depo','ambar'].every(p=>o.s.sv[p]>0),ad:'Gövde ve motor',ne:'Garajda iki yeni parça var.'},
 {k:'harita',ara:240,kos:o=>o.s.sv.govde>0||o.s.sv.motor>0||o.s.derin>=KSIN[1]+20,ad:'Harita',ne:'Kazdığın her yer burada.'},
 {k:'sogutucu',ara:0,kos:o=>o.s.derin>=34,ad:'Radyatör',ne:'Aşağısı ısınıyor. Garajda sıcağa dayanan parça var.'},
 {k:'market',f:6000,ara:420,bina:'market',kos:o=>o.s.kayaC>0||o.s.derin>=85,ad:'Market',ne:'Kayayı patlatacak dinamit burada satılır.'},
 {k:'kaynak',f:95000,ara:600,bina:'isle',kos:o=>Object.values(o.s.sv).some(v=>v>=PARA_SON),ad:'Kaynakçı',ne:'Madenleri birleştirip parça yapar.'},
 {k:'koy',f:170000,ara:300,bina:'koy',kos:o=>o.s.acik.kaynak>1&&o.s.say.islenen>0,ad:'Köy yolu',ne:'Köylüler parçana karşılık yükseltme malzemesi verir.'},
 {k:'evler',ara:1800,kos:o=>o.s.acik.koy>1&&(o.s.say.takas||0)>=22,ad:'Köy büyüyor',ne:'Artık evleri ve meydanı sen büyütebilirsin.'},
 {k:'defter',ara:1500,kos:o=>o.s.acik.koy>1&&o.s.derin>=KSIN[7]+2,ad:'Defter',ne:'Eserler, gizli yerler ve hedefler burada.'},
 {k:'bekci',ara:2400,kos:o=>o.s.acik.defter>1&&o.s.derin>=KSIN[8]+4,ad:'Bekçiler',ne:'Derinde uyuyan altı bekçi var. Haritadaki notalara bak.'}];
// marketin rafı da sırayla dolar
const RAF={dinamit:o=>true,yedek:o=>true,tamir:o=>o.s.derin>=LAV_Y,varil:o=>o.s.dpo.some(d=>d.ac),buyuk:o=>o.s.derin>=340,aktar:o=>o.s.derin>=430,isin:o=>o.s.derin>=430,yildiz:o=>!!o.s.yendi};
const HAZINE={1:{ad:'Dinozor kemiği',d:1000},2:{ad:'Gümüş heykelcik',d:5000},3:{ad:'Yaratık iskeleti',d:25000},4:{ad:'Kayıp tılsım',d:250000}};
// 6. seviyeye (dizi sırası 5) kadar para; parçaların fiyatı ayrıdır ki hepsi birden değil, sırayla alınsın
const FY={matkap:[0,750,1700,4200,26000,120000],govde:[0,900,2100,5000,33000,150000],motor:[0,900,2300,6000,24000,105000],depo:[0,800,1800,4000,19000,90000],sogutucu:[0,800,2600,7500,24000,95000],ambar:[0,900,2800,7500,30000,135000]};
const PARCA={
 matkap:{ad:'Matkap',ne:'Daha hızlı kazar',v:[20,28,40,50,70,95,120,150,185,225,270,320],l:['Paslı uç','Çelik uç','Altın uç','Zümrüt uç','Yakut uç','Elmas uç','Yıldız uç','Safir uç','Kehribar uç','Obsidyen uç','Ay uç','Kor uç']},
 govde:{ad:'Gövde',ne:'Daha çok hasar kaldırır',v:[10,17,30,50,80,120,180,260,360,480,640,850],l:['Teneke','Demir','Tunç','Çelik','Platin','Titan','Kalkanlı','Safir','Kehribar','Obsidyen','Ay taşı','Kor']},
 motor:{ad:'Motor',ne:'Hızlı uçar, ağır taşır',v:[150,160,170,180,190,200,210,225,240,260,280,300],l:['Eski motor','Dört silindir','Turbo','Altı silindir','Sekiz silindir','On iki silindir','Canavar','Çift canavar','Jet','Çift jet','Roket','Kuyruklu yıldız']},
 depo:{ad:'Yakıt deposu',ne:'Daha uzun kalırsın',v:[10,15,25,40,60,100,150,200,260,330,410,500],l:['Bidon','Orta depo','Büyük depo','Dev depo','Tanker','Tır deposu','Sıkıştırılmış','Çift tank','Gemi tankı','Rafineri','Yoğun yakıt','Sonsuz gibi']},
 sogutucu:{ad:'Radyatör',ne:'Sıcağa, lava ve gaza dayanır',v:[0,10,25,40,60,80,83,86,88,90,92,94],l:['Izgara','Çift fan','Türbin','Çift türbin','Buz gazı','Üçlü türbin','Kar motoru','Sıvı azot','Kutup pompası','Buzul kalbi','Sıfır noktası','Ebedi kış']},
 ambar:{ad:'Ambar',ne:'Daha çok maden taşır',v:[7,15,25,50,110,200,280,350,480,620,760,900],l:['Sepet','Orta kasa','Büyük kasa','Dev kasa','Konteyner','Vagon','Çift vagon','Kamyon','Tır kasası','Mavna','Gemi ambarı','Dipsiz kuyu']}};
// radyatörün dayandığı derinlik (hücre); aşınca gövde yavaş yavaş erir
const ISI_Y=[48,92,150,225,320,450,612,775,890,1030,1250,9999];
const ESYA={
 yedek:{ad:'Yedek yakıt',ne:'Depoya yakıt ekler',f:2000,k:'Yakıt'},tamir:{ad:'Tamir robotu',ne:'Gövdeyi biraz onarır',f:7500,k:'Tamir'},
 dinamit:{ad:'Dinamit',ne:'Yakın çevreni patlatır',f:2000,k:'Dinamit'},buyuk:{ad:'Büyük patlayıcı',ne:'Geniş alanı patlatır',f:5000,k:'Bomba'},
 yildiz:{ad:'Yıldız bombası',ne:'Her yeri patlatır',f:100000,k:'Yıldız'},
 varil:{ad:'Yakıt varili',ne:'Yeraltı deposuna 100 litre',f:1000,k:'Varil'},
 isin:{ad:'Işınlayıcı',ne:'Yüzeyde rastgele bir yere atar',f:2000,k:'Işınla'},aktar:{ad:'Güvenli ışınlayıcı',ne:'Yüzeye yumuşak indirir',f:10000,k:'Eve ışınla'}};
const BINA=[{x:10,k:'kayit',ad:'Kayıt'},{x:15,k:'yakit',ad:'Yakıt'},{x:20,k:'alim',ad:'Alım'},{x:29,k:'garaj',ad:'Garaj'},{x:34,k:'isle',ad:'Kaynakçı'},{x:39,k:'market',ad:'Market'},{x:45,k:'koy',ad:'Köy'}];
const BAS_X=22,YAKIT_F=1,YAK=.33,TAMIR_F=15;
// telsiz: derinlik (hücre), kim, söz, avans
const TELSIZ=[[40,'d','Ben Dayı, bu ocağın sahibi. İyi gidiyorsun! Al sana ikramiye.',1000],[80,'d','Bu derinliğe inen az. Kazmaya devam et, ikramiyen hesabında.',3000],[140,'m','Gözler... Karanlıkta gözler var! Beni duyan var mı?',0],
 [280,'d','Aşağıda gaz cepleri var. Toprağa benzer, kazınca patlar. Şu parayla makineni sağlamlaştır.',25000],[328,'m','Makinem sıkıştı, çıkamıyorum... Biri yardım etsin!',0],[360,'m','Bulduk! Aşağısı maden dolu! Dur, o ses de ne?',0],
 [464,'d','Bu kadar yeter. Göstergen bozuldu bile. Hemen geri dön!',0],[560,'d','Son kez söylüyorum, yukarı çık. Yoksa olacaklardan ben sorumlu değilim.',0],
 [610,'m','Kapı açılmış! Biz sandık ki dünya burada biter. Aşağısı bambaşka.',50000],[745,'m','Buralar kapkara cam gibi. Sesim yankılanıyor, sanki biri cevap veriyor.',0],[890,'m','Mantarlar ışık saçıyor. Fenerimi kapattım, daha iyi görüyorum!',100000],[1040,'m','Taşlar tüy gibi hafif. Nabız gibi bir ses var, duyuyor musun?',0],[1190,'m','Bu bir nabız. Yerin bir kalbi var ve bize kızgın.',250000]];
// kat hedefleri: her katta üç tane. s.say sayaçlarından okunur
const KH=[['b',12],['d',20],['e',20],['f',25],['g',30],['i',30],['j',35],['k',35],['l',40],['m',40],['n',45],['o',50]];
const KOZEL=[['islenen',1,'İlk parçanı yap'],['hazine',1,'Bir hazine bul'],['kaya',3,'Patlatarak 3 kaya kır'],['depo',1,'Bozuk yeraltı deposunu onar'],['hazine',4,'4 hazine bul'],['takas',5,'5 takas yap'],['dayi',1,'Dayı’yı yen'],['takas',40,'40 takas yap'],['hazine',10,'10 hazine bul'],['kaya',40,'Patlatarak 40 kaya kır'],['parca',4000,'Toplam 4.000 maden topla'],['kalp',1,'Yerin kalbini yatıştır']];
const HODUL=[250,800,2000,6000,20000,50000,120000,250000,400000,700000,1200000,2000000];
const HEDEF=KSIN.flatMap((y,k)=>[{k,s:'derin',n:(KSIN[k+1]??KALP_Y+1)-1,ad:'Dibine in'},{k,s:'m_'+KH[k][0],n:KH[k][1],ad:KH[k][1]+' '+MADEN[KH[k][0]].ad.toLocaleLowerCase('tr')+' topla'},{k,s:KOZEL[k][0],n:KOZEL[k][1],ad:KOZEL[k][2]}]);
// madenci seviyesi: beşin katlarında kalıcı ustalık
const USTALIK={5:'Satışta %5 fazla kazanırsın',10:'Işığın daha uzağı görür',15:'Kaynak %20 hızlanır',20:'Düşmek canını yakmaz',25:'Satışta %5 daha kazanırsın',30:'Işığın bir kez daha uzar',35:'Enkazda yükünün dörtte üçü kalır',40:'Kaynak %20 daha hızlanır',45:'Patlayıcılar yarı fiyatına',50:'Satışta %10 daha kazanırsın'};
const SEV_X=9,sevXp=l=>Math.round(SEV_X*l**1.55); // l. seviyeden sonrakine gereken
// yeraltı depoları: 1000 metrede bir. Onarılınca açılır; yakıtını oyuncu varille doldurur, yük asansörü madeni yüzeye yollar
const DEPO=[{y:262,f:32000,kap:200},{y:525,f:150000,kap:500},{y:787,f:900000,kap:1000},{y:1050,f:3000000,kap:2000}],DEPO_X=12,VARIL=100;
// her katın gizli odasında bir eser
const ESER=['Kırık testi','Bakır ayna','Taş balta','Kristal küre','Dev diş','Kor fener','Dayı’nın gençlik resmi','Kükürt şişesi','Cam maske','Işıklı mantar','Ay saati','Kalp anahtarı'];
// kaybolan madenciler: kurtarılan kasabaya yerleşir, kalıcı bir iyilik yapar
const KURT=[{k:6,ad:'Matkapçı Veli',ne:'%8 hızlı kazarsın'},{k:4,ad:'Kaynakçı Ayşe',ne:'Kaynak %15 hızlanır'},{k:5,ad:'Tamirci Zeki',ne:'Onarım yarı fiyatına'},{k:6,ad:'Pompacı Nuri',ne:'Yakıtın %10 az gider'},{k:7,ad:'Doktor Defne',ne:'Lav ve gaz %10 az yakar'},{k:8,ad:'Aşçı Fatma',ne:'Seviyen %15 hızlı dolar'},{k:9,ad:'Kuyumcu Selim',ne:'Parçalar Alım’da %5 pahalı satılır'},{k:10,ad:'Haritacı Deniz',ne:'Eser sinyali daha uzaktan gelir'}];
// ev büyüdükçe iyilik de büyür: her madencinin dört ev seviyesi vardır. EV_F: 2., 3. ve 4. seviyenin fiyatı
const EVX=[31.65,36.6,7.15,17.5,12.5,41.85,5.05,2.95],KURT_V=[[.92,.86,.8,.72],[.85,.75,.65,.5],[.5,.35,.2,.05],[.9,.84,.78,.7],[.9,.84,.78,.7],[1.15,1.3,1.45,1.7],[1.05,1.09,1.13,1.18],[1.5,1.9,2.3,3]],
 EV_NE=['Matkabın %8 / %14 / %20 / %28 hızlı','Kaynak %15 / %25 / %35 / %50 hızlı','Onarım %50 / %65 / %80 / %95 ucuz','Yakıtın %10 / %16 / %22 / %30 az gider','Lav ve gaz %10 / %16 / %22 / %30 az yakar','Seviyen %15 / %30 / %45 / %70 hızlı dolar','Parçalar %5 / %9 / %13 / %18 pahalı','Eser sinyali %50 / %90 / %130 / %200 uzaktan gelir'],
 EV_F=[[4000,60000,1200000],[8000,120000,1500000],[15000,250000,1700000],[40000,600000,2000000],[90000,1000000,2400000],[250000,1800000,3000000],[500000,2200000,3500000],[900000,2800000,4000000]];
// köy yapıları: meydanda sırayla kurulur, her biri kalıcı bir iyilik getirir. İlk sürümde on ikiydi, dördü elendi (eski sıraları: ESKI_Y)
const ESKI_Y=[0,1,3,4,5,7,9,10],ESKI_YF=[4000,30000,150000,600000,1500000,3000000,4500000,7000000,8000000,9000000,10000000,12000000];
const KOY_X=45,YAPI=[{k:'lamba',ad:'Sokak lambaları',f:400000,ne:'Işığın daha uzağı görür'},{k:'cesme',ad:'Çeşme',f:900000,ne:'Yüzeye dönünce canının beşte biri dolar'},{k:'saat',ad:'Saat kulesi',f:1800000,ne:'Her inişin ilk dakikasında yakıtın yarı gider'},{k:'gar',ad:'Tren garı',f:3000000,ne:'Asansörle yollanan her 10 maden 11 olur'},{k:'hastane',ad:'Hastane',f:5000000,ne:'Kazada yükünün hepsi enkazda kalır'},{k:'heykel',ad:'Köstebek heykeli',f:8000000,ne:'Satışların kalıcı %5 artar'},{k:'gozlem',ad:'Gözlemevi',f:11000000,ne:'Eser odaları haritada görünür'},{k:'deniz',ad:'Deniz feneri',f:15000000,ne:'Yakıtın %15 az gider'}],YAPS=Object.fromEntries(YAPI.map((y,i)=>[y.k,i]));
// 4., 8. ve 12. seviyede gelen yetenekler
const YET={matkap:{3:['Sert uç','Derindeki sert toprağı kolay keser'],7:['Kaya dişi','Kayaları da yavaşça deler'],11:['Çift vuruş','Her vuruşta iki kare birden kırar']},
 govde:{3:['Yaylı palet','Düşme hasarı yarıya iner'],7:['Kalkan','Dakikada bir darbeyi yutar'],11:['Son nefes','Patlayacakken bir kez yüzeye ışınlanır']},
 motor:{3:['Havada kazı','Uçarken yana da kazar'],7:['Tavan delen','Yukarı doğru da kazar'],11:['Tüy motor','Uçmak hiç yakıt yakmaz']},
 depo:{3:['Damıtıcı','Topladığın her maden biraz yakıt verir'],7:['Gizli hazne','Yakıt bitince bir kez onda biri dolar'],11:['Bitmez kaynak','Yeraltı depolarının yakıtı hiç bitmez']},
 sogutucu:{3:['Isı gözü','Karanlıktaki lavı ve gazı gösterir'],7:['Lav banyosu','Lav yakmaz, içinden maden çıkar'],11:['Gaz yutan','Gaz patlamaz, yakıtına eklenir']},
 ambar:{3:['Elek','Ambar doluyken değerliyi alır, ucuzu atar'],7:['Mıknatıs','Kazarken yandaki madeni de çeker'],11:['Dev mıknatıs','İki kare öteden maden çeker']}};
// her katın tek bir kuralı
const KATK=['','','','','','Buhar bacası seni bedavaya yukarı uçurur.','Dayı’nın kasasını kır, 20 saniye bol maden çıkar.','Gaz cebini uzaktan patlat, çevresi madene dönsün.','Camın birini kır, hepsi birden dökülsün.','Dev mantara düşersen seni yukarı zıplatır.','Yer çekimi az: yavaş düşersin, uçmak ucuz.','Her nabızda karanlıktaki madenler parlar.'];
// kata özgü şeyler (haritada bir harf): V vagon, K ışık kristali, B dev kemik, D Dayı'nın kasası, C cam, M dev mantar.
// s.yer: haritaya sığmayan yerler: {t:'baca',x,y,h} buhar bacası, {t:'ray',x,n,y} vagonun açtığı yol, {t:'kemik',x,y} iskelet
const OZEL='VKBDCM',KEMIK=[[-5,-1],[-3,-2],[-1,-2],[1,-2],[3,-1],[5,0],[-1,1],[2,1]],KEM_P=900000,KEM_1=60000;
// gizli yerler: kamp (ateş, ıvır zıvır), maden (çökük maden, dinamit kutusu ve kayanın ardında damar), makine (çalışınca 30 saniye süper matkap), gol (yeraltı gölü, içinde can dolar)
const YER_AD={kamp:['Terk edilmiş kamp','Ateşin başında bir şey unutmuşlar.'],maden:['Çökük maden','Dinamiti al, kayaların ardını aç.'],makine:['Eski makine','Motoru hâlâ sıcak, bir dokun.'],gol:['Yeraltı gölü','Suya gir, gövden kendini onarsın.']};
// uyuyan bekçiler: altı katta birer oda. Yenilince ninninin bir dizesini bırakır, altı dize kalbin kapısını açar. ref: o katta beklenen matkap hızı, z: bir vuruşun götürdüğü can
const BEKCI=[{k:8,ad:'Kemik Bekçi',at:['dalga'],ref:150,z:45,d:'Kemikten beşiğin hazır,'},{k:11,ad:'Kor Bekçi',at:['top','dalga'],ref:290,z:140,d:'Kor yorganın seni ısıtır.'},{k:9,ad:'Köpük Bekçi',at:['top'],ref:200,z:70,d:'Köpük köpük düşler gelsin,'},{k:8,ad:'Cam Bekçi',at:['lazer','capraz'],ref:185,z:58,d:'Kara cam geceyi bilsin.'},{k:9,ad:'Mantar Bekçi',at:['dalga','top'],ref:225,z:82,d:'Mantar yaksın fenerini,'},{k:10,ad:'Ay Bekçi',at:['tas','lazer'],ref:270,z:130,d:'Ay beklesin eşiğini.'}];
// saldırılar: t hazırlık süresi, k nasıl kaçılır
const AT={kol:{t:.8,k:'Uzaklaş'},lazer:{t:.95,k:'Çizgiden çık'},capraz:{t:1.45,k:'Çizgiden çık'},top:{t:.75,k:'Toplardan kaç'},dalga:{t:1,k:'Havalan'},tas:{t:1.05,k:'Gölgeden çık'}};
const KAPI_K=KALP_Y-3,ninniTam=s=>BEKCI.every((_,b)=>s.nin[b]);
// bekçi odalarını kurar; bir kez kurulan oda depremde yerinde kalır. Kalbin üstündeki kapı altı dize toplanana dek kapalıdır
function bekciKoy(s,r){const H=s.H,G=s.G,ok=(x,y)=>{for(let b=-5;b<=4;b++)for(let a=-8;a<=8;a++){const i=(y+b)*EN+x+a;if('XRYSVKBDCMNWQI'.includes(H[i])||G[i])return false}return!s.yer.some(q=>YER_AD[q.t]&&Math.abs(q.x-x)<16&&Math.abs(q.y-y)<9||q.t=='baca'&&Math.abs(q.x-x)<10&&y+5>q.y&&y-6<q.y+q.h)};
 if(s.acik.bekci>1||s.yer.some(q=>q.t=='bekci'))BEKCI.forEach((B,b)=>{let q=s.yer.find(q=>q.t=='bekci'&&q.b==b);if(!q){let x,y,i=0;do{x=10+Math.floor(r()*(EN-20));y=KSIN[B.k]+9+Math.floor(r()*((KSIN[B.k+1]||KAPI_K-6)-KSIN[B.k]-24))}while(!ok(x,y)&&++i<900);q={t:'bekci',b,x,y,k:B.k,g:0};s.yer.push(q)}bekciOda(H,q,0,G)});
 if(s.dn>2&&!s.kapT||s.kalp||s.derin>=KAPI_K&&!s.kapT||s.dev&&s.dev.tip==2)return;s.kapT=1;for(let x=1;x<EN-1;x++)H[KAPI_K*EN+x]=ninniTam(s)?'#':'X'}
const bekciOda=(H,q,c,G)=>{for(let b=-4;b<=3;b++)for(let a=-7;a<=7;a++)if(!(G&&G[(q.y+b)*EN+q.x+a]&&H[(q.y+b)*EN+q.x+a]=='.'))/* kazılmış yolun üstü kapanmaz */H[(q.y+b)*EN+q.x+a]=c||(b==3?'X':b==-4&&Math.abs(a)>5?'#':'.')};
const YER_K=['kamp gol','maden makine','kamp makine','gol maden','makine kamp','gol maden','kamp makine','maden gol','kamp makine','gol maden','makine kamp','gol maden'];
// kayıp madencilerin notları: her katta bir tane, o katın ilk gizli yerinde. [yazan (KURT sırası), söz]
const NOT=[[0,'Sekiz kişi indik. Dayı “dibe inmeyin” dedi, nedenini söylemedi.'],[1,'Çorba hazır. Veli bakırları altın diye cebine doldurdu, hâlâ gülüyoruz.'],[2,'Vagonun freni tutmuyor. Tamir ederim dedim, vagonu bir daha gören olmadı.'],[3,'Kristaller mırıldanıyor. Defne, kalp atışına benziyor diyor.'],[4,'Dev kemikleri inceledim. Bu hayvan bir şeyden kaçarken ölmüş. Neden?'],[5,'Korda börek pişirdim. Üç dakikada oldu, tadı biraz kükürt.'],[6,'Dayı’nın kasasını bulduk. Paraların altında bir çocuk resmi var: kırmızı bir kalp.'],[7,'Haritam burada bitiyor. Dayı kapıyı bizi durdurmak için değil, korumak için kapatmış.'],[0,'Kara camda kendimi gördüm. Arkamda bir ışık vardı, kırmızı ve sakin.'],[1,'Mantarlara şarkı söyledik. Aşağıdaki nabız yavaşladı, hepimiz duyduk.'],[4,'Kalp kızgın değil, korkuyor. Her patlamada biraz daha hızlı atıyor.'],[7,'Onu susturma, uyut. Şarkımızın sözleri bu notlarda, sırayla oku.']];
// ıvır zıvır: her katta iki tür, kazarken çıkar; yirmi dördü tamamlanınca çift maden şansı iki kat olur
const IVIR=['Paslı kaşık','Tek eldiven','Kilden ördek','Çamurlu çizme','Kırık fener','Taş gözlük','Mor bilye','Kristal bardak','Fosil kurabiye','Dev tırnak','Yanık tava','Erimiş mum','Dayı’nın terliği','Bıyık tarağı','Kokulu çorap','Çürük yumurta','Kara ayna','Cam çatal','Mantar şemsiye','Işıklı şapka','Ay çöreği','Uçan düğme','Sıcak düdük','Kırmızı makara'];
// yeni turun ocak kuralları: kalp yatışınca üçünden biri seçilir
const KURAL=[{ad:'Altın ocak',iyi:'Madenler yarı yarıya daha pahalı',kotu:'Gaz cepleri çok daha sık'},{ad:'Fırtına ocağı',iyi:'Matkap iki kat hızlı',kotu:'Yakıt yarı yarıya çabuk biter'},{ad:'Tüy ocağı',iyi:'Her yer ay gibi, düşmek can yakmaz',kotu:'Lav çok daha sık'},{ad:'Karanlık ocak',iyi:'Hazineler üç kat para eder',kotu:'Işığın kısalır'},{ad:'Kaya ocağı',iyi:'Her inişte üç dinamit bedava',kotu:'Her yer kaya dolu'},{ad:'Bekçiler ocağı',iyi:'Bekçiler üç kat para bırakır',kotu:'Bekçiler yarı yarıya dayanıklı'}];
const kuralH=(s,r)=>{const c={0:'Z',2:'L',4:'G'}[s.kur],y0={0:GAZ_Y,2:LAV_Y,4:KAYA_Y}[s.kur],p={0:.028,2:.05,4:.07}[s.kur];if(!c)return;for(let y=y0;y<KAPI_K;y++)for(let x=1;x<EN-1;x++){const i=y*EN+x;if(s.H[i]=='#'&&!s.G[i]&&r()<p)s.H[i]=c}};
// fosiller: üç iskelet, beşer kemik. Katına göre (0-3, 4-7, 8-11) sıradaki kemik çıkar; tamamlanan iskelet köyde kalıcı bir güç verir
const FOSIL=[{ad:'Dev köstebek',ne:'Matkabın %10 hızlı kazar'},{ad:'Kor kertenkele',ne:'Isı çubuğun %30 yavaş dolar'},{ad:'Kaya balinası',ne:'Ambarın %15 genişler'}],FOS_N=5,fosK=k=>k<4?0:k<8?1:2;
// yardımcı köylüler: bir kez malzeme verilir, hep çalışır
const YARD=[{k:'tasi',ad:'Taşıyıcı',v:{kalas:2},ne:'Biten parçayı kaynakçıdan kendi alır'},{k:'buz',ad:'Buzcu',v:{kalas:3},ne:'Her inişte ısı çubuğun ilk dolunca boşalır'},{k:'yamak',ad:'Yamak',v:{civi:2},ne:'Kaynakçıda her 5 parçada 1 parça bedava'},{k:'izci',ad:'İzci',v:{vida:2},ne:'Su cepleri ve kemikler haritada görünür'},{k:'pazar',ad:'Pazarcı',v:{disli:2},ne:'Satışların %5 artar'}];
// su cepleri (O) ve kemikler (F): yalnızca görülmemiş toprağa konur
function serpi(s){s.su=1;const r=rasgele(s.tohum^0x51),H=s.H,G=s.G,koy=(a,b,c)=>{for(let i=0;i<40;i++){const x=2+Math.floor(r()*(EN-4)),y=Math.floor(a+r()*(b-a)),j=y*EN+x;if(H[j]=='#'&&!G[j]){H[j]=c;return}}};
 for(let y=30;y<KAPI_K-4;){const h=y<200?16:28;koy(y,y+h,'O');y+=h}
 for(let k=1;k<KATS;k++)if(s.fos[fosK(k)]<FOS_N)for(let i=0;i<5;i++)koy(KSIN[k]+3,(KSIN[k+1]||KAPI_K)-4,'F')}
const DX=[0,0,1,0,-1],DY=[0,-1,0,1,0];
const katOf=y=>{let k=0;while(k<KATS-1&&y>=KSIN[k+1])k++;return k};
function rasgele(t){let a=t>>>0;return()=>{a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
function madenSec(y,r){let t=0;const w=[];for(const k of HAM){const u=y-MADEN[k].m;const v=u<0?0:Math.min(1,.05+u/110)*Math.max(.05,1-Math.max(0,u-170)/240);w.push(v);t+=v}let q=r()*t;for(let i=0;i<w.length;i++)if((q-=w[i])<0)return HAM[i];return'a'}
function haritaYap(tohum,acik){const r=rasgele(tohum),h=Array(EN*BOY).fill('#');
 for(let y=2;y<BOY;y++)for(let x=1;x<EN-1;x++){const q=r(),art=(b,a,k,u)=>y<b?0:Math.min(u,a+(y-b)*k);
  let c='#',p=.085;if(q<p)c=madenSec(y,r);else if(q<(p+=.055))c='.';else if(q<(p+=art(KAYA_Y,.015,.00015,.075)))c='G';else if(q<(p+=art(LAV_Y,.012,.0003,.07)))c='L';else if(q<(p+=art(GAZ_Y,.008,.00015,.03)*(y>=KSIN[7]&&y<KSIN[8]?1.7:1)))c='Z';h[y*EN+x]=c}
 // mağaralar: kenarı maden dolu boşluklar
 for(let i=0;i<46;i++){const X=6+Math.floor(r()*(EN-12)),Y=90+Math.floor(r()*(BOY-130)),a=2+r()*3,b=1.2+r()*1.4;for(let y=-4;y<=4;y++)for(let x=-7;x<=7;x++){const u=Math.hypot(x/a,y/b),X1=X+x,Y1=Y+y;if(X1<1||X1>EN-2)continue;if(u<=1)h[Y1*EN+X1]='.';else if(u<1.45&&r()<.3)h[Y1*EN+X1]=madenSec(Y1,r)}}
 for(let y=3;y<BOY-16;y++)for(let x=1;x<EN-2;x++)if(isMaden(h[y*EN+x])&&r()<(y>=KSIN[2]&&y<KSIN[3]?.42:.16))h[y*EN+x+1]=h[y*EN+x];
 [['1',12,76],['2',14,120],['3',12,300],['4',12,620]].forEach(([c,n,a])=>{while(n--){const y=Math.floor(a+r()*(KALP_Y-8-a)),x=2+Math.floor(r()*(EN-4));h[y*EN+x]=c}});
 for(let i=0;i<7;i++){const y=KSIN[4]+4+Math.floor(r()*76),x=2+Math.floor(r()*(EN-4));h[y*EN+x]=r()<.6?'1':'3'}
 for(let x=0;x<EN;x++){h[x]='.';for(const y of[ODA_A-2,ODA_A-1,BOY-2,BOY-1])h[y*EN+x]='X'}for(let y=1;y<BOY;y++)h[y*EN]=h[y*EN+EN-1]='X';

 for(const[a,b]of[[ODA_Y,ODA_A-2],[KALP_Y,BOY-2]])for(let y=a;y<b;y++)for(let x=KEN+3;x<EN-KEN-3;x++)h[y*EN+x]='.';
 if(acik)kapiAc(h);return h}
// açık binaların önü dökme zemindir; kapalı olanların yeri düz topraktır
const BAC={kayit:0,yakit:0,alim:0,garaj:0,isle:'kaynak',market:'market',koy:'koy'};
const binaAcik=(s,k)=>!BAC[k]||s.acik[BAC[k]]>1;
const zemin=s=>{for(const b of BINA)for(let a=-1;a<=1;a++){const i=EN+b.x+a;if(binaAcik(s,b.k))s.H[i]='X';else if(s.H[i]=='X')s.H[i]='#'}};
// depolar, eser odaları ve madenciler: yalnızca kazılmamış yere konur, bulunanlar bir daha konmaz
function odalar(s,r){zemin(s);const H=s.H,G=s.G,bosMu=(x,y,a,b)=>{for(let j=-b;j<=b;j++)for(let i=-a;i<=a;i++){const c=H[(y+j)*EN+x+i];if('XRYS'.includes(c)||G[(y+j)*EN+x+i]&&c=='.')return false}return true};
 for(const d of DEPO){for(let y=d.y-2;y<=d.y;y++)for(let x=DEPO_X-4;x<=DEPO_X+4;x++)H[y*EN+x]='.';for(let x=DEPO_X-4;x<=DEPO_X+4;x++){const i=(d.y+1)*EN+x;if(!(G[i]&&H[i]=='.'))H[i]='X'}}
 const yer=(k,a,b)=>{const u=KSIN[k]+(k?8:30),v=(KSIN[k+1]||KALP_Y)-(k==6?22:8);for(let i=0;i<300;i++){const x=a+2+Math.floor(r()*(EN-2*a-4)),y=u+Math.floor(r()*(v-u));if(bosMu(x,y,a,b))return[x,y]}return null};
 for(let i=0;i<EN*BOY;i++)if(H[i]=='R'||H[i]=='Y'||H[i]=='S'||H[i]=='A')H[i]='#';
 if(s.acik.defter>1)ESER.forEach((_,k)=>{if(s.eser[k])return;const q=yer(k,3,2);if(!q)return;const[x,y]=q;for(let j=-2;j<=2;j++)for(let i=-3;i<=3;i++){const kn=Math.abs(i)==3||Math.abs(j)==2;H[(y+j)*EN+x+i]=kn?(k>1&&Math.abs(i)<3?'G':'#'):'.'}H[(y+1)*EN+x]='R'});
 if(s.acik.koy>1)KURT.forEach((m,n)=>{if(s.kurt.includes(n)||s.yolcu.includes(n))return;const q=yer(m.k,2,1);if(!q)return;const[x,y]=q;for(let i=-1;i<=1;i++)H[y*EN+x+i]='.';H[y*EN+x]='Y'});
 // her katta bir zengin damar (tek madenden sekiz on parça)
 for(let k=0;k<KATS;k++){
  const q=yer(k,3,2);if(!q)continue;let en='a';for(let j=0;j<5;j++){const c=madenSec(q[1],r);if(HAM.indexOf(c)>HAM.indexOf(en))en=c}for(let j=-2;j<=2;j++)for(let i=-3;i<=3;i++)if(Math.hypot(i/2.6,j/1.7)<=1&&r()<.8)H[(q[1]+j)*EN+q[0]+i]=en}}
// yeni oyunda hiçbiri açık değildir; eski kayıtlarda hepsi açıktı, öyle kalır
const HEPSI=Object.fromEntries(ACILIS.map(a=>[a.k,2]));
const ekle6=s=>{const o={eser:{},kurt:[],yolcu:[],dpo:DEPO.map(()=>({ac:0,yakit:0})),ust:{},yolda:[],rk:{},boya:null,son:0,acik:{...HEPSI}};for(const k in o)if(s[k]==null)s[k]=o[k];if(s.v<6)s.v=6;return s};
// sipariş panosu kalktı: eski kayıtta yarım kalan siparişe verilen madenler ambarına geri döner, yeri kazılır toprak olur
const sipSil=s=>{const q=s.sip,o=q&&q.sec!=null&&q.L[q.sec];if(o&&q.v>0){s.ust??={};s.ust[o.c]=(s.ust[o.c]||0)+q.v}delete s.sip;delete s.tes;for(let x=4;x<7;x++)if(s.H[EN+x]=='X')s.H[EN+x]='#';return s};
// deprem çalışılan katta tek bir zengin damarı açığa çıkarır; yeri haritada ve ekranın kenarında görünür
function damarKoy(s,r){const H=s.H,G=s.G,a=Math.max(24,s.derin-55),b=Math.min(s.derin+16,ISI_Y[s.sv.sogutucu]-2,KALP_Y-12,s.yendi?1e9:ODA_Y-8);s.dmr=null;if(b<=a)return;
 for(let i=0;i<300;i++){const x=6+Math.floor(r()*(EN-12)),y=Math.floor(a+r()*(b-a));if(y>=ODA_Y-6&&y<=ODA_A+4||DEPO.some(D=>Math.abs(D.y-y)<7&&Math.abs(DEPO_X-x)<13)||s.yer.some(q=>Math.abs(q.x-x)<12&&Math.abs(q.y-y)<8+(q.h||0)))continue;
  const L=[];let kotu=0;for(let v=-2;v<=2;v++)for(let u=-3;u<=3;u++){const j=(y+v)*EN+x+u,c=H[j];if(!'#'.includes(c)&&!MADEN[c])kotu++;else if(Math.hypot(u/3.1,v/2.2)<=1)L.push(j)}if(kotu>5)continue;
  let en='a';for(let j=0;j<9;j++){const c=madenSec(y,r);if(MADEN[c].d>MADEN[en].d)en=c}for(const j of L){H[j]=en;G[j]=1}s.dmr={x,y,c:en,n:L.length};return}}
const kapiAc=h=>{for(let y=ODA_A-2;y<ODA_A;y++)for(let x=22;x<27;x++)h[y*EN+x]='.'};
// deprem: ana kuyular, depolar, odalar ve enkazın çevresi durur; eski yan galerilerin yarıdan çoğu çöküp yeniden toprak ve maden dolar
function gocuk(s){const H=s.H,G=s.G,r=rasgele(s.tohum^555),blok=new Map(),kuyu=new Uint8Array(EN*BOY),ac=(x,y)=>H[y*EN+x]=='.'&&G[y*EN+x],L=[];
 for(let x=1;x<EN-1;x++)for(let y=1;y<BOY;){if(!ac(x,y)){y++;continue}let u=y,dar=0;while(u<BOY&&ac(x,u)){if(!ac(x-1,u)&&!ac(x+1,u))dar++;u++}/* kuyu: en az altı kare boyunda ve çoğu yerinde iki yanı dolu */if(u-y>5&&dar>(u-y)*.6)for(;y<u;y++)kuyu[y*EN+x]=1;y=u}
 // yukarı kazılamaz: depolardan, bekçilerden ve en derin noktadan yüzeye çıkan yol hiç kapanmaz
 const an=new Int32Array(EN*BOY).fill(-1),K=[];for(let x=1;x<EN-1;x++){an[x]=x;K.push(x)}let dip=0;for(let n=0;n<K.length;n++){const i=K[n];dip=i;for(const j of[i+EN,i-1,i+1,i-EN]){const x=j%EN,y=j/EN|0;if(y>0&&y<BOY&&x>0&&x<EN-1&&an[j]<0&&ac(x,y)){an[j]=i;K.push(j)}}}
 const koru=i=>{while(i>EN&&an[i]>=0&&kuyu[i]<2){kuyu[i]=2;i=an[i]}};K.forEach(i=>{if((i/EN|0)>(dip/EN|0))dip=i});koru(dip);DEPO.forEach((D,n)=>{if(s.dpo[n]&&s.dpo[n].ac)for(let x=-4;x<=4;x++)koru(D.y*EN+DEPO_X+x)});for(const q of s.yer)if(q.t=='bekci')for(let x=-7;x<=7;x++)koru((q.y+2)*EN+q.x+x);if(s.enkaz)koru(s.enkaz.y*EN+s.enkaz.x);
 const uzak=(x,y)=>!(y<9||y>=KALP_Y-6||y>=ODA_Y-3&&y<=ODA_A+1||s.enkaz&&Math.abs(s.enkaz.x-x)<4&&Math.abs(s.enkaz.y-y)<4||DEPO.some(D=>Math.abs(D.y-y)<5&&Math.abs(DEPO_X-x)<9)||s.yer.some(q=>Math.abs(q.x-x)<9&&Math.abs(q.y-y)<8+(q.h||0)));
 for(let y=9;y<BOY-9;y++)for(let x=1;x<EN-1;x++){const i=y*EN+x;if(!ac(x,y)||kuyu[i]||!uzak(x,y))continue;const b=(y>>2)*99+(x/5|0);if(!blok.has(b))blok.set(b,r()<.8);if(blok.get(b))L.push(i)}for(const i of L)H[i]='#';return L.length}
function tazele(s){gocuk(s);const acik=[];for(let i=EN;i<EN*BOY;i++)if(s.H[i]=='.'&&s.G[i])acik.push(i);const H=haritaYap(s.tohum,s.yendi);for(let i=EN;i<EN*BOY;i++)if(s.H[i]=='.'&&s.G[i]&&H[i]!='X')H[i]='.';for(let i=EN*2;i<EN*BOY;i++)if(s.G[i]&&H[i]!='.'&&H[i]!='X')s.G[i]=0;for(const q of s.yer)if(q.t=='bekci')bekciOda(H,q,'X');s.H=H;kuralH(s,rasgele(s.tohum^31));odalar(s,rasgele(s.tohum^77));s.dn=0;bekciKoy(s,rasgele(s.tohum^919));dunya(s,rasgele(s.tohum^4242));serpi(s);
 // yeni yerler var olan bir yolun üstüne denk geldiyse yol geri açılır
 for(const i of acik)if(H[i]!='X')H[i]='.'}
// v6 → v7: sandık, külçe, parçaların istediği ham maden ve dört köy yapısı kalktı; hepsinin karşılığı geri verilir
function sur7(s){s.acik??={...HEPSI};s.ust??={};s.urun??={};s.mal??={};s.raf??={};
 for(const k in s.mz||{}){const e=ESKI_M[k]?.[s.sv[k]];if(e&&s.mz[k])s.ust[e]=(s.ust[e]||0)+s.mz[k]}delete s.mz;
 for(const f of s.firin?.y||[])if(f&&f.deger)s.para+=f.deger;if(s.firin)s.firin.y=[];
 if(s.sandik){const q=s.sandik.find(q=>q.t=='para');if(q)s.para+=q.n}delete s.sandik;
 if(s.koy){for(let i=0;i<s.koy;i++)if(!ESKI_Y.includes(i))s.para+=ESKI_YF[i];s.koy=ESKI_Y.filter(i=>i<s.koy).length}
 const r=rasgele((s.tohum^0x7a7)>>>0);for(let i=EN*2;i<EN*BOY;i++)if(s.H[i]=='S'||s.H[i]=='A')s.H[i]=madenSec(i/EN|0,r);
 if(s.py>1){s.px=BAS_X;s.py=0;s.yakit=PARCA.depo.v[s.sv.depo]} // ısı sınırları değişti, kimse sıcağın ortasında uyanmasın
 zemin(s);s.v=7;return s}
// ayrılan ham madenin hangi maden olduğu, eski sürümün kuralından: parça → bugünkü seviye → maden
const ESKI_M=(()=>{const M={3:{matkap:'e',govde:'d',motor:'e',depo:'c',sogutucu:'f',ambar:'d'},7:{matkap:'j',govde:'i',motor:'j',depo:'h',sogutucu:'k',ambar:'i'},8:{matkap:'k',govde:'j',motor:'i',depo:'h',sogutucu:'k',ambar:'j'},9:{matkap:'l',govde:'k',motor:'l',depo:'j',sogutucu:'l',ambar:'k'},10:{matkap:'m',govde:'m',motor:'l',depo:'k',sogutucu:'m',ambar:'l'},11:{matkap:'o',govde:'n',motor:'n',depo:'m',sogutucu:'n',ambar:'l'}},o={};for(const p of['matkap','govde','motor','depo','sogutucu','ambar']){o[p]=[];for(let l=0;l<11;l++)o[p][l]=M[[3,7,8,9,10,11].find(q=>q>l)][p]}return o})();
// v5: harita aynı kalır, kazılmamış yerlere depolar, eserler ve madenciler konur
const sur6=s=>{ekle6(s);s.esya.varil??=0;s.rek={};odalar(s,rasgele(s.tohum^77));return tamamla(s)};
// sonradan eklenen alanlar: her açılışta eksik olanlar tamamlanır
const tamamla=s=>{if(s.v<7)sur7(s);const o={acik:{...HEPSI},acT:0,kayaC:0,urun:{},mal:{},raf:{},ev:KURT.map(()=>1),koy:0,yer:[],kem:[],not:{},ivir:{},nin:{},kapT:0,kur:null,kupa:[],dn:0,dmr:null,fos:[0,0,0],yar:{},yarN:0,isi:0,su:0};for(const k in o)if(s[k]==null)s[k]=o[k];const d=s.dn;if(d<3)bekciKoy(s,rasgele(s.tohum^919));if(d<2)dunya(s,rasgele(s.tohum^4242+d));if(!s.su)serpi(s);return s};
// kata özgü yerler: yalnızca hiç görülmemiş yere konur. Eski kayıtlara ilk açılışta, depremden sonra yeniden kurulur
function dunya(s,r){const dn=s.dn;s.dn=3;const H=s.H,G=s.G,bos=(x0,y0,x1,y1)=>{if(s.yer.some(q=>q.t=='bekci'?x0<=q.x+8&&x1>=q.x-8&&y0<=q.y+4&&y1>=q.y-5:q.t=='baca'?x0<=q.x+1&&x1>=q.x-1&&y0<=q.y+q.h&&y1>=q.y-1:YER_AD[q.t]&&x0<=q.x+7&&x1>=q.x-7&&y0<=q.y+4&&y1>=q.y-3))return false;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(x<1||x>EN-2||y<3||y>=BOY-2||G[y*EN+x]||'XRYSVKBDCMNWQI'.includes(H[y*EN+x]))return false;return true},
  yer=(k,a,u,d=u,say=60)=>{const y0=KSIN[k]+u+(k?2:12),y1=(KSIN[k+1]||KALP_Y)-d-(k==6?22:3);for(let i=0;i<say;i++){const x=a+1+Math.floor(r()*(EN-2*a-2)),y=y0+Math.floor(r()*Math.max(1,y1-y0));if(bos(x-a,y-u,x+a,y+d))return[x,y]}return null},
  koy=(q,dx,dy,c)=>{H[(q[1]+dy)*EN+q[0]+dx]=c},tekr=(n,f)=>{for(let i=0;i<n;i++)f(i)};
 s.yer=s.yer.filter(y=>y.g||y.t=='bekci'||dn>0&&!YER_AD[y.t]);for(const q of s.yer)if(q.t=='baca')for(let b=0;b<q.h;b++)H[(q.y+b)*EN+q.x]='.';
 // gizli yerler ve ıvır zıvır
 const kaz=(q,x0,y0,x1,y1)=>{for(let b=y0;b<=y1;b++)for(let a=x0;a<=x1;a++)koy(q,a,b,'.')},iyiM=(y,n=5)=>{let e='a';while(n--){const c=madenSec(y,r);if(c>e)e=c}return e},dose=(q,a,y)=>{for(let x=-a;x<=a;x++){const i=(q[1]+y)*EN+q[0]+x;if('LZ.'.includes(H[i])&&!(H[i]=='.'&&G[i]))H[i]='#'}};
 if(s.acik.defter>1)for(let k=0;k<KATS;k++){YER_K[k].split(' ').forEach((t,i)=>{const e=s.yer.find(y=>y.k==k&&y.i==i),B_={kamp:[5,2,1],maden:[7,2,1],makine:[4,2,1],gol:[7,3,4]}[t],q=e?[e.x,e.y]:yer(k,...B_,150);if(!q)return;
   if(t=='kamp'){kaz(q,-4,-1,4,0);dose(q,4,1);if(!e)koy(q,3,0,'I')}
   if(t=='maden'){kaz(q,-6,-1,3,0);dose(q,6,1);if(!e){koy(q,-3,0,'W');const c=iyiM(q[1],8);for(const b of[-1,0]){koy(q,3,b,'G');for(const a of[4,5,6])koy(q,a,b,c)}}}
   if(t=='makine'){kaz(q,-3,-1,3,0);dose(q,3,1);if(!e)koy(q,0,0,'Q')}
   if(t=='gol'){kaz(q,-5,-2,5,-1);kaz(q,-5,0,5,0);kaz(q,-4,1,4,1);kaz(q,-3,2,3,2);dose(q,6,3);for(const[a,b]of[[-6,0],[6,0],[-5,1],[5,1],[-4,2],[4,2]])koy(q,a,b,e?'#':iyiM(q[1],3))}
   if(!i&&!s.not[k])koy(q,t=='gol'?-5:-2,t=='gol'?-1:0,'N');
   if(!e)s.yer.push({t,x:q[0],y:q[1],k,i})});
  tekr(7,()=>{const q=yer(k,0,0);if(q)koy(q,0,0,'I')})}
 if(dn>0)return;
 tekr(6,()=>{const q=yer(8,5,3);if(q){for(let i=-1;i<2;i++)koy(q,i,0,'.');koy(q,0,0,'V')}});
 tekr(9,()=>{const q=yer(10,1,1);if(q)koy(q,0,0,'K')});
 if(s.kem.length<8){const q=yer(9,6,3,3,400);if(q){s.yer=s.yer.filter(y=>y.t!='kemik');s.yer.push({t:'kemik',x:q[0],y:q[1]});KEMIK.forEach(([a,b],i)=>{if(!s.kem.includes(i))koy(q,a,b,'B')})}}
 tekr(5,()=>{const q=yer(5,1,17,17,200);if(q){for(let b=-16;b<=16;b++)koy(q,0,b,'.');s.yer.push({t:'baca',x:q[0],y:q[1]-16,h:33})}});
 tekr(5,()=>{const q=yer(6,1,1);if(q)koy(q,0,0,'D')});
 tekr(10,()=>{const q=yer(8,3,2);if(!q)return;for(let b=-2;b<=2;b++)for(let a=-3;a<=3;a++)if(Math.hypot(a/3,b/2)<=1&&r()<.86)koy(q,a,b,'C')});
 tekr(7,()=>{const q=yer(9,5,3,2);if(!q)return;for(let b=-3;b<=1;b++)for(let a=-5;a<=5;a++)if(Math.hypot(a/5.3,b/3.4)<=1||b==1&&Math.abs(a)<5)koy(q,a,b,'.');for(const a of[-3,2])koy(q,a,2,'M');for(const a of[-1,0,4])koy(q,a,2,madenSec(q[1],r));koy(q,0,-3,madenSec(q[1],r))});
 tekr(6,()=>{const q=yer(10,8,5);if(!q)return;for(let b=-5;b<=5;b++)for(let a=-8;a<=8;a++){const u=Math.hypot(a/8,b/5);if(u<=1)koy(q,a,b,Math.hypot((a-(b>0?3:-3))/2.4,(b-(b>0?2:-2))/1.1)<=1?madenSec(q[1],r):'.')}});}
// yeni oyunda başlangıcın altında ilk birkaç maden hep vardır
const ILK=[[22,2,'b'],[23,2,'a'],[23,3,'a'],[21,3,'b'],[21,4,'c'],[22,5,'b'],[23,6,'c'],[21,7,'b'],[22,9,'d'],[23,10,'c'],[22,12,'d']];
const yeniKayit=(t,acik={})=>{const s=kayit5(t);s.acik=acik;ekle6(s);s.v=7;sur6(s);for(const[x,y,c]of ILK)s.H[y*EN+x]=c;return s};
const kayit5=(tohum=Math.random()*2**32>>>0)=>{const G=Array(EN*BOY).fill(0);for(let i=0;i<EN*2;i++)G[i]=1;return{v:5,tur:1,tohum,H:haritaYap(tohum),G,px:BAS_X,py:0,para:20,puan:0,yakit:10,can:10,yuk:{},sv:{matkap:0,govde:0,motor:0,depo:0,sogutucu:0,ambar:0},esya:{yedek:0,tamir:0,dinamit:0,buyuk:0,yildiz:0,isin:0,aktar:0},msj:0,derin:0,sure:0,dev:null,yendi:0,ders:{},enkaz:null,kaza:null,isaret:[],xp:0,sev:1,say:{},hed:{},firin:{l:0,y:[]},rek:{},dep:0,kalp:0,mod:'oyun'}};
// eski kayıtları taşır: v3 32 kare en, v4 48 kare en; ikisi de 597 kare derindi. Harita üstte kalır, altı yeni kazılır
function genislet(s){const W=s.v==3?32:48,K=(EN-W)/2,H=haritaYap((s.tohum^0x5bd1e995)>>>0,s.yendi),G=Array(EN*BOY).fill(0);for(let i=0;i<EN*2;i++)G[i]=1;
 for(let y=1;y<ODA_A-2;y++)for(let x=1;x<W-1;x++){const c=s.H[y*W+x],j=y*EN+x+K;if(s.G[y*W+x])G[j]=1;if(y==1){if(H[j]!='X')H[j]=c=='X'?'#':c}else H[j]=c}
 const o=kayit5(s.tohum);Object.assign(o,s,{v:5,H,G,px:s.px+K,esya:{...o.esya,...s.esya},dev:s.dev?{...s.dev,x:s.dev.x+K}:null,enkaz:s.enkaz||null,isaret:s.isaret||[],say:{derin:s.derin}});if(s.mod=='son'){o.mod='oyun';o.dev=null;o.yendi=1;kapiAc(o.H)}if(o.yendi)o.say.dayi=1;if(o.dev)o.dev.tip=1;HEDEF.forEach((h,i)=>{if((o.say[h.s]||0)>=h.n)o.hed[i]=1});if(o.py>0&&o.py<1.6&&H[EN+Math.round(o.px)]=='X')o.py=0;return sur6(o)}
// patlayan makinenin yükünün yarısı, patladığı yerde kalır
function enkazBirak(olu,s){const pay=olu.koy>YAPS.hastane?1:olu.sev>=35?.75:.5;const yuk={};let n=0;for(const[c,a]of Object.entries(olu.yuk||{}))if(a>(s.yuk[c]||0)){yuk[c]=Math.ceil((a-(s.yuk[c]||0))*pay);n+=yuk[c]}
 const x=Math.max(1,Math.min(EN-2,Math.round(olu.px))),y=Math.min(BOY-3,Math.round(olu.py));s.enkaz=n&&y>0?{x,y,yuk}:olu.enkaz||null;s.isaret=olu.isaret||s.isaret;
 // bulunan eser ölünce kaybolmaz
 if(olu.eser){for(const k in olu.eser)s.eser[k]=1;s.boya=olu.boya;for(let i=0;i<EN*BOY;i++)if(s.H[i]=='R'&&s.eser[katOf(Math.floor(i/EN))])s.H[i]='.'}return s}

class Oyun{
 constructor(s){this.s=s;this.ol=[];this.r=Math.random;this.t=0;this.vx=this.vy=0;this.yer=false;this.kaz=null;this.rota=null;this.yon=2;this.ucus=0;this.ates=[];this.bek=0;this.bina=null;this.devBek=2;this.gazIzin=0;this.pompa=0;this.onar=false;this.akis=0;this.akan=false;this.isT=0;this.inis=null;this.ac(true)}
 olay(ad,v={}){v.ad=ad;this.ol.push(v)}
 c(x,y){return x<0||x>=EN||y>=BOY?'X':y<=0?'.':this.s.H[y*EN+x]}
 koy(x,y,c){this.s.H[y*EN+x]=c}
 gor(x,y){return y<=0||x>=0&&x<EN&&y<BOY&&this.s.G[y*EN+x]}
 yet(k,l){return this.s.sv[k]>=l}
 acik(k){return this.s.acik[k]>1}
 yapi(k){return this.s.koy>YAPS[k]}
 sert(x,y){const c=this.c(x,y);return c=='X'||c=='Y'&&this.s.yolcu.length>0||c=='G'&&!(this.guc>0||this.s.sv.matkap>6)} // süper matkap kayayı da deler
 dolu(x,y){return x<0||x>=EN||this.c(x,y)!='.'}
 v(k){const v=PARCA[k].v[this.s.sv[k]];return k=='ambar'&&this.fosTam(2)?Math.round(v*1.15):v}
 get cx(){return Math.round(this.s.px)}get cy(){return Math.round(this.s.py)}
 get px(){return this.s.px}get py(){return this.s.py}
 get adet(){return Object.values(this.s.yuk).reduce((a,b)=>a+b,0)}
 // ambarda kaplanan yer ve bir maden daha sığar mı
 get hacim(){return Object.entries(this.s.yuk).reduce((t,[k,n])=>t+MYER[k]*n,0)}
 sigar(c,n=1){return this.hacim+MYER[c]*n<=this.v('ambar')}
 birak(c,n=1){const y=this.s.yuk;n=Math.min(n,y[c]||0);if(n<1)return 0;y[c]-=n;if(!y[c])delete y[c];this.yetti=0;this.olay('birakti',{c,n});return n}
 fosTam(i){return this.s.fos[i]>=FOS_N&&this.acik('koy')}
 yard(k){return!!this.s.yar[k]}
 get kg(){return Object.entries(this.s.yuk).reduce((t,[k,n])=>t+MADEN[k].kg*n,0)}
 get yukDeger(){return Object.entries(this.s.yuk).reduce((t,[k,n])=>t+this.deger(k)*n,0)}
 deger(c){return Math.floor(MADEN[c].d*(this.s.kur===0?1.5:1)*this.pay)}
 // satış payı: ustalıklar ve bitirilen katlar
 get pay(){const s=this.s,l=s.sev;return 1+(l>=5?.05:0)+(l>=25?.05:0)+(l>=50?.1:0)+(this.yapi('heykel')?.05:0)+(this.yard('pazar')?.05:0)+.01*KSIN.filter((_,k)=>s.hed[k*3]&&s.hed[k*3+1]&&s.hed[k*3+2]).length}
 get kat(){return katOf(Math.max(1,this.s.py))}
 dost(n){return this.s.kurt.includes(n)}
 // n. madencinin iyiliği: evi büyüdükçe artar, yoksa 1
 iyi(n){return this.dost(n)?KURT_V[n][this.s.ev[n]-1]:1}
 // en yakın eserin sinyali: 0 yok, 1 yanı başında
 sinyal(){const s=this.s,R=(this.kat==8?22:13)*this.iyi(7);if(s.py<20)return 0;const X=this.cx,Y=this.cy;let en=R;const a=Math.ceil(R);for(let y=Math.max(1,Y-a);y<=Math.min(BOY-1,Y+a);y++)for(let x=Math.max(0,X-a);x<Math.min(EN,X+a+1);x++)if(s.H[y*EN+x]=='R')en=Math.min(en,Math.hypot(x-X,y-Y));return en<R?1-en/R:0}
 get far(){return Math.min(5,(this.s.kur===3?-.9:0)+3.3+(this.yapi('lamba')?.3:0)+(this.s.sev>=10?.45:0)+(this.s.sev>=30?.5:0)+(this.kat==9?.8:0))}
 derece(y=this.s.py){y=Math.max(0,y);return Math.round(18+y*.63+(y/125)**2.9)}
 get yakKat(){return (this.s.kur===1?1.5:1)*(this.yapi('deniz')?.85:1)*this.iyi(3)*(this.s.rek.y>0?1/1.5:1)*(this.kat==10?.55:1)}
 get isiSinir(){const y=ISI_Y[this.s.sv.sogutucu];return y>BOY?1e9:this.derece(y)}
 // ısı çubuğu (s.isi 0-1): radyatörün sınırına yaklaşınca çalıştıkça dolar, durunca ya da yukarı çıkınca boşalır. Yarıdan sonra makine yavaşlar, dolunca gövde erir
 // isiZor: 0 altında serin, 1 sınırda, üstünde hızla dolar
 isiZor(y=this.s.py){const I=ISI_Y[this.s.sv.sogutucu],w=Math.min(I*.25,60);return I>BOY?-1:(y-I+w)/w}
 isiYuk(){return Math.max(0,(this.s.isi-.5)*2)}
 isiAdim(dt,g){const s=this.s,e=s.isi,k=this.isiZor(),dur=this.yer&&!this.kaz&&!this.sur&&!this.rota&&!g.x&&!g.y;this.dinlen=0;let h;if(this.serin>0)this.serin-=dt;
  if(s.py<=.01){h=-.5;this.buzT=0}else if(this.suda)h=-1/3;else if(s.dev)h=-1/10;/* dövüşte ısı karışmaz */else if(this.serin>0)h=-1/6;else if(k<=0)h=-1/8;else if(dur&&k<=1.2){h=-1/12;this.dinlen=1}else h=k*k/70*(this.fosTam(1)?.7:1);
  s.isi=Math.max(0,Math.min(1,e+h*dt));if(e<.5&&s.isi>=.5)this.olay('isindi',{});
  if(e<1&&s.isi>=1){if(this.yard('buz')&&!this.buzT){this.buzT=1;s.isi=0;this.olay('buz',{x:s.px,y:s.py})}else this.olay('kaynadi',{})}}
 get agir(){return 1/(1+this.kg/(350*1.65**this.s.sv.motor))} // yük makineyi yavaşlatır
 get hiz(){return[8,9.4,11,12.8,14.8,17,19.5,22,24.5,27,30,33][this.s.sv.motor]*Math.max(.45,this.agir)}
 kazSure(y,c){return(this.s.kur===1?.5:1)*(this.guc>0?.45:1)*(c=='G'&&!(this.guc>0)?3:1)*.75*20/this.v('matkap')*(1+(this.s.sv.matkap>2?2:2.5)*y/597)*(1+.35*this.isiYuk())*this.iyi(0)*(this.fosTam(0)?.9:1)*(y>=KSIN[1]&&y<KSIN[2]?.75:1)}
 isiH(y=this.s.py){return PARCA.govde.v[Math.max(0,ISI_Y.findIndex(q=>q>y))]*(.008+Math.max(0,this.derece(y)-this.isiSinir)*.0006)}
 get koruma(){return(1-this.v('sogutucu')/100)*this.iyi(4)}
 lavH(){return Math.round((this.r()<.5?58:41)*this.koruma)}
 gazH(y){return Math.round(((y*FT-3000)/15+4700*Math.max(0,(y-ODA_A)/716)**1.3)*this.koruma)}
 // bir gaz cebinin şu an götüreceği can; ol: öldürür mü
 gazTehlike(y=this.cy){if(this.s.sv.sogutucu>10)return{n:0,ol:false};const n=this.gazH(Math.max(GAZ_Y,y));return{n,ol:n>=this.s.can}}
 // gaz bölgesine girmeden sorulur: 1 ilk kez, 2 ölümcülken. true dönerse makine durur
 gazSor(y){const s=this.s;if(this.sorma||s.sv.sogutucu>10||y<GAZ_Y||s.dev&&s.dev.tip==1&&y>=ODA_Y)return false;const g=this.gazTehlike(y),k=g.ol?2:s.ders.gaz?0:1;if(k<=this.gazIzin)return false;this.gazSordu=1;if(this.t<(this.gazSus||0))return true;this.olay('gazUyari',{n:g.n,ol:g.ol,can:s.can,y});return true}
 // yüzeye çıkmaya yetecek yakıt, biraz payıyla
 get donus(){const s=this.s;return s.py<=0?0:(s.py/this.hiz*1.25+1.2)*YAK*(1+.5*(1-this.agir))*this.iyi(3)}
 ac(hep){const s=this.s,x=this.cx,y=this.cy;if(!hep&&this.sonAc==y*EN+x)return;this.sonAc=y*EN+x;const R=this.far;let yeni=0;for(let b=-5;b<=5;b++)for(let a=-5;a<=5;a++){const p=x+a,q=y+b;if(Math.hypot(a,b)>R||p<0||p>=EN||q<0||q>=BOY)continue;const i=q*EN+p;if(!s.G[i]){s.G[i]=1;yeni++}}
  if(y>s.derin){const kk=katOf(Math.max(1,s.derin));s.derin=y;this.sayac('derin',y,1);if(katOf(y)!=kk)this.hedBak();const m=TELSIZ[s.msj];if(m&&y>=m[0]){s.msj++;s.para+=m[3];this.olay('telsiz',{kim:m[1],s:m[2],p:m[3]})}}
  if(y>=GAZ_Y&&!this.gazSordu)this.gazSor(y);
  const e=s.enkaz;if(e&&e.x==x&&e.y==y){let n=0;for(const c of Object.keys(e.yuk).sort().reverse())while(e.yuk[c]>0&&this.sigar(c)){e.yuk[c]--;s.yuk[c]=(s.yuk[c]||0)+1;n++}if(!Object.values(e.yuk).some(q=>q>0))s.enkaz=null;this.olay('enkaz',{n,kaldi:!!s.enkaz,x,y})}
  const tip=y>=KALP_Y&&!s.kalp?2:y>=ODA_Y&&y<ODA_A&&!s.yendi?1:0;if(tip&&!s.dev){const n=(tip==2?4000:2000)*s.tur*(tip==2&&Object.keys(s.not).length>11?.75:1);s.dev={tip,x:EN/2,y:(tip==2?BOY:ODA_A)-4.2,can:n,top:n,faz:1};this.odaAc();this.rota=null;this.olay('devGeldi',{faz:1,tip})}
  if(!s.dev)for(const q of s.yer)if(q.t=='bekci'&&!s.nin[q.b]&&Math.abs(q.x-s.px)<6.6&&s.py>q.y-3.6&&s.py<q.y+2.6){const B=BEKCI[q.b],n=B.ref*7*s.tur*(s.kur===5?1.5:1);s.dev={tip:3,b:q.b,ox:q.x,oy:q.y,x:q.x,y:q.y+.7,can:q.can||n,top:n,faz:1,don:this.t+(q.g?1.4:3.2)};const ilk=!q.g;q.g=1;this.devBek=.4;this.rota=null;this.odaAc();this.olay('devGeldi',{tip:3,b:q.b,faz:1,ilk});break}
  return yeni}
 hasar(n,ned){const s=this.s;if(s.mod!='oyun'||n<=0)return;if(ned=='dusme'&&s.sv.govde>2)n/=2;
  if(s.sv.govde>6&&ned!='isi'&&n>=1&&this.t>=(this.kalkT||0)){this.kalkT=this.t+60;this.olay('kalkan',{x:s.px,y:s.py});return}
  if(n>=s.can&&s.sv.govde>10&&!this.nefes&&ned!='isi'){this.nefes=1;s.can=Math.max(1,this.v('govde')*.2);this.kaz=this.rota=this.sur=null;this.vx=this.vy=this.vs=0;s.px=BAS_X;s.py=0;this.yer=true;this.ates=[];this.olay('nefes',{});return}s.kaza={ned,n,can:s.can,y:s.py};s.can-=n;this.olay('hasar',{n,ned,x:s.px,y:s.py});if(s.can<=0){s.can=0;this.ol2(ned)}}
 ol2(ned){const s=this.s;s.mod='bitti';this.rota=this.kaz=null;this.olay('patladi',{ned,x:s.px,y:s.py})}
 yak(l){const s=this.s;if(s.mod!='oyun')return;if(s.sv.motor>10&&this.ucus&&!this.kaz)l=0;if(this.yapi('saat')&&this.inis&&this.inis.t<60)l*=.5;s.yakit-=l;if(s.yakit<=0&&s.sv.depo>6&&!this.hazne){this.hazne=1;s.yakit=this.v('depo')*.1;this.olay('hazne',{})}if(s.yakit<=0){s.yakit=0;s.kaza={ned:'yakit',n:Math.ceil(this.donus),can:s.can,y:s.py};this.ol2('yakit')}}
 // ---- hareket: g={x:-1..1,y:-1 uç / 1 kaz}
 // sayı olmayan konum, hız ya da depo kaydı bozar; yüzeye alıp sağlam değer yazar
 saglam(){const s=this.s,n=v=>typeof v=='number'&&isFinite(v);if(!n(s.px)||!n(s.py)){s.px=24;s.py=0;this.kaz=this.rota=null;this.vx=this.vy=this.vs=0}if(!n(this.vx))this.vx=0;if(!n(this.vy))this.vy=this.vs=0;if(!n(s.yakit))s.yakit=this.v('depo');if(!n(s.can))s.can=this.v('govde')}
 adim(dt,g={x:0,y:0}){const s=this.s;if(!isFinite(g.x)||!isFinite(g.y))g={x:0,y:0};this.saglam();this.t+=dt;if(s.mod!='oyun')return;s.sure+=dt;this.ucus=0;
  if(s.derin>=150&&s.py>90&&s.sure>(this.bosB||0)){this.bosB=s.sure+9;if(this.bosD!=(s.dep||0)&&!s.dev&&s.py>s.derin-130&&s.sure-(s.dep||0)>=420&&this.bitik>.5){this.bosD=s.dep||0;this.olay('bosaldi')}}
  if(this.rota&&this.rota.tut){if(!(g.y<-.45&&Math.abs(g.x)<(g.a?.45:.8))){this.rota=null;this.ucus=0}}else if(g.x||g.y)this.rota=null;
  if(this.guc>0&&(this.guc-=dt)<=0){this.guc=0;this.olay('gucSon')}
  // gizli yere ilk giriş ve göl: suda can dolar, yakıt gitmez, sıcak işlemez
  this.suda=false;for(const q of s.yer)if(YER_AD[q.t]&&Math.abs(q.y-s.py)<4&&Math.abs(q.x-s.px)<6.5){const dx=Math.abs(q.x-s.px),dy=s.py-q.y;if(!q.g&&dx<5.5&&dy>-2.6&&dy<2.6&&this.c(this.cx,this.cy)=='.'&&!this.kaz){q.g=1;this.xpAl(25+q.k*6);this.sayac('yer');this.olay('yer',{t:q.t,x:q.x,y:q.y,k:q.k});for(let b=-3;b<=3;b++)for(let a=-7;a<=7;a++){const X=q.x+a,Y_=q.y+b;if(X>0&&X<EN-1&&Y_>0&&Y_<BOY)s.G[Y_*EN+X]=1}}
   if(q.t=='gol'&&dy>-.35&&dy<2.6&&dx<5.6){this.suda=true;const m=this.v('govde');if(s.can<m)s.can=Math.min(m,s.can+m*.05*dt)}}
  if(this.suda&&!this.sudaE)this.olay('suya',{x:s.px,y:s.py});this.sudaE=this.suda;
  if(this.bay>0&&(this.bay-=dt)<=0){this.bay=0;this.olay('bayramBitti')}
  if(this.sur)this.surAdim(dt);
  else if(this.kaz)this.kazAdim(dt);
  else if(this.rota)this.rotaAdim(dt);
  else this.fizik(dt,g);
  if(s.mod!='oyun')return;
  if(!this.suda)this.yak((this.kaz||this.ucus?YAK:s.py<=0?0:.05)*dt*(1+.5*(1-this.agir))*(1+.3*this.isiYuk())*this.yakKat);if(s.rek.y>0&&(s.rek.y-=dt)<=0){s.rek.y=0;this.olay('gucBitti')}
  this.inisBak(dt);
  this.ac();
  // sınırı aşınca yarım saniyede bir can gider. Sayı sabittir (o derinlikte beklenen gövdeye göre), sağlam gövde daha uzun dayanır
  this.isiAdim(dt,g);this.sicak=s.isi>=1&&s.py>1?Math.max(1,this.derece()-this.isiSinir):0;if(this.sicak&&(this.isT+=dt)>=.5){this.isT=0;this.hasar(this.isiH(),'isi');if(s.mod!='oyun')return}
  for(const f of s.firin.y)if(f&&f.kal>0&&(f.kal-=dt)<=0){f.kal=0;this.olay('firinHazir')}
  if(this.yard('tasi'))s.firin.y.forEach((f,i)=>{if(f&&!(f.kal>0))this.firinAl(i)});
  this.binaBak(g,dt);if(s.dev)this.dovus(dt)}
 // vagon: raylar boyunca on altı kare, önüne geleni delip madeni toplar; lav ve gaz zarar vermez
 surAdim(dt){const s=this.s,u=this.sur;u.t+=dt;if(u.t<.35)return;let yol=Math.min(26,8+u.t*24)*dt;this.yon=u.d>0?2:4;while(yol>0&&u.n>0){const hx=u.x+u.d,c=this.c(hx,u.y);if(hx<1||hx>EN-2||c=='X'||'RYSBNQ'.includes(c)){u.n=0;break}if(this.dolu(hx,u.y)){if('GLZ#'.includes(c)){this.koy(hx,u.y,'.');this.olay('kir',{x:hx,y:u.y,c})}else this.kir(hx,u.y);if(this.sur!=u)return}
   const a=Math.min(yol,Math.abs(hx-s.px));s.px+=u.d*a;yol-=a;if(Math.abs(hx-s.px)<.001){s.px=hx;u.x=hx;u.n--;this.ac()}if(!a)break}
  s.py=u.y;if(u.n<=0){this.sur=null;this.vx=u.d*3;this.vy=0;this.yer=this.dolu(this.cx,this.cy+1);s.yer.push({t:'ray',x:Math.min(u.x0,this.cx),n:Math.abs(this.cx-u.x0)+1,y:u.y,g:1});this.olay('vagonBitti')}}
 // buhar bacasının içinde miyim
 get bacada(){const s=this.s;if(s.py<KSIN[5]-2||s.py>KSIN[6]+2)return null;return s.yer.find(y=>y.t=='baca'&&Math.abs(s.px-y.x)<.7&&s.py>y.y-1.5&&s.py<y.y+y.h)}
 // yukarı itilirken tavana dayanınca aynı sıradaki en yakın açıklığa kendiliğinden kayar (en çok beş kare)
 acikYan(){const x=this.cx,y=this.cy;if(!this.dolu(x,y-1)){const k=this.s.px-x;/* köşeye sürtüyorsa kendi sütununa ortalan */if(Math.abs(k)>.1&&this.dolu(x+Math.sign(k),y-1))return x}if(!this.dolu(x,y-1))return this.asX!=null&&Math.abs(this.asX-this.s.px)>.1&&Math.abs(this.asX-this.s.px)<.9?this.asX:null;if(this.s.py-y>.2)return null;const ilk=this.yon==4?-1:1,ac=[1,1];
  for(let n=1;n<6;n++)for(const i of[0,1]){const X=x+n*(i?-ilk:ilk);if(!ac[i])continue;if(X<1||X>EN-2||this.dolu(X,y)){ac[i]=0;continue}if(!this.dolu(X,y-1))return X}return null}
 // yukarı basılı tutulurken çıkış görünmüyorsa, kazılmış ve görülmüş tünellerden yüzeye giden en kısa yol; kazma yok, bırakınca durur
 eveTut(){const s=this.s,X=this.cx,Y=this.cy;if(Y<1||s.dev)return false;const il=new Map([[Y*EN+X,-1]]),L=[Y*EN+X];let son=-1;for(let n=0;n<L.length;n++){const i=L[n];if(i<EN){son=i;break}for(const j of[i-EN,i-1,i+1,i+EN]){const x=j%EN;if(x<1||x>EN-2||j<0||j>=EN*(BOY-2)||il.has(j)||j>=EN&&(s.H[j]!='.'||!s.G[j]))continue;il.set(j,i);L.push(j)}}
  if(son<0)return false;const yol=[];for(let i=son;i>=0;i=il.get(i))yol.unshift([i%EN,i/EN|0]);this.rota={x:yol[yol.length-1][0],y:0,yol,i:0,h:0,tut:1};return true}
 // dökme zeminde (depo, bekçi odası, bina önü) aşağı basılı tutulunca en yakın kazılabilir sütun; aradaki tek kare toprak kazılır
 asagiYan(){const x=this.cx,y=this.cy;if(!this.yer||!this.sert(x,y+1))return null;const kaya=this.c(x,y+1)!='X';/* kayada yalnız açık yoldan kayar, kazmaz */const ilk=this.yon==4?-1:1,ac=[1,1];
  for(let n=1;n<13;n++)for(const i of[0,1]){const X=x+n*(i?-ilk:ilk),c=this.c(X,y);if(!ac[i])continue;if(X<1||X>EN-2||c!='.'&&(kaya||c!='#'&&!isMaden(c))||kaya&&n>4){ac[i]=0;continue}const al=this.c(X,y+1);if(!this.sert(X,y+1)&&!(kaya&&al!='.'&&al!='#'&&!isMaden(al)))return X;if(c!='.')ac[i]=0}return null}
 // rüzgâr: duvara değmeden düz yukarı uçtukça hız birikir (en çok bir buçuk katı); yana dönünce ya da tavana değince söner
 ruzBak(dt,duz){const e=this.ruz||0;this.ruz=duz&&!this.s.dev&&this.s.py>10?Math.min(1,e+dt/2.4):Math.max(0,e-dt*(this.s.py<11?6:2.5));if(this.ruz>=1&&e<1)this.olay('ruzgar')}
 fizik(dt,g){const s=this.s,V=this.hiz,yer0=this.yer;
  // çapraz iterken duvara dayanıp kaldıysa bir süre dik itiyormuş say
  if(g.y<-.45&&Math.abs(g.x)<.8&&s.py>.9){if(Math.hypot(s.px-(this.dkX??-9),s.py-(this.dkY??-9))<.02)this.dkT=(this.dkT||0)+dt;else{this.dkT=0;this.dkX=s.px;this.dkY=s.py}if(this.dkT>.3){this.dik=g.a?.9:2.5;this.dkC=this.cy;this.dkT=0}}else this.dkT=this.dik=0;
  if(this.dik>0){this.dik=this.cy<this.dkC?0:this.dik-dt;g={x:0,y:g.y,a:g.a}}
  if(g.y<-.5&&Math.abs(g.x)<.35){const X=this.acikYan();this.asX=X;if(X==null&&s.py>.9&&s.yakit>0&&s.sv.motor<7&&this.dolu(this.cx,this.cy-1)&&Math.abs(this.vy)<3){if((this.tutT=(this.tutT||0)+dt)>.3){this.tutT=0;if(this.eveTut())return}}else this.tutT=0;if(X!=null&&Math.abs(X-s.px)>.05)g={x:Math.max(-.9,Math.min(.9,(X-s.px)*3)),y:g.y,a:g.a}}else this.asX=null;
  if(g.y>.5&&Math.abs(g.x)<.35&&this.yer&&!s.dev&&(this.sert(this.cx,this.cy+1)||this.agX!=null)){if((this.agT=(this.agT||0)+dt)>(this.c(this.cx,this.cy+1)=='X'?.25:.5)){const X=this.agX=this.asagiYan()??(this.agX!=null&&Math.abs(this.agX-s.px)>.08&&Math.abs(this.agX-s.px)<1?this.agX:null);if(X!=null)g={x:Math.abs(X-s.px)>1?Math.sign(X-s.px)*.8:Math.max(-.8,Math.min(.8,(X-s.px)*3)),y:0}}}else{this.agT=0;this.agX=null}
  // altı boş ama kenara yarım basıyorsa aşağı itince çukura ortalanır
  if(g.y>.5&&Math.abs(g.x)<.5&&this.yer&&this.agX==null&&s.py>=0&&!this.dolu(this.cx,this.cy+1)){const k=this.cx-s.px;if(Math.abs(k)>.04)g={x:Math.max(-.8,Math.min(.8,k*4+Math.sign(k)*.12)),y:0}}
  if(g.x)this.yon=g.x>0?2:4;
  const kopru=yer0&&s.py<.03&&s.py>-.03&&Math.abs(g.x)>.4&&g.y<.4; // yüzeyde yana sürerken çukurun üstünden geçer
  // parmakla uçuş: hız doğrudan parmağın açısına ve uzaklığına gider, yatay tutunca alçalmaz, merkezde asılı kalır. Sert dalış eski kuraldadır
  if(g.a)this.asT=.45;else if(this.asT>0&&!g.x&&!g.y&&!yer0){this.asT-=dt;g={x:0,y:.12,a:1}}else this.asT=0;
  const an=g.a&&s.yakit>0&&g.y<=.9&&!(yer0&&g.y>=0)&&!(this.firla&&this.vy>0)&&!((this.vs||0)>7.5&&g.y>=0);
  // yön değişince ince ayar için yavaş uçar, aynı yöne .7 sn gidince tam hıza çıkar
  if(an&&(g.x||g.y)){const q=Math.atan2(g.y,g.x),f=Math.abs(Math.atan2(Math.sin(q-(this.ucQ??q)),Math.cos(q-(this.ucQ??q))));this.ucQ=(this.ucQ??q)+Math.atan2(Math.sin(q-(this.ucQ??q)),Math.cos(q-(this.ucQ??q)))*Math.min(1,dt*6);this.ucT=f>.6?Math.max(0,(this.ucT||0)-dt*5):Math.min(.7,(this.ucT||0)+dt*Math.hypot(g.x,g.y))}else this.ucT=Math.max(0,(this.ucT||0)-dt*2);
  const ince=an?.52+.48*Math.min(1,Math.max(0,(this.ucT-.2)/.5)):1;
  const uc=g.y<0&&s.yakit>0;const hx=g.x*ince*Math.min(V*.85,15)*(s.yakit>0?1:.4);this.vx+=(hx-this.vx)*Math.min(1,dt*(yer0?14:an?11:7));
  if(an){const H=Math.min(V*.85,15),y_=(g.y>0?g.y*H:g.y*(H+(V-H)*g.y*g.y))*ince,a=y_<this.vy?(26+18*this.agir)*dt:30*dt,duz=g.y<-.9&&Math.abs(this.vx)<V*.35&&this.vy<=-V*.9;this.ruzBak(dt,duz);const h_=duz?-V*(1+.5*this.ruz):y_;this.vy+=Math.max(-a,Math.min(a,(h_-this.vy)*Math.min(1,dt*14)));this.ucus=1}
  else if(uc){this.vy-=(16+16*this.agir)*dt;this.ruzBak(dt,this.vy<=-V*.9&&Math.abs(this.vx)<V*.35);this.vy=Math.max(-V*(1+.5*this.ruz),this.vy);this.ucus=1}else if(g.x&&!yer0)this.ucus=.5;if(!uc)this.ruzBak(dt,false);
  const dal=g.y>0&&!yer0,tuy=this.kat==10||s.kur===2; // aşağı itince dalar, motoru güçlü olan daha hızlı iner
  const ay=tuy,suz=!yer0&&g.x&&!g.y&&s.yakit>0&&(this.vs||0)<5&&!this.firla&&(this.vy>=0||this.itti);if(uc)this.itti=1;else if(this.vy>=0)this.itti=0; // havada yalnız yana gidiyorsa hızı söner, yavaşça süzülür; sert düşüşü kurtarmaz
  if(an);else if(suz)this.vy+=((ay?1.8:2.8)-this.vy)*Math.min(1,dt*8);else this.vy=Math.min(dal?Math.max(17,V):ay?5.5:17,this.vy+(dal?22:ay?5:12.5)*dt);
  const bc=this.bacada;if(bc&&g.y<=0){if(!this.buhar){this.buhar=1;this.olay('baca',{x:bc.x,y:s.py});bc.g=1}this.vy=Math.max(-19,this.vy-70*dt);this.ucus=0;s.px+=(bc.x-s.px)*Math.min(1,dt*6)*(g.x?0:1)}else if(!bc)this.buhar=0;
  if(this.suda&&this.vy>2.4){this.vy=2.4;this.vs=0}
  if(uc||suz||an||this.vy<=0){this.vs=an?Math.min(7,Math.max(0,this.vy)):Math.max(0,this.vy);if(this.vy<=0)this.firla=0}else this.vs=Math.min(34,(this.vs||0)+12.5*dt);if(!s.ders.dusme&&s.sev<20&&!tuy&&this.vs>5&&s.py>1&&!this.firla&&!this.dolu(this.cx,this.cy+1)&&!this.dolu(this.cx,this.cy+2)){this.olay('hizli');s.ders.dusme=1;this.ilkD=this.t} // vs: serbest düşüş hızı
  // kuyudan geçerken yana itiyorsa bir karelik tünelin ağzına tutunur, önünden kayıp gitmez
  if(!yer0&&!s.dev&&Math.abs(g.x)>.45&&Math.abs(g.x)>Math.abs(g.y)*.7){const d=Math.sign(g.x),X=this.cx+d,yy=s.py+this.vy*dt,Y=Math.round(yy);if(Y>0&&Math.abs(yy-Y)<.32&&Math.abs(s.px-this.cx)<.25&&!this.dolu(X,Y)&&this.dolu(X,Y+1)&&this.dolu(X,Y-1)){s.py+=(Y-s.py)*Math.min(1,dt*24);this.vy=this.vs=this.firla=0;this.vx=d*Math.max(Math.abs(this.vx),3)}}
  // yatay
  let nx=s.px+this.vx*dt,duv=0;const y0=Math.round(s.py-.37),y1=Math.round(s.py+.44),d=Math.sign(this.vx);
  if(d){const kx=Math.round(nx+d*.38);if(kx!=Math.round(s.px))for(let y=y0;y<=y1;y++)if(this.dolu(kx,y)){nx=kx-d*.88;this.vx=0;duv=d;break}}s.px=nx;
  // dikey
  let ny=s.py+this.vy*dt;const x0=Math.round(s.px-.34),x1=Math.round(s.px+.34);this.yer=false;
  if(this.vy>=0){const ky=Math.floor(ny+1);if(ky>Math.floor(s.py+.93))for(let x=x0;x<=x1;x++)if(this.dolu(x,ky)||ky==1&&kopru){ny=ky-1;const v=this.vs;/* paletin değdiği karelerden biri mantarsa zıplatır */const mx=this.c(x0,ky)=='M'?x0:this.c(x1,ky)=='M'?x1:-1,ma=mx>=0&&g.y<=0&&(v>2.2||this.vy>2.2);this.vy=this.vs=0;if(ma){this.vy=-Math.min(19,V*.55+7);ny=ky-1.02;this.firla=0;this.olay('zipla',{x:mx,y:ky});break}this.yer=true;if((this.firla||v>7.5)&&s.sev<20&&!tuy&&ky>1){this.hasar(this.firla?5+Math.floor(this.r()*5):this.t-(this.ilkD??-9)<3?1:/* ilk düşüş yalnız uyarır */Math.min(8,3+Math.floor((v-7.5)/5.2)),'dusme');this.firla=0;if(s.mod!='oyun')return}else if(v>4)this.olay('kon');break}}
  else{const ky=Math.round(ny-.38);if(ky!=Math.round(s.py))for(let x=x0;x<=x1;x++)if(this.dolu(x,ky)){ny=ky+.88;this.vy=0;break}if(ny<TAVAN){ny=TAVAN;this.vy=0}}
  s.py=ny;
  // eğik uçarken tavandaki bir karelik bacanın ağzını kaçırmaz
  if(g.a&&!this.yer&&!s.dev&&g.y<-.3&&-g.y>Math.abs(g.x)*.7&&s.py>.9){const X=Math.round(s.px),Y=this.cy;if(Math.abs(s.px-X)<.3&&s.py-Y<.2&&!this.dolu(X,Y-1)&&(this.dolu(X-1,Y-1)||this.dolu(X+1,Y-1))){s.px+=(X-s.px)*Math.min(1,dt*20);this.vx*=.6}}
  // parmakla uçarken: duvara değmek kazmaz, .3 sn itmek gerekir; konduğu an da .16 sn bekler. Az önce kazdıysa beklemez
  if(!this.yer)this.konT=0;else this.konT=(this.konT||0)+dt;
  if(g.a&&duv&&duv==Math.sign(g.x)){const w=this.cx+duv+','+this.cy;this.itT=this.itW==w?(this.itT||0)+dt:0;this.itW=w;
   // duvarın hemen altında ya da üstünde açık bir ağız varsa oraya kayar
   if(!this.yer&&!s.dev&&Math.abs(g.x)>Math.abs(g.y)*.8){let en=.95,H=this.dolu(this.cx+duv,this.cy)?null:this.cy;if(H!=null)en=Math.abs(H-s.py);else for(const q of[-1,1]){const Y=this.cy+q,u=Math.abs(Y-s.py);if(u<en&&g.y*q>-.35&&Y>0&&!this.dolu(this.cx+duv,Y)&&!this.dolu(this.cx,Y)){en=u;H=Y}}if(H!=null){s.py+=Math.sign(H-s.py)*Math.min(en,dt*5.5);this.vy=0;this.itT=0}}}else this.itT=0;
  const sabir=!g.a||this.t-(this.kazB??-9)<.35,ity=sabir||this.itT>(this.yer&&this.konT>.3?0:.3),iny=sabir||this.konT>.16;
  // kazmaya başla; motor güçlenince havada yana, sonra yukarı da kazar
  if(g.y<0&&(!g.a||-g.y>Math.abs(g.x)*1.3)&&s.sv.motor>6&&!s.dev&&this.dolu(this.cx,this.cy-1)&&s.py-this.cy<.06&&this.cy>1)this.kazBas(this.cx,this.cy-1,1);
  else if(!this.yer&&g.x&&(!g.a||Math.abs(g.x)>Math.abs(g.y)*1.3)&&duv==Math.sign(g.x)&&s.sv.motor>2&&s.py>.6&&Math.abs(this.vy)<9){if(ity)this.kazBas(this.cx+duv,this.cy,duv>0?2:4)}
  else if(this.yer){const x=this.cx,y=this.cy;if(g.y>0&&(!g.a||g.y>Math.abs(g.x)*1.3)){if(iny)this.kazBas(x,y+1,3)}else if(g.x&&duv==Math.sign(g.x)&&y>0&&ity)this.kazBas(x+duv,y,duv>0?2:4)}}
 kazBas(x,y,yon){const s=this.s;if(s.yakit<=0||this.c(x,y)=='.')return false;if(this.sert(x,y)){if(this.c(x,y)=='G')s.kayaC=(s.kayaC||0)+1;if(this.t>this.bek){this.bek=this.t+.7;this.olay('sert',{x,y,c:this.c(x,y)})}return false}
  if(this.gazSor(y))return false;
  this.yon=yon;this.kaz={x,y,p:0,x0:s.px,y0:s.py,c:this.c(x,y)};this.vx=this.vy=this.vs=0;return true}
 kazAdim(dt){const s=this.s,k=this.kaz;k.p+=dt/this.kazSure(k.y,k.c);const p=Math.min(1,k.p);if(this.yon==3||this.yon==1){s.px+=(k.x-s.px)*Math.min(1,dt*18);s.py=k.y0+(k.y-k.y0)*p}else{s.px=k.x0+(k.x-k.x0)*p;s.py+=(k.y-s.py)*Math.min(1,dt*16)}
  if(p>=1){s.px=k.x;s.py=k.y;this.kaz=null;this.kazB=this.t;this.yer=this.dolu(k.x,k.y+1);this.kir(k.x,k.y);if(this.yon==1)this.vy=-4;
   // çift vuruş: aynı yöndeki sonraki kare de kırılır; tehlikeli ve özel karelere dokunmaz
   if(s.sv.matkap>10&&s.mod=='oyun'&&!this.sur){const x=k.x+DX[this.yon],y=k.y+DY[this.yon],c=this.c(x,y);if((c=='#'||isMaden(c)&&this.sigar(c))&&x>0&&x<EN-1)this.kir(x,y)}
   if(s.sv.ambar>6&&s.mod=='oyun')this.cek(k.x,k.y);if(this.rota)this.rota.yol=null}}
 // mıknatıs: kazılan karenin yanındaki madenler gelir, yerleri boşalır
 cek(x,y){const s=this.s,R=s.sv.ambar>10?2:1;for(let b=-R;b<=R;b++)for(let a=-R;a<=R;a++){if(Math.abs(a)+Math.abs(b)>R||!(a||b))continue;const c=this.c(x+a,y+b);if(isMaden(c)&&this.sigar(c)){this.kir(x+a,y+b);this.olay('cekildi',{x:x+a,y:y+b,c})}}}
 kir(x,y){const s=this.s,c=this.c(x,y);this.koy(x,y,'.');this.olay('kir',{x,y,c});
  // elek: yer başına en ucuz olanı atar, hedefte gerekenlere dokunmaz
  if(isMaden(c)&&s.sv.ambar>2){const L=this.lazim,b=k=>MADEN[k].d/MYER[k];while(!this.sigar(c)){const u=Object.keys(s.yuk).filter(k=>s.yuk[k]>0&&!L.has(k)).sort((x,y)=>b(x)-b(y))[0];if(!u||u==c||b(u)>=b(c)&&!L.has(c))break;if(!--s.yuk[u])delete s.yuk[u];this.olay('elendi',{x,y,u,c})}}
  if(isMaden(c)&&s.sv.depo>2)s.yakit=Math.min(this.v('depo'),s.yakit+this.v('depo')*.004);
  if(isMaden(c)){if(this.sigar(c)){const lavli=this.kat==5&&[1,2,3,4].some(k=>this.c(x+DX[k],y+DY[k])=='L'),n=(lavli||this.bay>0||this.r()<(s.ivTam?.1:.05))&&this.sigar(c,2)?2:1;s.yuk[c]=(s.yuk[c]||0)+n;s.puan+=MADEN[c].p*s.tur*n;this.sayac('m_'+c,n);this.sayac('parca',n);this.xpAl((1+HAM.indexOf(c))*n);
   if(this.inis){this.inis.n+=n;this.inis.d+=this.deger(c)*n}this.olay('maden',{x,y,c,n});if(!this.yetti&&this.yeter){this.yetti=1;this.olay('yetti',{})}this.dmrBak(x,y)}else this.olay('dolu',{x,y,c})}
  else if(HAZINE[c]){const h=HAZINE[c];const p=h.d*(s.kur===3?3:1);s.para+=p;this.sayac('hazine');this.xpAl(20+y/20);s.puan+=HAZ_P*s.tur;this.olay('hazine',{x,y,c,p})}
  else if(c=='R'){const k=katOf(y);s.eser[k]=1;s.para+=HODUL[k];this.xpAl(30+y/10);this.olay('eser',{k,p:HODUL[k],x,y,hep:ESER.every((_,i)=>s.eser[i])})}
  else if(c=='N'){const k=katOf(y);s.not[k]=1;this.xpAl(30+k*5);this.olay('not',{k,x,y,n:Object.keys(s.not).length})}
  else if(c=='W'){const n=k_=>s.esya[k_]=Math.min(99,s.esya[k_]+2);n(y>KSIN[4]?'buyuk':'dinamit');this.olay('kutu',{x,y,k:y>KSIN[4]?'buyuk':'dinamit'})}
  else if(c=='Q'){this.guc=30;this.olay('guc',{x,y})}
  else if(c=='I'){const k=katOf(y),a=k*2,i=!s.ivir[a]?a:!s.ivir[a+1]?a+1:a+(this.r()<.5?0:1),ye=!s.ivir[i],p=Math.max(20,Math.round(HODUL[k]*(ye?.12:.05)/10)*10);s.ivir[i]=(s.ivir[i]||0)+1;s.para+=p;this.xpAl(ye?15+k*3:5);const n=Object.keys(s.ivir).length;if(n==IVIR.length)s.ivTam=1;this.olay('ivir',{i,x,y,p,ye,n})}
  else if(c=='V'){const d=this.yon==4?-1:this.yon==2?1:x<EN/2?1:-1;this.sur={d,n:16,x,y,x0:x,t:0};s.px=x;s.py=y;this.vx=this.vy=0;if(this.rota)this.rota=null;this.sayac('vagon');this.olay('vagon',{x,y,d})}
  else if(c=='K'){let n=0;for(let b=-9;b<=9;b++)for(let a=-9;a<=9;a++){const p=x+a,q=y+b;if(Math.hypot(a,b)>9||p<0||p>=EN||q<1||q>=BOY)continue;if(!s.G[q*EN+p]){s.G[q*EN+p]=1;n++}}this.sayac('isik');this.xpAl(12);this.olay('isik',{x,y})}
  else if(c=='B'){const q=s.yer.find(y=>y.t=='kemik'),i=q?KEMIK.findIndex(([a,b])=>q.x+a==x&&q.y+b==y):-1;if(i>=0&&!s.kem.includes(i)){s.kem.push(i);q.g=1;s.para+=KEM_1;this.xpAl(15);const tam=s.kem.length==8;if(tam){s.para+=KEM_P;this.xpAl(80)}this.olay('iskelet',{x,y,n:s.kem.length,tam})}}
  else if(c=='D'){this.bay=20;s.para+=8000;this.sayac('kasa');this.olay('bayram',{x,y})}
  else if(c=='O'){s.isi=0;this.serin=20;this.sayac('su');this.xpAl(8);this.olay('suCebi',{x,y})}
  else if(c=='F'){const i=fosK(katOf(y)),tam0=s.fos[i]>=FOS_N,p=Math.round(HODUL[katOf(y)]*(tam0?.1:.2)/10)*10;if(!tam0)s.fos[i]++;s.para+=p;this.xpAl(15);this.sayac('kemik');this.olay('fosil',{i,n:s.fos[i],p,x,y,ye:!tam0,tam:!tam0&&s.fos[i]>=FOS_N})}
  else if(c=='M')this.xpAl(10);
  else if(c=='C'){const L=[[x,y]];for(let i=0;i<L.length&&L.length<60;i++)for(let k=0;k<8;k++){const a=L[i][0]+[1,-1,0,0,1,1,-1,-1][k],b=L[i][1]+[0,0,1,-1,1,-1,1,-1][k];if(this.c(a,b)=='C'){this.koy(a,b,'.');L.push([a,b])}}const p=L.length*2500;s.para+=p;this.sayac('cam');this.xpAl(4*L.length);this.sonAc=-1;this.olay('cam',{x,y,L,p})}
  else if(c=='Y'){const b_=i=>!s.kurt.includes(i)&&!s.yolcu.includes(i);let n=KURT.findIndex((m,i)=>m.k==katOf(y)&&b_(i));if(n<0)n=KURT.findIndex((m,i)=>b_(i));if(n>=0){s.yolcu.push(n);this.olay('madenci',{n,x,y})}}
  else if(c=='L'&&s.sv.sogutucu>6){const m=madenSec(y,this.r);this.koy(x,y,m);this.olay('lavMaden',{x,y});this.kir(x,y)}
  else if(c=='Z'&&s.sv.sogutucu>10){s.yakit=Math.min(this.v('depo'),s.yakit+this.v('depo')*.03);this.olay('gazYut',{x,y})}
  else if(c=='L'){this.olay('lav',{x,y});this.hasar(this.lavH(y),'lav')}
  else if(c=='Z'){this.olay('gaz',{x,y});this.hasar(this.gazH(y),'gaz')}}
 // ---- hedefe kendi gitme: yalnızca bot ve sınama kullanır, oyunda yoktur
 git(x,y){const s=this.s;if(s.mod!='oyun')return false;this.rota={x:Math.max(1,Math.min(EN-2,x)),y:Math.max(-4,Math.min(BOY-3,y)),yol:null,h:Math.hypot(this.vx,this.vy),ilk:true};return true}
 // yukarı ve havadayken yana kazılamaz; görülmeyen hücre toprak sayılır; görülen gazın dumanı bellidir, ondan kaçılır
 yolBul(hx,hy,uzak){const X=this.cx,Y=this.cy,W=EN,o=5,id=(x,y)=>(y+o)*W+x,H=[[0,X,Y,0]],tah=(x,y)=>.12*(Math.abs(hx-x)+Math.abs(hy-y)),u=new Map([[id(X,Y),0]]),il=new Map(),hd=id(hx,hy),dol=this.hacim>=this.v('ambar');let en=id(X,Y),ed=Math.hypot(hx-X,hy-Y);
  const gc=(x,y)=>y<=0?'.':this.s.G[y*EN+x]?this.s.H[y*EN+x]:'#';
  const it=n=>{let i=H.push(n)-1;while(i){const p=i-1>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}},al=()=>{const b=H[0],s=H.pop();if(H.length){H[0]=s;let i=0;for(;;){let k=2*i+1;if(k>=H.length)break;if(k+1<H.length&&H[k+1][0]<H[k][0])k++;if(H[i][0]<=H[k][0])break;[H[k],H[i]]=[H[i],H[k]];i=k}}return b};
  let n=0,bul=false;while(H.length&&n++<(uzak?60000:2600)){const[,x,y,d]=al(),i=id(x,y);if(d>u.get(i))continue;const e=Math.hypot(hx-x,hy-y);if(e<ed-.01){ed=e;en=i}if(i==hd){bul=true;break}
   const c0=gc(x,y+1);for(let k=1;k<5;k++){const a=x+DX[k],b=y+DY[k];if(a<1||a>EN-2||b<-4||b>BOY-3)continue;const c=gc(a,b);let m;
    if(c=='.')m=k==1?.13:.12;else{if(c=='X'||c=='Y'&&this.s.yolcu.length||c=='G'&&this.s.sv.matkap<7||k==1||(k!=3&&c0=='.'))continue;m=1+(c=='L'&&this.s.sv.sogutucu<7||c=='Z'&&this.s.sv.sogutucu<11?25:0)+(isMaden(c)&&dol?2:0)}
    const j=id(a,b),t=d+m;if(t<(u.get(j)??1e9)){u.set(j,t);il.set(j,i);it([t+tah(a,b),a,b,t])}}}
  const son=bul?hd:en;if(son==id(X,Y))return null;const yol=[];for(let i=son;i!=null&&i!=id(X,Y);i=il.get(i))yol.unshift([i%W,Math.floor(i/W)-o]);return yol}
 rotaAdim(dt,ic){const s=this.s,r=this.rota;
  if(!r.yol||r.i>=r.yol.length){const uz=r.y<=0;const y=this.yolBul(r.x,r.y,uz);if(r.son&&y&&y.length>=r.son&&!r.kaz){this.rotaBit();return}if(!y){if(r.ilk)this.olay('yolYok',{x:r.x,y:r.y});this.rotaBit();return}
   r.yol=[[this.cx,this.cy],...y];r.i=0;r.ilk=false;r.son=r.kaz?0:0}
  const[x,y]=r.yol[r.i];
  if(r.tut&&this.dolu(x,y)){this.rotaBit();return}
  if(this.dolu(x,y)){const X=this.cx,Y=this.cy;if(this.sert(x,y)||y<Y){if(r.hata){this.rotaBit();return}r.hata=1;r.yol=null;return}
   if(y==Y&&!this.dolu(X,Y+1)){r.hata=(r.hata||0)+1;r.yol=null;if(r.hata>2)this.rotaBit();return}
   s.px=X;s.py=Y;this.yer=true;r.h=0;r.kaz=1;if(!this.kazBas(x,y,y>Y?3:x>X?2:4))this.rotaBit();return}
  const dx=x-s.px,dy=y-s.py,u=Math.hypot(dx,dy);if(!ic)this.ruzBak(dt,dy<-.01&&Math.abs(dx)<.05&&(r.h||0)>=this.hiz*.9);const V=this.hiz*(1+.5*this.ruz);if(!ic)r.h=Math.min(V,(r.h||0)+dt*22);const a=r.h*dt;if(Math.abs(dx)>.05)this.yon=dx>0?2:4;this.ucus=1;
  if(u<=a){s.px=x;s.py=y;r.i++;this.vx=this.vy=0;if(r.i>=r.yol.length){const[p,q]=r.yol[r.yol.length-1];if(p==r.x&&q==r.y||!r.kaz&&true)this.rotaBit();else r.yol=null}else if(a-u>1e-6&&!this.dolu(...r.yol[r.i]))this.rotaAdim(dt*(1-u/a),1)}
  else{s.px+=dx/u*a;s.py+=dy/u*a;this.vx=0;this.vy=0}}
 rotaBit(){this.rota=null;this.vs=this.firla=0;this.ucus=0;this.vx=this.vy=0;this.yer=this.dolu(this.cx,this.cy+1);this.olay('vardi')}
 // ---- yüzey
 // ---- sayaç, seviye, kat hedefi
 sayac(k,n=1,esit){const s=this.s;s.say[k]=esit?Math.max(s.say[k]||0,n):(s.say[k]||0)+n;this.hedBak(k)}
 // hedef ancak katına inilince tamamlanır; yoksa derin katın ödülü yüzeyde alınırdı
 hedBak(k){if(!this.acik('defter'))return;const s=this.s,son=katOf(Math.max(1,s.derin));HEDEF.forEach((h,i)=>{if(k&&h.s!=k||h.k>son||s.hed[i]||!(s.say[h.s]>=h.n))return;s.hed[i]=1;const p=HODUL[h.k];s.para+=p;const t=[0,1,2].every(q=>s.hed[h.k*3+q]);this.olay('hedef',{i,p,kat:t?h.k:-1})})}
 xpAl(n){if(!this.acik('defter'))return;const s=this.s;s.xp+=n*this.iyi(5);while(s.sev<50&&s.xp>=sevXp(s.sev)){s.xp-=sevXp(s.sev);s.sev++;this.olay('seviye',{n:s.sev,u:USTALIK[s.sev]})}}
 // ---- kaynakçı: uç başına bir parti; süre oyun içinde akar, kazarken de sürer. Maden ambardan, yüzey deposundan ve raftan alınır
 get firKap(){return FIRIN.kap[this.s.firin.l]}get firGoz(){return FIRIN.goz[this.s.firin.l]}
 firSure(n,i){const l=this.s.sev;return Math.round((120+n*1.5+i*14)*(l>=40?.6:l>=15?.8:1)*this.iyi(1))}
 get stok(){const T={...this.satilik};for(const c in this.s.raf)T[c]=(T[c]||0)+this.s.raf[c];return T}
 // tarif, içindeki en derin maden ilk kez bulununca görünür
 tarifVar(u){return(this.s.say['m_'+urDerin(u)]||0)>0||this.s.derin>MADEN[urDerin(u)].m+60}
 // görünen bütün tarifler: {id,ad,y,en (şu an en çok kaç parça),kap (bir partiye sığan),eks:{maden:eksik}}
 secenek(){const T=this.stok;return URK.filter(u=>this.tarifVar(u)).map(id=>{const y=URUN[id].y,e=Object.entries(y),b=e.reduce((t,q)=>t+q[1],0),kap=Math.max(1,Math.floor(this.firKap/b)),en=Math.min(kap,...e.map(([c,a])=>Math.floor((T[c]||0)/a))),eks={};for(const[c,a]of e)if((T[c]||0)<a)eks[c]=a-(T[c]||0);return{id,ad:URUN[id].ad,y,en,kap,eks,deger:this.urunDeger(id),sure:n=>this.firSure(n*b,HAM.indexOf(urDerin(id)))}})}
 urunDeger(u){return Math.floor(Object.entries(URUN[u].y).reduce((t,[c,a])=>t+this.deger(c)*a,0)*TAK*this.iyi(6))}
 firinKoy(id,n=1e9){const s=this.s,q=this.secenek().find(o=>o.id==id);if(!q||!this.acik('kaynak'))return false;n=Math.min(n,q.en);if(n<1)return false;let i=0;while(i<this.firGoz&&s.firin.y[i])i++;if(i>=this.firGoz)return false;for(const[c,a]of Object.entries(q.y)){let k=a*n;for(const T of[s.yuk,s.ust,s.raf]){const v=Math.min(k,T[c]||0);if(v){T[c]-=v;if(!T[c])delete T[c];k-=v}}}const sn=q.sure(n);s.firin.y[i]={id,n,kal:sn,top:sn};this.hizmet=1;this.olay('kaynakBasladi',{id,n});return true}
 firinAl(i){const s=this.s,f=s.firin.y[i];if(!f||f.kal>0)return 0;if(this.yard('yamak')){s.yarN+=f.n;f.n+=Math.floor(s.yarN/5);s.yarN%=5}s.urun[f.id]=(s.urun[f.id]||0)+f.n;s.firin.y[i]=null;this.sayac('islenen',f.n);this.olay('urunAlindi',{id:f.id,n:f.n,ilk:!(s.say['u_'+f.id]>0)});this.sayac('u_'+f.id,f.n);return f.n}
 firinBuyut(){const s=this.s,f=FIRIN.f[s.firin.l+1];if(!f||s.para<f)return false;s.para-=f;s.firin.l++;return true}
 // raf: ambardaki ve yüzeydeki maden satılmasın diye kaynakçıda bekler. geri: raftakiler yeniden satılabilir olur
 rafKoy(geri){const s=this.s,A=geri?[s.raf]:[s.yuk,s.ust],B=geri?s.ust:s.raf;let n=0;for(const T of A)for(const c in T){B[c]=(B[c]||0)+T[c];n+=T[c];delete T[c]}if(n)this.hizmet=1;return n}
 // ---- köy: takas tablosu. Sabittir, süresi dolmaz
 malAcik(k){const m=MAL[k],s=this.s;return!m.sv||(m.p?s.sv[m.p]:Math.max(...Object.values(s.sv)))>=m.sv||(s.mal[k]||0)>0||(s.say['t_'+k]||0)>0}
 // tablodaki satırlar: {k,ad,v:[[parça,gereken,elindeki]],en (şu an kaç kez yapılabilir)}
 get tablo(){const s=this.s;return MALK.filter(k=>this.malAcik(k)).map(k=>{const v=Object.entries(MAL[k].v).map(([u,n])=>[u,n,s.urun[u]||0]);return{k,ad:MAL[k].ad,p:MAL[k].p,v,en:Math.min(...v.map(q=>Math.floor(q[2]/q[1])))}})}
 takas(k,n=1){const s=this.s,q=this.tablo.find(t=>t.k==k);if(!this.acik('koy')||!q)return 0;n=Math.min(n,q.en);if(n<1)return 0;for(const[u,a]of q.v){s.urun[u]-=a*n;if(!s.urun[u])delete s.urun[u]}s.mal[k]=(s.mal[k]||0)+n;const ilk=!s.say['t_'+k];this.sayac('t_'+k,n);this.sayac('takas',n);this.hizmet=1;this.olay('takas',{k,n,ilk});return n}
 // yardımcılar: köyde altı takastan sonra, istedikleri malzeme tabloda görününce sırayla gelir
 get yardimlar(){return!this.acik('koy')||(this.s.say.takas||0)<6?[]:YARD.filter(y=>this.yard(y.k)||Object.keys(y.v).every(m=>this.malAcik(m))).map(y=>{const v=Object.entries(y.v).map(([m,n])=>[m,n,this.s.mal[m]||0]);return{...y,v,var:this.yard(y.k),en:v.every(q=>q[2]>=q[1])}})}
 yardimAl(k){const s=this.s,y=this.yardimlar.find(y=>y.k==k);if(!y||y.var||!y.en)return false;for(const[m,n]of y.v){s.mal[m]-=n;if(!s.mal[m])delete s.mal[m]}s.yar[k]=1;this.hizmet=1;this.xpAl(40);this.sayac('yardim');this.olay('yardim',{k});return true}
 // ---- açılış sırası: koşulu sağlanan ilk yenilik yüzeye dönünce teklif edilir ya da açılır; bir dönüşte en çok bir tane
 acBak(){const s=this.s;if(this.acG)return;for(const a of ACILIS){const d=s.acik[a.k]||0;if(d)continue;if(a.ara&&s.sure-(s.acT||0)<a.ara||!a.kos(this))continue;this.acG=1;s.acT=s.sure;s.acik[a.k]=a.f?1:2;if(!a.f)this.acildi(a.k);else this.olay('teklif',{k:a.k,f:a.f});return}}
 acildi(k){const s=this.s,a=ACILIS.find(a=>a.k==k);s.acik[k]=2;zemin(s);
  if(k=='koy'){if(!s.kurt.includes(0)){s.kurt.push(0);this.sayac('kurtar')}}
  if(k=='defter'){const son=katOf(Math.max(1,s.derin));HEDEF.forEach((h,i)=>{if(h.k<=son&&(s.say[h.s]||0)>=h.n)s.hed[i]=1});s.dn=1}
  if(k=='koy'||k=='defter')odalar(s,rasgele(s.tohum^(k=='koy'?77:78)));
  if(k=='defter')dunya(s,rasgele(s.tohum^4243));if(k=='bekci')bekciKoy(s,rasgele(s.tohum^919));
  this.sonAc=-1;this.olay('acildi',{k,ad:a.ad,ne:a.ne})}
 // önünde durulan arsayı kurar
 kur(k){const s=this.s,a=ACILIS.find(a=>a.k==k);if(!a||s.acik[k]!=1||s.para<a.f)return false;s.para-=a.f;this.acG=1;s.acT=s.sure;this.acildi(k);return true}
 // yüzeyde önünde durulan, parası ödenince kurulacak yer
 get arsa(){const s=this.s;if(s.py<=-.9||s.py>.01)return null;for(const a of ACILIS)if(a.f&&s.acik[a.k]==1&&Math.abs(BINA.find(b=>b.k==a.bina).x-s.px)<1.6)return a;return null}
 // Dükkânlar oyunu durdurmaz. Kayıt ve yakıt basınca çalışır (bas); alım tezgâhı, fırın, garaj ve market durunca açılır, satış yine basınca olur
 binaBak(g,dt){const s=this.s;this.akis=0;if(s.py<=.01)this.gazIzin=this.gazSordu=0;const b=s.py>-.9&&s.py<=.01?BINA.find(b=>binaAcik(s,b.k)&&Math.abs(b.x-s.px)<(this.bina==b.k?1.75:1.35)):null;
  if((b?b.k:null)!=this.bina){const e=this.bina,h=this.hizmet;this.bina=b?b.k:null;this.hizmet=0;this.durak=0;this.onar=this.akan=false;this.pompa=0;if(e){this.olay('binaCik',{k:e});if(h&&e!='kayit')this.dukkandanCik()}}
  if(!b||this.rota)return;const dur=!g.x&&!g.y&&this.yer;
  if(b.k=='yakit'){if(this.akan){this.akis=1;this.pompa+=Math.max(9,this.v('depo')/1.8)*dt;const n=Math.floor(this.pompa);if(n){this.pompa-=n;this.yakitAl(n)}if(s.yakit>=this.v('depo')-.01||s.para<=0){this.akan=false;this.olay('pompaBitti',{dolu:s.yakit>=this.v('depo')-.01})}}}
  else if('isle garaj market alim koy'.includes(b.k)){if(dur&&!this.durak){this.durak=1;if(b.k!='alim'&&b.k!='koy')this.hizmet=1;this.olay('bina',{k:b.k})}
   if(this.onar){this.pompa+=Math.max(120,this.v('govde')*TAMIR_F/2)*dt;const n=Math.floor(this.pompa);if(n){this.pompa-=n;this.tamirAl(n)}if(!this.tamirF()||s.para<1){this.onar=false;this.olay('onarBitti',{tam:!this.tamirF()})}}}}
 // yüzeyde önünde durulan ev ({ev:n}) ya da kasaba meydanı ({koy:1})
 get yani(){const s=this.s;if(s.py<=-.9||s.py>.01)return null;if(this.bina||!this.acik('evler'))return null;const n=s.kurt.find(n=>Math.abs(s.px-EVX[n])<.95);return n==null?null:{ev:n}}
 evF(n){return EV_F[n][this.s.ev[n]-1]}
 evBuyut(n){const s=this.s,f=this.evF(n);if(!this.dost(n)||!f||s.para<f)return false;s.para-=f;s.ev[n]++;this.xpAl(30);this.sayac('evler');this.olay('evBuyudu',{n});return true}
 yapiKur(){const s=this.s,y=YAPI[s.koy];if(!this.acik('evler')||!y||s.para<y.f)return false;s.para-=y.f;s.koy++;this.xpAl(50);this.sayac('yapi');this.olay('yapi',{i:s.koy-1});return true}
 // garajda görünen parçalar
 parcaAcik(k){return k=='sogutucu'?this.acik('sogutucu')||this.s.sv.sogutucu>0:k=='govde'||k=='motor'?this.acik('garaj2')||this.s.sv[k]>0:true}
 get parcalar(){return Object.keys(PARCA).filter(k=>this.parcaAcik(k))}
 // l. seviye (dizi sırası) için istenen malzemeler: [[malzeme,gereken,elindeki]]; paralı seviyede boş
 istek(k,l=this.s.sv[k]+1){const q=ISTEK[l];if(!q)return[];return Object.entries(q).map(([m,n])=>{const id=m=='oz'?OZ[k]:m;return[id,n,this.s.mal[id]||0]})}
 // sıradaki en yakın şey: paralıysa f, malzemeliyse m dolu gelir. o: ne kadarı tamam (0-1)
 get sirada(){const s=this.s;let en=null;for(const k of this.parcalar){const l=s.sv[k]+1;if(l>=PARCA[k].v.length)continue;const m=this.istek(k),f=this.fiyat(k);const o=m.length?m.reduce((t,q)=>t+Math.min(q[1],q[2]),0)/m.reduce((t,q)=>t+q[1],0):Math.min(1,s.para/f),z=m.length?1e8*(l+1-o):f;if(!en||z<en.z)en={t:'parca',k,l,f,m:m.length?m:null,o,z}}
  if(!en&&YAPI[s.koy])en={t:'koy',f:YAPI[s.koy].f,m:null,o:Math.min(1,s.para/YAPI[s.koy].f)};return en}
 // malzemeli hedefte eksik halka: {mal, n (kaç tane daha), urun (yapılacak parça), un, maden, mn}. Kaynakta duranlar da sayılır; yalnız onlar bekleniyorsa pisen:1. Yalnız {mal,n}: köyde takas edilebilir
 get eksik(){const q=this.sirada;if(!q||!q.m)return null;const e=q.m.find(q=>q[2]<q[1]);if(!e)return null;const mal=e[0],n=e[1]-e[2];let u=null,pis=0;for(const[id,a]of Object.entries(MAL[mal].v)){let d=a*n-(this.s.urun[id]||0);if(d>0)for(const f of this.s.firin.y)if(f&&f.id==id){d-=f.n;pis=1}if(d>0){u={urun:id,un:d};break}}if(!u)return pis?{mal,n,pisen:1}:{mal,n};const T=this.stok;for(const[c,a]of Object.entries(URUN[u.urun].y)){const d=a*u.un-(T[c]||0);if(d>0)return{mal,n,...u,maden:c,mn:d}}return{mal,n,...u}}
 // sıradaki parçanın tariflerinde geçen madenler: elek bunları atmaz
 get lazim(){const L=new Set,q=this.acik('kaynak')&&this.sirada;for(const[m,n,v]of q&&q.m||[])if(v<n)for(const u in MAL[m].v)for(const c in URUN[u].y)L.add(c);return L}
 // yanında durulan istasyona basmak. dönen değer: iş görüldü mü
 bas(){const s=this.s,k=this.bina;if(s.mod!='oyun')return false;
  if(k=='kayit'){this.hizmet=1;this.olay('kayit',{ok:!this.caresiz});return true}
  if(k=='alim'){if(!this.satDeger)return false;this.hizmet=1;this.sat();return true}
  if(k=='yakit'){if(this.akan){this.akan=false;return true}if(s.para<=0||s.yakit>=this.v('depo')-.01)return false;this.hizmet=1;this.akan=true;return true}
  return false}
 get satilik(){const T={...this.s.yuk};for(const c in this.s.ust)T[c]=(T[c]||0)+this.s.ust[c];return T}
 // yükün satışta edeceği; yeter: bu yük sıradaki paralı parçayı aldırıyor mu
 get yukSat(){return this.satDeger}
 get yeter(){const s=this.s,q=this.sirada;return!!q&&!q.m&&s.para<q.f&&s.para+this.yukSat>=q.f}
 get satDeger(){return Object.entries(this.satilik).reduce((t,[k,n])=>t+this.deger(k)*n,0)}
 // tek=maden harfi: yalnız o maden satılır. Reklam payı yalnızca hepsi birden satılınca kullanılır
 urunSat(u,n=1){const s=this.s;n=Math.min(n,s.urun[u]||0);if(n<1)return 0;const p=this.urunDeger(u)*n;s.urun[u]-=n;if(!s.urun[u])delete s.urun[u];s.para+=p;this.hizmet=1;this.olay('urunSatis',{u,n,p});return p}
 sat(tek){const s=this.s;const L=Object.entries(this.satilik).filter(q=>q[1]&&(!tek||q[0]==tek)).sort((a,b)=>a[0]<b[0]?-1:1).map(([c,n])=>({c,n,p:this.deger(c)*n})),ek=s.rek.x&&!tek?1.25:1,top=Math.floor(L.reduce((t,l)=>t+l.p,0)*ek);if(!top)return{L,top};if(!tek)s.rek.x=0;s.para+=top;for(const{c}of L){delete s.yuk[c];delete s.ust[c]}this.hizmet=1;this.yetti=0;if(top>(s.rk.sat||0))s.rk.sat=top;this.olay('satis',{L,top,ek:ek>1});return{L,top}}
 // ---- isteğe bağlı reklam armağanı: yakıt 5 dakika 1,5 kat gider, bir satış %25 fazla olur, fırındakiler hemen pişer.
 // İstasyonun yanındaki küçük düğmedir; kullanılınca 15 dakika görünmez. Hiçbiri ilerlemek için gerekmez
 armaganVar(k){const s=this.s;if(s.sure<(s.rek.t||0)||!this.acik('market'))return false;return k=='yakit'?!(s.rek.y>0):k=='firin'?s.firin.y.some(f=>f&&f.kal>20):!s.rek.x&&this.satDeger>0}
 armagan(k){const s=this.s;if(!this.armaganVar(k))return false;if(k=='yakit')s.rek.y=300;else if(k=='firin'){for(const f of s.firin.y)if(f)f.kal=0}else s.rek.x=1;s.rek.t=s.sure+900;return true}
 // bitmeye en yakın hedef: {i, v} ya da null
 get yakin(){const s=this.s,son=katOf(Math.max(1,s.derin));let en=null,o=.5;for(let i=0;i<(son+1)*3;i++){if(s.hed[i])continue;const h=HEDEF[i],v=(s.say[h.s]||0)/h.n;if(v>o&&v<1){o=v;en={i,v:s.say[h.s]}}}return en}
 // oyun kapalıyken geçen süre: yalnızca fırın pişer, yük yüzeye varır
 donusSure(sn){const s=this.s;let n=0;for(const f of s.firin.y)if(f&&f.kal>0){f.kal=Math.max(0,f.kal-sn);if(!f.kal)n++}for(const y of s.yolda)y.kal=Math.max(.1,y.kal-sn);return n}
 // ---- yeraltı deposu
 get depoda(){const s=this.s;if(s.py<200||Math.abs(s.px-DEPO_X)>4.4)return-1;return DEPO.findIndex(d=>Math.abs(s.py-d.y)<1.1)}
 depoIs(is){const s=this.s,i=this.depoda;if(i<0||s.mod!='oyun')return false;const d=s.dpo[i],D=DEPO[i];
  if(is=='ac'){if(d.ac||s.para<D.f)return false;s.para-=D.f;d.ac=1;d.yakit=VARIL;this.xpAl(60);this.sayac('depo');this.olay('depoAc',{i});return true}
  if(!d.ac)return false;
  if(is=='al'){const n=Math.min(d.yakit,this.v('depo')-s.yakit);if(n<.5)return false;d.yakit-=s.sv.depo>10?0:n;s.yakit+=n;this.olay('depoYakit',{n});return true}
  if(is=='varil'){if(!s.esya.varil||d.yakit>D.kap-1)return false;s.esya.varil--;d.yakit=Math.min(D.kap,d.yakit+VARIL);this.olay('depoVaril',{i});return true}
  if(is=='yolla'){const n=this.adet;if(!n)return false;s.yolda.push({yuk:s.yuk,kal:40+i*20});s.yuk={};this.olay('depoYolla',{n,sn:40+i*20});return true}return false}
 // yüzeyden açık bir depoya asansör: bedava, yalnızca aşağı iner; dönüş oyuncunun işidir
 asansorIn(i){const s=this.s;if(s.mod!='oyun'||s.py>.01||s.py<-.9||!s.dpo[i]||!s.dpo[i].ac||this.kaz)return false;s.px=DEPO_X;s.py=DEPO[i].y;this.vx=this.vy=this.vs=0;this.firla=0;this.rota=null;this.sonAc=-1;this.sayac('asansor');this.olay('asansor',{i});return true}
 // ---- iniş karnesi: yüzeye dönünce o inişte bulunanların toplamı, rekorsa söylenir
 inisBak(dt){const s=this.s;for(const y of s.yolda)if((y.kal-=dt)<=0){for(const c in y.yuk)s.ust[c]=(s.ust[c]||0)+y.yuk[c]+(this.yapi('gar')?Math.floor(y.yuk[c]/10):0);y.bit=1;this.olay('yukGeldi')}if(s.yolda.some(y=>y.bit))s.yolda=s.yolda.filter(y=>!y.bit);
  if(s.py>3){if(!this.inis)this.inis={n:0,d:0,y:0,t:0};this.inis.t+=dt;this.inis.y=Math.max(this.inis.y,s.py)}
  else if(s.py<=.01){this.hazne=this.nefes=0;if(this.inis||this.acG==null)this.acG=0;if(!this.kaz&&!this.acG)this.acBak();const q=this.inis;this.inis=null;if(q&&q.y>12){if(this.yapi('cesme'))s.can=Math.min(this.v('govde'),s.can+this.v('govde')*.2);const h=s.kur===4?3:0;if(h)s.esya.dinamit=Math.min(99,s.esya.dinamit+h)}if(q&&q.n>4){const rek=q.d>(s.rk.inis||0);if(rek)s.rk.inis=q.d;this.olay('inisSon',{...q,rek:rek&&s.derin>60})}
   if(s.yolcu.length){for(const n of s.yolcu){s.kurt.push(n);this.sayac('kurtar');this.xpAl(40);this.olay('kurtuldu',{n})}s.yolcu=[]}}}
 get caresiz(){const s=this.s;return s.yakit<3&&s.para<3&&!this.satDeger} // bu halde kayıt alınırsa oyun kilitlenir
 yakitF(){return Math.ceil((this.v('depo')-this.s.yakit)*YAKIT_F-1e-6)}
 yakitAl(l=1e9){const s=this.s,b=this.v('depo')-s.yakit,n=Math.min(b,l,s.para/YAKIT_F);if(n<=.01)return false;s.yakit=Math.min(this.v('depo'),s.yakit+n);s.para=Math.max(0,Math.floor(s.para-n*YAKIT_F+1e-6));return true}
 get tamirB(){return TAMIR_F*this.iyi(2)}
 tamirF(){return Math.ceil((this.v('govde')-this.s.can)*this.tamirB-1e-6)}
 tamirAl(l=1e9){const s=this.s,n=Math.min(this.tamirF(),l,s.para);if(n<1)return false;s.can=Math.min(this.v('govde'),s.can+n/this.tamirB);if(!this.tamirF())s.can=this.v('govde');s.para-=n;return true}
 fiyat(k,l=this.s.sv[k]+1){return FY[k][l]||0}
 // son kayıttan beri birikmiş emek: alınan parça ya da sekiz dakikadan uzun oyun
 get emek(){const s=this.s;return(s.kzA||0)>0||s.sure-(s.kzT||0)>480}
 al(k){const s=this.s,l=s.sv[k]+1,f=this.fiyat(k),m=this.istek(k);if(l>=PARCA[k].v.length||!this.parcaAcik(k)||s.para<f||m.some(q=>q[2]<q[1]))return false;for(const[id,n]of m){s.mal[id]-=n;if(!s.mal[id])delete s.mal[id]}s.para-=f;s.sv[k]=l;s.kzA=(s.kzA||0)+1;if(k=='depo')s.yakit=this.v('depo');if(k=='govde')s.can=this.v('govde');this.yetti=0;this.olay('aldi',{k});return true}
 esyaVar(k){return RAF[k](this)||this.s.esya[k]>0}
 esyaF(k){return this.s.sev>=45&&['dinamit','buyuk','yildiz'].includes(k)?ESYA[k].f/2:ESYA[k].f}
 esyaAl(k){const s=this.s,f=this.esyaF(k);if(!this.acik('market')||!this.esyaVar(k)||s.para<f||s.esya[k]>=99)return false;s.para-=f;s.esya[k]++;this.olay('aldi',{k});return true}
 kullan(k){const s=this.s;if(s.mod!='oyun'||!s.esya[k])return false;
  if(k=='yedek'){if(s.yakit>this.v('depo')-1)return false;s.yakit=Math.min(this.v('depo'),s.yakit+Math.max(25,this.v('depo')*.25))}
  if(k=='tamir'){if(s.can>this.v('govde')-1)return false;s.can=Math.min(this.v('govde'),s.can+Math.max(30,this.v('govde')*.25))}
  if(k=='varil')return this.depoIs('varil');
  if(k=='dinamit'||k=='buyuk'||k=='yildiz'){if(s.py<.5)return false;const[R,G]={dinamit:[1.5,120],buyuk:[2.9,240],yildiz:[4.1,900]}[k];this.patlat(this.cx,this.cy,R,G)}
  if(k=='isin'||k=='aktar'){this.kaz=this.rota=null;this.vx=this.vy=0;this.ates=[];if(k=='aktar'){s.px=BAS_X;s.py=0;this.yer=true}else{s.px=2+Math.floor(this.r()*(EN-4));s.py=-4.6-this.r()*1.2;this.firla=1;this.vs=0}this.bina=null}
  s.esya[k]--;this.olay('kullandi',{k,x:s.px,y:s.py});return true}
 patlat(x,y,R,g){const s=this.s;if('RYSBVNQ'.includes(this.c(x,y))&&!this.sert(x,y))this.kir(x,y);/* yarı kazılmış özel kare içinde kalmasın */this.kaz=null;s.px=x;s.py=y;if(this.rota)this.rota.yol=null;let ky=0;const gz=[];for(let b=-4;b<=4;b++)for(let a=-4;a<=4;a++){const p=x+a,q=y+b;if(Math.hypot(a,b)>R||q<1||p<1||p>EN-2)continue;const c=this.c(p,q);if('.XRYSBVNQ'.includes(c))continue;if(c=='Z'&&this.kat==7)gz.push([p,q]);if('DKCWIFO'.includes(c)){this.kir(p,q);continue}if(c=='G')ky++;this.koy(p,q,'.')}// kükürt bataklığında patlatılan gaz cebi çevresindeki toprağı madene çevirir, cepler birbirini tutuşturur
  for(let i=0;i<gz.length;i++){const[p,q]=gz[i];let n=0;for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const X=p+a,Y=q+b;if(Math.hypot(a,b)>2.3||X<1||X>EN-2)continue;const c=this.c(X,Y);if(c=='Z'&&!gz.some(g=>g[0]==X&&g[1]==Y))gz.push([X,Y]);if('#GZ'.includes(c)||c=='.'&&Math.hypot(X-x,Y-y)>R&&this.r()<.5){this.koy(X,Y,madenSec(Y,this.r));s.G[Y*EN+X]=1;n++}}this.olay('gazMaden',{x:p,y:q,n})}if(gz.length)this.sayac('gazMaden',gz.length);
  if(ky)this.sayac('kaya',ky);this.sonAc=-1;
  if(s.dev){const u=Math.hypot(s.dev.x-x,s.dev.y-y)-(s.dev.faz==1&&s.dev.tip!=2?1.1:1.6);if(u<R+.8)this.devVur(Math.round(g*Math.max(.3,Math.min(1,1.25-u*.3))))}}
 odaAc(){const d=this.s.dev;if(d?.tip==3){for(let b=-5;b<=3;b++)for(let a=-8;a<=8;a++)this.s.G[(d.oy+b)*EN+d.ox+a]=1;return}const[a,b]=this.s.dev?.tip==2?[KALP_Y,BOY]:[ODA_Y,ODA_A];for(let q=a-1;q<b;q++)for(let p=KEN+2;p<EN-KEN-2;p++)this.s.G[q*EN+p]=1}
 // ---- deprem: son sarsıntıdan 22 dakika sonra, dükkândan çıkarken %40. Kuyular kalır, eski galeriler çöküp yeni madenle dolar
 dmrBak(x,y){const s=this.s,D=s.dmr;if(!D||Math.abs(x-D.x)>3||Math.abs(y-D.y)>2)return;let n=0;for(let v=-2;v<=2;v++)for(let u=-3;u<=3;u++)if(this.c(D.x+u,D.y+v)==D.c)n++;if(n)return;const p=this.deger(D.c)*3;s.para+=p;s.dmr=null;this.sayac('damar');this.olay('damarBitti',{x,y,c:D.c,p})}
 // çalışılan katın ne kadarının madeni alınmış (0-1)
 get bitik(){const s=this.s,a=Math.max(9,s.derin-130),b=Math.min(KALP_Y-6,s.derin+4);let n=0,t=0;const i0=a*EN,i1=b*EN;for(let i=i0;i<i1;i++)if(MADEN[s.H[i]])n++;t=(i1-i0)*.1;return t?Math.max(0,1-n/t):0}
 dukkandanCik(){const s=this.s;const ara=s.sure-(s.dep||0);if(s.derin<150||ara<420||!(this.bitik>.5)&&(ara<1300||this.r()>=.4))return false;s.dep=s.sure;s.tohum=this.r()*2**32>>>0;tazele(s);damarKoy(s,this.r);if(s.dev)this.odaAc();this.rota=this.kaz=null;this.sonAc=-1;this.ac();this.olay('deprem',{dmr:s.dmr});return true}
 // ---- dipteki kapışma: yalnızca patlayıcı işler
 devVur(n){const s=this.s,d=s.dev;if(!d||this.t<(d.don||0))return;d.can-=n;this.olay('devVuruldu',{n,x:d.x,y:d.y});if(d.can>0)return;const kalp=d.tip==2;if(d.tip==3){const B=BEKCI[d.b],p=Math.round(HODUL[B.k]*(s.kur===5?4.5:1.5)/100)*100;s.dev=null;this.ates=[];s.nin[d.b]=1;s.para+=p;this.xpAl(80+B.k*20);this.sayac('bekci');const t=ninniTam(s);if(t)for(let x=1;x<EN-1;x++)if(s.H[KAPI_K*EN+x]=='X')s.H[KAPI_K*EN+x]='#';this.olay('dize',{b:d.b,p,x:d.x,y:d.y,t});return}
  if(d.faz<(kalp?3:2)){const c=(kalp?4000:3500)*s.tur;Object.assign(d,{faz:d.faz+1,can:c,top:c,lz:null,haz:null,yor:0});d.don=this.t+2.5;this.ates=[];this.olay('devGeldi',{faz:d.faz,tip:d.tip})}
  else if(kalp){s.dev=null;s.kalp=1;if(s.kur!=null&&!s.kupa.includes(s.kur))s.kupa.push(s.kur);this.ates=[];this.sayac('kalp');s.para+=ODUL;s.mod='son';this.olay('yendi',{x:d.x,y:d.y})}
  else{s.dev=null;s.yendi=1;this.ates=[];s.para+=1000000;kapiAc(s.H);for(let q=ODA_A-2;q<ODA_A;q++)for(let p=21;p<28;p++)s.G[q*EN+p]=1;this.sayac('dayi');this.xpAl(300);this.olay('kapi',{x:d.x,y:d.y})}}
 // dövüş: her saldırı önce yerini ve götüreceği canı gösterir (d.haz), sonra vurur. Saldırıdan sonra rakip yorulur (d.yor): o an matkapla dokunan vurur
 devOda(d){return d.tip==3?{ust:d.oy-4,alt:d.oy+5,sol:d.ox-5.3,sag:d.ox+5.3,a:d.ox-7.2,b:d.ox+7.2}:{ust:d.tip==2?KALP_Y:ODA_Y,alt:d.tip==2?BOY:ODA_A,sol:KEN+4.5,sag:EN-KEN-5.5,a:KEN+2.6,b:EN-KEN-3.6}}
 devZ(ad){const d=this.s.dev,T=this.s.tur;if(d.tip==3)return Math.round(BEKCI[d.b].z*T*(ad=='dev'?.4:1));return Math.round({kol:d.tip==1&&d.faz==1?15:25,lazer:20,dev:4}[ad]??25)*T*(d.tip==2?3.6:1)|0}
 dovus(dt){const s=this.s,d=s.dev,kalp=d.tip==2,O=this.devOda(d),iki=!kalp&&d.faz==2,R=d.tip==3?1.1:iki||kalp?1.6:1;
  if(s.py<O.ust-1||d.tip==3&&(Math.abs(s.px-d.ox)>9||s.py>O.alt)){this.ates=[];d.haz=d.lz=null;d.yor=0;if(d.tip==3){const q=s.yer.find(q=>q.t=='bekci'&&q.b==d.b);if(q)q.can=d.can;s.dev=null;this.olay('bekciUyudu',{b:d.b})}return}
  if(this.t>=(d.don||0)){const dx=s.px-d.x,dy=s.py-d.y,u=Math.hypot(dx,dy);d.y=O.alt-3.6-R*.6;d.yon=dx<0?-1:1;
   if(d.lz&&(d.lz.t-=dt)<=0)d.lz=null;
   if(d.yor>0){d.yor-=dt;if(u<R+.75&&s.mod=='oyun'){d.yor=0;this.temas=this.t+1;this.devBek=.55;this.rota=this.kaz=null;this.vx=(dx<0?-1:1)*9;this.vy=-4.5;this.olay('darbe',{x:(s.px+d.x)/2,y:(s.py+d.y)/2});this.devVur(Math.round(this.v('matkap')*(d.tip==3?1:3)));if(s.dev!=d)return}}
   else if(d.haz){const h=d.haz;h.t-=dt;if(h.t<=0){d.haz=null;this.devAt(h,d,O,R,dx,dy,u);if(s.mod!='oyun')return;d.yor=d.tip==3?1.7:1.15;this.devBek=d.tip==3?.5:.6}}
   else{if(Math.abs(dx)>.6)d.x=Math.max(O.sol,Math.min(O.sag,d.x+Math.sign(dx)*(iki?2.2:1.8)*dt));
    if((this.devBek-=dt)<=0)this.devHaz(d,O,R,dx,dy,u);
    if(u<R+.5&&this.t>(this.temas||0)&&s.mod=='oyun'){this.temas=this.t+.7;this.hasar(this.devZ('dev'),'dev');this.rota=this.kaz=null;this.vx=(dx<0?-1:1)*8;this.vy=-3.5}}}
  this.ates=this.ates.filter(f=>{if(!f.yer&&!f.tas)f.vy+=12*dt;if(f.tas)f.vy+=9*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.o-=dt;if(!f.yer&&f.y>O.alt-3.3){if(f.tas){this.olay('tasDustu',{x:f.x,y:O.alt-3});return false}f.y=O.alt-3.3;f.vy=-6.8}if(s.mod=='oyun'&&Math.hypot(f.x-s.px,f.y-s.py)<.75){this.hasar(this.devZ('top'),f.tas?'tas':f.yer?'dalga':'ates');return false}return f.o>0&&f.x>O.a&&f.x<O.b})}
 // saldırıyı seçer ve yerini duyurur
 devHaz(d,O,R,dx,dy,u){const z=this.r(),B=d.tip==3?BEKCI[d.b].at:d.tip==2?[['top'],['top','lazer','tas'],['dalga','lazer','top','tas']][d.faz-1]:d.faz==1?['lazer']:['top','top','dalga'];
  let ad=B[Math.floor(z*B.length)];if(u<R+1.6&&this.r()<(d.tip==1?.85:.5))ad='kol';if(ad==d.son&&B.length>1&&this.r()<.6)ad=B[(B.indexOf(ad)+1)%B.length];d.son=ad;
  const h={ad,t:AT[ad].t,top:AT[ad].t,n:this.devZ(ad)},a=Math.atan2(dy,dx),y=d.yon;
  if(ad=='lazer')h.as=[a];if(ad=='capraz'){h.ad='lazer';h.as=[a,a-.55,a+.55]}
  if(ad=='top')h.v=d.tip==2?[[y*3.6,-3],[-y*3.2,-4],[y*6,-5]]:d.tip==3&&d.b==2?[[y*2.6,-5],[y*4.6,-6],[-y*3.4,-5]]:[[y*3.6,-3]];
  if(ad=='tas'){const p=this.s.px,L=[p];while(L.length<4){const x=O.a+1+this.r()*(O.b-O.a-2);if(L.every(q=>Math.abs(q-x)>2))L.push(x);else if(this.r()<.05)break}h.x=L}
  d.haz=h;this.olay('hazirlik',{at:h.ad,x:d.x,y:d.y})}
 devAt(h,d,O,R,dx,dy,u){const top=(vx,vy,yer)=>this.ates.push({x:d.x+Math.sign(vx)*1.2,y:yer?O.alt-3.3:d.y,vx,vy,yer,o:7});
  if(h.ad=='kol'){d.kolT=this.t;this.olay('ates',{x:d.x,y:d.y});if(u<R+1.8)this.hasar(h.n,'kol')}
  if(h.ad=='lazer'){d.lz={as:h.as,t:.28};this.olay('ates',{x:d.x,y:d.y,lz:1});if(h.as.some(a=>dx*Math.cos(a)+dy*Math.sin(a)>0&&Math.abs(dy*Math.cos(a)-dx*Math.sin(a))<.7))this.hasar(h.n,'lazer')}
  if(h.ad=='top'){h.v.forEach(v=>top(...v));this.olay('ates',{x:d.x,y:d.y})}
  if(h.ad=='dalga'){for(const v of[-1,1])for(let i=0;i<3;i++)top(v*(6.5-i*.7),0,1);this.olay('dalga',{x:d.x,y:O.alt-3})}
  if(h.ad=='tas'){for(const x of h.x)this.ates.push({x,y:O.ust+.2,vx:0,vy:3,tas:1,o:5});this.olay('dalga',{x:d.x,y:O.ust})}}
}
// kalp yatışınca: koleksiyonlar, notlar, rekorlar ve boyalar kalır; makine her parçası 4. seviyede başlar
const yeniTur=(s,kur=null)=>{const o=yeniKayit(undefined,{...HEPSI});Object.assign(o,{puan:s.puan,tur:Math.min(99,s.tur+1),boya:s.boya,rk:s.rk,not:s.not,ivir:s.ivir,ivTam:s.ivTam,eser:s.eser,fos:s.fos,kupa:s.kupa||[],bit:(s.bit||0)+1,ders:Object.fromEntries(Object.entries(s.ders).filter(([k])=>!/^k(at|api)\d/.test(k))),kur,para:5000});const l=s.koy>=YAPI.length?5:3;for(const k in o.sv)o.sv[k]=l;if(o.kur===4)o.esya.dinamit+=3;o.yakit=PARCA.depo.v[l];o.can=PARCA.govde.v[l];for(let i=0;i<EN*BOY;i++){if(o.H[i]=='R'&&o.eser[katOf(i/EN|0)]||o.H[i]=='N'&&o.not[katOf(i/EN|0)])o.H[i]='#'}kuralH(o,rasgele(o.tohum^31));return o};
// bu turda seçilebilecek üç kural: önce hiç oynanmamışlar
const kuralSec=s=>{const r=rasgele(s.tohum^5),L=KURAL.map((_,i)=>[(s.kupa||[]).includes(i)?2:s.kur===i?1:0,r(),i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);return L.slice(0,3).map(q=>q[2])};
if(typeof module!='undefined')module.exports={FY,MYER,FOSIL,FOS_N,fosK,YARD,serpi,ACILIS,KURAL,kuralSec,BEKCI,AT,KAPI_K,ninniTam,URUN,URK,urDerin,MAL,MALK,OZ,ISTEK,PARA_SON,BAC,binaAcik,RAF,YAPS,TAK,YET,NOT,IVIR,YER_AD,dunya,KEMIK,tamamla,YAPI,EV_F,EVX,KOY_X,sipSil,sur6,kayit5,DEPO,DEPO_X,ESER,KURT,HEDEF,HODUL,FIRIN,ISI_Y,KSIN,KALP_Y,ODA_A,sevXp,genislet,enkazBirak,GAZ_Y,BAS_X,KEN,YAK,Oyun,yeniKayit,yeniTur,MADEN,HAZINE,PARCA,ESYA,BINA,EN,BOY,ODA_Y,DX,DY,isMaden,katOf,HAM};
