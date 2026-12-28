// 10 kaynak parçasının ve 13 yükseltme malzemesinin resimleri. Birim kare (0-1) içinde çizilir
const simgeYok=(g,a)=>{g.fillStyle='#d9b98a';g.fillRect(.1,.1,.8,.8);g.fillStyle='#1b0d14';g.font=".5px 'Paytone One',sans-serif";g.textAlign='center';g.fillText(a[0],.5,.68)};
function urunCiz(g,u){simgeYok(g,URUN[u].ad)}
function malCiz(g,m){simgeYok(g,MAL[m].ad)}
