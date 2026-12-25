// Botla denge ölçümü: node araclar/denge.js <rastgele|duz|dusunen|usta> <el sayısı>
const fs = require("fs"), path = require("path");
const h = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8"), al = i => h.match(new RegExp(`<script id="${i}">([\\s\\S]*?)</script>`))[1];
const { CONFIG, Oyun, ADIM } = new Function(al("ayar") + al("kural") + "return{CONFIG,Oyun,ADIM}")();
const bot = process.argv[2] || "dusunen", el = +process.argv[3] || 20, SINIR = 400;
const kos = o => { while (o.evre === "hareket") o.adim(); };
const kopya = o => { const j = JSON.parse(o.kaydet()); j.s = Math.random() * 1e9 | 0; return Oyun.yukle(JSON.stringify(j)); };
const rnd = () => ({ a: (15 + Math.random() * 150) * Math.PI / 180, g: .35 + Math.random() * .65 });
const nis = (o, n) => ({ a: Math.atan2(CONFIG.ATIS_Y - n.y, n.x - 180), g: .9 });
function sec(o) {
  if (bot === "rastgele") return rnd();
  if (bot === "duz") { // en olgun, en yakın nara basar; eli biraz titrer
    const n = o.narlar.slice().sort((p, q) => (q.alt - p.alt) || (q.o - p.o) || (q.y - p.y))[0]; if (!n) return rnd(); const x = nis(o, n); x.a += (Math.random() - .5) * .16; return x;
  }
  const K = bot === "usta" ? 26 : 7, tit = bot === "usta" ? .01 : .06; let en = null, ep = -1e9;
  for (let i = 0; i < K; i++) {
    const x = rnd(), k = kopya(o); k.at(x.a, x.g); kos(k);
    const p = (k.puan - o.puan) / 40 - k.narlar.length * 3 + k.narlar.reduce((t, n) => t + n.o * 1.5 - (n.y > CONFIG.CIZGI ? 25 : 0) - Math.max(0, n.y - 330) / 30, 0) - (k.evre === "bitti" ? 1e4 : 0);
    if (p > ep) { ep = p; en = x; }
  }
  en.a += (Math.random() - .5) * tit * 2; return en;
}
const q = (a, p) => a.sort((x, y) => x - y)[Math.floor((a.length - 1) * p)];
const atis = [], puan = [], enz = [], ilk = [], sure = [], bas = []; let alarm = 0, kurtar = 0, temiz = 0, tot = 0, zin = {}, dolu = [];
for (let i = 0; i < el; i++) {
  const o = new Oyun(Math.random() * 4e9, i % 2 === 0); let t = 0, buyuk = null, once = 0, k6 = 0;
  while (o.evre !== "bitti" && o.atis < SINIR) {
    const x = sec(o); o.at(x.a, x.g); kos(o); t += 2 + o.sure; tot++;
    for (const e of o.olay.splice(0)) { if (e.t === "durdu") { if (e.kurtuldu) kurtar++; if (e.alarm) alarm++; } if (e.t === "temiz") temiz++; }
    sure.push(o.sure); const z = o.zincir; zin[z] = (zin[z] || 0) + 1; if (z >= 5 && buyuk === null) buyuk = t; if (t <= 30) k6 = Math.max(k6, z); dolu.push(o.narlar.length);
  }
  atis.push(o.atis); puan.push(o.puan); enz.push(o.enZincir); ilk.push(buyuk ?? 999); bas.push(k6);
}
const u = a => [0, .25, .5, .75, 1].map(p => +q(a, p).toFixed(1)).join(" / ");
console.log(`${bot}, ${el} el (en az / çeyrek / orta / üç çeyrek / en çok)\n atış        ${u(atis)}\n puan        ${u(puan)}\n en uzun zn  ${u(enz)}\n ilk 5'li sn ${u(ilk)}\n 30 sn'de zn ${u(bas)}\n durulma sn  ${u(sure)}\n tepside nar ${u(dolu)}\n alarm ${alarm}, kurtarma ${kurtar}, temiz ${temiz}, atış ${tot}\n zincir dağılımı ${JSON.stringify(zin)}`);
