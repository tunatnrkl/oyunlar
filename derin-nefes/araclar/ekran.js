// Tarayıcı yardımcıları: oyunu telefon boyutunda açar, durum kurar, ekran görüntüsü alır.
const { chromium } = require('playwright'); const path = require('path');
const DOSYA = 'file://' + path.join(__dirname, '..', 'index.html');
async function ac({ w = 390, h = 844, kayit, olcek = 1, tut = true } = {}) {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'] }); const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, deviceScaleFactor: olcek, locale: 'tr-TR' }); const p = await c.newPage(); const hata = []; p.on('pageerror', e => hata.push(e.message + '\n' + (e.stack || '').split('\n').slice(1, 3).join('\n'))); p.on('console', m => m.type() === 'error' && hata.push(m.text()));
  p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) hata.push('DIŞ İSTEK ' + r.url()); });
  await p.addInitScript(({ k, tut }) => { if (tut) window.DN_CEKIM = 1; if (k && !sessionStorage.kuruldu) { sessionStorage.kuruldu = 1; localStorage.setItem('derin-nefes-1', typeof k === 'string' ? k : JSON.stringify(k)); } }, { k: kayit, tut });
  await p.goto(DOSYA); await p.waitForFunction(() => window.DERIN || !document.querySelector('#acilis-d').textContent.startsWith('Deniz'), null, { timeout: 60000 }).catch(() => {}); return { b, c, p, hata };
}
module.exports = { ac, DOSYA };
