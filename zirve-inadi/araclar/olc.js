// Baştan sona ölçüm: node olc.js [bot sayısı] [saat sınırı] -> her koşu ayrı işlemde, 127 saatlik oyun yaklaşık 5 dakika sürer.
// Dağ bitince satır yazar: dakika/hedef. Fiyatı denemek için: BEDEL='[..8 sayı..]' node olc.js 1
const { spawn } = require('child_process'), os = require('os'), V = require('../kaynak/veri.js'); if (process.env.BEDEL) V.BEDEL = JSON.parse(process.env.BEDEL);
if (process.argv[2] === 'tek') {
  const [, , , tip, t, saat] = process.argv, sure = []; let son = 0, dag = 1, bos = 0, nerede = 0, sy = 0;
  const g = require('./bot.js')(+t, tip, { saat: +saat, bolBas: o => { if (o.dag !== dag) { sure.push((o.sure - son) / 60); console.error(`${tip}${t} ${dag}. dağ ${sure.at(-1).toFixed(0)}/${V.DAG[dag - 1].dk} dk`); son = o.sure; dag = o.dag; } } }), o = g.o; if (o.bitti) sure.push((o.sure - son) / 60);
  for (const [z] of g.yeni) { if (z - sy > bos) { bos = z - sy; nerede = sy; } sy = z; } const ilk = Math.min(...Object.keys(g.sure).filter(k => k.startsWith('sev')).map(k => g.sure[k])) / 60;
  console.log(JSON.stringify({ tip, t: +t, bitti: o.bitti, sure, ilk, saat: g.top / 3600, kay: g.top / 60 / Math.max(1, g.kayma), kaynak: g.kaynak, surpriz: o.surpriz.length, gorev: g.gorev, magara: g.magara, bos: bos / 60, nerede: nerede / 3600, sev: Object.values(o.sev).join('/') })); process.exit(0);
}
const n = +process.argv[2] || 2, is = [], son = []; for (let s = 1; s <= n; s++) is.push(['rahat', s * 2 - 1], ['usta', s * 2]); let ac = 0; const f = (a, b = 0) => a.toFixed(b);
function sira() { while (ac < Math.max(1, os.cpus().length) && is.length) { const q = is.shift(); ac++; let c = ''; const p = spawn(process.execPath, [__filename, 'tek', ...q, +process.argv[3] || 230]); p.stdout.on('data', d => c += d); p.stderr.pipe(process.stderr, { end: false }); p.on('close', () => { ac--; try { son.push(JSON.parse(c)); } catch (e) { console.log('HATA', q.join(' ')); } if (!is.length && !ac) yaz(); else sira(); }); } }
function yaz() { for (const k of son.sort((a, b) => a.t - b.t)) console.log(`${k.tip}${k.t} ${k.bitti ? 'BİTTİ' : 'kaldı'} ${f(k.saat, 1)} saat | dağlar ${k.sure.map(q => f(q)).join(' ')} | ilk yükseltme ${f(k.ilk, 1)} dk | ${f(k.kay, 1)} dakikada bir kayma | hedef ${k.gorev}, mağara ${k.magara} | can bitişi ${JSON.stringify(k.kaynak)} | uyarısız zarar ${k.surpriz} | yeniliksiz en uzun ${f(k.bos)} dk (@${f(k.nerede, 1)} sa) | ${k.sev}`); const b = son.filter(k => k.bitti); if (b.length) console.log('ortalama/hedef: ' + V.DAG.map((d, i) => f(b.reduce((a, k) => a + k.sure[i], 0) / b.length) + '/' + d.dk).join(' ')); }
sira();
