/* ---- ses: hepsi çalışırken üretilir ---- */
let sesAcik = true, ak = null, cikis, gurultu;
function sesKur() {
  try {
    if (!ak) {
      ak = new (window.AudioContext || window.webkitAudioContext)();
      const s = ak.createDynamicsCompressor(); cikis = ak.createGain(); cikis.gain.value = .5; cikis.connect(s); s.connect(ak.destination);
      gurultu = ak.createBuffer(1, ak.sampleRate, ak.sampleRate); const d = gurultu.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ak.state !== 'running') ak.resume().catch(() => {});
  } catch (e) { ak = null; }
}
function nota(f, sure, ses, tip, gec, f2) {
  if (!ak || !sesAcik || ak.state !== 'running') return;
  const t = ak.currentTime + (gec || 0), o = ak.createOscillator(), a = ak.createGain();
  o.type = tip || 'triangle'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure);
  a.gain.setValueAtTime(.0001, t); a.gain.linearRampToValueAtTime(ses, t + .006); a.gain.exponentialRampToValueAtTime(.0001, t + sure);
  o.connect(a); a.connect(cikis); o.start(t); o.stop(t + sure + .02);
}
function hisirti(sure, ses, f, f2, gec) {
  if (!ak || !sesAcik || ak.state !== 'running') return;
  const t = ak.currentTime + (gec || 0), b = ak.createBufferSource(), a = ak.createGain(), z = ak.createBiquadFilter();
  b.buffer = gurultu; b.loop = true; z.type = 'lowpass'; z.frequency.setValueAtTime(f, t); z.frequency.exponentialRampToValueAtTime(f2, t + sure);
  a.gain.setValueAtTime(ses, t); a.gain.exponentialRampToValueAtTime(.0001, t + sure);
  b.connect(z); z.connect(a); a.connect(cikis); b.start(t); b.stop(t + sure);
}
const GAM = [0, 2, 4, 7, 9], ton = n => 262 * Math.pow(2, (GAM[n % 5] + 12 * (n / 5 | 0)) / 12);
const SES = {
  bag: n => { nota(ton(Math.min(n, 16)), .16, .3); nota(ton(Math.min(n, 16)) * 2, .07, .08, 'sine'); },
  geri: n => nota(ton(n) / 2, .08, .15),
  zincir(n, kat) { const k = Math.min(n, 9); for (let i = 0; i < Math.min(k, 5); i++) nota(ton(k - 1 + i), .3, .16, 'triangle', i * .035); if (kat > 1) nota(70 + kat * 6, .35, .4, 'sine', 0, 45); hisirti(.12, .05 + n * .01, 3000, 500); },
  kor: k => nota(110 * Math.pow(1.12, Math.min(k, 12)), .4, .18, 'sawtooth', .05, 160 * Math.pow(1.12, Math.min(k, 12))),
  patla(k) { const g = Math.min(1, .45 + k * .07); hisirti(.35 + k * .11, g, 5000, 60); nota(150, .5 + k * .08, g, 'sine', 0, 28); for (let i = 0; i < Math.min(3 + k, 10); i++) nota(ton(i + 4), .35, .13, 'triangle', .1 + i * .055); },
  yandi: () => { nota(300, .55, .3, 'sawtooth', 0, 50); hisirti(.6, .35, 1800, 120); },
  blok: () => [0, 4, 7, 12].forEach((s, i) => nota(523 * Math.pow(2, s / 12), .35, .2, 'triangle', i * .08)),
  sans: () => { for (let i = 0; i < 6; i++) nota(1200 + i * 260, .12, .1, 'sine', i * .04); },
  rekor: () => [0, 4, 7, 12, 16].forEach((s, i) => nota(392 * Math.pow(2, s / 12), .4, .18, 'square', i * .09)),
  tesis: () => [0, 7, 12].forEach((s, i) => nota(196 * Math.pow(2, s / 12), .5, .25, 'triangle', i * .1)),
  uyari: () => nota(880, .05, .1, 'square'),
  son: () => { nota(220, 1.1, .3, 'sawtooth', 0, 30); hisirti(.9, .25, 900, 60); }
};
const titre = d => { try { if (sesAcik && navigator.vibrate) navigator.vibrate(d); } catch (e) {} };
